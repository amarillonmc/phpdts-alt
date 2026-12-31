// Compare complete BUFFALO special attack sequences, not only the damage
// number. Use real weapon_loss, armor_hurt, injury, payment and curse code.
// The caller delivers up to four successive hits before removing HP so every
// threshold can also be exercised with a fixed target and identical gear.
import assert from 'node:assert/strict'
import {spawnSync} from 'node:child_process'
import {isDeepStrictEqual} from 'node:util'
import {impactContext} from './impact-context.mjs'
import * as R from '../../packages/engine/values.mjs'
import {Catalog} from '../../apps/server/catalog.ts'

const catalog=new Catalog('.')
const c=impactContext()
const f=c.f,g=c.globals
const key=id=>'⟦'+id+'⟧'
const name=i=>key('n'+String(i).padStart(5,'0'))
const kit=['arb','arh','ara','arf']
const choose=(i,...a)=>a[i%a.length]
const skills=s=>s.split(' ').filter(Boolean).map(k=>'npc_'+k)
const person=(pid,kind,id,powers)=>({
  pid,name:kind?name(id):pid===5?'Arden':'Bo',nm:kind?name(id):pid===5?'Arden':'Bo',
  type:kind,club:0,race:0,nick:0,lvl:6,horizon:0,rp:0,inf:'',state:0,action:'',bid:0,tactic:0,
  hp:400,mhp:500,sp:199,msp:470,def:90,att:80,wf:650,wepk:'WK',wep_kind:'K',wepe:70,weps:41,
  wepsk:'p',weppara:'',wep:key('i00588'),art:'',artk:'',ex_keys:[],rage:90,pass:'',
  clbpara:{skill:skills(powers)}
})
const cases={
  press:[39,221,'hydraulic'],lock:[34,213,'rook_lock'],rounds:[39,222,'ammo_roulette'],
  wrench:[37,234,'gnaw'],anger:[37,232,'fighting_spirit gnaw endurance joint_lock'],
  ambush:[39,228,'blood_poison stealth'],blade:[39,223,'deathomen'],strings:[39,226,'wire'],
  shadow:[34,218,'shadow_mark'],head:[34,214,'headshot'],shoot:[39,222,'lockhead'],
  spirit:[34,219,'nightmare magicbee'],domain:[39,227,'nightmare_domain'],
  echo:[37,90,'sequence fate_record'],fist:[37,229,'honor_fist'],
  flame:[39,224,'white_phosphorus spark blood_draw'],energy:[39,227,''],
  shield:[34,219,''],limits:[34,213,'headshot']
}
function setup(kind,i){
  const [type,id,powers]=cases[kind]
  const holder=i%5
  const p=person(5,holder<3?type:0,id,powers)
  const q=person(51,holder===4?34:0,219,'')
  if(i%11===5){p.clbpara.talent_skills=Object.fromEntries(p.clbpara.skill.map(k=>[k,1]));p.clbpara.skill=[]}
  if(i%31===3)p.erc_retro=1
  const j=Math.floor(i/5)
  p.sp=choose(j,19,20,29,30,39,40,49,50,59,60,79,80,81,120,199,400)
  p.is_counter=kind==='lock'?i%7!==3?1:0:i%3===0?1:0
  if(j%3===2)p.erc_lock=1
  p.horizon=q.horizon=j%11===2?2:0
  q.race=i%6
  q.club=j%2?8:4
  q.tactic=i%4
  if(i%5===1)q.skill_buff_shield=1
  if(i%4===0)q.artk='AA'
  if(i%7===1)q.clbpara.skill.push('npc_bonearmor')
  if(j%7===1)q.clbpara.severe_rest_elapsed=179
  if(j%9===1)q.clbpara.curses={betrayal:1}
  if(i%9===2)q.clbpara.shadow_chain={target:5,stacks:2}
  const index=(i*17+2)%19
  for(const [k,part] of kit.entries()){
    if(!(index&(1<<k)))continue
    q[part]='Plate '+k
    q[part+'k']='D'+part.at(-1).toUpperCase()
    q[part+'e']=40+k
    q[part+'s']=choose(i+k*3,1,2,4,5,6,7,8,9,16,101,'∞','8','0')
    q[part+'sk']='v'
    q[part+'para']=''
  }
  q.weps=choose(i,1,4,7,'∞','1','0',8,30)
  q.wepe=choose(j,1,5,6,7,8,20,1200)
  q.wep_kind=choose(i,'K','D','B','P','G','J','F','C')
  q.wepk='W'+q.wep_kind
  if(j%6===5)q.pass='bot'
  if(kind==='press'){
    q.clbpara.hydraulic_mark=i%4
    q.clbpara.hydraulic_soft=j%4
  }
  if(kind==='wrench')q.clbpara.gnaw_hits=i%8
  if(kind==='anger')q.clbpara.animal_spirit=choose(j,100,59,58,51,50,49,9,8,1,0)
  if(kind==='ambush'){
    q.clbpara.blood_poison=j%5
    q.clbpara.blood_poison_soft=i%4
    if(i%3===0&&p.type){p.type=34;p.name=p.nm=name(220);p.clbpara.er_sub=7}
  }
  if(kind==='blade')q.clbpara.deathomen=i%4
  if(kind==='strings')q.clbpara.wire=i%3
  if(kind==='shadow'){
    p.clbpara.shadow_chain={target:i%2?51:52,stacks:i%3}
    q.clbpara.sanbu_shadow={stacks:j%3,until:choose(i,999,1000,1001,1200)}
  }
  if(kind==='domain')q.clbpara.nightmare_layers=i%11
  if(kind==='echo'||kind==='shield'){
    q.type=34;q.name=q.nm=name(219)
    if(kind==='echo')q.clbpara.skill.push('npc_sequence','npc_fate_record')
    else{
      q.clbpara.skill.push('npc_talisman','npc_nightmare_domain','npc_rook_lock')
      q.clbpara.talisman_layers=i%4
    }
  }
  if(kind==='energy'){
    q.clbpara.skill.push('npc_stalwart','npc_bookworm','npc_honor_guard','npc_weak_analysis')
    q.sp=p.sp
    p.clbpara.nightmare_layers=i%12
    if(i%4===0)p.clbpara.curses={illluck:1,weakness:1}
    if(i%4===1)p.erc_selfstrike=1
    if(i%4===2)p.erc_prefetched_by=q.pid
    if(i%7===0)p.clbpara.prefetch_damage=520
  }
  if(kind==='flame'){p.wf=choose(i,17,125,360,4000,7500);q.inf=i%2?'u':'a'}
  if(kind==='fist')q.hp=choose(i,29,50,75,100,119,124,125,126,150,180,205,245,251,400)
  if(kind==='limits'){
    q.type=i%3===2?38:19
    q.name=q.nm=name(i%3===0?32:i%3===1?33:222)
    if(q.type===38){q.clbpara.sendo_qid='QD3';if(j%5===3)q.clbpara.sendo_subdued=1}
  }
  const damage=choose(i*13+j,1,10,49,159,160,169,190,199,200,249,250,265,321,339,340,350,399,400,401,0,49000,800,550,3299)
  return ['pressure',98393+i*863, p,q,damage,i%17===2?1:i%7?2:4]
}
const local=v=>JSON.parse(catalog.render(JSON.stringify(v),'zh-Hans'))
const flat=t=>t.replace(/<[^<>]+>/g,'').replace(/\s+/g,'')
const totals={tests:0,hits:0,changedWeapon:0,noWeapon:0,armorBroken:0,damaged:0,head:0,evaded:0,incapacitated:0}
const notes=new Set(),words=new Set(),warnings=new Set()
for(const test of Object.keys(cases)){
  if(process.argv[2]&&!new RegExp(process.argv[2]).test(test))continue
  const input=Array.from({length:512},(_,i)=>setup(test,i))
  const ref=spawnSync(process.env.DTS_PHP??'php',['-d','short_open_tag=1','tests/reference/impact.php'],{
    encoding:'utf8',input:input.map(item=>JSON.stringify(local(item))).join('\n')+'\n',maxBuffer:12_000_000,
    env:{...process.env,DTS_IMPACT_WARNINGS:'1'}})
  if(ref.error)throw ref.error
  assert.equal(ref.status,0,test+': '+ref.stderr.slice(-460)+' '+ref.stdout.slice(-220))
  for(const err of Object.keys(JSON.parse(ref.stderr)))warnings.add(err)
  const rows=ref.stdout.trim().split('\n').map(s=>JSON.parse(s))
  assert.equal(rows.length,input.length)
  for(const [i,[,seed,p,q,dmg,count]] of input.entries()){
    g.log=''
    c.reseed(seed)
    const a=R.temp(R.from(p)),b=R.temp(R.from(q)),damage=[]
    for(let n=0;n<count;n++){
      const amount=f.erc_damage(a,b,dmg)
      damage.push(amount)
      f.erc_hit(a,b,amount)
      totals.hits++
    }
    const result=local([damage,R.plain(a.value),R.plain(b.value),f.rand(0,999999)])
    const expected=rows[i],log=expected.pop()
    if(!isDeepStrictEqual(result,expected)){
      try{assert.deepEqual(result,expected)}catch(e){throw Error(test+' '+i+' '+e.message.slice(0,860))}
    }
    const translated=['zh-Hans','zh-Hant','en'].map(lang=>catalog.render(g.log,lang))
    assert.doesNotMatch(translated.join(''),/[⟬⟦⟪]/u)
    assert.doesNotMatch(translated[2],/\p{Script=Han}/u)
    if(flat(translated[0])!==flat(log)&&notes.size<5)notes.add(test+' '+i+' '+flat(log).slice(0,186)+' / '+flat(translated[0]).slice(0,186))
    for(const line of translated[2].split(/<br\s*\/?>/gi)){
      const message=line.replace(/<[^<>]+>/g,'').trim()
      const pattern=message.replace(/\d+/g,'#')
      if(!message||words.has(pattern))continue
      words.add(pattern)
      if(process.env.DTS_EVENT_LINES)console.log(test,message)
    }
    const t=b.value
    if(t.wepe!==q.wepe)totals.changedWeapon++
    if(t.wep_kind==='N')totals.noWeapon++
    if(kit.some(k=>q[k+'e']&&!t[k+'e']))totals.armorBroken++
    if(kit.some(k=>q[k+'s']&&q[k+'s']!==t[k+'s']))totals.damaged++
    if(t.gg_flag===61)totals.head++
    if(dmg>0&&damage.includes(0))totals.evaded++
    if(t.clbpara.sendo_subdued&&!q.clbpara.sendo_subdued)totals.incapacitated++
    totals.tests++
  }
  if(process.env.DTS_VERBOSE)console.log('matched',test,input.length)
}
console.log({...totals,notes:[...notes],warnings:[...warnings].slice(0,7),logs:words.size})
assert.equal(notes.size,0)
assert.equal(warnings.size,0)
if(!process.argv[2])for(const [field,n] of Object.entries(totals))assert.ok(n>0,field)
