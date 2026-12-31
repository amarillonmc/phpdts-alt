// Compare post-hit character changes, including every inventory slot
// and the next die roll, against an independent PHP process.
import {spawnSync} from 'node:child_process'
import {isDeepStrictEqual} from 'node:util'
import assert from 'node:assert/strict'
import {impactContext} from './impact-context.mjs'
import * as R from '../../packages/engine/values.mjs'
import {Catalog} from '../../apps/server/catalog.ts'

const catalog=new Catalog('.')
const c=impactContext()
const f=c.f,g=c.globals
Object.assign(g,{active_obbs:51,chase_active_obbs:49,chase_obbs:37,dfight_obbs:53})
const pick=(n,...values)=>values[n%values.length]
const me='⟦v00003⟧'
const common={type:0,club:0,race:0,nick:0,lvl:19,inf:'',state:0,action:'',bid:0,pose:0,tactic:0,
 hp:380,mhp:400,artk:'',sp:215,msp:320,wep:'Staff',wepk:'WP',weps:21,wepe:100,wepsk:'',ex_keys:[],rage:109}
function fighters(test,n){
  const active=n%2
  const p={...common,pid:13,name:'Aria',nm:active?me:'Aria',wep_kind:'P',wep_range:1,clbpara:{skill:[]}}
  const q={...common,pid:27,name:'Bow',nm:active?'Bow':me,wep_kind:'C',wep_range:2,clbpara:{skill:[]}}
  const order=n%3
  if(test==='chaos'){
    p.nick=pick(n,0,50,113,0,50,50,0)
    if(p.nick===50)p.clbpara={skill:['tl_reward_50'],tr_50:n%2}
    p.ex_keys=n%9===3?['R','x']:['R']
    p.wepe=pick(n,1,2,3,7,9,13,16,79,148,2900,18256)
    p.weps=pick(n,1,17,2,150,99,10,'∞','3',12999,20001)
    q.hp=pick(n,400,399,1,0,3,59,135,278,20,367,200,401,550)
  }else if(test==='wear'){
    Object.assign(p,{type:89,name:'⟦n00037⟧',nm:'⟦n00037⟧',money:19})
    Object.assign(q,{pass:'',wep:'⟦i00588⟧',wepk:'WK',wep_kind:'K',wepsk:'eu',weppara:'Knife',
      wepe:pick(n,4,7,9,21,39,40,41,95),weps:pick(n,1,7,11,30,'∞'),
      ex_keys:['A','G','e','u','G','K','P','v','🍎']})
    for(const [i,slot] of ['arb','arh','ara','arf'].entries()){
      q[slot]='Armor'+(i+1)
      q[slot+'k']=['DB','DH','DA','DF'][i]
      q[slot+'e']=20
      q[slot+'s']=pick(i+(n>>2),50,9,1,'∞')
      q[slot+'sk']=['A','G','K','P🍎'][i]
      q[slot+'para']='Part'+i
    }
  }else if(test==='warning'){
    const traits=[[],['evade'],['seal'],['shackle'],['evade','seal','shackle'],['evade','shackle']]
    for(const [j,who] of [p,q].entries()){
      const k=j?(n>>3):n
      who.clbpara.skill=traits[k%6].map(s=>'tl_raid_'+s)
      if(k%43===6)who.clbpara.flash={stage:1}
      if(k%41===3)who.type=17
      who.pls=pick(k+Math.floor(n/91),2,3,7,5,4,1,9,6)
      who.pgroup=k%13===4?3:0
      who.hp=pick(k,1,275,380,381,5000)
      who.rp=pick(k>>1,0,99,100,101)
      if(k%29===7)who.clbpara=JSON.stringify(who.clbpara)
    }
    p.step=pick(n>>4,0,1,2,4,8)
    p.sample=pick(n>>2,0,1,3,4,5,8,12,17,25,55,100,234,5029)
  }else if(test==='chase'){
    p.wep_range=n%6
    q.wep_range=(n>>2)%6
    p.type=active?0:14
    q.type=active?90:0
    p.pose=n%8
    q.pose=Math.floor(n/8)%8
    if(n%7===0)q.is_dfight=1
    if(n%5===0)p.is_dfight=1
    if(n%5===1)q.is_counter=1
    if(n%5>=2)q.cannot_counter=1
    if(n%4)p.clbpara.battle_turns=n%9
    if(n%7)q.clbpara.battle_turns=n%6
  }else{
    for(const slot of ['wep','arb','arh','ara','arf','art']){
      q[slot]=n%12?'Shiny':''
      q[slot+'sk']=n%7?'u':'V'
    }
    for(let i=0;i<7;i++){
      q['itm'+i]='Item'+i
      q['itmk'+i]=pick(n+i,'HH','HS','HB','Y','PH','HD','HPS','WK')
      q['itms'+i]=(n+i)%5
      q['itmsk'+i]=pick(n+i,'V','x','q','')
    }
    p.skill_c8_infilt=1
    p.skill_tl_cursetouch=1
    p.clbpara.skillpara={c8_infilt:{lvl:n%7}}
    p.ex_keys=n%4?['V']:[]
    q.inf=pick(n,'','p','pb','pua','u','au','ua','i','e','h','f','a','b')
    q.rage=pick(n,0,1,23,214,215,216,254,255)
    if(q.inf.includes('p'))Object.assign(q.clbpara,{blood_poison:14,blood_poison_soft:9,c25_poison_owner:31})
    if(q.inf.includes('u'))Object.assign(q.clbpara,{phosphorus_burn:1,searing_until:n%3?1500:999})
    if(n%9)q.skill_c9_iceheart=1
  }
  return [test,536017+27*n,p,q,active,order]
}
const fields={chaos:2048,attack:2184,curse:1024,wear:512,chase:1536,warning:3072}
const english=new Set(),mismatches=[],wording=new Map()
const total={forced:0,prevented:0,mutual:0,suppression:0,weapons:0,armor:0,singleTag:0,heals:0,extraWear:0,full:0,double:0,curses:0,poisoned:0,purified:0,dfight:0,chase:0,pchase:0,dropped:0}
const localized=v=>JSON.parse(catalog.render(JSON.stringify(v),'zh-Hans'))
const flat=t=>t.replace(/<[^<>]+>/g,'').replace(/\s+/g,'')
for(const [test,count] of Object.entries(fields)){
  const input=Array.from({length:count},(_,i)=>fighters(test,i))
  const ref=spawnSync(process.env.DTS_PHP??'php',['-d','short_open_tag=1','tests/reference/impact.php'], {
    encoding:'utf8',input:input.map(item=>JSON.stringify(localized(item))).join('\n')+'\n',maxBuffer:12_000_000})
  if(ref.error)throw ref.error
  if(process.env.DTS_IMPACT_WARNINGS)console.log(ref.stderr.slice(0,460))
  assert.equal(ref.status,0,ref.stderr.slice(-460)+' '+ref.stdout.slice(-300))
  const rows=ref.stdout.trim().split('\n').map(s=>JSON.parse(s))
  assert.equal(rows.length,count)
  for(const [i,[kind,seed,p,q,active,mode]] of input.entries()){
    g.log=''
    c.reseed(seed)
    const a=R.temp(R.from(p)),b=R.temp(R.from(q))
    let effect
    if(kind==='chaos'){
      effect=f['revattr\\get_fix_damage'](a,b,active)
      if(effect<0)total.heals++
      if(a.value.wep_imp_times)total.extraWear++
      if(a.value.clbpara.achvars?.full_chaosdmg)total.full++
      if(p.clbpara.tr_50&&!a.value.clbpara.tr_50)total.double++
    }else if(kind==='wear'){
      effect=f['revattr\\attr_extra_89_walksheep'](a,b,active)
      if(b.value.wepk==='WN')total.weapons++
      if(b.value.arbk==='DN')total.armor++
      if(!b.value.arh&&Object.values(b.value.ex_keys).filter(k=>k==='G').length===1)total.singleTag++
    }else if(kind==='warning'){
      Object.assign(g,{arealist:R.from(['7',9,'3',2,'5',4,'1',6]),areanum:mode,areaadd:p.step})
      const d=p.sample
      effect=[f.raid_is_in_warn_area(a.value),f.raid_is_in_warn_area(b.value),f.raid_active_rate_override(a,b),
        f['revbattle\\calc_active_rate'](a,b,mode),f.raid_skill_att_bonus(a,d),
        f.raid_skill_adjust_hitrate(a,b,d),f.raid_action_sp_cost(a,d,'move'),f.raid_action_sp_cost(a,d,'search')]
      effect.push(f.raid_skill_adjust_damage(a,b,d))
      effect.push(f.raid_skill_adjust_damage(b,a,d))
      effect.push(b.value._raid_seal_suppressed!=null)
      f.raid_skills_battle_end(b)
      f.raid_skills_battle_end(a)
      effect.push(f.raid_skill_adjust_damage(b,a,d))
      if(effect[2]===100)total.forced++
      if(effect[2]===0)total.prevented++
      if(effect[2]===100&&f.raid_active_rate_override(b,a)===100)total.mutual++
      if(effect[10]&&effect[9]<effect[11])total.suppression++
    }else if(kind==='attack'){
      effect=f['revcombat\\attack_result_events'](a,b,active)
      if(b.value.rage!==q.rage)total.purified++
      if(Array.from({length:7},(_,i)=>i).some(k=>q['itmk'+k]!==b.value['itmk'+k]))total.poisoned++
    }else if(kind==='curse'){
      effect=f.check_item_edit_event(a.value,b,'tl_cursetouch')
      total.curses+=effect
    }else{
      const rate=f['revbattle\\calc_active_rate'](a,b,mode)
      const distance=f['revattr\\get_battle_range'](a,b,active)
      f['revcombat\\check_can_chase'](a,b,active)
      effect=[rate,distance]
      total[(active?a:b).value.action||'dropped']++
    }
    const result=localized([effect,R.plain(a.value),R.plain(b.value),f.rand(0,999999)])
    const expected=rows[i],log=expected.pop()
    if(!isDeepStrictEqual(result,expected)&&mismatches.length<5){
      try{assert.deepEqual(result,expected)}catch(error){mismatches.push([test,i,error.message.slice(0,510)])}
    }
    const rendered=['zh-Hans','zh-Hant','en'].map(lang=>catalog.render(g.log,lang))
    assert.doesNotMatch(rendered.join(''),/[⟬⟦⟪]/u)
    assert.doesNotMatch(rendered[2],/\p{Script=Han}/u)
    if(flat(rendered[0])!==flat(log)&&wording.size<5)wording.set(flat(log).replace(/\d+/g,'#'),[test,flat(log),flat(rendered[0])])
    for(const part of rendered[2].split(/<br\s*\/?>/gi)){
      const message=part.replace(/<[^<>]+>/g,'')
      const pattern=message.replace(/\d+/g,'#')
      if(!message||english.has(pattern))continue
      english.add(pattern)
      if(process.env.DTS_EVENT_LINES)console.log(message)
    }
  }
  console.log(test,count,'samples',mismatches.length,'differences sampled')
}
console.log({...total,logs:english.size})
assert.deepEqual(mismatches,[])
assert.deepEqual([...wording.values()],[])
for(const [name,value] of Object.entries(total))assert.ok(value>0,name)
