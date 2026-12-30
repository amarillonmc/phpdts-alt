// Static achievement descriptions have colored text and sometimes a tooltip.
// Keep each sentence in a single row. Only the game renders the fixed tags.
import fs from 'node:fs'
const records=JSON.parse(fs.readFileSync('tools/port/goals.json','utf8'))
const bySource=new Map()
const parts=new Map()
for(const [id,source] of Object.entries(records)){
  const [base,level]=id.slice(1).split('_')
  const prefix=(id[0]==='h'?'h':'g')+base+level
  if(!/^[gh]\d{4}$/.test(prefix)||bySource.has(source))throw Error('Invalid achievement goal '+id)
  const chunks=source.split(/(<span [^>]+>|<\/span>|<br>)/g)
  if(chunks.length>20)throw Error('Too many tags '+id)
  bySource.set(source,chunks.map((value,i)=>{
    if(i%2!==0)return value
    const key=prefix+i/2
    parts.set(key,value)
    return '⟪'+key+'⟫'
  }).join(''))
}
export const goalTemplate=source=>bySource.get(source)
export const originalGoals=text=>text.replace(/⟪([gh]\d{5})⟫/g,(raw,k)=>parts.get(k)??raw)
