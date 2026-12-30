import fs from 'node:fs'
import {deflateRawSync,createGzip} from 'node:zlib'
import {pipeline} from 'node:stream/promises'
import {ZipPassThrough,Zip} from 'fflate'
import {createHash} from 'node:crypto'

const fixed=Date.UTC(2026,11,29)
export const hash=data=>createHash('sha256').update(data).digest('hex')

function *contents(files){
  const sums=[]
  for(const [name,read] of [...files.entries()].sort(([a],[b])=>a<b?-1:1)){
    if(name.includes('..')||!/^[-a-zA-Z0-9._+() @/]+$/.test(name)||name.startsWith('/'))throw Error('Unsafe archive entry '+name)
    const raw=typeof read==='function'?read():fs.readFileSync(read)
    const data=typeof raw==='string'?Buffer.from(raw):raw
    sums.push(hash(data)+'  '+name)
    yield ['buffalo/'+name,data]
  }
  yield ['buffalo/SHA256SUMS',Buffer.from(sums.join('\n')+'\n')]
}

class WholeFile extends ZipPassThrough {
  constructor(file){
    super(file)
    this.mtime=new Date(2026,11,29,0,0,0)
    this.compression=/\.(jpg|jpeg|png|mp4|ogg|gif|webp|woff2?|zip|gz|avif)$/i.test(file)?0:8
  }
  process(chunk,last){
    if(!last)throw Error('Expected whole file')
    this.ondata(null,this.compression===0?chunk:deflateRawSync(chunk,{level:6}),true)
  }
}
function writeAll(fd,data){
  let offset=0
  while(offset<data.length)offset+=fs.writeSync(fd,data,offset,data.length-offset)
}
export function writeZip(target,files){
  const fd=fs.openSync(target,'wx',0o644)
  try{
    let size=0,ended=false
    const zip=new Zip((err,buf,last)=>{
      if(err)throw err
      size+=buf.length
      if(size>=0xffffffff)throw Error('Use ZIP64')
      writeAll(fd,buf)
      if(last)ended=true
    })
    for(const [name,data] of contents(files)){
      const entry=new WholeFile(name)
      zip.add(entry)
      entry.push(data,true)
    }
    zip.end()
    if(!ended)throw Error('Truncated ZIP')
    fs.fsyncSync(fd)
  }finally{fs.closeSync(fd)}
}

function header(file,size,mode,dir=false){
  if(Buffer.byteLength(file)>99)throw Error('File path too long: '+file)
  const block=Buffer.alloc(512)
  const octal=(num,offset,length)=>block.write(num.toString(8).padStart(length-1,'0')+'\0',offset,length,'ascii')
  block.write(file,'ascii')
  octal(mode,100,8);octal(0,108,8);octal(0,116,8)
  octal(size,124,12);octal(fixed/1000,136,12)
  block.fill(32,148,156)
  block.write(dir?'5':'0',156)
  block.write('ustar\0'+'00',257)
  block.write('root',265);block.write('root',297)
  octal(block.reduce((sum,n)=>sum+n,0),148,7)
  return block
}
function *tar(files){
  const seen=new Set()
  for(const [name,data] of contents(files)){
    const parts=name.split('/')
    for(let i=1;i<parts.length;i++){
      const dir=parts.slice(0,i).join('/')+'/'
      if(!seen.has(dir)){
        seen.add(dir)
        yield header(dir,0,0o755,true)
      }
    }
    const executable=name.endsWith('.sh')||name==='buffalo/runtime/node'
    yield header(name,data.length,executable?0o755:0o644)
    yield data
    if(data.length%512)yield Buffer.alloc(512-data.length%512)
  }
  yield Buffer.alloc(1024)
}
export async function writeTar(target,files){
  await pipeline(tar(files),createGzip({level:6}),fs.createWriteStream(target,{flags:'wx',mode:0o644}))
}
