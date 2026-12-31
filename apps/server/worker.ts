import {parentPort,workerData} from 'node:worker_threads'
import {World} from './world.ts'
import type {Settings} from './config.ts'
import {failure} from './notices.ts'
import {Notice,type Call,type Answer} from './contracts.ts'

const port=parentPort!
const world=new World(workerData as Settings)
const send=(result:Answer)=>port.postMessage(result)
function report(error:unknown,where:string){
  // Neither raw requests nor credential-bearing SQL should reach production logs.
  const e=error instanceof Error?error:new Error()
  const at=e.stack?.split('\n').filter(l=>/^    at /.test(l)).slice(0,7)
  const code='code' in e?String(e.code).replace(/[^a-zA-Z0-9_]/g,'').slice(0,40):undefined
  console.error(JSON.stringify({event:where,error:e.name,code,at}))
  if(world.settings.logLevel==='debug')console.error(e.message.slice(0,220).replace(/'[^']*'/g,"'…'"))
}
try{await world.open()}
catch(error){report(error,'startup');throw Error('World initialization failed')}
let busy=0,ticking=false,closing=false
const idle=Promise.withResolvers<void>()
function finish(){
  if(closing&&!busy&&!ticking)idle.resolve()
}
const clock=setInterval(async ()=>{
  if(closing||ticking)return
  if(!world.store.healthy)throw Error('World connection lost')
  if(busy>10)return
  ticking=true
  try{await world.tick()}
  catch(error){report(error,'room clock')}
  finally{ticking=false;finish()}
},1000)
port.on('message',async(call:Call|{close:true})=>{
  if(closing)return
  if('close' in call){
    // Calls received before close are already counted. The clock performs
    // housekeeping outside the turn queue and can still need the pool.
    closing=true
    clearInterval(clock)
    finish()
    await idle.promise
    await world.close()
    send({id:0,shutdown:true})
    port.close()
    return
  }
  const {request,id}=call
  busy++
  try{
    const result=await world.handle(request)
    send({id,result})
  }catch(error){
    report(error,request.page)
    send({id,result:failure(request,new Notice('failure',500),world.catalog)})
    if(!world.store.healthy)throw Error('World connection lost')
  }finally{busy--;finish()}
})
send({id:0,ready:true})
