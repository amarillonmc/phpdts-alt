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
let busy=0,ticking=false
const clock=setInterval(async ()=>{
  if(!world.store.healthy)throw Error('World connection lost')
  if(ticking||busy>10)return
  ticking=true
  try{await world.tick()}
  catch(error){report(error,'room clock')}
  finally{ticking=false}
},1000)
port.on('message',async(call:Call|{close:true})=>{
  if('close' in call){
    clearInterval(clock)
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
  }finally{busy--}
})
send({id:0,ready:true})
