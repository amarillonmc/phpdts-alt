// Compare the neutral identifiers directly with the supplied PHP game in
// isolation. Translated text is never consulted to build the actual result.
import {spawnSync} from 'node:child_process'
import {readFileSync,writeFileSync,mkdirSync} from 'node:fs'
import assert from 'node:assert/strict'
import {item,originals,traits,patterns,selectors} from '../../tools/port/object-data.mjs'
import {ObjectIndex} from '../../packages/engine/objects.mjs'
import {Library} from '../../packages/engine/library.mjs'
import {RuleContext} from '../../packages/engine/context.mjs'
import {modules} from '../../packages/rules/modules.mjs'
import {from,plain} from '../../packages/engine/values.mjs'
const original=s=>s.replace(/⟦([a-z]\d{5})⟧/g,(_,id)=>originals[id])
const library=new Library()
const obj=new ObjectIndex()
const items=Object.entries(originals).filter(([id])=>id[0]==='i').map(([id,name])=>[id,item(name)])
const variants=Object.values(obj.refs).slice(0,6)
const samples=items.flatMap(([id,ref],i)=>[
  [id,ref],[id+'+',obj.refs.phantom+variants[i%5]+ref+obj.refs.modified+'[+'+(i%10+1)+']']
])
const fragments=items.concat(samples.filter(([id])=>id.endsWith('+')).filter((_,i)=>!(i%37)))
const sequences=[]
for(let n=7;n<=15;n++){
  const order=Array.from({length:n},(_,i)=>i)
  sequences.push(order,order.map(String))
  for(let i=0;i<n;i++)for(let id=-1;id<=14;id++){
    const variant=[...order];variant[i]=id
    sequences.push(variant)
  }
}
const input={samples:samples.map(a=>original(a[1])),fragments:fragments.map(a=>original(a[1])),sequences}
const exe=process.env.DTS_PHP??'php'
const result=spawnSync(exe,['-d','short_open_tag=1','-d','opcache.enable_cli=1','tests/reference/objects.php'],{
  encoding:'utf8',input:JSON.stringify(input),maxBuffer:24*1024*1024,timeout:240000,windowsHide:true})
if(result.status!==0)throw Error('PHP reference failed '+(result.stderr||result.stdout||result.error).toString().slice(0,450))
if(result.stderr)throw Error(result.stderr.slice(0,450))
const expected=JSON.parse(result.stdout)
const issues=[]
// Check raw identifier traits individually. A matching trigger must have a
// real object and must never be recoverable from a lookalike display label.
let traitCases=0
for(const [pattern,key] of [...traits,...patterns,...selectors]){
  const matcher=traits.has(pattern)?null:new RegExp(pattern,'u')
  let hits=0
  for(const [id,caption] of Object.entries(originals)){
    const pos=matcher?caption.search(matcher):caption.indexOf(pattern)
    const actual=obj.position('⟦'+id+'⟧',key)
    if((actual!==false)!==(pos>=0)||(actual===0)!==(pos===0))issues.push([id,key,actual,pos])
    if(pos>=0){
      hits++
      if(obj.has(caption,key))issues.push([id,key,'unmarked text'])
    }
    traitCases++
  }
  // An upgrade suffix is stored separately from its base nail item.
  if(!hits&&key!=='nailEnhanced')issues.push(['missing trigger',key])
}
for(const [i,[id,raw]] of samples.entries()){
  const [clean,len,rank,accept,reject,wild]=expected.out[i]
  const actual=original(obj.material(raw))
  if(actual!==clean)issues.push([id,'ingredient',actual,clean])
  if(obj.width(raw)!==len)issues.push([id,'length',obj.width(raw),len])
  if(obj.overlay(raw,'',rank)!==accept||obj.overlay(raw,'',rank+1)!==reject||obj.overlay(raw,'J',rank+1)!==wild)
    issues.push([id,'overlay',rank,accept])
}
const cfg='BUFFALO/base/club21cfg'
const pool=plain(library.table(cfg,'item_name_fragment_list'))
const count=plain(library.table(cfg,'name_fragment_available_num'))
for(const [bank,active] of [pool,pool.map((r,i)=>[...r].reverse().slice(0,count[i]))].entries()){
  const c={globals:{gamevars:from({name_fragment_list:active})},table:(...args)=>library.table(...args)}
  for(const [i,[id,raw]] of fragments.entries()){
    const outputs=expected.checks[bank][i]
    for(const [index,action] of ['extract','factor','unique'].entries()){
      const effect=obj.fragments(c,raw,action)
      const value=typeof effect==='string'?original(effect):effect
      if(typeof value==='number'&&Math.abs(value-outputs[index])<1e-10)continue
      if(value!==outputs[index])issues.push([id,action,bank,value,outputs[index]])
    }
  }
}
for(const [i,v] of sequences.entries())if(obj.songOrder(from(v))!==expected.sequences[i])issues.push([i,'segment order',v])
const c=new RuleContext({modules,objects:obj,library,strict:true,constants:{GAME_ROOT:'/',IN_GAME:true}})
for(const mod of ['quests','loot'])c.run('gamedata/ruleset/ELEVATOR/include/elevator.'+mod+'.php')
const quest=c.f.elevator_quest_config()
const liftMatches=Object.entries(quest).filter(([,spec])=>spec.match).map(([k])=>k).sort()
assert.deepEqual(liftMatches,Object.keys(expected.liftQuests).sort())
let questCases=0,themeCases=0,accepted=0,boosted=0
for(const key of liftMatches){
  const cfg=quest[key].match
  for(const [i,[id,raw]] of samples.entries()){
    const match=c.f.elevator_quest_match(from({itm:raw,itmk:'X',itms:1}),cfg)
    if(match!==expected.liftQuests[key][i])issues.push([id,'quest',key,match])
    questCases++
    accepted+=Number(match)
  }
  // An arbitrary string that looks like a quest item has no item identity.
  const text=originals.i02984
  assert.equal(c.f.elevator_quest_match(from({itm:text,itmk:'X',itms:1}),cfg),false)
}
for(const [pool,answers] of expected.liftPools.entries()){
  const cfg=c.f.elevator_loot_config(pool,0)
  for(const [i,[id,raw]] of samples.entries()){
    const match=obj.has(raw,cfg.theme)
    if(match!==answers[i])issues.push([id,'theme',pool,match])
    themeCases++
    boosted+=Number(match)
  }
}
const report={items:items.length,traitCases,questCases,themeCases,accepted,boosted,materials:samples.length,fragmentCases:fragments.length*2,orders:sequences.length,mismatches:issues.length}
mkdirSync('.work/report',{recursive:true})
writeFileSync('.work/report/object-diff.json',JSON.stringify({report,issues},null,1))
console.log(report)
assert.equal(issues.length,0,'Inspect .work/report/object-diff.json')
