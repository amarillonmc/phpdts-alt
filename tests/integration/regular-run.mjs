// Start the main room with ordinary actors, the standard map and full NPCs.
// Step the server clock before requests. The only test controls are time,
// the regular pseudo-random stream and the independent opposition die.
import assert from 'node:assert/strict'
import {chance} from '../../packages/engine/chance.mjs'
import {players} from './players.mjs'
import {plain,bag} from './expedition-run.mjs'
import {token} from './solo.mjs'

export function regular(database,log,exercise,{users=['Amber'],club='0',race='0',startSeed=511,joinSeed=501}={}){
  const actor=users[0]
  let now=Date.UTC(2026,0,15,4,0,0),seed=startSeed,commands=0,trace=false,otherSeed
  const prepare=world=>{
    const init=world.arena.init.bind(world.arena)
    const request=world.arena.request.bind(world.arena)
    world.arena.init=view=>init(view,now)
    world.arena.request=(view,input)=>{
      const action=input.page==='command'
      const id=action?seed++:input.page==='valid'?joinSeed:startSeed
      const dice=chance({seed:action&&otherSeed!=null?otherSeed:id+1000,onRoll:trace&&action?(v,a,b)=>log('roll2',v,a,b):undefined})
      return request(view,{...input,now:input.now??now,seed:id,overrides:{...input.overrides,random_int:dice.random},
        onRoll:trace&&action?(v,a,b)=>log('roll1',v,a,b):undefined})
    }
  }
  return players(database,async t=>{
    const {row,send,cmd,player}=t
    const account=(name=actor)=>row('SELECT uid,roomid,groupid,validgames,wingames,credits,credits2,achrev,nicksrev FROM bra_users WHERE username=?',name)
    const room=()=>row('SELECT * FROM bra_game WHERE groomid=0')
    const all=(table,where,...args)=>t.world.store.turn(({view})=>view.read('SELECT * FROM bra_'+table+' WHERE '+where,...args))
    const me=()=>player(actor)
    const vars=async()=>JSON.parse((await room()).gamevars)
    const start=await room(),initial=await account()
    assert.equal(initial.groupid,1)
    assert.equal(initial.credits2,0)
    assert.equal(initial.roomid,0)
    assert.equal(start.gamestate,20)
    const offset=t.world.arena.settings.utcOffsetMinutes*60
    const time=()=>Math.floor(now/1000)+offset
    assert.ok(time()<=start.starttime+5)
    now=(start.starttime-offset+6)*1000
    const tick=async(ms=2200)=>{
      now+=ms
      await t.world.tick(now)
    }
    const warnings=new Set()
    const inspect=(key,html)=>{
      const line=plain(html).replace(/简体中文|繁體中文/g,'')
      const issue=line.match(/.{0,43}[⟦⟬⟪\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}].{0,43}/u)
      if(issue&&warnings.size<10)warnings.add(key+' '+issue[0])
    }
    const step=async(command,post={},options={},user=actor)=>{
      const {stream,opposition,debug=false,ms=2200,...request}=options
      commands++
      await tick(ms)
      if(stream!=null)seed=stream
      otherSeed=opposition
      trace=debug
      const result=await cmd(user,command,post,request)
      trace=false
      otherSeed=undefined
      const p=await player(user)
      const parts=result.innerHTML
      if(!options.language||options.language==='en'){
        for(const [key,value]of Object.entries(parts??{}))inspect(commands+'/'+key,value)
      }
      const msg=plain(parts?.log)
      log(commands,user,command,p?.pls,p?.hp,p?.sp,p?.action,p?.bid,msg.slice(0,141))
      return {p,parts,msg,result}
    }
    const visit=(name,lang='en',options={})=>send(actor,name,undefined,{language:lang,...options})
    for(const user of users){
      const html=await send(user,'valid')
      inspect('valid',html)
      await send(user,'valid',{mode:'enter',race,club,gender:'m',icon:'1',nick:'0',motto:'',killmsg:'',lastword:''})
      assert.ok(await player(user),user)
      await step('end_dialogue',{},{},user)
      const p=await player(user)
      log('admitted',user,p.pls,p.money,p.wep,p.club,p.race,bag(p))
      inspect('entry',await send(user,'game'))
    }
    const play=async(where,stream,extra={})=>{
      const stay=(await me()).pls===where
      return step(stay?'search':'move',stay?{}:{moveto:String(where)},{stream,...extra})
    }
    const tools={actor,users,room,me,player,account,all,vars,visit,send,row,step,tick,play,time,initial,start,
      restart:t.restart,inspect,log,stream:n=>seed=n,get commands(){return commands}}
    const summary=await exercise(tools)
    assert.deepEqual([...warnings],[])
    return {commands,...summary}
  },{users,prepare})
}

export const slotOf=(p,id)=>{
  const slot=bag(p).findIndex(s=>s.startsWith(token(id)+'/'))
  assert.ok(slot>0,id+' missing from '+JSON.stringify(bag(p)))
  return slot
}

async function collect(t,id,p){
  assert.equal(p.itm0,token(id))
  const {p:after}=await t.step('itemget',{mode:'itemmain'})
  return slotOf(after,id)
}

export async function combine(t,ids,output){
  const before=bag(await t.me())
  let mask=0
  for(const id of ids){
    const slot=before.findIndex((s,i)=>i>0&&s.startsWith(token(id)+'/'))
    assert.ok(slot>0,'Missing '+id)
    mask|=1<<(slot-1)
    before[slot]=''
  }
  const made=await t.step('itemmix',{mode:'itemmain',mixmask:String(mask)})
  if(made.p.itm0)await collect(t,output,made.p)
  return slotOf(await t.me(),output)
}

async function makeBombs(t){
  // The six unmodified busts can be found on this map. Use the same
  // item panel as a player and free slots by making the two intermediates.
  for(const [picks,result]of [
    [[['i00624',8870],['i00625',1665],['i00626',6726]],'i01546'],
    [[['i00628',101530],['i00629',22066],['i00627',37419]],'i01547']
  ]){
    for(const [id,seed]of picks){
      const {p,msg}=await t.play(7,seed)
      t.log('bust',id,p.itm0,msg.slice(-118))
      await collect(t,id,p)
    }
    await combine(t,picks.map(([id])=>id),result)
  }
  return combine(t,['i01546','i01547'],'i01551')
}

const languages=['zh-Hans','zh-Hant','en']
export async function finalFrames(t,count){
  const movie=(await t.visit('v1/replays')).list.find(r=>r.mode==='BUFFALO'&&r.round===t.start.gamenum)
  t.log('record',movie?.mode,movie?.frames,movie?.complete)
  assert.ok(movie)
  assert.equal(movie.frames,t.commands+2)
  const films=[]
  for(const lang of languages){
    const data=await t.visit('v1/replays/'+movie.id,lang,{get:{start:String(movie.frames-count),limit:'100'}})
    assert.equal(data.frames.length,count)
    const lines=data.frames.map(f=>[...f.log,...f.prompt].map(k=>k.t).join(''))
    if(lang==='en')for(const line of lines)t.inspect('record',line)
    films.push({lang,lines,frames:data.frames})
  }
  return {movie,films}
}

async function rainbowDefeat(t,n,strike){
  const before=await t.account()
  assert.equal(strike.p.hp,0)
  assert.match(strike.msg,/326 backlash damage.*Over the Rainbow.*barrage for 5844 damage/)
  assert.match(strike.msg,/You killed .*HOROU.*You die unexpectedly/)
  assert.equal(before.wingames,0)
  await t.restart()
  assert.equal((await t.me()).hp,0)
  assert.equal((await t.all('players','pid=?',n.pid))[0].hp,0)
  for(const lang of languages){
    const end=await t.visit('end',lang)
    t.log('end',lang,plain(end).slice(-219))
    if(lang==='en')t.inspect('end',end)
  }
  const {movie,films}=await finalFrames(t,4)
  // The player has died but disclosure still waits for the match.
  assert.equal(movie.complete,false)
  for(const {lang,lines,frames} of films){
    t.log('last',lang,lines.at(-1).slice(-190))
    const lastHit=frames.findIndex(f=>f.action==='D')
    assert.ok(lastHit>=0)
    assert.equal(frames[lastHit].stats.hp,0)
    assert.match(lines[lastHit],/5844/)
    assert.match(lines[lastHit],/HOROU/)
    assert.match(lines.at(-1),/HOROU/)
    if(lang==='en')assert.match(lines.at(-1),/Time of death: .*12:07:28[\s\S]*Killed by: .*HOROU/)
    assert.equal(frames.filter(f=>f.action==='end').length,1)
  }
  return {frames:movie.frames,reflected:5844}
}

export async function finishKey(t,key,branch='jiejin_v'){
  const ready=await t.me(),before=await t.account()
  assert.equal(ready['itm'+key],token('i00405'))
  assert.equal(ready['itmsk'+key],branch==='jiejin_v'?'v':'Zv')
  await t.restart()
  const request={nonce:'buffalo_final_key_try_001'}
  const gate=await t.step('itm'+key,{},request)
  const end=await t.room(),account=await t.account()
  const labels=branch==='jiejin_v'?['伪·解禁','偽·解禁','Standard Lock Release']:['真·解禁','真·解禁','True Lock Release']
  const news=await t.row('SELECT * FROM bra_winners WHERE gid=?',t.start.gamenum)
  t.log('won',gate.p.state,gate.result.url,end.winmode,end.winner,(await t.vars()).ending_subroute,account.validgames,account.wingames,account.credits,account.credits2,before.credits,before.credits2)
  assert.deepEqual([gate.p.state,gate.result.url,end.gamestate,end.winmode,end.winner],[6,'end.php',0,3,t.actor])
  assert.equal((await t.vars()).ending_subroute,branch)
  assert.deepEqual([news.wmode,news.pass,news.teamPass,JSON.parse(news.clbpara).ending_subroute],[3,'','',branch])
  assert.deepEqual([account.validgames,account.wingames],[branch==='jiejin_v'?1:2,1])
  if(branch==='jiejin_v'){
    assert.deepEqual([account.credits-before.credits,account.credits2-before.credits2],[523,7787])
    const achievements=JSON.parse(account.achrev)
    for(const id of [0,4,207,630])assert.equal(achievements[id]?.l,1,String(id))
  }else{
    assert.deepEqual([account.credits-before.credits,account.credits2-before.credits2],[651,10])
    const achievements=JSON.parse(account.achrev)
    for(const id of [4,13,209,631,634,635,636,637,638,639,640,641])assert.equal(achievements[id]?.l,1,String(id))
    assert.ok(achievements[631].last_round.startsWith('0:'+t.start.gamenum+':'))
  }
  for(const [i,lang]of languages.entries()){
    const endPage=await t.visit('end',lang)
    t.log('heading',lang,plain(endPage).slice(0,200))
    const win=await t.visit('winner',lang,{get:{command:'info',gnum:String(t.start.gamenum)}})
    assert.ok(plain(win).includes(labels[i]))
    if(lang==='en'){
      t.inspect('end',endPage)
      t.inspect('winner',win)
    }
  }
  await t.restart()
  const post={mode:'command',command:'itm'+key}
  assert.deepEqual(await t.send(t.actor,'command',post,request),gate.result)
  await t.send(t.actor,'command',{...post,command:'search'},{...request,expected:409})
  const stale=await t.send(t.actor,'command',post,{nonce:'buffalo_final_key_try_002'})
  assert.equal(stale.url,'end.php')
  assert.deepEqual(await t.account(),account)
  const {movie,films}=await finalFrames(t,branch==='jiejin_v'?58:93)
  assert.equal(movie.complete,true)
  for(const [i,{lang,frames,lines}]of films.entries()){
    t.log('final',lang,lines.at(-1).slice(0,137))
    assert.equal(frames.filter(f=>f.action==='end').length,1)
    assert.equal(frames.at(-1).action,'end')
    assert.equal(frames.at(-2).action,'itm'+key)
    assert.ok(lines.at(-2).includes(['游戏解除钥匙','遊戲解除鑰匙','Lock Release Key'][i]))
    if(branch==='jiejin_v'){
      assert.ok(lines.at(-1).includes(['朱鹮序列','朱䴉序列','Ibis Series'][i]))
      assert.ok(lines.some(s=>s.includes('HOROU')))
      assert.ok(lines.some(s=>s.includes('ORIHIME')))
      assert.ok(lines.some(s=>s.includes('SAYA')))
      assert.ok(lines.some(s=>s.includes('9173')&&s.includes('320')))
    }else{
      assert.ok(lines.at(-1).includes(['无月之影狂暴','無月之影狂暴','The thunder, fire'][i]))
      assert.ok(lines.some(s=>s.includes('23282682')&&s.includes('4999999')))
      assert.ok(lines.some(s=>s.includes('16273800')&&s.includes('10000')))
      for(const names of [['红暮','紅暮','Crimson'],['蓝凝','藍凝','Azure'],['冰炎钥匙','冰炎鑰匙','Frostfire Key']])
        assert.ok(lines.some(s=>s.includes(names[i])),names[i])
    }
  }
  return {branch,frames:movie.frames}
}

export const releaseRun=(database,log=()=>{},defeat=false)=>regular(database,log,async t=>{
  const {all,me,play,step}=t
  const shop=await all('shopitem','item=? OR item=?',token('i01976'),token('i02011'))
  const [boss]=await all('players','type=1')
  // Force a *sequence* of legal payouts to keep the route deterministic.
  // This deliberately improbable run says nothing about typical win times.
  for(let i=0;i<140;i++){
    const p=await me()
    if(p.sp<120)await step('itm2')
    const move=await play(21,11)
    assert.equal(move.p.money-p.money,573)
  }
  assert.equal((await me()).money,80240)
  const arrived=await play(14,507)
  assert.deepEqual([arrived.p.pls,arrived.p.hp],[14,203])
  if(arrived.p.itm0)await step('dropitm0',{mode:'itemmain'})
  const buy=async(id,count=1)=>{
    const book=shop.find(x=>x.item===token(id))
    await step('shop'+book.kind,{mode:'special'})
    const purchase=await step(String(book.sid),{mode:'shop',shoptype:String(book.kind),buynum:String(count)})
    log('buy',id,purchase.msg.slice(-133),bag(purchase.p))
    return purchase.p
  }
  const lessons=await buy('i02011',2)
  const book=slotOf(lessons,'i02011')
  for(const skill of [300,386])assert.equal((await step('itm'+book)).p.wd,skill)
  const sold=await buy('i01976')
  const equipping=await step('itm'+slotOf(sold,'i01976'))
  assert.deepEqual([equipping.p.wep,equipping.p.wd,equipping.p.money],[token('i01976'),386,2140])
  for(let i of [4,5,6])if((await me())['itm'+i])await step('dropitm'+i,{mode:'itemmain'})
  for(let i=0;i<3;i++)await step('itm3')
  const pc=await play(23,16038)
  const computer=await collect(t,'i01152',pc.p)
  const open=await step('itm'+computer,{},{stream:5})
  assert.equal(open.p['itme'+computer],0)
  assert.equal((await t.room()).hack,1)
  await step('pose1',{mode:'special'})
  await step('tac3',{mode:'special'})
  const first=await play(0,1268)
  assert.deepEqual([boss.name,boss.hp,first.p.action,first.p.bid,first.p.hp],[token('n00032'),7500,'enemy',boss.pid,400])
  const hit=await step('D',{mode:'revcombat'},{stream:628})
  assert.deepEqual([hit.p.action,hit.p.bid,hit.p.hp],['corpse',boss.pid,88])
  assert.match(hit.msg,/Armor absorbs the elemental attack!.*9173.*320 backlash damage/)
  const snatch=await step('itm1',{mode:'corpse'})
  const seal=slotOf(snatch.p,'i01733')
  const recover=async()=>{
    for(let i=0;i<5;i++){
      const p=await me()
      if(p.hp===p.mhp)break
      await step('itm1')
    }
  }
  await recover()
  for(let i of [computer,2,3])await step('dropitm'+i,{mode:'itemmain'})
  const bombs=await makeBombs(t)
  const equip=await step('itm'+bombs)
  assert.deepEqual([equip.p.wep,Number(equip.p.weps),equip.p.hp],[token('i01551'),5,408])
  await t.restart()
  const opened=await step('itm'+seal)
  assert.match(opened.msg,/HOROU, ORIHIME and SAYA.*Collect a Club Member ID/)
  const squad=await all('players','type=7')
  assert.equal(squad.length,3)
  for(const [i,seed]of [5504,45383,17228].entries()){
    const n=squad.find(s=>s.name===token('n000'+(15+i)))
    const slot=slotOf(n,'i00099')
    assert.deepEqual([n.mhp,n.hp,slot],[[2550,2550,6],[2800,2800,1],[2550,2550,1]][i])
    const {p:saw,msg}=await play(n.pls,seed)
    log('meet',saw.action,saw.bid,saw.hp,msg.slice(-156))
    assert.deepEqual([saw.action,saw.bid],['enemy',n.pid])
    let strike=await step('D',{mode:'revcombat'},{stream:i===0&&!defeat?185:628})
    let after=(await all('players','pid=?',n.pid))[0]
    log('blow',after.hp,strike.msg.slice(0,916),bag(strike.p),strike.p.weps)
    if(i===0&&defeat)return rainbowDefeat(t,n,strike)
    if(i===0)assert.match(strike.msg,/every shot in the rainbow barrage misses/)
    if(i===2){
      assert.deepEqual([after.hp,strike.p.action],[200,''])
      assert.match(strike.msg,/can’t drop below 200/)
      await recover()
      await t.restart()
      const second=await play(n.pls,23537)
      assert.deepEqual([second.p.action,second.p.bid],['enemy',n.pid])
      strike=await step('D',{mode:'revcombat'},{stream:628})
      after=(await all('players','pid=?',n.pid))[0]
    }
    assert.equal(after.hp,0)
    assert.equal(strike.p.action,'corpse')
    const took=await step('itm'+slot,{mode:'corpse'})
    assert.equal(bag(took.p).filter(s=>s.startsWith(token('i00099')+'/')).length,i+1)
    assert.equal((await all('players','pid=?',n.pid))[0]['itm'+slot],'')
    if(i<2)await recover()
  }
  const key=await combine(t,Array(3).fill('i00099'),'i00405')
  return finishKey(t,key)
})
