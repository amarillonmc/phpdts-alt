// Separate a character's Poison from poisoned supplies. A real hit can
// change both, then the defender's passive cures only the character.
import assert from 'node:assert/strict'
import {players} from './players.mjs'
import {battleClock,sparring,strip} from './duel-flow.mjs'
import {token,inventory,contents} from './solo.mjs'
const skills=(p,keys,params={})=>JSON.stringify({...JSON.parse(p.clbpara),skill:keys,skillpara:params})
const bread=[token('i00947'),'HH',65,'2','',JSON.stringify({number:55})]
const water=[token('i01930'),'HS',80,'1','']
const weapon=[token('i00588'),'WK',38,'18','c',JSON.stringify({serial:21})]
const defense={wep:token('i02037'),wepk:'WF',wepe:25,weps:'25',wepsk:'cZ',wf:130}
const pack=inventory({1:bread,2:water,3:weapon,4:[token('i00689'),'HB',20,'2','']})
export const impactFlow=(database,log=()=>{})=>players(database,async t=>{
  const {users:[a,b],player,cmd,send,enter,restart,row}=t
  const clock=battleClock()
  clock.attach(t.world)
  await enter(a,{club:'8'})
  await enter(b,{club:'9'})
  const start=await sparring(t.world,a,b)
  const update=(p,patch)=>t.world.store.turn(({view})=>view.write(
    'UPDATE bra_players SET '+Object.keys(patch).map(k=>k+'=?').join(',')+' WHERE pid=?',...Object.values(patch),p.pid))
  let attempts=0
  const attack=async(active,protect)=>{
    for(let i=0;i<20;i++){
      await update(start.a,{hp:5000,sp:5000,att:65,inf:active?'p':'',action:'enemy',bid:start.b.pid,
        wep:weapon[0],wepk:'WK',wepe:95,weps:'36',wepsk:'',rage:90,lvl:20,
        clbpara:skills(start.a,['c8_infilt'],{c8_infilt:{lvl:6}})})
      await update(start.b,{hp:2200,mhp:2200,sp:2200,msp:2200,inf:'',action:'',bid:0,lvl:15,rage:0,
        ...pack,...defense,clbpara:skills(start.b,protect?['c9_iceheart']:[])})
      clock.set(821+i*37)
      const reply=await cmd(a,'K',{mode:'revcombat'})
      attempts++
      const v=await player(b)
      const line=strip(reply.innerHTML.log)
      log('strike',active,protect,i,v.hp,v.rage,v.inf,v.itmk1,line.slice(-233))
      if(v.hp===2200)continue
      if(!active){
        assert.doesNotMatch(line,/Infiltration/)
        assert.equal(v.itmk1,'HH')
        assert.equal(v.itmk2,'HS')
        assert.equal(v.itmk4,'HB')
        return v
      }
      if(v.itmk1==='HH')continue
      // Venom hits earlier in this same strike can have already applied
      // Poison. That suppresses the second injury, not the item effect.
      assert.match(line,/Infiltration inflicts Poison on Birch|Birch seems unaffected by Infiltration… probably\?/)
      if(line.includes('probably?'))assert.match(line,/Poison takes effect on Birch/)
      assert.doesNotMatch(line,/\p{Script=Han}/u)
      assert.equal(v.inf.includes('p'),!protect)
      if(protect){
        assert.match(line,/Birch steadies their breathing and clears Poison/)
        assert.ok(v.rage>=40)
      }
      assert.equal(v.itmk1,'PP')
      assert.equal(v.itmk2,'PS')
      assert.equal(v.itmk4,'PB')
      for(const k of [1,2,4])assert.equal(Number(v['itmsk'+k]),start.a.pid)
      assert.deepEqual(contents(v)[3],weapon)
      assert.equal(JSON.parse(v.itmpara1).number,55)
      return v
    }
    assert.fail('No landed strike for '+[active,protect])
  }
  await attack(false,true)
  await attack(true,false)
  const hit=await attack(true,true)
  await restart()
  clock.attach(t.world)
  const kept=await player(b)
  assert.deepEqual(contents(kept),contents(hit))
  assert.ok(!kept.inf.includes('p'))
  for(const language of ['zh-Hans','zh-Hant','en']){
    const client=await send(b,'game',null,{get:{is_new:'1'},language})
    assert.equal(client.playerState.bag.item1.itemId,'i00947')
    if(language==='en')assert.doesNotMatch(JSON.stringify(client),/\p{Script=Han}/u)
  }
  // Recording a poisoner on the item does not assign ownership of an
  // unrelated injury. Consumption creates the new Poison with its owner.
  const bite=()=>cmd(b,'itm1',{},{nonce:'poison_meal_after_cure_01'})
  const eaten=await bite()
  const after=await player(b)
  log('food',strip(eaten.innerHTML.log).slice(-219),after.inf,kept.hp,after.hp)
  assert.equal(kept.hp-after.hp,65)
  assert.equal(after.itms1,'1')
  assert.ok(after.inf.includes('p'))
  assert.equal(JSON.parse(after.clbpara).c25_poison_owner,start.a.pid)
  assert.equal(after.itmk1,'PP')
  assert.equal(after.itmk2,'PS')
  assert.deepEqual(contents(after)[3],weapon)
  const report=await row("SELECT * FROM bra_newsinfo WHERE news='poison' ORDER BY nid DESC LIMIT 1")
  assert.deepEqual([report.a,report.b,report.c],[b,a,bread[0]])
  await restart()
  clock.attach(t.world)
  assert.deepEqual(await bite(),eaten)
  assert.deepEqual(await player(b),after)
  return {attempts,tainted:3,cured:1,damage:kept.hp-after.hp}
},{users:['Amber','Birch']})
