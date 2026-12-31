// Deliberately pause one clock tick *between* its two cleanup queries in
// this test's brand new database. Shutdown must finish both parts before
// releasing the coordinator and closing the connection pool.
import assert from 'node:assert/strict'
import {randomBytes} from 'node:crypto'
import {setTimeout as delay} from 'node:timers/promises'
import pg from 'pg'
import {WorkerClient} from '../../apps/server/client.ts'
import {World} from '../../apps/server/world.ts'
import {parseSettings} from '../../apps/server/config.ts'

export async function drain(database){
  const settings=parseSettings('.',{database,bots:false,founder:'Director',secret:randomBytes(42).toString('hex')})
  const password=randomBytes(16).toString('hex')
  const world=new World(settings)
  await world.store.open()
  try{await world.accounts.initialize(password)}finally{await world.close()}
  const db=new pg.Client(database)
  await db.connect()
  let client
  const actions={page:'login',method:'POST',post:{username:'Director',password},get:{},cookies:{},
    ip:'127.0.0.1',userAgent:'test',secure:false,skin:'classic',language:'en'}
  const count=async()=>Number((await db.query('SELECT count(*) AS n FROM buffalo.sessions')).rows[0].n)
  try{
    await db.query("INSERT INTO buffalo.sessions(digest,uid,issued,expires) SELECT 'stale',uid,now()-interval '2 days',now()-interval '1 day' FROM buffalo.credentials LIMIT 1")
    assert.equal(await count(),1)
    client=await new WorkerClient(settings).start()
    await db.query('BEGIN')
    try{
      await db.query('LOCK TABLE buffalo.receipts IN ACCESS EXCLUSIVE MODE')
      const until=Date.now()+15000
      while(true){
        const {rowCount}=await db.query("SELECT 1 FROM pg_locks WHERE database=(SELECT oid FROM pg_database WHERE datname=current_database()) AND relation='buffalo.receipts'::regclass AND NOT granted")
        if(rowCount)break
        assert.ok(Date.now()<until,'clock did not reach receipt cleanup')
        await delay(25)
      }
      const closing=client.close()
      assert.equal(client.ready,false)
      await assert.rejects(client.handle(actions))
      await delay(150)
      await db.query('COMMIT')
      await closing
    }catch(error){await db.query('ROLLBACK');throw error}
    assert.equal(await count(),0,'tick ended before cleaning up expired sessions')
    client=await new WorkerClient(settings).start()
    const successful=client.handle(actions)
    const [response]=await Promise.all([successful,client.close(),client.close()])
    assert.equal(response.status,303)
    assert.equal(await count(),1,'accepted login lost at shutdown')
    return {jobs:1,clock:1}
  }finally{
    await client?.close()
    await db.end()
  }
}
