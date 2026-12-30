import type {Catalog} from './catalog.ts'
import {notice} from './notices.ts'
import {createHash,randomBytes,scrypt,timingSafeEqual} from 'node:crypto'
import type {WorldStore,Turn,Tx} from '../../packages/storage/postgres.ts'
import type {Projection} from '../../packages/storage/projection.ts'
import {cookieName,go,json,value,Notice,type Caller,type Request,type Response,type Fields} from './contracts.ts'
import type {Settings} from './config.ts'

const days=86400
export const digest=(s:string)=>createHash('sha256').update(s).digest('hex')
const random=(size:number)=>randomBytes(size).toString('base64url')
const derive=(secret:string,salt:string)=>new Promise<Buffer>((resolve,reject)=>{
  scrypt(secret,salt,64,{N:32768,r:8,p:3,maxmem:64*1024*1024},(err,key)=>err?reject(err):resolve(key))
})
export function handle(name:string):string{return name.normalize('NFKC').toLowerCase()}
export function checkName(name:string):string{
  const canonical=name.normalize('NFC')
  const normalized=handle(canonical)
  const bad=/[,|<>&;#"'`\\/:?\s\p{C}\[\]{}]/u
  if(!normalized||normalized==='0'||[...canonical].length>15||[...normalized].length>30||
     bad.test(canonical)||bad.test(normalized)||/^(__proto__|constructor|prototype)$/i.test(normalized))
    throw new Notice('bad_name')
  return canonical
}
export function checkPassword(pass:string,repeat:string){
  if(pass!==repeat)throw new Notice('password_mismatch')
  if([...pass].length<8||Buffer.byteLength(pass)>256||pass.includes('\0'))throw new Notice('bad_password')
  return pass
}
export async function verifier(pass:string){
  const salt=random(24)
  const key=await derive(pass,salt)
  return ['s1',salt,key.toString('base64url')].join('.')
}
export async function verify(pass:string,stored:string|undefined){
  const [version,salt,result]=stored?.split('.')??[]
  const k=await derive(pass.substring(0,256),salt||random(24))
  const expected=Buffer.from(result||'','base64url')
  return version==='s1'&&k.length===expected.length&&timingSafeEqual(k,expected)
}
function description(text:string){
  return [...text.normalize('NFC')].slice(0,30).join('').replace(/[\p{C}\\']/gu,'')
    .replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
}
export function participant(view:Projection,uid:number):Caller|undefined{
  const row=view.read(`SELECT u.username,u.groupid,u.roomid,g.gamenum,g.gruleset FROM bra_users u
    LEFT JOIN bra_game g ON g.groomid=u.roomid WHERE u.uid=?`,uid)[0]
  if(!row||!row.username||Number(row.groupid)<=0)return
  return {uid,username:String(row.username),group:Number(row.groupid),room:Number(row.roomid),
    round:Number(row.gamenum)||0,ruleset:String(row.gruleset||'BUFFALO')}
}
export async function registerAccount(turn:Turn,data:Fields,password:string,ip:string,group=1){
  const username=checkName(value(data,'username'))
  const name=handle(username)
  const icon=Number(data.icon)
  const encoded=await verifier(password)
  // This random per-account value is used solely to bind private rule tokens to
  // an actor (talents, avatars, turns). HTTP never accepts it as a credential.
  const key=randomBytes(16).toString('hex')
  const result=turn.view.write(`INSERT INTO bra_users
    (username,password,groupid,ip,credits,gender,icon,motto,killmsg,lastword,nick,nicksrev)
    VALUES(?,?,?,?,0,?,?,?,?,?,'0',?)`,
    username,key,group,ip,value(data,'gender')==='f'?'f':'m',Number.isInteger(icon)&&icon>=0&&icon<=20?icon:0,
    ...['motto','killmsg','lastword'].map(k=>description(value(data,k))),JSON.stringify({nicks:[0]}))
  const uid=Number(result.lastInsertRowid)
  turn.onCommit(async db=>{
    await db.insertInto('buffalo.credentials').values({uid,handle:name,verifier:encoded,locked:false,created:new Date()}).execute()
  })
  return uid
}
export function audit(tx:Tx,uid:number,event:string,detail:Fields={}){
  return tx.insertInto('buffalo.audit').values({uid,at:new Date(),event,detail:JSON.stringify(detail)}).execute()
}
export class Accounts {
  #world:WorldStore
  #settings:Settings
  constructor(world:WorldStore,settings:Settings){
    this.#world=world
    this.#settings=settings
  }
  async caller(req:Request,turn:Turn){
    if(!req.session||!/^[\w-]{43}$/.test(req.session))return
    const row=await this.#world.db.selectFrom('buffalo.sessions as s')
      .innerJoin('buffalo.credentials as c','s.uid','c.uid').select('s.uid')
      .where('s.digest','=',digest(req.session)).where('s.expires','>',new Date())
      .where('c.locked','=',false).executeTakeFirst()
    return row?participant(turn.view,Number(row.uid)):undefined
  }
  async #find(username:string){
    return this.#world.db.selectFrom('buffalo.credentials').selectAll().where('handle','=',handle(username)).executeTakeFirst()
  }
  async initialize(password:string){
    const username=checkName(this.#settings.founder)
    return this.#world.turn(async turn=>{
      const exists=await this.#find(username)
      if(exists){
        if(participant(turn.view,Number(exists.uid))?.group!==9)throw new Notice('founder_conflict')
        return false
      }
      const uid=await registerAccount(turn,{username},checkPassword(password,password),'',9)
      turn.onCommit(async tx=>{await audit(tx,uid,'founder.initialized')})
      return true
    })
  }
  async checkFounder(){
    const row=await this.#find(this.#settings.founder)
    if(!row)throw Error('Initialize the administrator account before starting the game.')
    await this.#world.turn(({view})=>{
      const founder=participant(view,Number(row.uid))
      if(!founder||founder.group!==9||founder.username!==this.#settings.founder||row.locked)throw Error('Administrator check failed.')
    })
    return Number(row.uid)
  }
  async start(req:Request,turn:Turn,current:Caller|undefined,catalog:Catalog):Promise<Response>{
    if(req.method!=='POST')throw new Notice('method',405)
    const username=value(req.post,'username').normalize('NFC')
    const existing=await this.#find(username)
    let uid:number,res:Response
    if(req.page==='register'){
      if(!this.#settings.registration)throw new Notice('registration_closed',403)
      if(current)throw new Notice('already_signed_in',409)
      checkName(username)
      if(existing||handle(username)===handle(this.#settings.founder))throw new Notice('name_taken',409)
      const password=checkPassword(value(req.post,'npass')||value(req.post,'password'),value(req.post,'rnpass')||value(req.post,'repeat'))
      uid=await registerAccount(turn,req.post,password,req.ip)
      const info=notice(catalog,'created',req.language)
      res=json({url:'index.php',info,innerHTML:{info}})
    }else{
      const pass=value(req.post,'password')
      const valid=await verify(pass,existing?.verifier)
      if(!existing||!valid||Buffer.byteLength(pass)>256)throw new Notice('login_failed',401)
      uid=Number(existing.uid)
      if(existing.locked||!participant(turn.view,uid))throw new Notice('suspended',403)
      turn.view.write('UPDATE bra_users SET ip=? WHERE uid=?',req.ip,uid)
      res=go('index.php')
    }
    const token=random(32),maxAge=days*this.#settings.sessionDays
    const issued=new Date(),expires=new Date(issued.getTime()+maxAge*1000)
    turn.onCommit(async db=>{
      if(req.session)await db.deleteFrom('buffalo.sessions').where('digest','=',digest(req.session)).execute()
      await db.insertInto('buffalo.sessions').values({uid,digest:digest(token),issued,expires}).execute()
      await audit(db,uid,req.page==='register'?'identity.register':'identity.login')
    })
    res.cookies=[{name:cookieName,value:token,maxAge,private:true}]
    if(req.page==='register')res.cookies.push({name:'volume',value:'0.2',maxAge:30*days})
    return res
  }
  logout(req:Request,turn:Turn):Response{
    if(req.session)turn.onCommit(async db=>{
      await db.deleteFrom('buffalo.sessions').where('digest','=',digest(req.session!)).execute()
    })
    return {...go('index.php'),cookies:[{name:cookieName,value:'',maxAge:0,private:true}]}
  }
  async change(req:Request,turn:Turn,user:Caller){
    const {post}=req
    if(!['opass','npass','rnpass'].some(k=>post[k]))return false
    const pair=await this.#find(user.username)
    const pass=checkPassword(value(post,'npass'),value(post,'rnpass'))
    if(!pair||!await verify(value(post,'opass'),pair.verifier))throw new Notice('invalid_current_password')
    const encoded=await verifier(pass)
    turn.onCommit(async db=>{
      await db.updateTable('buffalo.credentials').set({verifier:encoded}).where('uid','=',user.uid).execute()
      await db.deleteFrom('buffalo.sessions').where('uid','=',user.uid).where('digest','!=',digest(req.session!)).execute()
      await audit(db,user.uid,'identity.password')
    })
    return true
  }
}
