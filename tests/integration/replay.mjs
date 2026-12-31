import assert from 'node:assert/strict'
import {gunzipSync} from 'node:zlib'
import {players} from './players.mjs'

const field=(s,k)=>s.split('name="'+k+'"')[1]?.match(/value="([^"]*)"/)?.[1]??''
const publicText=f=>[f.place,f.weather,f.club,f.pose,f.tactic,...f.gear.map(v=>v.name),...f.log.map(v=>v.t),...f.prompt.map(v=>v.t)].join(' ')
export const replay=(database,log=()=>{})=>players(database,async t=>{
  const {founder:owner,users:[twins,lift,speed],send,cmd,enter,restart,row,player}=t
  const visit=(user,page,get={},extra={})=>send(user,page,undefined,{get,...extra})
  const list=async user=>(await visit(user,'v1/replays')).list
  const write=(sql,...args)=>t.world.store.turn(({view})=>view.write(sql,...args))
  // Opening a room uses the real wall clock, while this test advances tick
  // without sleeping. Do not rewind the coordinator for the next new room.
  let clock=0
  const room=async(name,mode)=>{
    await write('UPDATE bra_users SET credits2=1000 WHERE username=?',name)
    await send(name,'index',{roomact:'create_ruleset',ruleset:mode})
    const game=await row('SELECT g.* FROM bra_game g JOIN bra_users u ON u.roomid=g.groomid WHERE u.username=?',name)
    assert.equal(game.gruleset,mode)
    const start=1000*(game.starttime-t.world.arena.settings.utcOffsetMinutes*60)
    clock=Math.max(clock,start)
    for(let i=1;i<=5;i++)await t.world.tick(clock+=1000)
    const opening=await row('SELECT gamestate,starttime,gamenum FROM bra_game WHERE groomid=?',game.groomid)
    log(mode,'round clock',opening.gamestate,opening.starttime-game.starttime,opening.gamenum)
    assert.equal(opening.gamestate,20,mode+' not open yet')
    const html=await visit(name,'valid')
    const join=mode==='ELEVATOR'?{el_join_token:field(html,'el_join_token'),el_club:'4'}:
      mode==='FLASH'?{flash_csrf:field(html,'flash_csrf'),club:'0',weapon:'WP'}:{csrf:field(html,'csrf'),controls:'2'}
    const joined=await send(name,'valid',join,{expected:mode==='FLASH'?200:303})
    if(mode==='FLASH'&&!joined.includes('id="flash-state"')){
      const alert=joined.match(/role="alert"[^>]*>([^<>]+)/)?.[1]
      log('flash join warning',alert?.slice(0,115),!!join.flash_csrf)
    }
    const active=await row('SELECT pid,hp,pls FROM bra_s'+game.groomid+'_players WHERE name=? AND type=0',name)
    assert.ok(active,mode+' did not join')
    log(mode,'entered',active)
    const page=await visit(name,'game')
    if(mode==='FLASH')assert.ok(page.includes('id="flash-state"'),'Missing FLASH game panel')
    const records=await list(name)
    assert.equal(records.length,1,mode)
    const [film]=records
    assert.equal(film.actor,name)
    assert.equal(film.frames,1)
    assert.equal(film.mode,mode)
    const route='v1/replays/'+film.id
    const frames=async(lang='en')=>(await visit(name,route,{},{language:lang})).frames
    const [first]=await frames()
    log(mode,first?.subject,first?.place,first?.weather,first?.stats)
    assert.ok(first.place&&first.gear.length,mode+' missing place or gear')
    assert.doesNotMatch(publicText(first),/[\p{Script=Han}⟪⟦⟬]/u)
    return {start,page,first,route,frames,film,table:'bra_s'+game.groomid+'_players'}
  }
  await enter(owner)
  await write('UPDATE bra_players SET race=5,skillpoint=20,action=?,state=0,bid=0,money=777 WHERE name=?','',owner)
  await cmd(owner,'race_ai_deploy')
  const body=await row('SELECT pid,name FROM bra_players WHERE type=0 AND name<>?',owner)
  assert.ok(body)
  assert.equal((await player(owner)).money,777)
  await write('UPDATE bra_players SET hp=270,money=42 WHERE pid=?',body.pid)
  const switchBody=()=>cmd(owner,'race_ai_switch',{body:String(body.pid)},{nonce:'replay_switch_1'})
  await switchBody()
  await switchBody()
  await visit(owner,'game')
  const own=await list(owner)
  assert.equal(own.length,1)
  assert.equal(own[0].frames,4)
  const aiRoute='v1/replays/'+own[0].id
  const ai=await visit(owner,aiRoute)
  assert.equal(ai.frames[1].stats.money,777)
  log('AI',ai.frames.map(f=>[f.subject,f.stats.money,f.stats.hp]))
  for(const f of ai.frames.slice(2)){
    assert.equal(f.subject,body.name)
    assert.equal(f.stats.money,42)
    assert.equal(f.stats.hp,270)
  }
  await send(owner,'v1/recording',{enabled:'0'})
  await visit(owner,'game')
  await restart()
  assert.equal((await visit(owner,'v1/recording')).enabled,false)
  assert.equal((await list(owner))[0].frames,4)
  await send(owner,'v1/recording',{enabled:'1'})
  const master=await player(owner)
  const control=JSON.parse(master.clbpara)
  assert.ok(control.ai_switch_until>0)
  const cooldown=until=>write('UPDATE bra_players SET clbpara=? WHERE pid=?',JSON.stringify({...control,ai_switch_until:until}),master.pid)
  await cooldown(control.ai_switch_until+3600)
  await cmd(owner,'race_ai_switch',{body:String(master.pid)})
  const locked=await visit(owner,aiRoute,{start:'4',limit:'1'})
  assert.equal(locked.frames[0].subject,body.name)
  await cooldown(0)
  await cmd(owner,'race_ai_switch',{body:String(master.pid)})
  const back=await visit(owner,aiRoute,{start:'5',limit:'1'})
  assert.equal(back.frames.length,1)
  assert.equal(back.frames[0].stats.money,777)
  assert.equal(back.frames[0].subject,undefined)

  const dual=await room(twins,'ANOTHER')
  const {route,first,page,table,frames}=dual
  assert.equal(first.subject,twins+'①')
  assert.ok(Number.isFinite(first.stats.rep))
  const second=await row('SELECT * FROM '+table+' WHERE type=0 AND name<>?',twins)
  const para=JSON.parse(second.clbpara)
  para.another.rep=76.125
  para.testOnly='private_test_field'
  await write('UPDATE '+table+' SET clbpara=?,money=197,hp=178,att=115,pls=? WHERE pid=?',
    JSON.stringify(para),Number(second.pls)===2?3:2,second.pid)
  const csrf=page.match(/data-csrf="([^"]+)"/)?.[1]
  assert.ok(csrf)
  const change={action:'switch',target_pid:String(second.pid),seq:page.match(/data-seq="(\d+)"/)?.[1],csrf}
  const move=()=>send(twins,'command',change,{nonce:'replay_dual_switch'})
  const result=await move()
  assert.equal(result.seq,Number(change.seq)+1)
  await move()
  await visit(twins,'game',{another_poll:'1'})
  const [rec]=await list(twins)
  assert.equal(rec.frames,2)
  assert.equal(rec.id,dual.film.id)
  const pair=await frames()
  const b=pair[1]
  log('second',b.subject,b.place,b.stats)
  assert.equal(b.subject,twins+'②')
  assert.notEqual(b.place,first.place)
  assert.equal(b.action,'switch')
  assert.equal(b.stats.money,197)
  assert.equal(b.stats.rep,76.13)
  assert.equal(b.stats.hp,178)
  assert.ok(b.stats.att>first.stats.att)
  assert.ok(b.stats.def>100)
  assert.doesNotMatch(publicText(b),/[\p{Script=Han}⟪⟦⟬]/u)
  for(const lang of ['zh-Hans','zh-Hant']){
    const translated=(await frames(lang))[1]
    assert.equal(translated.subject,b.subject)
    assert.match(translated.place,/\p{Script=Han}/u)
    assert.deepEqual(translated.stats,b.stats)
  }
  const raw=await t.world.store.db.selectFrom('buffalo.frames').select('body').where('replay','=',rec.id).execute()
  for(const row of raw){
    const text=gunzipSync(row.body).toString()
    assert.ok(!text.includes(csrf)&&!text.includes(second.name))
    assert.doesNotMatch(text,/private_test_field|AN2:|csrf|password|clbpara|owner_uid|known_ground/i)
  }
  await restart()
  await visit(twins,'game')
  assert.equal((await list(twins)).length,1)
  assert.equal((await frames())[2].subject,twins+'②')
  await visit(owner,route,{},{expected:404})
  await send(owner,route,{action:'publish'},{expected:403})
  await send(twins,route,{action:'publish'},{expected:409})
  const shared=async()=>(await visit(null,'v1/replays',{scope:'shared'})).list
  assert.deepEqual(await shared(),[])

  const el=await room(lift,'ELEVATOR')
  assert.match(el.first.place,/Floor|Lobby|Ground|Elevator/i)
  assert.ok(el.first.stats.exposure>=0&&el.first.stats.revive>=0)
  assert.ok(el.first.stats.remaining>0)
  // A journal read before leaving cannot record the previous round.
  await visit(lift,'end')
  assert.equal((await el.frames()).length,1)
  const passenger=await row('SELECT * FROM '+el.table+' WHERE name=? AND type=0',lift)
  const trip=JSON.parse(passenger.clbpara).elevator
  const exit=await cmd(lift,'elevator_quit',{el_seq:String(trip.seq),el_pls:String(passenger.pls),el_csrf:trip.csrf})
  assert.match(exit.innerHTML?.cmd??'',/class="bf-lift-journal"/)
  for(const language of ['zh-Hans','zh-Hant','en']){
    await visit(lift,'end',{},{language})
    const frames=await el.frames(language)
    assert.equal(frames.filter(f=>f.action==='end').length,1)
    const journal=frames.at(-1).log.map(run=>run.t).join('')
    log('journal',language,journal.slice(0,160))
    assert.ok(journal.length>20)
    assert.doesNotMatch(journal,/el_csrf|⟪|⟦|Passenger|深度优先|深度優先|榜单|榜單|elevator_results/)
    if(language==='en')assert.doesNotMatch(journal,/[\p{Script=Han}]/u)
  }

  const fl=await room(speed,'FLASH')
  assert.equal(fl.first.stats.deaths,0)
  assert.ok(fl.first.stats.tier>=0&&fl.first.stats.remaining>0)
  await t.world.tick(Math.max(clock+1000,dual.start+605000))
  assert.equal((await list(twins))[0].complete,true)
  await send(twins,route,{action:'publish'})
  assert.equal((await shared())[0].id,rec.id)
  const guest=await visit(null,route,{start:'1',limit:'1'})
  assert.deepEqual(guest.frames,[b])
  await send(twins,route,{action:'private'})
  await visit(null,route,{},{expected:404})
  assert.deepEqual(await shared(),[])
  await send(twins,route,{action:'delete'})
  assert.deepEqual(await list(twins),[])
  const deleted=await t.world.store.db.selectFrom('buffalo.frames').select('seq').where('replay','=',rec.id).execute()
  assert.deepEqual(deleted,[])
  return {bodySwitches:3,ai:back.recording.frames,dual:guest.recording.frames,lift:el.first.stats.exposure,flash:fl.first.stats.tier}
})
