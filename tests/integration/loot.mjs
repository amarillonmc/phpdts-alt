// Compare ordinary and structured views of one body. Use the same command
// path and account for both. Each scenario starts from a known fixture.
import assert from 'node:assert/strict'
import {players} from './players.mjs'
import {battleClock,strip} from './duel-flow.mjs'
import {token,inventory,contents} from './solo.mjs'
const elements=n=>Object.fromEntries(Array.from({length:6},(_,i)=>['element'+i,n]))
const counts=p=>Object.keys(elements()).map(k=>p[k])
const knife=token('i00588')
const data={serial:512,record:[32,14]}
const special=[knife,'WK',56,'9','en',JSON.stringify(data)]
const locales=['en','zh-Hans','zh-Hant']
const api={get:{is_new:'1'}}
export const loot=(database,log=()=>{})=>players(database,async t=>{
  const {users:[a,b],enter,cmd,send,player,row,restart}=t
  const clock=battleClock()
  clock.attach(t.world)
  await enter(a)
  await enter(b)
  const starter=await player(a)
  const other=await player(b)
  const patch=(pid,fields)=>t.world.store.turn(({view})=>view.write(
    'UPDATE bra_players SET '+Object.keys(fields).map(k=>k+'=?').join(',')+' WHERE pid=?',...Object.values(fields),pid))
  const card=await row('SELECT * FROM bra_shopitem WHERE item=?',token('i02060'))
  await patch(starter.pid,{...inventory({1:[card.item,card.itmk,card.itme,card.itms,card.itmsk]})})
  await cmd(a,'itm1')
  const me=await player(a)
  const original=JSON.parse(me.clbpara)
  assert.ok(original.skill.includes('c20_zombie'))
  const source=JSON.parse(other.clbpara)
  const base={...inventory(),money:731,pls:2,pgroup:0,action:'',bid:0,state:0,inf:'',lvl:15,mhp:750,msp:555,sp:532,
    wep:knife,wepk:'WK',wepe:23,weps:'14',wepsk:'en',weppara:'',
    wep2:knife,wep2k:'WK',wep2e:32,wep2s:'12',wep2sk:'e',wep2para:'',
    art:'',artk:'',arte:0,arts:'0',artsk:'',artpara:''}
  const look={action:'corpse',bid:other.pid}
  const prepare=async({skills=original.skill,owner={},subject={}}={})=>{
    await patch(other.pid,{...base,...elements(0),...inventory({1:special,6:special}),hp:0,state:22,bid:me.pid,
      clbpara:JSON.stringify(source),...subject})
    await patch(me.pid,{...base,...elements(10000),...look,hp:740,rage:100,rp:0,club:20,
      clbpara:JSON.stringify({...original,skill:skills}),...owner})
  }
  let pages=0,commands=0
  const consistent=async(lang,required,absent=[])=>{
    const html=await send(a,'game',undefined,{language:lang})
    const data=await send(a,'game',undefined,{...api,language:lang})
    pages+=2
    const ordinary=[...html.matchAll(/type="radio" name="command" id="(\w+)" value="\1"/g)].map(m=>m[1])
    const enemy=data.searchState?.findEnemy
    const actions=enemy?.actionList?.map(v=>v.key)??[]
    const items=enemy?.items?.map(v=>v.key)??[]
    log('visible',lang,actions,items,ordinary.join(','))
    assert.ok(ordinary.includes('back'))
    assert.deepEqual([...actions,...items],ordinary)
    for(const key of required)assert.ok(ordinary.includes(key),key)
    for(const key of absent)assert.ok(!ordinary.includes(key),key)
    for(const action of enemy.actionList)assert.ok(html.includes(action.title),action.key+' '+action.title)
    const gear=Object.fromEntries(enemy.items.map(it=>[it.key,it]))
    for(const key of ['wep','wep2','itm1','itm6']){
      const item=gear[key]
      assert.ok(item?.props,JSON.stringify(item))
      const tag='id="'+key+'" value="'+key+'"'
      const slot=html.slice(html.indexOf(tag),html.indexOf('</a>',html.indexOf(tag)))
      const compact=t=>strip(t).replace(/\s/g,'')
      assert.ok(compact(slot).includes(compact(item.name)),key+' '+slot.slice(0,164))
      assert.ok(compact(slot).includes(compact(item.props)),JSON.stringify([key,slot.slice(-384),item.props.slice(-220)]))
      assert.ok(item.quality&&item.durability)
    }
    assert.equal(+gear.wep2.quality,32)
    assert.equal(gear.money.amount,731)
    assert.doesNotMatch(JSON.stringify(data),/[⟬⟦⟪]|"itmpara|"pass"|"serial"|"userip"/)
    if(lang==='en'){
      assert.match(strip(gear.itm6.props),/Shock\s*\+\s*Piercing/)
      assert.doesNotMatch(JSON.stringify(data),/\p{Script=Han}/u)
    }
    return data
  }
  const act=async(command,values={},opts={})=>{
    const reply=await cmd(a,command,{mode:'corpse',...values},opts)
    const msg=strip(reply.innerHTML?.log??reply.actionLog)
    commands++
    log(command,(await player(a)).rage,msg.slice(-292))
    assert.doesNotMatch(msg,/[⟦⟪⟬\p{Script=Han}]/u)
    return reply
  }
  assert.equal(me.club,20)
  await prepare()
  for(const lang of locales){
    const out=await consistent(lang,['element_split','c20_zombie','wep2','back'],['destory','loot_depot'])
    assert.equal(out.playerState.element.elements.length,6)
    assert.deepEqual(out.playerState.element.elements.map(v=>+v.num),Array(6).fill(10000))
  }
  const sub=await act('wep2',{},api)
  assert.ok(sub.playerState)
  assert.ok(contents(await player(a)).some(it=>it[1]==='WK'&&it[2]===32&&it[4]==='e'))
  assert.ok(!Number((await player(b)).wep2s))
  await prepare()
  await patch(me.pid,{lvl:10})
  await consistent('en',['element_split'],['c20_zombie'])

  // Deposit one original item before the owner falls. Ownership is
  // transferred exactly once. It must keep its instance parameters.
  await patch(other.pid,{...base,...inventory({3:special}),hp:740,pls:5})
  await cmd(b,'saveitem_3',{mode:'depot'})
  const saved=await row('SELECT * FROM bra_itemdepot WHERE itmowner=?',b)
  assert.ok(saved)
  const depot=async name=>(await send(name,'game',undefined,api)).playerState.depotItems
  const listing=await depot(b)
  assert.equal(listing.length,1)
  assert.deepEqual(Object.keys(listing[0]).sort(),['itemId','itm','itme','itmk','itms','itmsk'])
  assert.equal(listing[0].itemId,'i00588')
  assert.equal(+listing[0].itme,56)
  assert.deepEqual(await depot(a),[])
  await prepare({skills:['tl_cstick','tl_pickpocket','tl_corpsebox'],owner:{club:0}})
  await consistent('en',['loot_depot','cstick','pickpocket','corpsebox'],['element_split','c20_zombie'])
  await patch(me.pid,{rage:24})
  await consistent('zh-Hant',['loot_depot'],['cstick','pickpocket','corpsebox'])
  const receipt={nonce:'transfer_ownership_01'}
  const paid=await act('loot_depot',{},receipt)
  const mine=await row('SELECT * FROM bra_itemdepot WHERE iid=?',saved.iid)
  assert.equal(mine.itmowner,a)
  assert.deepEqual(JSON.parse(mine.itmpara),data)
  assert.equal((await player(a)).rp,233)
  await restart()
  clock.attach(t.world)
  assert.deepEqual(await act('loot_depot',{},receipt),paid)
  assert.equal((await player(a)).rp,233)
  assert.deepEqual(await depot(a),listing)
  await patch(me.pid,{pls:5,money:300})
  await cmd(a,'loaditem_0',{mode:'depot'})
  const taken=await player(a)
  assert.deepEqual(await depot(a),[])
  assert.equal(taken.money,80)
  assert.ok(contents(taken).some(it=>it[0]===knife&&JSON.parse(it[5]).serial===512))
  await prepare()
  const reports=async name=>(await row('SELECT count(*) n FROM bra_newsinfo WHERE news=?',name)).n
  assert.equal(await reports('cesplit'),0)
  await act('element_split')
  assert.equal(await reports('cesplit'),1)
  assert.equal(await reports('ctozombie'),0)
  const after=await player(a)
  assert.ok(counts(after).every(x=>x>10000),JSON.stringify(counts(after)))
  assert.equal(after.action,'')
  await prepare()
  await act('c20_zombie')
  assert.equal(await reports('ctozombie'),1)
  assert.equal(await reports('cesplit'),1)
  const raised=await player(a)
  const state=JSON.parse(raised.clbpara)
  assert.ok(counts(raised).every(x=>x<10000))
  const gid=state.zombieid.at(-1)
  assert.ok(state.mate.includes(gid))
  const puppet=await row('SELECT * FROM bra_players WHERE pid=?',gid)
  assert.equal(puppet.type,19)
  assert.equal(puppet.hp,puppet.mhp)
  assert.equal(Number(JSON.parse(puppet.clbpara).zombieoid),me.pid)
  assert.equal((await player(b)).hp,0)
  assert.equal((await player(b)).pls,254)

  const gift=async(rage=100)=>{
    await prepare({skills:['tl_pickpocket'],owner:{club:0,rage,...inventory({3:special})}})
    const menu=await act('pickpocket')
    assert.match(menu.innerHTML.cmd,/sp_pickpocket_selected/)
    const p=await player(a)
    log('give menu',p.bid,p.action)
  }
  const choose=choice=>act('special',{mode:'command',sp_cmd:'sp_pickpocket_selected',choice})
  const untouched=async rage=>{
    const p=await player(a)
    assert.equal(p.rage,rage)
    assert.equal(p.itm3,knife)
    assert.equal((await player(b)).itm2,'')
  }
  await gift()
  // A process restart and a read-only refresh cannot retarget the menu.
  await restart()
  clock.attach(t.world)
  await send(a,'game',undefined,{...api,language:'zh-Hant'})
  await choose('3')
  const accepted=await player(b)
  assert.equal(accepted.itm2,knife)
  assert.deepEqual(JSON.parse(accepted.itmpara2),data)
  assert.equal((await player(a)).rage,70)
  assert.equal((await player(a)).itm3,'')
  await gift()
  await choose('menu')
  await untouched(100)
  await gift()
  await patch(other.pid,{pls:254,state:16})
  await choose('3')
  await untouched(100)
  await gift()
  await patch(me.pid,{itmpara3:JSON.stringify({...data,serial:808})})
  const changed=await choose('3')
  assert.match(strip(changed.innerHTML.log),/slot has changed/)
  await untouched(100)
  assert.equal(JSON.parse((await player(a)).itmpara3).serial,808)
  await gift()
  await patch(me.pid,{rage:29})
  await choose('3')
  await untouched(29)

  await prepare({skills:['tl_cstick'],owner:{club:0,rage:99}})
  await act('cstick')
  assert.equal((await player(a)).rage,99)
  assert.equal((await player(b)).pls,2)
  await patch(me.pid,{...look,rage:100})
  await act('cstick')
  const result=await player(a)
  assert.equal(result.rage,0)
  const club=contents(result).find(it=>it[1]==='WP')
  assert.equal(club[2],base.msp)
  assert.equal(+club[3],base.mhp)
  assert.equal((await player(b)).pls,254)
  return {pages,commands}
})
