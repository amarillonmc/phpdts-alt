// Produce a portable, numeric report. Never include request URLs, headers,
// paths, browser profiles, response bodies, or information on the test users.
import fs from 'node:fs'
import {summarize} from './browser.mjs'
import assert from 'node:assert/strict'

const names={index:'大厅',game:'战场',map:'地图',help:'帮助',itemhelp:'物品图鉴',alive:'幸存者',
  user_profile:'个人档案',user:'账号设置',news:'新闻',winner:'名人堂',rank:'排行榜',messages:'收件箱',valid:'入场'}
const targets=['PHP','Universal','Classic']
const caches=['cold','warm']
const fields=['response','interactive','load','fcp','ready','bytes','fontBytes','document','busy']
const args=process.argv.slice(2)
const dest=args.shift()
if(!dest||!args.length||!/\.json$/.test(dest))throw Error('Usage: node tools/bench/report.mjs output.json benchmark1.json [benchmark2.json ...]')
const combined=[],pages=new Set()
let version,viewport
for(const input of args){
  const result=JSON.parse(fs.readFileSync(input,'utf8'))
  assert.match(result.version,/^\d+(?:\.\d+){1,4}$/)
  assert.ok(result.viewport?.width>0&&result.viewport?.height>0)
  assert.ok(Number.isInteger(result.rounds)&&result.rounds>0)
  if(!version){version=result.version;viewport={width:result.viewport.width,height:result.viewport.height}}
  assert.equal(result.version,version)
  assert.deepEqual(result.viewport,viewport)
  const runs=Map.groupBy(result.samples,s=>s.page)
  assert.ok(runs.size)
  for(const [page,list] of runs){
    assert.ok(Object.hasOwn(names,page)&&!pages.has(page),'Unexpected or duplicated page '+page)
    pages.add(page)
    const seen=new Set()
    for(const s of list){
      const {cache,site,round}=s
      assert.ok(caches.includes(cache)&&targets.includes(site)&&Number.isInteger(round)&&round>0&&round<=result.rounds)
      const id=[cache,site,round].join('/')
      assert.ok(!seen.has(id),'Duplicate '+id)
      seen.add(id)
      assert.ok(!s.failed?.length&&!s.problems?.length,'Browser failure '+page+'/'+id)
      for(const field of fields){
        assert.ok(Number.isFinite(s[field])&&s[field]>=0||['fcp','busy'].includes(field)&&s[field]===null,field+' '+id)
      }
      combined.push({page,cache,site,round,...Object.fromEntries(fields.map(k=>[k,s[k]]))})
    }
    assert.equal(seen.size,result.rounds*targets.length*caches.length,'Incomplete benchmark '+page)
  }
}
const summary=summarize(combined)
const rows=new Map(summary.map(r=>[r.key,r]))
const pairs=[]
for(const page of pages)for(const cache of caches){
  const prefix=page+'/'+cache+'/'
  const [baseline,...ports]=targets.map(t=>rows.get(prefix+t))
  const medians=ports.map(r=>r.load)
  const fastest=Math.min(...medians)
  const reduction=medians.map(t=>Math.round((1-t/baseline.load)*1000)/10)
  const times=[baseline,...ports].map(r=>r.load+' / '+r.load95)
  const stage=cache==='cold'?'首次':'重载'
  console.log('| '+[names[page],stage,baseline.n,...times,...reduction.map(v=>v+'%')].join(' | ')+' |')
  pairs.push({page,cache,rounds:baseline.n,universalPercent:reduction[0],classicPercent:reduction[1],
    bothLower:Math.max(...medians)<baseline.load,oneLower:fastest<baseline.load})
}
const report={schema:1,version,viewport,targets,
  clock:'ms since navigation start, nearest-rank percentiles',bytes:'browser-reported transferSize',
  comparison:pairs,summary,samples:combined}
fs.writeFileSync(dest,JSON.stringify({...report,samples:undefined},null,2).slice(0,-2)+',\n  "samples": [\n    '+
  combined.map(s=>JSON.stringify(s)).join(',\n    ')+'\n  ]\n}\n',{flag:'wx'})
console.log(combined.length,'visits.',pairs.filter(r=>r.bothLower).length,'of',pairs.length,'with both medians below PHP.')
if(pairs.some(r=>!r.bothLower))process.exitCode=2
