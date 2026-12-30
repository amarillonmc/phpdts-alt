import {createHash,createHmac,timingSafeEqual,randomBytes,randomInt} from 'node:crypto'
import {gzipSync,deflateSync,inflateRawSync,crc32} from 'node:zlib'
import {str,isRecord,keys,from,int,record,put} from './values.mjs'
import {bytes,text,normalize} from './bytes.mjs'
// An inventory (or draft deck) can be a map with integer IDs in pick order.
// JavaScript normally sorts integer properties during both parsing and encoding.
function ordered(v,asObject){
  if(v==null)return null
  if(typeof v==='string')return normalize(v)
  if(!isRecord(v)&&!Array.isArray(v))return v
  const ks=keys(v)
  if(!asObject&&ks.every((k,i)=>i===k))return ks.map(k=>ordered(v[k],asObject))
  const out=Object.create(null)
  let last=-1,sorted=true
  for(const k of ks){
    out[k]=ordered(v[k],asObject)
    if(typeof k==='number'&&k>=0&&k<4294967295){
      if(k<last)sorted=false
      last=k
    }else last=Infinity
  }
  return sorted?out:new Proxy(out,{ownKeys:()=>ks.map(String)})
}
export function readJson(source){
  if(!/"\d+"\s*:/.test(source))return from(JSON.parse(source))
  // Mark *all* keys to keep order and avoid collisions with user-supplied key names.
  const tagged=source.replace(/"(?:[^"\\]|\\.)*"(\s*:)?/g,(s,colon)=>colon?'"@'+s.slice(1):s)
  function unpack(x) {
    if(x===null||typeof x!=='object')return x
    const a=record(),isList=Array.isArray(x)
    for(const k of Object.keys(x))put(a,isList?k:k.slice(1),unpack(x[k]))
    return a
  }
  return unpack(JSON.parse(tagged))
}
export function jsonStringify(x,flags=0){
  let s=JSON.stringify(ordered(x,flags&16),null,flags&128?4:undefined)
  if(flags&1)s=s.replaceAll('<','\\u003C').replaceAll('>','\\u003E')
  if(flags&2)s=s.replaceAll('&','\\u0026')
  if(flags&4)s=s.replaceAll("'",'\\u0027')
  if(flags&8)s=s.replace(/\\"/g,'\\u0022')
  if(!(flags&64))s=s.replaceAll('/','\\/')
  if(!(flags&256))s=s.replace(/[\x80-\uffff]/g,ch=>'\\u'+ch.charCodeAt(0).toString(16).padStart(4,'0'))
  else s=s.replace(/[\u2028\u2029]/g,ch=>'\\u'+ch.charCodeAt(0).toString(16))
  return s
}
const bin=x=>bytes(str(x))
const md=(algo,s,raw=false,key=null)=>{
  if(!['md5','sha1','sha256','sha384','sha512'].includes(algo))throw Error('Unsupported digest')
  const h=key==null?createHash(algo):createHmac(algo,bin(key))
  const b=h.update(bin(s)).digest()
  return raw?text(b):b.toString('hex')
}
export function codecs(c){
  let error=0,message='No error'
  const parse=(op,flags,fallback)=>{
    try{
      const v=op()
      error=0;message='No error'
      return v
    }catch{
      error=4;message='Invalid JSON'
      if(flags&4194304)throw c.create('JsonException',[message])
      return fallback
    }
  }
  return {
    json_encode:(v,flags=0)=>parse(()=>jsonStringify(v,flags),flags,false),
    json_decode:(v,assoc=false,depth=512,flags=0)=>parse(()=>readJson(str(v)),flags,null),
    json_last_error:()=>error,json_last_error_msg:()=>message,
    md5:(s,raw)=>md('md5',s,raw),sha1:(s,raw)=>md('sha1',s,raw),
    hash:md,hash_hmac:(algo,s,key,raw)=>md(algo,s,raw,key),
    hash_equals:(a,b)=>{if(typeof a!=='string'||typeof b!=='string')return false
      const x=bin(a),y=bin(b);return x.length===y.length&&timingSafeEqual(x,y)},
    random_bytes:n=>text(randomBytes(int(n))),random_int:(min,max)=>randomInt(int(min),int(max)+1),
    crc32:s=>crc32(bin(s)),
    gzencode:(s,level=-1)=>text(gzipSync(bin(s),{level})),
    gzcompress:(s,level=-1)=>text(deflateSync(bin(s),{level})),
    gzinflate:(s,limit=0)=>{try{return text(inflateRawSync(bin(s),{maxOutputLength:Math.min(int(limit)||16777216,16777216)}))}catch{return false}}
  }
}
