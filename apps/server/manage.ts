import fs from 'node:fs'
import path from 'node:path'
import {randomBytes} from 'node:crypto'
import {Writable} from 'node:stream'
import {createInterface} from 'node:readline/promises'
import {z} from 'zod'
import {configPath,parseSettings,readSettings,type Settings} from './config.ts'
import {checkName,checkPassword} from './identity.ts'
import {World} from './world.ts'
import {allTranslations,toJson,TranslationProblem} from './translations.ts'
import {Notice} from './contracts.ts'

class Problem extends Error{}
const usage='Usage: manage.mjs setup [--stdin] | check | health | terms export|check|apply FILE'
const setupSchema=z.object({
  publicOrigin:z.string().optional(),port:z.number().int().optional(),
  database:z.object({host:z.string().default('127.0.0.1'),port:z.number().int().default(5432),
    database:z.string(),user:z.string(),password:z.string(),ssl:z.boolean().default(false)}).strict(),
  founder:z.string(),password:z.string().min(1),registration:z.boolean().optional()
}).strict()
async function answers(){
  if(process.argv[3]==='--stdin'){
    let text=''
    process.stdin.setEncoding('utf8')
    for await(const chunk of process.stdin){
      text+=chunk
      if(text.length>16384)throw new Problem('Setup input too large.')
    }
    try{return JSON.parse(text.replace(/^\uFEFF/,''))}
    catch{throw new Problem('Invalid UTF-8 JSON.')}
  }
  if(!process.stdin.isTTY)throw new Problem('Use a terminal or supply JSON through setup --stdin.')
  console.log('\n常磐大逃杀 BUFFALO  /  首次安装\n请使用已建好的空数据库及其所有者账号。按回车可接受方括号中的默认值。')
  let hidden=false
  const output=new Writable({write(chunk,_encoding,done){
    if(hidden)done()
    else process.stdout.write(chunk,done)
  }})
  const rl=createInterface({input:process.stdin,output,terminal:true,historySize:0})
  rl.on('SIGINT',()=>{rl.close();process.exit(130)})
  const ask=async(prompt:string,initial='')=>(await rl.question(prompt+(initial?' ['+initial+']':'')+' > ')).trim()||initial
  const secret=async(prompt:string)=>{
    process.stdout.write(prompt+'（不回显） > ')
    hidden=true
    try{return await rl.question('')}
    finally{hidden=false;process.stdout.write('\n')}
  }
  try{
    const host=await ask('PostgreSQL 地址','127.0.0.1')
    const dbPort=Number(await ask('数据库端口','5432'))
    const database=await ask('数据库名','buffalo')
    const user=await ask('数据库用户名','buffalo')
    const password=await secret('数据库密码')
    const ssl=(await ask('数据库连接启用证书校验的 TLS？ y/n','n')).toLowerCase()==='y'
    const port=Number(await ask('游戏端口（仅监听本机）','3300'))
    const publicOrigin=(await ask('对外站点地址（如 https://game.example.org，本机试玩直接回车）'))||undefined
    const founder=await ask('初始管理员游戏账号（1–15 字符）','Director')
    const admin=await secret('管理员密码（至少 8 字符）')
    checkPassword(admin,await secret('请重新输入管理员密码'))
    const registration=(await ask('允许公开注册？ y/n','y')).toLowerCase()==='y'
    return {port,publicOrigin,founder,password:admin,database:{host,port:dbPort,database,user,password,ssl},registration}
  }finally{rl.close()}
}
const exists='已有站点配置，未做更改。请直接启动，或使用 check 检查。'
async function setup(){
  const target=configPath()
  if(fs.existsSync(target))throw new Problem(exists)
  const {password,...data}=setupSchema.parse(await answers())
  const founder=checkName(data.founder)
  checkPassword(password,password)
  const settings=parseSettings(process.cwd(),{...data,founder,secret:randomBytes(48).toString('base64url'),
    trustProxy:data.publicOrigin?['127.0.0.1','::1']:[]})
  const {root,...config}=settings
  const world=new World(settings)
  await world.store.open()
  try{
    const {rows:[db]}=await world.store.pool.query('SHOW server_encoding')
    if(db.server_encoding!=='UTF8')throw new Problem('PostgreSQL 必须使用 UTF8。')
    const account=await world.store.db.selectFrom('buffalo.credentials').select('uid').limit(1).executeTakeFirst()
    if(account||world.store.revision!==0)throw new Problem('数据库已有游戏数据。请使用原 private/site.json 或指定新库。')
    fs.mkdirSync(path.dirname(target),{recursive:true,mode:0o700})
    const fd=fs.openSync(target,'wx',0o600)
    try{
      fs.writeFileSync(fd,JSON.stringify(config,null,2)+'\n')
      fs.fsyncSync(fd)
    }finally{fs.closeSync(fd)}
    // The configuration is durable before account creation. A transaction whose
    // outcome is unknown must never cause us to overwrite an existing secret.
    try{
      if(!await world.accounts.initialize(password))throw new Problem('管理员已存在。')
    }catch(error){
      if(world.store.healthy&&world.store.revision===0)fs.unlinkSync(target)
      throw error
    }
    await world.accounts.checkFounder()
    console.log('安装完成。管理员已创建，启动服务后请访问 '+address(settings))
  }finally{await world.close()}
}
function address(s:Settings){return s.publicOrigin||'http://127.0.0.1:'+s.port}
async function check(){
  const s=readSettings()
  const w=new World(s)
  await w.store.open()
  try{
    await w.accounts.checkFounder()
    const {rows:[db]}=await w.store.pool.query('SELECT current_setting($1) AS encoding,current_setting($2) AS version',['server_encoding','server_version'])
    if(db.encoding!=='UTF8')throw new Problem('PostgreSQL 必须使用 UTF8。')
    console.log(`Node ${process.version} • PostgreSQL ${db.version} ${db.encoding} • revision ${w.store.revision}`)
    console.log('已检查资源、站点配置和管理员账号。启动后访问 '+address(s))
  }finally{await w.close()}
}
async function health(){
  const s=readSettings()
  const r=await fetch('http://127.0.0.1:'+s.port+'/health/ready',{signal:AbortSignal.timeout(4000)})
  if(!r.ok||!(await r.json() as {ready:boolean}).ready)throw new Problem('服务尚未就绪。')
  console.log('BUFFALO ready • '+address(s))
}
async function terms(){
  const mode=process.argv[3],file=process.argv[4]
  if(!file||!['export','check','apply'].includes(mode)||!file.toLowerCase().endsWith('.json'))throw new Problem(usage)
  if(mode==='export'){
    const {pack}=allTranslations(process.cwd())
    if(fs.existsSync(file))throw new Problem('导出文件已存在，请换一个新文件名。')
    fs.writeFileSync(file,toJson(pack),{flag:'wx',flush:true,mode:0o600})
    console.log('已导出 '+pack.rows.length+' 条三语文字。')
    return
  }
  if(!fs.existsSync(file)||fs.statSync(file).size>64*1024*1024)throw new Problem('修订文件不存在或超过 64 MiB。')
  let input:unknown
  try{input=JSON.parse(fs.readFileSync(file,'utf8').replace(/^\uFEFF/,''))}
  catch{throw new Problem('无法读取修订文件，请提供 UTF-8 JSON。')}
  const prepare=()=>{
    const result=allTranslations(process.cwd()).plan(input)
    console.log(`已检查 ${result.checked} 条，修订 ${result.count} 条，涉及 ${result.changes.length} 个文件。`)
    return result.changes
  }
  if(mode==='check'){prepare();return}
  const world=new World(readSettings())
  await world.store.open()
  try{
    await world.content.recover()
    const uid=await world.accounts.checkFounder()
    const changes=prepare()
    if(changes.length){
      await world.store.turn(turn=>world.content.stageTranslations(turn,uid,world.catalog,changes))
      console.log('修订已发布。请在启动前核对资源文件。')
    }
  }finally{await world.close()}
}
function explain(e:unknown){
  if(e instanceof Problem||e instanceof TranslationProblem)return e.message
  if(e instanceof Notice&&e.message==='conflict')return '文件在发布期间发生变化，已保留外部修改，请重新导出核对。'
  if(e instanceof z.ZodError)return '请检查输入字段 '+e.issues.map(i=>i.path.join('.')+' '+i.code).join(', ')
  if(e instanceof Notice)return ({bad_name:'管理员名称不符合规则，请勿使用空格或特殊符号。',bad_password:'密码需至少 8 字符且不超过 256 字节。',password_mismatch:'两次密码不同。'} as Record<string,string>)[e.message]||'请检查输入。'
  const err=e as {code?:string,cause?:{code?:string},message?:string}
  const code=err.code||err.cause?.code||''
  const errors:Record<string,string>={EEXIST:exists,ECONNREFUSED:'目标端口未监听，请检查服务器及端口。',ENOTFOUND:'找不到数据库主机。',EACCES:'当前账号没有目录权限。',EPERM:'当前账号没有文件权限。','28P01':'数据库用户名或密码不正确。','3D000':'请先创建目标数据库。','42501':'数据库用户缺少权限，请使用数据库所有者。'}
  if(errors[code])return errors[code]
  if(/^Another BUFFALO/.test(err.message||''))return '已有实例占用数据库，请先停服。运行中检查请使用 health。'
  if(/origin/i.test(err.message||''))return '站点地址只能包括 HTTP(S) 协议、域名和端口。'
  return '请检查配置、数据库、管理员和资源文件。'+(/^[A-Z\d_]{1,30}$/.test(code)?' ('+code+')':'')
}
try{
  switch(process.argv[2]){
    case 'setup':await setup();break
    case 'check':await check();break
    case 'health':await health();break
    case 'terms':await terms();break
    default:throw new Problem(usage)
  }
}catch(e){console.error(explain(e));process.exitCode=1}
