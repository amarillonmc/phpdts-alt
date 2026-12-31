import {tones,validBoard,type Recording,type ReplayFrame} from './replay.ts'

export const batch=50
export interface LocalFilm {
  recording:Recording
  read:(start:number)=>Promise<ReplayFrame[]>
}
const invalid=()=>Error('Invalid BUFFALO replay')
const format='buffalo.replay/1'
const header='{"format":"buffalo.replay/1","recording":'
const endHeader=',"frames":['
const legacyLimit=128*1024*1024
const pageLimit=64*1024*1024
function validRecord(r:Recording){
  return r&&typeof r.id==='string'&&typeof r.actor==='string'&&typeof r.mode==='string'&&
    (r.versus==null||typeof r.versus==='string')&&(r.table==null||['practice','hard','live','mirror','draft'].includes(r.table))&&
    typeof r.updated==='string'&&typeof r.started==='string'&&Number.isFinite(Date.parse(r.updated))&&Number.isFinite(Date.parse(r.started))&&
    Number.isSafeInteger(r.frames)&&r.frames>0&&Number.isSafeInteger(r.round)&&Number.isSafeInteger(r.room)
}
function validFrame(f:ReplayFrame){
  return f&&Number.isFinite(f.at)&&f.stats&&typeof f.stats==='object'&&Object.values(f.stats).every(Number.isFinite)&&
    (f.subject===undefined||typeof f.subject==='string')&&(f.board===undefined||validBoard(f.board))&&
    [f.place,f.weather,f.club,f.pose,f.tactic,f.action].every(s=>typeof s==='string')&&
    [f.prompt,f.log].every(runs=>Array.isArray(runs)&&runs.every(r=>r&&typeof r.t==='string'&&(!r.tone||tones.has(r.tone))))&&
    Array.isArray(f.gear)&&f.gear.every(g=>g&&typeof g.slot==='string'&&typeof g.name==='string'&&(g.count==='∞'||Number.isFinite(g.count))&&Number.isFinite(g.effect))
}
function check(rows:ReplayFrame[],count:number){
  if(!Array.isArray(rows)||rows.length!==count||!rows.every(validFrame))throw invalid()
  return rows
}

// A regular JSON document with one line per page. Blobs let the browser
// release the page objects and compact strings between batches. Snapshot
// the count so actions recorded in another tab cannot extend this export.
export async function exportFilm(record:Recording,load:(start:number)=>Promise<ReplayFrame[]>,active=()=>true){
  if(!validRecord(record))throw invalid()
  const size=record.frames
  const parts:BlobPart[]=[header+JSON.stringify(record)+endHeader+'\n']
  for(let start=0;start<size;start+=batch){
    const pages=await load(start)
    if(!active())return
    const n=Math.min(batch,size-start)
    const page=check(pages.slice(0,n),n)
    const part=new Blob([page.map(row=>JSON.stringify(row)).join(',')+(start+n<size?',\n':'\n')])
    if(part.size>pageLimit)throw invalid()
    parts.push(part)
  }
  parts.push(']}\n')
  return new Blob(parts,{type:'application/json'})
}

// Detect the single-line and pretty-printed versions of the original
// JSON document. The in-memory limit only applies to unindexed files.
export async function openFilm(input:Blob):Promise<LocalFilm>{
  const head=await input.slice(0,65536).text()
  const first=head.split('\n',1)[0].trimEnd()
  if(!first.startsWith(header)||!first.endsWith(endHeader)){
    if(input.size>legacyLimit)throw invalid()
    const film=JSON.parse(await input.text())
    if(film?.format!==format||!validRecord(film.recording))throw invalid()
    const frames=check(film.frames,film.recording.frames)
    return {recording:film.recording,read:async start=>frames.slice(start,start+batch)}
  }
  const meta=JSON.parse(first+']}')
  if(!validRecord(meta.recording)||!Array.isArray(meta.frames)||meta.frames.length)throw invalid()
  const record=meta.recording as Recording
  const size=Math.ceil(record.frames/batch)
  const offsets:number[]=[]
  let bytes=0
  // Byte offsets, rather than string lengths. A page may end at any byte
  // in a multibyte character, including a split surrogate in the text.
  while(bytes<input.size&&offsets.length<=size){
    const chunk=new Uint8Array(await input.slice(bytes,bytes+1024*1024).arrayBuffer())
    if(!chunk.length)throw invalid()
    for(let i=chunk.indexOf(10);i!==-1;i=chunk.indexOf(10,i+1)){
      offsets.push(bytes+i+1)
      if(offsets.length>size)break
    }
    bytes+=chunk.length
    if(bytes-(offsets.at(-1)??0)>pageLimit)throw invalid()
  }
  if(offsets.length!==size+1||input.size-offsets[size]>8||(await input.slice(offsets[size]).text()).trim()!==']}')throw invalid()
  async function read(start:number){
    const k=start/batch
    if(!Number.isInteger(k)||k<0||k>=size||offsets[k+1]-offsets[k]>pageLimit)throw invalid()
    let line=(await input.slice(offsets[k],offsets[k+1]).text()).trimEnd()
    if(k+1<size){
      if(!line.endsWith(','))throw invalid()
      line=line.slice(0,-1)
    }
    return check(JSON.parse('['+line+']'),Math.min(batch,record.frames-start))
  }
  // Reject malformed pages on import, including pages after the first cut.
  for(let start=0;start<record.frames;start+=batch)await read(start)
  return {recording:record,read}
}
