// Two ordinary matches per route. No fixtures supply items, move characters,
// edit NPCs or mark quests complete. Both random streams and the clock are fixed.
import assert from 'node:assert/strict'
import {regular,slotOf,combine,finalFrames} from './regular-run.mjs'
import {rebel} from './union-run.mjs'
import {info,plain} from './expedition-run.mjs'
import {token} from './solo.mjs'

async function invitations(t,tools){
  const {step,me,play,all,time}=t
  const {npc,drop,take,strike,discover,buy,real}=tools
  const [crimson]=await all('players','type=1')
  await discover(crimson,555751,556751)
  assert.equal((await strike(1590)).p.action,'corpse')
  await take()

  const world=async()=>(await t.vars()).sendo
  const story=async()=>info(await me()).sendo
  const targets=async(qid,role)=>(await all('players','type=38 AND hp>0 ORDER BY pid'))
    .filter(p=>info(p).sendo_qid===qid&&(!role||info(p).sendo_role===role))
  const move=async(place,stream)=>{
    const from=(await me()).pls
    const {p}=await play(place||from,stream,{opposition:112})
    assert.equal(p.pls,place||from)
    if(p.itm0)await drop(0)
    assert.equal((await me()).action,'')
    assert.ok(p.hp>0)
  }
  const hit=async(target,stream)=>{
    if((await me()).rage<30)await step('itm5')
    await contact(t,target,stream)
    assert.equal((await strike()).p.action,'corpse')
    assert.equal((await npc(target.pid)).hp,0)
    await take()
  }

  await step('itm3')
  await step('itm3')
  const ticket=await buy('i01329')
  const cells=await buy('i00600',3)
  await drop(1)
  const gift=await buy('i01985',1,17)
  assert.equal(Number((await me())['itms'+cells]),3)
  await step('itm'+ticket,{},{stream:12})
  const w=await world()
  assert.deepEqual([w.cycle,w.wave,w.end-w.start],[1,1,180])
  assert.deepEqual(w.points.map(Number),[8,27,29,12,15,31,2])
  const [leader]=await targets('QD1','leader')
  const [goose]=await targets('QD1','goose')
  const [hunter]=await targets('QD1','hunter')
  // BUFFALO sets hp before overwriting mhp with the quest's templates.
  assert.deepEqual([leader,goose,hunter].map(x=>[x.hp,x.mhp]),[[5000,10000],[5000,3000],[5000,4500]])

  await move(34,49902)
  const desk=await step('sendo')
  assert.match(plain(desk.parts.cmd),/Animal Food Stall/)
  await step('sendo_batteries')
  assert.equal((await me())['itm'+cells],'')
  assert.equal((await story()).done.QD6,1)
  assert.ok(!(await story()).gentle.QD6)
  await step('sendo_donate_'+gift)
  assert.equal((await me())['itm'+gift],token('i01985'))
  await step('sendo_donate_confirm')
  assert.equal((await me())['itm'+gift],'')
  assert.equal((await story()).gentle.QD6,1)

  // A checkpoint requires a search after arriving. Keep the lamp equipped.
  await step('sendo_tool_lantern',{},{stream:97})
  const route=(await story()).lantern_route.map(Number)
  assert.deepEqual(route,[9,6,16,34])
  assert.equal((await step('itm1')).p.ara,token('i02684'))
  for(const [i,place] of route.entries()){
    await move(place,[1881,8544,5942,49902][i])
    assert.equal((await story()).lantern_step,i)
    await move(0,place===34?13247:68)
    assert.equal((await story()).lantern_step,i+1)
  }
  assert.equal((await story()).gentle.QD5,1)
  await move(Number(w.bye),5942)
  await move(0,68)
  assert.equal(info(await me()).dialogue,'sendo_goodbye')
  await step('end_dialogue')
  assert.equal((await story()).gentle.QD7,1)

  await move(34,49902)
  await step('sendo_tool_rope')
  await step('sendo_tool_glasses')
  await move(29,7518)
  const [bully]=await targets('QD3')
  await contact(t,bully,41897)
  const capture=await strike()
  const subdued=await npc(bully.pid)
  assert.deepEqual([subdued.hp,info(subdued).sendo_subdued],[1,1])
  await step('itm'+slotOf(capture.p,'i02683'))
  const caught=await npc(bully.pid)
  assert.deepEqual([caught.hp,caught.pls,info(caught).sendo_captured],[1,34,1])
  assert.equal((await story()).gentle.QD3,1)
  await move(12,11434)
  await step('itm4')
  const [disguised]=await targets('QD4')
  assert.equal((await story()).located,disguised.pid)
  await hit(disguised,3352)
  assert.equal((await story()).gentle.QD4,1)

  // Removing the leader early closes the first job without saving the flock.
  // For the full rescue, clear all six hunters across three waves first.
  if(real){
    for(const [i,stream] of [4731,2002,60803,3518,69009,3332].entries()){
      if(i===3)await move(27,10080)
      const [next]=await targets('QD1','hunter')
      await hit(next,stream)
    }
    assert.equal((await world()).wave,3)
    assert.equal((await targets('QD1','hunter')).length,0)
    for(const id of w.geese)assert.equal((await npc(id)).hp,3500)
  }
  await hit(leader,real?13607:25896)
  assert.equal(Boolean((await story()).gentle.QD1),real)
  if(!real){
    await t.tick(1000*(w.start+91-time()))
    await step('menu')
    await move(Number(w.points[1]),10080)
    const attackers=await targets('QD2')
    assert.equal(attackers.length,6)
    for(const [i,enemy] of attackers.entries())await hit(enemy,[10568,9036,6702,11672,1094,2499][i])
    assert.equal((await story()).guard_kills,6)
    assert.ok(!(await story()).gentle.QD2)
  }
  await move(34,49902)

  if(real){
    // Dante must survive 150 continuous seconds with us at the guard post.
    // The second wave reaches him after a restart. Leave the sixth raider
    // alive so that the six-kill shortcut cannot close the task early.
    assert.equal((await story()).done.QD2,undefined)
    await step('sendo',{},{stream:12,ms:(w.end-time()+1)*1000})
    const after=await world()
    assert.equal(after.cycle,2)
    await move(Number(after.points[1]),3557)
    const raiders=await targets('QD2')
    assert.equal(raiders.length,2)
    await hit(raiders[0],1864)
    await hit(raiders[1],13851)
    const saved=await story()
    assert.equal(saved.guard_start-after.start,2)
    await t.restart()
    assert.deepEqual(await story(),saved)
    for(const [i,rolls] of [[29609,1728],[13640]].entries()){
      await t.tick(1000*(after.start+(i+1)*45+1-time()))
      await move(0,206)
      const extra=await targets('QD2')
      assert.equal(extra.length,2)
      for(const [index,stream] of rolls.entries())await hit(extra[index],stream)
    }
    const guard=await story()
    assert.deepEqual([guard.guard_start,guard.guard_kills,guard.done.QD2],[saved.guard_start,5,undefined])
    await step('search',{},{stream:473,ms:(after.end-time()+1)*1000,opposition:112})
    const active=await me()
    if(active.itm0)await drop(0)
    assert.equal(active.action,'')
    assert.equal((await world()).cycle,3)
    assert.equal((await story()).gentle.QD2,1)
    await move(34,49902)
  }
  assert.equal(Object.keys((await story()).done).length,7)
  assert.equal(Object.keys((await story()).gentle).length,real?7:5)
  await skillUp(t,tools)
  const pickup=await step('sendo_ticket')
  const pass=slotOf(pickup.p,'i02254')
  await t.restart()
  const {p}=await step('itm'+pass,{},{stream:193})
  const flags=info(p)
  assert.deepEqual([p.pgroup,p.pls,p.horizon,flags.dissociation_deadline-time(),flags.dissociation_route],
    [3,120,real?2:0,4500,real?'true':'phantom'])
  assert.deepEqual([p.wep,p.wepk,p.wepe,p.ara,p.itm1,p.itm2,p.itm3,p.itm4,p.itm5,p.itm6],
    [token('i03280'),'WK',1200,token('i02638'),token('i00437'),token('i02077'),'','','',''])
}

async function skillUp(t,{real,skill}){
  await skill('gamble')
  if(real){
    await skill('allin')
    await t.step('actskill_c24_allin',{mode:'revskpts'})
  }
  const upgraded=await t.step('upgskill_c24_gamble',{mode:'revskpts'},{stream:17})
  assert.deepEqual(info(upgraded.p).skillpara.c24_gamble,{lvl:3,rerolls:1,ragecut:real?15:10})
  for(let i=0;i<(real?3:2);i++)await t.step('itm5')
  for(let i=0;i<5;i++)await t.step('itm3',{},{stream:11})
}

// Dice Rebel may meet NPCs anywhere within the same map group. Assert the
// actual opponent selected by search before every combat or retreat.
async function contact(t,enemy,stream){
  const res=await t.play((await t.me()).pls,stream,{opposition:112})
  assert.deepEqual([res.p.bid,res.p.action],[enemy.pid,'enemy'])
}

async function simulated(t,{area,npc,take,strike}){
  const enemies=await area()
  const kiko=enemies.find(n=>n.type===37&&info(n).er_sub===6)
  assert.ok(kiko)
  for(const [i,stream] of [324,28,324,324].entries()){
    await t.tick(5500)
    await contact(t,kiko,stream)
    await t.step('back',{mode:'revcombat'},{stream:590,opposition:214})
    const after=await npc(kiko.pid)
    if(i<3)assert.deepEqual([after.hp,info(after).kiko_count],[16000,2-i])
    else assert.deepEqual([after.hp,info(after).kiko_wander_defeat],[0,1])
  }
  const others=enemies.filter(n=>n.type===37&&n.pid!==kiko.pid)
  assert.deepEqual(others.map(n=>info(n).er_sub),[5,2,0])
  for(const [i,enemy]of others.entries()){
    await contact(t,enemy,[232,25,25][i])
    const duel=await strike()
    assert.match(duel.msg,/Formation weakened/)
    assert.equal((await npc(enemy.pid)).hp,0)
    await take()
  }
  const pair=await area()
  assert.deepEqual(pair.map(p=>[p.type,p.hp,p.itm6]),[[35,50000,token('i00429')],[35,50000,token('i00431')]])
  for(const [i,boss]of pair.entries()){
    await contact(t,boss,[180,2][i])
    assert.equal((await strike()).p.action,'corpse')
    assert.equal((await npc(boss.pid)).hp,0)
    await take(6)
  }
  return pair
}

async function actual(t,{area,npc,take,forge}){
  const {step,me,play,time}=t
  const city=async()=>(await t.vars()).dissociation.true
  const high='bskill_c24_gamble'
  async function attack(enemy,action,opposition=214){
    const pre=await me()
    assert.deepEqual([pre.bid,pre.action],[enemy.pid,'enemy'])
    const strike=await step(action,{mode:'revcombat'},{stream:590,opposition})
    assert.ok(strike.p.hp>0)
    return strike
  }
  async function milestone(target,action){
    const before=await city()
    const old=info(await me()).dissociation_deadline
    const hit=await attack(target,action)
    const after=await city()
    assert.equal(after.stage,before.stage+1)
    const extra=Math.floor(Math.max(0,900-(time()-before.stage_at))/2)
    assert.equal(info(hit.p).dissociation_deadline-old,extra)
    assert.equal((await npc(target.pid)).hp,0)
    assert.equal(hit.p.action,'corpse')
    t.log('echo',target.name,extra,hit.p.wepe)
    return hit
  }
  const [maple]=await area()
  assert.deepEqual([maple.type,maple.pls,maple.hp],[40,121,11111])
  await contact(t,maple,25)
  await milestone(maple,'K')
  const spoils=await step('itm1',{mode:'corpse'},{stream:792})
  assert.deepEqual([spoils.p.itm3,spoils.p.itme3,Number(spoils.p.itms3)],[token('i00452'),3454,17655])
  const [wing]=await area()
  assert.deepEqual([wing.pls,wing.hp,wing.def],[122,303303,303303])
  await contact(t,wing,25)
  const lesson=await attack(wing,'K')
  assert.deepEqual([lesson.p.lvl,lesson.p.skillpoint,(await npc(wing.pid)).hp],[38,24,303289])

  // The retro barrier removes combat skills. Use the first fight's gear,
  // lock its ammo and roll Searing Flame + Explosive outside combat.
  for(const n of [6,12,17])await step('upgskill_c24_reforge',{mode:'revskpts'},{stream:n})
  assert.equal(info(await me()).skillpara.c24_reforge.ragecut,7)
  await forge(3,[[145,6810],[201,13353],[69,26513],[16,52672],[24199,103583]])
  const loaded=(await step('itm3')).p
  assert.deepEqual([loaded.wepk,loaded.wepe,loaded.wepsk,Number(loaded.weps),loaded.rage],['WG',103583,'fd',17655,190])
  for(const [i,remaining] of [230351,157409,84462,11511,0].entries()){
    await contact(t,wing,i?25:2)
    const shot=remaining?await attack(wing,'G'):await milestone(wing,'G')
    assert.deepEqual([shot.p.wepe,Number(shot.p.weps),shot.p.rage],[103583,17654-i,190])
    assert.equal((await npc(wing.pid)).hp,remaining)
    if(i===0)assert.match(shot.msg,/15741.*32769.*48510/)
  }
  await take()
  const [armor]=await area()
  assert.deepEqual([armor.pls,armor.hp],[123,40000])
  await contact(t,armor,2)
  await milestone(armor,'G')
  await take()
  const [young]=await area()
  assert.deepEqual([young.type,young.pls,young.hp],[12,124,1800])
  await contact(t,young,25)
  await attack(young,'G')
  const dark=await npc(young.pid)
  assert.deepEqual([dark.name,dark.hp,(await city()).stage],[token('n00094'),30000000,3])
  await contact(t,dark,25)
  await milestone(dark,high)
  await take()

  const instructors=await area()
  assert.equal(instructors.length,8)
  const foe=i=>instructors.find(p=>info(p).er_sub===i)
  const finish=async(target,opposition,slot)=>{
    const hit=await attack(target,high,opposition)
    assert.equal(hit.p.action,'corpse')
    assert.equal((await npc(target.pid)).hp,0)
    await take(slot)
  }
  for(const [sub,stream] of [[2,561],[0,64],[1,297],[3,25],[4,64],[5,25],[6,132]]){
    assert.equal(foe(sub).type,39)
    await contact(t,foe(sub),stream)
    await finish(foe(sub),6723)
    assert.ok(!(await city()).pillars)
  }
  const shi=foe(7)
  assert.equal((await me()).hp,1)
  await step('itm1',{},{stream:12})
  const jump=await play(127,734,{opposition:54})
  assert.deepEqual([jump.p.pls,jump.p.bid,info(await npc(shi.pid)).stealth_reveal-time()],[127,shi.pid,45])
  assert.match(jump.p.inf,/p/)
  assert.match(jump.msg,/45 seconds/)
  await finish(shi,6723)
  assert.equal((await city()).pillars,1)

  const pair=await area()
  assert.deepEqual(pair.map(p=>[p.type,p.hp,p.itm6]),[[41,120000,token('i00460')],[41,150000,token('i00458')]])
  await t.restart()
  const [omicron,diamond]=pair
  await contact(t,omicron,2)
  const blocked=await attack(omicron,high,6723)
  assert.match(blocked.msg,/23509907.*final direct damage from this hit is 0/)
  const stored=await npc(omicron.pid)
  assert.deepEqual([stored.hp,info(stored).prefetch_damage],[120000,33501617])
  await t.restart()
  assert.deepEqual(await npc(omicron.pid),stored)
  await contact(t,omicron,2)
  await finish(omicron,4787,6)
  assert.ok(!(await city()).collapsed)
  await step('itm1',{},{stream:12})
  await contact(t,diamond,2)
  await finish(diamond,6723,6)
  assert.equal((await me()).rage,10)
  return pair
}

async function conclude(t,{real,second},pair){
  const {step,me,log}=t
  const route=real?'true':'phantom',branch='jieli_'+route
  const id=real?'i00410':'i00409'
  const state=(await t.vars()).dissociation[route]
  assert.equal(state.collapsed,1)
  const key=await combine(t,pair.map(p=>p.itm6.slice(1,-1)),id)
  const before=await t.account()
  await t.restart()
  const proof=await me()
  assert.equal(proof['itm'+key],token(id))
  const request={nonce:'buffalo_bay_final_try_001'}
  const finale=await step('itm'+key,{},request)
  log('exit',finale.p.state,finale.result.url,finale.msg.slice(0,125))
  const final=await t.room(),account=await t.account()
  const winner=await t.row('SELECT * FROM bra_winners WHERE gid=?',second.gamenum)
  assert.deepEqual([account.credits-before.credits,account.credits2-before.credits2],[real?10338:10098,10])
  const progress=JSON.parse(account.achrev)
  for(const id of real?[633,650,651,652,653,654,655,656,657]:[632,642,644,647,648,649])assert.equal(progress[id]?.l,1,String(id))
  assert.ok(!Array.from({length:7},(_,i)=>finale.p['itm'+i]).includes(token(id)))
  assert.deepEqual([finale.p.state,finale.result.url,final.gamestate,final.winmode,final.winner],[6,'end.php',0,7,t.actor])
  assert.equal((await t.vars()).ending_subroute,branch)
  assert.deepEqual([winner.wmode,winner.pass,winner.teamPass,JSON.parse(winner.clbpara).ending_subroute],[7,'','',branch])
  assert.deepEqual([account.validgames,account.wingames],[2,1])
  const labels=real?['真·解离','真·解離','True Decoupling']:['伪·解离','偽·解離','Decoupling (Sandbox)']
  for(const [i,lang]of ['zh-Hans','zh-Hant','en'].entries()){
    const page=await t.visit('end',lang)
    const win=await t.visit('winner',lang,{get:{command:'info',gnum:String(second.gamenum)}})
    assert.ok(plain(win).includes(labels[i]))
    if(lang==='en'){
      t.inspect('end',page)
      t.inspect('winner',win)
    }
  }
  await t.restart()
  const post={mode:'command',command:'itm'+key}
  assert.deepEqual(await t.send(t.actor,'command',post,request),finale.result)
  const stale=await t.send(t.actor,'command',post,{nonce:'buffalo_bay_final_try_002'})
  assert.equal(stale.url,'end.php')
  assert.deepEqual(await t.account(),account)
  const {movie,films}=await finalFrames({...t,start:second,commands:t.commands-3},92)
  assert.equal(movie.complete,true)
  for(const [i,{lang,frames,lines}]of films.entries()){
    log('final',lang,lines.at(-1).slice(0,129))
    assert.equal(frames.filter(f=>f.action==='end').length,1)
    assert.equal(frames.at(-1).action,'end')
    assert.equal(frames.at(-2).action,'itm'+key)
    assert.ok(lines.at(-2).includes(['解离凭证','解離憑證','Decoupling Token'][i]))
    const cue=real?['「命运之钥」与','「命運之鑰」與','The instant the Key of Fate']:['善之印与恶之印','善之印與惡之印','The Seal of Grace and the Seal of Disgrace']
    assert.ok(lines.at(-1).includes(cue[i]))
    if(real){
      assert.ok(lines.some(s=>s.includes('15741')&&s.includes('32769')))
      assert.ok(lines.some(s=>s.includes('OMICRON')&&s.includes('23509907')))
      assert.ok(lines.some(s=>s.includes('DIAMOND')&&s.includes('68269030')))
    }else{
      assert.ok(lines.some(s=>s.includes('Kiko')))
      assert.equal(frames.filter(f=>f.action==='back').length,4)
    }
  }
  return {branch,frames:movie.frames}
}

export const sendoRun=(database,log=()=>{},real=false)=>regular(database,log,async t=>{
  const area=()=>t.all('players','pgroup=3 AND type>0 AND hp>0')
  const tools={...await rebel(t),real,area}
  await invitations(t,tools)
  const pair=await (real?actual:simulated)(t,tools)
  assert.equal((await area()).length,0)
  const outcome=await conclude(t,tools,pair)
  assert.equal(t.commands,real?213:145)
  return outcome
},{joinSeed:21})
