// Optional, developer-only verification pass. Run from the repository root:
// node tools/coverage.mjs --core --database --source --browser
import fs from 'node:fs'
import path from 'node:path'
import {randomUUID} from 'node:crypto'
import {spawnSync} from 'node:child_process'
import {fileURLToPath} from 'node:url'
import {events} from '../packages/engine/events.mjs'

const root=fileURLToPath(new URL('../',import.meta.url))
const name='rules-'+randomUUID()
const dir=path.join(root,'.work/report',name)
const probe=new URL('./coverage/probe.mjs',import.meta.url).href
const options=[process.env.NODE_OPTIONS,'--import='+probe].filter(Boolean).join(' ')
const args=process.argv.slice(2)
if(args.includes('--all')||args.includes('--packages'))throw Error('Run package tests without the development loader')
fs.mkdirSync(dir,{recursive:true})
console.log('Coverage directory',name)
const run=spawnSync(process.execPath,['tools/verify.mjs',...args],{cwd:root,windowsHide:true,stdio:'inherit',
  env:{...process.env,NODE_OPTIONS:options,DTS_RULE_TRACE:name}})
if(run.error)throw run.error
const hits=new Map()
for(const file of fs.readdirSync(dir)){
  if(!file.endsWith('.json'))continue
  const batch=JSON.parse(fs.readFileSync(path.join(dir,file),'utf8'))
  for(const [key,n] of Object.entries(batch))hits.set(key,(hits.get(key)??0)+n)
}
const modules=[],functions=[]
const base=path.join(root,'packages/rules')
for(const filename of fs.readdirSync(base,{recursive:true})){
  const file=filename.replaceAll('\\','/')
  if(!file.endsWith('.mjs')||file==='modules.mjs')continue
  modules.push(file)
  const code=fs.readFileSync(path.join(base,file),'utf8')
  for(const [,key] of code.matchAll(/\bc\.declare\(("(?:\\.|[^"\\])+")/gu))
    functions.push(file+'#'+JSON.parse(key))
}
function summary(keys){
  const missing=keys.filter(k=>!hits.has(k)).sort()
  return {total:keys.length,hit:keys.length-missing.length,missing}
}
const report={success:run.status===0,suites:args,filter:process.env.DTS_CASE??'',name,
  modules:summary(modules),functions:summary(functions),events:summary(Object.keys(events).map(k=>'@'+k))}
for(const id of ['modules','functions','events'])console.log(id,report[id].hit,'/',report[id].total)
fs.writeFileSync(path.join(dir,'summary.json'),JSON.stringify(report,null,2)+'\n')
if(run.status===0&&!hits.size)throw Error('No instrumented rule was executed')
process.exitCode=run.status??1
