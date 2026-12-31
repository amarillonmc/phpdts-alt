// Sponsor from the survivors page. After the purchase, let the actual
// search and attack paths release the delivery slot in two different ways.
import assert from 'node:assert/strict'
import {players} from './players.mjs'
import {putResources} from '../../apps/server/world.ts'
const tidy=text=>String(text??'').replace(/<[^<>]+>/g,' ').replace(/\s+/g,' ').trim()
export const testCourier=(database,log=()=>{})=>players(database,async t=>{
  const {users:[a,b,other],send,row,enter,restart,player}=t
  for(const name of [a,b,other])await enter(name)
  const sender=await row('SELECT uid FROM bra_users WHERE username=?',a)
  const buyer=await player(b)
  const rival=await player(other)
  const first=await row("SELECT * FROM bra_shopitem WHERE item='⟦i01930⟧' AND price=13 AND area=0 AND num>5 LIMIT 1")
  const later=await row("SELECT * FROM bra_shopitem WHERE price>0 AND area>0 AND num>0 ORDER BY price LIMIT 1")
  const weapon=await row("SELECT * FROM bra_shopitem WHERE itmk='WK' AND price>0 AND num>=2 AND area=0 LIMIT 1")
  assert.ok(first&&later&&weapon)
  const funds=async()=>Number((await row('SELECT credits2 FROM bra_users WHERE uid=?',sender.uid)).credits2)
  const balance=()=>row('SELECT wager,bnid,bid FROM bra_gambling WHERE uid=?',sender.uid)
  const available=async()=>Number((await row('SELECT num FROM bra_shopitem WHERE sid=?',first.sid)).num)
  const courier=pid=>row('SELECT * FROM bra_players WHERE pid=?',pid)
  const news=async kind=>(await row('SELECT COUNT(*) AS n FROM bra_newsinfo WHERE news=?',kind)).n
  await t.world.store.turn(({view})=>{
    view.write('UPDATE bra_users SET credits2=9000 WHERE uid=?',sender.uid)
    view.write('UPDATE bra_players SET pls=1 WHERE pls=2')
    view.write('UPDATE bra_mapitem SET pls=1 WHERE pls=2')
    view.write('UPDATE bra_maptrap SET pls=1 WHERE pls=2')
    view.write('UPDATE bra_players SET pls=2 WHERE pid=?',buyer.pid)
  })
  const form={alivemode:'all',gbmode:'gsponsor',bet:String(buyer.pid),gbid:String(first.sid),gbinum:'2'}
  const order=async(change={},options={})=>{
    const data=await send(a,'alive',{...form,...change},options)
    const line=tidy(data.innerHTML.gbinfo)
    if((options.language??'en')==='en')assert.doesNotMatch(line,/[\p{Script=Han}⟪⟦]/u)
    log('order',line)
    return data
  }
  for(const fields of [{gbinum:'0'},{gbinum:'-1'},{gbid:'0'},{gbid:String(weapon.sid)},
    {gbid:String(later.sid),gbinum:'1'},{gbinum:String(first.num+1)},{bet:'0'}]){
    await order(fields)
    assert.equal(await funds(),9000)
    assert.equal(await available(),first.num)
    assert.equal(await balance(),undefined)
  }
  const opts={nonce:'first_courier_order'}
  const pair=await Promise.all([order({},opts),order({},opts)])
  assert.deepEqual(pair[0],pair[1])
  const status=tidy(pair[0].innerHTML.gbinfo)
  assert.match(status,/on the way to Birch.*in transit/)
  assert.doesNotMatch(status,/No bets or investments/)
  const pid=(await balance()).bnid
  assert.ok(pid>0)
  const check=async()=>{
    assert.equal(await funds(),8987)
    assert.equal(await available(),first.num-2)
    assert.equal((await balance()).bnid,pid)
    const p=await courier(pid),flags=JSON.parse(p.clbpara)
    assert.deepEqual([p.type,p.pls,p.itm6,p.itmk6,p.itme6,Number(p.itms6)],
      [90,2,first.item,first.itmk,first.itme,2])
    assert.deepEqual([Number(flags.post),Number(flags.sponsor),Number(flags.postid)],[buyer.pid,sender.uid,6])
    assert.equal(await news('gpost'),1)
  }
  await check()
  await order()
  await check()
  await restart()
  assert.deepEqual(await order({},opts),pair[0])
  await check()
  // First place a bet after a shipment. The stake and the parcel share
  // a per-user record and must survive independent updates.
  const placed=await order({gbmode:'gamble',wager:'47'})
  assert.match(tidy(placed.innerHTML.gbinfo),/placed a bet on Birch.*total bet on Birch is 47.*in transit/)
  assert.equal(await funds(),8940)
  assert.deepEqual({...await balance()},{bnid:pid,wager:47,bid:buyer.pid})
  const uid=async name=>(await row('SELECT uid FROM bra_users WHERE username=?',name)).uid
  const to=await uid(b),third=await uid(other)
  let stamp=Date.now()+15000
  const action=async(uid,post,seed)=>{
    stamp+=6500
    const c=await t.world.store.turn(turn=>{
      const response=t.world.arena.request(turn.view,{uid,post,page:'command',language:'en',skin:'universal',
        now:stamp,seed,strict:true,database:{strict:true}})
      putResources(response,turn,t.world.arena)
      return response
    },stamp)
    const text=tidy(t.world.catalog.render(String(c.globals.log??''),'en'))
    assert.doesNotMatch(text,/[⟪⟦⟬]/u)
    log('action',post.command,text.slice(0,182))
    return text
  }
  let tries=0
  for(;tries<24&&(await balance()).bnid;tries++)await action(to,{mode:'command',command:'search'},101+tries)
  assert.equal((await balance()).bnid,0)
  const received=await player(b)
  assert.deepEqual([received.itm0,received.itmk0,received.itme0,Number(received.itms0)],[first.item,first.itmk,first.itme,2])
  assert.equal(await news('gpost_success'),1)
  assert.ok(!Number((await courier(pid))?.hp))
  await restart()
  assert.equal((await player(b)).itm0,first.item)
  await order({gbinum:'1'})
  assert.equal(await funds(),8933)
  const intercepted=(await balance()).bnid
  assert.ok(intercepted>0&&intercepted!==pid)
  assert.equal((await balance()).wager,47)
  // Arrange an encounter with an unrelated player. The command handler
  // still decides hits, damage, death and the courier's dropped cargo.
  await t.world.store.turn(({view})=>{
    view.write("UPDATE bra_players SET hp=1,def=0,pose=0,arb='',arbe=0,arbs='0' WHERE pid=?",intercepted)
    view.write("UPDATE bra_players SET pls=2,hp=5000,mhp=5000,att=99999,wk=900,wep='⟦i00588⟧',wepk='WK',wepe=800,weps='30',wepsk='',action='enemy',bid=? WHERE pid=?",intercepted,rival.pid)
  })
  for(let i=0;i<24&&(await balance()).bnid;i++){
    if(i)await t.world.store.turn(({view})=>view.write("UPDATE bra_players SET action='enemy',bid=? WHERE pid=?",intercepted,rival.pid))
    await action(third,{mode:'revcombat',command:'K'},310+i)
  }
  assert.equal(await news('gpost_failed'),1)
  assert.equal((await balance()).bnid,0)
  assert.equal((await balance()).wager,47)
  assert.equal(await funds(),8933)
  assert.equal(await available(),first.num-3)
  await order({bet:String(rival.pid),gbmode:'gamble',wager:'10'})
  assert.equal(await funds(),8933)
  await order({gbmode:'gamble',wager:'10'})
  assert.equal(await funds(),8923)
  assert.equal((await balance()).wager,57)
  return {rejected:7,price:13,cost:[13,7],stock:first.num-3,tries,delivered:1,intercepted:1,wager:57}
})
