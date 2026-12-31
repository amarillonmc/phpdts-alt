import assert from 'node:assert/strict'
import {campaign,info,plain} from './expedition-run.mjs'

// A normal movement with no encounter, and the 573 Cash academy event.
const transit=2213,academy=729
const finds=[16639,29187,34234,2188,7482,1807,679,13561,17279,16639,1131,2446,13335,1387,24956,25296,
  6635,25137,1131,5037,31488,24956,7119]
export function raidRun(database,log=()=>{}){
  return campaign(database,'RAIDCAGEDBIRD',log,async t=>{
    const {vars,player,step,all}=t
    const state=async()=>(await vars()).raid
    const m=(await state()).material
    const supplies=async()=>(await all('mapitem','itm=? AND itmk=? AND pls<100',m.itm,m.itmk))
      .filter(s=>s.itmpara?.includes('raid_pve_supply_value'))
    const move=async(where,seed=transit)=>{
      t.streams(seed)
      const now=await player()
      const result=await (now.pls===where?step('search'):step('move',{moveto:String(where)}))
      const p=result.p
      assert.equal(p.pls,where,result.msg)
      return result
    }
    const buyBeacon=async()=>{
      assert.equal((await player()).money,20)
      for(let i=1;i<=2;i++){
        await move(21,academy)
        await move(14)
        assert.equal((await player()).money,20+573*i)
      }
      const [beacon]=await all('shopitem','item=?','⟦i02623⟧')
      assert.equal(beacon.itms,'∞')
      const html=(await step('shop12',{mode:'special'})).parts.cmd
      assert.ok(html.includes('data-product="'+beacon.sid+'"'))
      assert.ok(!html.includes('id="buynum'+beacon.sid+'"'))
      const buy=n=>step(String(beacon.sid),{mode:'shop',shoptype:String(beacon.kind),buynum:String(n)})
      const denied=await buy(2)
      assert.match(denied.msg,/one at a time/i)
      assert.equal(denied.p.money,1166)
      assert.equal(denied.p.itm5,'')
      assert.equal((await all('shopitem','sid=?',beacon.sid))[0].num,beacon.num)
      const after=(await buy(1)).p
      assert.equal(after.itm5,beacon.item)
      assert.equal(after.itms5,'∞')
      assert.equal(JSON.parse(after.itmpara5).raid_shop,1)
      assert.equal(after.money,666)
      assert.equal((await all('shopitem','sid=?',beacon.sid))[0].num,beacon.num-1)
      await step('itm5')
      await step('itm5')
      assert.equal((await player()).pls,14)
      assert.equal((await player()).itms5,'∞')
    }
    await buyBeacon()
    await step('dropitm6',{mode:'itemmain'})
    assert.equal((await player()).itm6,'')
    const pickups=[]
    const collect=async item=>{
      const list=await all('mapitem','pls=?',item.pls),i=list.findIndex(x=>x.iid===item.iid)
      assert.ok(i>=0)
      const seed=finds[pickups.length]
      assert.ok(seed)
      log('want',item.pls,item.itm,item.iid,i,list.length,'seed',seed)
      const {p,parts}=await move(item.pls,seed)
      assert.ok(plain(parts.cmd).includes(t.world.catalog.render(item.itm,"en")))
      assert.equal(p.itm0,item.itm)
      assert.equal(p.itmpara0,item.itmpara)
      const after=(await step('itemget',{mode:'itemmain'})).p
      assert.equal(after.itm6,item.itm)
      pickups.push(seed)
      return after
    }
    let count=0
    while(!(await state()).parts_released&&count<25){
      const samples=await supplies()
      const here=(await player()).pls
      const toGet=samples.find(item=>item.pls!==here)
      await collect(toGet)
      const there=await step('itm5')
      assert.equal(there.p.pls,121)
      const before=(await state()).progress
      const {p}=await step('raid_convert_6')
      assert.ok(!p.itm6)
      assert.ok((await state()).progress>before)
      const back=await step('itm5')
      assert.equal(back.p.pls,toGet.pls)
      assert.equal(back.p.itms5,'∞')
      count++
      if([8,16].includes(count))await step('itm2')
      if(count===10)await t.restart()
      const s=await state()
      log('bird',s.progress,s.boss_pls,s.boss_charging,s.boss_actions)
    }
    assert.equal(count,20)
    const parts=Object.values((await state()).parts)
    assert.equal(parts.length,3)
    const drops=()=>all('mapitem',"itmpara LIKE '%raid_part%'")
    assert.equal((await drops()).length,3)
    log('parts',parts.map(p=>[p.id,p.map,p.deploy]))
    for(const [i,part] of parts.entries()){
      const target=(await drops()).find(x=>JSON.parse(x.itmpara).raid_part?.id===part.id)
      assert.ok(target,part.id)
      const held=await collect(target)
      assert.equal((await state()).parts[part.id].status,'held')
      const blocked=await step('itm5')
      assert.equal(blocked.p.pls,held.pls)
      assert.equal(blocked.p.pgroup,0)
      if(!i)await t.restart()
      await move(part.deploy)
      await step(i===1?'itm6':'raid_deploy_'+part.id)
      const done=(await state()).parts[part.id]
      assert.equal(done.status,'deployed')
      assert.equal(done.map,part.deploy)
      assert.equal((await drops()).length,2-i)
    }
    const completed=await state()
    assert.equal(completed.progress,50000)
    assert.deepEqual(completed.winner_names,[t.actor])
    assert.equal(completed.final_deployer,t.actor)
    assert.ok(completed.victory_complete)
    assert.equal((await t.room()).winmode,8)
    const final=info(await player()).raid
    log('victory',final.score,final.final_score,final.pve_contribution,final.parts_deployed,final.pve_winner)
    assert.equal(final.pve_winner,1)
    assert.equal(final.parts_deployed,3)
    assert.equal(final.pve_contribution,52100)
    assert.equal(final.final_score,(final.score+52100+3*10000+50000)*2)
    const paid=await t.account()
    log('payout',paid.validgames,paid.wingames,paid.credits,paid.credits2)
    assert.equal(paid.validgames,t.paid.validgames+1)
    assert.equal(paid.wingames,t.paid.wingames+1)
    assert.equal(paid.credits2,t.paid.credits2-1+300)
    const journal=async()=>{
      for(const language of ['zh-Hans','zh-Hant','en']){
        const end=await t.send(t.actor,'end',undefined,{language})
        const heading={en:'Pacify Caged Bird','zh-Hans':'平息笼中鸟','zh-Hant':'平息籠中鳥'}[language]
        assert.ok(plain(end).includes(heading),language+' '+plain(end).slice(185,348))
        assert.doesNotMatch(plain(end),/[⟬⟦⟪]/u)
        if(language==='en')t.inspect('end',end)
      }
    }
    await journal()
    await t.restart()
    await journal()
    const film=(await t.send(t.actor,'v1/replays')).list.find(x=>x.mode==='RAIDCAGEDBIRD')
    assert.ok(film?.complete)
    for(const language of ['zh-Hans','zh-Hant','en']){
      const {frames}=await t.send(t.actor,'v1/replays/'+film.id,null,{language,get:{start:String(film.frames-6)}})
      assert.equal(frames.filter(f=>f.action==='end').length,1)
      const frame=frames.at(-1)
      const text=[...frame.prompt,...frame.log].map(r=>r.t).join('')
      assert.ok(text.includes({en:'Pacify Caged Bird','zh-Hans':'平息笼中鸟','zh-Hant':'平息籠中鳥'}[language]),text.slice(0,195))
      if(language==='en')t.inspect('end replay',text)
    }
    assert.equal(info(await player()).raid.final_score,final.final_score)
    assert.deepEqual(await t.account(),paid)
    return {count,progress:completed.progress,score:final.final_score}
  })
}
