// Neither a new request nor a change of weapon can undo a choice. A skill
// that is already learned may still be hidden by level or ammunition.
import assert from 'node:assert/strict'
import {players} from './players.mjs'
import {sparring,strip} from './duel-flow.mjs'
import {token} from './solo.mjs'
const params=p=>JSON.parse(p.clbpara).skillpara
const handgun={wep:token('i00550'),wepk:'WG',wepe:56,weps:'6',wepsk:'',weppara:''}
export const gunnery=(database,log=()=>{})=>players(database,async t=>{
  const {users:[a,b,other],enter,cmd,send,player,restart}=t
  await enter(a,{club:'4'})
  await enter(b,{club:'4'})
  await enter(other)
  await sparring(t.world,a,b)
  const patch=(pid,values)=>t.world.store.turn(({view})=>view.write(
    'UPDATE bra_players SET '+Object.keys(values).map(k=>k+'=?').join(',')+' WHERE pid=?',...Object.values(values),pid))
  const choose=async(name,skill,options)=>{
    const reply=await cmd(name,'actskill_'+skill,{mode:'revskpts'},options)
    const line=strip(reply.innerHTML.log)
    if(!options?.language)assert.doesNotMatch(line,/[⟬⟦⟪\p{Script=Han}]/u)
    log(name,skill,line.slice(0,177))
    return line
  }
  assert.match(await choose(other,'c4_roar'),/don’t have Roar/)
  for(const [name,rival,skill,alt,label,cost] of [[a,b,'c4_roar','c4_sniper','Roar',75],[b,a,'c4_sniper','c4_roar','Bullseye',95]]){
    const p=await player(name),q=await player(rival)
    assert.equal(p.club,4)
    await patch(p.pid,{lvl:9,action:'',bid:0,wep:token('i00588'),wepk:'WK',weps:'14',rage:140})
    await patch(q.pid,{hp:6000,mhp:6000,pls:2,state:0,tactic:4,inf:'',action:'',bid:0})
    const first={nonce:'first_specialization_'+skill}
    const line=await choose(name,skill,first)
    assert.ok(line.endsWith('You unlocked '+label+'!'),line)
    if(name===b)assert.match(line,/Amber uses Roar on you!/)
    const check=async()=>{
      const state=params(await player(name))
      assert.equal(state[skill].active,1)
      assert.equal(state[alt].disable,1)
      assert.ok(!state[skill].disable&&!state[alt].active)
    }
    await check()
    await restart()
    assert.equal(await choose(name,skill,first),line)
    for(const choice of [skill,alt]){
      assert.match(await choose(name,choice),/already chosen/)
      await check()
    }
    const ready=async (lvl,weps,rage,language='en')=>{
      await patch(p.pid,{...handgun,lvl,weps,rage,action:'enemy',bid:q.pid})
      const reply=await send(name,'v1/bot',{mode:'revcombat',command:'chase'},{language})
      const skills=reply.searchState.findEnemy.battleSkills??[]
      assert.ok(!skills.some(v=>v.key==='bskill_'+alt))
      return skills.find(v=>v.key==='bskill_'+skill)
    }
    assert.equal(await ready(14,'6',cost),undefined)
    assert.equal(await ready(15,'∞',cost),undefined)
    const less=await ready(15,'6',cost-1)
    assert.equal(less.unlock,false)
    assert.match(strip(less.desc),new RegExp(''+cost))
    for(const lang of ['zh-Hans','zh-Hant','en']){
      const entry=await ready(15,'6',cost,lang)
      assert.equal(entry.unlock,true)
      if(lang==='en')assert.equal(strip(entry.title),label)
    }
    const shot=await cmd(name,'bskill_'+skill,{mode:'revcombat'})
    const battle=strip(shot.innerHTML.log)
    log(name,'shot',battle.slice(0,242))
    assert.ok(battle.includes(label))
    assert.doesNotMatch(battle,/[⟬⟦⟪\p{Script=Han}]/u)
    const end=await player(name)
    assert.ok(end.rage<cost)
    assert.equal(end.weps,'5')
    await check()
  }
  return {choices:2,attempts:9,menus:12}
})
