import {randomUUID} from 'node:crypto'
import type {BulkDraft} from './translations.ts'
import fs from 'node:fs'
import path from 'node:path'
import {z} from 'zod'
import type {WorldStore,Turn} from '../../packages/storage/postgres.ts'
import {digest} from './identity.ts'
import {languages,Notice} from './contracts.ts'
import {labelFile,type Catalog} from './catalog.ts'

type Kind='registration'|'settings'|'news'|'grants'|'rules'|'table'|'traits'|'labels'|'ui'
export type Draft={file:string,body:string}
type Publisher=(input?:Draft)=>()=>void
type Entry={file:string,kind:Kind,rank:number}
const limit=925*1024
const integer=z.number().int()
const arenaSchema=z.object({
  title:z.string().min(1).max(64),version:z.string().min(1).max(40),
  utcOffsetMinutes:integer.min(-720).max(840),registration:z.boolean(),startmode:integer.min(0).max(3),
  starthour:integer.min(0).max(23),startmin:integer.min(0).max(59),
  iplimit:integer.min(0).max(10000),iconlimit:integer.min(0).max(9999),
  newslimit:integer.min(1).max(1000),alivelimit:integer.min(1).max(1000),
  ranklimit:integer.min(1).max(1000),winlimit:integer.min(1).max(1000),
  noiselimit:integer.min(0).max(86400),chatlimit:integer.min(1).max(1000),
  chatrefresh:integer.min(1000).max(3600000),chatinnews:integer.min(0).max(2000),
  countMercenaryActions:z.boolean().optional(),botRespawnChance:integer.min(0).max(100).optional(),gamecfg:integer.min(1).max(99)
}).strict()
const grants=z.record(z.string().regex(/^[1-9]\d{0,14}$/),z.array(z.enum(['sandbox','memorial','memorialHard','tdg'])).max(4))
function safeText(value:string){
  return !/[<>\u0000\u2028\u2029⟪⟫⟦⟧]/.test(value)
}
function sameKeys(data:unknown,before:unknown){
  if(typeof data!=='object'||!data||typeof before!=='object'||!before||Array.isArray(data)!==Array.isArray(before))return false
  return Object.keys(data).length===Object.keys(before).length&&Object.keys(before).every(k=>Object.hasOwn(data,k))
}
function plainObject(value:unknown,level=0){
  if(level>28)throw new Notice('resource_invalid')
  if(value&&typeof value==='object')for(const [k,v] of Object.entries(value)){
    if(/^(?:__proto__|constructor|prototype)$/i.test(k))throw new Notice('resource_invalid')
    plainObject(v,level+1)
  }
}
function checkUi(data:Record<string,unknown>,allowEmpty=false){
  for(const [key,values] of Object.entries(data)){
    if(!/^[a-zA-Z0-9._-]+$/.test(key)||!Array.isArray(values)||values.length!==3)throw new Notice('resource_invalid')
    for(const text of values){
      if(typeof text!=='string'||(!allowEmpty&&!text)||text.length>16384||!safeText(text))throw new Notice('resource_invalid')
      if(!allowEmpty&&(text.match(/\{\w+\}/g)??[]).sort().join('/')!==(values[0].match(/\{\w+\}/g)??[]).sort().join('/'))
        throw new Notice('resource_invalid')
    }
  }
}
function validate(entry:Entry,before:string,next:string,catalog:Catalog){
  if(!next.trim()||next.includes('\0')||Buffer.byteLength(next)>limit)throw new Notice('resource_invalid')
  const {kind,file}=entry
  const forbidden=/<\s*(?:script|iframe|object|embed|form|input|svg|style|link|meta)\b|[\s"']on[a-z]+\s*=|(?:javascript|vbscript)\s*:|<\?php/i
  if(kind==='table'||kind==='rules'||kind==='traits'){
    for(const line of next.split('\n'))if(forbidden.test(line)&&!before.includes(line))throw new Notice('resource_invalid')
    for(const match of next.matchAll(/⟦([a-z]\d{5})⟧|⟪(\d{6})⟫/g))if(!catalog.source.has((match[1]||match[2])!))throw new Notice('resource_invalid')
    if(/[⟦⟧⟪⟫]/.test(next.replace(/⟦[a-z]\d{5}⟧|⟪\d{6}⟫/g,'')))throw new Notice('resource_invalid')
  }
  if(file.endsWith('.csv')){
    if(next.split(/\r?\n/).some(line=>line.length>65535))throw new Notice('resource_invalid')
    return
  }
  const parsed=JSON.parse(next),old=JSON.parse(before)
  plainObject(parsed)
  if(['settings','ui','news','rules','labels','traits'].includes(kind)&&!sameKeys(parsed,old))throw new Notice('resource_invalid')
  if(kind==='settings'){
    const data=arenaSchema.parse(parsed)
    if(!safeText(data.title)||!safeText(data.version))throw new Notice('resource_invalid')
  }
  if(kind==='ui'||kind==='news')checkUi(parsed,kind==='news')
  if(kind==='grants')grants.parse(parsed)
  if(file.endsWith('/vncreation_1.json'))integer.min(0).max(100).parse(parsed.vncreation_npc_count)
}

export function recordChange(turn:Turn,uid:number,event:string,detail:Record<string,unknown>={}){
  turn.onCommit(async db=>{
    await db.insertInto('buffalo.audit').values({uid,event,detail:JSON.stringify(detail),at:new Date()}).execute()
  })
}
export class Content{
  readonly store:WorldStore
  readonly root:string
  readonly list=new Map<string,Entry>()
  #publish:Publisher
  constructor(root:string,store:WorldStore,catalog:Catalog,publish:Publisher){
    this.root=fs.realpathSync(path.join(root,'resources'))
    this.store=store
    this.#publish=publish
    const read=(name:string)=>JSON.parse(fs.readFileSync(path.join(this.root,name),'utf8').replace(/^\uFEFF/,''))
    const include=(file:string,kind:Kind,rank=7)=>{
      if(!/^[\w.-]+(?:\/[\w.-]+)*\.(?:csv|json)$/.test(file)||file.includes('..'))throw Error('Invalid resource manifest')
      this.list.set(file,{file,kind,rank})
    }
    include('arena.json','settings',7)
    include('registration.json','registration',6)
    include('announcements.json','news')
    include('starting-grants.json','grants',9)
    for(const {id} of read('rules.json'))include('rules/'+id+'.json','rules')
    for(const item of Object.values(read('index.json')) as {file:string,binary?:boolean}[])if(!item.binary)include(item.file,'table')
    for(const name of read('traits.json').groups)include('traits/'+name+'.json','traits')
    for(const name of catalog.groups)for(const lang of languages)include(labelFile(name,lang),'labels')
    for(const name of fs.readdirSync(path.join(this.root,'ui')))if(/^[\w-]+\.json$/.test(name))include('ui/'+name,'ui')
  }
  files(rank:number){return [...this.list.values()].filter(item=>item.rank<=rank)}
  #locate(file:string){
    const row:Entry|undefined=file==='review.json'?{file,kind:'labels',rank:10}:this.list.get(file)
    if(!row)throw new Notice('missing',404)
    const target=path.resolve(this.root,file)
    if(fs.realpathSync(target)!==target||!fs.statSync(target).isFile())throw new Notice('forbidden',403)
    return {entry:row,target}
  }
  read(file:string,rank:number){
    const {entry,target}=this.#locate(file)
    if(rank<entry.rank)throw new Notice('forbidden',403)
    const body=fs.readFileSync(target,'utf8').replace(/^\uFEFF/,'')
    return {file,kind:entry.kind,body,revision:digest(body)}
  }
  async history(file:string,rank:number){
    this.read(file,rank)
    return this.store.db.selectFrom('buffalo.edits').select(['id','at','uid','state']).where('file','=',file)
      .orderBy('id','desc').limit(50).execute()
  }
  async earlier(file:string,id:number,rank:number){
    const data=this.read(file,rank)
    const version=await this.store.db.selectFrom('buffalo.edits').select(['previous','next','state'])
      .where('id','=',id).where('file','=',file).executeTakeFirst()
    if(!version)throw new Notice('missing',404)
    return {...data,body:version.previous.toString(),proposed:version.next.toString(),state:version.state}
  }
  async #apply(id:number,file:string,previous:Buffer,next:Buffer){
    const {target}=this.#locate(file)
    const current=Buffer.from(fs.readFileSync(target,'utf8').replace(/^\uFEFF/,''))
    let state='published'
    if(!current.equals(next)){
      if(!current.equals(previous))state='conflict'
      else{
        const tmp=target+'.'+randomUUID()+'.tmp'
        try{
          fs.writeFileSync(tmp,next,{flag:'wx',flush:true,mode:fs.statSync(target).mode&0o777})
          if(fs.readFileSync(target,'utf8').replace(/^\uFEFF/,'')!==previous.toString())state='conflict'
          else fs.renameSync(tmp,target)
        }finally{
          if(fs.existsSync(tmp))fs.unlinkSync(tmp)
        }
      }
    }
    await this.store.db.updateTable('buffalo.edits').set({state}).where('id','=',id).execute()
    return state==='published'
  }
  async recover(){
    const rows=await this.store.db.selectFrom('buffalo.edits').selectAll().where('state','=','pending').orderBy('id').execute()
    for(const row of rows)await this.#apply(row.id,row.file,row.previous,row.next)
    if(rows.length)this.#publish()()
  }
  stageTranslations(turn:Turn,uid:number,catalog:Catalog,changes:BulkDraft[]){
    // Only the offline command uses this method, after obtaining the same
    // exclusive world lock as the game. Journal the entire batch in one turn.
    if(!changes.length)return
    const saved=changes.map(change=>{
      const {file,revision,body}=change
      const {entry}=this.#locate(file)
      const current=this.read(file,10)
      if(!['ui','labels'].includes(entry.kind))throw new Notice('forbidden',403)
      if(current.revision!==revision)throw new Notice('conflict',409)
      if(file!=='review.json')validate(entry,current.body,body,catalog)
      return {id:0,file,previous:Buffer.from(current.body),next:Buffer.from(body)}
    })
    turn.onCommit(async db=>{
      for(const row of saved){
        const {id}=await db.insertInto('buffalo.edits').values({uid,at:new Date(),file:row.file,previous:row.previous,next:row.next,state:'pending'})
          .returning('id').executeTakeFirstOrThrow()
        row.id=id
      }
    })
    recordChange(turn,uid,'translations.apply',{files:changes.map(r=>r.file)})
    turn.afterCommit(async()=>{
      let conflict=false
      for(const {id,file,previous,next} of saved){
        if(!await this.#apply(id,file,previous,next))conflict=true
      }
      this.#publish()()
      if(conflict)throw new Notice('conflict',409)
    })
  }
  reload(turn:Turn,uid:number){
    let finish
    try{finish=this.#publish()}catch{throw new Notice('resource_invalid')}
    recordChange(turn,uid,'resources.reload')
    turn.afterCommit(finish)
  }
  stage(turn:Turn,uid:number,rank:number,catalog:Catalog,change:Draft,revision:string){
    const {entry}=this.#locate(change.file)
    const old=this.read(change.file,rank)
    if(old.revision!==revision)throw new Notice('conflict',409)
    const body=change.body.replace(/^\uFEFF/,'')
    let finish
    try{
      validate(entry,old.body,body,catalog)
      finish=this.#publish({file:old.file,body})
    }catch{throw new Notice('resource_invalid')}
    const previous=Buffer.from(old.body),next=Buffer.from(body)
    const result={file:old.file,revision:digest(body)}
    let edit=0
    turn.onCommit(async db=>{
      const row=await db.insertInto('buffalo.edits').values({uid,at:new Date(),file:old.file,previous,next,state:'pending'})
        .returning('id').executeTakeFirstOrThrow()
      edit=row.id
    })
    recordChange(turn,uid,'resources.save',{file:old.file,previous:revision,next:result.revision})
    turn.afterCommit(async()=>{
      let installed=false
      try{installed=await this.#apply(edit,old.file,previous,next)}
      catch{throw new Notice('resource_write',503)}
      if(!installed)throw new Notice('conflict',409)
      finish()
    })
    return result
  }
}
