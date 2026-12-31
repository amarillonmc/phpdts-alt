import {Worker} from 'node:worker_threads'
import type {Settings} from './config.ts'
import {Notice,type Request,type Response,type Answer} from './contracts.ts'

export interface Gateway {
  readonly ready:boolean
  handle:(request:Request)=>Promise<Response>
  close:()=>Promise<void>
}
interface Job{resolve:(result:Response)=>void,reject:(err:unknown)=>void}
export class WorkerClient implements Gateway {
  readonly worker:Worker
  readonly limit:number
  ready=false
  #id=0
  #jobs=new Map<number,Job>()
  #start=Promise.withResolvers<void>()
  #closed=Promise.withResolvers<void>()
  #closing=false
  constructor(settings:Settings,onFailure?:()=>void){
    this.limit=settings.maxPending
    this.worker=new Worker(new URL(import.meta.url.endsWith('.ts')?'./worker.ts':'./worker.mjs',import.meta.url),
      {workerData:settings,name:'buffalo-arena'})
    this.worker.on('message',(msg:Answer)=>{
      if('ready' in msg){
        this.ready=!this.#closing
        this.#start.resolve()
      }else if('result' in msg){
        const job=this.#jobs.get(msg.id)
        this.#jobs.delete(msg.id)
        job?.resolve(msg.result)
      }
    })
    this.worker.on('error',e=>{
      this.#start.reject(e)
      this.ready=false
    })
    this.worker.on('exit',()=>{
      this.ready=false
      const err=new Notice('busy',503)
      this.#start.reject(err)
      for(const job of this.#jobs.values())job.reject(err)
      this.#jobs.clear()
      this.#closed.resolve()
      if(!this.#closing)onFailure?.()
    })
  }
  async start(){
    await this.#start.promise
    return this
  }
  async handle(request:Request){
    if(this.#closing||!this.ready||this.#jobs.size>=this.limit)throw new Notice('busy',503)
    const p=Promise.withResolvers<Response>()
    const id=++this.#id
    this.#jobs.set(id,p)
    try{this.worker.postMessage({id,request})}
    catch(error){this.#jobs.delete(id);throw error}
    return p.promise
  }
  async close(){
    if(!this.#closing){
      this.#closing=true
      this.ready=false
      this.worker.postMessage({close:true})
    }
    await this.#closed.promise
  }
}
