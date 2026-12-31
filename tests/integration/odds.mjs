// Lobby → main room → regular survivor-list actions. These checkpoints
// were read from a separate BUFFALO PHP/MariaDB game after each operation.
import assert from 'node:assert/strict'
import {playSolo} from './solo.mjs'

export async function testOdds(database,log=()=>{}){
  return playSolo(database,async t=>{
    const {initial,visit,row,restart,render}=t
    const {starttime,areatime}=await row('SELECT starttime,areatime FROM bra_game WHERE groomid=0')
    assert.ok(areatime-starttime>600)
    const start=1000*(starttime-t.world.arena.settings.utcOffsetMinutes*60)
    await t.world.store.turn(({view})=>view.write('UPDATE bra_users SET credits2=4000 WHERE uid=2'))
    const saved=()=>row('SELECT wager,odds,bid FROM bra_gambling WHERE uid=2')
    const balance=async()=>Number((await row('SELECT credits2 FROM bra_users WHERE uid=2')).credits2)
    const stake=async (age,amount,to=initial.pid,more={})=>{
      const c=await visit('alive',{alivemode:'all',gbmode:'gamble',bet:String(to),wager:String(amount),...more},{now:start+1000*age})
      const {innerHTML}=JSON.parse(c.output)
      const message=render(innerHTML.gbinfo).replace(/<[^<>]+>/g,' ').replace(/\s+/g,' ').trim()
      assert.doesNotMatch(message,/[\p{Script=Han}⟪⟦]/u)
      log(age,amount,message,await saved())
      return {message,c}
    }
    const original=[
      [53,31,31,5],
      [212,99,130,4.4253],
      [331,74,204,3.8064],
      [508,121,325,3.0488],
      [574,300,625,2.338]
    ]
    const snapshots=[]
    for(const [at,n,total,odds]of original){
      await stake(at,n)
      const record=await saved()
      assert.equal(record.wager,total)
      assert.equal(record.bid,initial.pid)
      snapshots.push([at,record.odds,await balance()])
      if(at===212){
        await restart()
        assert.deepEqual(await saved(),record)
      }
    }
    assert.deepEqual(snapshots,original.map(([age,n,total,odds])=>[age,odds,4000-total]))
    const before=await saved()
    await stake(575,0)
    await stake(576,1,'none')
    const bot=await row('SELECT pid FROM bra_players WHERE type<>0 AND hp>0 LIMIT 1')
    await stake(577,1,bot.pid)
    await stake(578,376)
    assert.deepEqual(await saved(),before)
    assert.equal(await balance(),3375)
    // Opening of the eighth 1000-point wager happens before the pool
    // restriction. The next stake is limited to 50 at the 8000 boundary.
    const addPool=async total=>t.world.store.turn(({view})=>{
      const extra=total-before.wager
      for(let i=0;i<8;i++){
        const amount=Math.max(0,Math.min(extra-1000*i,1000))
        view.write('INSERT INTO bra_gambling(uid,uname,bid,bname,wager,odds) VALUES(?,?,?,?,?,5)',100+i,'Spectator'+i,initial.pid,initial.name,amount)
      }
    })
    await addPool(8000)
    const cap=await stake(580,51)
    assert.match(cap.message,/50/)
    await stake(581,1)
    assert.deepEqual(await saved(),before)
    assert.equal(await balance(),3375)
    await t.world.store.turn(({view})=>view.write('UPDATE bra_gambling SET wager=wager-1 WHERE uid=107'))
    await stake(599,375)
    assert.equal((await saved()).wager,1000)
    assert.equal(await balance(),3000)
    await stake(599,1)
    const limit=await stake(600,1)
    assert.match(limit.message,/ten minutes|10/i)
    assert.equal(await balance(),3000)
    assert.equal((await saved()).wager,1000)
    return {snapshots,boundaries:[599,600],cap:1000,pool:[7999,8000]}
  })
}
