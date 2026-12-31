import {World} from '../../apps/server/world.ts'
import {parseSettings} from '../../apps/server/config.ts'
import {randomBytes} from 'node:crypto'
import assert from 'node:assert/strict'

// Fresh PostgreSQL only. Use simulated seconds, including jumps over entire
// zone intervals, so this test never has to sleep or bind a network port.
export async function roomFixture(database,log=()=>{}){
  const settings=parseSettings('.',{database,founder:'Director',secret:randomBytes(42).toString('hex')})
  let world=new World(settings)
  await world.store.open()
  assert.equal(await world.accounts.initialize(randomBytes(22).toString('hex')),true)
  await world.close()
  world=await new World(settings).open()
  const read=(sql,...args)=>world.store.turn(({view})=>view.read(sql,...args))
  const row=async(sql,...args)=>(await read(sql,...args))[0]
  const room=id=>row('SELECT * FROM bra_game WHERE groomid=?',id)
  const funds=uid=>row('SELECT credits2,validgames,wingames,achrev,nicksrev FROM bra_users WHERE uid=?',uid)
  const offset=world.arena.settings.utcOffsetMinutes*60
  const started=(await room(0)).starttime
  const stamp=seconds=>(started+seconds-offset)*1000
  let elapsed=0
  const tick=async seconds=>{
    elapsed=seconds
    const t=performance.now()
    await world.tick(stamp(seconds))
    log('tick',seconds,Math.round(performance.now()-t))
  }
  async function run(uid,page,post,language='zh-Hans'){
    const c=await world.store.turn(({view})=>world.arena.request(view,{page,uid,post,language,
      now:stamp(elapsed),ip:'127.0.0.'+uid,seed:123,strict:true,skin:'universal'}),stamp(elapsed))
    log('request',uid,page,c.status,c.output.length,c.headers.get('location')??'')
    return c
  }
  const val=(s,k)=>s.split('name="'+k+'"')[1]?.match(/value="([^"]*)"/)?.[1]??''
  const roster=['Lift','Speed','Mirror']
  const modes=['ELEVATOR','FLASH','ANOTHER']
  const journal=async(uid,roomId)=>{
    assert.equal((await row('SELECT roomid FROM bra_users WHERE uid=?',uid)).roomid,roomId)
    const lines=[]
    for(const language of ['en','zh-Hans','zh-Hant']){
      const result=await run(uid,'end',null,language)
      assert.equal(result.status,200)
      const text=world.catalog.render(result.output,language)
        .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi,'').replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi,'')
        .replace(/<[^<>]*>/g,' ').replace(/\s+/g,' ').trim()
      log('ending',uid,language,text.slice(0,164),text.slice(-155))
      if(language==='en')assert.doesNotMatch(text.replace(/简体中文|繁體中文/g,''),/.{0,14}[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}].{0,14}/u)
      assert.doesNotMatch(text,/[⟬⟦⟪]/u)
      assert.ok(text.length>20)
      lines.push(text)
    }
    return lines
  }
  const ids={}
  try{
    await world.store.turn(({view})=>{
      roster.forEach((name,i)=>view.write('INSERT INTO bra_users(username,password,groupid,gender,nicksrev,credits,credits2,ip) VALUES(?,?,9,?,?,10000,10000,?)',
        name,randomBytes(12).toString('hex'),'m','{"nicks":[0]}','127.0.0.'+(i+2)))
    })
    for(const [i,mode]of modes.entries()){
      const c=await run(i+2,'index',{roomact:'create_ruleset',ruleset:mode})
      assert.match(c.output,/"url"/,mode+' '+c.output.slice(-144))
      const id=(await row('SELECT roomid FROM bra_users WHERE uid=?',i+2)).roomid
      assert.ok(id>0)
      ids[mode]=id
      const info=await room(id)
      assert.equal(info.gruleset,mode)
      assert.equal(info.gamestate,0)
      log('room',id,mode,info.starttime-started)
    }
    await tick(1)
    for(const id of Object.values(ids))assert.equal((await room(id)).gamestate,10)
    await tick(2)
    await tick(3)
    await tick(4)
    const bots=JSON.parse((await room(0)).gamevars)
    log('spawned bots',bots.botplayer,bots.botid)
    assert.equal(bots.botplayer,0)
    assert.equal(bots.botid.length,4)
    await tick(5)
    for(const [i,mode] of modes.entries()){
      const uid=i+2,id=ids[mode]
      assert.equal((await room(id)).gamestate,20,mode)
      const html=(await run(uid,'valid')).output
      const post=mode==='ELEVATOR'?{el_join_token:val(html,'el_join_token'),el_club:val(html,'el_club')}:
        mode==='FLASH'?{flash_csrf:val(html,'flash_csrf'),club:'0',weapon:'WP'}:{csrf:val(html,'csrf'),controls:'2'}
      await run(uid,'valid',post)
      const players=await read('SELECT pid,name,hp,pls FROM bra_s'+id+'_players WHERE type=0')
      log(mode,players)
      assert.equal(players.length,mode==='ANOTHER'?2:1,mode)
      assert.ok(players.every(p=>p.hp>0),mode)
    }
    const lift=ids.ELEVATOR,speed=ids.FLASH,mirror=ids.ANOTHER
    const first=await funds(2),mirrorBefore=await funds(4),speedBefore=await funds(3)
    const liftState=JSON.parse((await room(lift)).gamevars).elevator
    log('lift initial',liftState.round,liftState.limit,first.credits2)
    settings.bots=false
    const another=async()=>JSON.parse((await room(mirror)).gamevars).another
    await tick(5+479)
    assert.equal((await another()).zone_warned?.[600],undefined)
    await tick(5+480)
    assert.equal((await another()).zone_warned?.[600],true)
    await tick(5+600)
    for(const id of [0,lift,speed,mirror]){
      const r=await room(id)
      log('after 10m',id,r.gamestate,r.areanum,r.weather,r.winmode,r.starttime-started)
    }
    assert.equal((await room(mirror)).winner,'Mirror')
    assert.equal((await room(mirror)).gamestate,0)
    assert.equal((await room(mirror)).weather,3)
    const mirrorAfter=await funds(4)
    assert.equal(mirrorAfter.validgames,mirrorBefore.validgames+1)
    assert.equal(mirrorAfter.wingames,mirrorBefore.wingames+1)
    assert.ok(mirrorAfter.credits2>=mirrorBefore.credits2+10)
    const result=await row('SELECT clbpara FROM bra_winners WHERE gid=?',(await room(mirror)).gamenum)
    assert.equal(JSON.parse(result.clbpara).another_victors.length,2)
    const mirrorEnd=await journal(4,mirror)
    assert.ok(mirrorEnd.every(s=>s.includes('Mirror')))
    await tick(5+1200)
    const main=await room(0)
    log('area time',main.areatime-started)
    await tick(main.areatime-started-60)
    assert.equal((await room(0)).areawarn,0)
    await tick(main.areatime-started-59)
    assert.equal((await room(0)).areawarn,1)
    await tick(main.areatime-started)
    assert.equal((await room(0)).areanum,0)
    await tick(main.areatime-started+1)
    assert.ok((await room(0)).areanum>=4)
    await tick(5+3599)
    assert.equal((await room(speed)).gamestate,20)
    await tick(5+3600)
    assert.equal((await room(speed)).gamestate,0)
    assert.equal((await room(speed)).winmode,1)
    const speedAfter=await funds(3)
    assert.equal(speedAfter.validgames,speedBefore.validgames+1)
    assert.equal(speedAfter.wingames,speedBefore.wingames)
    // FLASH settles independently. Timing out adds one game but no win bonus.
    assert.equal(speedAfter.credits2,speedBefore.credits2)
    assert.deepEqual(await funds(4),mirrorAfter)
    assert.equal((await room(lift)).gamestate,0)
    assert.equal((await room(lift)).winmode,8)
    const speedEnd=await journal(3,speed)
    assert.ok(speedEnd.every(s=>s.includes('FL3')))
    const liftEnd=await journal(2,lift)
    assert.ok(liftEnd.every(s=>s.includes('ELEVATOR / JOURNAL')))
    const wins=await read('SELECT gid FROM bra_winners')
    assert.ok(wins.length>=3)
    for(const {gid} of wins)assert.ok(world.store.assets.get('gamedata/bak/'+gid+'_newsinfo.html')?.length,'news '+gid)
    await tick(5+3900)
    for(const id of [0,lift,speed,mirror]){
      const r=await room(id)
      log('after 65m',id,r.gamestate,r.areanum,r.winmode,r.starttime-started,r.winner)
    }
    const paid=await read('SELECT round_id,username,reward,result,paid FROM bra_elevator_results')
    const final=await funds(2)
    log('lift results',paid,final.credits2-first.credits2,final.validgames-first.validgames)
    assert.equal(paid.length,1)
    assert.equal(paid[0].paid,1)
    assert.equal(paid[0].round_id,liftState.round)
    assert.equal(final.credits2,first.credits2+paid[0].reward+10)
    assert.equal(final.validgames,first.validgames+1)
    await world.close()
    world=await new World(settings).open()
    await tick(3910)
    assert.deepEqual(await funds(2),final)
    return true
  }finally{await world.close()}
}
