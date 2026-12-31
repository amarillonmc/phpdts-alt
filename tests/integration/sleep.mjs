// Real room and clock, no substitutions for the dream selection, summon
// or recovery mechanics.
import assert from 'node:assert/strict'
import {playSolo,token} from './solo.mjs'
const meta=p=>JSON.parse(p.clbpara)
export const sleepAndCare=(database,log=()=>{})=>playSolo(database,async t=>{
  const {initial,visit,player,row,advance,cmd,arrange,restart,text}=t
  const base={hp:113,mhp:600,sp:8,msp:300,state:0,club:0,action:'',bid:0,inf:'',horizon:0,pgroup:0,pose:0,
    rage:0,pls:2,clbpara:initial.clbpara}
  const actors=()=>row('SELECT COUNT(*) AS n FROM bra_players WHERE type=93 AND hp>0')
  let actions=0,pages=0
  const run=async(mode,command,ms,seed=306)=>{
    advance(ms)
    const ctx=await cmd({mode,command},{seed})
    actions++
    const p=await player()
    const line=text(ctx)
    log(mode,command,ms,p.state,p.hp,p.sp,p.rage,p.inf,line.slice(0,181))
    for(const l of ['en','zh-Hans','zh-Hant']){
      const s=text(ctx,l)
      assert.doesNotMatch(s,/[⟬⟦⟪]/u)
      if(l==='en')assert.doesNotMatch(s,/[\p{Script=Han}]|You take from|that blows you|at \.|1 points/u)
    }
    return {p,line,ctx}
  }
  const start=(kind,seed)=>run('command','rest'+kind,2100,seed)
  const back=(ms,seed)=>run('rest','back',ms,seed)
  const panel=async current=>{
    for(const language of ['zh-Hans','zh-Hant','en'])for(const skin of ['universal','classic','nouveau','mobile']){
      const result=await visit('game',null,{language,skin})
      assert.match(result.output,/name="mode" value="rest"/)
      assert.ok(result.output.includes('name="back"'))
      const html=t.render(result.output,language)
      if(language==='en'){
        assert.doesNotMatch(html,/Recovery Mode \/ Recovery Mode/)
        assert.ok(html.includes(['','Sleeping…','Treating your wounds…','Recuperating…'][current.state]))
        assert.ok(html.includes(['','Keep sleeping','Keep treating wounds','Keep recuperating'][current.state]))
        assert.ok(html.includes('Stop resting'))
      }
      const again=await player()
      assert.deepEqual([again.state,again.endtime,again.hp,again.sp],[current.state,current.endtime,current.hp,current.sp])
      pages++
    }
  }
  await arrange(base)
  assert.equal((await start(3)).p.state,0,'outside of hospital')
  const nap=await start(1)
  assert.equal(nap.p.state,1)
  advance(13000)
  await restart()
  await panel(nap.p)
  const kept=await run('rest','rest',16000)
  assert.deepEqual([kept.p.state,kept.p.hp,kept.p.sp],[1,113,37])
  const wake=await back(1000)
  assert.deepEqual([wake.p.state,wake.p.hp,wake.p.sp],[0,113,38])
  assert.match(wake.line,/recovered 1 Stamina/)
  await arrange({...base,pose:5,clbpara:JSON.stringify({...meta(initial),tl_oncemore_used:1})})
  const medical=await start(2)
  await panel(medical.p)
  const heal=await back(31000)
  assert.deepEqual([heal.p.state,heal.p.hp,heal.p.sp],[0,206,8])
  assert.ok(!meta(heal.p).tl_oncemore_used)
  await arrange({...base,pls:11,inf:'pueif',clbpara:JSON.stringify({...meta(initial),
    severe_inf:{frenzy:1,rupture:1,bleeding:1},curses:{calm:1}})})
  const hospital=await start(3)
  assert.equal(hospital.p.state,3)
  await panel(hospital.p)
  const ninety=await run('rest','rest',90000)
  assert.equal(ninety.p.state,3)
  assert.equal(meta(ninety.p).severe_rest_elapsed,90)
  assert.ok(meta(ninety.p).severe_inf.rupture)
  assert.ok(!meta(ninety.p).severe_inf.frenzy)
  await restart()
  const check=await back(90000)
  assert.equal(check.p.state,0)
  assert.ok(!meta(check.p).severe_inf?.rupture)
  assert.ok(!meta(check.p).curses)
  assert.ok(check.p.inf.includes('f'))
  assert.ok(check.p.inf.length<5)
  assert.ok(check.p.rage>0)
  // Use the ordinary room with a real selection of NPCs and map items.
  const before=await actors()
  let found=0
  for(let i=0;i<16&&!found;i++){
    await arrange(base)
    await start(1)
    const dream=await back(450000,71+i*49)
    const hints=dream.line.match(/You dream /g)?.length??0
    const count=await actors()
    found=count.n-before.n
    // The summon reduces the NPC quota, but the original total used
    // for the item draw is unchanged. This really can show 16 hints.
    assert.equal(hints,15+found)
    log('dream',hints,found,dream.line.slice(-184))
    assert.ok(dream.p.sp===dream.p.msp)
  }
  assert.equal(found,1)
  await restart()
  assert.equal((await actors()).n,before.n+1)
  return {actions,pages,found}
})
