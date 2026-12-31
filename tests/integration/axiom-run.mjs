import assert from 'node:assert/strict'
import {campaign,info,plain,bag} from './expedition-run.mjs'
import {token} from './solo.mjs'
const pc=token('i01152'),ultimate=token('i01976')
const seal=token('i01733'),card=token('i00099'),keyItem=token('i00405')
const slotOf=(p,item)=>{
  const slot=bag(p).findIndex(s=>s.startsWith(item+'/'))
  assert.ok(slot>0,'Missing '+item)
  return slot
}
const seeds={i00624:7591,i00625:42338,i00626:13128,i00628:20197,i00629:3546,i00627:2822}

// Start with an unprivileged account. All inventory, proficiency, money,
// damage, drops and rewards come through the routes used by a browser.
// Seeds exercise rare legal rolls, not a representative playthrough.
export function axiomRun(database,log=()=>{}){
  return campaign(database,'LAIKAADVENT',log,async t=>{
    const {player,step,all}=t
    const pcs=await all('mapitem','itm=? AND itmk=? AND pls BETWEEN 1 AND 31',pc,'EE')
    const [target]=await all('players','type=1')
    const [weapon]=await all('shopitem','item=?',ultimate)
    assert.deepEqual([target.name,target.pls,target.mhp,weapon.price],[token('n00032'),0,7500,65500])
    assert.deepEqual(pcs.map(x=>x.pls).sort((a,b)=>a-b),[1,2,22])
    const choose=async()=>{
      for(let i=0;i<6;i++){
        const p=await player(),f=info(p),s=f.laika,q=s.pending
        if(!f.dialogue)return p
        let command
        if(f.dialogue==='laika_tax'){
          const wanted=['itm4','itm6','itm1']
          let id=q.demands.findIndex(d=>d.type==='item'&&wanted.includes(d.slot)&&![pc,ultimate,seal,card,keyItem].includes(p[d.slot]))
          if(id<0)id=q.demands.findIndex(d=>d.type==='stat')
          if(id<0)id=q.demands.findIndex(d=>d.type==='condition')
          assert.ok(id>=0)
          log('tax',q.source,q.demands[id].type,q.demands[id].field,q.demands[id].slot)
          command='dialogue_choice laika_tax '+id
        }else if(f.dialogue==='laika_blessing'){
          const skip=q.offers.length+(s.rerolls_left>0?1:0)
          command='dialogue_choice laika_blessing '+skip
        }else command='end_dialogue'
        const resolved=await step(command)
        if(p.itm0){
          assert.doesNotMatch(resolved.msg,/Both hands are full/)
          assert.equal(resolved.p.itm0,p.itm0)
          assert.ok(resolved.parts.cmd.includes('dropitm0'))
        }
      }
      throw Error('Dialogue could not finish')
    }
    const play=async(where,seed=729)=>{
      const p=await choose()
      t.streams(seed)
      return p.pls===where?step('search'):step('move',{moveto:String(where)})
    }
    // Seed 729 selects the academy payout of 573. Hydrate and answer
    // pending decisions before taking the next step.
    let academy=0
    for(let i=0;i<160;i++){
      const before=await choose()
      if(before.money>=weapon.price+14500)break
      if(before.sp<145)await step('itm'+(before.itm2?2:3))
      const {p}=await play(21)
      assert.equal(p.money-before.money,573)
      academy++
      assert.ok(!p.itm0&&!p.action)
    }
    assert.equal(academy,140)
    assert.equal((await choose()).money,80240)
    await play(14,2213)
    await choose()
    const buy=async(sku,count)=>{
      await step('shop'+sku.kind,{mode:'special'})
      await step(String(sku.sid),{mode:'shop',shoptype:String(sku.kind),buynum:String(count)})
      return choose()
    }
    const [book]=await all('shopitem','item=?',token('i02011'))
    await buy(book,2)
    for(const expected of [300,386]){
      await step('itm'+slotOf(await player(),book.item))
      assert.equal((await choose()).wd,expected)
    }
    const purchased=await buy(weapon,1)
    await step('itm'+slotOf(purchased,ultimate))
    const gear=await choose()
    assert.deepEqual([gear.wep,gear.wepk,gear.wepe,Number(gear.weps),gear.money],[ultimate,'WD',65500,1,2140])

    // First PC fails and warns once. A second looted unit lifts restrictions.
    const hack=async(location,findSeed,hackSeed)=>{
      const {p}=await play(location,findSeed)
      assert.equal(p.itm0,pc)
      await step('itemget',{mode:'itemmain'})
      const slot=slotOf(await choose(),pc)
      t.streams(hackSeed)
      const used=await step('itm'+slot)
      assert.equal(used.p['itme'+slot],0)
      assert.equal(info(used.p).laika.pc_warned,1)
      return {slot,dialogue:info(used.p).dialogue,hack:(await t.room()).hack}
    }
    const warning=await hack(1,17551,3)
    assert.deepEqual([warning.dialogue,warning.hack],['laika_pc_warning',0])
    await choose()
    await step('dropitm'+warning.slot,{mode:'itemmain'})
    const openedZone=await hack(2,57884,5)
    assert.notEqual(openedZone.dialogue,'laika_pc_warning')
    assert.equal(openedZone.hack,1)
    await choose()
    await step('itm3')
    await step('pose1',{mode:'special'})
    await step('tac3',{mode:'special'})
    const first=await play(0,3194)
    assert.deepEqual([first.p.action,first.p.bid,first.p.hp],['enemy',target.pid,400])
    t.streams(628)
    const hit=await step('D',{mode:'revcombat'})
    assert.equal((await all('players','type=1'))[0].hp,0)
    assert.deepEqual([hit.p.action,hit.p.bid,hit.p.hp],['corpse',target.pid,88])
    assert.match(hit.msg,/17993×0.5＝\s*8997/)
    assert.match(hit.msg,/Armor absorbs the elemental attack!.*8998.*320 backlash damage/)
    await step('itm1',{mode:'corpse'})
    const where=slotOf(await choose(),seal)
    for(let i=0;i<5;i++)await step('itm3')
    for(let i of [1,2])await step('dropitm'+i,{mode:'itemmain'})
    // Collect six busts. The second pickup is interrupted by a wish.
    const take=async id=>{
      const {p}=await play(7,seeds[id])
      assert.equal(p.itm0,token(id))
      if(id==='i00625')assert.equal(info(p).dialogue,'laika_blessing')
      await choose()
      await step('itemget',{mode:'itemmain'})
      slotOf(await choose(),token(id))
    }
    const combine=async(items,output)=>{
      const p=await choose()
      const pending=bag(p)
      const slots=items.map(item=>{
        const slot=pending.findIndex((s,i)=>i>0&&s.startsWith(item+'/'))
        assert.ok(slot>0)
        pending[slot]=''
        return slot
      })
      const mixmask=slots.reduce((mask,slot)=>mask|(1<<(slot-1)),0)
      const made=await step('itemmix',{mode:'itemmain',mixmask:String(mixmask)})
      if(made.p.itm0)await step('itemget',{mode:'itemmain'})
      const ready=await choose()
      for(const item of items)assert.ok(!bag(ready).some(s=>s.startsWith(item+'/')))
      return slotOf(ready,output)
    }
    for(const [ids,result] of [
      [['i00624','i00625','i00626'],'i01546'],
      [['i00628','i00629','i00627'],'i01547']
    ]){
      for(const id of ids)await take(id)
      await combine(ids.map(token),token(result))
    }
    const bombs=await combine(['i01546','i01547'].map(token),token('i01551'))
    await step('itm'+bombs)
    const ready=await choose()
    assert.deepEqual([ready.wep,Number(ready.weps),ready.hp,ready['itm'+where]],[token('i01551'),5,408,seal])
    await t.restart()
    const opened=await step('itm'+where)
    assert.equal(info(opened.p).dialogue,'laika_cog_start')
    const entered=await choose()
    const {route,budget}=info(entered).laika.cog
    assert.deepEqual([route,budget],['executor',100])
    const squad=await all('players','type=7')
    assert.deepEqual(squad.map(s=>s.name).sort(),[12,13,14,15,16,17].map(n=>token('n000'+n)))
    for(const [i,seed] of [1534,3334,1534].entries()){
      const enemy=squad.find(n=>n.name===token('n000'+(12+i)))
      const id=enemy.pid
      assert.equal(enemy.itm1,card)
      const {p}=await play(enemy.pls,seed)
      assert.deepEqual([p.bid,p.action],[id,'enemy'])
      if(i===2)assert.equal(info(p).dialogue,'laika_blessing')
      const decision=await choose()
      assert.equal(decision.bid,id)
      assert.equal(decision.action,'enemy')
      t.streams(628)
      const strike=await step('D',{mode:'revcombat'})
      const foe=(await all('players','pid=?',id))[0]
      assert.equal(foe.hp,0)
      assert.equal(strike.p.action,'corpse')
      if(i===1)assert.equal(info(strike.p).dialogue,'laika_tax')
      let visit=await choose()
      if(i===1){
        // A paid kill closes the loot screen. Search for the remains again,
        // under the same visibility, random roll and action costs as anyone.
        assert.deepEqual([visit.action,visit.bid],['',0])
        const found=await play(enemy.pls,317)
        log('search again',found.p.action,found.p.bid,found.msg.slice(-152))
        visit=await choose()
        t.streams(630)
      }
      assert.deepEqual([visit.action,visit.bid],['corpse',id])
      await step('itm1',{mode:'corpse'})
      const after=await choose()
      assert.equal(bag(after).filter(s=>s.startsWith(card+'/')).length,i+1)
      assert.equal((await all('players','pid=?',id))[0].itm1,'')
    }
    const key=await combine([card,card,card],keyItem)
    const keyState=await player()
    const {cog,stats}=info(keyState).laika
    assert.deepEqual(cog.checkpoints,{exec_1:1,exec_2:1,exec_3:1})
    log('settle',cog.progress,stats,keyState.hp,keyState.sp)
    assert.equal(cog.progress,2)
    assert.deepEqual([stats.tax_paid,stats.tax_refused,stats.blessings_taken],[13,0,0])
    const prior=await t.account()
    await t.restart()
    const request={nonce:'axiom_victory_key_once_001'}
    const openedGate=await step('itm'+key,{},request)
    const end=await t.room(),results=await t.account()
    const achievements=JSON.parse(results.achrev)
    assert.deepEqual([openedGate.p.state,openedGate.result.url,end.gamestate,end.winmode,end.winner],[6,'end.php',0,3,t.actor])
    assert.deepEqual([results.validgames,results.wingames],[2,1])
    // First win, solo speedrun, no minions, taxes and early finish.
    for(const id of [18,100,202,207,665,667])assert.equal(achievements[id]?.l,1,id+'')
    assert.deepEqual(achievements[668],{routes:['executor'],v:1})
    assert.equal(achievements[202].v,537)
    assert.equal(results.credits-prior.credits,500+3+16+4+100+200)
    assert.equal(results.credits2-prior.credits2,10+300+450+1024+7777+30+60)
    const languages=['zh-Hans','zh-Hant','en']
    for(const [i,language] of languages.entries()){
      const scene=await t.send(t.actor,'end',undefined,{language})
      assert.ok(plain(scene).includes(['锁定解除 - 超越公理','鎖定解除 - 超越公理','Lock Release - Axiom Outrun'][i]))
      assert.doesNotMatch(plain(scene),/[⟬⟦⟪]/u)
      if(language==='en')t.inspect('end',scene)
    }
    await t.restart()
    const replay=await t.send(t.actor,'command',{mode:'command',command:'itm'+key},request)
    assert.deepEqual(replay,openedGate.result)
    assert.deepEqual(await t.account(),results)
    const stale=await t.send(t.actor,'command',{mode:'command',command:'itm'+key},{nonce:'axiom_victory_key_once_002'})
    assert.equal(stale.url,'end.php')
    assert.deepEqual(await t.account(),results)
    const movies=await t.send(t.actor,'v1/replays')
    const rec=movies.list.find(x=>x.mode==='LAIKAADVENT')
    assert.ok(rec.complete)
    assert.equal(rec.frames,t.commands+2)
    for(const [i,language] of languages.entries()){
      const batch=await t.send(t.actor,'v1/replays/'+rec.id,undefined,{language,get:{start:String(rec.frames-60),limit:'100'}})
      assert.equal(batch.frames.length,60)
      const lines=batch.frames.map(frame=>[...frame.log,...frame.prompt].map(k=>k.t).join(''))
      assert.equal(batch.frames.filter(f=>f.action==='end').length,1)
      assert.equal(batch.frames.at(-1).action,'end')
      assert.equal(batch.frames.at(-2).action,'itm'+key)
      assert.ok(lines.at(-2).includes(['游戏解除钥匙','遊戲解除鑰匙','Lock Release Key'][i]),lines.at(-2))
      assert.ok(lines.at(-1).includes(['超越公理','超越公理','Axiom Outrun'][i]),lines.at(-1))
      assert.ok(lines.at(-1).includes(['代价不会退还','代價不會退還','No refunds'][i]),lines.at(-1))
      assert.doesNotMatch(lines.at(-1),/shooting|上一[页頁]|Previous|Next Page|font|^0\s+1/i)
      assert.ok(lines.some(s=>s.includes('8998')&&s.includes('320')))
      for(const key of [['红暮','紅暮','Crimson'],['游戏解除钥匙','遊戲解除鑰匙','Lock Release Key']]){
        assert.ok(lines.some(s=>s.includes(key[i])),key[i])
      }
      assert.ok(batch.frames.some(f=>f.stats.hp===88))
      if(language==='en')for(const line of lines)t.inspect('record',line)
    }
    return {academy,progress:cog.progress,taxes:stats.tax_paid,frames:rec.frames}
  })
}
