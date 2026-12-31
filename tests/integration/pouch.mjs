// Start with an unlocked title, but enter and operate the skills using
// the actual account session. No skill is inserted into the player's row.
import {players} from './players.mjs'
import {token,inventory,contents} from './solo.mjs'
import {strip,battleClock,sparring} from './duel-flow.mjs'
import assert from 'node:assert/strict'
const users=['None','Single','Double','Triple','Amber','Birch','Coral','Delta','Elm']
const powers=['','pouch_1','pouch_2','pouch_3','appraise','ledger','evade','seal','shackle']
const meta=p=>JSON.parse(p.clbpara)
const pouch=p=>meta(p).raid_tl.pouch
const nonce=p=>String(meta(p).rdskill_nonce??0)
const knife=[token('i00588'),'WK',38,'18','c',JSON.stringify({serial:21173,parts:[1,3]})]
const bread=[token('i00947'),'HH',65,'2','',JSON.stringify({number:89318})]
const water=[token('i01930'),'HS',80,'∞','']
const bound=[token('i00673'),'WP',40,'22','v']
const beacon=[token('i02623'),'Y',1,'1','Z']
const held=inventory({1:knife,2:bread,3:water,4:bound,5:beacon,6:[...knife.slice(0,4),'V']})
const forms=html=>[...html.matchAll(/<input\b[^>]*?rdskill_pouch_(put|take)_(\d+)'[^>]*?rdskill_nonce:'(\d+)'[^>]*>/g)]
  .map(([tag,mode,i,n])=>[mode+i,n,/\sdisabled(?:\s|>)/.test(tag)])
export const pouchSkills=(database,log=()=>{})=>players(database,async t=>{
  const {enter,player,send,cmd,row,restart}=t
  const clock=battleClock()
  clock.attach(t.world)
  const patch=(name,fields)=>t.world.store.turn(({view})=>view.write(
    'UPDATE bra_players SET '+Object.keys(fields).map(k=>k+'=?').join(',')+' WHERE type=0 AND name=?',...Object.values(fields),name))
  const initial=[]
  for(const [i,name] of users.entries()){
    if(i)await t.world.store.turn(({view})=>view.write('UPDATE bra_users SET nicksrev=? WHERE username=?',
      JSON.stringify({nicks:[0,9400+i]}),name))
    await enter(name,{nick:i?String(9400+i):'0'})
    const p=await player(name)
    initial.push(p)
    const granted=meta(p).skill.filter(s=>s.startsWith('tl_raid_'))
    log('enter',i,p.nick,granted,p.money,p.wk,p.pls,contents(p).map(v=>v[0]).filter(Boolean))
    assert.deepEqual(granted,i?['tl_raid_'+powers[i]]:[])
    if(i>0&&i<4){
      assert.deepEqual(pouch(p),[])
      assert.equal(p.money-initial[0].money,[0,0,120,300][i])
    }
  }
  assert.equal(meta(initial[4]).raid_tl.appraise_left,30)
  assert.deepEqual(meta(initial[5]).raid_tl.looted_pids,[])
  for(const field of ['wp','wk','wg','wc','wd','wf'])assert.equal(initial[7][field]-initial[0][field],18,field)
  for(const cap of [1,2]){
    const who=users[cap]
    await patch(who,{...inventory({1:knife,2:bread,3:water}),action:'',bid:0})
    for(let i=0;i<cap;i++)await cmd(who,'rdskill_pouch_put_'+(i+1),{rdskill_nonce:String(i)})
    const full=await cmd(who,'rdskill_pouch_put_3',{rdskill_nonce:String(cap)})
    const line=strip(full.innerHTML.log)
    log('limited',cap,line)
    assert.ok(line.includes(cap===1?'only slot':'All 2 slots'))
    const saved=await player(who)
    assert.equal(pouch(saved).length,cap)
    assert.equal(saved.itm3,water[0])
  }
  const owner=users[3]
  await patch(owner,{...held,action:'',bid:0,pls:2,pgroup:0})
  let pages=0,commands=0
  async function panels(expected,disabled=false){
    for(const skin of ['universal','classic','nouveau','mobile'])for(const language of ['en','zh-Hans','zh-Hant']){
      const html=await send(owner,'game',null,{language,skin})
      const seen=forms(html)
      const n=nonce(await player(owner))
      pages++
      if(language==='en'&&skin==='universal'){
        const i=html.indexOf('rdskill_pouch_')
        log('panel',seen,strip(html.slice(Math.max(0,i-523),Math.max(1,i-91))).slice(-280))
      }
      assert.deepEqual(seen,expected.map(key=>[key,n,disabled]),skin+'/'+language)
    }
  }
  const act=async(key,revision,opts={})=>{
    const command='rdskill_pouch_'+key
    const reply=await cmd(owner,command,{rdskill_nonce:revision??nonce(await player(owner))},opts)
    const message=strip(reply.innerHTML.log)
    const p=await player(owner)
    commands++
    log(key,nonce(p),pouch(p).map(it=>it.itm),message.slice(-149))
    assert.doesNotMatch(message,/[⟬⟦⟪\p{Script=Han}]/u)
    return {p,message,reply}
  }
  await panels(['put1','put2','put3'])
  const retry={nonce:'pouch_first_action_18'}
  const first=await act('put_1','0',retry)
  assert.equal(pouch(first.p).length,1)
  assert.ok(!first.p.itm1)
  assert.equal(first.p.sp,initial[3].sp)
  assert.equal(nonce(first.p),'1')
  await restart()
  clock.attach(t.world)
  assert.deepEqual((await act('put_1','0',retry)).reply,first.reply)
  const stale=await act('put_2','0')
  assert.match(stale.message,/pouch contents have changed/)
  assert.equal(stale.p.itm2,bread[0])
  assert.deepEqual(pouch(stale.p),pouch(first.p))
  for(const i of [4,5,6]){
    const rejected=await act('put_'+i)
    assert.equal(pouch(rejected.p).length,1)
    assert.equal(rejected.p['itm'+i],held['itm'+i])
  }
  await act('put_2')
  const filled=(await act('put_3')).p
  assert.deepEqual(pouch(filled).map(x=>x.itm),[knife[0],bread[0],water[0]])
  assert.equal(pouch(filled)[2].itms,'∞')
  await panels(['take0','take1','take2'])
  const full=inventory({1:water,2:water,3:water,4:water,5:water,6:water})
  await patch(owner,full)
  await panels(['take0','take1','take2'],true)
  assert.match((await act('take_1')).message,/backpack is full/)
  assert.match((await act('put_5')).message,/Pouch full/)
  await patch(owner,{...inventory({2:water,4:bound,5:beacon})})
  const middle=(await act('take_1')).p
  assert.deepEqual(contents(middle)[1],bread)
  assert.deepEqual(pouch(middle).map(x=>x.itm),[knife[0],water[0]])
  assert.deepEqual(contents((await act('take_0')).p)[3],knife)
  await act('put_1')
  await act('put_3')
  await restart()
  clock.attach(t.world)
  assert.deepEqual(pouch(await player(owner)).map(x=>x.itm),[water[0],bread[0],knife[0]])
  const [,,,,scout,scavenger,,,elm]=users
  assert.ok(contents(initial[4]).some(item=>item[0]===token('i00401')))
  const charm=contents(initial[8]).findIndex(item=>item[0]===token('i02686'))
  assert.ok(charm>0)
  const pendant=contents(initial[8])[charm]
  assert.equal(JSON.parse(pendant[5]).raid_shackle,1)
  const e=await cmd(elm,'itm'+charm)
  log('pendant',strip(e.innerHTML.dialogue).slice(-333),Object.keys(e.innerHTML).slice(-6))
  const choice='dialogue_choice raid_shackle_pendant '
  const story=meta(await player(elm))
  assert.equal(story.dialogue,'raid_shackle_pendant')
  await restart()
  clock.attach(t.world)
  for(const language of ['zh-Hans','zh-Hant','en']){
    const reloaded=await send(elm,'game',null,{language})
    assert.ok(reloaded.includes('raid_shackle_pendant'),language+' lost pendant on restart')
    assert.equal(meta(await player(elm)).raid_tl.pendant_line,story.raid_tl.pendant_line)
  }
  await cmd(elm,choice+'1')
  assert.deepEqual(contents(await player(elm))[charm],pendant)
  const old=token('i00976')
  await patch(elm,{art:old,artk:'A',arte:17,arts:'2',artsk:'a',artpara:JSON.stringify({number:7})})
  await cmd(elm,'itm'+charm)
  await cmd(elm,choice+'0')
  const worn=await player(elm)
  assert.equal(worn.art,pendant[0])
  assert.equal(JSON.parse(worn.artpara).raid_shackle,1)
  assert.deepEqual(contents(worn)[charm],[old,'A',17,'2','a',JSON.stringify({number:7})])
  // A regular kill scatters the pouch contents, not the user's inventory.
  const fight=await sparring(t.world,scavenger,owner)
  await patch(owner,{hp:10,inf:'',money:411})
  let strikes=0
  for(;strikes<12;){
    await patch(scavenger,{action:'enemy',bid:fight.b.pid,att:800})
    clock.set(821+strikes++*37)
    const result=await cmd(scavenger,'K',{mode:'revcombat'})
    log('attack',strip(result.innerHTML.log).slice(-288))
    if((await player(owner)).hp<=0)break
  }
  const dead=await player(owner)
  assert.ok(dead.hp<=0)
  assert.deepEqual(pouch(dead),[])
  const ground=()=>t.world.store.turn(({view})=>view.read('SELECT * FROM bra_mapitem WHERE pls=2 ORDER BY iid'))
  const items=await ground()
  log('floor',items.map(i=>[i.itm,i.itms,i.itmpara]))
  assert.deepEqual(items.map(i=>i.itm).sort(),[water[0],knife[0],bread[0]].sort())
  assert.equal(items.find(i=>i.itm===water[0]).itms,'∞')
  assert.deepEqual(JSON.parse(items.find(i=>i.itm===knife[0]).itmpara),JSON.parse(knife[5]))
  assert.equal(dead.itm6,fight.b.itm6)
  assert.equal(dead.money,411)
  // Scavengers can recover Stamina and a cash bonus once per body,
  // even when looting an additional item after restarting the service.
  const look={action:'corpse',bid:dead.pid}
  await patch(scavenger,{...look,money:300,sp:17,msp:555})
  const cash=await cmd(scavenger,'money',{mode:'corpse'})
  const got=await player(scavenger)
  log('bonus',strip(cash.innerHTML.log).slice(-275),got.money,got.sp)
  assert.deepEqual([got.money,got.sp],[751,61])
  assert.deepEqual(meta(got).raid_tl.looted_pids,[dead.pid])
  await restart()
  clock.attach(t.world)
  await patch(scavenger,look)
  await cmd(scavenger,'itm6',{mode:'corpse'})
  const second=await player(scavenger)
  assert.deepEqual([second.money,second.sp],[751,61])
  assert.equal((await player(owner)).itm6,'')
  // Only picking an item up earns the subsidy. A failed search or a
  // discovered item still in hand should not consume a charge.
  const appraisal=meta(await player(scout))
  appraisal.raid_tl.appraise_left=2
  await patch(scout,{...inventory(),hp:800,mhp:800,sp:2000,msp:2000,pls:2,pgroup:0,action:'',bid:0,money:0,clbpara:JSON.stringify(appraisal)})
  await t.world.store.turn(({view})=>view.write('UPDATE bra_players SET pls=3 WHERE pls=2 AND name<>?',scout))
  let found=0,dropped=false
  for(let i=0;i<36&&found<3;i++){
    clock.set(110+i)
    const search=await cmd(scout,'search')
    const hand=await player(scout)
    log('look',i,hand.action,hand.itm0,hand.money,strip(search.innerHTML.log).slice(-133))
    assert.equal(hand.money,Math.min(found,2)*25)
    if(!hand.itm0)continue
    assert.ok(search.innerHTML.cmd.includes('itemget'))
    assert.equal(meta(hand).raid_ground_find,1)
    if(!dropped){
      dropped=true
      await cmd(scout,'dropitm0',{mode:'itemmain'})
      const skipped=await player(scout)
      assert.ok(!skipped.itm0)
      assert.equal(skipped.money,0)
      assert.equal(meta(skipped).raid_tl.appraise_left,2)
      const offer=await row('SELECT * FROM bra_shopitem WHERE num>0 AND area=0 AND price>0 ORDER BY sid LIMIT 1')
      await patch(scout,{pls:14,money:25000})
      const sale=await cmd(scout,String(offer.sid),{mode:'shop',shoptype:String(offer.kind),buynum:'1'})
      const bought=await player(scout)
      log('shop',meta(skipped).raid_ground_find,offer.price,bought.money,strip(sale.innerHTML.log).slice(-180))
      assert.ok(contents(bought).some(x=>x[0]===offer.item))
      assert.equal(bought.money,25000-offer.price)
      assert.equal(meta(bought).raid_tl.appraise_left,2)
      assert.ok(!meta(skipped).raid_ground_find)
      await patch(scout,{...inventory(),pls:2,money:0})
      continue
    }
    const grab=await cmd(scout,found===1?'itemadd':'itemget',{mode:'itemmain'})
    const here=await player(scout)
    found++
    log('ground loot',found,here.money,strip(grab.innerHTML.log).slice(-171))
    assert.ok(!here.itm0)
    assert.equal(here.money,Math.min(found,2)*25)
    assert.equal(meta(here).raid_tl.appraise_left,Math.max(0,2-found))
  }
  assert.equal(found,3)
  assert.equal((await ground()).length,0)
  // Three more bodies on a ledger that has already credited 22.
  // Limit the first recovery to 3, then try at full Stamina and at cap.
  const ledger=meta(await player(scavenger))
  ledger.raid_tl.looted_pids.push(...Array.from({length:21},(_,i)=>20000+i))
  await patch(scavenger,{clbpara:JSON.stringify(ledger),pls:2,pgroup:0,msp:555,money:300})
  for(const [i,sp] of [552,555,100].entries()){
    const who=users[i]
    await patch(who,{hp:0,state:22,money:100,pls:2,pgroup:0})
    await patch(scavenger,{sp,action:'corpse',bid:initial[i].pid})
    const clear=await cmd(scavenger,'money',{mode:'corpse'})
    const message=strip(clear.innerHTML.log)
    const paid=await player(scavenger)
    log('body',i+23,message,paid.money,paid.sp)
    assert.equal(paid.sp,i<2?555:100)
    assert.equal(meta(paid).raid_tl.looted_pids.length,Math.min(24,i+23))
    assert.equal(paid.money,[440,580,680][i])
    if(i===0)assert.match(message,/recovered 3 Stamina/)
    if(i===1)assert.match(message,/Stamina is already full/)
    if(i===2)assert.doesNotMatch(message,/Battlefield Inventory/)
  }
  return {pages,commands,titles:users.length-1,strikes,found}
},{users})
