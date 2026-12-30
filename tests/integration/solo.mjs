// Empty test database, real room, registration, command and PostgreSQL state.
// Setup can arrange a rare branch by editing just the given player's row.
import {World,putResources} from '../../apps/server/world.ts'
import {parseSettings} from '../../apps/server/config.ts'
import {randomBytes} from 'node:crypto'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'

const schema=JSON.parse(readFileSync('packages/storage/tables.json','utf8')).players.columns
export const token=id=>'⟦'+id+'⟧'
export const inventory=(items={})=>Object.fromEntries(Array.from({length:7},(_,i)=>
  ['itm','itmk','itme','itms','itmsk','itmpara'].map((col,n)=>[col+i,items[i]?.[n]??schema[col+i][1]])).flat())
export const contents=p=>Array.from({length:7},(_,i)=>['itm','itmk','itme','itms','itmsk','itmpara'].map(col=>p[col+i]))
export async function playSolo(database,run,{name='Adventurer',club='0',skin='classic'}={}){
  const settings=parseSettings('.',{database,bots:false,founder:'Director',secret:randomBytes(42).toString('hex')})
  let world=new World(settings)
  await world.store.open()
  try{await world.accounts.initialize(randomBytes(23).toString('hex'))}finally{await world.close()}
  world=await new World(settings).open()
  const row=(sql,...args)=>world.store.turn(({view})=>view.read(sql,...args)[0])
  try{
    const start=(await row('SELECT starttime FROM bra_game WHERE groomid=0')).starttime
    const base=1000*(start-world.arena.settings.utcOffsetMinutes*60)
    for(let i=1;i<=5;i++)await world.tick(base+i*1000)
    await world.store.turn(({view})=>view.write(
      'INSERT INTO bra_users(username,password,groupid,gender,nicksrev,credits,credits2,ip) VALUES(?,?,3,?,?,1000,1000,?)',
      name,randomBytes(12).toString('hex'),'m','{"nicks":[0]}','127.0.0.2'))
    const player=()=>row("SELECT * FROM bra_players WHERE type=0 AND name=?",name)
    let stamp=base+6000
    const visit=(page,post,options={})=>world.store.turn(turn=>{
      const ctx=world.arena.request(turn.view,{
        page,uid:2,post,now:stamp,ip:'127.0.0.2',strict:true,skin,seed:454,language:'en',...options
      })
      putResources(ctx,turn,world.arena)
      return ctx
    },stamp)
    const cmd=(post,options)=>visit('command',post,options)
    await visit('valid',{mode:'enter',race:'0',club,gender:'m',icon:'1',nick:'0',motto:'',killmsg:'',lastword:''})
    await cmd({mode:'command',command:'end_dialogue'})
    const initial=await player()
    assert.ok(initial)
    const arrange=async(data)=>{
      assert.ok(Object.keys(data).length>0)
      for(const field of Object.keys(data))assert.ok(Object.hasOwn(schema,field)&&field!=='pid')
      return world.store.turn(({view})=>view.write('UPDATE bra_players SET '+
        Object.keys(data).map(field=>field+'=?').join(',')+' WHERE pid=?',...Object.values(data),initial.pid))
    }
    const advance=(ms=2000)=>stamp+=ms
    const restart=async()=>{
      await world.close()
      world=await new World(settings).open()
      return player()
    }
    const render=(text,language='en')=>world.catalog.render(text,language)
    const text=(ctx,lang='en')=>render(String(ctx.globals.log||''),lang).replace(/<[^>]*?>/g,' ').replace(/\s+/g,' ').trim()
    return await run({get world(){return world},get stamp(){return stamp},initial,player,arrange,visit,cmd,row,advance,restart,render,text})
  }finally{await world.close()}
}
