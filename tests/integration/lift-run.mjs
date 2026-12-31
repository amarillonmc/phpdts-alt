// An empty account earns admission, uses live forms and never writes to the
// projection. Commands change the same cabin for both independent sessions.
import assert from 'node:assert/strict'
import {campaign,info,plain} from './expedition-run.mjs'

const admission=(html,name)=>{
  const token=html.split('name="el_join_token"')[1]?.match(/value="([^"]*)"/)?.[1]
  assert.ok(token)
  return {el_join_token:token,el_club:name==='Amber'?'4':'1'}
}
const buttons=(html,cmd)=>Array.from(html.matchAll(new RegExp('data-el-command="elevator_'+cmd+'" data-el-args="([^"]+)"','g')),m=>
  JSON.parse(m[1].replace(/&quot;/g,'"').replace(/&amp;/g,'&')))
const actors=['Amber','Mika']

export const liftRun=(database,log=()=>{},route='dream')=>campaign(database,'ELEVATOR',log,async t=>{
  const {player,users,send,account,step,inspect,row,room,actor}=t
  const scene=async()=>(await t.vars()).elevator
  const inside=async(name=actor)=>info(await player(name)).elevator
  const panel=async(name=actor,language='en')=>{
    const html=await send(name,'game',null,{language})
    if(language==='en')inspect('cabin',html)
    return html
  }
  const movie=async name=>(await send(name,'v1/replays')).list.find(r=>r.mode==='ELEVATOR')
  const ledger=name=>row('SELECT * FROM bra_elevator_results WHERE username=?',name)
  const fields=p=>({el_seq:String(info(p).elevator.seq),el_pls:String(p.pls),el_csrf:info(p).elevator.csrf})
  const opening=await room(),observed=[],films=new Map()
  for(const name of users)films.set(name,(await movie(name)).id)
  const transition=async(type,stage)=>{
    // A change with no player click must appear once in the film. Updating
    // the same panel must not create another frame.
    const msg={mode:'command',command:'elevator_status',...fields(await player())}
    const count=(await movie(actor)).frames
    for(let i=0;i<2;i++){
      const refresh=await send(actor,'command',msg)
      const board=refresh.innerHTML?.['elevator-panel']
      assert.ok(board?.includes('el-event'))
      inspect('intrusion',board)
      if(type==='watcher'){
        assert.ok(board.includes('data-el-command="elevator_vote" disabled'))
        assert.ok(board.includes('data-el-command="elevator_escape" disabled'))
        assert.match(plain(board),/doors to unlock/)
      }
      if(type==='fragment'){
        assert.equal(board.includes('data-el-command="elevator_event" disabled'),stage==='announce')
      }
    }
    const current=await movie(actor)
    assert.equal(current.frames,count+1)
    observed.push(type+':'+stage)
  }
  const tick=async seconds=>{
    t.streams(112)
    assert.ok(Number.isInteger(seconds)&&seconds>0&&seconds<=5401)
    t.advance(seconds*1000)
    await t.world.tick(t.now)
    return scene()
  }
  const press=async(name,cmd,value)=>{
    const html=await panel(name)
    const options=buttons(html,cmd)
    const action=cmd==='target'&&Math.abs(value)>8&&html.includes('id="el-destination"')?{value:String(value)}:options.find(opt=>value===undefined||String(opt.value)===String(value))
    const s=await inside(name)
    assert.ok(action,cmd)
    const found=/data-el-pls="(\d+)" data-el-seq="(\d+)" data-el-csrf="([^"]+)"/.exec(html)
    assert.ok(found)
    const post={el_seq:found[2],el_pls:found[1],el_csrf:found[3],el_args:JSON.stringify(action)}
    const res=await step('elevator_'+cmd,post,{},name)
    if(res.p)assert.equal(info(res.p).elevator.seq,s.seq+1)
    return res
  }
  const unlock=async()=>{
    for(let i=0;i<5;i++){
      const e=await scene()
      if(e.state!=='hold')return e
      const {type,stage}=e.event
      await transition(type,stage)
      if(stage==='announce'){
        if(type==='watcher'){
          await press(actor,'event','look')
          if((await inside(users[1])).in)await press(users[1],'event','away')
        }
        if(type==='fans')await press(actor,'event','pose')
        if(type==='passenger')await press(actor,'event','listen')
      }
      if(stage==='resolve'&&type==='fragment'){
        const count=Math.max(3,2*Object.keys(e.event.participants).length)
        for(let n=0;n<count;n++)await press(actor,'event','hit')
      }
      const state=await scene()
      if(state.state==='hold')await tick(state.event.deadline-state.last_tick)
    }
    assert.fail('Cabin stayed locked')
  }
  const before=await Promise.all(users.map(n=>account(n)))
  assert.deepEqual(before.map(p=>[p.credits2,p.validgames]),users.length===1?[[9,1]]:[[9,1],[0,0]])
  for(const name of users)await press(name,'call')
  await tick(2)
  for(const name of users)assert.equal((await player(name)).pls,9000)
  const ride=async dest=>{
    await press(actor,'target',dest)
    for(let i=0;i<38;i++){
      const e=await tick(Math.abs(dest)>8?3:2)
      if(e.floor===dest&&(e.state==='doors'||e.state==='hold'))return unlock()
    }
    assert.fail('Did not arrive at floor '+dest)
  }
  const dest=route==='up'?7:-8
  await ride(dest)
  if(dest===-8){
    const entry=await panel()
    assert.ok(entry.includes('data-el-command="elevator_vote" disabled'))
    assert.match(plain(entry),/Step out into the Gray Parlor/)
    await press(actor,'leave')
    for(let i=0;i<3;i++){
      const html=await panel()
      assert.equal(buttons(html,'riddle').length,4)
      assert.match(plain(html),/Hear all three questions first/)
      assert.equal(buttons(html,'escape').length,0)
      await press(actor,'riddle',1)
    }
    const s=await inside()
    assert.deepEqual([s.riddle_step,s.riddle_correct,s.dictionary,s.perfect_riddle,s.pending.length],[3,3,true,true,0])
  }
  if(route==='dream'){
    const done=await press(actor,'escape')
    assert.equal(done.p.state,64)
    await tick(3)
  }else{
    const peer=users[1]
    await press(actor,'vote',1)
    const proposal=await scene()
    assert.equal(proposal.endless_vote.deadline-proposal.last_tick,120)
    if(route==='down')await press(actor,'call')
    await press(peer,'vote',-1)
    const v=await scene()
    assert.deepEqual(Object.values(v.endless_vote.opts).sort(),[-1,1])
    await t.restart()
    const beforeVote=await tick(v.endless_vote.deadline-v.last_tick-1)
    assert.equal(beforeVote.phase,'finite')
    const after=await tick(1)
    const dir=route==='up'?1:-1
    assert.deepEqual([after.phase,after.endless_dir,(await inside()).in,(await inside(peer)).result],
      ['endless',dir,true,'escape'])
    assert.equal((await movie(peer)).complete,false)
    await send(peer,'v1/replays/'+films.get(peer),{action:'publish'},{expected:409})
    const commuter=await ledger(peer)
    assert.deepEqual([commuter.result,commuter.reward,commuter.phase,commuter.direction,commuter.paid],
      ['escape',10,'finite',dir,1])
    assert.equal(JSON.parse(commuter.details).floor,dest)
    await unlock()
    const floor=34*dir
    await ride(floor)
    const s=await inside()
    assert.deepEqual([s.deepest,s.curse_depth,s.curse_claimed,s.in],[0,9,0,true])
    await press(actor,'leave')
    for(let i=0;i<9;i++){
      const menu=await panel()
      const choices=buttons(menu,'endless_skill')
      const offer=(await inside()).endless_step
      assert.equal(Number(offer.depth),i+1)
      assert.deepEqual(choices.map(c=>c.value),[0,1,2])
      if(i===2){
        await t.restart()
        assert.deepEqual((await inside()).endless_step,offer)
      }
      await press(actor,'endless_skill',i%3)
    }
    const location=10000+Math.abs(floor)*32+(floor<0?16:0)
    const walk=async index=>{
      const html=await panel()
      const p=await player()
      const moveto=location+index
      assert.ok(html.includes('data-el-native="move" data-el-args="{&quot;moveto&quot;:'+moveto+'}"'),String(moveto))
      t.streams(1312)
      const res=await step('move',{moveto:String(moveto),...fields(p)})
      const q=info(res.p).elevator
      assert.equal(res.p.pls,moveto)
      assert.equal(q.deepest,index===2?34:0)
      if(res.p.action==='enemy'){
        // The freshly mapped floor awarded a relic just as we found a
        // hostile. Clear the full-bag prompt, then find the enemy again.
        assert.equal(route,'down')
        assert.match(plain(res.parts.cmd),/inventory is full/i)
        assert.equal(res.p.itm0,'⟦i03272⟧')
        const discard=await step('dropitm0',{mode:'itemmain',...fields(res.p)})
        assert.deepEqual([discard.p.itm0,discard.p.bid],['',0])
        t.streams(1312)
        const look=await step('search',fields(discard.p))
        assert.deepEqual([look.p.action,look.p.bid,look.p.itm0],['enemy',res.p.bid,''])
        assert.match(look.msg,/Copycat Hairball/)
        const hit=await step(look.p.wepk[1],{mode:'revcombat',...fields(look.p)})
        assert.match(hit.msg,/Pistol.*Hairball.*misses.*1 ammo/)
        assert.equal(+hit.p.weps,look.p.weps-1)
      }
    }
    await walk(1)
    await walk(2)
    const explored=await inside()
    assert.deepEqual([explored.deepest,explored.up_depth,explored.down_depth,explored.curse_claimed],
      [34,dir>0?27:0,dir<0?26:0,9])
    const last=await scene()
    await tick(5401-(last.last_tick-last.start_time))
  }
  const final=await room()
  assert.equal(final.gamestate,0)
  if(route!=='dream'){
    // While this lift was away another game took the old winner number.
    assert.ok(final.gamenum>opening.gamenum)
    assert.equal((await t.vars()).replayOrigin,opening.gamenum)
    const incidents=route==='up'?['watcher','fans','passenger']:['fragment']
    assert.deepEqual(observed,incidents.flatMap(type=>[type+':announce',type+':resolve']))
  }
  for(const name of users){
    const hero=name===actor,endless=hero&&route!=='dream'
    const record=await ledger(name),earnings=await account(name)
    assert.deepEqual([record.result,record.phase,record.depth,record.paid,record.reward],
      endless?['dead','endless',34,1,30]:['escape','finite',0,1,hero?12:10])
    const detail=JSON.parse(record.details)
    assert.deepEqual([detail.perfect,detail.endless,detail.rides,detail.up,detail.down],
      [hero&&dest===-8,endless,endless&&dest===-8?2:1,endless&&dest===7?27:0,endless&&dest===-8?26:0])
    assert.deepEqual([earnings.credits2,earnings.validgames,earnings.wingames],
      hero?[{dream:128,up:149,down:276}[route],2,endless?0:1]:[40,1,1])
    const earned=JSON.parse(earnings.achrev)
    assert.equal(earned[620].l,1)
    assert.equal(earned[dest===7?621:622].l,1)
    if(endless)assert.equal(earned[624].v,34)
    const original=await movie(name)
    assert.equal(original.round,final.gamenum)
    assert.equal(original.id,films.get(name))
    assert.ok(original.complete&&!original.published)
    const text=runs=>runs.map(k=>k.t).join('')
    const endings=new Set()
    for(const language of ['en','zh-Hans','zh-Hant']){
      const journal=await send(name,'end',null,{language})
      if(language==='en')inspect('journal',journal)
      const list=(await send(name,'v1/replays')).list.filter(r=>r.mode==='ELEVATOR')
      assert.equal(list.length,1)
      const [film]=list
      assert.equal(film.id,original.id)
      assert.equal(film.frames,original.frames+1)
      const {frames}=await send(name,'v1/replays/'+film.id,null,{language,get:{limit:'100'}})
      assert.equal(frames.length,film.frames)
      const actions=kind=>frames.filter(f=>f.action===kind)
      assert.equal(actions('end').length,1)
      assert.equal(frames.at(-1).action,'end')
      const script=frames.map(f=>text([...f.log,...f.prompt])).join('\n')
      assert.doesNotMatch(script,/el_csrf|el_seq|step_id|data-el-|elevator_results|⟪|⟦|⟬/)
      assert.ok(!script.includes((await inside(name)).csrf))
      assert.equal(actions('elevator_vote').length,route==='dream'?0:1)
      assert.equal(actions('elevator_status').length,hero?observed.length:0)
      assert.equal(actions('elevator_endless_skill').length,endless?9:0)
      assert.equal(actions('elevator_riddle').length,hero&&dest===-8?3:0)
      const ending=text(frames.at(-1).log)
      assert.ok(ending.length>25)
      endings.add(ending)
      if(language==='en'){
        inspect('replay',script)
        if(hero&&dest===-8)for(const [i,f] of actions('elevator_riddle').entries()){
          assert.ok(text(f.log).includes('Question '+(i+1)+' · You chose B.'))
        }
        if(endless){
          for(const [i,f] of actions('elevator_endless_skill').entries()){
            const line='Gift '+(i+1)+' · You chose option '+(i%3+1)+'.'
            assert.ok(text(f.log).includes(line)&&text(f.log).length>line.length+6)
          }
          assert.match(script,/Gift 9 · Choose a power/)
          assert.match(script,route==='up'?/Watcher in the Gap/:/Tap fragment/)
        }
        if(route!=='dream')assert.match(text(actions('elevator_vote')[0].prompt),/Endless proposal/)
        await t.restart()
      }
    }
    assert.equal(endings.size,3)
    assert.deepEqual(await ledger(name),record)
    assert.deepEqual(await account(name),earnings)
    log('settled',name,record.result,record.reward,earnings.credits2,original.frames+1,'frames',final.gamenum)
  }
  return {route,observed}
},{users:route==='dream'?actors.slice(0,1):actors,admission})
