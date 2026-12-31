// Compare BUFFALO's real supply functions, remaining items, side effects,
// achievement events and random stream. No game database or old accounts.
import assert from 'node:assert/strict'
import {spawnSync} from 'node:child_process'
import {originals} from '../../tools/port/object-data.mjs'
import * as R from '../../packages/engine/values.mjs'
import {RuleContext} from '../../packages/engine/context.mjs'
import {modules} from '../../packages/rules/modules.mjs'
import {Catalog} from '../../apps/server/catalog.ts'

const inputs=[],summary={}
const token=id=>'⟦'+id+'⟧'
const unmapped=text=>text.replace(/⟦([a-z]\d{5})⟧/g,(_,id)=>{assert.ok(originals[id],id);return originals[id]})
const plain=text=>text.replace(/<[^>]*>/g,'').trim()
const batch=(fn,id,kind,power,uses,rest)=>{
  const n=inputs.length,slot=[1,3,6,0][n%4]
  const profile={['itm'+slot]:token(id),['itmk'+slot]:kind,['itme'+slot]:power,
    ['itms'+slot]:uses,['itmsk'+slot]:'',...rest}
  inputs.push([7139+139*n,fn,slot,profile])
  summary[fn]=(summary[fn]??0)+1
}
const ammo={GB:'i00543',GBr:'i00565',GBh:'i00814',GBe:'i00542',GBi:'i00712'}
for(const [kind,id]of Object.entries(ammo))for(const [wepk,wepsk]of [
  ['WG',''],['WG','r'],['WG','o'],['WG','i'],['WG','w'],['WG','e'],['WG','u'],
  ['WG','iro'],['WG','wr'],['WG','ir'],['WB',''],['WK','e'],['WJ',''],['WJ','i']
])for(const weps of ['∞','0','1','2','3','11','12','17','18','23','24','48'])
  for(const stock of ['1','7','24','61'])for(const boost of [0,1])
    batch('ammo_bullets',id,kind,1,stock,{wep:token('i02139'),wepk,weps,wepsk,boost})

const normal={att:0,def:0,sp:175,msp:310,hp:245,mhp:570,exp:4,baseexp:9,wp:0,wk:0,wg:0,wc:0,wd:0,wf:0}
for(const [kind,id]of Object.entries({MA:'i00051',MD:'i00052',ME:'i00860',MS:'i01203',MH:'i01202',MV:'i00775'})){
  const stats=['MA','MD'].includes(kind)?[0,499,500,501,1000,1500,2100,2480,2499,2500,2501,6000]:
    kind==='MV'?[0,499,500,501,1000,1400,1880,1899,1900,1901,2000]:[1]
  for(const n of stats)for(const e of [1,4,5,12,25,100])for(const qty of ['1','2','∞'])for(let i=0;i<3;i++){
    const p={...normal,att:n,def:n}
    let left=n
    for(const [i,key]of ['wp','wk','wg','wc','wd','wf'].entries()){
      p[key]=Math.floor(left/(6-i));left-=p[key]
    }
    batch('enhance',id,kind,e,qty,p)
  }
}
for(const [kind,id] of Object.entries({Ca:'i00792',Cp:'i00793',Cu:'i00794',Ci:'i00795',Ce:'i00796',Cw:'i00797',Cx:'i00792'}))
  for(const inf of ['','p','u','i','e','w','hbaf','puiewhbaf','ppufff','bfpe'])
    for(const nightmare of [0,1])for(const qty of ['1','3','∞']){
      batch('cure',id,kind,1,qty,{inf,clbpara:{c25_poison_owner:31,severe_inf:{nightmare,bleeding:1}}})
    }

const php=spawnSync(process.env.DTS_PHP??'php',['-d','short_open_tag=1','-d','memory_limit=384M','tests/reference/supplies.php'],
  {encoding:'utf8',input:unmapped(JSON.stringify(inputs)),maxBuffer:24_000_000})
if(php.status!==0||php.error)throw php.error??Error(php.stderr.slice(0,370))
assert.equal(php.stderr,'')
const expected=php.stdout.trim().split('\n').map(s=>JSON.parse(s))
assert.equal(expected.length,inputs.length)
const catalog=new Catalog('.')
let daily=[]
const c=new RuleContext({modules,strict:true,seed:1,budget:18000000,
  constants:{IN_GAME:true,GAME_ROOT:'/',CURSCRIPT:'game'},
  globals:{log:'',club_skills:1,ending_routes_v2:1,nosta:'∞',upexp:999999},
  overrides:{get_clbpara:p=>p,daily_bingo_event:(_,code)=>{daily.push(+code)},
    elevator_has_skill:(p,id)=>+id===723&&!!R.value(p).boost,elevator_skill_value:()=>2}})
for(const unit of ['item.ammo','item.cure','item.enhance','severe_status.func'])c.include('include/game/'+unit+'.php',c.globals,true)
for(const cfg of ['combatcfg','resources'])c.run('gamedata/cache/'+cfg+'_1.php')
const errors=[],labels=[],seen=new Set()
let loss=0,cures=0,loads=0
for(const [n,[seed,name,idx,profile]] of inputs.entries()){
  const data=R.temp(R.from(profile))
  const g=c.globals
  g.log='';g.mode='item';daily=[];c.reseed(seed)
  c.f['item_'+name](idx,data)
  const p=R.plain(data.value)
  const actual=[JSON.parse(unmapped(JSON.stringify(p))),g.mode,daily,c.f.mt_rand(0,999999)]
  if(name==='enhance'&&(p.att<profile.att||p.def<profile.def||p.wp<profile.wp))loss++
  if(name==='ammo_bullets'&&p.weps!==profile.weps)loads++
  if(daily.includes(702))cures++
  const message=expected[n].pop()
  try{assert.deepEqual(actual,expected[n])}catch(e){if(errors.length<4)errors.push([n,seed,name,profile,e.message.slice(0,354)])}
  if(!seen.has(g.log)){
    seen.add(g.log)
    for(const locale of ['zh-Hans','zh-Hant','en']){
      const content=plain(catalog.render(g.log,locale))
      assert.doesNotMatch(content,/[⟪⟫⟦⟧⟬⟭]/)
      if(locale==='en')assert.doesNotMatch(content,/\p{Script=Han}/u)
      if(locale==='zh-Hans'&&content!==message.trim()&&labels.length<4)labels.push([n,name,message,content])
    }
  }
}
console.log({examples:inputs.length,...summary,loss,cures,loads,displays:seen.size})
if(errors.length||labels.length)console.log(JSON.stringify({errors,labels}).slice(0,2733))
assert.deepEqual(errors,[])
assert.deepEqual(labels,[])
assert.ok(loss>0&&cures>0&&loads>0)
