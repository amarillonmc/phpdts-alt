// Same user, room number, mode, round, player number AND entry second.
// Only the internal room instance differs between these sessions.
import assert from 'node:assert/strict'
import {players} from './players.mjs'

export const roomArchive=(database,log=()=>{})=>players(database,async t=>{
  const {users:[actor],send,row,restart}=t
  const listing=async()=>(await send(actor,'v1/replays')).list
  const durable=id=>t.world.store.db.selectFrom('buffalo.replays').selectAll().where('id','=',id).executeTakeFirstOrThrow()
  const read=async film=>(await send(actor,'v1/replays/'+film.id)).frames
  let clock=0
  async function record(prior){
    assert.equal((await send(actor,'index',{roomact:'create'})).url,'index.php')
    const game=await row('SELECT g.* FROM bra_game g JOIN bra_users u ON u.roomid=g.groomid WHERE u.username=?',actor)
    const id=Number(game.groomid),table='bra_s'+id+'_players'
    assert.ok(id>0&&game.roominstance)
    clock=Math.max(clock,1000*(game.starttime-t.world.arena.settings.utcOffsetMinutes*60))
    for(let i=1;i<=5;i++)await t.world.tick(clock+=1000)
    const opening=await row('SELECT gamestate,gamenum FROM bra_game WHERE groomid=?',id)
    assert.equal(opening.gamestate,20)
    if(prior)await t.world.store.turn(({view})=>view.write('UPDATE bra_game SET starttime=? WHERE groomid=?',prior.start,id))
    const entry=(await send(actor,'valid')).match(/data-bf-entry="([^"]+)"/)?.[1]
    assert.ok(entry)
    const join=await send(actor,'valid',{mode:'enter',race:'0',club:'0',gender:'m',icon:'1',nick:'0',motto:'',killmsg:'',lastword:''})
    const player=await row('SELECT pid,validtime FROM '+table+' WHERE name=? AND type=0',actor)
    log('enter',id,opening,player,typeof join)
    assert.ok(player)
    if(prior){
      assert.equal(id,prior.id)
      assert.notEqual(game.roominstance,prior.instance)
      assert.equal(opening.gamenum,prior.round)
      assert.equal(player.pid,prior.player.pid)
      await t.world.store.turn(({view})=>view.write('UPDATE '+table+' SET validtime=? WHERE pid=?',prior.player.validtime,player.pid))
    }
    const html=await send(actor,'game')
    assert.ok(!html.includes(game.roominstance))
    const play=html.match(/id="bf-draft" value="([^:"]+)/)?.[1]
    assert.ok(play)
    if(prior){
      assert.notEqual(entry,prior.entry)
      assert.notEqual(play,prior.play)
    }
    const films=await listing()
    const active=films.filter(f=>!f.complete)
    log('archive',id,films.map(f=>[f.room,f.round,f.mode,f.complete,f.frames]))
    assert.equal(active.length,1)
    assert.equal(active[0].room,id)
    assert.equal(active[0].frames,1)
    assert.equal(active[0].published,false)
    const state=await send(t.founder,'v1/admin/round',undefined,{get:{room:String(id)}})
    const control={room:String(id),round:String(state.round),roomKey:state.roomKey}
    assert.ok(control.roomKey&&control.roomKey!==game.roominstance)
    return {id,control,instance:game.roominstance,round:opening.gamenum,start:game.starttime,player,film:active[0],entry,play}
  }
  const first=await record()
  const old=await read(first.film)
  assert.equal((await send(actor,'index',{roomact:'exit'})).url,'index.php')
  assert.equal(await row('SELECT groomid FROM bra_game WHERE groomid=?',first.id),undefined)
  const sealed=await durable(first.film.id)
  assert.equal(sealed.complete,true)
  assert.equal(sealed.published,false)
  const second=await record(first)
  await restart()
  assert.notEqual(first.film.id,second.film.id)
  assert.notEqual(first.control.roomKey,second.control.roomKey)
  assert.equal(first.control.round,second.control.round)
  for(const [section,post] of [
    ['rooms',{action:'close'}],['round',{action:'weather',value:'2'}],
    ['actors',{action:'kill',ids:String(first.player.pid)}]
  ])await send(t.founder,'v1/admin/'+section,{...first.control,...post},{expected:409})
  assert.equal((await listing()).length,2)
  await t.cmd(actor,'end_dialogue')
  assert.equal((await read(second.film)).length,2)
  assert.deepEqual(await read(first.film),old)
  await send(null,'v1/replays/'+first.film.id,undefined,{expected:404})
  await send(actor,'v1/replays/'+first.film.id,{action:'publish'})
  assert.deepEqual((await send(null,'v1/replays/'+first.film.id)).frames,old)
  await send(actor,'v1/replays/'+second.film.id,{action:'publish'},{expected:409})
  await send(null,'v1/replays/'+second.film.id,undefined,{expected:404})
  await send(t.founder,'v1/admin/rooms',{...second.control,action:'close'})
  assert.equal((await durable(second.film.id)).complete,true)
  return {room:first.id,archives:2,oldFrames:old.length,newFrames:2,private:true}
})
