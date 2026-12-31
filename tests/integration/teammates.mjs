// Real team creation, discovery in an empty area, layout refresh, delivery,
// both observers, and conditions that can change after the menu was shown.
import assert from 'node:assert/strict'
import {players} from './players.mjs'
import {battleClock,sparring,strip} from './duel-flow.mjs'
import {inventory,token,contents} from './solo.mjs'
const knife=token('i00588')
const parcel=n=>[knife,'WK',65+n,'12','en',JSON.stringify({serial:n,stats:[13,21]})]
const api={get:{is_new:'1'}}
const locales=['en','zh-Hans','zh-Hant']

export const teammates=(database,log=()=>{})=>players(database,async t=>{
  const {users:[a,b],enter,cmd,send,player,restart,row}=t
  const clock=battleClock()
  clock.attach(t.world)
  const resume=async()=>{await restart();clock.attach(t.world)}
  await enter(a)
  await enter(b)
  const {a:left,b:right}=await sparring(t.world,a,b)
  const set=(p,values)=>t.world.store.turn(({view})=>view.write(
    'UPDATE bra_players SET '+Object.keys(values).map(k=>k+'=?').join(',')+' WHERE pid=?',
    ...Object.values(values),p.pid))
  const team={mode:'team',nteamID:'RedKites',nteamPass:'0001370491',ticon:'4'}
  await cmd(a,'teammake',team)
  assert.equal((await player(a)).teamID,team.nteamID)
  await cmd(b,'teamjoin',{...team,nteamPass:'1370491'})
  assert.equal((await player(b)).teamID,'')
  await cmd(b,'teamjoin',team)
  assert.equal((await player(b)).teamID,team.nteamID)
  const source=inventory({1:parcel(18),2:parcel(75),4:[...parcel(23).slice(0,4),'V',''],
    6:[...parcel(21).slice(0,5),JSON.stringify({fcg_phantom:1})]})
  await set(left,source)
  await set(right,{...inventory({1:parcel(31),3:parcel(77)}),lvl:14,tactic:1,pose:2})
  clock.set(517)
  let searches=0,views=0
  for(;searches<55;){
    const packet=await cmd(a,'search')
    searches++
    const me=await player(a)
    if(me.action==='team'){
      assert.match(packet.innerHTML.cmd,/value="senditem"/)
      assert.match(strip(packet.innerHTML.log),/You spot your teammate Birch\s*!/)
      assert.equal(me.bid,right.pid)
      break
    }
    assert.equal(me.action,'')
  }
  assert.equal((await player(a)).action,'team')
  const before=await player(a)
  await resume()
  for(const language of locales){
    const doc=await send(a,'game',undefined,{language})
    assert.match(doc,/name="mode" value="senditem"/)
    assert.match(doc,/name="message"/)
    assert.match(doc,/name="itm2"/)
    assert.ok(!doc.includes(team.nteamPass))
    const result=await send(a,'game',undefined,{...api,language})
    const {findEnemy,findTeam}=result.searchState
    log('mate',language,JSON.stringify(findTeam)?.slice(0,233))
    assert.equal(findEnemy,null)
    assert.equal(findTeam?.name,b)
    assert.equal(+findTeam.level,14)
    assert.ok(findTeam.hp&&findTeam.mp&&findTeam.weapon&&findTeam.pose&&findTeam.tactic)
    assert.ok(!JSON.stringify(result).includes(team.nteamPass))
    assert.ok(!JSON.stringify(findTeam).includes('serial'))
    views+=2
  }
  assert.deepEqual(contents(await player(a)),contents(before))
  const give=async(command,message='',options)=>{
    const packet=await cmd(a,command,{mode:'senditem',message},options)
    const line=strip(packet.innerHTML?.log??packet.actionLog)
    assert.doesNotMatch(line,/[⟬⟦⟪\p{Script=Han}]/u)
    log(command,line.slice(-142))
    return line
  }
  const tally=async()=>Number((await row("SELECT count(*) n FROM bra_newsinfo WHERE news='senditem'")).n)
  const receipt={nonce:'first_transfer_01'}
  const message='Keep it close, Birch!'
  const sent=await give('itm2',message,receipt)
  assert.ok(sent.includes(message))
  assert.match(sent,/You give Fruit Knife to Birch/)
  assert.equal(await tally(),1)
  await resume()
  assert.equal(await give('itm2',message,receipt),sent)
  assert.equal(await tally(),1)
  const own=contents(await player(a)),got=contents(await player(b))
  assert.equal(own[2][0],'')
  assert.ok(!own[2][5])
  assert.deepEqual(own[1],parcel(18))
  assert.deepEqual(got.slice(1,4),[parcel(31),parcel(75),parcel(77)])
  const notice=await row("SELECT log FROM bra_log WHERE toid=? AND type='t' ORDER BY lid DESC LIMIT 1",right.pid)
  const memo=await row("SELECT log FROM bra_log WHERE toid=? AND type='c' ORDER BY lid DESC LIMIT 1",right.pid)
  for(const language of locales){
    const render=value=>strip(t.world.catalog.render(value,language))
    const news=strip(await send(a,'news',undefined,{language}))
    assert.ok(news.includes(a)&&news.includes(b))
    assert.ok(render(memo.log).includes(message))
    assert.ok(render(notice.log).includes(a))
    if(language==='en')assert.match(render(notice.log),/Amber gives you Fruit Knife/)
  }
  const prompt=()=>set(left,{action:'team',bid:right.pid})
  const check=async(command,expected)=>{
    await prompt()
    const old=contents(await player(b))
    const line=await give(command)
    assert.match(line,expected)
    assert.deepEqual(contents(await player(a)),own)
    assert.deepEqual(contents(await player(b)),old)
    assert.equal(await tally(),1)
  }
  await check('itm4',/scratch your head/)
  await check('itm6',/phantom/)
  await check('itm2',/doesn’t exist/)
  await check('itm0',/doesn’t exist/)
  await set(right,inventory(Object.fromEntries(Array.from({length:6},(_,i)=>[i+1,parcel(i+1)]))))
  await check('itm1',/no room/)
  const hidden=async()=>{
    await prompt()
    const data=await send(a,'game',undefined,api)
    assert.equal(data.searchState.findTeam,null)
    assert.equal(data.searchState.findEnemy,null)
    assert.doesNotMatch(await send(a,'game'),/name="mode" value="senditem"/)
    views+=2
  }
  await set(right,{...inventory(),pgroup:1})
  await hidden()
  await check('itm1',/already left/)
  await set(right,{pls:3,pgroup:0})
  await hidden()
  await check('itm1',/already left/)
  await set(right,{pls:2,hp:0})
  await hidden()
  await check('itm1',/is dead/)
  await set(right,{hp:2000})
  await prompt()
  const goodbye=await give('back','See you!')
  assert.ok(goodbye.includes('See you!'))
  assert.equal((await player(a)).action,'')
  await prompt()
  await cmd(b,'team',{teamcmd:'teamquit'})
  assert.equal((await player(b)).teamID,'')
  await hidden()
  await check('itm1',/isn’t on your team/)
  return {searches,views,transfers:await tally()}
})
