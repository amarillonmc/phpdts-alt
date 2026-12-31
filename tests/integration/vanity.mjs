// Public sound and false death notices are observed by a different user.
// Send the rendered field value through the same command boundary as HTTP.
import {randomBytes} from 'node:crypto'
import assert from 'node:assert/strict'
import {playSolo,inventory,token} from './solo.mjs'

const read=p=>JSON.parse(p.clbpara)
const ready={state:0,club:0,hp:500,mhp:500,sp:500,msp:500,action:'',bid:0,pls:2,inf:'',pgroup:0}
const lang=['en','zh-Hans','zh-Hant']
export const vanity=(database,log=()=>{})=>playSolo(database,async t=>{
  const {initial,visit,player,row,advance,cmd,arrange,restart,text}=t
  const second={uid:3,ip:'127.0.0.3',language:'zh-Hant'}
  await t.world.store.turn(({view})=>view.write(
    'INSERT INTO bra_users(username,password,groupid,gender,nicksrev,credits,credits2,ip) VALUES(?,?,3,?,?,1000,1000,?)',
    'Echo',randomBytes(12).toString('hex'),'f','{"nicks":[0]}','127.0.0.3'))
  await visit('valid',{mode:'enter',race:'0',club:'0',gender:'f',icon:'1',nick:'0',motto:'',killmsg:'',lastword:''},second)
  await cmd({mode:'command',command:'end_dialogue'},second)
  const other=()=>row("SELECT * FROM bra_players WHERE type=0 AND name='Echo'")
  const room=()=>row('SELECT * FROM bra_game WHERE groomid=0')
  const noise=async()=>JSON.parse((await room()).noisevars)
  const powers={...read(initial),skill:['tl_ventrilo','tl_graffiti','tl_sponsor','tl_fakedeath'],
    skillpara:{tl_fakedeath:{times:2}}}
  await arrange({...ready,...inventory(),clbpara:JSON.stringify(powers),rage:14})
  let step=0
  const act=async(ability,extra={},seed=171)=>{
    const language=lang[step++%3]
    const submit={mode:'revskpts',command:'upgskill_tl_'+ability,...extra}
    t.world.catalog.validate({language,post:submit,get:{}})
    const form=t.world.catalog.command(submit,language)
    advance(4500)
    const result=await cmd(form,{language,seed})
    log('skill',step,ability,...Object.values(extra),text(result).slice(-145))
    for(const l of lang)assert.doesNotMatch(text(result,l),/[⟪⟦⟬]/)
    assert.doesNotMatch(text(result),/\p{Script=Han}/u)
    return result
  }
  const vent=(sound,seed)=>act('ventrilo',{tl_v_sound:sound},seed)
  const before=await noise()
  const denied=await vent('G')
  assert.equal((await player()).rage,14,text(denied))
  assert.deepEqual(await noise(),before)
  const options=['G','D','F','s00002','s00003','birdsong']
  const problems=[]
  for(const key of options){
    const value=key.startsWith('s')?token(key):key
    let recognized=false
    for(let i=0;i<8;i++){
      await arrange({...ready,rage:47})
      const prev=await noise()
      const out=await vent(key,171+i)
      const n=await noise()
      if(n.noisemode==='birdsong'&&key!=='birdsong')continue
      assert.equal((await player()).rage,32,text(out))
      if(n.noisetime===prev.noisetime||n.noisemode!==value){problems.push([key,n.noisemode]);break}
      assert.notEqual(+n.noisepls,2)
      if(key==='s00002')await restart()
      advance(1000)
      const hear=await visit('game',{},second)
      assert.ok(String(hear.globals.log).includes(value.length===1?
        ({G:'⟪003484⟫',D:'⟪003485⟫',F:'⟪003486⟫'})[key]:key==='birdsong'?'⟪003491⟫':value),text(hear).slice(-168))
      for(const l of lang){
        const heard=text(hear,l)
        assert.doesNotMatch(heard,/[⟪⟦⟬]/)
        if(value.startsWith('⟦'))assert.ok(heard.includes(t.render(value,l)))
      }
      recognized=true
      break
    }
    if(!recognized&&!problems.some(([x])=>x===key))problems.push([key,'not heard'])
  }
  assert.deepEqual(problems,[],'Every selected effect must reach the other player')
  // Intentionally wait for a real bad roll. A requested whistle is NOT
  // a fault, whereas a misdirected weapon sound must say what went wrong.
  let glitch=0
  for(let seed=1;seed<=96;seed++){
    await arrange({...ready,rage:15})
    const cast=await vent('F',seed)
    assert.equal((await player()).rage,0)
    if((await noise()).noisemode==='birdsong'){
      assert.match(text(cast),/channels cross/)
      glitch=seed
      break
    }
    assert.doesNotMatch(text(cast),/channels cross/)
  }
  assert.ok(glitch)
  // Both message halves are chosen by number, even after a language change.
  const spray=(h,v)=>act('graffiti',{tl_g_head:String(h),tl_g_tail:String(v)})
  await arrange({...ready,rage:30})
  await spray(2,7)
  const graffiti=async()=>JSON.parse((await room()).gamevars).graffiti['2']
  assert.deepEqual(await graffiti(),{by:initial.name,h:2,t:7})
  await restart()
  await spray(6,2)
  assert.deepEqual(await graffiti(),{by:initial.name,h:6,t:2})
  assert.equal((await player()).rage,0)
  const sight=async(fields)=>{
    const p=await other()
    await t.world.store.turn(({view})=>view.write('UPDATE bra_players SET '+Object.keys(fields).map(k=>k+'=?').join(',')+
      ' WHERE pid=?',...Object.values(fields),p.pid))
  }
  await arrange({pls:6})
  await sight(ready)
  advance(4500)
  const glimpse=await cmd({mode:'command',command:'search'},second)
  log('graffiti',text(glimpse).slice(0,142))
  assert.ok(text(glimpse).includes('[Graffiti]'))
  for(const l of lang)assert.ok(text(glimpse,l).includes(t.render('⟪024007⟫⟪024011⟫',l)))
  // Fake death must create the news and last words, without any real
  // change to alive, death or HP. Consume both charges across a restart.
  const deaths=async()=>(await row("SELECT COUNT(*) AS n FROM bra_newsinfo WHERE news IN ('death12','death13','death18','death27') AND a LIKE '%Morgan%'")).n
  const lines=async()=>(await row("SELECT COUNT(*) AS n FROM bra_chat WHERE type='3' AND send LIKE '%Morgan%' AND msg='Cut!'")).n
  const d=await deaths(),l=await lines()
  await t.world.store.turn(({view})=>view.write("UPDATE bra_users SET lastword='Cut!' WHERE username='Morgan'"))
  await arrange({...ready,rage:90})
  const base=await room()
  for(let i=1;i<=3;i++){
    const c=await act('fakedeath',{},177+i)
    const p=await player()
    const live=await room()
    assert.deepEqual([p.hp,p.state,p.rage,live.alivenum,live.deathnum],
      [500,0,90-25*Math.min(i,2),base.alivenum,base.deathnum])
    assert.equal(read(p).skillpara.tl_fakedeath.times,Math.max(0,2-i))
    assert.equal(await deaths(),d+Math.min(i,2))
    assert.equal(await lines(),l+Math.min(i,2))
    if(i===1)await restart()
    if(i===3)assert.match(text(c),/again this round/)
  }
  // An empty slot does not charge. A second stamp on the same item
  // leaves both its other metadata and the user's balance alone.
  await arrange({...ready,...inventory({3:[token('i00947'),'PB',80,'1','',JSON.stringify({batch:12})]}),rage:90})
  const stamp=slot=>act('sponsor',{tl_sp_slot:String(slot)})
  await stamp(4)
  assert.equal((await player()).rage,90)
  const branded=await stamp(3)
  assert.ok(text(branded).includes('Bread')&&text(branded).includes(initial.name))
  await restart()
  await stamp(3)
  const stamped=await player()
  assert.equal(stamped.rage,70)
  assert.deepEqual(JSON.parse(stamped.itmpara3),{batch:12,sponsor:initial.name})
  advance(5000)
  await cmd({mode:'command',command:'itm3'})
  const hurt=await player()
  assert.ok(hurt.hp<stamped.hp&&hurt.inf.includes('p'))
  const ad=await row("SELECT msg FROM bra_chat WHERE type='2' AND msg LIKE '%Morgan%' ORDER BY cid DESC LIMIT 1")
  assert.ok(ad)
  for(const l of lang){
    const show=t.render(ad.msg,l)
    assert.ok(show.includes(initial.name)&&show.includes(t.render(token('i00947'),l)))
    assert.doesNotMatch(show,/[⟪⟦⟬]/)
  }
  // Jump Scare can only be planted once. The caster cannot set it off
  // by opening the same corpse. A real second encounter consumes it.
  const body=(await row('SELECT pid FROM bra_players WHERE type<>0 AND hp>0 ORDER BY pid LIMIT 1')).pid
  const fetch=()=>row('SELECT * FROM bra_players WHERE pid=?',body)
  const memory=p=>JSON.stringify({...read(p),smeo:[[body,'corpse','Probe']]})
  const queue=async(who)=>{
    const subject=who===initial.name?await player():await other()
    const fields={...ready,clbpara:memory(subject)}
    await (who===initial.name?arrange:sight)(fields)
    advance(5000)
    return cmd({mode:'command',command:'memory0'},who===initial.name?{}:second)
  }
  await t.world.store.turn(({view})=>view.write(
    'UPDATE bra_players SET hp=0,state=12,pls=2,pgroup=0,itm1=?,itms1=? WHERE pid=?','','0',body))
  const caster={...powers,skill:[...powers.skill,'tl_corpsebox']}
  await arrange({...ready,clbpara:JSON.stringify(caster),...inventory(),rage:90})
  const spell=async()=>{
    advance(5000)
    await arrange({bid:body,action:'corpse'})
    const ctx=await cmd({mode:'corpse',command:'corpsebox'})
    log('jump scare',text(ctx).slice(-200))
  }
  await spell()
  assert.equal((await player()).rage,65)
  const mark=await fetch()
  assert.deepEqual(read(mark).corpse_prank,{by:initial.name,pid:initial.pid})
  assert.equal(mark.itmk1,'X')
  await spell()
  assert.equal((await player()).rage,65)
  assert.ok(read(await fetch()).corpse_prank)
  await restart()
  await queue(initial.name)
  assert.ok(read(await fetch()).corpse_prank)
  await sight({...ready,bid:body,action:'corpse'})
  await visit('game',{},second)
  assert.ok(read(await fetch()).corpse_prank,'Reloading is not a new encounter')
  const screamCount=async()=>(await row("SELECT COUNT(*) AS n FROM bra_chat WHERE type='3' AND send LIKE '%Echo%'")).n
  const screams=await screamCount()
  const scared=await queue('Echo')
  log('triggered',text(scared).slice(-198))
  assert.ok(text(scared).includes('Jump Scare'))
  assert.ok(!read(await fetch()).corpse_prank)
  assert.equal((await other()).hp,500)
  assert.equal(await screamCount(),screams+1)
  await restart()
  await queue('Echo')
  assert.equal(await screamCount(),screams+1)
  const hint=await visit('game')
  assert.ok(text(hint).includes('Echo')&&text(hint).includes('Jump Scare'),text(hint).slice(-158))
  // A nonlethal normal hit can trigger Truth Serum. A lethal hit must
  // not speak for the victim. Forced chat is visible in both perspectives.
  const truth={...powers,skill:['tl_confess'],skillpara:{tl_confess:{active:1}}}
  const e=await other()
  const defender={...ready,...inventory(),hp:10000,mhp:10000,def:175,pose:0,tactic:4,rage:0,
    clbpara:JSON.stringify({...read(e),smeo:[],skill:[],skillpara:{}})}
  const strike=async(active,seed)=>{
    advance(5000)
    await arrange({...ready,wep:token('i00588'),wepk:'WK',wepe:20,weps:'99',wepsk:'',weppara:'',
      pose:0,tactic:2,att:80,wk:427,def:140,hp:10000,mhp:10000,bid:e.pid,action:'enemy',clbpara:JSON.stringify(active)})
    const c=await cmd({mode:'revcombat',command:'K'},{seed})
    assert.doesNotMatch(text(c),/\p{Script=Han}|[⟪⟦⟬]/u)
    log('truth',seed,text(c).slice(-160))
    return c
  }
  await sight(defender)
  const beforeTruth=await screamCount()
  let confession
  for(let i=0;i<16&&!confession;i++){
    const c=await strike(truth,918+301*i)
    if(await screamCount()>beforeTruth)confession=c
  }
  assert.ok(confession)
  assert.equal(await screamCount(),beforeTruth+1)
  assert.ok(text(confession).includes('Truth Serum'))
  const voice=await row("SELECT msg,recv FROM bra_chat WHERE type='3' AND send LIKE '%Echo%' ORDER BY cid DESC LIMIT 1")
  assert.equal(Number(voice.recv),2)
  for(const l of lang)assert.ok(text(confession,l).includes(t.render(voice.msg,l)),text(confession,l))
  const feedback=await visit('game',{},second)
  assert.ok(text(feedback).includes('Truth Serum')&&text(feedback).includes(initial.name))
  await restart()
  await t.world.store.turn(({view})=>view.write("UPDATE bra_users SET lastword='Echo final note' WHERE username='Echo'"))
  const lastCount=await screamCount()
  const epitaph={...read(await other()),skill:['tl_epitaph'],vanity_empty_sch:15,vanity_food_cnt:34}
  await sight({...defender,hp:1,mhp:500,money:7923,killnum:7,lvl:12,clbpara:JSON.stringify(epitaph)})
  for(let i=0;i<18;i++){
    const hit=await strike(truth,632+67*i)
    assert.doesNotMatch(text(hit),/Truth Serum/)
    if((await other()).hp<=0)break
  }
  const fallen=await other()
  assert.equal(fallen.hp,0)
  assert.equal(await screamCount(),lastCount+1)
  const lastVoice=await row("SELECT msg FROM bra_chat WHERE type='3' AND send LIKE '%Echo%' ORDER BY cid DESC LIMIT 1")
  assert.equal(lastVoice.msg,'Echo final note')
  assert.equal(read(fallen).epitaph_done,1)
  const memorial=async()=>{
    const match=await row("SELECT count(*) AS n FROM bra_mapitem WHERE itmk='X' AND itm LIKE '%Echo%' AND itmpara LIKE '%Echo%'")
    assert.equal(match.n,1)
    const stone=await row("SELECT * FROM bra_mapitem WHERE itmk='X' AND itm LIKE '%Echo%' AND itmpara LIKE '%Echo%'")
    assert.equal(stone.pls,2)
    assert.equal(t.render(stone.itm),'Echo’s Memorial Stone')
    assert.equal(t.render(stone.itm,'zh-Hans'),'『Echo的纪念墓碑』')
    const line=JSON.parse(stone.itmpara).lore
    const notice=await row("SELECT msg FROM bra_chat WHERE type='2' AND msg LIKE '%Echo%' ORDER BY cid DESC LIMIT 1")
    assert.ok(notice?.msg)
    for(const l of lang){
      assert.match(t.render(notice.msg,l),/(?:^|\D)7(?:\D|$)/u)
      for(const field of ['Echo','12','15','34','7923']){
        assert.ok(t.render(line,l).includes(field),t.render(line,l))
        assert.ok(t.render(notice.msg,l).includes(field),t.render(notice.msg,l))
      }
      assert.doesNotMatch(t.render(notice.msg,l),/[⟪⟦⟬]/)
    }
    log('memorial',t.render(line))
  }
  await memorial()
  await restart()
  await visit('game',{},second)
  await memorial()
  return {skillCommands:step,sounds:options.length,glitch,jumpScares:1,obituaries:1}
},{name:'Morgan'})
