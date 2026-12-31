// Use the original reinforcement table, then fight the summoned characters
// with normal player commands. Only the test controls dice and positioning.
import assert from 'node:assert/strict'
import {putResources} from '../../apps/server/world.ts'
import {playSolo,inventory,token,contents} from './solo.mjs'
import {chance} from '../../packages/engine/chance.mjs'
import * as R from '../../packages/engine/values.mjs'
const actor=n=>token('n'+String(n).padStart(5,'0'))
const serial=n=>JSON.stringify({serial:n,record:[2,n*10]})
const knife=token('i00588')
const items=inventory(Object.fromEntries(Array.from({length:6},(_,n)=>[n+1,[knife,'WK',68+n,'14','e',serial(n+1)]])))
const base={...items,pls:2,pgroup:0,state:0,inf:'',lvl:10,hp:5000,mhp:5000,msp:5000,sp:5000,exp:0,
  att:50,def:500,rage:0,rp:0,arb:token('i00207'),arbk:'DB',arbe:20,arbs:'4',arbsk:'',arbpara:'',pose:0,tactic:2,wep:knife,wepk:'WK',wepe:95,weps:'40',wepsk:'',weppara:serial(12),wk:320}

export const encounters=(database,log=()=>{})=>playSolo(database,async t=>{
  const {initial,cmd,row,advance,player,restart,text,arrange}=t
  const get=pid=>row('SELECT * FROM bra_players WHERE pid=?',pid)
  const patch=(pid,changes)=>t.world.store.turn(({view})=>view.write(
    'UPDATE bra_players SET '+Object.keys(changes).map(k=>k+'=?').join(',')+' WHERE pid=?',
    ...Object.values(changes),pid))
  const ids=await t.world.store.turn(turn=>{
    turn.view.write('UPDATE bra_game SET weather=0 WHERE groomid=0')
    turn.view.write('UPDATE bra_players SET pls=3 WHERE pls=2')
    const ctx=t.world.arena.request(turn.view,{page:'game',uid:2,strict:true,skin:'classic',language:'en',
      now:t.stamp,seed:192,ip:'127.0.0.2'})
    const ids={}
    for(const n of [32,33,34,35,36,37,38,39]){
      const group=n<34?19:89
      const groupIndex=n-(group===19?32:34)
      const summoned=ctx.f.addnpc(group,groupIndex,1,0,R.from({pls:2}))
      assert.equal(R.vals(summoned).length,1)
      ids[n]=R.int(summoned[0])
    }
    putResources(ctx,turn,t.world.arena)
    return ids
  })
  for(const [n,pid] of Object.entries(ids)){
    const summoned=await get(pid)
    assert.equal(summoned.name,actor(n))
    assert.ok(summoned.hp>0)
    await patch(pid,{pls:2,pgroup:0})
  }
  let commands=0
  const hit=async (n,rolls={},seed=821,changes={},command='K')=>{
    advance(16000)
    const recall=command==='focus'
    const state=recall?JSON.stringify({...JSON.parse(initial.clbpara),smeo:[[ids[n],'enemy',actor(n)]]}):initial.clbpara
    await arrange({...base,action:recall?'':'enemy',bid:recall?0:ids[n],clbpara:state,...changes})
    const drawn=[],random=chance({seed:seed+1000}).random
    const out=await cmd(recall?{mode:'command',command:'memory0'}:{mode:'revcombat',command},{seed,overrides:{random_int:(lo,hi)=>{
      const r=lo===0&&rolls[hi]!=null?rolls[hi]:random(lo,hi)
      drawn.push([lo,hi,r])
      return r
    }}})
    commands++
    const me=await player(),opponent=await get(ids[n]),line=text(out)
    log(n,seed,line.slice(0,346),me.hp,opponent.hp,opponent.statusa,drawn.map(t=>t[1]+'='+t[2]).join(',').slice(0,93))
    assert.doesNotMatch(line,/[⟬⟦⟪\p{Script=Han}]/u)
    for(const lang of ['zh-Hans','zh-Hant'])assert.doesNotMatch(text(out,lang),/[⟬⟦⟪]/)
    if(recall)assert.ok(!JSON.parse(me.clbpara).smeo?.length)
    return {me,opponent,line,drawn}
  }
  const original=await get(ids[36])
  let previous=original
  for(const scale of [5,10,30]){
    const {me,opponent}=await hit(36,{20:20})
    const lost=base.hp-me.hp
    assert.ok([1500,3250,4999].includes(lost))
    assert.equal(opponent.statusa,previous.statusa+1)
    assert.equal(opponent.msp,previous.msp+30*lost)
    assert.equal(opponent.hp,(previous.hp+30*lost)*scale)
    previous=opponent
    await restart()
    assert.equal((await get(ids[36])).statusa,previous.statusa)
  }
  assert.equal((await get(ids[36])).name,actor(243))
  const cat=await get(ids[35])
  const catResult=await hit(35)
  assert.ok(catResult.opponent.lvl>=cat.lvl+1)
  const before=await row('SELECT max(tid) last FROM bra_maptrap')
  const azure=await hit(33,{100:5,200:200})
  assert.match(azure.line,/orbs of light/)
  const traps=()=>t.world.store.turn(({view})=>view.read('SELECT * FROM bra_maptrap WHERE tid>? AND itmsk=? ORDER BY tid',before.last,String(ids[33])))
  const batch=await traps()
  log(batch.map(x=>[x.itm,x.itme,x.pls,x.itmsk]))
  assert.deepEqual(batch.map(x=>x.itm),['i00202','i00203','i00204'].map(token))
  assert.ok(batch.every(x=>x.itmk==='TO'&&+x.itms===1&&x.pls===2))
  assert.equal(batch[0].itme,1001)
  assert.ok(batch[1].itme>=0&&batch[1].itme<=2000)
  assert.ok(batch[2].itme>0&&batch[2].itme<=base.hp)
  await restart()
  assert.deepEqual(await traps(),batch)
  const incoming=(n,rolls={},seed)=>hit(n,{99:59,...rolls},seed,{},'focus')
  const stolen=await incoming(34,{1024:1024})
  for(let i=1;i<=6;i++){
    assert.equal(stolen.me['itm'+i],'')
    assert.ok(!stolen.me['itmpara'+i])
    assert.equal(stolen.opponent['itm'+i],knife)
    assert.equal(stolen.opponent['itme'+i],68+i-1)
    assert.deepEqual(JSON.parse(stolen.opponent['itmpara'+i]),JSON.parse(serial(i)))
  }
  await restart()
  assert.deepEqual(contents(await get(ids[34])),contents(stolen.opponent))
  const ram=await incoming(37)
  assert.ok(ram.me.wepe<base.wepe)
  assert.equal(ram.me.arb,token('i02635'))
  assert.equal(ram.me.arbk,'DN')
  for(const injury of ['a','f'])assert.ok(ram.me.inf.includes(injury))
  const bee=await incoming(39,{4:1})
  assert.equal(bee.me.hp,base.hp-250)
  assert.ok(bee.me.inf.includes('w'))
  const book=await hit(38,{444:415})
  assert.equal(book.me.rp,415)
  const crimson=await hit(32)
  assert.notEqual(crimson.opponent.pls,base.pls)
  assert.equal((await row("SELECT count(*) n FROM bra_newsinfo WHERE news='hongmu_retreat'")).n,1)
  await restart()
  const gone=await incoming(32)
  assert.equal(gone.me.hp,base.hp)
  assert.match(gone.line,/has already left/)
  await patch(ids[32],{pls:2})
  const duel=await incoming(32)
  assert.match(duel.line,/No holding back/)
  return {commands}
})
