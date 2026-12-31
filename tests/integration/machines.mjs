// Two AI accounts, one human, and two real zone updates. Seed only unlocks,
// deployment points, the deathmatch phase and the positions before closure.
import assert from 'node:assert/strict'
import {players} from './players.mjs'
import {contents,token} from './solo.mjs'

const data=p=>JSON.parse(p.clbpara)
const ids=html=>Array.from((html.match(/<select[^>]+name="body"[^>]*>[\s\S]*?<\/select>/)?.[0]||'')
  .matchAll(/<option value="(\d+)"/g),v=>Number(v[1]))
const languages=['en','zh-Hans','zh-Hant']

export const machines=(db,log)=>run(db,log,false)
export const shutdown=(db,log)=>run(db,log,true)

function run(database,log=()=>{},wipe){
  return players(database,async t=>{
    const {users:[a,b,c],enter,cmd,send,row,restart,player}=t
    const game=()=>row('SELECT * FROM bra_game WHERE groomid=0')
    const set=(query,...args)=>t.world.store.turn(({view})=>view.write(query,...args))
    const offset=t.world.arena.settings.utcOffsetMinutes*60
    const initial=await game()
    const time=second=>(initial.starttime+second-offset)*1000
    const all=()=>t.world.store.turn(({view})=>view.read('SELECT * FROM bra_players WHERE type=0 ORDER BY pid'))
    const id=n=>row('SELECT * FROM bra_players WHERE pid=?',n)
    let at=10,count=0
    const freeze=()=>{
      const next=t.world.arena.request.bind(t.world.arena)
      t.world.arena.request=(view,fields)=>{
        if(fields.systemRoom!=null)return next(view,fields)
        if(fields.page==='command')count++
        return next(view,{...fields,now:time(at),seed:111+count})
      }
    }
    const step=async(actor,second,command,extra={},options={})=>{
      at=second
      const language=options.language||'en'
      const result=await cmd(actor,command,extra,{...options,language})
      const note=(result.innerHTML.log||'').replace(/<[^>]+>/g,' ')
      assert.doesNotMatch(note,/[⟦⟧⟪⟫]/)
      if(language==='en')assert.doesNotMatch(note,/\p{Script=Han}/u)
      log(second,actor,command,note.slice(0,103))
      return result
    }
    const swap=(who,second,body,options)=>step(who,second,'race_ai_switch',{body:String(body.pid)},options)
    const active=async actor=>data(await player(actor)).ai_active_pid
    const tick=second=>t.world.tick((second-offset)*1000)
    freeze()
    await set('UPDATE bra_users SET talentdata=? WHERE username IN (?,?)','{"unlocked_races":[0,5]}',a,c)
    await enter(a,{race:'5'})
    await enter(b)
    await enter(c,{race:'5'})
    const host=await player(a),human=await player(b),other=await player(c)
    const units=await all()
    const remote=units.find(p=>data(p).ai_master===a),foreign=units.find(p=>data(p).ai_master===c)
    assert.equal(units.length,5)
    assert.ok(remote&&foreign)
    assert.equal(remote.name,a+'#AI1')
    assert.equal(remote.race,'5')
    assert.equal(remote.pls,host.pls)
    assert.equal(remote.wep,token('i00428'))
    assert.equal(remote.arb,token('i02685'))
    assert.equal(remote.hp,remote.mhp)
    assert.ok(contents(remote).every(v=>!v[0]))
    assert.deepEqual([remote.money,remote.skillpoint,remote.killnum],[0,0,0])
    assert.equal(data(host).ai_initial_body,1)
    assert.equal(await active(a),host.pid)
    const initialCount=await game()
    assert.deepEqual([initialCount.validnum,initialCount.alivenum],[3,3])
    await set('UPDATE bra_players SET skillpoint=19,money=410 WHERE pid=?',host.pid)
    await step(a,15,'race_ai_deploy')
    assert.equal((await all()).length,5)
    await set('UPDATE bra_players SET skillpoint=20 WHERE pid=?',host.pid)
    const deploy=()=>step(a,20,'race_ai_deploy',{},{nonce:'deploy_only_once_020'})
    const [one,two]=await Promise.all([deploy(),deploy()])
    assert.deepEqual(two,one)
    assert.equal((await player(a)).skillpoint,0)
    const after=await all(),spare=after.at(-1)
    assert.equal(after.length,6)
    assert.equal(spare.name,a+'#AI2')
    assert.equal(data(spare).ai_master,a)
    assert.equal(data(await player(a)).ai_next,3)
    for(const [i,skin] of ['universal','classic','nouveau','mobile'].entries()){
      const view=await send(a,'game',null,{skin,language:languages[i%3]})
      assert.deepEqual(ids(view),[remote.pid,spare.pid],skin)
      assert.ok(!view.includes(foreign.name))
    }
    await swap(a,25,foreign)
    assert.equal(await active(a),host.pid)
    await set("UPDATE bra_players SET action='enemy',bid=? WHERE pid=?",human.pid,remote.pid)
    await swap(a,30,remote)
    assert.equal(await active(a),host.pid)
    await set("UPDATE bra_players SET action='',bid=0,money=135 WHERE pid=?",remote.pid)
    await swap(a,35,remote,{language:'zh-Hant'})
    assert.equal(await active(a),remote.pid)
    assert.equal(data(await id(remote.pid)).ai_active,1)
    assert.equal(data(await player(a)).ai_switch_until,initial.starttime+65)
    await restart()
    freeze()
    await swap(a,64,spare)
    assert.equal(await active(a),remote.pid)
    await swap(a,65,spare,{language:'zh-Hans'})
    assert.equal(await active(a),spare.pid)
    assert.equal(data(await id(remote.pid)).ai_active,0)
    assert.equal(data(await id(spare.pid)).ai_active,1)
    assert.equal((await id(host.pid)).money,410)
    assert.equal((await id(remote.pid)).money,135)
    assert.equal((await id(spare.pid)).money,0)
    await swap(c,71,foreign)
    assert.equal(await active(c),foreign.pid)

    const area=initialCount.arealist.split(',').map(Number)
    const first=area.slice(1,5).find(v=>v>0&&v<34)
    const second=area.slice(5,9).find(v=>v>0&&v<34)
    const safe=area.slice(9).find(v=>v>0&&v<34)
    const closes=initial.starttime+300
    const mark=async()=>{
      const g=await game(),rows=await all()
      const state=rows.map(p=>[p.name,p.pls,p.hp,p.state,data(p).ai_active])
      log(g.gamestate,g.areawarn,g.areanum,g.validnum,g.alivenum,g.deathnum,g.winmode,g.winner,state)
      return g
    }
    await set('UPDATE bra_game SET gamestate=40,areatime=?,afktime=?,weather=2 WHERE groomid=0',closes,closes-100)
    await set('UPDATE bra_players SET pls=?,endtime=? WHERE type=0',safe,closes-105)
    await set('UPDATE bra_players SET pls=? WHERE pid IN (?,?)',first,spare.pid,other.pid)
    await tick(closes-60)
    assert.equal((await game()).areawarn,0)
    await tick(closes-59)
    assert.equal((await game()).areawarn,1)
    await tick(closes)
    assert.equal((await game()).areanum,0)
    await restart()
    freeze()
    await tick(closes+1)
    const mid=await mark()
    assert.deepEqual([mid.validnum,mid.alivenum,mid.deathnum,mid.areanum],[3,2,3,4])
    for(const n of [spare.pid,other.pid,foreign.pid]){
      const lost=await id(n)
      // add_once_area uses the zone deadline. A healthy remote body
      // disabled by race_ai_true_death instead records the processing time.
      const lostAt=n===foreign.pid?closes+1:closes
      assert.deepEqual([lost.hp,lost.state,lost.deathtime],[0,11,lostAt],lost.name)
      assert.equal(data(lost).ai_active,0)
    }
    assert.equal(await active(a),host.pid)
    assert.equal(data(await player(a)).ai_active,1)
    assert.equal((await id(remote.pid)).hp,remote.hp)
    at=302
    assert.deepEqual(ids(await send(a,'game')),[remote.pid])
    await swap(a,305,remote)
    assert.equal(await active(a),remote.pid)

    // Leave one host and its active backup, or take the host and the
    // unrelated human out together. A surviving backup cannot win alone.
    await set('UPDATE bra_players SET pls=? WHERE pid=?',second,human.pid)
    if(wipe)await set('UPDATE bra_players SET pls=? WHERE pid=?',second,host.pid)
    await set('UPDATE bra_players SET endtime=? WHERE hp>0 AND type=0',mid.areatime-12)
    await set('UPDATE bra_game SET afktime=? WHERE groomid=0',mid.areatime-12)
    await tick(mid.areatime-59)
    await tick(mid.areatime+1)
    const final=await mark()
    assert.equal(final.winmode,wipe?1:2)
    assert.equal(final.winner,wipe?'':a)
    // The closed room's live counters are reset. Count actual surviving
    // hosts before checking the entrants on the archived winner row.
    assert.deepEqual([final.validnum,final.alivenum,final.deathnum],[0,0,0])
    const surviving=(await all()).filter(p=>p.hp>0)
    assert.deepEqual(surviving.filter(p=>!data(p).ai_master).map(p=>p.name),wipe?[]:[a])
    assert.equal(surviving.length,wipe?0:2)
    assert.equal(final.gamestate,0)
    const result=()=>row('SELECT * FROM bra_winners WHERE gid=?',initial.gamenum)
    const record=await result()
    assert.equal(record.vnum,3)
    assert.equal(record.wmode,final.winmode)
    if(!wipe){
      assert.equal(record.name,a)
      assert.equal(record.money,410)
      assert.equal((await id(host.pid)).state,5)
    }else assert.equal((await id(remote.pid)).hp,0)
    await restart()
    assert.deepEqual(await result(),record)
    return {winner:final.winner,mode:final.winmode,entrants:3,bodies:6,commands:count}
  })
}
