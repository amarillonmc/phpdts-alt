// Real commands, equipped bow, swap, restart, encounter and a complete shot.
import assert from 'node:assert/strict'
import {players} from './players.mjs'
import {battleClock,sparring,strip} from './duel-flow.mjs'
import {token,inventory,contents} from './solo.mjs'
const bow=token('i01960')
const arrow=(number,count,suffix='')=>[token('i0201'+number),'GA',1,String(count),({2:'c',3:'u',4:'p',5:'d'})[number]+suffix]
const equipped={wep:bow,wepk:'WB',wepe:360,weps:'∞',wepsk:'Nc',weppara:'',wc:810}
const round=p=>[p.wepk,p.weps,p.wepsk]
const check=(p,i,n,count,flags)=>assert.deepEqual(contents(p)[i].slice(0,5),arrow(n,count,flags))
export const archery=(database,log=()=>{})=>players(database,async t=>{
  const {cmd,enter,player,restart,users:[a,b]}=t
  const clock=battleClock()
  clock.attach(t.world)
  await enter(a,{club:'2'})
  await enter(b)
  const {a:me}=await sparring(t.world,a,b)
  assert.ok(JSON.parse(me.clbpara).skill.length)
  const update=(data,pid=me.pid)=>t.world.store.turn(({view})=>view.write('UPDATE bra_players SET '+
    Object.keys(data).map(k=>k+'=?').join(',')+' WHERE pid=?',...Object.values(data),pid))
  let commands=0
  const act=async(command,post={},options={})=>{
    const packet=await cmd(a,command,post,options)
    const p=await player(a)
    const line=strip(packet.innerHTML?.log)
    commands++
    if(command!=='search'||p.action)log(command,...round(p),p.action,line.slice(0,174))
    assert.doesNotMatch(line,/[⟬⟦⟪]/u)
    if(!options.language)assert.doesNotMatch(line,/\p{Script=Han}/u)
    return {p,line,packet}
  }
  await update(inventory({2:arrow(3,3),4:arrow(4,4),6:arrow(5,1)}))
  const denied=await act('itm2')
  assert.match(denied.line,/Equip a bow/)
  check(denied.p,2,3,3)
  await update(equipped)
  const first=await act('itm2',{},{nonce:'manual_arrow_001'})
  assert.deepEqual(round(first.p),['WB|'+arrow(3)[0],'1','Nc|u|'])
  check(first.p,2,3,2)
  await restart()
  clock.attach(t.world)
  const retry=await act('itm2',{},{nonce:'manual_arrow_001'})
  assert.deepEqual(round(retry.p),round(first.p))
  assert.deepEqual(contents(retry.p),contents(first.p))
  const swap=await act('itm4',{},{language:'zh-Hant'})
  assert.deepEqual(round(swap.p),['WB|'+arrow(4)[0],'1','Nc|p|'])
  check(swap.p,4,4,3)
  const total=(p,q)=>contents(p).reduce((sum,x)=>sum+(x[0]===arrow(q)[0]?+x[3]:0),0)
  assert.equal(total(swap.p,3),3)
  const last=await act('itm6',{},{language:'zh-Hans'})
  assert.deepEqual(round(last.p),['WB|'+arrow(5)[0],'1','Nc|d|'])
  assert.equal(total(last.p,4),4)
  assert.equal(total(last.p,5),0)
  // itm0 is a pending pickup. Never let a swap overwrite it.
  await update(inventory({0:arrow(4,2)}))
  const fresh=await act('itm0')
  assert.deepEqual(round(fresh.p),round(last.p))
  check(fresh.p,0,4,2)
  assert.match(fresh.line,/inventory first/)
  await update({...equipped,...inventory({6:arrow(4,3,'r')})})
  const rapid=await act('itm6')
  assert.deepEqual(round(rapid.p),['WB|'+arrow(4)[0],'2','Nc|pr|'])
  check(rapid.p,6,4,1,'r')

  // Automatic nocking should take the first eligible slot before the
  // encounter UI opens. A spent arrow must leave no extra ability behind.
  await update({...equipped,...inventory({3:arrow(3,1),5:arrow(4,2)})})
  clock.set(517)
  let encounter
  for(let i=0;i<60;i++){
    const result=await act('search')
    if(result.p.action){encounter=result;break}
  }
  assert.equal(encounter?.p.action,'enemy')
  assert.deepEqual(round(encounter.p),['WB|'+arrow(3)[0],'1','Nc|u|'])
  check(encounter.p,5,4,2)
  assert.equal(total(encounter.p,3),0)
  assert.match(encounter.packet.innerHTML.cmd,/\.value='B'/)
  for(const [language,skin] of [['zh-Hant','mobile'],['en','universal'],['zh-Hans','classic']]){
    const html=await t.send(a,'game',undefined,{language,skin})
    assert.match(html,/\.value='B'/)
    assert.deepEqual(round(await player(a)),round(encounter.p))
    assert.deepEqual(contents(await player(a)),contents(encounter.p))
  }
  const shot=await act('B',{mode:'revcombat'})
  assert.deepEqual(round(shot.p),['WB','∞','Nc'])
  assert.equal(shot.p.wep,bow)
  check(shot.p,5,4,2)
  await restart()
  assert.deepEqual(round(await player(a)),round(shot.p))
  // In the pinned rules automatic nocking occurs inside the skill loop.
  // Birch has no starting class. Leave this tactical distinction observable.
  clock.attach(t.world)
  for(const name of [a,b])await update({action:'',bid:0},(await player(name)).pid)
  const {b:untrained}=await sparring(t.world,a,b)
  assert.ok(!JSON.parse(untrained.clbpara).skill?.length)
  await update({...equipped,...inventory({3:arrow(3,1),5:arrow(4,2)})},untrained.pid)
  clock.set(517)
  let other
  for(let i=0;i<60;i++){
    await cmd(b,'search')
    commands++
    other=await player(b)
    if(other.action)break
  }
  assert.equal(other.action,'enemy')
  assert.deepEqual(round(other),['WB','∞','Nc'])
  check(other,3,3,1)
  check(other,5,4,2)
  // A read with a newly learned passive must not re-enter the automatic
  // nocking step, even if the player now has a compatible arrow stack.
  const trained={...JSON.parse(other.clbpara),skill:['s_hp']}
  await update({clbpara:JSON.stringify(trained)},other.pid)
  const peek=await t.send(b,'game',undefined,{get:{is_new:'1'}})
  assert.equal(peek.searchState.findEnemy.name,a)
  assert.doesNotMatch(strip(peek.actionLog),/nock/i)
  assert.deepEqual(round(await player(b)),round(other))
  assert.deepEqual(contents(await player(b)),contents(other))
  return {commands,restored:true,untrained:other.weps}
})
