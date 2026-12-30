import {readSettings} from './config.ts'
import {WorkerClient} from './client.ts'
import {server} from './http.ts'
const settings=readSettings()
let online=false
const gateway=new WorkerClient(settings,()=>{
  if(online){
    console.error('Game worker stopped. Shutting down the HTTP server.')
    process.exitCode=1
    void shutdown()
  }
})
await gateway.start()
const fast=await server(settings,gateway)
let stopping=false
async function shutdown(){
  if(stopping)return
  stopping=true
  if(process.argv.includes('--service'))process.stdin.destroy()
  await fast.close()
}
process.on('SIGINT',()=>void shutdown())
process.on('SIGTERM',()=>void shutdown())
try{
  const address=await fast.listen({host:settings.listen,port:settings.port})
  online=true
  if(process.argv.includes('--service')){
    // A private anonymous pipe is opened by the Windows service wrapper.
    // Closing the parent also drains in-flight requests and commits.
    process.stdin.setEncoding('utf8')
    let input=''
    process.stdin.on('data',data=>{
      input=(input+data).slice(-64)
      if(input.trim()==='shutdown')void shutdown()
    })
    process.stdin.once('end',()=>void shutdown())
    process.stdin.once('error',()=>void shutdown())
    process.stdin.resume()
  }
  console.log('BUFFALO ready at '+address)
}catch(e){await shutdown();throw e}
