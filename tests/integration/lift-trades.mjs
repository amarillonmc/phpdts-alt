// Public room and command routes on a fresh PostgreSQL world, including a
// full process-state reload after the item enters the personal locker.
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
export async function liftTrades(database,{log=()=>{},inspect=()=>{}}={}){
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
    const res=await run(uid,'command',post)
    const response=JSON.parse(res.output)
    const after=await player(uid),next=sstate(after)
    const text=catalog.render(response.innerHTML?.log??'','en').replace(/<[^>]*>/g,' ').trim()
    if(!repeated&&cmd==='buy'&&uid===2){
      const clean=lang=>catalog.render(response.innerHTML.log,lang).replace(/<br\s*\/?>/gi,'\n').replace(/<[^<>]+>/g,'').trim()
      assert.equal(clean('en'),'You received Old Crowbar[+5].\nYou put Old Crowbar[+5] in your backpack.')
      assert.match(clean('zh-Hans'),/^获得了物品[^.]+\[\+5\]。\n将.+放入包裹。$/u)
      assert.match(clean('zh-Hant'),/^獲得了物品[^.]+\[\+5\]。\n將.+放入包裹。$/u)
    }
    log({uid,cmd,seq:next.seq,loc:after.pls,cash:after.money,hand:after.itmk0,info:text.slice(-104)})
    if(!repeated)assert.equal(+next.seq,+s.seq+1,cmd+' '+text.slice(-105))
    commands++
    return {after,post}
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
    const before=await panel(2,'initial')
    const index=stock(await merchant()).findIndex(r=>r.item.itmpara?.el_upgrade===5)
    assert.ok(index>=0)
    assert.equal(stock(await merchant())[index].price,180)
    const target=button(before,'buy',b=>+b.value===index)
    const tip=await act(2,'shop',{value:'tip'})
    assert.equal(tip.after.money,290)
    const sale=await panel(2,'sale')
    assert.deepEqual(button(sale,'buy',b=>+b.value===index),target)
    const purchase=await act(2,'buy',target)
    assert.equal(purchase.after.money,146)
    assert.equal(stock(await merchant())[index].count,0)
    assert.ok(!sstate(purchase.after).discount)
    assert.equal((await act(2,'buy',target,purchase.post)).after.money,146)
    assert.equal((await act(3,'buy',target)).after.money,300)
    const slot=slotFor(purchase.after)
    assert.ok(slot,'Purchase missing from backpack')
    const stored=await act(2,'store',button(await panel(2),'store',b=>+b.slot===slot))
    assert.ok(!slotFor(stored.after))
    assert.equal(sstate(stored.after).box[0].itmpara.el_upgrade,5)
    await world.close()
    world=await new World(settings).open()
    const off=await panel(2,'restart')
    const took=await act(2,'withdraw',button(off,'withdraw'))
    const pos=slotFor(took.after)
    assert.ok(pos)
    const buyer=await player(3)
    const batch=await act(2,'offer',{...button(await panel(2),'offer',b=>+b.slot===pos),target:buyer.pid,price:'70'})
    assert.ok(!slotFor(batch.after))
    assert.equal(sstate(batch.after).trade.item.itmpara.el_upgrade,5)
    assert.equal((await player(3)).money,300)
    const accept=button(await panel(3,'offer'),'accept')
    const done=await act(3,'accept',accept)
    assert.equal(done.after.money,230)
    assert.equal((await player(2)).money,216)
    const dest=slotFor(done.after)
    assert.ok(dest)
    assert.equal((await act(3,'accept',accept)).after.money,230)
    assert.equal((await player(2)).money,216)
    assert.ok(!sstate(await player(2)).trade)
    await run(3,'game',null,c=>{
      const f=c.f
      const item=f.elevator_slot(R.from(done.after),dest)
      assert.equal(item.itmpara.el_upgrade,5)
      const fixture=R.temp(R.record())
      const plain=R.from({itm:'Old Crowbar [+5]',itmk:'WP',itme:120,itms:50,itmsk:'',itmpara:{}})
      const recipe=R.from({stuff1:{kind:'W',count:1},stuff2:{kind:'W',upgrade:5,count:1}})
      f.elevator_set_slot(fixture,1,plain)
      f.elevator_set_slot(fixture,2,plain)
      assert.equal(f.rr_materials(fixture.value,recipe),false)
      item.itm='Renamed'
      f.elevator_set_slot(fixture,1,item)
      assert.deepEqual(Object.entries(R.plain(f.rr_materials(fixture.value,recipe))),[['1',1],['2',1]])
      // Use a real room's round identifier and a deterministic combination of
      // rare optional modifiers. Neither the transient recipe nor the trial
      // backpack is written back to the world.
      const e=c.globals.gamevars.elevator
      const result=f.rr_generate_recipe('WK').result
      R.put(result,'itms','∞')
      R.put(recipe,'result',result)
      R.put(recipe,'extra',R.from({learnable:true,consume_recipe:false,materials:2}))
      R.put(c.globals.gamevars.rr_recipes,301,recipe)
      const craft=(token,slot=3)=>f.rr_craft(fixture,301,slot,token,e)
      const slot=n=>f.elevator_slot(fixture.value,n)
      R.put(fixture.value,'clbpara',R.from(JSON.parse(done.after.clbpara)))
      f.elevator_set_slot(fixture,3,f.rr_blueprint_item(301))
      const token=f.elevator_slot_token(fixture.value,3)
      assert.throws(()=>craft('wrong token'))
      assert.equal(slot(1).itm,'Renamed')
      assert.equal(slot(3).itmk,'R')
      craft(token)
      assert.equal(slot(1).itm,result.itm)
      assert.equal(slot(1).itms,'∞')
      assert.equal(slot(2).itms,0)
      assert.equal(slot(3).itmk,'R')
      assert.equal(fixture.value.clbpara.rr_learned_round,e.round)
      assert.equal(fixture.value.clbpara.rr_learned[301],1)
      f.elevator_set_slot(fixture,3)
      f.elevator_set_slot(fixture,1,item)
      f.elevator_set_slot(fixture,2,plain)
      craft('',-1)
      assert.equal(slot(1).itm,result.itm)
      assert.equal(slot(1).itms,'∞')
      assert.throws(()=>craft('',-1))
      f.elevator_set_slot(fixture,1,item)
      f.elevator_set_slot(fixture,2,plain)
      assert.throws(()=>f.rr_craft(fixture,301,-1,'',R.from({round:'different'})))
      assert.equal(slot(1).itm,'Renamed')
      R.put(recipe,'extra',R.from({learnable:false,consume_recipe:true,materials:2}))
      R.put(c.globals.gamevars.rr_recipes,302,recipe)
      f.elevator_set_slot(fixture,3,f.rr_blueprint_item(302,-1))
      f.rr_craft(fixture,302,3,f.elevator_slot_token(fixture.value,3),e)
      assert.equal(slot(1).itm,result.itm)
      assert.equal(slot(2).itms,0)
      assert.equal(slot(3).itms,0)
      assert.equal(fixture.value.clbpara.rr_learned[302],undefined)
    })
    log({room:id,commands,price:180,discount:144,transfer:70,grade:5})
    return {commands}
  }finally{await world.close()}
}
