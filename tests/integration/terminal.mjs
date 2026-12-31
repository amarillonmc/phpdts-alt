import assert from 'node:assert/strict'
import {players} from './players.mjs'
import {inventory,token} from './solo.mjs'
const plain=s=>String(s??'').replace(/<[^>]*>/g,' ').replace(/\s+/g,' ').trim()
const grid=packet=>Array.from((packet.innerHTML.main??'').matchAll(/<tr\b[^>]*>([\s\S]*?)<\/tr>/gi),row=>
  Array.from(row[1].matchAll(/<t[hd]\b[^>]*>([\s\S]*?)<\/t[hd]>/gi),c=>plain(c[1])))
const detector=(code,charge,range='',kind='ER')=>[token(code),kind,charge,'1',range]
export const terminal=(database,log=()=>{})=>players(database,async t=>{
  const {users:[owner,ally,rival],player,cmd,enter,restart,row}=t
  const turn=fn=>t.world.store.turn(({view})=>fn(view))
  const edit=(sql,...args)=>turn(view=>view.write(sql,...args))
  const update=(name,data)=>edit('UPDATE bra_players SET '+Object.keys(data).map(k=>k+'=?').join(',')+
    ' WHERE type=0 AND name=?',...Object.values(data),name)
  const game=()=>row("SELECT * FROM bra_game WHERE groomid=0")
  const channels=async()=>JSON.parse((await game()).gamevars).api
  const actor=()=>player(owner)
  let presses=0,scans=0
  for(const name of t.users)await enter(name)
  const g=await game()
  const areas=g.arealist.split(',').map(Number)
  const blocked=areas[0]
  const [here,away]=areas.slice(g.areanum+1).filter(id=>id>0&&id<21)
  const setup={...inventory({
    1:detector('i00599',1),2:detector('i00976',4,'2'),3:[token('i00601'),'BR',2,'6',''],
    4:detector('i02408',1,'3','R'),5:[token('i00600'),'BE',2,'1',''],6:[token('i00406'),'Z',1,'1','6']
  }),club:0,pgroup:0,pls:here,action:'',bid:0,state:0,inf:'',horizon:0}
  await edit('UPDATE bra_game SET weather=0,hack=0 WHERE groomid=0')
  await update(owner,setup)
  await update(ally,{pls:here})
  await update(rival,{pls:away})
  async function send(command,post={},options={}){
    const packet=await cmd(owner,command,post,options)
    const msg=plain(packet.innerHTML.log)
    if(!options.language||options.language==='en')assert.doesNotMatch(msg,/\p{Script=Han}/u)
    assert.doesNotMatch(msg,/[⟪⟫⟦⟧⟬⟭]/)
    presses++
    log(presses,command,msg.slice(-192))
    return packet
  }
  async function scan(command,range,opts={}){
    const packet=await send(command,{},opts)
    const rows=grid(packet)
    log('scan',rows.length,'types',rows[0],'here',here,rows[here+1],'away',away,rows[away+1],'blocked',blocked,rows[blocked+1])
    assert.ok(rows.length>21)
    assert.equal(rows[0].length,(await actor()).horizon===1?4:8)
    if(!opts.language||opts.language==='en')assert.doesNotMatch(rows.flat().join(''),/\p{Script=Han}/u)
    assert.ok(rows[0].slice(1).every(Boolean))
    assert.equal(rows[1+here][1],'2')
    assert.equal(rows[1+away][1],range===2?'1':'？')
    if(!(await game()).hack)assert.ok(rows[1+blocked].slice(1).every(x=>x==='×'))
    else assert.ok(rows[1+blocked].slice(1).every(x=>x!=='×'))
    const expected=range>=2?/^(?:-|\d+)$/:/^？$/
    for(const cell of rows[1+away].slice(2))assert.match(cell,expected)
    assert.ok(packet.innerHTML.cmd.includes('id="zz"'))
    scans++
    return packet
  }
  await scan('itm1',0)
  assert.equal((await actor()).itme1,0)
  const empty=await send('itm1')
  assert.ok(!empty.innerHTML.main?.includes('class=nttx'))
  await scan('itm4',3,{language:'zh-Hant'})
  assert.equal((await actor()).itme4,0)
  await scan('itm2',2,{nonce:'radar_once_1001'})
  await scan('itm2',2,{nonce:'radar_once_1001'})
  assert.equal((await actor()).itme2,3)
  await send('itm5')
  assert.equal(Number((await actor()).itms5),1)
  for(const expected of [[2,3,5],[4,3,4],[5,3,3],[5,5,2],[5,5,2]]){
    await send('itm3')
    const p=await actor()
    assert.deepEqual([p.itme1,p.itme2,Number(p.itms3)],expected)
  }
  await update(owner,{horizon:1})
  await scan('itm2',2,{language:'zh-Hans'})
  await update(owner,{horizon:0})
  await send('consle_wthchange',{cwth:'7'})
  assert.equal((await game()).weather,0)
  await send('itm6')
  const state=JSON.parse((await actor()).clbpara)
  assert.equal(state.console,1)
  assert.equal(state.dialogue,'thiphase')
  assert.equal((await game()).hack,1)
  assert.equal((await game()).weather,6)
  assert.equal(await channels(),3)
  assert.equal((await actor()).itm6,'')
  await send('end_dialogue')
  await restart()
  assert.equal(JSON.parse((await actor()).clbpara).console,1)
  const guest=await cmd(rival,'consle_wthchange',{cwth:'7'})
  const authorized=await send('menu')
  for(const name of ['id="consle_search"','list="terminal-suggestions"']){
    assert.ok(authorized.innerHTML.cmd.includes(name))
    assert.ok(!guest.innerHTML.cmd.includes(name))
  }
  assert.ok(!authorized.innerHTML.cmd.includes('<datalist'))
  await t.send(rival,'v1/terminal',undefined,{get:{uid:String((await actor()).uid)},expected:404})
  await t.send(owner,'v1/terminal',{},{expected:405})
  const choices=await t.send(owner,'v1/terminal')
  assert.ok(choices.includes('Wide-Area Life Detector'))
  assert.ok(choices.length>1900)
  assert.ok(!choices.includes(rival))
  assert.equal(await channels(),3)
  log('commands, characters',{unlocked:authorized.innerHTML.cmd.length,other:guest.innerHTML.cmd.length,list:choices.length})
  assert.equal((await game()).weather,6)
  const find=(kind,csnm,cstype=0,options)=>send('consle_search',{csc:'csearch'+kind,csnm,cstype:String(cstype)},options)
  await find(2,'NoSuchPlayer')
  await send('consle_wthchange',{cwth:'99'})
  await send('consle_wthchange',{cwth:'18'})
  assert.equal(await channels(),3)
  assert.equal((await game()).weather,6)
  const target=await find(2,rival)
  assert.ok(target.innerHTML.log.includes(rival))
  assert.equal(await channels(),2)
  await edit("INSERT INTO bra_mapitem (itm,itmk,itme,itms,pls) VALUES(?,'ER',1,'1',?)",token('i00976'),here)
  const wide=t.world.catalog.render(token('i00976'),'en')
  assert.ok(wide.length>20)
  const inventorySearch=await find(0,wide)
  assert.ok(inventorySearch.innerHTML.log.includes(wide))
  assert.equal(await channels(),1)
  await send('consle_wthchange',{cwth:'8'})
  assert.equal((await game()).weather,8)
  assert.equal(await channels(),0)
  await send('consle_wthchange',{cwth:'2'})
  assert.equal((await game()).weather,8)
  await scan('consle_radar',2)
  await edit('UPDATE bra_game SET hack=0 WHERE groomid=0')
  await send('consle_areactrl0')
  assert.equal((await game()).hack,1)
  await send('consle_areactrl0')
  assert.equal((await game()).hack,1)
  assert.equal(await channels(),0)
  const deadline=(await game()).areatime
  await send('consle_areactrl1')
  assert.equal((await game()).areatime,deadline)
  assert.equal((await row("SELECT COUNT(*) AS n FROM bra_newsinfo WHERE news='csl_hack'")).n,1)
  await edit('UPDATE bra_game SET gamevars=? WHERE groomid=0',JSON.stringify({...JSON.parse((await game()).gamevars),api:1}))
  await send('consle_areactrl1')
  assert.ok((await game()).areatime<deadline)
  // The baseline requires a channel here but does not decrement it.
  assert.equal(await channels(),1)
  return {presses,scans,longName:wide.length}
})
