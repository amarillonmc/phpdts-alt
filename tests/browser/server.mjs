import {server} from '../../apps/server/http.ts'
import {WorkerClient} from '../../apps/server/client.ts'
import {World} from '../../apps/server/world.ts'
import {parseSettings} from '../../apps/server/config.ts'
import fs from 'node:fs'
import path from 'node:path'
import {randomBytes} from 'node:crypto'
import assert from 'node:assert/strict'

// Fresh DB and a private copy for edit, publication, restart and export tests.
export async function temporaryServer({database,scratch,copyFiles=true,bots=false,seed,prepare,createGateway,username='Operator'},exercise){
  const root=copyFiles?fs.mkdtempSync(path.resolve(scratch,'web-')):process.cwd()
  if(copyFiles){
    fs.cpSync('resources',path.join(root,'resources'),{recursive:true})
    fs.cpSync('public',path.join(root,'public'),{recursive:true,filter:f=>!/\.(mp4|mp3|wav|flac|ogg)$/i.test(f)})
  }
  if(prepare){assert.ok(copyFiles);await prepare(root)}
  const settings=parseSettings(root,{database,bots,founder:username,secret:randomBytes(42).toString('hex'),logLevel:'error'})
  const password=randomBytes(16).toString('hex')
  const world=new World(settings)
  await world.store.open()
  try{
    assert.equal(await world.accounts.initialize(password),true)
    if(seed)await world.store.turn(seed)
  }finally{await world.close()}
  const worker=createGateway?await createGateway(settings):new WorkerClient(settings)
  if(!createGateway)await worker.start()
  const fast=await server(settings,worker)
  try{
    const base=await fast.listen({host:settings.listen,port:0})
    return await exercise({base,root,password,username})
  }finally{await fast.close()}
}
