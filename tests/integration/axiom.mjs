// Start the gear with the actual trigger item, not by inserting gear state.
// Verify the immutable membership snapshot and per-player consequences.
import assert from 'node:assert/strict'
import {expedition,clearTags,meta} from './expedition.mjs'
import {inventory,token} from './solo.mjs'
import {vals} from '../../packages/engine/values.mjs'
const users=['Amber','Birch','Coral','Delta','Elm','Fern']
const opener=id=>[token(id),'Y',1,'1','']
const supplies=()=>[token('i01930'),'HS',120,'4','']
const gear=p=>meta(p).laika?.cog
export const axiom=(database,log=()=>{})=>expedition(database,'LAIKAADVENT',async t=>{
  const {actors,player,update,team,join,cmd,restart,visit,npc,render}=t
  const [initiator,second,third,fourth,fifth,late]=actors
  const members=actors.slice(0,5)
  const ids=[]
  for(const name of actors)ids.push((await join(name)).pid)
  await team(initiator,'make')
  for(const name of members.slice(1))await team(name,'join')
  const before=(await npc(7)).length
  await update(initiator,{...inventory({1:opener('i02602'),2:supplies()}),sp:400})
  const used=await cmd(initiator,'itm1')
  const first=await player(initiator)
  const newGear=gear(first)
  log('gear',newGear?.route,newGear?.budget,newGear?.member_pids,meta(first).dialogue,'first',first.itm1)
  assert.equal(first.itm1,'')
  assert.equal((await npc(7)).length,before+3)
  assert.equal(newGear?.route,'executor')
  assert.equal(newGear.budget,250)
  assert.equal(newGear.progress,0)
  assert.deepEqual(newGear.member_pids,ids.slice(0,5))
  assert.ok(newGear.cog_id)
  assert.match(t.text(used),/250/)
  const all=async (progress,checkpoints=[])=>{
    for(const name of members){
      const p=await player(name)
      const g=gear(p)
      assert.equal(g?.cog_id,newGear.cog_id,name)
      assert.deepEqual(g.member_pids,ids.slice(0,5))
      assert.equal(g.budget,250)
      assert.equal(g.progress,progress,name)
      assert.deepEqual(Object.keys(g.checkpoints),checkpoints)
    }
    assert.ok(!gear(await player(late))?.active)
  }
  await all(0)
  await restart()
  for(const [i,name] of members.entries()){
    const current=await player(name)
    assert.equal(meta(current).dialogue,'laika_cog_start')
    assert.ok(meta(current).noskip_dialogue)
    const page=await visit(name,'game',undefined,{language:['en','zh-Hans','zh-Hant'][i%3]})
    const pages=vals(page.globals.dialogues.laika_cog_start)
    assert.equal(pages.length,3)
    const caption=clearTags(render(pages.at(-1)))
    log('page',name,caption.slice(0,158))
    assert.match(caption,/250/)
    assert.match(caption,/team/i)
    assert.doesNotMatch(caption,/[\p{Script=Han}⟪⟦]/u)
    await cmd(name,'end_dialogue')
    const after=await player(name)
    assert.ok(!meta(after).dialogue)
    assert.equal(gear(after).progress,0)
    assert.equal(meta(after).laika.actions,meta(current).laika.actions)
  }
  await team(late,'join')
  await all(0)
  await team(fifth,'quit')
  await all(0)
  const drink=async name=>{
    const p=await player(name)
    await update(name,{...inventory({2:supplies()}),sp:50,action:'',bid:0})
    const c=await cmd(name,'itm2')
    const next=await player(name)
    log('drink',name,p.sp,next.sp,gear(next)?.progress,gear(next)?.applied_progress,gear(next)?.stage)
    assert.match(t.text(c),/used Mineral Water and recovered 120 Stamina/)
    if(gear(next)?.stage>=2)assert.match(t.text(c),/Gear Erosion.*Base DEF −\d+/)
    assert.equal(Number(next.itms2),3)
    assert.ok(next.sp>50,t.text(c))
    return next
  }
  await drink(late)
  await all(0)
  const a=await drink(initiator)
  assert.deepEqual([a.sp,gear(a).applied_progress,gear(a).stage],[170,1,0])
  await all(1)
  const b=await drink(second)
  assert.deepEqual([b.sp,gear(b).applied_progress,gear(b).stage],[170,2,0])
  await all(2)
  const e=await drink(fifth)
  assert.deepEqual([e.sp,gear(e).applied_progress,gear(e).stage],[158,3,1])
  await all(3)
  await restart()
  await all(3)
  // Reusing a different story item advances a real action, but cannot
  // exchange the original route for a fresh budget.
  await update(fourth,{...inventory({1:opener('i01734')})})
  await cmd(fourth,'itm1')
  assert.equal(gear(await player(fourth)).route,'executor')
  await all(4)
  // Jump close to four boundaries. Do not fast-forward other players'
  // applied_progress: a new action applies one step, not all missed steps.
  const seek=async progress=>{
    for(const name of members){
      const flags=meta(await player(name))
      flags.laika.cog.progress=progress
      await update(name,{clbpara:JSON.stringify(flags)})
    }
  }
  const stat=p=>[p.hp,p.sp,p.mhp,p.msp,p.att,p.def,gear(p).stage,gear(p).applied_progress]
  const stable=stat(await player(second))
  const thresholds=[
    [99,[400,158,400,400,100,100,1]],
    [100,[400,150,400,400,100,99,2]],
    [174,[400,150,400,400,100,99,2]],
    [175,[388,138,400,400,99,99,3]],
    [249,[388,138,400,400,99,99,3]],
    [250,[360,120,392,392,97,97,4]]
  ]
  for(const [step,expected]of thresholds){
    await seek(step-1)
    await update(third,{hp:400,mhp:400,msp:400,att:100,def:100})
    const after=await drink(third)
    assert.deepEqual(stat(after),[...expected,step],'stage at '+step)
    assert.deepEqual(stat(await player(second)),stable)
    await all(step)
  }
  await seek(80)
  const kills=(await npc(7)).filter(n=>n.pid>ids.at(-1)).slice(-3)
  assert.equal(kills.length,3)
  let progress=80
  const checkpoints=[]
  for(const [i,n]of kills.entries()){
    const actor=[initiator,second,fifth][i]
    await update(n.pid,{hp:1,def:0,pose:0,tactic:0,arb:'',arbe:0,arbs:'0'})
    let hit=false
    for(let trial=0;trial<17;trial++){
      // Missing a strike against an evasive executor can trigger a real
      // threshold toll before the next attempt. Answer the displayed
      // choice rather than sending another attack into a locked dialogue.
      for(let prompts=0;prompts<8;prompts++){
        const flags=meta(await player(actor))
        if(!flags.dialogue)break
        const menu=await visit(actor,'game')
        const options=vals(menu.globals.dialogue_branch?.[flags.dialogue])
        assert.ok(options.length>=2&&flags.laika.pending?.type,flags.dialogue)
        await cmd(actor,'dialogue_choice '+flags.dialogue+' '+(options.length-1))
        assert.equal(gear(await player(actor)).progress,progress)
      }
      assert.ok(!meta(await player(actor)).dialogue)
      await update(actor,{hp:10000,mhp:10000,sp:1100,msp:1100,att:99999,wk:900,wep:token('i00588'),
        wepk:'WK',wepe:1200,weps:'30',wepsk:'',pls:n.pls,bid:n.pid,action:'enemy'})
      const c=await cmd(actor,'K',{mode:'revcombat'},{seed:3861+i*14+trial})
      progress++
      const target=await t.row('SELECT hp FROM '+t.table+' WHERE pid=?',n.pid)
      if(!target||target.hp<=0){
        progress-=15
        hit=true
        checkpoints.push('exec_'+(i+1))
        const msg=t.text(c)
        log('anneal',actor,progress,msg.slice(-238))
        assert.match(msg,/Axiom Annealing.*annealing −15.*winds back/)
        assert.ok(msg.includes(progress+' / 250'))
        break
      }
    }
    assert.ok(hit,'no kill for '+n.pid)
    await all(progress,checkpoints)
    if(i===1)await restart()
  }
  // With the rest of the team already bound to another gear, the late
  // arrival can start an independent route. No existing budget is touched.
  await update(late,{...inventory({1:opener('i00406')}),action:'',bid:0})
  const poem=await cmd(late,'itm1')
  const own=await player(late)
  const single=gear(own)
  log('poem',single?.budget,meta(own).dialogue,t.text(poem).slice(-121))
  assert.equal(own.itm1,'')
  assert.equal(single.route,'dissociation')
  assert.notEqual(single.cog_id,newGear.cog_id)
  assert.deepEqual(single.member_pids,[own.pid])
  assert.equal(single.budget,150)
  assert.equal(meta(own).dialogue,'thiphase')
  const basePages=vals(poem.globals.dialogues.thiphase)
  assert.ok(basePages.length>3)
  await restart()
  const restored=await visit(late,'game')
  assert.deepEqual(vals(restored.globals.dialogues.thiphase),basePages)
  assert.match(clearTags(render(basePages.at(-1))),/150/)
  assert.equal(gear(await player(initiator)).progress,progress)
  return {members:members.length,budget:newGear.budget,lateJoin:late,departed:fifth,thresholds:thresholds.length,
    checkpoints,progress,secondRoute:single.budget,combinedPages:basePages.length,actions:t.actions}
},{users,log})
