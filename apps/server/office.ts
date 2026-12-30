import {Notice,value,type Caller,type Request,type Fields} from './contracts.ts'
import type {World} from './world.ts'
import {recordChange} from './content.ts'
import type {Turn} from '../../packages/storage/postgres.ts'
import type {Context} from '../../packages/engine/game.mjs'
import {prefix} from '../../packages/storage/projection.ts'

export function numberOf(input:unknown,min=0,max=2147483647){
  if(typeof input!=='string'&&typeof input!=='number'||!/^-?\d{1,15}$/.test(String(input)))throw new Notice('invalid')
  const n=Number(input)
  if(!Number.isSafeInteger(n)||n<min||n>max)throw new Notice('invalid')
  return n
}
export function batch(input:unknown){
  if(typeof input!=='string'||input.length>2400)throw new Notice('invalid')
  const ids=[...new Set(input.split(',').map(v=>numberOf(v.trim(),1)))]
  if(!ids.length||ids.length>200)throw new Notice('invalid')
  return ids
}
export const marks=(list:unknown[])=>list.map(()=>'?').join(',')
export function plainText(input:unknown,max=140,empty=true){
  if(typeof input!=='string'||input.length>max||/[\u0000-\u0008\u000b\u000c\u000e-\u001f<>⟪⟫⟦⟧⟬⟭]/u.test(input)||!empty&&!input.trim())throw new Notice('invalid')
  return input.trim()
}
export class Office{
  readonly req:Request
  readonly turn:Turn
  readonly user:Caller
  readonly rank:number
  readonly world:World
  readonly fields:Fields
  readonly writing:boolean
  constructor(world:World,req:Request,turn:Turn,user:Caller){
    this.world=world
    this.req=req
    this.turn=turn
    this.user=user
    this.rank=user.username===world.settings.founder?10:user.group
    this.writing=req.method==='POST'
    if(this.writing&&req.page==='v1/admin/files'&&req.raw){
      try{
        const data=JSON.parse(req.raw)
        if(!data||typeof data!=='object'||Array.isArray(data)||Object.entries(data).some(([k,v])=>!['action','file','body','revision'].includes(k)||typeof v!=='string'))throw new Notice('invalid')
        this.fields=data
      }catch{throw new Notice('invalid')}
    }else this.fields=this.writing?req.post:req.get
  }
  get view(){return this.turn.view}
  get action(){return value(this.fields,'action')}
  get offset(){return this.integer('offset',0,10000000,0)}
  get room(){return this.integer('room',0,1000000,0)}
  get prefix(){return prefix(this.room)}
  text(key:string){return value(this.fields,key)}
  integer(key:string,min=0,max=2147483647,fallback?:number){
    if(fallback!=null&&this.fields[key]==null)return fallback
    return numberOf(this.fields[key],min,max)
  }
  audit(event:string,details:Fields={}){
    recordChange(this.turn,this.user.uid,event,details)
  }
  roomInfo(id=this.room){
    const row=this.view.read('SELECT * FROM bra_game WHERE groomid=?',id)[0]
    if(!row)throw new Notice('missing',404)
    return row
  }
  permit(rank:number){
    if(this.rank<rank)throw new Notice('forbidden',403)
  }
  rules<T>(apply:(ctx:Context)=>T,room=0){
    this.roomInfo(room)
    let result:T|undefined,done=false
    const ctx=this.world.arena.request(this.view,{page:'admin',uid:this.user.uid,systemRoom:room,
      language:this.req.language,method:this.req.method,ip:this.req.ip,manage:c=>{result=apply(c);done=true}})
    if(!done)throw new Notice('conflict',409)
    for(const [key,data] of ctx.writes){
      if(/^gamedata\/bak\/\d+_newsinfo\.html(?:\.gz)?$/.test(key))this.turn.writes.set(key,data)
    }
    return result as T
  }
}
