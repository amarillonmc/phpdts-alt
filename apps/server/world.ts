import {sql} from 'kysely'
import {gzipSync,gunzipSync} from 'node:zlib'
import {Arena,routes,type Context,type GameRequest} from '../../packages/engine/game.mjs'
import {bytes} from '../../packages/engine/bytes.mjs'
import {plain} from '../../packages/engine/values.mjs'
import {WorldStore,type Turn} from '../../packages/storage/postgres.ts'
import {prefix} from '../../packages/storage/projection.ts'
import {Accounts,digest,participant} from './identity.ts'
import {databaseOptions,type Settings} from './config.ts'
import {validate} from './form.ts'
import {fieldRequest} from './field-client.ts'
import {go,json,htmlType,textType,Notice,value,type Caller,type Request,type Response,type Cookie} from './contracts.ts'
import {failure} from './notices.ts'
import {Catalog} from './catalog.ts'
import {Admin} from './admin.ts'
import {Content,type Draft} from './content.ts'
import {Registration} from './registration.ts'
import {Replays} from './replay.ts'

const anonymous=new Set(['register','index','map','help','itemhelp','alive','rank','winner','news','announce','getmix','user_profile','build_avatar'])
const oneYear=365*86400
const cached=/^gamedata\/(?:templates\/(?:mixhelp|itemhelp)_[\w-]+\.htm|(?:city_cache|selfy_cache)\/[\w./-]+\.(?:png|webp))$/
const newsArchive=/^gamedata\/bak\/\d+_newsinfo\.html(?:\.gz)?$/
export function putResources(ctx:Context,turn:Turn,arena:Arena){
  for(const [path,data] of ctx.writes){
    if(cached.test(path)){
      // Publish only committed images. No upload or archive is evicted.
      turn.afterCommit(()=>{
        arena.assets.delete(path)
        if(!data)return
        arena.assets.set(path,data)
        if(!path.startsWith('gamedata/city_cache/'))return
        let total=0
        const sizes=new Map<string,number>()
        for(const [key,body] of arena.assets)if(key.startsWith('gamedata/city_cache/')&&body){
          total+=body.byteLength
          sizes.set(key,body.byteLength)
        }
        for(const [key,size] of sizes){
          if(total<=64*1024*1024)break
          arena.assets.delete(key)
          total-=size
        }
      })
    }else if(newsArchive.test(path))turn.writes.set(path,data)
  }
}
function serialize(ctx:Context,req:Request):Response{
  let type=ctx.headers.get('content-type')||''
  const location=ctx.headers.get('location')
  if(location){
    if(!/^\.?\/?[a-zA-Z0-9_-]+\.php(?:[?#][^\r\n\\]*)?$/.test(location))throw new Notice('forbidden',403)
    return go(location)
  }
  const cookie:Cookie[]=[]
  for(const [k,v] of ctx.cookies){
    if(['volume','nowbgmid','bgmbrand','hotkeyon','gamevolume'].includes(k))
      cookie.push({name:k,value:v.value,maxAge:30*86400})
  }
  if(req.page==='user'&&req.post.mode==='edit'&&req.post.templateid!=null){
    const skin=({'0':'classic','1':'universal','2':'nouveau','3':'mobile'} as Record<string,string>)[String(req.post.templateid)]
    if(skin)cookie.push({name:'buffalo.skin',value:skin,maxAge:oneYear})
  }
  let output=ctx.output
  if(type.startsWith('image/')&&/^image\/(?:png|webp|gif|jpeg)$/.test(type))return {status:ctx.status,type,data:bytes(output),cache:600}
  if(!type||/^text\/html/i.test(type)){
    type=/^[\s\uFEFF]*[\[{]/.test(output)?'application/json; charset=utf-8':
      ['stat','getmix'].includes(req.page)?textType:htmlType
  }
  const ownKey=ctx.options.principal?.password
  if(typeof ownKey==='string'&&ownKey)output=output.replaceAll(ownKey,'')
  return {status:ctx.status,type,data:output,cookies:cookie}
}
function teamChat(req:Request,user:Caller,turn:Turn){
  if(req.post.chattype==='1'&&req.post.sendmode==='send'){
    const players=prefix(user.room)+'players'
    turn.view.ensure(players)
    const row=turn.view.read('SELECT teamID FROM '+players+' WHERE name=? AND type=0',user.username)[0]
    if(!row?.teamID)throw new Notice('forbidden',403)
  }
  const last=Number(req.post.lastcid??req.get.lastcid??0)
  return {...req.post,lastcid:String(Number.isSafeInteger(last)&&last>=0?last:0),teamID:''}
}
export class World {
  readonly store:WorldStore
  readonly accounts:Accounts
  readonly settings:Settings
  readonly replays:Replays
  filters:Registration
  readonly content:Content
  readonly admin:Admin
  catalog:Catalog
  arena:Arena
  #lastCleanup=0
  #lastTick=0
  #schedule=new Map<number,number>()
  constructor(settings:Settings){
    this.settings=settings
    this.store=new WorldStore(databaseOptions(settings))
    this.accounts=new Accounts(this.store,settings)
    this.replays=new Replays(this.store,settings.secret)
    this.catalog=new Catalog(settings.root)
    this.arena=this.loadArena()
    this.filters=new Registration(this.settings.root)
    this.content=new Content(settings.root,this.store,this.catalog,draft=>this.prepare(draft))
    this.admin=new Admin(this)
  }
  loadArena(override?:Draft){
    return new Arena({root:this.settings.root,founder:this.settings.founder,authKey:this.settings.secret,assets:this.store.assets,override})
  }
  prepare(change?:Draft){
    const catalog=new Catalog(this.settings.root,change)
    const arena=this.loadArena(change)
    const filters=new Registration(this.settings.root,change)
    return ()=>{
      this.catalog=catalog
      this.filters=filters
      this.arena=arena
      this.clearCache()
    }
  }
  clearCache(){
    this.arena.guide.clear()
    for(const key of this.store.assets.keys())if(cached.test(key))this.store.assets.delete(key)
  }
  get registration(){return this.settings.registration&&this.arena.settings.registration!==false}
  async open(){
    await this.store.open()
    try{
      await this.content.recover()
      await this.accounts.checkFounder()
      await this.store.turn(turn=>{
        this.arena.init(turn.view)
        const ctx=this.arena.request(turn.view,{page:'index'})
        putResources(ctx,turn,this.arena)
      })
    }catch(error){await this.close();throw error}
    return this
  }
  async close(){await this.store.close()}
  // The HTTP caller may select a screen, never a program path or an actor.
  async handle(req:Request):Promise<Response>{
    try{
      req=fieldRequest(req)
      validate(req)
      const admin=req.page==='admin'||req.page==='v1/admin'||req.page.startsWith('v1/admin/')
      if(req.page!=='v1/admin/files')this.catalog.validate(req)
      return await this.store.turn(async turn=>{
        const user=await this.accounts.caller(req,turn)
        if(this.settings.maintenance&&user?.group!==9&&!['login','v1/me'].includes(req.page))throw new Notice('busy',503)
        if(req.page==='register'&&req.method==='POST'){
          if(!this.registration)throw new Notice('registration_closed',403)
          this.filters.check(value(req.post,'username'),req.ip)
        }
        if(req.page==='game'&&req.post.mode==='quit')return this.accounts.logout(req,turn)
        if(req.page==='login'&&(req.post.mode==='quit'||req.get.mode==='quit'||req.post.mode==='logout'))return this.accounts.logout(req,turn)
        if(req.page==='login'&&req.method==='POST')this.filters.checkAddress(req.ip)
        if(req.page==='login'||req.page==='register'&&req.method==='POST')return this.accounts.start(req,turn,user,this.catalog)
        if(req.page==='v1/recording'||req.page.startsWith('v1/replays'))return this.replays.route(turn,req,user)
        if(req.page==='v1/panel'||req.page==='v1/terminal'){
          if(req.method!=='GET')throw new Notice('method',405)
          if(!user)throw new Notice('session',401)
          req={...req,get:{},post:{}}
        }
        if(req.page==='v1/me'){
          const u=user?turn.view.read('SELECT gender,icon,nick,credits,credits2,validgames,wingames FROM bra_users WHERE uid=?',user.uid)[0]:undefined
          return json({user:user?{...user,...u}:null,skin:req.skin,language:req.language,registration:this.registration})
        }
        if(req.page==='v1/lobby'){
          const rooms=turn.view.read(`SELECT groomid,gamestate,groomownid,groomnums,gamenum,starttime,gruleset,validnum,alivenum,
            areatime,weather FROM bra_game ORDER BY groomid`)
          return json({rooms,time:Date.now(),offset:this.arena.settings.utcOffsetMinutes})
        }
        if(newsArchive.test(req.page)){
          const data=this.store.assets.get(req.page)??this.store.assets.get(req.page+'.gz')
          if(!data)throw new Notice('missing',404)
          return {status:200,type:htmlType,data:(data[0]===31&&data[1]===139?gunzipSync(data):data).toString('utf8')}
        }
        if(cached.test(req.page)&&req.page.endsWith('.png')){
          const data=this.store.assets.get(req.page)
          if(!data)throw new Notice('missing',404)
          return {status:200,type:'image/png',data,cache:60}
        }
        if(!admin&&!routes.has(req.page))throw new Notice('missing',404)
        if(admin&&(!user||user.group<2))throw new Notice('forbidden',403)
        if(!user&&(!anonymous.has(req.page)||req.method==='POST'&&req.page!=='user_profile'))return req.method==='GET'?go('index.php'):failure(req,new Notice('session',401),this.catalog)
        if(req.page==='register'&&user)return go('index.php')
        if(req.page==='stat'&&(user?.group??0)<6)throw new Notice('forbidden',403)
        const run=()=>admin?this.admin.handle(req,turn,user!):this.screen(req,turn,user)
        if(req.method!=='POST'||!user||!req.nonce)return run()
        // The account-scoped receipt and the turn share the same commit.
        const uid=user.uid,nonce=req.nonce
        const fingerprint=digest(JSON.stringify([req.page,req.post,req.get,req.raw]))
        const row=await this.store.db.selectFrom('buffalo.receipts').select(['fingerprint','payload'])
          .where('uid','=',uid).where('nonce','=',nonce).executeTakeFirst()
        if(row){
          if(row.fingerprint!==fingerprint)throw new Notice('duplicate',409)
          return JSON.parse(gunzipSync(row.payload,{maxOutputLength:16*1024*1024}).toString('utf8')) as Response
        }
        const res=await run()
        const payload=gzipSync(JSON.stringify({...res,audience:undefined}),{level:1})
        turn.onCommit(async db=>{
          await db.insertInto('buffalo.receipts').values({uid,nonce,fingerprint,created:new Date(),payload}).execute()
        })
        return res
      })
    }catch(error){
      if(error instanceof Notice)return failure(req,error,this.catalog)
      throw error
    }
  }
  private async screen(req:Request,turn:Turn,user?:Caller):Promise<Response>{
    const {view}=turn
    const input:GameRequest={page:req.page,uid:user?.uid,skin:req.skin,language:req.language,ip:req.ip,method:req.method,
      locate:(names,filtered)=>this.catalog.locate(names,value(req.post,'csnm'),filtered,req.language),
      findItem:(item,query)=>this.catalog.matches(item,query,req.language),
      get:req.get,post:req.page==='command'?this.catalog.command(req.post,req.language):req.post,raw:req.raw,secure:req.secure,userAgent:req.userAgent,cookies:req.cookies}
    if(req.page==='command'&&req.post.mode==='item'&&['nametag','supernametag'].includes(value(req.post,'usemode'))){
      input.typedName=value(req.post,'rename')
    }
    if(req.page==='messages'&&req.method==='POST'&&req.post.selected!=null){
      // Long inboxes send a compact list. The original handler intersects
      // it with this user's current folder before applying any changes.
      const ids=value(req.post,'selected')
      if(ids&&!/^[1-9]\d{0,9}(?:,[1-9]\d{0,9})*$/.test(ids))throw new Notice('field_value')
      input.post={mode:value(req.post,'mode'),reward_csrf:value(req.post,'reward_csrf')}
      if(ids)for(const id of ids.split(','))input.post['sl'+id]='1'
    }
    if(req.page==='vn_postitem'){
      const recipes=view.read("SELECT iid,itm FROM bra_approved_recipes WHERE class<>'hidden'").map(row=>({iid:row.iid,itm:row.itm}))
      input.post=this.catalog.recipe(req.post,req.language,recipes)
    }
    const forms=req.page==='vn_create'&&user&&req.session?digest(req.session):null
    if(forms){
      const token=await this.store.db.selectFrom('buffalo.sessions').select('forms').where('digest','=',forms).executeTakeFirstOrThrow()
      input.session=token.forms
    }
    if(req.page==='chat'&&user){
      input.post=teamChat(req,user,turn)
      input.get={}
    }
    if(req.page==='user'&&user&&req.post.mode==='edit'){
      input.passwordChanged=await this.accounts.change(req,turn,user)
      const {opass,npass,rnpass,...fields}=req.post
      input.post=fields
    }
    if(req.page==='register'){input.get={};input.post={}}
    const ctx=this.arena.request(view,input)
    if(forms){
      const fields=JSON.stringify(plain(ctx.globals._SESSION,true))
      if(input.session&&fields!==JSON.stringify(input.session))turn.onCommit(async db=>{
        await sql`UPDATE buffalo.sessions SET forms=${fields}::jsonb WHERE digest=${forms}`.execute(db)
      })
    }
    putResources(ctx,turn,this.arena)
    if(user&&req.page==='vn_postitem'&&value(req.post,'exmode').startsWith('cs+')){
      turn.afterCommit(()=>this.clearCache())
    }
    const result=serialize(ctx,req)
    if(user)await this.replays.capture(turn,user,req,ctx,result)
    const current=user?participant(view,user.uid):undefined
    if(current&&req.method==='POST'&&result.status<400&&['valid','command','index','chat','fcg','build'].includes(req.page)){
      if(req.page!=='chat'||value(req.post,'sendmode')==='send'){
        result.audience={room:current.room,round:current.round,kind:req.page}
      }
    }
    return result
  }
  async tick(now=Date.now()){
    if(now-this.#lastTick<950)return
    this.#lastTick=now
    if(now-this.#lastCleanup>3600000){
      this.#lastCleanup=now
      await this.store.db.deleteFrom('buffalo.receipts').where('created','<',new Date(now-86400000)).execute()
      await this.store.db.deleteFrom('buffalo.sessions').where('expires','<',new Date(now)).execute()
    }
    const rooms=await this.store.turn(({view})=>view.read('SELECT groomid,gamenum FROM bra_game ORDER BY groomid'))
    let failure:unknown
    for(const room of rooms){
      const id=Number(room.groomid)
      const next=this.#schedule.get(id)??0
      if(next>now)continue
      this.#schedule.delete(id)
      try{
        await this.store.turn(turn=>{
          // A player action may have closed, recreated or advanced this room
          // while another room was being processed. Use the committed state.
          const row=turn.view.read("SELECT groomid,gamestate,gruleset,starttime,areatime,areawarn,afktime,validnum,"+
            "alivenum,combonum,deathnum,CASE WHEN groomid=0 OR gruleset IN ('ANOTHER','FLASH') THEN gamevars END AS gamevars "+
            "FROM bra_game WHERE groomid=? AND gamenum=?",id,room.gamenum)[0]
          if(!row)return
          const page=this.arena.clock.due(row,now,this.settings.bots)
          if(!page)return
          const ctx=this.arena.request(turn.view,{page,systemRoom:id,now})
          putResources(ctx,turn,this.arena)
        },now)
      }catch(error){
        this.#schedule.set(id,now+30000)
        failure??=error
      }
    }
    if(failure)throw failure
  }
}
