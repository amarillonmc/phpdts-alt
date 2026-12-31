// Real player requests and receipt storage. Move only the profile clock
// to the past so that we can straddle the six-hour boundary without ending
// the live fixture match. Arrange rare boards and items directly in this DB.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {players} from './players.mjs'
import {inventory,token} from './solo.mjs'
const daily=JSON.parse(readFileSync('resources/rules/BUFFALO/daily_bingo.json','utf8'))
const see=html=>html.replace(/<[^>]*>/g,' ').replace(/\s+/g,' ').trim()
const accountFields='daily,achrev,nicksrev,credits,credits2'
const ticket=html=>html.match(/name="action" value="refdaily"[^>]*>\s*<input[^>]*name="token" value="([^"]+)"/)?.[1]
const tiers=board=>board.ach.map(id=>daily.rewards[daily.tasks[id][3]][0])
const languages=['en','zh-Hans','zh-Hant']
const remedy=[token('i00794'),'Cu',1,'3','']
const toolkit=(key,n)=>[token(key),'Y',1,String(n),'']
const cleared=(...ids)=>Object.fromEntries(ids.map(id=>[id,{l:1,v:daily.tasks[id][2]}]))
const layout=[601,717,607,703,702,705,710,719,712]
const checkBoard=board=>{
  assert.equal(new Set(board.ach).size,9)
  const values=tiers(board)
  assert.equal(values[4],20)
  assert.deepEqual(values.sort(),[20,20,20,20,40,40,40,60,60])
}
export const dailyBoard=(database,log=()=>{})=>players(database,async t=>{
  const {users:[owner,other],send,row,cmd,enter,player}=t
  const get=()=>row('SELECT '+accountFields+' FROM bra_users WHERE username=?',owner)
  const write=(query,...args)=>t.world.store.turn(({view})=>view.write(query,...args))
  const equip=values=>write('UPDATE bra_players SET '+Object.keys(values).map(k=>k+'=?').join(',')+
    ' WHERE type=0 AND name=?',...Object.values(values),owner)
  const now=Math.floor(Date.now()/1000),offset=t.world.arena.settings.utcOffsetMinutes*60
  let clock=now-21600,actions=0,restarts=0
  let last
  const bind=()=>{
    const arena=t.world.arena,request=arena.request.bind(arena)
    arena.request=(view,input)=>{
      const extra=input.page==='user_profile'?{now:clock*1000}:{}
      last=request(view,{...input,seed:3124+actions++,...extra})
      return last
    }
  }
  bind()
  const reopen=async()=>{
    await t.restart()
    bind()
    restarts++
  }
  const profile=(user=owner,options={})=>send(user,'user_profile',undefined,options)
  const claim=(key,expected=200,user=owner,options={})=>send(user,'user_profile',{action:'refdaily',token:key},{expected,...options})
  const settle=async(command,options={})=>{
    const packet=await cmd(owner,command,{},options)
    const result=languages.map(lang=>see(t.world.catalog.render(String(last.globals.log??''),lang)))
    log(command,...result.slice(0,1))
    for(const text of result)assert.doesNotMatch(text,/[⟪⟦⟬]/)
    assert.doesNotMatch(result[0],/\p{Script=Han}/u)
    return {packet,result}
  }
  const prepare=(ach,progress,points=1000,gold=1000)=>write(
    'UPDATE bra_users SET daily=?,achrev=?,credits=?,credits2=? WHERE username=?',
    JSON.stringify({st:now+offset,ach}),JSON.stringify(progress),points,gold,owner)
  const base=(n,stage)=>({600:{l:stage,v:n}})
  const expectMoney=async(points,gold,completed)=>{
    const u=await get()
    const result=JSON.parse(u.achrev)
    assert.deepEqual([u.credits,u.credits2,result[600]?.v],[points,gold,completed])
    return result
  }
  const first=ticket(await profile())
  assert.ok(first)
  const original=await get()
  assert.equal(ticket(await profile(other,{get:{playerID:owner}})),undefined)
  await claim(first,200,other,{get:{playerID:owner}})
  await claim('invalid')
  assert.deepEqual(await get(),original)
  // Two independently submitted forms without a shared idempotency key.
  const [,raced]=await Promise.all([claim(first,303),claim(first)])
  assert.match(raced,/ac-alert/)
  const drawn=await get()
  const board=JSON.parse(drawn.daily)
  checkBoard(board)
  assert.equal(board.st,clock+offset)
  const carry={...base(99,2),42:{v:9,l:1},[board.ach[0]]:{v:1,l:1}}
  await write('UPDATE bra_users SET achrev=? WHERE username=?',JSON.stringify(carry),owner)
  clock+=21599
  const early=await profile()
  assert.equal(ticket(early),undefined)
  assert.match(early,/ac-clock/)
  // A stale ticket from before the first draw cannot refresh this board.
  await claim(first)
  assert.equal((await get()).daily,drawn.daily)
  clock++
  const current=ticket(await profile())
  assert.ok(current&&current!==first)
  clock--
  await claim(current)
  assert.equal((await get()).daily,drawn.daily)
  clock++
  await claim(current,303)
  const refreshed=await get(),next=JSON.parse(refreshed.daily)
  checkBoard(next)
  assert.equal(next.st,now+offset)
  assert.deepEqual(JSON.parse(refreshed.achrev),{...base(99,2),42:carry[42]})
  await claim(current)
  assert.deepEqual(await get(),refreshed)
  log('draw',tiers(board),tiers(next),next.st-board.st)
  await enter(owner)
  const state=await player(owner),initialSkills=JSON.parse(state.clbpara)
  const character={action:'',bid:0,hp:500,mhp:500,sp:310,msp:500,ss:600,mss:600,state:0,club:0,pgroup:0,pls:2}
  const filled={...base(99,2),...cleared(601,607,710,712)}
  await prepare(layout,filled)
  await equip({...character,...inventory({1:remedy}),inf:''})
  const nothing=await settle('itm1')
  assert.doesNotMatch(nothing.result[0],/Daily Challenges/)
  assert.equal((await expectMoney(1000,1000,99))[702],undefined)
  await equip({inf:'u'})
  const once={nonce:'daily_first_lines_100'}
  const {packet,result}=await settle('itm1',once)
  assert.match(result[0],/The Right Remedy.*2 new lines.*First line.*191 Battle Points.*196 Qiegao/)
  assert.match(result[1],/对症下药.*新连成2条线.*首线.*191积分.*196切糕/)
  assert.match(result[2],/對症下藥.*新連成2條線.*首線.*191積分.*196切糕/)
  assert.deepEqual((await expectMoney(1191,1196,100))[702],{l:1,v:1})
  assert.ok(JSON.parse((await get()).nicksrev).nicks.includes(118))
  assert.equal(Number((await player(owner)).itms1),1)
  await reopen()
  assert.deepEqual(await cmd(owner,'itm1',{},once),packet)
  assert.equal(Number((await player(owner)).itms1),1)
  await equip({inf:'u'})
  assert.doesNotMatch((await settle('itm1')).result[0],/Daily Challenges/)
  await expectMoney(1191,1196,100)
  assert.equal(Number((await player(owner)).itms1),0)
  // Three bodies are empty. Two more are still under protection. Gathering
  // bodies uses the same affected row rule and cannot count those in place.
  const gear=['weps','wep2s','arbs','arhs','aras','arfs','arts',...Array.from({length:7},(_,i)=>'itms'+i)]
  const fields=['name','type','hp','state','endtime','pls','money',...gear]
  const add='INSERT INTO bra_players('+fields.join(',')+') VALUES('+fields.map(()=>'?').join(',')+')'
  const expired=now+offset-12000
  assert.equal((await row('SELECT COUNT(*) AS n FROM bra_players WHERE hp<=0')).n,0)
  await t.world.store.turn(({view})=>{
    for(let i=0;i<24;i++)view.write(add,'Fallen'+i,3,0,15,i<22?expired:now+offset+300,
      i===0?2:1,i<19||i>=22?10:0,...gear.map(()=>i<18?'1':'0'))
  })
  const title=(nick,extra={})=>({nick,clbpara:JSON.stringify({...initialSkills,
    skill:['tl_reward_'+nick],...extra})})
  await prepare(layout,base(1000,3))
  await equip({...character,...title(118),...inventory({1:toolkit('i02019',4),2:toolkit('i02075',2)})})
  assert.match((await settle('itm2')).result[0],/21 bodies/)
  assert.match((await settle('itm2')).result[0],/0 bodies/)
  assert.match((await settle('itm1')).result[0],/19 bodies/)
  assert.equal((await expectMoney(1000,1000,1000))[607],undefined)
  await reopen()
  assert.match((await settle('itm1')).result[0],/0 bodies/)
  assert.equal((await expectMoney(1000,1000,1000))[607],undefined)
  assert.equal((await row('SELECT SUM(money) AS n FROM bra_players WHERE hp<=0 AND pls=1')).n,20)
  await write('UPDATE bra_players SET money=1 WHERE hp<=0 AND pid IN (SELECT pid FROM bra_players WHERE hp<=0 AND pls=2 ORDER BY pid LIMIT 20)')
  const firstClear=await settle('itm1')
  assert.match(firstClear.result[0],/20 bodies.*Gluttony Challenger.*1061 Battle Points.*1026 Qiegao.*Daily Practice/)
  const progress=await expectMoney(2061,2026,1001)
  assert.deepEqual(progress[600],{v:1001,l:4})
  assert.deepEqual(progress[607],{v:20,l:1})
  const earned=JSON.parse((await get()).nicksrev).nicks
  assert.ok(earned.includes(118)&&earned.includes(119))
  let p=await player(owner)
  assert.equal(p.sp,p.msp)
  assert.equal(JSON.parse(p.clbpara).tr_118,1)
  assert.equal((await row('SELECT SUM(money) AS n FROM bra_players WHERE hp<=0')).n,20)
  // Complete the missing central square of an otherwise finished board.
  // Four lines are new, the first-line bonus is no longer available.
  const allButCenter=cleared(...layout.filter(id=>id!==702))
  await prepare(layout,{...base(1001,4),...allButCenter})
  await equip({...character,...inventory({1:remedy}),inf:'u'})
  const complete=await settle('itm1')
  assert.match(complete.result[0],/4 new lines.*60 Battle Points.*45 Qiegao/)
  assert.doesNotMatch(complete.result[0],/First line|Daily Practice/)
  await expectMoney(1060,1045,1002)
  assert.notEqual((await player(owner)).sp,p.msp)
  await reopen()
  const full=(await profile()).match(/<section data-page="daily">[\s\S]*?<\/section>/)?.[0]
  assert.ok(full)
  assert.equal((full.match(/class="ac-line\s+is-lit\s*"/g)??[]).length,8)
  assert.equal((full.match(/class="ac-seal"/g)??[]).length,9)
  log('full',see(full).slice(0,112))

  // Resident Process pays mastery only three times. A learned wheelchair
  // skill still halves Qiegao when paused. Round down the challenge and
  // milestone portions separately, matching the arithmetic in BUFFALO.
  const skill='wc_appraise'
  const skills=['wp','wk','wg','wc','wd','wf']
  await equip({...character,...title(119,{skill:['tl_reward_119',skill],wheelchair:{learned:{[skill]:1},paused:{[skill]:1}}}),
    ...Object.fromEntries(skills.map(k=>[k,20]))})
  for(let n=0;n<4;n++){
    await prepare(layout,filled)
    await equip({...inventory({1:remedy}),sp:310,inf:'u'})
    const {result}=await settle('itm1')
    assert.match(result[0],/191 Battle Points.*97 Qiegao/)
    await expectMoney(1191,1097,100)
    p=await player(owner)
    const used=Math.min(n+1,3)
    assert.equal(JSON.parse(p.clbpara).tr_119,used)
    assert.equal(result[0].includes('Resident Process'),n<3)
    assert.equal(p.sp===p.msp,n<3)
    assert.deepEqual(skills.map(k=>p[k]),Array(6).fill(20+30*used))
    if(n===1)await reopen()
  }
  return {actions,restarts,clear:[19,0,20],gather:[21,0],titles:[118,119]}
},{users:['Iris','Juniper']})
