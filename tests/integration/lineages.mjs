import assert from 'node:assert/strict'
import {players} from './players.mjs'
import {inventory,token,contents} from './solo.mjs'

const restricted=['i00429','i00431','i00458','i00460','i00405','i00205','i00200','i00409','i00410','i01065','i01329','i02254']
const denied='IsQuestItem QuestID quest quest_id sendo bound'.split(' ')
const locales=['en','zh-Hans','zh-Hant']
const product=(id,k='Y',e=90,s='1',para='')=>[token(id),k,e,s,'',para]
const pad=(items)=>inventory(Object.fromEntries(items.map((item,k)=>[1+k,item])))
const taken=p=>JSON.parse(p.clbpara).fish_moves

export const lineages=(database,log=()=>{})=>players(database,async t=>{
  const {users:[fairy,dragon,fish],cmd,send,enter,player,row,restart}=t
  const set=(query,...args)=>t.world.store.turn(({view})=>view.write(query,...args))
  const ready=(name,data)=>set('UPDATE bra_players SET '+Object.keys(data).map(key=>key+'=?').join(',')+
    ' WHERE type=0 AND name=?',...Object.values(data),name)
  let now=Date.now(),actions=0
  const clock=()=>{
    const next=t.world.arena.request.bind(t.world.arena)
    t.world.arena.request=(view,input)=>{
      if(input.page==='command')input={...input,now:now+=5100,seed:327+actions++}
      return next(view,input)
    }
  }
  const act=async(who,command,fields={},options={})=>{
    const language=options.language||'en'
    const result=await cmd(who,command,fields,{...options,language})
    const note=(result.innerHTML.log??'').replace(/<[^>]+>/g,' ')
    assert.doesNotMatch(note,/[⟦⟧⟬⟭⟪⟫]/)
    if(language==='en')assert.doesNotMatch(note,/\p{Script=Han}/u)
    log(who,command,Object.values(fields)[0],note.slice(0,89))
    return result
  }
  clock()
  await set('UPDATE bra_users SET talentdata=?','{"unlocked_races":[0,2,3,4]}')
  for(const [k,user] of [fairy,dragon,fish].entries()){
    const race=String(k+2)
    await enter(user,{race})
    assert.equal((await player(user)).race,race)
  }
  const wings=(await player(fairy)).arb
  assert.match(wings,/^⟦m00010⟧⟦m0001[1-5]⟧$/)
  const jacket=product('i02635','DB',70,'20')
  await ready(fairy,pad([jacket]))
  await act(fairy,'offarb',{mode:'itemmain'})
  await act(fairy,'itm1')
  const kept=await player(fairy)
  assert.deepEqual([kept.arb,kept.arbe,kept.arbs],[wings,50,'∞'])
  assert.deepEqual([kept.itm1,kept.itms1],[jacket[0],jacket[3]])
  for(const language of locales){
    const who=await send(fairy,'game',null,{language})
    assert.ok(who.includes(t.world.catalog.render(wings,language)))
    assert.ok(!who.includes('name="sell_slot"'))
  }

  const sell=(slot,options={})=>act(dragon,'race_sell',{sell_slot:String(slot)},options)
  const normal='i00600'
  await ready(dragon,{money:200,...pad([
    product(normal,'Y',40,'6'),product(normal,'Y',5,'101'),product(normal,'Y',9,'∞'),
    product(normal,'Y',500,'99'),product(normal,'Q'),product(normal,'ticket')
  ])})
  const selling=await send(dragon,'game')
  assert.ok(selling.includes('name="sell_slot"'))
  const first=()=>sell(1,{nonce:'sell_one_stack_001'})
  const result=await Promise.all([first(),first()])
  assert.deepEqual(result[0],result[1])
  let cash=200+480
  assert.equal((await player(dragon)).money,cash)
  for(const [n,earned] of [[2,1000],[3,18],[4,20000],[5,0],[6,0],[0,0],[7,0]]){
    await sell(n,{language:locales[n%3]})
    const p=await player(dragon)
    cash+=earned
    assert.equal(p.money,cash)
    if(n>0&&n<=6)assert.equal(!p['itm'+n],!!earned)
  }
  for(const group of [restricted.slice(0,6).map(id=>product(id)),restricted.slice(6).map(id=>product(id)),
    denied.map(k=>product(normal,'Y',90,'1',JSON.stringify({[k]:1}))) ]){
    await ready(dragon,pad(group))
    const bag=contents(await player(dragon))
    for(let i=1;i<=group.length;i++)await sell(i,{language:locales[i%3]})
    const p=await player(dragon)
    assert.equal(p.money,cash)
    assert.deepEqual(contents(p),bag)
  }
  await restart()
  clock()
  assert.equal((await player(dragon)).money,cash)

  // Reserve two otherwise ordinary streets in this scratch round so no
  // encounter, trap or found item interrupts the sequence of moves.
  await set('UPDATE bra_game SET weather=0 WHERE groomid=0')
  await set('UPDATE bra_players SET pls=8 WHERE pls IN (1,2)')
  await set('UPDATE bra_mapitem SET pls=8 WHERE pls IN (1,2)')
  await set('UPDATE bra_maptrap SET pls=8 WHERE pls IN (1,2)')
  await ready(fish,{pls:3,pgroup:0,action:'',bid:0,state:0,pose:0,tactic:0,inf:'',sp:400,msp:400})
  const moves=[]
  const advance=async(destination,cost,expected)=>{
    const start=await player(fish)
    await act(fish,destination?'move':'search',destination?{moveto:String(destination)}:{})
    const p=await player(fish)
    moves.push(start.sp-p.sp)
    assert.equal(p.pls,destination||start.pls)
    assert.equal(start.sp-p.sp,cost)
    assert.equal(taken(p),expected)
  }
  for(const [i,cost] of [15,13,11,8,6,6].entries()){
    await advance(1+i%2,cost,Math.min(i+1,4))
    if(i===2){await restart();clock()}
  }
  await advance(0,15,undefined)
  await advance(1,15,1)
  assert.equal((await row('SELECT alivenum FROM bra_game WHERE groomid=0')).alivenum,3)
  // Common gear and a special item share a tile. The same object ID can
  // occur twice, with a different roll and serialized state on each copy.
  await ready(fish,{pls:3})
  await ready(dragon,{pls:2,pgroup:0,action:'',bid:0,state:0,pose:0,tactic:0,inf:'',sp:1800,msp:1800,...inventory()})
  const pool=[['i00588','WK'],['i00947','HH'],['i02635','DB'],['i00976','ER'],['i00588','WK']]
  for(const [i,[id,kind]] of pool.entries())await set(
    "INSERT INTO bra_mapitem(itm,itmk,itme,itms,itmsk,itmpara,pls) VALUES(?,?,?,'1','',?,2)",
    token(id),kind,50+i,JSON.stringify({serial:i+1}))
  const order=[]
  for(let i=0;i<60&&order.length<pool.length;i++){
    await act(dragon,'search',{},{language:locales[i%3]})
    const hand=await player(dragon)
    if(!hand.itm0)continue
    const serial=JSON.parse(hand.itmpara0).serial
    assert.ok(!order.includes(serial))
    assert.deepEqual([hand.itm0,hand.itmk0,hand.itme0],[token(pool[serial-1][0]),pool[serial-1][1],49+serial])
    order.push(serial)
    assert.equal((await row('SELECT count(*) AS n FROM bra_mapitem WHERE pls=2')).n,pool.length-order.length)
    if(order.length===2){await restart();clock()}
    await act(dragon,'itemget',{mode:'itemmain'})
    const carried=contents(await player(dragon)).slice(1)
    assert.ok(carried.some(slot=>slot[0]===hand.itm0&&JSON.parse(slot[5]).serial===serial))
  }
  assert.equal(order.length,pool.length)
  return {actions,moves,cash,locked:restricted.length+denied.length+2,wings,order}
})
