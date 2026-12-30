// Byte-oriented fields only: avatar sharing codes, compressed city tiles,
// classic string offsets, legacy line lengths. Invalid bytes roundtrip losslessly
// as isolated low surrogates, never replacing valid Unicode or splitting a pair.
import {isUtf8} from 'node:buffer'
const escaped=/(?<![\uD800-\uDBFF])[\uDC80-\uDCFF]/g
export function bytes(s) {
  if(Buffer.isBuffer(s))return s
  if(s.isWellFormed())return Buffer.from(s)
  const chunks=[]
  let pos=0
  for(const m of s.matchAll(escaped)){
    if(m.index>pos)chunks.push(Buffer.from(s.slice(pos,m.index)))
    chunks.push(Buffer.from([m[0].charCodeAt(0)-0xdc00]))
    pos=m.index+1
  }
  if(pos<s.length)chunks.push(Buffer.from(s.slice(pos)))
  return Buffer.concat(chunks)
}
export const code=b=>String.fromCharCode(b<128?b:0xdc00+b)
export function text(buf) {
  if(isUtf8(buf))return buf.toString('utf8')
  let out=''
  for(let i=0;i<buf.length;){
    const first=buf[i]
    if(first<128){out+=String.fromCharCode(first);i++;continue}
    const n=first>=240?4:first>=224?3:2
    const part=buf.subarray(i,i+n)
    if(part.length===n&&isUtf8(part)){out+=part.toString('utf8');i+=n}
    else {out+=code(first);i++}
  }
  return out
}
export function normalize(s) {
  return typeof s==='string'&&!s.isWellFormed()?text(bytes(s)):s
}
// Appending one table cell must not rescan the entire assembled page. Only
// a continuation byte can complete an isolated prefix from the previous chunk.
export function append(a,b){
  const first=b.charCodeAt(0)
  if(first>=0xdc80&&first<=0xdcbf)return normalize(a+b)
  return a+normalize(b)
}
export function byteAt(s,i){
  if(i>=0&&i<s.length && s.charCodeAt(i)<128 && (i===0||/^[\x00-\x7f]*$/.test(s.slice(0,i))))return s[i]
  const b=bytes(s).at(i)
  return b===undefined?null:code(b)
}
export const length=s=>s.isWellFormed()?Buffer.byteLength(s):bytes(s).length
export function pack(fmt,...args) {
  if(fmt==='H*')return text(Buffer.from(args[0]+(args[0].length%2?'0':''),'hex'))
  const b=Buffer.alloc(fmt.length*4)
  let pos=0,i=0
  for(const f of fmt){
    const v=Number(args[i++])
    switch(f){
      case 'N':pos=b.writeUInt32BE(v>>>0,pos);break
      case 'n':pos=b.writeUInt16BE(v&65535,pos);break
      case 'C':pos=b.writeUInt8(v&255,pos);break
      default:throw Error('Unsupported binary format '+fmt)
    }
  }
  return text(b.subarray(0,pos))
}
export function unpack(fmt,v) {
  if(fmt==='a4magic/Vversion/Vsize/Vjson'){
    const b=bytes(v)
    return {magic:b.subarray(0,4).toString('ascii'),version:b.readUInt32LE(4),size:b.readUInt32LE(8),json:b.readUInt32LE(12)}
  }
  const b=bytes(v),out=Object.create(null)
  let p=0
  for(const part of fmt.split('/')){
    const [,f,count,key]=part.match(/^([NnC])(\d*)(.*)$/)||[]
    const n=Number(count||1)
    if(!f)throw Error('Unsupported binary format '+fmt)
    const w=f==='N'?4:f==='n'?2:1
    if(p+w*n>b.length)return false
    for(let i=1;i<=n;i++){
      out[key&&n===1?key:key+i]=b.readUIntBE(p,w)
      p+=w
    }
  }
  return out
}
