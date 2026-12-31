// Join a regular ten-player team using the public command path. The
// eleventh player races the tenth for the last seat in a real match.
import {players} from './players.mjs'
import assert from 'node:assert/strict'
const roster=['Amber','Birch','Coral','Delta','Elm','Flint','Grey','Hazel','Indigo','Juniper','Kiwi']
const words=s=>String(s??'').replace(/<[^<>]+>/g,'').trim()
export const party=(database,log=()=>{})=>players(database,async t=>{
  const {users,cmd,send,enter,player,restart}=t
  const [a,b]=users
  for(const name of users)await enter(name)
  const rows=(sql,...args)=>t.world.store.turn(({view})=>view.read(sql,...args))
  const stamina=(name,n)=>t.world.store.turn(({view})=>view.write(
    'UPDATE bra_players SET sp=?,msp=800 WHERE type=0 AND name=?',n,name))
  const team='RedKites'
  const form={mode:'team',nteamID:team,nteamPass:'0001736741',ticon:'4'}
  const members=()=>rows('SELECT name,teamID,teamIcon,sp FROM bra_players WHERE type=0 AND teamID=? ORDER BY pid',team)
  const news=()=>rows("SELECT news,a,b FROM bra_newsinfo WHERE news IN ('teammake','teamjoin','teamquit') ORDER BY nid")
  const languages=['en','zh-Hans','zh-Hant']
  let commands=0
  const act=async(name,command,extra={},options={})=>{
    const packet=await cmd(name,command,{...form,...extra},options)
    const line=words(packet.innerHTML.log)
    if(!options.language||options.language==='en')assert.doesNotMatch(line,/\p{Script=Han}/u)
    assert.doesNotMatch(line,/[⟬⟦⟪]/u)
    const p=await player(name)
    commands++
    log(name,command,line,p.sp,p.teamID)
    return {packet,line,p}
  }
  await stamina(a,200)
  const create=await act(a,'teammake')
  assert.match(create.line,/more than 200 Stamina/)
  assert.equal(create.p.sp,200)
  assert.deepEqual(await members(),[])
  await stamina(a,201)
  await stamina(b,201)
  const missing=await act(b,'teamjoin')
  assert.match(missing.line,/doesn’t exist/)
  const pair=await Promise.all([a,b].map(n=>act(n,'teammake')))
  const won=pair.filter(x=>x.p.teamID===team)
  assert.equal(won.length,1)
  const host=won[0].p.name,other=host===a?b:a
  assert.match(won[0].line,/formed team RedKites/)
  assert.equal(won[0].p.sp,1)
  assert.match(pair.find(x=>x.p.name!==host).line,/already exists/)
  assert.equal((await player(other)).sp,201)
  assert.equal((await news()).length,1)
  await stamina(other,100)
  assert.match((await act(other,'teamjoin')).line,/more than 100 Stamina/)
  await stamina(other,101)
  assert.match((await act(other,'teamjoin',{nteamPass:'1736741'})).line,/Wrong password/)
  assert.equal((await player(other)).sp,101)
  const id={nonce:'first_party_join_v1'}
  const answer=await act(other,'teamjoin',{},id)
  assert.match(answer.line,/joined team RedKites/)
  assert.equal(answer.p.sp,1)
  await restart()
  assert.deepEqual((await act(other,'teamjoin',{},id)).packet,answer.packet)
  assert.equal((await members()).length,2)
  assert.equal((await news()).length,2)
  assert.match((await act(other,'teammake')).line,/already on team/)
  for(const [i,name]of users.slice(2,9).entries()){
    await stamina(name,300)
    const member=await act(name,'teamjoin',{},{language:languages[i%3]})
    assert.equal(member.p.teamID,team)
    assert.equal(member.p.sp,200)
  }
  const last=users.slice(9)
  for(const name of last)await stamina(name,300)
  const final=await Promise.all(last.map(name=>act(name,'teamjoin')))
  const winner=final.find(x=>x.p.teamID===team)
  const waiting=final.find(x=>x.p.teamID==='')
  assert.equal(winner.p.sp,200)
  assert.equal(waiting.p.sp,300)
  assert.match(waiting.line,/is full/)
  const full=await members()
  assert.equal(full.length,10)
  assert.ok(full.every(p=>Number(p.teamIcon)===4))
  assert.equal((await news()).length,10)
  const departure=await cmd(winner.p.name,'team',{teamcmd:'teamquit'})
  assert.match(words(departure.innerHTML.log),/left team RedKites/)
  assert.equal((await player(winner.p.name)).teamID,'')
  assert.equal((await player(winner.p.name)).teamPass,'')
  assert.equal((await act(waiting.p.name,'teamjoin')).p.sp,200)
  await restart()
  const restored=await members()
  assert.equal(restored.length,10)
  assert.ok(restored.some(p=>p.name===waiting.p.name))
  const logbook=await news()
  assert.equal(logbook.filter(r=>r.news==='teammake').length,1)
  assert.equal(logbook.filter(r=>r.news==='teamjoin').length,10)
  assert.equal(logbook.filter(r=>r.news==='teamquit').length,1)
  for(const language of languages){
    const feed=await send(a,'news',undefined,{language})
    assert.ok(feed.includes(team))
    assert.ok(!feed.includes(form.nteamPass))
    const page=await send(b,'alive',undefined,{language})
    assert.ok(page.includes(team))
    assert.ok(!page.includes(form.nteamPass))
  }
  return {commands:commands+1,host,final:restored.length,entries:logbook.length}
},{users:roster})
