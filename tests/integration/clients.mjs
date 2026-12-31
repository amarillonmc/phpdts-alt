// Mobile client and external bot views use the exact same actor, effects
// and permission checks as the browser. Inspect only controlled fixtures.
import assert from 'node:assert/strict'
import {players} from './players.mjs'
import {inventory,token} from './solo.mjs'
const locales=['en','zh-Hans','zh-Hant']
const jsonView={get:{is_new:'1'}}
const keys=/^(password|pass|ip|userip|sidkey|credentials|teamPass|authkey|encryption)$/i
const guard=data=>{
  const check=obj=>{
    for(const [key,value] of Object.entries(obj)){
      assert.doesNotMatch(key,keys)
      if(value&&typeof value==='object')check(value)
    }
  }
  check(data)
  assert.doesNotMatch(JSON.stringify(data),/[⟪⟦⟬]/)
}
export const clients=(database,log=()=>{})=>players(database,async t=>{
  const {users:[owner,rival],send,row,cmd,enter,player}=t
  const arrange=(name,values)=>t.world.store.turn(({view})=>view.write(
    'UPDATE bra_players SET '+Object.keys(values).map(k=>k+'=?').join(',')+
    ' WHERE type=0 AND name=?',...Object.values(values),name))
  const list=async()=>((await send(owner,'v1/replays')).list)
  const frameCount=async()=>Number((await list())[0]?.frames??0)
  const inspect=(data,language='en')=>{
    assert.equal(data.page,'game',typeof data==='string'?data.slice(0,82):'no state')
    const {playerState:p,searchState:s}=data
    assert.equal(p.playerInfo.name,owner)
    guard(data)
    if(language==='en'){
      const chinese=JSON.stringify(data).match(/.{0,13}\p{Script=Han}.{0,19}/gu)??[]
      assert.deepEqual(chinese.slice(0,8),[])
    }
    log('player',language,p.hp.nowHp,p.area.nowArea,p.area.areaList?.length,
      Object.keys(p.skill??{}).length,p.equipment.weapon?.name,p.bag.item1?.rawName,
      Object.entries(s).filter(([k,v])=>v).map(([k])=>k),
      data.actionLog?.replace(/<[^>]*>/g,'').slice(0,120))
    const {areaList,areaNum,areaAdd,publishedCount}=p.area
    const visible=Math.min(areaList.length,Number(areaNum)+Number(areaAdd)+1)
    assert.equal(publishedCount,visible)
    const rest=areaList.slice(visible)
    assert.deepEqual(rest,[...rest].sort((a,b)=>a-b))
    return p
  }
  await enter(owner)
  await enter(rival)
  const original=await player(owner)
  await arrange(owner,{...inventory({1:[token('i00794'),'Cu',1,'3','']}),inf:'u'})
  const start=await frameCount()
  for(const language of locales){
    const p=inspect(await send(owner,'game',undefined,{...jsonView,language}),language)
    assert.equal(Number(p.hp.nowHp),original.hp)
    assert.equal(p.bag.item1.itemId,'i00794')
    assert.equal(p.controlPanel,null)
  }
  const action=await cmd(owner,'itm1',{},jsonView)
  inspect(action)
  const p=await player(owner)
  assert.equal(p.inf,'')
  assert.equal(Number(p.itms1),2)
  log('recorded',start,await frameCount())
  assert.equal(await frameCount(),start+4)
  const route='v1/replays/'+(await list())[0].id
  for(const language of locales){
    const movie=await send(owner,route,undefined,{language})
    const frame=movie.frames.at(-1)
    assert.equal(frame.action,'itm1')
    assert.match(frame.log.map(r=>r.t).join(''),language==='en'?/Burn Heal/:language==='zh-Hans'?/烧伤药剂/:/燒傷藥劑/)
    guard(movie)
  }
  const bot=(post,options)=>send(owner,'v1/bot',post,options)
  assert.equal(inspect(await bot()).bag.item1.itemId,'i00794')
  assert.equal(inspect(await send(owner,'api')).bag.item1.itemId,'i00794')
  await bot({command:'search',username:rival},{expected:400})
  await bot(undefined,{get:{command:'search'},expected:405})
  const nonce='client_move_0900001'
  const move={command:'move',var1:'1'}
  const before=await frameCount()
  const [one,two]=await Promise.all([bot(move,{nonce}),bot(move,{nonce})])
  assert.deepEqual(one,two)
  const location=inspect(one).area.nowArea
  assert.equal(Number(location),1)
  assert.equal((await player(owner)).pls,1)
  assert.equal(await frameCount(),before+1)
  await t.restart()
  assert.deepEqual(await send(owner,'botservice',move,{nonce}),one)
  await bot({...move,var1:'2'},{nonce,expected:409})
  assert.equal(await frameCount(),before+1)
  const target=await player(rival)
  const normal={...inventory(),hp:10000,mhp:10000,sp:500,msp:500,inf:'',action:'',bid:0,state:0,pls:2,
    pose:0,tactic:2,club:0,wep:token('i00588'),wepk:'WK',wepe:80,weps:'30',wepsk:'',weppara:''}
  const weather=n=>t.world.store.turn(({view})=>view.write('UPDATE bra_game SET weather=? WHERE groomid=0',n))
  await arrange(rival,{...normal,lvl:17,pose:1,tactic:2})
  const meet=async(fog,eye,chasing=false,lvl=7)=>{
    const clbpara={...JSON.parse(original.clbpara),skill:eye?['c6_godeyes']:[]}
    await arrange(owner,{...normal,lvl,action:chasing?'chase':'enemy',bid:target.pid,clbpara:JSON.stringify(clbpara)})
    await weather(fog?8:1)
    // Opening the combat controls redraws the current enemy. A chase with
    // a known target skips fog masking, a first encounter does not.
    const data=chasing?await bot():await bot({mode:'revcombat',command:'chase'})
    const enemy=data?.searchState?.findEnemy
    log('encounter',fog,eye,chasing,enemy?.level,enemy?.name,enemy?.title,enemy?.pose?.slice(-44),enemy?.tactic?.slice(-44))
    inspect(data)
    assert.ok(enemy)
    if(fog&&!chasing&&(!eye||lvl<7))assert.equal(JSON.stringify(data).includes(rival),false)
    return enemy
  }
  const clear=await meet(false,false)
  assert.equal(clear.name,rival)
  assert.equal(Number(clear.level),17)
  assert.match(clear.title,/^Male #\d+$/)
  assert.match(clear.pose,/>Combat</)
  assert.match(clear.tactic,/>Prioritize Defense</)
  assert.equal((await meet(true,false,true)).name,rival)
  const hidden=await meet(true,false)
  assert.equal(hidden.name,'???')
  assert.notEqual(Number(hidden.level),17)
  assert.equal(hidden.title,'')
  const locked=await meet(true,true,false,6)
  assert.equal(locked.name,hidden.name)
  const visible=await meet(true,true)
  assert.equal(visible.name,rival)
  assert.equal(visible.pose,clear.pose)
  assert.equal(visible.tactic,clear.tactic)
  await weather(1)
  await arrange(owner,{...normal,club:2,lvl:18,rage:100,action:'enemy',bid:target.pid,
    clbpara:JSON.stringify({...JSON.parse(original.clbpara),skill:['c2_butcher']})})
  const view=await bot({mode:'revcombat',command:'chase'})
  const skills=view.searchState.findEnemy.battleSkills
  log('skill controls',JSON.stringify(skills)?.slice(0,200))
  const carve=skills.find(v=>v.key==='bskill_c2_butcher')
  assert.equal(carve.unlock,true)
  assert.match(carve.title,/Carve/)
  assert.match(carve.desc.replace(/<[^>]+>/g,''),/Costs 5 Rage/)
  await arrange(owner,{...normal,club:original.club,rage:original.rage,action:'enemy',bid:target.pid,clbpara:original.clbpara})
  const strike=await bot({command:'attack'})
  inspect(strike)
  assert.match(strike.actionLog.replace(/<[^>]*>/g,''),/Fruit Knife/)
  const afterAttack=await player(owner)
  log('attack',afterAttack.hp,(await player(rival)).hp)
  // Only current stock and actual class prices, using the sid on the shop
  // form. No custom price or owner field is accepted as settlement input.
  await arrange(owner,{...normal,pls:0,money:12500,club:11})
  const stock=await row('SELECT * FROM bra_shopitem WHERE num>3 AND price BETWEEN 2 AND 500 AND area=0 AND kind BETWEEN 1 AND 10 ORDER BY sid LIMIT 1')
  assert.ok(stock)
  const kind=String(stock.kind)
  const query={command:'shopquery',shoptype:kind}
  const shop=inspect(await bot(query)).shop
  const listing=Object.values(shop).find(it=>Number(it.sid)===stock.sid)
  assert.ok(listing)
  assert.ok(/^i\d{5}$/.test(listing.itemId))
  const price=Math.round(stock.price*.75)
  assert.equal(Number(listing.price),price)
  const purchase={command:'shopbuy',shoptype:kind,sid:String(stock.sid),price:'1',bnum:'1'}
  const receipt={nonce:'client_purchase_0001'}
  const bought=await bot(purchase,receipt)
  log('shop',stock.sid,price,bought.actionLog?.slice(0,83))
  assert.equal(Number(inspect(bought).money),12500-price)
  assert.deepEqual(await bot(purchase,receipt),bought)
  assert.equal((await player(owner)).money,12500-price)
  assert.equal((await row('SELECT num FROM bra_shopitem WHERE sid=?',stock.sid)).num,stock.num-1)
  await arrange(owner,{...normal,pls:2,money:12500,club:0})
  await bot(purchase)
  assert.equal((await player(owner)).money,12500)
  assert.equal((await row('SELECT num FROM bra_shopitem WHERE sid=?',stock.sid)).num,stock.num-1)
  return {start,frames:await frameCount()}
},{users:['Ivy','Jack']})
