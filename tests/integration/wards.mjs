// Pay for a player ward, use up both blocks against another player and
// compare jammed/working electronics on either side of the time boundaries.
import assert from 'node:assert/strict'
import {players} from './players.mjs'
import {inventory,token} from './solo.mjs'
import {sparring,strip} from './duel-flow.mjs'
const state=p=>JSON.parse(p.clbpara)
const grant=(p,skills)=>JSON.stringify({...state(p),talent_skills:Object.fromEntries(skills.map(k=>[k,1]))})
export const wards=(database,log=()=>{})=>players(database,async t=>{
  const {users:[a,b],cmd,send,enter,player,restart}=t
  await enter(a)
  await enter(b)
  const {a:left,b:right}=await sparring(t.world,a,b)
  const patch=(p,changes)=>t.world.store.turn(({view})=>view.write(
    'UPDATE bra_players SET '+Object.keys(changes).map(k=>k+'=?').join(',')+' WHERE pid=?',
    ...Object.values(changes),p.pid))
  let stamp=Date.now(),die=0,now,actions=0
  function controlled(){
    const arena=t.world.arena
    const request=arena.request.bind(arena)
    arena.request=(view,input)=>{
      const ctx=request(view,{...input,now:stamp,seed:821,overrides:{...input.overrides,
        random_int:(lo,hi)=>lo===0&&hi===99?die:lo}})
      now=Number(ctx.globals.now)
      return ctx
    }
  }
  controlled()
  const resume=async()=>{await restart();controlled()}
  const act=async(who,command,roll=0,options={},delta=6000)=>{
    stamp+=delta
    die=roll
    const out=await cmd(who,command,command==='K'?{mode:'revcombat'}:{},options)
    const p=await player(a),q=await player(b)
    const line=strip(out.innerHTML?.log)
    log(who,command,die,p.sp,q.sp,q.hp,state(q).talisman_layers,state(q).jam_strength,line.slice(-198))
    if(!options.language)assert.doesNotMatch(line,/[⟬⟦⟪\p{Script=Han}]/u)
    actions++
    return {p,q,line,out}
  }
  await patch(right,{tactic:4,sp:800,clbpara:grant(right,[])})
  const cast=(...args)=>act(b,'ending_talisman',0,...args)
  const absent=await cast()
  assert.equal(absent.q.sp,800)
  assert.ok(!state(absent.q).talisman_layers)
  await patch(right,{sp:399,clbpara:grant(right,['npc_talisman'])})
  const short=await cast()
  assert.equal(short.q.sp,399)
  assert.ok(!state(short.q).talisman_layers)
  assert.match(short.line,/400/)
  assert.match(await send(b,'game'),/ending_talisman/)
  await patch(right,{sp:800})
  const receipt={nonce:'ward_spell_once_0001'}
  const cast1=await cast(receipt)
  assert.equal(cast1.q.sp,400)
  assert.equal(state(cast1.q).talisman_layers,2)
  await resume()
  assert.deepEqual((await cast(receipt)).out,cast1.out)
  const blocked=await cast()
  assert.equal(blocked.q.sp,400)
  assert.equal(state(blocked.q).talisman_layers,2)
  const strike=async(roll=0,extra={})=>{
    await patch(left,{action:'enemy',bid:right.pid,sp:1000,clbpara:grant(left,['npc_interference']),...extra})
    return act(a,'K',roll)
  }
  for(const n of [1,0]){
    const {q,line}=await strike()
    assert.match(line,/final direct damage from this hit is 0/)
    assert.equal(q.hp,right.hp)
    assert.equal(state(q).talisman_layers,n)
    assert.ok(!state(q).jam_until)
  }
  const last=state(await player(b)).talisman_ready
  assert.equal(last,now+120)
  await resume()
  const early=await cast({},119000)
  assert.equal(early.q.sp,400)
  assert.equal(state(early.q).talisman_layers,0)
  const ready=await cast({},1000)
  assert.equal(state(ready.q).talisman_layers,2)
  assert.equal(ready.q.sp,0)
  await patch(right,{...inventory({1:[token('i00976'),'ER',4,'1','2']}),sp:500,clbpara:grant(right,[])})
  const miss=await strike(30)
  assert.ok(miss.q.hp<right.hp)
  assert.doesNotMatch(miss.line,/final direct damage/)
  assert.ok(!state(miss.q).jam_until)
  const hit=await strike(29)
  assert.equal(hit.p.sp,miss.p.sp-40)
  assert.equal(state(hit.q).jam_strength,1)
  assert.equal(state(hit.q).jam_until,now+30)
  await resume()
  const jammed=await act(b,'itm1',69)
  assert.equal(jammed.q.itme1,4)
  const success=await act(b,'itm1',70)
  assert.equal(success.q.itme1,3)
  const still=await act(b,'itm1',69,{},17000)
  assert.equal(still.q.itme1,3)
  const expired=await act(b,'itm1',0,{},1000)
  assert.equal(expired.q.itme1,2)
  return {actions}
})
