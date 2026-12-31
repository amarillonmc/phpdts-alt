// Real user sessions from the survivors page through the public results.
// Stakes are spent before the game ends. A winner can be in three separate
// payouts (participation, backing a winner and the champion's share).
import {players} from './players.mjs'
import assert from 'node:assert/strict'
const names=['Amber','Birch','Coral','Delta','Elm']
const clean=s=>s.replace(/<[^<>]+>/g,' ').replace(/\s+/g,' ').trim()
export const wagers=(database,log=()=>{})=>players(database,async t=>{
  const {users,founder,enter,row,player,send,restart}=t
  const [champion,helper,miss,skip,spectator]=users
  const edit=(sql,...args)=>t.world.store.turn(({view})=>view.write(sql,...args))
  const rows=(sql,...args)=>t.world.store.turn(({view})=>view.read(sql,...args))
  const game=()=>row('SELECT * FROM bra_game WHERE groomid=0')
  const book=()=>rows('SELECT uname,bname,wager,odds FROM bra_gambling ORDER BY uid')
  const statement=()=>rows('SELECT username,credits2,credits,validgames,wingames FROM bra_users WHERE username<>? ORDER BY uid',founder)
  const first=await game()
  const offset=t.world.arena.settings.utcOffsetMinutes*60
  const stamp=age=>1000*(first.starttime+age-offset)
  await edit('UPDATE bra_users SET credits2=2000,credits=4000 WHERE username<>?',founder)
  await edit('UPDATE bra_users SET credits=80000 WHERE username=?',spectator)
  for(const name of names.slice(0,4))await enter(name)
  assert.equal((await game()).validnum,4)
  const targets=Object.fromEntries((await rows('SELECT name,pid FROM bra_players WHERE type=0')).map(r=>[r.name,r.pid]))
  let clock=30
  const attach=()=>{
    const original=t.world.arena.request.bind(t.world.arena)
    t.world.arena.request=(view,input)=>original(view,input.page==='alive'?{...input,now:stamp(clock)}:input)
  }
  attach()
  const stake=async (name,target,n,id,language='en')=>{
    const reply=await send(name,'alive',{alivemode:'all',gbmode:'gamble',bet:String(targets[target]),wager:String(n)},
      {language,nonce:'game_wager_'+name+'_'+id})
    const line=clean(reply.innerHTML.gbinfo)
    if(language==='en')assert.doesNotMatch(line,/[\p{Script=Han}⟬⟦⟪]/u)
    log(clock,name,n,line.slice(0,125))
    return reply
  }
  const both=await Promise.all([stake(champion,champion,31,1),stake(champion,champion,31,1)])
  assert.deepEqual(both[0],both[1])
  assert.equal((await book())[0]?.wager,31)
  clock=198
  await stake(helper,champion,37,2,'zh-Hant')
  clock=212
  await stake(champion,champion,99,3)
  await stake(champion,skip,17,4)
  clock=340
  await stake(miss,helper,691,5,'zh-Hans')
  clock=510
  await stake(spectator,champion,90,6)
  const bets=await book()
  log('book',bets)
  assert.deepEqual(bets.map(b=>[b.uname,b.bname,b.wager]),[
    [champion,champion,130],[helper,champion,37],[miss,helper,691],[spectator,champion,90]])
  assert.equal(bets[0].odds,4.4253)
  assert.deepEqual((await statement()).map(a=>a.credits2),[1870,1963,1309,2000,1910])
  await restart()
  attach()
  assert.deepEqual(await stake(champion,champion,31,1),both[0])
  assert.deepEqual(await book(),bets)
  const actor=await player(helper)
  const flags=JSON.parse(actor.clbpara)
  flags.wheelchair={learned:{wc_appraise:1}}
  await edit('UPDATE bra_players SET clbpara=? WHERE type=0 AND name=?',JSON.stringify(flags),helper)
  const epoch=first.starttime+620
  await edit('UPDATE bra_game SET gamestate=40,afktime=?,areatime=?,areawarn=0 WHERE groomid=0',epoch,epoch+5000)
  await edit("UPDATE bra_players SET cmdnum=0,action='',endtime=? WHERE type=0",epoch)
  await edit('UPDATE bra_players SET endtime=? WHERE type=0 AND name=?',epoch+1200,champion)
  clock=1821
  await t.world.tick(stamp(clock))
  const end=await game()
  const info=JSON.parse(end.gamevars)
  const ledger=await statement()
  log('awards',info.gblog,info.bwlist,ledger)
  assert.equal(end.winmode,2)
  assert.equal(end.winner,champion)
  // gameover() saves state 0 before set_credits(). BUFFALO therefore
  // divides 16,000 by the fallback 1, hits the 1.25 cap, then applies
  // a 1.2 multiplier before the first zone. No player reaches 60 APM.
  assert.equal(end.validnum,0)
  assert.equal((await row('SELECT vnum FROM bra_winners WHERE gid=?',first.gamenum)).vnum,4)
  const pool=Math.round(948*1.25*1.2)
  const winBets=bets.filter(b=>b.bname===champion)
  const extra=pool-winBets.reduce((n,b)=>n+b.wager,0)
  const weight=winBets.reduce((n,b)=>n+b.wager*b.odds,0)
  const share=Math.ceil(extra*0.1)
  const bonus={}
  for(const b of winBets){
    const net=Math.floor(Math.ceil(extra*0.9*b.wager*b.odds/weight)/(b.uname===helper?2:1))
    bonus[b.uname]=net
    assert.deepEqual([info.bwlist[b.uname].crup,info.bwlist[b.uname].crrst],[net,net+b.wager])
  }
  assert.equal(Object.keys(info.bwlist).length,4)
  assert.equal(info.bwlist[0].crup,share)
  assert.deepEqual(ledger.map(a=>[a.credits2,a.credits,a.validgames,a.wingames]),[
    [2000+87+bonus[champion]+share,4200,1,1],
    [2000+5+bonus[helper],4010,1,0],
    [2000-691+10,4010,1,0],
    [2010,4010,1,0],
    [2000+bonus[spectator],80000,0,0]
  ])
  await restart()
  attach()
  await t.world.tick(stamp(++clock))
  for(const language of ['zh-Hans','zh-Hant','en']){
    const result=await send(spectator,'alive',undefined,{language})
    const text=clean(result)
    const begin=text.indexOf('948')
    log(language,text.slice(Math.max(0,begin-32),begin+235))
    assert.ok(begin>=0)
    assert.ok(text.includes(String(pool)))
    for(const b of winBets)assert.ok(text.includes(b.uname+' '+b.wager+' '+champion))
    if(language==='en')assert.doesNotMatch(text.slice(begin,begin+170),/[\p{Script=Han}⟦⟬⟪]/u)
  }
  assert.deepEqual(await statement(),ledger)
  return {pool,share,bonus,players:4,spectators:1}
},{users:names})
