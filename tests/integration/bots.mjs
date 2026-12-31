import assert from 'node:assert/strict'
import {players} from './players.mjs'

// Real scheduler with simulated seconds. No player action is needed to
// advance the bots. Seed the rule requests only in this isolated test.
export const bots=(database,log=()=>{})=>players(database,async t=>{
  const {row,restart}=t
  const room=()=>row('SELECT groomid,gamestate,starttime,validnum,alivenum,gamevars FROM bra_game WHERE groomid=0')
  const roster=()=>t.world.store.turn(({view})=>view.read("SELECT pid,name,club,pls,hp,sp,state,lvl,wepe,clbpara FROM bra_players WHERE pass='bot' ORDER BY pid"))
  const queue=async()=>JSON.parse((await room()).gamevars)
  const base=(await room()).starttime-t.world.arena.settings.utcOffsetMinutes*60
  let sec=5,steps=0,turns=0
  const seeds=[1121,928,721,17]
  const counts=new Map()
  const hook=()=>{
    t.world.settings.bots=true
    const arena=t.world.arena
    const request=arena.request.bind(arena)
    arena.request=(view,input)=>{
      if(input.page!=='bot/revbotservice')return request(view,input)
      const seed=seeds[turns]??(1463387+turns)
      const c=request(view,{...input,seed})
      turns++
      if(c.globals.id)counts.set(Number(c.globals.id),(counts.get(Number(c.globals.id))??0)+1)
      return c
    }
  }
  async function tick(){
    try{await t.world.tick((base+(++sec))*1000);steps++}
    catch(e){log('bot failure at second',sec,'queue',(await queue()).botid);throw e}
  }
  assert.equal((await queue()).botplayer,4)
  hook()
  for(let i=0;i<4;i++)await tick()
  const spawned=await roster()
  assert.deepEqual(spawned.map(v=>v.club),[3,2,4,1])
  const ids=spawned.map(v=>v.pid)
  assert.equal(ids.length,4)
  assert.deepEqual((await queue()).botid.map(Number),ids)
  const describe=async()=>log('tick',steps,(await roster()).slice(-6).map(p=>{
    const data=JSON.parse(p.clbpara)
    return [p.pid,p.club,p.pls,p.hp,p.sp,p.lvl,p.wepe,data.botphase,data.botact?.stimes,Object.keys(data.botstf||{}).length].join('/')
  }).join(' '))
  await describe()
  for(let i=0;i<32;i++)await tick()
  await describe()
  const manager=(values,expected=200)=>t.send(t.founder,'v1/admin/round',values,{expected})
  const round=String((await manager()).round)
  const pause={action:'bots',round,value:'1'}
  assert.equal((await manager()).bots.scheduled,4)
  assert.equal((await manager()).bots.waiting,0)
  assert.equal((await manager()).bots.respawn,35)
  assert.equal((await t.send(t.founder,'v1/admin/actors',undefined,{get:{kind:'bot'}})).rows.length,4)
  await t.send(t.users[0],'v1/admin/round',pause,{expected:403})
  await manager({...pause,round:'99999'},409)
  await manager(pause)
  await manager(pause,409)
  assert.equal((await manager()).bots.paused,true)
  const frozen=turns
  const before=await roster()
  assert.deepEqual(before.map(p=>p.pls),[16,21,21,30])
  assert.ok(before.every(p=>Number(JSON.parse(p.clbpara).botact.stimes)>0))
  const original=await queue()
  await restart()
  assert.deepEqual(await roster(),before)
  assert.deepEqual(await queue(),original)
  hook()
  await tick()
  await tick()
  assert.equal(turns,frozen)
  assert.deepEqual(await roster(),before)
  assert.equal((await manager()).bots.paused,true)
  await manager({...pause,value:'0'})
  assert.equal((await manager()).bots.paused,false)
  const duration=Number(process.env.DTS_BOT_STEPS||64)
  for(let i=0;i<duration;i++){
    await tick()
    if(i%100===99)await describe()
  }
  await describe()
  log('turns',turns,Array.from(counts.entries()))
  for(const pid of ids)assert.ok(counts.get(pid)>1,'No action for bot '+pid)
  // Test both boundaries independently of the natural rolls in the long run.
  // Leave one previously spawned body for the scheduler to retire.
  const death=async pid=>{
    const data=await queue()
    data.botid=[pid]
    data.botplayer=0
    await t.world.store.turn(({view})=>{
      view.write('UPDATE bra_players SET hp=0,state=15 WHERE pid=?',pid)
      view.write('UPDATE bra_game SET gamevars=? WHERE groomid=0',JSON.stringify(data))
    })
  }
  await death(ids.at(-1))
  assert.equal(t.world.arena.settings.botRespawnChance,35)
  t.world.arena.settings.botRespawnChance=100
  const born=(await roster()).length
  await Promise.all([tick(),t.world.tick((base+sec)*1000)])
  assert.equal((await queue()).botplayer,1)
  assert.equal(Object.keys((await queue()).botid).length,0)
  assert.equal((await roster()).length,born)
  await restart()
  hook()
  await tick()
  const fresh=(await roster()).at(-1)
  assert.equal((await roster()).length,born+1)
  assert.equal((await queue()).botplayer,0)
  assert.deepEqual((await queue()).botid.map(Number),[fresh.pid])
  assert.ok(fresh.hp>0)
  await death(fresh.pid)
  t.world.arena.settings.botRespawnChance=0
  await tick()
  assert.equal((await queue()).botplayer,0)
  assert.equal(Object.keys((await queue()).botid).length,0)
  const ended=turns
  for(let i=0;i<3;i++)await tick()
  assert.equal(turns,ended)
  assert.equal((await roster()).length,born+1)
  return {steps,turns,bots:ids.length,respawn:[100,0]}
},{users:['Witness']})
