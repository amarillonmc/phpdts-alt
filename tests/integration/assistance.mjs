// Real recruits have persistent contract keys. Test both a roster with
// members in different places and a hole left by a terminated contract.
import assert from 'node:assert/strict'
import {playSolo,inventory,token} from './solo.mjs'
const meta=p=>JSON.parse(p.clbpara)
const group=p=>meta(p).skillpara.c11_merc
export const assistance=(database,log=()=>{})=>playSolo(database,async t=>{
  const {initial,cmd,text,arrange,player,row,advance,restart,render}=t
  const settle=(sql,...args)=>t.world.store.turn(({view})=>view.write(sql,...args))
  const fetch=pid=>row('SELECT * FROM bra_players WHERE pid=?',Number(pid))
  const encounter={action:'',bid:0,hp:50000,mhp:50000,att:300,def:120,sp:4000,msp:4000,
    wep:token('i00588'),wepk:'WK',wepe:95,weps:'200',wepsk:'',weppara:'',wk:400,
    pls:2,pgroup:0,lvl:35,club:11,state:0,inf:'',rage:0,nikstatusa:0,nikstatuse:0,pose:0,tactic:2}
  const info={...meta(initial),skill:['c11_merc'],skillpara:{c11_merc:{active_t:0}}}
  await arrange({...encounter,...inventory(),money:30000,skillpoint:45,clbpara:JSON.stringify(info)})
  await settle('UPDATE bra_game SET weather=0 WHERE groomid=0')
  let commands=0
  const run=async(post,seed=360,roll=0)=>{
    advance(5000)
    const language=['en','zh-Hans','zh-Hant'][commands++%3]
    const ctx=await cmd(post,{language,seed,overrides:{random_int:(lo,hi)=>lo===0&&hi===99?roll:lo}})
    for(const l of ['en','zh-Hans','zh-Hant'])assert.doesNotMatch(text(ctx,l),/[⟪⟦⟬]/)
    const line=text(ctx)
    assert.doesNotMatch(line,/\p{Script=Han}/u)
    log(post.command,seed,line.slice(0,141),line.length>141?line.slice(-124):'')
    return {p:await player(),line,ctx}
  }
  const action='actskill_c11_merc'
  const hire=seed=>run({mode:'revskpts',command:'upgskill_c11_merc'},seed)
  const order=(key,extra)=>run({mode:'revskpts',command:action,c11_mercmkey:key,...extra})
  const move=(key,to)=>order(key,{['c11_merc'+key+'moveto']:String(to)})
  await hire(72)
  const {p:employer}=await hire(189)
  const roster=group(employer)
  const keys=Object.keys(roster.id)
  assert.equal(keys.length,2)
  const [a,b]=keys
  log('contracts',roster)
  const merc=k=>fetch(roster.id[k])
  const pid=Number(roster.id[b])
  const fee=Number(roster.paid[b])
  const foe=(await row('SELECT pid FROM bra_players WHERE type=1 AND hp>0 ORDER BY pid LIMIT 1')).pid
  const ready=async()=>{
    await settle("UPDATE bra_players SET pls=2,pgroup=0,hp=500000,mhp=500000,att=1,wepe=1,wepsk='',pose=0,tactic=2,inf='',bid=0,action='' WHERE pid=?",foe)
    await arrange({...encounter,bid:foe,action:'enemy'})
  }
  const fight=async(seed,roll=0)=>{
    await ready()
    const {p,line}=await run({mode:'revcombat',command:'K'},seed,roll)
    const id=Number(meta(p).coveratk||0)
    log('offer',p.action,p.bid,id,foe,p.money,group(p).mms)
    return {p,id,line}
  }
  const offer=async(seed,roll=0)=>{
    const {p,id}=await fight(seed,roll)
    assert.deepEqual([p.action,p.bid,id],['cover',foe,pid])
    return p
  }
  const assist=async money=>{
    const helper=await merc(b),target=await fetch(foe)
    const {p,line,ctx}=await run({mode:'command',command:'menu'})
    assert.match(line,/ambushes/)
    assert.ok(line.includes(render(helper.name)))
    assert.match(line,/outnumbered/)
    assert.match(text(ctx,'zh-Hans'),/发起突袭/)
    assert.match(text(ctx,'zh-Hant'),/發起突襲/)
    assert.ok(!meta(p).coveratk)
    assert.equal(p.money,money)
    const after=await merc(b)
    log('support',helper.lvl,helper.hp,helper.mhp,after.lvl,after.hp,after.mhp)
    // An assisting mercenary still gains experience and may level up.
    assert.equal(after.mhp-after.hp,helper.mhp-helper.hp)
    assert.ok(after.hp>=helper.hp)
    assert.ok((await fetch(foe)).hp<target.hp)
    return p
  }
  await move(a,5)
  assert.equal((await merc(a)).pls,5)
  assert.equal((await merc(b)).pls,2)
  const start=(await player()).money
  await offer(73)
  await restart()
  assert.equal(Number(meta(await player()).coveratk),pid)
  await assist(start)
  const {p:released}=await order(a,{c11_mercfire:a})
  assert.deepEqual(Object.keys(group(released).id),[b])
  await restart()
  await offer(212)
  await assist(start)
  // Focus is a normal way to let the other combatant attack first.
  // A successful counter can offer assistance on the player's next turn.
  await ready()
  await settle("UPDATE bra_players SET wep=?,wepk='WK',weps='200',wep2='',wep2k='WN',wep2s='0' WHERE pid=?",encounter.wep,foe)
  await arrange({action:'focus'})
  const result=await run({mode:'revcombat',command:'focus'},212,5)
  log('counter',result.p.action,result.p.bid,meta(result.p).coveratk,result.line.slice(0,464))
  assert.match(text(result.ctx,'zh-Hans'),/你的反击/)
  assert.deepEqual([result.p.action,result.p.bid,Number(meta(result.p).coveratk)],['cover',foe,pid])
  await assist(start)

  // Salary is due on the next assist, without the fee for a forced attack.
  const data=meta(await player())
  const contract=data.skillpara.c11_merc
  contract.mms[b]=24
  await arrange({clbpara:JSON.stringify(data)})
  const cash=(await merc(b)).money
  await offer(212,Number(contract.coverp[b])-1)
  const payday=await assist(start-fee)
  assert.equal((await merc(b)).money,cash+fee)
  assert.equal(group(payday).mms[b],0)
  assert.equal(group(payday).coverp[b],contract.coverp[b]+3)
  const miss=await fight(212,group(payday).coverp[b])
  assert.equal(miss.id,0)
  assert.notEqual(miss.p.action,'cover')

  // A pending assist cannot hit a target if the helper has moved away.
  await offer(212)
  await settle('UPDATE bra_players SET pls=6 WHERE pid=?',pid)
  const target=await fetch(foe)
  const stale=await run({mode:'command',command:'menu'})
  assert.deepEqual([stale.p.action,stale.p.bid,meta(stale.p).coveratk],['',0,undefined])
  assert.equal((await fetch(foe)).hp,target.hp)
  assert.match(stale.line,/available to assist/)
  assert.equal(stale.p.money,start-fee)
  await settle('UPDATE bra_players SET pls=2 WHERE pid=?',pid)

  await ready()
  const minimum=fee*10
  await arrange({money:minimum-1})
  const untouched=await fetch(foe)
  const refused=await run({mode:'revcombat',command:'bskill_c11_merc'+b},349)
  assert.match(refused.line,/afford/)
  assert.equal(refused.p.money,minimum-1)
  assert.equal((await fetch(foe)).hp,untouched.hp)
  assert.equal(group(refused.p).mms[b],0)
  assert.equal(Number(meta(await merc(b)).mercchase??0),0)
  // Contract membership alone does not determine the current position.
  // Remove a member between selection and dispatch and then try again.
  await arrange({money:start})
  for(const sql of ['pls=5','pls=2,pgroup=1','pgroup=0,hp=0']){
    await settle('UPDATE bra_players SET '+sql+' WHERE pid=?',pid)
    const lost=await fight(212)
    assert.equal(lost.id,0)
    await ready()
    const before=await fetch(foe)
    const result=await run({mode:'revcombat',command:'bskill_c11_merc'+b},349)
    assert.match(result.line,/available to assist/)
    assert.equal(result.p.money,start)
    assert.equal(group(result.p).mms[b],0)
    assert.equal((await fetch(foe)).hp,before.hp)
  }
  await settle('UPDATE bra_players SET hp=mhp WHERE pid=?',pid)
  await ready()
  await arrange({action:'',bid:0,pgroup:3,pls:120,horizon:2})
  const third=(await hire(72)).p
  const last=Object.keys(group(third).id).find(k=>k!==b)
  const recruit=await fetch(group(third).id[last])
  assert.deepEqual([recruit.pls,recruit.pgroup,recruit.horizon],[120,3,2])
  return {commands,contracts:keys.length+1,fee}
})
