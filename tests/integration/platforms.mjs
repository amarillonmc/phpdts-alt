// Command Center, recorded bodies and the temporary Ibis platforms. Trigger
// the meeting with a normal move, without editing any quest or dialogue flag.
import assert from 'node:assert/strict'
import {playSolo,inventory,token} from './solo.mjs'
const meta=p=>JSON.parse(p.clbpara)
const title=i=>token('s'+String(i).padStart(5,'0'))
const models=[['npc_overrainbow','npc_7colour'],['npc_wrelease','npc_flying'],['npc_mecstasy','npc_perfectspy']]
const item=token('i02641')
const logins=['en','zh-Hans','zh-Hant']
const initialBody={...inventory(),hp:800,mhp:900,sp:880,msp:900,ss:1900,mss:2400,att:71,def:96,
  wp:108,wk:132,wg:47,wc:54,wd:60,wf:81,rp:-64,money:267,lvl:6,exp:14,pose:0,tactic:2,
  state:0,club:0,pls:2,pgroup:0,inf:'',action:'',bid:0,wep:token('i00588'),wepk:'WK',wepe:34,weps:'91',wepsk:'',weppara:''}
export const platforms=(database,log=()=>{})=>playSolo(database,async t=>{
  const {player,row,restart,initial,advance,cmd,arrange,text}=t
  const world=fn=>t.world.store.turn(({view})=>fn(view))
  let calls=0
  const step=async(command,post={},seed=454)=>{
    advance(4000)
    const language=logins[calls%3]
    const form=t.world.catalog.command({mode:'command',command,...post},language)
    const c=await cmd(form,{seed,language})
    const state=await player()
    const info=meta(state)
    log(++calls,command,info.dialogue||'-',info.platform?.progress??'-',text(c).slice(-200))
    for(const l of logins){
      assert.doesNotMatch(text(c,l),/[⟪⟦⟬]/)
      if(l==='en')assert.doesNotMatch(text(c,l),/\p{Script=Han}/u)
    }
    return {c,state,info}
  }
  const offer='xharmer_meet'
  const reply=choice=>step('dialogue_choice '+offer+' '+choice)
  const songbook=Object.fromEntries([1,2,3,7,8,9,10,11,13,14,22,23,24].map(i=>[title(i),1]))
  const showcase_sung=Object.fromEntries([22,23,24].map(i=>[title(i),1]))
  const slots=Object.fromEntries(Array.from({length:6},(_,i)=>[i+1,[token('i00588'),'WK',12,'6','']]))
  const prepare=(which=0,full=false)=>{
    const data={...meta(initial),skill:[],skillpara:{},randver1:66+which,randver2:[0,10,20][which],
      songbook,showcase:1,showcase_sung}
    return arrange({...initialBody,...(full?inventory(slots):{}),clbpara:JSON.stringify(data)})
  }
  await world(view=>{
    view.write('UPDATE bra_players SET pls=9 WHERE type<>0 AND hp>0')
    view.write('UPDATE bra_game SET weather=7')
    view.write('DELETE FROM bra_maptrap WHERE pls=5')
  })
  // Find a reproducible roll for this world's weather, story and AI. All
  // candidates are rolled back before the real movement is submitted.
  const roll=()=>world(view=>{
    for(const seed of [15,...Array.from({length:320},(_,i)=>i)]){
      view.savepoint('SAVEPOINT')
      try{
        t.world.arena.request(view,{page:'command',post:{mode:'command',command:'move',moveto:'5'},
          uid:2,ip:'127.0.0.2',now:t.stamp+4000,seed,strict:true,skin:'classic',language:'en'})
        const data=meta(view.read('SELECT clbpara FROM bra_players WHERE pid=?',initial.pid)[0])
        if(data.dialogue===offer&&data.noskip_dialogue)return seed
      }finally{view.savepoint('ROLLBACK TO');view.savepoint('RELEASE')}
    }
    assert.fail('No Command Center encounter')
  })
  const meet=async(which=0,full=false)=>{
    await prepare(which,full)
    const seed=await roll()
    const {info,state}=await step('move',{moveto:'5'},seed)
    assert.equal(state.pls,5)
    assert.equal(info.dialogue,offer)
    assert.equal(info.noskip_dialogue,1)
    assert.equal(info.xharmer_event,1)
    log('meeting',seed,which)
    return state
  }
  await meet()
  const sing=()=>step('song',{songkind:'s00025'},1432)
  const blocked=await sing()
  assert.equal(blocked.info.songbook[title(25)],undefined)
  assert.equal(blocked.info.dialogue,offer)
  assert.equal(blocked.state.ss,1900)
  assert.equal((await reply(23)).info.dialogue,offer)
  for(const key of ['skip_dialogue','end_dialogue','end_dialogue 0']){
    const bad=await step(key)
    assert.equal(bad.info.dialogue,offer)
    assert.equal(bad.info.noskip_dialogue,1)
    assert.ok(!bad.info.xharmer_chosen)
  }
  assert.equal(meta(await restart()).dialogue,offer)
  const denied=await reply(1)
  assert.equal(denied.info.xharmer_chosen,1)
  assert.ok(!denied.info.dialogue&&!denied.info.noskip_dialogue&&!denied.info.xharmer_platform)
  assert.ok(!denied.state.itm1)
  const done=await sing()
  assert.equal(done.info.songbook[title(25)],1)
  assert.equal(done.info.showcase_done,1)
  assert.equal(done.state.ss,1667)
  assert.equal(done.state.itm0,token('i02690'))
  for(const [which,skills]of models.entries()){
    await meet(which)
    const {state:before,info:accepted}=await reply(0)
    assert.equal(before.itm1,item)
    assert.equal(accepted.xharmer_chosen,1)
    assert.equal(accepted.xharmer_platform.char,which)
    assert.ok(!accepted.noskip_dialogue&&!accepted.dialogue)
    const conf=JSON.parse(before.itmpara1)
    const duration=40+10*which
    const name=conf.platformPlayerData.name
    assert.deepEqual(conf.platformSkills,skills)
    assert.equal(conf.platformTransformTime,duration)
    assert.equal(conf.platformHideDuration,1)
    assert.equal(name,token('n0001'+(5+which)))
    const again=await reply(0)
    assert.ok(!again.state.itm2)
    assert.equal(again.state.itm1,item)
    const {c,state:on,info:projected}=await step('itm1')
    assert.ok(projected.platform?.active)
    assert.equal(projected.PlatformName,name)
    assert.equal(projected.platform.hide_duration,1)
    assert.equal(projected.platform.duration,duration)
    assert.ok(text(c).includes(t.render(name)),text(c))
    for(const key of ['name','pid','type','teamID','nick','pgroup','pls'])assert.equal(on[key],before[key],key)
    for(const sk of skills)assert.ok(Object.values(projected.skill).includes(sk),sk)
    for(const k of ['mhp','msp','att','def','wp','wk','wg','wc','wd','wf'])assert.equal(on[k],Number(conf.platformPlayerData[k]),k)
    assert.ok(!projected.platform.original.itm1)
    if(which===1)assert.equal(meta(await restart()).platform.targetName,name)
    let off
    if(which===0){
      off=await step('projection_off')
    }else{
      const data=meta(await player())
      data.platform.progress=duration-2
      await arrange({...inventory(),clbpara:JSON.stringify(data),bid:0,action:'',sp:1000,pls:2})
      await world(view=>{
        view.write('UPDATE bra_players SET pls=9 WHERE type<>0 AND hp>0')
        view.write('DELETE FROM bra_mapitem WHERE pls=2')
        view.write('DELETE FROM bra_maptrap WHERE pls=2')
      })
      const penultimate=await step('search',{},742)
      assert.equal(penultimate.info.platform.progress,duration-1)
      assert.equal(penultimate.info.PlatformName,name)
      off=await step('search',{},742)
    }
    assert.ok(!off.info.platform&&!off.info.PlatformName)
    for(const sk of skills)assert.ok(!Object.values(off.info.skill||{}).includes(sk))
    for(const k of ['att','def','rp','money','wp','wk','wg','wc','wd','wf','wep','wepe','weps','ss','mss'])assert.equal(off.state[k],before[k],k)
    assert.ok(!off.state.itm1)
  }
  await meet(0,true)
  const ground=()=>row("SELECT COUNT(*) AS n FROM bra_mapitem WHERE itm=? AND itmk='💝' AND pls=5",item)
  const past=await ground()
  const full=await reply(0)
  assert.equal(full.state.itm1,token('i00588'))
  assert.equal((await ground()).n,past.n+1)
  await restart()
  await reply(0)
  assert.equal((await ground()).n,past.n+1)
  // A capture device is an operator-configurable item kind. Issue it only
  // in this test world. A snapshot must not include another copy of itself
  // or any session, account, team or current encounter fields.
  const recorder={IsPlatformRecorder:1,platformPlayerMode:'CAPTURE',isStatPersistent:1,platformTransformTime:2}
  const device=config=>[item,'💝',1,'1','',JSON.stringify(config)]
  const body=(fields={})=>({...initialBody,clbpara:JSON.stringify({...meta(initial),randver1:10,skill:[],skillpara:{}}),...fields})
  await arrange(body({...inventory({2:device(recorder),5:[token('i00588'),'WK',12,'6','']}),
    money:3016,hp:740,att:234,def:123,teamID:'Atelier',teamPass:'private-test',teamIcon:1}))
  const captured=await step('itm2')
  const saved=captured.state
  const recording=JSON.parse(saved.itmpara2)
  const copy=recording.platformPlayerData
  assert.equal(recording.platformSourceName,initial.name)
  assert.equal(recording.platformPlayerMode,'REPLAY')
  assert.equal(recording.platformTransformTime,2)
  assert.equal(saved.itmk2,'💝')
  assert.equal(saved.itms2,'1')
  for(const key of ['pid','type','name','pass','ip','teamID','teamPass','teamIcon','clbpara','state','pls','bid','nick','action','skillpoint','cmdnum']){
    assert.ok(!Object.hasOwn(copy,key),key)
  }
  assert.ok(!saved.itmpara2.includes('private-test'))
  assert.ok(!copy.itm2&&!copy.itmpara2)
  assert.equal(Number(copy.itms2),0)
  assert.equal(copy.itm5,token('i00588'))
  assert.equal(t.render(saved.itm2),'Pilot’s Projection Platform')
  for(const l of logins)assert.ok(text(captured.c,l).includes(t.render(saved.itm2,l)))
  assert.equal((await restart()).itmpara2,saved.itmpara2)
  const self=[saved.itm2,saved.itmk2,saved.itme2,saved.itms2,saved.itmsk2,saved.itmpara2]
  await arrange(body({...inventory({2:self,3:[token('i00588'),'WK',4,'9','']}),
    money:1025,hp:741,att:35,def:75,teamID:'Harbor',teamPass:'other-test',teamIcon:5,pls:2}))
  const replay=await step('itm2')
  const active=replay.state
  assert.equal(replay.info.PlatformName,'Pilot')
  assert.equal(replay.info.platform.duration,2)
  assert.equal(replay.info.platform.isStatPersistent,1)
  assert.deepEqual([active.hp,active.money,active.att,active.def],[740,3016,234,123])
  assert.equal(active.itm5,token('i00588'))
  assert.ok(!active.itm2&&!active.itm3)
  assert.deepEqual([active.teamID,active.teamPass,active.teamIcon,active.pls],['Harbor','other-test',5,2])
  // Increasing a stat during projection can add to the original stat.
  // Losing stats during projection may not reduce the original.
  await arrange({att:241,def:20,wp:active.wp+8,exp:active.exp+1,money:3004})
  const first=await step('search',{},742)
  assert.equal(first.info.platform.progress,1)
  const second=await step('search',{},742)
  assert.equal(second.info.platform.progress,2)
  assert.equal(meta(await restart()).platform.progress,2)
  const restored=await step('search',{},742)
  assert.ok(!restored.info.platform)
  const original=restored.state
  assert.deepEqual([original.att,original.def,original.wp,original.exp,original.money],[42,75,initialBody.wp+8,initialBody.exp+1,1025])
  assert.equal(original.itm3,token('i00588'))
  assert.ok(!original.itm2&&!original.itm5)
  // Invalid and empty sources never consume the item.
  await arrange(body({...inventory({1:device({IsPlatformItem:1,platformPlayerMode:'PID',targetPID:9999999})})}))
  const empty=await step('itm1')
  assert.equal(empty.state.itm1,item)
  assert.ok(!empty.info.platform)
  const custom={IsPlatformItem:1,platformPlayerMode:'REPLAY',platformSourceName:'Test unit',platformPlayerData:{
    att:199,def:184,name:'Different',type:31,pid:507,teamID:'Another',state:6,pls:9,clbpara:{skill:['npc_7colour']}}}
  await arrange(body({...inventory({1:device(custom)})}))
  const permanent=await step('itm1')
  assert.equal(permanent.state.att,199)
  assert.equal(permanent.state.def,184)
  assert.equal(permanent.state.name,initial.name)
  assert.equal(permanent.state.pid,initial.pid)
  assert.equal(permanent.state.pls,2)
  assert.equal(permanent.state.type,0)
  assert.ok(!permanent.info.platform)
  assert.ok(!Object.values(permanent.info.skill).includes('npc_7colour'))
  assert.equal((await step('projection_off')).state.att,199)
  assert.equal((await restart()).att,199)
  return {calls,branches:models.length,refused:1,ground:1,recording:true,permanent:true}
},{name:'Pilot'})
