// Real names are part of these two player inputs. Player text is never
// interpreted as a translated equipment name or a non-player actor.
import assert from 'node:assert/strict'
import {players} from './players.mjs'
import {battleClock,strip} from './duel-flow.mjs'
import {token} from './solo.mjs'
const real=token('i00091'),replica=token('i02672')
const locales=['en','zh-Hans','zh-Hant']

export const rivals=(database,log=()=>{})=>players(database,async t=>{
  const {users:[a,b,c],enter,cmd,send,restart,player,row}=t
  const clock=battleClock()
  clock.attach(t.world)
  const write=(sql,...args)=>t.world.store.turn(({view})=>view.write(sql,...args))
  await enter(a,{killmsg:'See you soon.'})
  await enter(b,{gender:'f',icon:'6',lastword:'Wait for me.'})
  await enter(c,{gender:'m',icon:'3'})
  const identity=await player(b)
  const cash=amount=>write('UPDATE bra_players SET money=? WHERE type=0',amount)
  const challenge=(who,dnname)=>cmd(who,'',{mode:'oneonone',dnname})
  const request=async(who,sp_cmd)=>cmd(who,'special',{sp_cmd})
  const line=packet=>strip(packet.innerHTML?.log)
  const issued=async(who)=>{
    const state=await player(who)
    return [state.art,state.artk,state.money]
  }
  const offer=await request(a,'oneonone')
  assert.match(offer.innerHTML.cmd,/name="dnname"/)
  await cash(1499)
  assert.match(line(await challenge(a,b)),/1500/)
  await cash(1500)
  assert.match(line(await challenge(a,a)),/yourself/)
  assert.match(line(await challenge(a,'Eclipse')),/exist/)
  await challenge(a,b)
  assert.deepEqual(await issued(a),[b,'XY',1500])
  assert.match(line(await challenge(a,c)),/already/)
  await challenge(b,a)
  assert.deepEqual(await issued(b),[a,'XX',1500])
  assert.deepEqual(await issued(a),[b,'XX',1500])
  const calls=await row("SELECT count(*) n FROM bra_chat WHERE type='4' AND send IN (?,?)",a,b)
  assert.ok(calls.n>=3)
  await restart()
  clock.attach(t.world)
  assert.deepEqual(await issued(b),[a,'XX',1500])
  const book=(who,value,count=1)=>write(
    "UPDATE bra_players SET itm4=?,itmk4='Y',itme4=1,itms4=?,itmsk4='',itmpara4='' WHERE name=? AND type=0",value,String(count),who)
  const note=(who,dnname,details={},options)=>cmd(who,'',{mode:'deathnote',item:'4',dnname,dndeath:'Tidepool Tango',
    dngender:identity.gd,dnicon:String(identity.icon),...details},options)
  const count=async()=>Number((await player(a)).itms4)
  const population=async()=>row('SELECT alivenum,deathnum FROM bra_game WHERE groomid=0')
  await book(a,real,5)
  const form=await cmd(a,'itm4')
  assert.match(form.innerHTML.cmd,/name="dnname"/)
  assert.match(form.innerHTML.cmd,/name="dnicon"/)
  assert.match(form.innerHTML.cmd,/name="item" value="4"/)
  await note(a,'')
  assert.match(line(await note(a,a)),/yourself/)
  assert.equal(await count(),5)
  const start=await population()
  for(const [target,detail] of [['Eclipse',{}],[b,{dnicon:'999'}],[b,{dngender:identity.gd==='f'?'m':'f'}]]){
    assert.match(line(await note(a,target,detail)),/nothing happened/)
    assert.equal((await player(b)).hp,identity.hp)
    assert.deepEqual(await population(),start)
  }
  assert.equal(await count(),2)
  const nonce={nonce:'paper_final_number_001'}
  const result=await note(a,b,{},nonce)
  log('resolution',line(result).slice(0,200))
  const dead=await player(b)
  const owner=await player(a)
  assert.deepEqual([dead.hp,dead.state,dead.bid,owner.killnum],[0,28,owner.pid,1])
  assert.equal(await count(),1)
  assert.ok(dead.deathtime)
  const after=await population()
  assert.equal(after.alivenum,start.alivenum-1)
  assert.equal(after.deathnum,start.deathnum+1)
  const reports=()=>row("SELECT count(*) n FROM bra_newsinfo WHERE news='death28'")
  const once=await reports()
  assert.equal(once.n,1)
  assert.match(line(await challenge(c,b)),/dead/)
  await restart()
  clock.attach(t.world)
  assert.deepEqual(await note(a,b,{},nonce),result)
  assert.equal(await count(),1)
  // A new attempt after a death still uses a page. It must not debit
  // the roster again, replace a cause of death, or issue another kill.
  const second=await note(a,b,{dndeath:'Second entry'})
  log('spent',line(second).slice(0,166),await population(),await reports())
  assert.equal(await count(),0)
  assert.deepEqual(await population(),after)
  assert.deepEqual(await reports(),once)
  assert.equal((await player(a)).killnum,1)
  assert.equal((await player(b)).deathtime,dead.deathtime)
  for(const language of locales){
    const news=strip(await send(a,'news',undefined,{language}))
    assert.doesNotMatch(news,/[⟬⟦⟪]/)
    assert.ok(news.includes(b)&&news.includes('Tidepool Tango'))
    assert.ok(!news.includes('Second entry'))
    if(language==='en')log('news',news.slice(0,323))
  }
  const survivor=await player(a)
  await book(c,replica)
  const fake=await note(c,a,{dnicon:'991'})
  log('replica',line(fake).slice(0,251))
  assert.equal((await player(a)).hp,survivor.hp)
  const self=await player(c)
  assert.equal(self.hp,0)
  assert.equal(self.state,28)
  assert.equal(self.itm4,'')
  assert.equal((await population()).alivenum,start.alivenum-2)
  return {calls:calls.n,players:start.alivenum,news:(await reports()).n}
})
