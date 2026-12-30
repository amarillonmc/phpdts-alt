import assert from 'node:assert/strict'
import {randomBytes} from 'node:crypto'
import {World} from '../../apps/server/world.ts'
import {parseSettings} from '../../apps/server/config.ts'
import {vals} from '../../packages/engine/values.mjs'
const ids=['i00765','i00767','i00768','i00624','i00625','i00626','i00628','i00629','i00627','i01546','i01547']
const ref=id=>'⟦'+id+'⟧'
const token=ids.map(ref)
const locales=['zh-Hans','zh-Hant','en']

export async function testLocations(database,log=()=>{}){
  const settings=parseSettings('.',{database,bots:false,founder:'Director',secret:randomBytes(42).toString('hex')})
  let world=new World(settings)
  await world.store.open()
  try{await world.accounts.initialize(randomBytes(23).toString('hex'))}finally{await world.close()}
  world=await new World(settings).open()
  const read=(sql,...args)=>world.store.turn(({view})=>view.read(sql,...args))
  const write=(sql,...args)=>world.store.turn(({view})=>{view.write(sql,...args)})
  try{
    const players=['Ray','Lan','Brick']
    const start=(await read('SELECT starttime FROM bra_game WHERE groomid=0'))[0].starttime
    const base=1000*(start-world.arena.settings.utcOffsetMinutes*60)
    for(let i=1;i<=5;i++)await world.tick(base+i*1000)
    let step=6
    function request(view,i,page,post){
      return world.arena.request(view,{page,post,now:base+1000*step++,uid:i+2,
        ip:'127.0.0.'+(i+2),strict:true,skin:'classic',seed:300+step,language:locales[i]})
    }
    const tick=()=>world.store.turn(({view})=>{
      const c=request(view,0,'game')
      c.include('include/game/aievent.func.php',c.globals,true)
      c.f.aievent(0)
      return [c.globals.validnum,c.globals.gamevars.sanmaact,c.globals.gamevars.sanmadead]
    })
    async function send(i,chatmsg,chattype='0'){
      await world.store.turn(({view})=>{request(view,i,'chat',{sendmode:'send',chatmsg,chattype,lastcid:0})})
    }
    const actor=()=>read("SELECT * FROM bra_players WHERE type=15 AND name='⟦n00031⟧'")
    const replies=()=>read("SELECT * FROM bra_chat WHERE type='2' AND msg LIKE '%⟦i%' ORDER BY cid")
    for(const [i,name] of players.entries()){
      await write('INSERT INTO bra_users(username,password,groupid,gender,nicksrev,credits,credits2,ip) VALUES(?,?,3,?,?,1000,1000,?)',
        name,randomBytes(12).toString('hex'),'m','{"nicks":[0]}','127.0.0.'+(i+2))
      await world.store.turn(({view})=>{
        request(view,i,'valid',{mode:'enter',race:'0',club:'0',gender:'m',icon:'1',nick:'0',motto:'',killmsg:'',lastword:''})
        request(view,i,'command',{mode:'command',command:'end_dialogue'})
      })
    }
    assert.ok((await read("SELECT hp FROM bra_players WHERE type=91 AND name='⟦n00161⟧'"))[0].hp>0)
    log('before',await tick())
    assert.equal((await actor()).length,0)
    await write("UPDATE bra_players SET hp=0 WHERE type=91 AND name='⟦n00161⟧'")
    log('after',await tick())
    assert.equal((await actor()).length,1)
    await send(2,'SANMA, give me a fishing rod.')
    await send(0,'亚由的半身像在哪里？')
    await send(2,'Where is Maria, Shizuru?')
    await send(0,'静流，月宫的半身像在哪？')
    await send(0,'静流，亚由的半身像在哪？')
    await send(1,'靜流，行軍靴在哪？','1')
    await tick()
    assert.equal((await replies()).length,0)
    await world.store.turn(({view})=>{
      for(const id of token){
        view.write('DELETE FROM bra_mapitem WHERE itm=?',id)
        for(const place of [1,1,3])view.write("INSERT INTO bra_mapitem(itm,itmk,itme,itms,pls) VALUES(?,'X',1,'1',?)",id,place)
      }
    })
    const messages=['静流，草帽、钓鱼竿、行军靴和亚由月宫在哪？','靜流，神尾觀鈴、古河渚、天澤鬱末、長森瑞佳位置？','Hi Shizuru, where are Natsume Rin, the aria and the refrain?']
    for(const [i,msg] of messages.entries())await send(i,msg)
    await send(2,'sanma_tk, where is the straw hat?')
    await tick()
    const rows=await replies()
    log('replies',rows.length,rows.slice(0,3).map(r=>world.catalog.render(r.msg,'en')))
    assert.equal(rows.length,token.length)
    for(const id of token){
      const hits=rows.filter(r=>r.msg.includes(id))
      assert.equal(hits.length,1,id)
      for(const locale of locales){
        const line=world.catalog.render(hits[0].msg,locale)
        assert.ok(line.includes(world.catalog.render(id,locale)),line)
        assert.doesNotMatch(line,/⟦|⟪|\[(?:plss|itm)\]/u)
        if(locale==='en'){
          assert.doesNotMatch(line,/\p{Script=Han}|》[a-zA-Z]|\bLocation\b/u)
          assert.match(line,/is at|can be found at|spotted/)
          // Both piles at place 1 must produce one location.
          assert.equal(line.split('Terminus').length,2,line)
          assert.equal(line.split('Snowtown').length,2,line)
        }
      }
    }
    const originals=await read("SELECT msg FROM bra_chat WHERE type='0'")
    for(const msg of messages)assert.ok(originals.some(r=>r.msg===msg))
    await tick()
    assert.equal((await replies()).length,token.length,'duplicate answers')
    await write('DELETE FROM bra_mapitem WHERE itm=?',token[1])
    await send(2,'Shizuru, where is the fishing rod?')
    await tick()
    const missing=(await replies()).at(-1)
    assert.ok(missing.cid>rows.at(-1).cid)
    assert.ok(missing.msg.includes(token[1]))
    assert.doesNotMatch(missing.msg,/\[unfound\]/)
    log('unfound',world.catalog.render(missing.msg,'en'))
    await write("UPDATE bra_players SET hp=0 WHERE type=15 AND name='⟦n00031⟧'")
    await send(1,'靜流，詠嘆調在哪？')
    const after=await tick()
    assert.equal(after[2],1)
    assert.equal((await replies()).length,token.length+1)
    for(const id of ids)for(const locale of locales){
      const msg='SANMA where '+world.catalog.render(ref(id),locale)
      assert.deepEqual(vals(world.arena.locations.match([{msg}])),[ref(id)])
    }
    const renamed=world.loadArena({file:'names/en/items.json',
      body:JSON.stringify(Object.fromEntries(ids.map((id,i)=>[id,'Switch '+i])))})
    for(const [i,id] of ids.entries())assert.deepEqual(vals(renamed.locations.match([{msg:'SANMA, where is Switch '+i+'?'}])),[ref(id)])
    return {answers:rows.length,languages:3}
  }finally{await world.close()}
}
