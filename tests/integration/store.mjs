// An isolated database owned by the verifier. Exercise the same projection,
// lock and PostgreSQL transaction path used by every game request.
import assert from 'node:assert/strict'
import {WorldStore} from '../../packages/storage/postgres.ts'
import {putResources} from '../../apps/server/world.ts'

export async function persistence(database,log=()=>{}){
  const n=12000
  const room='bra_s22_mapitem'
  const floor='bra_s22_elevator_floor'
  const entries='bra_elevator_results'
  const key='trial-α',old='光/3 "+😀',renamed='Aki07'
  const payload=i=>JSON.stringify({seed:i,label:old})
  const now=()=>performance.now()
  let db=await new WorldStore(database).open()
  const reopen=async()=>{
    await db.close()
    db=await new WorldStore(database).open()
  }
  const snapshots=[]
  const timed=async(label,work)=>{
    const start=now()
    await work()
    const ms=Math.round(now()-start)
    snapshots.push([label,ms]);log(label,ms)
  }
  const all=()=>db.turn(({view})=>view.read('SELECT * FROM '+room+' ORDER BY iid'))
  const check=async expected=>{
    const result=await all()
    assert.equal(result.length,expected)
    for(const row of result){
      const {iid}=row
      assert.equal(row.itmpara,payload(iid))
      assert.equal(row.itme,iid)
      assert.equal(row.itms,iid%3?'31':'∞')
      assert.equal(row.pls,iid%4===0?20999:iid%2===0?20200:10000+(iid%653))
    }
    const identity=await db.turn(({view})=>view.read('SELECT * FROM '+entries))
    assert.equal(identity.length,1)
    assert.equal(identity[0].username,renamed)
    assert.equal(identity[0].round_id,key)
    assert.equal(identity[0].direction,-1)
    assert.equal(identity[0].depth,7)
    const saved=await db.turn(({view})=>view.read('SELECT * FROM '+floor))
    assert.equal(saved.length,1)
    assert.equal(saved[0].floor,-8)
    assert.equal(saved[0].data,'64')
  }
  try{
    await assert.rejects(new WorldStore(database).open(),/owns this database/)
    await timed('create',()=>db.turn(({view})=>{
      view.ensure(room)
      view.ensure(floor)
      view.write('INSERT INTO '+entries+'(round_id,username,direction,depth) VALUES(?,?,-1,7)',key,old)
      view.write('INSERT INTO '+floor+"(floor,data) VALUES(-8,'0')")
      const sql='INSERT INTO '+room+'(itm,itmk,itme,itms,itmsk,itmpara,pls) VALUES(?,?,?,?,?,?,?)'
      for(let i=1;i<=n;i++)view.write(sql,'⟦i00588⟧','WK',i,i%3?'31':'∞','d',payload(i),10000+i%653)
    }))
    await timed('update',()=>db.turn(({view})=>{
      view.write('UPDATE '+entries+' SET username=? WHERE round_id=? AND username=?',renamed.toLowerCase(),key,old)
      view.write('UPDATE '+room+' SET pls=20200 WHERE iid%2=0')
      view.write('UPDATE '+room+' SET pls=20999 WHERE iid%4=0')
      view.write('DELETE FROM '+room+' WHERE iid%10=0')
      view.write('UPDATE '+room+' SET itm=itm WHERE iid%2=1')
    }))
    await db.turn(({view})=>{
      const sql='UPDATE '+entries+' SET username=? WHERE round_id=? AND username=?'
      assert.equal(view.write(sql,renamed,key,renamed.toLowerCase()).changes,1)
      assert.equal(view.write(sql,renamed,key,renamed.toLowerCase()).changes,0)
    })
    const rev=db.revision
    const serial=await Promise.all(Array.from({length:64},()=>db.turn(({view})=>{
      const value=Number(view.read('SELECT data FROM '+floor)[0].data)
      view.write('UPDATE '+floor+' SET data=?',String(value+1))
      return value
    })))
    assert.deepEqual(serial,Array.from({length:64},(_,i)=>i))
    assert.equal(db.revision,rev+64)
    await check(n-n/10)
    const key1='gamedata/city_cache/city_1.png',key2='gamedata/city_cache/city_2.png'
    const prior=Buffer.from('prior'),arena={assets:new Map([[key1,prior]])}
    await assert.rejects(db.turn(turn=>{
      const {view,writes,onCommit}=turn
      putResources({writes:new Map([[key1,null],[key2,Buffer.from('uncommitted')]])},turn,arena)
      view.reset(room)
      view.write('DELETE FROM '+entries)
      writes.set('test',Buffer.from('failed'))
      onCommit(async()=>{throw Error('stop before commit')})
    }),/stop before commit/)
    assert.equal(arena.assets.get(key1),prior)
    assert.ok(!arena.assets.has(key2))
    const shared=Buffer.alloc(1024*1024)
    const images=new Map(Array.from({length:65},(_,i)=>['gamedata/city_cache/city_'+(i+2)+'.png',shared]))
    const other='gamedata/templates/itemhelp_1.htm'
    images.set(other,prior)
    await db.turn(turn=>putResources({writes:images},turn,arena))
    assert.ok(!arena.assets.has(key1)&&!arena.assets.has(key2))
    assert.equal(arena.assets.size,65)
    assert.equal(arena.assets.get(other),prior)
    assert.equal(db.revision,rev+64)
    await check(n-n/10)
    await timed('reopen',reopen)
    assert.ok(!db.assets.has('test'))
    assert.equal(db.revision,rev+64)
    await check(n-n/10)
    // The highest ID was removed. Its sequence must still advance after
    // restart. A real room reset, in contrast, starts a new sequence.
    const add=view=>Number(view.write('INSERT INTO '+room+'(itm,itmk) VALUES(?,?)','⟦i00588⟧','WK').lastInsertRowid)
    assert.equal(await db.turn(({view})=>add(view)),n+1)
    await timed('replace',()=>db.turn(({view})=>{
      view.reset(room)
      assert.equal(add(view),1)
    }))
    await reopen()
    const remaining=await all()
    assert.equal(remaining.length,1)
    assert.equal(remaining[0].iid,1)
    assert.equal(await db.turn(({view})=>add(view)),2)
    return {n,turns:serial.length,restarts:2,snapshots}
  }finally{await db.close()}
}
