// From a fresh account and a playlist through two standard BUFFALO rounds.
// Fixed seeds exercise rare rolls. No gear, targets or permissions are injected.
import assert from 'node:assert/strict'
import {regular,slotOf,combine,finishKey} from './regular-run.mjs'
import {info} from './expedition-run.mjs'
import {token} from './solo.mjs'

async function qualify(t){
  const {step,me,start,room,tick,send,visit,account,actor,time}=t
  assert.equal((await me()).itm4,token('i02120'))
  const gift=await step('itm4',{},{stream:5})
  assert.equal(gift.p.itm4,token('i02690'))
  const rebel=await step('itm4')
  assert.equal(info(rebel.p).BGMBrand,'rixolamal')
  for(let i=0;i<18;i++){
    const g=await room()
    if(g.gamenum!==start.gamenum&&g.gamestate===20)break
    const to=g.gamestate>=20?g.areatime:g.starttime
    await tick(1000*Math.max(3,to-time()+1))
  }
  const paid=await account()
  assert.deepEqual([paid.validgames,paid.credits,paid.credits2],[1,243,110])
  assert.deepEqual(JSON.parse(paid.achrev)[209],{v:1,l:1})
  assert.deepEqual(JSON.parse(paid.nicksrev).nicks,[0,123])
  const second=await room()
  assert.equal(second.gamenum,start.gamenum+1)
  await t.restart()
  assert.deepEqual(await account(),paid)
  t.inspect('second-entry',await visit('valid'))
  await send(actor,'valid',{mode:'enter',race:'0',club:'0',gender:'m',icon:'1',nick:'123',motto:'',killmsg:'',lastword:''})
  t.inspect('second-game',await visit('game'))
  const next=await step('end_dialogue')
  assert.equal(Number(next.p.nick),123)
  assert.equal(next.p.itm6,token('i02204'))
  return second
}

export async function rebel(t){
  const {step,me,play,all}=t
  const second=await qualify(t)
  const npc=async pid=>(await all('players','pid=?',pid))[0]
  const drop=i=>step('dropitm'+i,{mode:'itemmain'})
  const take=i=>step(i?'itm'+i:'money',{mode:'corpse'})
  const skill=id=>step('upgskill_c24_'+id,{mode:'revskpts'})
  const strike=(opposition=214)=>step('bskill_c24_gamble',{mode:'revcombat'},{stream:590,opposition})
  const discover=async(target,stream,opposition=112)=>{
    const {p}=await play(14,stream,{opposition})
    assert.deepEqual([p.action,p.bid,p.pls],['enemy',target.pid,14])
  }
  const shop=await all('shopitem','1=1')
  const buy=async(id,count=1,stream=7)=>{
    const sku=shop.find(x=>x.item===token(id))
    const page=await step('shop'+sku.kind,{mode:'special'},{stream:51})
    assert.equal(info(page.p).c24_shopmult,0.01)
    const {p}=await step(String(sku.sid),{mode:'shop',shoptype:String(sku.kind),buynum:String(count)},{stream})
    return slotOf(p,id)
  }
  const forge=async(slot,sequence)=>{
    const durability=(await me())['itms'+slot]
    for(const [stream,effect] of sequence){
      if((await me()).rage<15)await step('itm5')
      const {p}=await step('actskill_c24_reforge',{mode:'revskpts',c24_reforge_target:slot+'D'},{stream})
      assert.equal(p['itme'+slot],effect)
      assert.equal(p['itms'+slot],durability)
    }
  }
  const restore=async()=>{
    if((await me()).rage<20)await step('itm5')
    if((await me()).hp<145)await step('itm3')
  }

  for(let i=0;i<4;i++)await play(21,11)
  const arrived=await play(14,16038)
  if(arrived.p.itm0)await drop(0)
  await step('pose1',{mode:'special'})
  await step('tac3',{mode:'special'})
  await drop(4)
  assert.equal((await step('itm6')).p.club,0)
  const pledged=await step('itm6',{c24_confirm:'1'})
  assert.equal(pledged.p.club,24)
  const book=await buy('i02009',2)
  for(let i=0;i<2;i++)await step('itm'+book)
  const blade=await buy('i01948',1,26)
  assert.equal(await buy('i01929',10,319),5)
  const armed=(await step('itm'+blade)).p
  assert.deepEqual([armed.wepe,Number(armed.weps),armed.wk,armed.itme5,Number(armed.itms5)],[310,79,386,98,20])
  // One normal kill, then four separate Fireseed targets with a damage cap.
  for(let i=0;i<5;i++){
    const event=await play(14,i?10511:63)
    const opp=await npc(event.p.bid)
    assert.equal(opp.hp,i?11:550)
    const hit=await step('K',{mode:'revcombat'},{stream:590})
    assert.equal((await npc(opp.pid)).hp,i?10:0)
    if(i===0)await take()
    else assert.match(hit.msg,/incoming damage to 1/)
  }
  assert.equal((await me()).skillpoint,2)
  assert.equal(info((await skill('gamble')).p).skillpara.c24_gamble.lvl,1)
  await drop(4)
  await step('itm5')
  await step('itm3')
  return {second,npc,drop,take,skill,strike,discover,buy,forge,restore}
}

export const unionRun=(database,log=()=>{})=>regular(database,log,async t=>{
  const {step,me,play,all,time}=t
  const {second,npc,drop,take,skill,strike,discover,buy,forge,restore}=await rebel(t)
  const [crimson]=await all('players','type=1')
  await discover(crimson,555751,556751)
  assert.equal((await strike(1590)).p.action,'corpse')
  const claim=await take(3)
  const seal=slotOf(claim.p,'i01893')
  const call=await step('itm'+seal)
  assert.match(call.msg,/Eight Instructors/)
  const group=await all('players','type=34')
  assert.equal(group.length,8)
  const foe=i=>group.find(g=>info(g).er_sub===i)
  const sheep=await all('players','type=42')
  assert.equal(sheep.length,2)
  assert.ok(sheep.every(n=>n.pls===foe(4).pls))

  // Four shields last across fights. Reload with two still active.
  const pao=foe(6)
  for(let i=0;i<5;i++){
    await discover(pao,26632)
    const attack=await strike()
    const after=await npc(pao.pid)
    assert.equal(after.hp,i<4?22000:0)
    assert.equal(info(after).talisman_layers,Math.max(3-i,0))
    if(i===1)await t.restart()
    if(i<4&&attack.p.rage<30)await step('itm5')
  }
  await take()
  for(let i=0;i<2;i++)await skill('gamble')
  assert.deepEqual(info(await me()).skillpara.c24_gamble,{lvl:3,rerolls:1,ragecut:10})
  for(const [sub,stream] of [[2,7856],[1,8081],[5,61227],[0,53388],[4,20419],[7,20655],[3,17669]]){
    const opponent=foe(sub)
    if(sub===7){
      for(let i=0;i<3;i++)await skill('reforge')
      const suit=await buy('i01985',1,17)
      await forge(suit,[[191,14626],[26,29126],[31,57147],[149,112724]])
      const armor=(await step('itm'+suit)).p
      assert.deepEqual([armor.arb,armor.arbe,armor.arbsk],[token('i01985'),112724,'K'])
      for(let i=0;i<5;i++)await step('itm1')
      const miss=await play(14,1)
      const waiting=await npc(opponent.pid)
      assert.match(miss.msg,/But the attack misses!/)
      assert.equal(info(waiting).ambush_next-time(),45)
      assert.ok(!info(waiting).stealth_reveal)
      const ambush=await play(14,1,{opposition:4787,ms:47100})
      const shi=await npc(opponent.pid)
      assert.equal(shi.pls,14)
      assert.equal(info(shi).stealth_reveal-time(),120)
      assert.match(ambush.msg,/158.*SHI.*in the next two minutes/)
      assert.match(ambush.p.inf,/p/)
      assert.ok(!info(ambush.p).severe_inf?.bleeding)
      const drink=await step('itm'+await buy('i00793'))
      assert.doesNotMatch(drink.p.inf,/p/)
    }
    await restore()
    await discover(opponent,stream)
    const attack=await strike()
    assert.equal(attack.p.action,'corpse')
    assert.equal((await npc(opponent.pid)).hp,0)
    await take()
    assert.equal(Boolean((await t.vars()).jiaotou_final),sub===3)
  }

  // The sheep aren't instructors. The last real instructor summons the pair.
  const lives=await all('players','type=19')
  assert.equal(lives.length,2)
  const fire=lives.find(n=>n.itm6===token('i00200')),ice=lives.find(n=>n.itm6===token('i00205'))
  assert.deepEqual([fire.hp,ice.hp],[100000,9999998])
  await drop(4)
  const spare=await buy('i01948',1,26)
  await step('itm'+spare)
  await forge(4,[[57,616],[5,1220],[63,2413],[5,4722],[9,9323],[66,18569]])
  await step('itm4')
  await drop(4)
  await drop(2)
  await t.restart()
  const streams=[9331,3299,9331,7959,9673,7959,9331,9673,7959,9673]
  for(const target of [ice,fire]){
    const cap=target===ice?4999999:10000
    let pos=target.pls
    for(const [i,stream] of (target===ice?[37605,37605]:streams).entries()){
      await restore()
      await discover(target,stream)
      const hit=await strike(6723)
      const opp=await npc(target.pid)
      log('damage',target.name,cap,opp.hp,pos,opp.pls)
      assert.equal(opp.hp,target.hp-(i+1)*cap)
      assert.ok(hit.msg.includes('final direct damage from this hit is '+cap))
      if(opp.hp>0){
        if(target===fire)assert.notEqual(opp.pls,pos)
        pos=opp.pls
        continue
      }
      assert.equal(hit.p.action,'corpse')
      const acquired=await take(6)
      assert.ok(slotOf(acquired.p,target.itm6.slice(1,-1))>0)
    }
  }
  const key=await combine(t,['i00200','i00205'],'i00405')
  // Only the second round's actions belong to this film.
  const victory=await finishKey({...t,start:second,get commands(){return t.commands-3}},key,'jiejin_Zv')
  assert.equal(t.commands,162)
  return victory
},{joinSeed:21})
