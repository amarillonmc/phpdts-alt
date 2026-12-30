// Game data is addressed by logical bundle keys. A rule cannot open an arbitrary
// host file, read an environment variable or initiate a remote request.
import path from 'node:path/posix'
import {gzipSync} from 'node:zlib'
import {str,int,list,bool} from './values.mjs'
import {bytes,text} from './bytes.mjs'
export function idOf(pathname) {
  const name=str(pathname).replaceAll('\\','/')
  if(name.includes('\0')||name.includes(':'))return ''
  return path.normalize('/'+name).slice(1)
}
export class Resources {
  constructor({modules=new Map(),assets=new Map(),extensions=new Map(),version=0}={}) {
    this.modules=modules
    this.assets=assets
    this.extensions=extensions
    this.version=version
    this.directories=new Map([['',new Set()]])
    for(const key of [modules,assets,extensions])for(const k of key.keys())this.add(k)
  }
  add(k){
    const p=k.split('/')
    let parent=''
    for(const f of p.slice(0,-1)){
      this.directories.get(parent).add(f)
      parent=parent?parent+'/'+f:f
      if(!this.directories.has(parent))this.directories.set(parent,new Set())
    }
    this.directories.get(parent).add(p.at(-1))
  }
  read(k){
    let asset=this.assets.get(k)
    if(!asset&&asset!=='')return false
    if(typeof asset==='function')asset=asset()
    return Buffer.isBuffer(asset)?asset:bytes(asset)
  }
  has(k){return this.modules.has(k)||this.assets.has(k)||this.extensions.has(k)}
}
class Handle {
  constructor(k,buffer,mode){
    this.k=k
    this.writable=/[waxc+]/.test(mode)
    this.closed=false
    this.data=mode.startsWith('w')?Buffer.alloc(0):buffer||Buffer.alloc(0)
    this.pos=mode.startsWith('a')?this.data.length:0
  }
  write(b) {
    if(this.closed||!this.writable)return false
    const end=this.pos+b.length
    if(end>32e6)throw RangeError('Resource exceeds size limit')
    if(end>this.data.length)this.data=Buffer.concat([this.data,Buffer.alloc(end-this.data.length)])
    b.copy(this.data,this.pos)
    this.pos=end
    return b.length
  }
  read(n) {
    if(this.closed)return false
    const b=this.data.subarray(this.pos,this.pos+Math.max(0,int(n)))
    this.pos+=b.length
    return text(b)
  }
}
function wildcard(part) {
  return new RegExp('^'+part.replace(/[.+?^$|[\]\\()]/g,'\\$&').replaceAll('*','[^/]*').replace(/\{([a-z0-9,]+)\}/gi,(_,s)=>'(?:'+s.split(',').join('|')+')')+'$')
}
export function files(c){
  const {resources:r,writes:w}=c
  const get=k=>w.has(k)?w.get(k)??false:c.options.read?.(k)??r.read(k)
  const isfile=s=>{const k=idOf(s);return !!k&&(w.has(k)?w.get(k)!=null:r.has(k)||c.options.exists?.(k)===true)}
  const isdir=s=>r.directories.has(idOf(s))&&!str(s).includes(':')
  const ls=s=>{
    const dir=idOf(s)
    const result=new Set(r.directories.get(dir))
    for(const [k,v] of w)if(k.startsWith(dir+'/')){
      const f=k.slice(dir.length+1).split('/')[0]
      if(v==null)result.delete(f)
      else result.add(f)
    }
    return [...result].sort()
  }
  const store=(k,b)=>{
    if(!k||k.endsWith('.lock'))return b.length
    if(r.modules.has(k)||r.extensions.has(k))return false
    if(b.length>32e6)throw RangeError('Resource exceeds size limit')
    w.set(k,b)
    return b.length
  }
  const fopen=(s,m='r')=>{
    const k=idOf(s),b=get(k)
    if(!k||(!b&&m.startsWith('r')))return false
    return new Handle(k,b,m)
  }
  const fclose=h=>{
    if(!h||h.closed)return false
    if(h.writable)store(h.k,h.compressed?gzipSync(h.data):h.data)
    h.closed=true
    return true
  }
  const fwrite=(h,s,len=null)=>{
    const b=bytes(str(s)).subarray(0,len==null?undefined:int(len))
    return h?.write?.(b)??false
  }
  const read=(name,_,ctx,offset=0,n=null)=>{
    const b=name==='php://input'?bytes(c.options.raw??''):get(idOf(name))
    if(!b)return false
    return text(b.subarray(int(offset),n==null?undefined:int(offset)+int(n)))
  }
  const mtime=name=>isfile(name)?r.version:false
  return {
    file_exists:s=>isfile(s)||isdir(s),is_file:isfile,is_dir:isdir,
    is_uploaded_file:()=>false,is_resource:v=>v instanceof Handle&&!v.closed,
    basename:(s,suffix='')=>path.basename(str(s),suffix),
    dirname:(p,levels=1)=>{p=str(p);for(let n=0;n<int(levels);n++)p=path.dirname(p);return p},
    glob:(s,flags=0)=>{
      const regex=wildcard(idOf(s))
      const names=new Set([...r.assets.keys(),...r.modules.keys(),...w.keys()])
      const prefix=s.startsWith('/')?'/':s.startsWith('./')?'./':''
      return list([...names].filter(k=>regex.test(k)&&isfile(k)).sort().map(k=>prefix+k))
    },
    scandir:s=>list(['.','..',...ls(s)]),
    dir:s=>{const a=['.','..',...ls(s)];return {read:()=>a.shift()??false,close:()=>{a.length=0}}},
    file_get_contents:read,
    readfile:name=>{const v=read(name);if(v===false)return false;c.emit(v);return bytes(v).length},
    file_put_contents:(s,t,flags=0)=>{
      const k=idOf(s),b=bytes(str(t))
      if(!k)return false
      return store(k,flags&8?Buffer.concat([get(k)||Buffer.alloc(0),b]):b)===false?false:b.length
    },
    filemtime:mtime,fileatime:mtime,filesize:s=>get(idOf(s))?.length??false,
    fopen,fclose,fwrite,
    fread:(h,n)=>h?.read?.(n)??false,
    feof:h=>!h||h.pos>=h.data.length,
    fseek:(h,n,whence=0)=>{
      const p=int(n)+(whence===1?h.pos:whence===2?h.data.length:0)
      if(!h||p<0||p>32e6)return -1
      h.pos=p;return 0
    },
    ftruncate:(h,n)=>{if(!h?.writable)return false;h.data=h.data.subarray(0,int(n));return true},
    gzopen:(name,mode)=>{const h=fopen(name,mode);if(h)h.compressed=true;return h},
    gzwrite:fwrite,gzclose:fclose,
    unlink:name=>{const k=idOf(name);if(!isfile(k)||r.modules.has(k))return false;w.set(k,null);return true},
    rename:(a,b)=>{
      a=idOf(a);b=idOf(b)
      const data=get(a)
      if(!data||store(b,data)===false)return false
      w.set(a,null)
      return true
    },
    touch:s=>{const k=idOf(s);return isfile(k)||store(k,Buffer.alloc(0))!==false},
    // Locks are taken by the transaction owning this entire request.
    flock:h=>!!h&&!h.closed,
    chdir:()=>false,chmod:()=>false,mkdir:s=>bool(idOf(s)),opcache_invalidate:()=>true,
    stream_context_create:()=>null
  }
}
