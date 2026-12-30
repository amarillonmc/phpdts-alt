// Compare the actual PHP and Node.js combat stages and the next die roll.
// A fixed stream is used for both rand() and the injected diceroll function.
import assert from 'node:assert/strict'
import {spawnSync} from 'node:child_process'
import {isDeepStrictEqual} from 'node:util'
import fs from 'node:fs'
import {RuleContext} from '../../packages/engine/context.mjs'
import {modules} from '../../packages/rules/modules.mjs'
import {Catalog} from '../../apps/server/catalog.ts'
import * as R from '../../packages/engine/values.mjs'
import {originals} from '../../tools/port/object-data.mjs'

let events=[]
const catalog=new Catalog('.')
const c=new RuleContext({modules,strict:true,seed:42,budget:30000000,
  constants:{IN_GAME:true,GAME_ROOT:'/',CURSCRIPT:'game'},
  globals:{log:'',now:1000,gamecfg:1,ending_routes_v2:1,club_skills:1,nosta:'∞'},
  overrides:{
    addnews:(...args)=>{events.push(args.map(x=>R.plain(R.value(x))))},
    diceroll:n=>c.random(0,n),get_clbpara:x=>x,
    config:(name,id)=>{assert.equal(name,'dissociation');assert.equal(+id,1);return 'gamedata/cache/dissociation_1.php'}
  }})
for(const script of ['game/combat.func','game/revcombat.func','game/severe_status.func','game/title_rewards.func'])
  c.include('include/'+script+'.php',c.globals,true)
for(const cfg of ['combatcfg','resources'])c.run('gamedata/cache/'+cfg+'_1.php')
const f=c.f,g=c.globals
const ranges=[-9999,-1,0,1,99,1_000_000,20_000_000]
for(const d of [100,150,200,250,300,400,500,600,750,1000,5000,10000,50000,200000,500000])
  ranges.push(d-1,d,d+1)
const kinds=R.keys(g.skill_dmg)
const effects=R.keys(g.ex_base_dmg)
const wings=['','⟦m00010⟧⟦m00011⟧','⟦m00010⟧⟦m00012⟧','⟦m00010⟧⟦m00013⟧','⟦m00010⟧⟦m00014⟧','⟦m00010⟧⟦m00015⟧']
assert.equal(kinds.length,9)
assert.equal(effects.length,8)
const common={nick:0,type:0,race:0,hp:740,mhp:1000,inf:'',sp:100,rage:0,club:0,clbpara:{skill:[]}}
const battles=[]
for(const kind of kinds)for(const other of kinds)for(const pose of [0,1,2,3,4,5,6,7])
for(const tactic of [0,1,2,3,4])for(let phase=0;phase<3;phase++){
  const n=battles.length,seed=15485863+n*971
  const p={...common,name:'Alpha',nm:'Alpha',wep_kind:kind,wep_range:g.rangeinfo[kind],
    base_att:[20,99,300,999,7065,90000,100000000][n%7],
    wep_skill:[1,25,80,199,200,399,400,599,600,799,800,819,3000][n%13],
    wepe:[1,20,70,100,500,9000,60000][(n+2)%7],weps:[1,2,3,4,8,100,'∞'][n%7],
    ex_keys:n%4?['r']:[],ex_attack_keys:n%17===0?[...effects]:[effects[n%8]],
    hp:[0,1,500,999,1000,1100][n%6],inf:['','h','i','e','hie'][n%5],clbpara:{skill:[]}}
  const q={...common,name:'Bravo',nm:'Bravo',wep_kind:other,wep_range:g.rangeinfo[other],pose,tactic,
    base_def:[10,97,90,250,800,10_000,1_500_000,60,549,3,1][n%11],
    mhp:[999,6000,59999,60000,60001,70000,9000000][n%7],clbpara:{skill:[]},
    inf:['','i','e','w','iew','u','pi','ue','puiwe'][(n+phase)%9]}
  if(n%7===1)p.is_dfight=1
  if(n%37===1)q.is_dfight=1
  if(n%4===0)q.clbpara.fcg_counter_debuff=1
  if(n%11===5)p.is_wpg=1
  if(n%17===2)p.flash_tickled=1
  if(n%19===1)p.bskill_set_card=true
  if(n%23===1)p.clbpara.skill.push('npc_ammo_roulette')
  if(n%5===1)p.sldr_flag=1
  if(n%13===1)p.skill_c7_overload=true
  if(n%13===2)p.bskill_c8_catalyst=1
  if(n%13===3)p.bskill_c5_higheg=1
  if(n%17===3)p.skill_buff_annihil=1
  p.att=p.base_att
  if(n%7===0)q.ex_def_flag=1
  if(n%7===2)q.ex_def_flag=2
  if(n%7===3)q.ex_def_flag=['i','u']
  if(n%5===2)q.race=1
  if(n%5===4){q.race=2;q.arb=wings[1+Math.floor(n/5)%5]}
  if(n%13===0){p.race=2;p.arb=wings[1+n%5]}
  if(n%11===1){q.nick=72;q.clbpara.skill.push('tl_reward_72');q.clbpara.tr_72=n%3;q.rage=n%256}
  if(n%13===5){q.clbpara.skill.push('npc_bonearmor');q.sp=n%100}
  if(n%11===4)p.clbpara.skill.push('npc_snow_sight')
  if(n%7===3){p.clbpara.curses={confusion:1,illluck:1};p.clbpara.illluck=.75}
  if(n%5===4)p.clbpara.nightmare_layers=n%21
  if(n%5===3)p.clbpara.animal_debuff={4:n%13}
  if(n%11===2){p.clbpara.jam_until=999+phase;p.clbpara.jam_strength=.35}
  battles.push([seed,n%3===0?12:0,n%2,p,q])
}
const restore=s=>s.replace(/⟦([a-z]\d{5})⟧/g,(_,id)=>originals[id])
const input=restore(JSON.stringify({ranges,battles}))
const php=spawnSync(process.env.DTS_PHP??'php',['-d','short_open_tag=1','-d','memory_limit=512M','tests/reference/combat.php'],
  {input,maxBuffer:40*1024*1024,encoding:'utf8'})
if(php.status!==0||php.error)throw php.error??Error(php.stderr.slice(0,600)+' '+php.stdout.slice(0,500))
const ref=JSON.parse(php.stdout)
const localize=(t,lang)=>catalog.render(t,lang)
const unique=new Set()
for(const [i,d] of ranges.entries()){
  for(const name of ['checkdmg','revcombat\\checkdmg']){
    events=[]
    f[name]('Alpha','Bravo',d)
    const zh=events.map(([n,type,word])=>[n,type,localize(word,'zh-Hans')])
    assert.deepEqual(zh,ref.bulletins[i],name+' '+d+' '+JSON.stringify(zh))
    for(const [,type,text] of events){
      assert.equal(type,'damage')
      for(const lang of ['en','zh-Hant']){
        const line=localize(text,lang)
        assert.ok(line.includes('Alpha')&&line.includes('Bravo')&&!/[⟪⟫⟦⟧]/.test(line),line)
        if(lang==='en')assert.doesNotMatch(line,/\p{Script=Han}/u)
        if(d<0||d>=50000)assert.ok(line.includes(String(Math.abs(d))),line)
      }
      unique.add(text.slice(0,8))
    }
  }
}
assert.equal(unique.size,16)
const names='range counter debuff hit hits attacks injuries wear normal extra sum elements inf hp sp rage title72 ownSP catalyst enmity garrison events next'.split(' ')
const norm=x=>JSON.parse(JSON.stringify(x,(_,v)=>typeof v==='number'?Math.round(v*1e8)/1e8:v))
const mismatch={},samples=[],english=new Map(),seen=new Set()
let many=0,debuff=0,shield=0,contact=0,afflictions=0
for(const [n,[seed,weather,active,att,def]] of battles.entries()){
  const a=R.temp(R.from(att)),b=R.temp(R.from(def))
  g.weather=weather;g.log='';events=[];c.reseed(seed)
  const combat=name=>f['revcombat\\'+name](a,b,active)
  const stat=name=>f['revattr\\'+name](a,b,active)
  const range=combat('calc_counter_range'),rate=combat('calc_counter_rate')
  const hit=stat('get_hitrate_rev')
  R.put(a.value,'hitrate',hit)
  stat('get_hit_time_rev')
  const normal=stat('get_original_dmg_rev'),extra=stat('get_original_fix_dmg_rev')
  const elements=R.plain(stat('get_original_ex_dmg'))
  const p=a.value,q=b.value
  const result=norm([range,rate,!!q.clbpara.fcg_counter_debuff,
    hit,p.hitrate_times,p.hitrate_max_times,p.inf_times,p.wep_imp_times,normal,extra,p.original_dmg,
    elements,q.inf,q.hp,q.sp,q.rage,q.clbpara.tr_72??0,p.sp,p.bskill_c8_catalyst??0,
    stat('calc_enmity_losshpr'),stat('calc_garrison_losshpr'),events,c.random()])
  const req=norm(ref.battles[n])
  assert.equal(result.length,names.length)
  assert.equal(req.length,names.length)
  for(const [j,key] of names.entries()){
    if(!isDeepStrictEqual(req[j],result[j])){
      mismatch[key]=(mismatch[key]??0)+1
      if(samples.length<18)samples.push([n,key,req[j],result[j]])
    }
  }
  if(p.hitrate_max_times>1)many++
  if(def.clbpara.fcg_counter_debuff)debuff++
  if(q.clbpara.tr_72>(def.clbpara.tr_72??0))shield++
  if(range)contact++
  afflictions+=events.length
  if(g.log){
    const tag=g.log.replace(/\d+(?!\d*⟫)/g,'#')
    if(!seen.has(tag)){
      seen.add(tag)
      const en=localize(g.log,'en')
      if(/[\p{Script=Han}⟪⟫⟦⟧]/u.test(en))english.set(tag,en)
    }
  }
}
fs.mkdirSync('.work/report',{recursive:true})
fs.writeFileSync('.work/report/combat-check.json',JSON.stringify({mismatch,samples,english:[...english],warnings:ref.warnings},null,2))
console.log({bulletins:ranges.length*2,tiers:unique.size,battles:battles.length,fields:names.length,
  many,debuff,shield,contact,afflictions,mismatch,english:english.size,referenceNotices:Object.keys(ref.warnings).length})
if(samples.length)console.log(samples.slice(0,4))
assert.deepEqual(mismatch,{})
assert.equal(english.size,0)
assert.equal(Object.keys(ref.warnings).length,0)
