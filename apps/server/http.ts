import path from 'node:path'
import fs from 'node:fs'
import {promisify} from 'node:util'
import {gzip} from 'node:zlib'
import Fastify,{type FastifyRequest,type FastifyReply} from 'fastify'
import cookie from '@fastify/cookie'
import serving from '@fastify/static'
import {parseFields} from './form.ts'
import type {Gateway} from './client.ts'
import type {Settings} from './config.ts'
import {languages,skins,cookieName,Notice,json,go,type Language,type Request,type Response,type Skin,type Cookie} from './contracts.ts'
import {failure} from './notices.ts'
import {Streams} from './streams.ts'
import {Shells} from './shell.ts'
import {Catalog} from './catalog.ts'
import {LocalAudio} from '../../packages/engine/audio.mjs'
import {BrowserAssets} from './browser-assets.ts'
import {renderPage} from './render.ts'

const compress=promisify(gzip)
const seconds=86400*365
const csp="default-src 'self'; base-uri 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; connect-src 'self'; img-src 'self' data: blob:; media-src 'self' blob:; font-src 'self' data:; object-src 'none'; frame-src 'self' blob:; form-action 'self'; frame-ancestors 'self'"
function language(req:FastifyRequest):Language{
  const locale=req.cookies['buffalo.lang'] as Language
  if(languages.includes(locale))return locale
  const preferred=(req.headers['accept-language']||'zh-CN').split(',')[0]!.toLowerCase()
  if(/^zh-(?:tw|hk|mo|hant)/.test(preferred))return 'zh-Hant'
  return preferred.startsWith('zh')?'zh-Hans':'en'
}
function skin(req:FastifyRequest):Skin{
  const selected=req.cookies['buffalo.skin'] as Skin
  return skins.includes(selected)?selected:'universal'
}
function csrf(req:FastifyRequest,settings:Settings){
  const origin=req.headers.origin
  const same=req.headers['sec-fetch-site']==='same-origin'
  const expected=settings.publicOrigin||req.protocol+'://'+req.host
  if(req.headers['sec-fetch-site']==='cross-site'||
     (origin&&origin!==expected)||(!origin&&!same&&!req.headers.referer?.startsWith(expected+'/')))throw new Notice('forbidden',403)
}
function safeCookies(req:FastifyRequest){
  const cookies:Record<string,string>={}
  for(const name of ['nowbgmid','volume','bgmbrand','hotkeyon','gamevolume','dts_ui_mode']){
    const v=req.cookies[name]
    if(v&&/^[\w.-]{1,60}$/.test(v))cookies[name]=v
  }
  return cookies
}
function preferences(req:Request):Response{
  const cookies:Cookie[]=[]
  if(languages.includes(req.post.language as Language))cookies.push({name:'buffalo.lang',value:String(req.post.language),maxAge:seconds})
  if(skins.includes(req.post.skin as Skin))cookies.push({name:'buffalo.skin',value:String(req.post.skin),maxAge:seconds})
  if(!cookies.length)throw new Notice('invalid')
  return {...json({ok:true}),cookies}
}
async function respond(reply:FastifyReply,req:Request,result:Response){
  for(const c of result.cookies??[]){
    reply.setCookie(c.name,c.value,{path:'/',httpOnly:!!c.private,secure:req.secure,sameSite:'lax',maxAge:c.maxAge})
  }
  reply.code(result.status)
  reply.header('Cache-Control',result.cache?'private, max-age='+result.cache:'private, no-store')
  if(result.location)return reply.header('location',result.location).send()
  reply.type(result.type||'application/octet-stream')
  reply.header('Vary','Cookie, Accept-Encoding, Accept-Language')
  const data=result.data??''
  if(typeof data==='string'&&data.length>=1400&&/\bgzip\b/.test(reply.request.headers['accept-encoding']||'')){
    const compressed=await compress(data,{level:3})
    return reply.header('Content-Encoding','gzip').send(compressed)
  }
  return reply.send(typeof data==='string'?data:Buffer.from(data))
}
function admission(){
  const buckets=new Map<string,{count:number,until:number}>()
  let cleanup=0
  return (key:string,limit:number,duration:number)=>{
    const now=Date.now()
    if(now>cleanup){
      cleanup=now+60000
      for(const [id,b] of buckets)if(b.until<=now)buckets.delete(id)
    }
    const last=buckets.get(key)
    if(!last||last.until<=now)buckets.set(key,{count:1,until:now+duration})
    else if(++last.count>limit)throw new Notice('rate',429)
  }
}
async function body(req:FastifyRequest){
  const data=String(req.body??'')
  const ct=req.headers['content-type']||''
  if(/^multipart\/form-data/i.test(ct)){
    const result=new URLSearchParams()
    const parsed=await new globalThis.Response(data,{headers:{'content-type':ct}}).formData()
    for(const [k,v] of parsed.entries()){
      if(typeof v!=='string')throw new Notice('field_value')
      result.append(k,v)
    }
    return {post:parseFields(result.toString())}
  }
  if(/^application\/json/i.test(ct)){
    return {post:{},raw:data}
  }
  return {post:parseFields(data)}
}
export async function server(settings:Settings,client:Gateway){
  const fast=Fastify({logger:{level:settings.logLevel},logController:new Fastify.LogController({disableRequestLogging:true}),
    trustProxy:settings.trustProxy.length?settings.trustProxy:false,
    requestTimeout:45000,connectionTimeout:55000,bodyLimit:1024*1024,
    exposeHeadRoutes:false,routerOptions:{maxParamLength:768}})
  const streams=new Streams(),limit=admission(),shells=new Shells(settings.root)
  let catalog=new Catalog(settings.root)
  let web=new BrowserAssets(settings.root,catalog)
  const base=path.join(settings.root,'public')
  const assets=new Set<string>(JSON.parse(fs.readFileSync(path.join(settings.root,'resources/static.json'),'utf8')))
  for(const name of new LocalAudio(settings.root).files)assets.add(name)
  await fast.register(cookie)
  await fast.register(serving,{root:base,serve:false,dotfiles:'deny',maxAge:'7d',index:false,redirect:false})
  fast.removeContentTypeParser('application/json')
  fast.addContentTypeParser(['application/x-www-form-urlencoded','multipart/form-data','application/json'],{parseAs:'string'},(_req,buf,done)=>done(null,buf))
  fast.addHook('onRequest',(r,reply,next)=>{
    reply.header('X-Content-Type-Options','nosniff')
    reply.header('Referrer-Policy','same-origin')
    reply.header('Cross-Origin-Resource-Policy','same-origin')
    reply.header('Content-Security-Policy',csp)
    next()
  })
  fast.get('/health/live',async()=>({ok:true}))
  fast.get('/health/ready',async(_req,reply)=>reply.code(client.ready?200:503).send({ready:client.ready}))
  fast.setErrorHandler((err,request,reply)=>{
    const code=typeof err==='object'&&err&&'statusCode' in err?Number(err.statusCode):500
    if(code>=500)fast.log.error({requestId:request.id},'Server error')
    reply.code(code>=400&&code<600?code:500).send({error:code<500?'Invalid request':'Server error',id:request.id})
  })
  const dispatch=async(r:FastifyRequest,reply:FastifyReply)=>{
    const cut=r.url.indexOf('?')
    const pathname=(cut<0?r.url:r.url.slice(0,cut)).slice(1)
    let target:string
    try{target=decodeURIComponent(pathname)}catch{return reply.code(400).send()}
    if(/[\\\u0000-\u001f]/.test(target)||target.split('/').some(s=>s.startsWith('.')))return reply.code(400).send()
    if(r.method!=='POST'&&target==='gamedata/paperdoll/catalog.json'){
      return reply.header('Cache-Control','private, no-store').type('application/json; charset=utf-8').send(catalog.appearance[language(r)])
    }
    if(r.method!=='POST'&&(assets.has(target)||/^shell\/[\w./-]+\.(?:js|css|svg|webp|woff2|png)$/.test(target))){
      if(/\.(?:css|js)$/.test(target))return web.send(target,language(r),r,reply)
      return reply.sendFile(target)
    }
    const screen=target===''?'index':target==='studio/'?'studio':target.replace(/\.php$/,'')
    const req:Request={
      page:screen,method:r.method==='POST'?'POST':'GET',get:{},post:{},ip:r.ip,userAgent:(r.headers['user-agent']||'').slice(0,600),
      secure:r.protocol==='https'||settings.publicOrigin?.startsWith('https:')===true,
      cookies:safeCookies(r),session:r.cookies[cookieName],language:language(r),skin:skin(r)
    }
    try{
      if(!/^(?:\w+|v1\/[\w/-]+|gamedata\/(?:bak|city_cache)\/[\w.-]+)$/.test(screen))throw new Notice('missing',404)
      limit(r.ip,420,10000)
      req.get=cut<0?{}:parseFields(r.url.slice(cut+1))
      if(req.method==='POST'){
        csrf(r,settings)
        if(['login','register'].includes(screen))limit('accounts:'+r.ip,25,60000)
        Object.assign(req,await body(r))
        if(screen==='v1/preferences')return respond(reply,req,preferences(req))
        const operation=r.headers['x-dts-request']
        if(typeof operation==='string')req.nonce=operation
      }else if(screen==='login'&&req.get.mode==='quit'){
        if(r.headers['sec-fetch-site']!=='same-origin')throw new Notice('forbidden',403)
      }
      if(screen==='studio'&&req.method==='GET')return respond(reply,req,shells.page(req,'studio','studio'))
      if(screen==='record'&&req.method==='GET')return respond(reply,req,shells.page(req,'archive','replay'))
      if(screen==='v1/events'){
        const res=await client.handle({...req,page:'v1/me',method:'GET',post:{},get:{}})
        const who=typeof res.data==='string'&&res.status===200?JSON.parse(res.data).user:null
        if(!who)throw new Notice('session',401)
        reply.hijack()
        streams.subscribe(reply.raw,who.room,who.round)
        return reply
      }
      if(screen==='v1/preferences')return respond(reply,req,json({language:req.language,skin:req.skin}))
      if(req.get.ui_mode==='mobile'||req.get.ui_mode==='desktop'){
        const choice=req.get.ui_mode==='mobile'?'mobile':'classic'
        return respond(reply,req,{...go('/'+pathname),cookies:[{name:'buffalo.skin',value:choice,maxAge:seconds}]})
      }
      const result=await client.handle(req)
      if(result.reload){
        const updated=new Catalog(settings.root)
        web=new BrowserAssets(settings.root,updated)
        catalog=updated
      }
      if(result.audience)streams.publish(result.audience)
      if(screen==='admin'&&req.method==='GET'&&result.status===200)return respond(reply,req,shells.page(req,'admin','admin'))
      if(screen==='v1/admin/files')return respond(reply,req,result)
      const page=renderPage(req,catalog.response(req,result))
      if(page.type?.startsWith('text/html')&&typeof page.data==='string')page.data=web.pack(req,page.data)
      return respond(reply,req,page)
    }catch(error){
      if(!(error instanceof Notice))throw error
      return respond(reply,req,failure(req,error,catalog))
    }
  }
  fast.route({method:['GET','POST','HEAD'],url:'/',handler:dispatch})
  fast.route({method:['GET','POST','HEAD'],url:'/*',handler:dispatch})
  fast.addHook('preClose',async()=>streams.close())
  fast.addHook('onClose',async()=>client.close())
  return fast
}
