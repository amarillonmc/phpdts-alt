// SF1 is a compact costume exchange format. The order of these 15 slots,
// big-endian unsigned words and canonical base64url spelling are significant.
export const slots=['hair','face','top','bottom','coat','shoe','hat','accef','accen','acceh','back','bg','fg','ffg','motion'] as const
export type Slot=typeof slots[number]
export const wearables=['hair','face','hat','accef','top','coat','bottom','shoe','accen','back','acceh','motion'] as const satisfies readonly Slot[]
export type Wearable=typeof wearables[number]
export type Look=Partial<Record<Slot,number>>
export type Swatches={hair_palettes:string[][],eye_colors:string[],cloth_palettes:string[][]}
export const themes=['W','R','Y','G','B'] as const
export type Theme=typeof themes[number]
export type Wardrobe={
  general:Record<Wearable,number[]>
  by_color:Record<Theme,Partial<Record<Wearable,number[]>>>
}
function checksum(bytes:Uint8Array){
  let crc=-1
  for(const x of bytes){
    crc^=x
    for(let i=0;i<8;i++)crc=(crc>>>1)^((crc&1)?0xedb88320:0)
  }
  return ~crc>>>0
}
function valid(key:Slot,num:number){
  return Number.isInteger(num)&&num>=(key==='motion'?0:1)&&num<=0x7fffffff
}
const base64url=(v:Uint8Array)=>btoa(String.fromCharCode(...v)).replaceAll('+','-').replaceAll('/','_').replace(/=+$/,'')
export function encodeLook(look:Look){
  const count=Object.keys(look).length
  if(count>slots.length)throw Error('slots')
  const buf=new Uint8Array(6+count*4)
  const view=new DataView(buf.buffer)
  let mask=0,pos=2
  for(const [i,key] of slots.entries()){
    if(!Object.hasOwn(look,key))continue
    const id=look[key]!
    if(!valid(key,id))throw Error('part')
    mask|=1<<i
    view.setUint32(pos,id)
    pos+=4
  }
  if(pos!==buf.byteLength-4)throw Error('slots')
  view.setUint16(0,mask)
  view.setUint32(pos,checksum(buf.subarray(0,pos)))
  return 'SF1-'+base64url(buf)
}
export function decodeLook(code:string):Look{
  const match=/^sf1-([A-Za-z0-9_-]{8,88})$/i.exec(code.trim())
  if(!match)throw Error('format')
  const payload=match[1]
  const bin=atob(payload.replaceAll('-','+').replaceAll('_','/'))
  const buf=Uint8Array.from(bin,s=>s.charCodeAt(0)), view=new DataView(buf.buffer)
  const mask=view.getUint16(0)
  const end=buf.length-4
  if(mask>>slots.length||base64url(buf)!==payload||checksum(buf.subarray(0,end))!==view.getUint32(end))throw Error('checksum')
  const data:Look={}
  let pos=2
  for(const [i,key] of slots.entries())if(mask&(1<<i)){
    if(pos>=end)throw Error('length')
    const n=view.getUint32(pos)
    if(!valid(key,n))throw Error('part')
    data[key]=n
    pos+=4
  }
  if(pos!==end)throw Error('length')
  return data
}
export function assertSwatches(data:Swatches){
  const valid=(v:string)=>typeof v==='string'&&/^#[a-f0-9]{6}$/i.test(v)
  const palette=(v:string[])=>Array.isArray(v)&&v.length===3&&v.every(valid)
  if(!Array.isArray(data.eye_colors)||!data.eye_colors.length||!data.eye_colors.every(valid)||
     ![data.hair_palettes,data.cloth_palettes].every(a=>Array.isArray(a)&&a.length&&a.every(palette))){
    throw Error('Invalid Studio palette')
  }
}
export function assertWardrobe(data:Wardrobe){
  for(const k of wearables){
    const pool=data.general[k]
    if(!Array.isArray(pool)||!pool.length||!pool.every(i=>valid(k,i)))throw Error('Invalid Studio slot '+k)
    for(const theme of themes){
      const ids=data.by_color[theme]?.[k]
      if(ids&&(!Array.isArray(ids)||!ids.every(i=>valid(k,i))))throw Error('Invalid Studio theme '+theme+'/'+k)
    }
  }
}
