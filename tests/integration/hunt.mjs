// Public evidence, expiring sightings, search memory and one-action combat
// must agree after a language change and a cold restart.
import assert from 'node:assert/strict'
import {inventory,token} from './solo.mjs'
import {players} from './players.mjs'
import {sparring,strip} from './duel-flow.mjs'
import {chance} from '../../packages/engine/chance.mjs'
const meta=p=>JSON.parse(p.clbpara)
const wc=p=>meta(p).wheelchair
export const hunt=(database,log=()=>{})=>players(database,async t=>{
  const {users:[a,b],cmd,enter,player,restart}=t
  let now=Date.now(),seed=510,actions=0
  const attach=()=>{
    const next=t.world.arena.request.bind(t.world.arena)
    t.world.arena.request=(view,input)=>{
      const overrides={...input.overrides,random_int:chance({seed:seed+1000}).random}
      if(input.page==='command'){now+=5100;actions++}
      return next(view,{...input,now,overrides,seed:seed++})
    }
  }
  attach()
  await enter(a,{llm_assist:'1'})
  await enter(b)
  const {a:first,b:second}=await sparring(t.world,a,b)
  const write=(sql,...params)=>t.world.store.turn(({view})=>view.write(sql,...params))
  const change=(name,data)=>write('UPDATE bra_players SET '+Object.keys(data).map(key=>key+'=?').join(',')+
    ' WHERE type=0 AND name=?',...Object.values(data),name)
  const setWc=async patch=>{
    const data=meta(await player(a))
    Object.assign(data.wheelchair,patch)
    await change(a,{clbpara:JSON.stringify(data)})
  }
  const act=async(command,fields={},language='en')=>{
    const r=await cmd(a,command,fields,{language})
    const p=await player(a),text=strip(r.innerHTML?.log)
    log(command,[p.pls,p.hp,p.sp,p.pose,p.action,wc(p)?.hunt_tries].join('/'),text.slice(-245))
    assert.equal(r.assist?.penaltyDivisor,32)
    assert.doesNotMatch(text,/[⟪⟫⟦⟧⟬⟭]/)
    if(language==='en') assert.doesNotMatch(text,/\p{Script=Han}/u)
    return {r,p,text}
  }
  const target=()=>act('wc_hunt_set',{wc_hunt_kind:'player',wc_hunt_target:b})
  for(const s of ['wc_prepare','wc_grow','wc_route'])await act('wc_toggle_'+s)
  await target()
  // Keep the 2nd and 4th map cells otherwise empty. Search in a low HP
  // state to observe an encounter without immediately starting a fight.
  for(const table of ['players','mapitem','maptrap'])await write('UPDATE bra_'+table+' SET pls=3 WHERE pls IN (1,4,5,6)')
  const gameNow=()=>Math.floor(now/1000)+t.world.arena.settings.utcOffsetMinutes*60
  await write('UPDATE bra_game SET areatime=? WHERE groomid=0',gameNow()+1500)
  await change(a,{hp:2800,pose:3})
  seed=517
  let contact
  for(let i=0;i<35;i++){
    const step=await act('search')
    if(step.p.action==='enemy'){contact=step;break}
    assert.equal(step.p.pls,2)
  }
  assert.equal(contact?.p.bid,second.pid)
  assert.equal(contact.p.pose,1)
  assert.ok(contact.r.assist.enemyPower.high>contact.r.assist.enemyPower.low)
  assert.equal(wc(contact.p).seen.name,b)
  assert.equal(wc(contact.p).seen.pls,2)
  assert.equal(wc(contact.p).hunt_tries,0)
  assert.match(contact.text,/advantage is too low/)
  assert.match(contact.r.innerHTML.cmd,/wc_hunt_act/)
  const hpBefore=(await player(b)).hp
  const retreat=await act('wc_hunt_act',{mode:'revcombat'})
  assert.match(retreat.text,/normal retreat/)
  assert.equal((await player(b)).hp,hpBefore)
  // A tracked player in sight gets the original repeat-encounter roll.
  // This is neither a fresh search nor permission to force initiative.
  assert.ok(meta(retreat.p).smeo.some(x=>x[1]==='enemy'&&x[0]==second.pid))
  const focus=await act('search')
  assert.match(focus.text,/Focusing again/)
  assert.equal(focus.p.sp,retreat.p.sp)
  await change(b,{pls:3})
  await change(a,{action:'',bid:0,hp:first.hp,pls:4})
  await restart()
  attach()
  const back=await act('wc_continue',{},'zh-Hant')
  assert.equal(back.p.pls,2)
  assert.match(back.text,/兩分鐘/)
  assert.ok(back.p.sp<contact.p.sp)
  // Evidence must have BOTH a matching public announcement and a death
  // record. The newest unpaired story cannot reveal the target's location.
  const death=async(victim,where,time,killer=b,type='death21',paired=true)=>{
    await t.world.store.turn(({view})=>{
      const chat=paired?view.write('INSERT INTO bra_chat(type,time,send,recv,msg) VALUES (?,?,?,?,?)',
        '3',time,'Unit '+victim,String(where),''):null
      view.write('INSERT INTO bra_newsinfo(time,news,a,b,c,deathcid) VALUES (?,?,?,?,?,?)',
        time,type,victim,'90','0|'+killer,chat?.lastInsertRowid??0)
    })
  }
  await death('Ancient',1,gameNow()-121)
  await death('Public',5,gameNow()-10)
  // Same name and second, different fight. Only the correct pairing counts.
  await death('Public',6,gameNow()-10,'Coral')
  await death('Other',6,gameNow()-8,'Coral')
  await death('Zone',4,gameNow()-7,b,'death14')
  await death('Private',6,gameNow()-6,b,'death21',false)
  await setWc({seen:{...wc(contact.p).seen,pls:4,time:gameNow()-121}})
  const trail=await act('search')
  assert.equal(trail.p.pls,5)
  assert.match(trail.text,/Public death notices/)
  for(let i=1;i<=3;i++)await death('Notice'+i,5,gameNow()-i)
  await act('wc_toggle_wc_prepare')
  const escape=await act('search')
  assert.notEqual(escape.p.pls,5)
  assert.match(escape.text,/recent NPC deaths/)
  await act('wc_toggle_wc_prepare')
  await change(a,{pls:4})
  await act('wc_hunt_set',{wc_hunt_kind:'minion',wc_hunt_target:''})
  for(let i=1;i<=10;i++){
    const step=await act('search')
    assert.equal(wc(step.p).hunt_tries,i)
    assert.equal(step.p.pls,i===10?5:4)
    if(i===10)assert.match(step.text,/another accessible location/)
  }
  // With the advantage, a normal encounter results in a single regular
  // attack. Use the same seed as the lower-HP case and keep a reserve.
  const statistics=await sparring(t.world,a,b)
  await change(a,{clbpara:first.clbpara,att:220,def:330,hp:5000,mhp:5000})
  for(const s of ['wc_prepare','wc_grow','wc_route'])await act('wc_toggle_'+s)
  await target()
  await change(b,{hp:1300,mhp:1300})
  now+=121000 // let every prior public clue expire
  seed=519
  const automatic=await act('search')
  assert.match(automatic.text,/Attempting one normal attack/)
  assert.equal((automatic.text.match(/Attempting one normal attack/g)??[]).length,1)
  assert.ok((await player(b)).hp<1300)
  assert.equal(automatic.p.sp,statistics.a.sp-15)
  // Preparation consumes the smaller compatible heal and leaves the rest
  // available for the next command. No command field chooses the item.
  await change(a,{action:'',bid:0,hp:3480,pls:4,...inventory({1:[token('i00947'),'HH',300,'2',''],4:[token('i01930'),'HH',50,'1','']})})
  await act('wc_hunt_stop')
  await act('wc_toggle_wc_prepare')
  const heal=await act('search')
  assert.ok(heal.p.hp>3480)
  assert.equal(heal.p.itm4,'')
  assert.equal(heal.p.itms1,'2')
  assert.match(heal.text,/\[Preparation\] Your Health was low, so you used Mineral Water\. HP 3480 → 3530, SP \d+ → \d+\./)
  assert.ok(heal.r.assist.review.at(-1).includes('Your Health was low'))
  return {actions}
})
