// Let the real clock close an ordinary match. The synthetic time offset
// keeps zone closure out of the way; there is no server tick between
// the two exact-boundary requests below except for the one under test.
import {players} from './players.mjs'
import assert from 'node:assert/strict'
const names=['Amber','Birch','Coral','Delta','Elm','Flint','Grey']
const info=p=>JSON.parse(p.clbpara)
export const idleMatch=(database,log=()=>{})=>players(database,async t=>{
  const {users,player,enter,row,restart}=t
  const [pilot,quiet,last,sleeping,alert,edge,city]=users
  const game=()=>row('SELECT * FROM bra_game WHERE groomid=0')
  const rows=(sql,...args)=>t.world.store.turn(({view})=>view.read(sql,...args))
  const edit=(sql,...args)=>t.world.store.turn(({view})=>view.write(sql,...args))
  const all=()=>rows('SELECT * FROM bra_players WHERE type=0 ORDER BY pid')
  const records=async()=>Object.fromEntries((await all()).map(p=>[p.name,p]))
  const deaths=async()=>(await rows("SELECT a FROM bra_newsinfo WHERE news='death32' ORDER BY nid")).map(r=>r.a)
  const winners=()=>row('SELECT * FROM bra_winners WHERE gid=?',first.gamenum)
  const offset=t.world.arena.settings.utcOffsetMinutes*60
  const tick=s=>t.world.tick((s-offset)*1000)
  await edit('UPDATE bra_users SET talentdata=? WHERE username IN (?,?)','{"unlocked_races":[0,5]}',pilot,quiet)
  for(const name of names)await enter(name,[pilot,quiet].includes(name)?{race:'5'}:{})
  const first=await game()
  const actors=await all()
  assert.equal(actors.length,9)
  const child=owner=>actors.find(p=>info(p).ai_master===owner)
  const wing=child(pilot),off=child(quiet)
  assert.ok(wing&&off)
  const epoch=first.starttime+60
  const cut=epoch+1201
  const interval=cut+1201
  await edit('UPDATE bra_game SET gamestate=40,afktime=?,areatime=?,areawarn=0 WHERE groomid=0',epoch,interval+8000)
  await edit('UPDATE bra_players SET endtime=?,action=?,bid=0,pls=2 WHERE type=0',epoch,'')
  const setTime=(name,at)=>edit('UPDATE bra_players SET endtime=? WHERE name=? AND type=0',at,name)
  await setTime(wing.name,epoch+2)
  await setTime(last,epoch+8)
  await setTime(edge,epoch+1)
  await edit('UPDATE bra_players SET state=1 WHERE type=0 AND name=?',sleeping)
  await edit('UPDATE bra_players SET pgroup=3,pls=121 WHERE type=0 AND name=?',city)
  assert.deepEqual(await deaths(),[])
  const mark=async()=>{
    const match=await game()
    const set=await records()
    log(match.gamestate,match.afktime-epoch,match.validnum,match.alivenum,match.deathnum,
      Object.values(set).map(p=>[p.name,p.state,p.hp,p.pgroup]),await deaths())
    return {match,set}
  }
  await tick(cut-1)
  const pre=await mark()
  assert.equal(pre.match.afktime,epoch)
  assert.equal(pre.match.alivenum,7)
  assert.ok(Object.values(pre.set).every(p=>p.hp>0))
  await restart()
  await tick(cut)
  const {match,set}=await mark()
  // Only the sleeping player, the inactive cluster and the idle human
  // are gone. A recently used remote saves the host. A player at the exact
  // activity cutoff and another inside Bay City are exempt for different reasons.
  assert.equal(match.afktime,cut)
  assert.deepEqual([match.validnum,match.alivenum,match.deathnum],[7,4,4])
  for(const key of [quiet,off.name,sleeping,alert])assert.deepEqual([set[key].state,set[key].hp,set[key].bid],[32,0,0],key)
  for(const key of [pilot,wing.name,edge,last,city])assert.ok(set[key].hp>0,key)
  assert.deepEqual((await deaths()).sort(),[quiet,sleeping,alert].sort())
  await tick(cut+1)
  assert.deepEqual(await records(),set)
  // Allow the returning city visitor to expire on the second sweep.
  await edit('UPDATE bra_players SET pgroup=0,pls=2 WHERE name=? AND type=0',city)
  await setTime(last,interval-1)
  await tick(interval-1)
  assert.equal((await game()).alivenum,4)
  await restart()
  await tick(interval)
  const end=await mark()
  assert.equal(end.match.gamestate,0)
  assert.equal(end.match.winmode,2)
  assert.equal(end.match.winner,last)
  const record=await winners()
  assert.equal(record.vnum,7)
  assert.equal(record.name,last)
  assert.equal(record.wmode,2)
  const victims=await deaths()
  assert.deepEqual(victims.sort(),names.filter(n=>n!==last).sort())
  assert.equal(end.set[pilot].state,32)
  assert.equal(end.set[wing.name].state,32)
  assert.equal(end.set[last].state,5)
  await restart()
  assert.deepEqual(await winners(),record)
  assert.equal((await player(last)).hp,end.set[last].hp)
  const settled=await rows('SELECT username,credits2,credits,validgames,wingames FROM bra_users WHERE username<>?',t.founder)
  log('awards',settled.map(a=>[a.username,a.validgames,a.wingames,a.credits,a.credits2]))
  assert.equal(settled.length,7)
  for(const account of settled){
    const won=account.username===last
    assert.deepEqual([account.validgames,account.wingames],[1,Number(won)])
    // Achievement 16 adds 77 Qiegao on a first win.
    assert.deepEqual([account.credits,account.credits2],won?[200,87]:[10,10])
  }
  return {entrants:7,units:9,winner:last,victims:victims.length}
},{users:names})
