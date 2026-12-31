// Boot two passengers via room registration and the actual boarding queue.
import {World} from '../../apps/server/world.ts'
import {Catalog} from '../../apps/server/catalog.ts'
import {parseSettings} from '../../apps/server/config.ts'
import {randomBytes} from 'node:crypto'
import * as R from '../../packages/engine/values.mjs'
import assert from 'node:assert/strict'
const val=(s,k)=>s.split('name="'+k+'"')[1]?.match(/value="([^"]*)"/)?.[1]??''
const args=(html,name)=>Array.from(html.matchAll(new RegExp('data-el-command="elevator_'+name+'" data-el-args="([^"]+)"','g')),m=>
  JSON.parse(m[1].replace(/&quot;/g,'"').replace(/&amp;/g,'&')))
const name=uid=>['','','Carina','Don'][uid]
export async function withLift(database,{log=()=>{},inspect=()=>{}},play){
  const settings=parseSettings('.',{database,bots:false,founder:'Director',secret:randomBytes(42).toString('hex')})
  const catalog=new Catalog('.')
  let world=new World(settings)
  await world.store.open()
  assert.equal(await world.accounts.initialize(randomBytes(23).toString('hex')),true)
  await world.close()
  world=await new World(settings).open()
  const read=(sql,...params)=>world.store.turn(({view})=>view.read(sql,...params))
  const row=async(sql,...params)=>(await read(sql,...params))[0]
  const room=id=>row('SELECT * FROM bra_game WHERE groomid=?',id)
  const offset=world.arena.settings.utcOffsetMinutes*60
  const started=(await room(0)).starttime
  const stamp=seconds=>(started+seconds-offset)*1000
  let elapsed=0,commands=0,players
  const tick=async seconds=>{elapsed=seconds;await world.tick(stamp(elapsed))}
  const player=uid=>row('SELECT * FROM '+players+' WHERE type=0 AND name=?',name(uid))
  const merchant=()=>row('SELECT * FROM '+players+' WHERE type=98')
  const sstate=p=>JSON.parse(p.clbpara).elevator
  const stock=n=>JSON.parse(n.clbpara).stock
  const slotFor=(p,up=5)=>[1,2,3,4,5,6].find(n=>p['itms'+n]&&JSON.parse(p['itmpara'+n]||'{}')?.el_upgrade===up)
  async function run(uid,page,post,extra){
    return world.store.turn(({view})=>{
      const c=world.arena.request(view,{page,uid,post,now:stamp(elapsed),ip:'127.0.0.'+uid,seed:123,strict:true,skin:'universal'})
      if(extra)extra(c,view)
      return c
    },stamp(elapsed))
  }
  async function panel(uid,tag){
    const c=await run(uid,'game')
    const html=c.output
    assert.match(html,/data-el-csrf=/)
    if(tag){
      for(const lang of ['en','zh-Hans','zh-Hant']){
        const text=catalog.render(html,lang)
        assert.doesNotMatch(text,/[⟬⟭⟪⟫⟦⟧]/)
        const amounts=Array.from(text.matchAll(/<p>([^<>]+)<\/p><button type="button" data-el-command="elevator_buy"/g),m=>m[1])
        inspect(tag+'-'+lang,text)
        if(tag==='sale'){
          assert.ok(amounts.some(t=>t.includes('144')),amounts.join(','))
          assert.ok(amounts.some(t=>t.includes('28')),amounts.join(','))
        }
      }
    }
    return html
  }
  function button(html,cmd,test=()=>true){
    const value=args(html,cmd).find(test)
    assert.ok(value,cmd+' missing from '+Array.from(new Set(Array.from(html.matchAll(/data-el-command="elevator_(\w+)/g),m=>m[1]))).join(','))
    return value
  }
  async function act(uid,cmd,data={},repeated){
    elapsed+=2
    const p=await player(uid)
    const s=sstate(p)
    const post=repeated??{mode:'command',command:'elevator_'+cmd,el_seq:String(s.seq),el_pls:String(p.pls),el_csrf:s.csrf,el_args:JSON.stringify(data)}
    if(!repeated&&cmd==='move'){
      post.command='move'
      post.moveto=String(data.moveto)
      delete post.el_args
    }
    const res=await run(uid,'command',post)
    const response=JSON.parse(res.output)
    const after=await player(uid),next=sstate(after)
    const text=catalog.render(response.innerHTML?.log??'','en').replace(/<[^>]*>/g,' ').trim()
    log({uid,cmd,seq:next.seq,loc:after.pls,cash:after.money,hand:after.itmk0,info:text.slice(-104)})
    if(!repeated)assert.equal(+next.seq,+s.seq+1,cmd+' '+text.slice(-105))
    commands++
    const clean=lang=>catalog.render(response.innerHTML.log??'',lang).replace(/<br\s*\/?>/gi,'\n').replace(/<[^<>]+>/g,'').trim()
    return {after,post,clean,response}
  }
  try{
    await world.store.turn(({view})=>{
      for(const uid of [2,3])view.write('INSERT INTO bra_users(username,password,groupid,gender,nicksrev,credits,credits2,ip) VALUES(?,?,9,?,?,10000,10000,?)',
        name(uid),randomBytes(12).toString('hex'),'m','{"nicks":[0]}','127.0.0.'+uid)
    })
    const joined=await run(2,'index',{roomact:'create_ruleset',ruleset:'ELEVATOR'})
    assert.match(joined.output,/"url"/)
    const id=(await row('SELECT roomid FROM bra_users WHERE uid=2')).roomid
    players='bra_s'+id+'_players'
    await run(3,'index',{roomact:'join'+id})
    assert.equal((await row('SELECT roomid FROM bra_users WHERE uid=3')).roomid,id)
    for(let i=1;i<=5;i++)await tick(i)
    for(const uid of [2,3]){
      const html=(await run(uid,'valid')).output
      await run(uid,'valid',{el_join_token:val(html,'el_join_token'),el_club:uid===2?'4':'1'})
      const p=await player(uid)
      assert.equal(p?.money,300)
      assert.equal(p.itms1,'8')
      assert.equal(p.itms2,'8')
      assert.equal(p.weps,uid===2?'90':'60')
    }
    await act(2,'call')
    await act(3,'call')
    await tick(elapsed+2)
    for(const uid of [2,3]){
      const p=await player(uid)
      assert.equal(p.pls,9000,'Did not board the elevator')
      assert.ok(sstate(p).in)
    }
    const restart=async()=>{
      await world.close()
      world=await new World(settings).open()
    }
    const advance=seconds=>tick(elapsed+seconds)
    return await play({room,id,catalog,read,row,player,merchant,players,stock,slotFor,sstate,args,button,panel,act,run,restart,advance,
      get elapsed(){return elapsed},get commands(){return commands}})
  }finally{await world.close()}
}
