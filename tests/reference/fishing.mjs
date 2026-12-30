// Compare the executable fishing state machine and loot tables against
// BUFFALO. Only the DB-facing observations and elapsed time are controlled.
import assert from 'node:assert/strict'
import {spawnSync} from 'node:child_process'
import {isDeepStrictEqual} from 'node:util'
import {readFileSync,writeFileSync,mkdirSync} from 'node:fs'
import {modules} from '../../packages/rules/modules.mjs'
import {RuleContext} from '../../packages/engine/context.mjs'
import * as R from '../../packages/engine/values.mjs'
import {originals} from '../../tools/port/object-data.mjs'
import {inventory,token} from '../integration/solo.mjs'
import {Catalog} from '../../apps/server/catalog.ts'

const zh=JSON.parse(readFileSync('tools/port/language-ids.json','utf8'))
const restore=text=>text.replace(/⟦([a-z]\d{5})⟧|⟪(\d{6})⟫/g,(s,key,id)=>originals[key]??zh[id]??s)
const norm=x=>JSON.parse(JSON.stringify(x,(_,v)=>typeof v==='string'?restore(v):
  typeof v==='number'?Math.round(v*1e8)/1e8:v))
let ending=true,rest=0
const c=new RuleContext({modules,strict:true,seed:42,budget:24000000,
  constants:{IN_GAME:true,GAME_ROOT:'/',CURSCRIPT:'game'},
  globals:{log:'',now:1,weather:0,tablepre:'bra_',hospitals:R.list([7])},
  overrides:{get_clbpara:data=>data,race_is:(p,id)=>Number(p.race)===id,
    ending_routes_enabled:()=>ending,severe_rest:(_,sec)=>{rest+=sec}}})
c.run('include/game/fishing.func.php')
const f=c.f,g=c.globals,cfg=f.fishing_cfg(true)
const items=Object.keys(originals).filter(key=>key[0]==='i').map(token)
const rods=R.keys(cfg.fishing_rods)
assert.equal(rods.length,7)
const gear=['',...rods,token('i00600'),token('i02722')+'[+5]',token('i00767')+'[+5]']
const places=[...R.keys(cfg.fishing_places).filter(v=>v!=='default').map(v=>[0,+v]),
  ...R.keys(cfg.fishing_bay_places).map(v=>[3,+v]),[0,0],[0,2],[0,50],[1,3],[2,4],[3,3]]
const periods=R.keys(cfg.fishing_time_bonus)
const weathers=R.keys(cfg.fishing_weather_bonus).map(Number).concat([2,10,11,14,15])
const body=(i,at,rod)=>({
  pgroup:at[0],pls:at[1],horizon:i%3,race:i%2?4:0,pose:i%7===1?5:1,ara:rod,aras:rod?10:0,
  arask:['','z','Z','Zz','M','D','m'][i%7],arh:token('i00765'),arhs:i%3,
  arf:token('i00768'),arfs:i%4,arfsk:'',arhsk:''
})
const spots=[]
for(const at of places)for(const dry of [0,1,2])for(const rod of gear){
  const n=spots.length
  const p=body(n,at,rod)
  if(n%7===2)p.aras='0'
  if(n%5===1)p.aras='∞'
  spots.push([n%2===0,dry,p])
}
const draws=[]
for(const [n,at] of places.entries())for(let j=0;j<90;j++){
  const i=draws.length
  draws.push([17+i*47351,weathers[(n+j)%weathers.length],body(i,at,gear[(n+j)%gear.length]),
    periods[i%periods.length],j%7,i%11===0])
}
const empty=inventory()
const loadout=(i,at,rod)=>({...body(i,at,rod),...empty,att:100,def:90,hp:i%8===0?1:268,
  mhp:300,sp:246,msp:320,weps:0,arbs:i%2,arbsk:i%3===0?'D':'',arts:0,inf:i%5?'':'a',ss:5,mss:100,
  wp:31,wk:32,wg:33,wc:34,wd:35,wf:36,rp:25,rage:230,money:130,state:i%4,endtime:5000,
  clbpara:{randver1:i%128,randver3:i%5?123:990}})
const trips=[]
const times=[0,19,20,21,39,40,59,80,100,140,159,160,161,240,480,750,1499,2399,2400,2440,14400]
for(let i=0;i<252;i++){
  const at=places[(i*7)%places.length],rod=gear[(i*3)%gear.length]
  const p=loadout(i,at,rod)
  if(i%5===0)p.clbpara.fishing_spot={pls:p.pls,pgroup:p.pgroup,count:[0,4,5,7,8,90][i%6],warn_half:0,warn_empty:0}
  if(i%7===0)p.clbpara.fishing_spot={pls:1000,pgroup:2,count:24,warn_half:1,warn_empty:1}
  const dt=times[i%times.length]
  const target=1704067200+3600*[0,4,5,10,11,16,17,21,22,23][i%10]
  trips.push([123+i*5309,target-dt,weathers[i%weathers.length],dt,Math.floor(i/9)%3,
    [0,0,1,4,7,120,125,0][i%8],i%6,i%4,p])
}
const basketItem=(id,type,qty,flags='',effect=220,para='')=>({
  name:token(id),type,effect,quantity:qty,attribute:flags,itmpara:para
})
const baskets=[]
for(let i=0;i<11;i++){
  const p=loadout(i,places[0],gear[0])
  for(let n=1;n<=Math.min(i,6);n++)Object.assign(p,{['itm'+n]:token('i00947'),['itms'+n]:1})
  if(i===7)Object.assign(p,{itm0:token('i00947'),itms0:1})
  if(i>7)Object.assign(p,{itm2:token('i02645'),itmk2:i===8?'DA':'Z',itms2:1,
    itmpara2:i===9?'broken':JSON.stringify([{itm:token('i03137'),itmk:'HH',itme:'220',itms:2,itmsk:'',itmpara:''}])})
  const base=basketItem('i03137','HH',1),rod=basketItem('i02644','DA',9,'ZN'),
    gift=basketItem('i00320','🎆D','∞'),mine=basketItem('i03266','TN',1)
  baskets.push([p,[base,rod,base,rod,gift,gift,mine,mine,{...base,effect:221},{...base,attribute:'Z'},
    {...base,itmpara:'{"foo":1}'}]])
}
const args={items,spots,draws,trips,baskets}
const php=spawnSync(process.env.DTS_PHP??'php',['-d','short_open_tag=1','tests/reference/fishing.php'],{
  encoding:'utf8',input:JSON.stringify(norm(args)),maxBuffer:32*1024*1024,timeout:140000,windowsHide:true})
if(php.status!==0||php.stderr)throw Error('PHP failed '+(php.stderr||php.stdout||php.error).toString().slice(0,760))
const reference=JSON.parse(php.stdout),mismatches={},examples={},totals={}
const check=(group,i,actual)=>{
  totals[group]=(totals[group]??0)+1
  const a=norm(R.plain(actual)),e=norm(reference[group][i])
  if(!isDeepStrictEqual(e,a)){
    mismatches[group]=(mismatches[group]??0)+1
    const list=examples[group]??=[]
    if(list.length<3)list.push({i,expected:e,actual:a,input:args[group][i]})
  }
}
class AnglingDB {
  writes=[]
  index=0
  constructor(seeds=0,bodies=0){this.seeds=seeds;this.bodies=bodies}
  query(s){
    if(s.startsWith('SELECT pid,name FROM')){this.index=0;return 1}
    if(s.startsWith('SELECT pid FROM'))return 2
    if(s.startsWith('UPDATE bra_players SET pls=')){this.writes.push(s);return true}
    throw Error('Unknown fishing request '+s)
  }
  num_rows(){return this.seeds}
  fetch_array(id){
    if(id!==1||this.index>=this.bodies)return false
    this.index++
    return R.from({pid:10+this.index,name:'Body'+this.index})
  }
  array_insert(name,data){this.writes.push([name,R.plain(data)])}
}
const catalog=new Catalog('.'),logs=new Set(),distinct=new Set()
function observe(){
  const s=R.str(g.log)
  if(!s)return
  logs.add(s)
}
for(const [i,name] of items.entries()){
  const p=R.from({race:4,ara:name,aras:1,arask:'Zz'})
  check('items',i,[f.fishing_is_cookable_fish(name),f.fishing_is_fish_food(name),
    f.fishing_fishfolk_food_mult(p,name),f.fishing_rod_info(p)])
}
for(const [i,[end,dry,p]] of spots.entries()){
  ending=end
  g.fishing_dryland_mode=dry
  const d=R.from(p)
  check('spots',i,[f.fishing_is_water_spot(p.pls,p.pgroup),f.can_fishing(p.pls,d),f.fishing_rod_info(d)])
}
ending=true
for(const [i,[seed,weather,p,time,seeds,said]] of draws.entries()){
  Object.assign(g,{log:'',weather})
  c.reseed(seed)
  const d=R.temp(R.from(p)),chirp=R.temp(said)
  const caught=f.fishing_draw_item(d,cfg,f.fishing_is_water_spot(p.pls,p.pgroup),
    f.fishing_rod_info(d.value),p.race===4,time,seeds,chirp)
  distinct.add(caught.name)
  check('draws',i,[caught,chirp.value,f.mt_rand()])
  observe()
}
let moved=0,propped=0,catches=0,ground=0
for(const [i,[seed,now,weather,dt,dry,cap,seeds,bodies,d]] of trips.entries()){
  const db=new AnglingDB(seeds,bodies),p=R.temp(R.from(d))
  Object.assign(g,{mode:'command',log:'',db,now,weather,fishing_dryland_mode:dry,fishing_max_checks:cap})
  rest=0
  c.reseed(seed)
  f.start_fishing(p)
  const start=g.mode
  g.now+=dt
  f.check_fishing(p)
  const active=R.plain(p.value.clbpara)
  catches+=active.fishing?.caught_items?.length??0
  f.end_fishing(p)
  moved+=db.writes.filter(v=>typeof v==='string').length
  if(rest)propped++
  check('trips',i,[start,active,p.value,g.mode,rest,db.writes,f.mt_rand()])
  observe()
}
for(const [i,[d,caught]] of baskets.entries()){
  const db=new AnglingDB(),p=R.temp(R.from(d))
  Object.assign(g,{log:'',db})
  f.create_fish_basket(p,R.from(caught))
  ground+=db.writes.length
  check('baskets',i,[p.value,db.writes])
  observe()
}
const trErrors=[]
for(const raw of logs){
  const line=catalog.render(raw,'en')
  if(/[⟦⟧⟪⟫⟬⟭\p{Script=Han}]/u.test(line))trErrors.push(line)
}
const report={totals,mismatches,examples,moved,propped,catches,ground,distinct:[...distinct],logs:[...logs],trErrors,warnings:reference.warnings}
mkdirSync('.work/report',{recursive:true})
writeFileSync('.work/report/fishing-diff.json',JSON.stringify(report))
console.log({totals,mismatches,moved,propped,catches,ground,distinct:distinct.size,logs:logs.size,english:trErrors.length,referenceNotices:Object.keys(reference.warnings).length})
assert.deepEqual(mismatches,{},'See .work/report/fishing-diff.json')
assert.equal(trErrors.length,0,trErrors[0]?.slice(0,130))
