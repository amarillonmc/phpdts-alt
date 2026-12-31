// Play the seven public tasks with independent characters across cycles.
// Set locations/time, provide batteries and weaken opponents in the fixture.
// All progress, waves, gear, battles and rewards must come from the game.
import assert from 'node:assert/strict'
import {players} from './players.mjs'
import {contents,inventory,token} from './solo.mjs'
const invite=token('i01329'),pass=token('i02254'),rope=token('i02683'),glasses=token('i02251'),lamp=token('i02684')
const battery=token('i00600'),spare=token('i02682')
const flags=p=>JSON.parse(p.clbpara)
const clean=s=>String(s??'').replace(/<[^>]*>/g,' ').replace(/\s+/g,' ').trim()
const reset={action:'',bid:0,state:0,pgroup:0,itm0:'',itmk0:'',itme0:0,itms0:'0',itmsk0:'',itmpara0:''}
const basic={...reset,pose:0,tactic:2,inf:'',att:6200,def:2600,hp:50000,mhp:50000,sp:20000,msp:20000,
  wk:500,wep:token('i00588'),wepk:'WK',wepe:900,weps:'300',wepsk:'',weppara:''}
const at=(p,what)=>contents(p).findIndex(([id])=>id===what)
export const farewell=(database,log=()=>{})=>players(database,async t=>{
  const {users:[hero,guard,late],cmd,enter,player,row,restart}=t
  const turn=fn=>t.world.store.turn(({view})=>fn(view))
  const update=(who,data)=>turn(view=>view.write('UPDATE bra_players SET '+Object.keys(data).map(k=>k+'=?').join(',')+
      ' WHERE '+(typeof who==='number'?'pid=?':'type=0 AND name=?'),...Object.values(data),who))
  const place=(name,pls,extra={})=>update(name,{...reset,pls,...extra})
  const cycle=async()=>JSON.parse((await row('SELECT gamevars FROM bra_game WHERE groomid=0')).gamevars).sendo
  const quest=async(name=hero)=>flags(await player(name)).sendo
  const npc=id=>row('SELECT * FROM bra_players WHERE pid=?',id)
  const actors=(id,role)=>turn(view=>view.read('SELECT * FROM bra_players WHERE type=38 AND hp>0 ORDER BY pid')
    .filter(p=>{const f=flags(p);return f.sendo_qid===id&&(!role||f.sendo_role===role)}))
  let base=Date.now()+10000,seconds=0,calls=0,fights=0
  const clock=()=>{
    const invoke=t.world.arena.request.bind(t.world.arena)
    t.world.arena.request=(view,input)=>{
      if(input.page==='command')input={...input,now:base+1000*seconds,seed:821+337*calls++}
      return invoke(view,input)
    }
  }
  const act=async(who,command,extra={},options={})=>{
    const packet=await cmd(who,command,extra,options)
    const note=clean(packet.innerHTML.log)
    if(note)log(seconds,who,command,note.slice(-121))
    assert.doesNotMatch(note,/[⟪⟫⟦⟧⟬⟭]/)
    if(!options.language||options.language==='en')assert.doesNotMatch(note,/\p{Script=Han}/u)
    return packet
  }
  const use=async(who,item,...args)=>{
    const slot=at(await player(who),item)
    assert.ok(slot>0,item+' missing')
    return act(who,'itm'+slot,...args)
  }
  const fight=async(who,foe,subdue=false)=>{
    for(let i=0;i<14;i++){
      await place(who,foe.pls,{...basic,action:'enemy',bid:foe.pid})
      await update(foe.pid,{hp:subdue?60:1,def:0,pose:0,tactic:0})
      const packet=await act(who,'K',{mode:'revcombat'})
      const after=await npc(foe.pid)
      if(after.hp<=0||(subdue&&flags(after).sendo_subdued)){
        fights++
        assert.equal(after.hp>0,subdue)
        if(subdue)assert.equal(after.hp,1)
        await place(who,foe.pls)
        return
      }
      if(i===13)assert.fail('Unresolved '+foe.name+' '+clean(packet.innerHTML.log).slice(-200))
      // Each swing has independent rolls. Advance only at the tested timestamps.
    }
  }
  const wave=async (n,who=hero)=>{
    await place(who,34)
    const packet=await act(who,'sendo')
    const w=await cycle()
    log('wave',w.wave,w.cycle,w.start,w.end,w.points,w.bye)
    assert.equal(w.wave,n)
    assert.equal(w.end-w.start,180)
    assert.doesNotMatch(clean(packet.innerHTML.cmd),/[⟪⟫⟦⟧⟬⟭\p{Script=Han}]/u)
    return w
  }
  clock()
  for(const name of t.users){
    await enter(name)
    await update(name,{...basic,pls:34,...inventory({1:[invite,'Y',1,'1','']}),ara:'',arak:'',arae:0,aras:'0',arask:'',arapara:''})
  }
  // Withhold the third invitation until after the first wave.
  await turn(view=>view.write('UPDATE bra_game SET weather=0 WHERE groomid=0'))
  await act(late,'sendo_tool_rope')
  assert.equal(at(await player(late),rope),-1)
  await act(hero,'itm1')
  await act(guard,'itm1',{},{language:'zh-Hant'})
  const start=await wave(1),[goosePoint,post,bully,hunter]=start.points.map(Number)
  assert.equal(start.geese.length,3)
  const initialGeese=await Promise.all(start.geese.map(npc))
  // addnpc copies current HP before the task overrides only maximum HP.
  for(const bird of initialGeese)assert.deepEqual([bird.hp,bird.mhp],[5000,3000])
  assert.equal(start.cycle,1)
  assert.equal((await actors('QD1','hunter')).length,2)
  assert.equal((await actors('QD2')).length,2)
  assert.equal((await npc(start.dante)).pls,post)
  assert.equal(at(await player(hero),invite),-1)
  await act(hero,'sendo_tool_rope')
  await act(hero,'sendo_tool_rope')
  assert.equal(contents(await player(hero)).filter(([id])=>id===rope).length,1)
  await act(hero,'sendo_tool_glasses')
  await act(hero,'sendo_tool_lantern')
  const road=(await quest()).lantern_route
  assert.equal(road.length,4)
  assert.equal(road[3],34)
  await use(hero,lamp)
  assert.equal((await player(hero)).ara,lamp)
  await place(hero,bully)
  const target=(await actors('QD3'))[0]
  await use(hero,rope)
  assert.ok(at(await player(hero),rope)>0)
  assert.ok(!(await quest()).done.QD3)
  await fight(hero,target,true)
  await use(hero,rope)
  assert.equal((await quest()).gentle.QD3,1)
  assert.equal((await npc(target.pid)).pls,34)
  assert.equal(flags(await npc(target.pid)).sendo_captured,1)
  assert.equal(at(await player(hero),rope),-1)
  await place(hero,hunter)
  const hidden=(await actors('QD4'))[0]
  await use(hero,glasses)
  assert.equal((await quest()).located,hidden.pid)
  assert.equal(contents(await player(hero)).find(([id])=>id===glasses)[3],'2')
  await fight(hero,hidden)
  assert.equal((await quest()).gentle.QD4,1)
  await place(hero,start.bye)
  seconds+=4
  await act(hero,'search')
  assert.equal((await quest()).gentle.QD7,1)
  await act(hero,'skip_dialogue')
  assert.ok(!flags(await player(hero)).dialogue)
  // Finish all three waves and defeat the leader last.
  for(const enemy of await actors('QD1','hunter'))await fight(hero,enemy)
  await act(late,'itm1')
  assert.equal((await cycle()).cycle,1)
  assert.deepEqual(Object.keys((await quest(late)).done),[])
  seconds=30
  await place(guard,post)
  await act(guard,'search')
  for(const enemy of await actors('QD2'))await fight(guard,enemy)
  const guarded=await quest(guard)
  assert.equal(guarded.guard_kills,2)
  assert.equal(guarded.guard_start,start.start+30)
  await wave(1)
  const geese=await Promise.all(start.geese.map(npc))
  log('geese',geese.map(p=>[p.pls,p.hp,p.mhp]))
  for(const goose of geese){
    assert.equal(goose.pls,goosePoint)
    assert.equal(goose.hp,initialGeese.find(p=>p.pid===goose.pid).hp-150)
  }
  seconds=45
  await wave(2)
  for(const enemy of await actors('QD1','hunter'))await fight(hero,enemy)
  // Use real searches. Only the location and an empty pending slot are pre-set.
  for(const [index,dest] of road.entries()){
    seconds+=6
    await place(hero,dest)
    await act(hero,'search')
    assert.equal((await quest()).lantern_step,index+1)
  }
  assert.equal((await quest()).gentle.QD5,1)
  seconds=90
  await wave(3)
  const band=await actors('QD1','hunter')
  assert.equal(band.length,2)
  for(const enemy of band)await fight(hero,enemy)
  await fight(hero,(await actors('QD1','leader'))[0])
  assert.equal((await quest()).gentle.QD1,1)
  await restart()
  clock()
  assert.equal((await quest(guard)).guard_start,guarded.guard_start)
  await place(hero,34,{...inventory({1:[battery,'B',1,'2',''],3:[token('i00588'),'WK',50,'4','']})})
  await act(hero,'sendo_batteries')
  assert.equal((await player(hero)).itms1,'2')
  await update(hero,{itm2:spare,itmk2:'B',itme2:1,itms2:'2'})
  await act(hero,'sendo_batteries')
  const paid=await player(hero)
  assert.deepEqual([paid.itms1,paid.itms2],['0','1'])
  assert.equal((await quest()).done.QD6,1)
  assert.ok(!(await quest()).gentle.QD6)
  // A stale confirmation should never donate the replacement in the same slot.
  await act(hero,'sendo_donate_3')
  assert.equal((await quest()).donate_confirm.slot,3)
  await update(hero,{itme3:51})
  await act(hero,'sendo_donate_confirm')
  assert.equal((await player(hero)).itme3,51)
  assert.ok(!(await quest()).gentle.QD6)
  await act(hero,'sendo_donate_3')
  await act(hero,'sendo_donate_confirm')
  assert.equal((await quest()).gentle.QD6,1)
  assert.equal((await player(hero)).itm3,'')
  await act(hero,'sendo_reset_QD6')
  assert.equal((await quest()).gentle.QD6,1)
  await act(hero,'sendo_ticket')
  assert.equal(at(await player(hero),pass),-1)
  await place(late,34)
  await act(late,'sendo_bait')
  await act(late,'sendo_reset_QD4')
  await act(late,'sendo_tool_glasses')
  assert.equal(at(await player(late),glasses),-1)
  assert.equal((await quest(late)).reset_cycle.QD4,1)
  assert.equal((await quest()).gentle.QD4,1)
  seconds=179
  await wave(3)
  assert.ok(!(await quest(guard)).done.QD2)
  seconds=180
  const next=await wave(1)
  assert.equal(next.cycle,2)
  assert.equal((await quest(guard)).gentle.QD2,1)
  assert.ok(!(await quest()).done.QD2)
  assert.equal((await npc(start.geese[0])),undefined)
  await act(late,'sendo_tool_glasses')
  assert.ok(at(await player(late),glasses)>0)
  seconds=210
  await place(hero,next.points[1])
  await act(hero,'search')
  for(const enemy of await actors('QD2'))await fight(hero,enemy)
  assert.equal((await quest()).guard_kills,2)
  assert.equal((await quest()).guard_start,next.start+30)
  seconds=211
  await place(late,next.points[1])
  await act(late,'search')
  assert.equal((await quest(late)).guard_start,next.start+31)
  seconds=225
  await wave(2,guard)
  for(const enemy of await actors('QD2'))await fight(late,enemy)
  assert.equal((await quest(late)).guard_kills,2)
  seconds=270
  await wave(3,guard)
  // Set a closing warning inside cycle 3 so that an absent visitor actually
  // times out. Restore the normal zone clock after the venue has been chosen.
  const closing=(await row('SELECT areatime FROM bra_game WHERE groomid=0')).areatime
  await turn(view=>view.write('UPDATE bra_game SET areatime=? WHERE groomid=0',next.end+167))
  seconds=360
  const third=await wave(1,guard)
  await turn(view=>view.write('UPDATE bra_game SET areatime=? WHERE groomid=0',closing))
  assert.equal(Number(third.bye_end),third.start+167)
  assert.ok(!(await quest(late)).done.QD2)
  const finished=await quest()
  assert.equal(Object.keys(finished.gentle).length,7)
  assert.equal(Object.keys(finished.done).length,7)
  await place(hero,34)
  await act(hero,'sendo_ticket')
  await restart()
  clock()
  await act(hero,'sendo_ticket')
  assert.equal(contents(await player(hero)).filter(([id])=>id===pass).length,1)
  assert.equal((await quest()).ticket,1)
  // Have the other visitor take every rough outcome on the same board.
  await fight(late,(await actors('QD1','leader'))[0])
  for(const enemy of await actors('QD2'))await fight(late,enemy)
  const bully2=(await actors('QD3'))[0]
  await fight(late,bully2,true)
  await fight(late,bully2)
  await place(late,34)
  await act(late,'sendo_bait')
  await fight(late,(await actors('QD4'))[0])
  for(const enemy of await actors('QD5'))await fight(late,enemy)
  assert.equal((await quest(late)).mist_kills,3)
  await place(late,34,inventory({6:[spare,'B',1,'3','']}))
  await act(late,'sendo_batteries')
  assert.equal((await player(late)).itm6,'')
  seconds=405
  await wave(2,guard)
  for(const enemy of await actors('QD2'))await fight(late,enemy)
  seconds=450
  await wave(3,guard)
  for(const enemy of await actors('QD2'))await fight(late,enemy)
  assert.equal((await quest(late)).guard_kills,6)
  assert.equal((await quest(late)).done.QD2,1)
  await place(late,34)
  await act(late,'sendo_ticket')
  assert.equal(at(await player(late),pass),-1)
  seconds=540
  await wave(1,guard)
  const standard=await quest(late)
  assert.equal(Object.keys(standard.gentle).length,0)
  assert.equal(Object.keys(standard.done).length,7)
  await act(late,'sendo_ticket')
  assert.ok(at(await player(late),pass)>0)
  assert.equal(Object.keys((await quest()).gentle).length,7)
  return {calls,fights,cycles:(await cycle()).cycle,gentle:Object.keys(finished.gentle),standard:Object.keys(standard.done),guardAt:[150,149]}
})
