// Real account sessions in an isolated database. Keep handling requests via
// the application boundary even when checking initial fixtures directly.
import {World} from '../../apps/server/world.ts'
import {parseSettings} from '../../apps/server/config.ts'
import {randomBytes} from 'node:crypto'
import assert from 'node:assert/strict'

export async function players(database,run,{users=['Amber','Birch','Coral'],founder='Director',prepare=()=>{}}={}){
  const settings=parseSettings('.',{database,bots:false,founder,secret:randomBytes(42).toString('hex')})
  const password=randomBytes(16).toString('hex')
  const sessions=new Map()
  let world=new World(settings)
  await world.store.open()
  try{await world.accounts.initialize(password)}finally{await world.close()}
  const open=async()=>{
    world=new World(settings)
    prepare(world)
    await world.open()
  }
  const restart=async()=>{
    await world.close()
    await open()
  }
  await open()
  const row=(sql,...args)=>world.store.turn(({view})=>view.read(sql,...args)[0])
  const player=actor=>row('SELECT * FROM bra_players WHERE type=0 AND name=?',actor)
  async function send(actor,page,post,options={}){
    const ip='127.0.0.'+(users.indexOf(actor)+2)
    const req={page,method:post?'POST':'GET',post:post??{},get:{},cookies:{},ip,userAgent:'test',secure:false,
      skin:'universal',language:'en',session:sessions.get(actor),...options}
    const result=await world.handle(req)
    for(const c of result.cookies??[])if(c.name==='buffalo.sid')sessions.set(actor,c.value)
    const response=world.catalog.response(req,result)
    assert.equal(result.status,options.expected??200,page+' '+actor+' '+result.status)
    if(Buffer.isBuffer(response.data))return response.data
    return response.type?.includes('application/json')?JSON.parse(response.data):String(response.data??'')
  }
  const cmd=(actor,command,post={},options)=>send(actor,'command',{mode:'command',command,...post},options)
  const enter=async(actor,post={})=>{
    await send(actor,'valid',{mode:'enter',race:'0',club:'0',gender:'m',icon:'1',nick:'0',motto:'',killmsg:'',lastword:'',...post})
    assert.ok(await player(actor),actor+' did not join')
    await cmd(actor,'end_dialogue')
  }
  try{
    await send(founder,'login',{username:founder,password},{expected:303})
    for(const actor of users)await send(actor,'register',{username:actor,npass:password,rnpass:password})
    const start=(await row('SELECT starttime FROM bra_game WHERE groomid=0')).starttime
    const base=1000*(start-world.arena.settings.utcOffsetMinutes*60)
    for(let i=1;i<=5;i++)await world.tick(base+i*1000)
    return await run({get world(){return world},founder,users,send,row,cmd,enter,player,restart})
  }finally{await world.close()}
}
