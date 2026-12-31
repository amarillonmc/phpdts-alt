// An actual player corpse is converted in front of two other accounts.
// Attack the creator to test interposition, then let them call for support.
import assert from 'node:assert/strict'
import {players} from './players.mjs'
import {inventory,token} from './solo.mjs'
import {strip,sparring} from './duel-flow.mjs'
const meta=p=>JSON.parse(p.clbpara)
const stock=n=>Object.fromEntries(Array.from({length:6},(_,i)=>['element'+i,n]))
export const golems=(database,log=()=>{})=>players(database,async t=>{
  const {users:[creator,source,opponent],cmd,enter,player,row,restart}=t
  let now=Date.now(),roll=0,commands=0
  const attach=()=>{
    const start=t.world.arena.request.bind(t.world.arena)
    t.world.arena.request=(view,input)=>{
      if(input.page==='command')now+=5100
      return start(view,{...input,seed:253,now,overrides:{...input.overrides,
        random_int:(lo,hi)=>lo===0&&hi===99?roll:lo}})
    }
  }
  attach()
  const patch=(pid,data)=>t.world.store.turn(({view})=>view.write(
    'UPDATE bra_players SET '+Object.keys(data).map(k=>k+'=?').join(',')+' WHERE pid=?',...Object.values(data),pid))
  for(const name of t.users)await enter(name)
  const card=await row('SELECT * FROM bra_shopitem WHERE item=?',token('i02060'))
  await patch((await player(creator)).pid,{...inventory({1:[card.item,card.itmk,card.itme,card.itms,card.itmsk]})})
  const act=async(who,command,mode='command',language='en')=>{
    const packet=await cmd(who,command,{mode},{language})
    const line=strip(packet.innerHTML?.log??packet.actionLog)
    assert.doesNotMatch(line,/[⟦⟪⟬]/u)
    if(language==='en')assert.doesNotMatch(line,/\p{Script=Han}/u)
    log(who,command,roll,line.slice(0,231),line.length>231?line.slice(-94):'')
    commands++
    return line
  }
  await act(creator,'itm1')
  const {a:me,b:enemy}=await sparring(t.world,creator,opponent)
  assert.ok(meta(me).skill.includes('c20_zombie'))
  const from=await player(source)
  const blade={wep:token('i00588'),wepk:'WK',wepe:120,weps:'150',wepsk:'',weppara:'',wk:400}
  await patch(from.pid,{...inventory(),...blade,pls:2,pgroup:0,state:22,action:'',bid:me.pid,hp:0,mhp:750,
    inf:'',att:320,def:90,lvl:15,exp:0,nick:0})
  await patch(me.pid,{...stock(10000),lvl:15,rage:100,club:20,action:'corpse',bid:from.pid})
  await act(creator,'c20_zombie','corpse')
  const owner=await player(creator)
  const [id]=meta(owner).zombieid
  assert.ok(id&&meta(owner).mate.includes(id))
  const ally=()=>row('SELECT * FROM bra_players WHERE pid=?',Number(id))
  const statue=await ally()
  assert.equal(Number(meta(statue).zombieoid),me.pid)
  assert.deepEqual([statue.type,statue.pls,statue.hp],[19,2,750])
  assert.equal((await player(source)).hp,0)
  const body={...blade,hp:30000,mhp:30000,sp:5000,msp:5000,att:310,def:80,rage:0,inf:'',state:0,
    nikstatusa:0,nikstatuse:0,pose:0,tactic:2,pls:2,pgroup:0,lvl:15,exp:0,action:'',bid:0}
  const ambush=async (hp,place,expected,language='en')=>{
    await patch(id,{hp,pls:place})
    await patch(me.pid,{...body,clbpara:owner.clbpara})
    await patch(enemy.pid,{...body,bid:me.pid,action:'enemy',clbpara:enemy.clbpara})
    const line=await act(opponent,'K','revcombat',language)
    const guard=await ally(),after=await player(creator)
    log('guard',hp,place,'loss',hp-guard.hp,after.mhp-after.hp)
    assert.equal(hp-guard.hp,expected)
    assert.ok(after.hp<after.mhp)
    if(expected){
      if(language==='en')assert.match(line,/Birch’s Spirit Golem blocks \d+ damage for Amber/)
      else assert.ok(line.includes('的靈俑')&&line.includes('抵擋'))
    }else assert.doesNotMatch(line,/Spirit Golem blocks/)
  }
  await ambush(11,2,6)
  await ambush(9,2,0)
  await ambush(10,3,0)
  await ambush(10,2,5,'zh-Hant')
  await patch(id,{pgroup:1})
  await ambush(10,2,0)
  await patch(id,{pgroup:0})
  const ask=async (chance,hp,place,granted)=>{
    roll=chance
    await patch(id,{hp,pls:place})
    await patch(me.pid,{...body,bid:enemy.pid,action:'enemy',clbpara:owner.clbpara})
    await patch(enemy.pid,{...body,clbpara:enemy.clbpara})
    await act(creator,'K','revcombat')
    const after=await player(creator)
    assert.equal(Number(meta(after).coveratk||0),granted?Number(id):0)
    assert.equal(after.action==='cover',granted)
  }
  await ask(50,9,2,false)
  await ask(49,50,3,false)
  await ask(0,0,2,false)
  await patch(id,{pgroup:1})
  await ask(0,10,2,false)
  await patch(id,{pgroup:0})
  await ask(49,9,2,true)
  const before=await player(opponent)
  await restart()
  attach()
  roll=0
  const ambushed=await act(creator,'menu')
  assert.match(ambushed,/Birch’s Spirit Golem spots an opening and ambushes Coral/)
  assert.match(ambushed,/outnumbered/)
  assert.ok(!meta(await player(creator)).coveratk)
  assert.ok((await player(opponent)).hp<before.hp)
  return {commands,id,guard:5,assistance:5}
})
