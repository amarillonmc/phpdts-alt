import type {ServerResponse} from 'node:http'
import type {Response} from './contracts.ts'

interface Subscriber {
  client:ServerResponse
  room:number
  round:number
  expiry:number
}
export class Streams {
  #channels=new Set<Subscriber>()
  #beat:NodeJS.Timeout
  #sequence=0
  constructor(){
    this.#beat=setInterval(()=>{
      for(const sub of this.#channels){
        if(sub.expiry<Date.now()||!sub.client.write(': heartbeat\n\n'))sub.client.end()
      }
    },20000)
    this.#beat.unref()
  }
  subscribe(client:ServerResponse,room:number,round:number){
    const sub={client,room,round,expiry:Date.now()+15*60*1000}
    client.writeHead(200,{'Content-Type':'text/event-stream; charset=utf-8','Cache-Control':'private, no-store',
      'Connection':'keep-alive','X-Accel-Buffering':'no','X-Content-Type-Options':'nosniff'})
    this.#channels.add(sub)
    client.once('close',()=>this.#channels.delete(sub))
    client.write('retry: 2500\nevent: ready\ndata: {}\n\n')
  }
  // Only invalidate. Every detail is re-fetched through the receiving actor's
  // room, team and visibility checks, including after an EventSource reconnect.
  publish(evt:NonNullable<Response['audience']>){
    const kind=evt.kind==='chat'?'chat':evt.kind==='index'?'rooms':'world'
    const line=`event: ${kind}\nid: ${++this.#sequence}\ndata: {}\n\n`
    for(const sub of this.#channels){
      if(kind!=='rooms'&&(sub.room!==evt.room||sub.round!==evt.round))continue
      if(!sub.client.write(line))sub.client.end()
    }
  }
  close(){
    clearInterval(this.#beat)
    for(const sub of this.#channels)sub.client.end()
    this.#channels.clear()
  }
}
