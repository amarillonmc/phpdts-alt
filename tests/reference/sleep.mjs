import assert from 'node:assert/strict'
import {spawnSync} from 'node:child_process'
import {isDeepStrictEqual} from 'node:util'
import {Catalog} from '../../apps/server/catalog.ts'
import {RuleContext} from '../../packages/engine/context.mjs'
import {RuleDatabase} from '../../packages/engine/database.mjs'
import {modules} from '../../packages/rules/modules.mjs'
import * as R from '../../packages/engine/values.mjs'

const catalog=new Catalog('.')
const sequence=(n,fn)=>Array.from({length:n},(_,i)=>fn(i))
const pools={
  items:sequence(42,i=>({itm:['⟦i00643⟧','⟦i00966⟧','⟦i01298⟧','⟦i00994⟧','⟦i00976⟧','⟦i00892⟧','Unlisted'][i%7],pls:i%31})),
  people:sequence(18,i=>({name:'Other'+i,pls:30-i,type:[2,5,6,11,12,13,14,21,24,26,89,90][i%12]})),
  traps:sequence(6,i=>({itm:'Trap'+i,pls:i+11}))
}
const cases=[]
for(const len of [1,2,3,4,8,11,13,14,17,32,93,135]){
  const values=Object.fromEntries(sequence(len,i=>[i%3?'k'+i:i*2,'v'+i]))
  for(const n of new Set([1,2,3,(len+1)>>1,len-1,len,len+1])){
    if(n===0)continue
    for(let i=0;i<24;i++)cases.push(['pick',8577+cases.length*15,values,n,0])
  }
}
const times=[0,1,7,15,16,29,30,31,55,59,60,61,89,90,91,99,100,119,120,121,179,180,181,300,390,420,449,450,700,5010]
const conditions=['','a','pb','ebui','h','hupie','af','hbfapueiw','uw']
for(const state of [1,2,3])for(const elapsed of times)for(let i=0;i<48;i++){
  const p={state,hp:i%8?50:502,sp:i%7?3:361,mhp:502,msp:361,endtime:123000-elapsed,pose:[0,1,5,8,5][i%5],
    type:0,lvl:8,club:i%2?8:1,inf:conditions[i%conditions.length],horizon:i%3===2?1:0,rage:[0,96,254,255][i%4],pls:4,
    clbpara:{skill:[],tl_oncemore_used:i%2,severe_rest_elapsed:i%7?0:45,
      severe_inf:{frenzy:1,upper:1,lower:1,bleeding:1},curses:{calm:1},talent_bonus:{rest_time:i%11===1?10:0}}}
  cases.push(['rest',9101+cases.length*33,p,i%3?'back':'rest',i%5])
}
for(const group of ['short','empty'])for(const elapsed of [29,30,60,90,120,450])for(let n=0;n<64;n++){
  const p={hp:40,mhp:100,sp:8,msp:320,state:1,pose:0,club:0,type:0,pls:2,horizon:0,endtime:123000-elapsed,clbpara:{skill:[]}}
  cases.push([group,29377+cases.length*299,p,'back',0])
}
const localized=v=>catalog.render(JSON.stringify(v),'zh-Hans')
const php=spawnSync(process.env.DTS_PHP??'php',['-d','short_open_tag=1','tests/reference/sleep.php'],{
  encoding:'utf8',input:[localized(pools),...cases.map(c=>JSON.stringify(c))].join('\n')+'\n',maxBuffer:24_000_000})
if(php.error)throw php.error
if(php.stderr)console.log(php.stderr.slice(0,511))
assert.equal(php.status,0,php.stdout.slice(-401))
const expected=php.stdout.trim().split('\n').map(l=>JSON.parse(l))
assert.equal(expected.length,cases.length)
let summons,fires,short,empty
const db=new RuleDatabase({has:()=>true,read:sql=>{
  if(sql.includes('type=92'))return sequence(fires,()=>({pid:4}))
  if(short||empty){
    if(sql.includes('mapitem'))return short?pools.items.slice(0,2):[]
    if(sql.includes('maptrap'))return []
    if(sql.includes('players'))return short?pools.people.slice(0,1):[]
  }
  if(sql.includes('mapitem'))return pools.items
  if(sql.includes('maptrap'))return pools.traps
  if(sql.includes('players'))return pools.people
  throw Error(sql)
}})
const overrides={ending_routes_enabled:()=>true,addnpc:(...args)=>{summons.push(args);return R.list([1062])},
  fetch_playerdata_by_pid:id=>R.from({name:'Guest'+id,pls:5})}
const c=new RuleContext({modules,strict:true,seed:1,budget:28000000,overrides,
  constants:{IN_GAME:true,CURSCRIPT:'command',GAME_ROOT:'/'}})
const g=c.globals
Object.assign(g,{db,tablepre:'bra_',now:123000,gamecfg:1,ending_routes_v2:1,gamevars:R.record(),sleep_time:3,heal_time:6,rage_time:6})
for(const unit of ['global.func','state.func','game/severe_status.func'])c.include('include/'+unit+'.php',g,true)
c.run('gamedata/cache/resources_1.php')
g.plsinfo=R.from(sequence(41,i=>'P'+i))
const flat=s=>s.replace(/<[^<>]+>/g,'').replace(/\s+/g,'')
const totals={picks:0,rests:0,changedPick:0,changedRest:0,changedText:0,blank:0,walk:0,find:0,mine:0,guests:0}
const notes=new Set(),problems=[]
for(const [i,[what,seed,input,param,helpers]] of cases.entries()){
  c.reseed(seed)
  const [values,next]=expected[i]
  let out
  if(what==='pick'){
    out=R.plain(c.f.array_rand(R.from(input),param))
    totals.picks++
  }else{
    totals.rests++
    const actor=R.temp(R.from(input))
    Object.assign(g,{log:'',mode:'rest'})
    summons=[]
    fires=helpers
    short=what==='short'
    empty=what==='empty'
    c.f.rest(param,actor)
    out=[R.plain(actor.value),g.mode,summons]
    totals.guests+=summons.length
    const logs=['zh-Hans','zh-Hant','en'].map(lang=>catalog.render(g.log,lang))
    const ref=values.pop()
    assert.doesNotMatch(logs.join(''),/[⟬⟦⟪]/u)
    assert.doesNotMatch(logs[2],/[\p{Script=Han}]|Unlisted|You take from|\b1 points|that\s+blows you/u)
    for(const [key,re]of [['walk',/wandering around/g],['find',/dream of picking up/g],['mine',/blows you sky-high/g]])
      totals[key]+=(logs[2].match(re)??[]).length
    // A mine roll with no qualifying trap consumes a hint and a shuffle
    // position but must not show a sentence with a blank name/location.
    const clean=flat(ref).replace(/你梦见自己在被炸上了天。……/g,()=>{totals.blank++;return ''})
    if(clean!==flat(logs[0])){
      if(!totals.changedText)console.log('wording',i,flat(ref).slice(0,110),flat(logs[0]).slice(0,110))
      totals.changedText++
    }
    const lines=logs[2].replace(/<br\s*\/?>/gi,'\n').replace(/<[^<>]+>/g,'').split('\n')
    for(const part of lines){
      const shape=part.replace(/\d+/g,'#')
      if(notes.has(shape)||!part.trim())continue
      notes.add(shape)
      if(process.env.DTS_EVENT_LINES&&notes.size<45)console.log('line',part.slice(0,160))
    }
  }
  const expect=[values,next],actual=[JSON.parse(JSON.stringify(out)),c.f.mt_rand(0,999999)]
  if(!isDeepStrictEqual(actual,expect)){
    const k=what==='pick'?'changedPick':'changedRest'
    if(totals[k]++<2)try{assert.deepEqual(actual,expect)}catch(e){problems.push([what,i,e.message.slice(0,369)])}
  }
}
console.log(totals)
assert.deepEqual(problems,[])
assert.equal(totals.changedText,0)
for(const field of ['walk','find','mine','guests','blank'])assert.ok(totals[field]>0,field)
