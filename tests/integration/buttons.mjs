// Two distinct rolls. Console uses a d100, item_ending uses 1–10.
// Intercept only those independent draws in this isolated test world.
import assert from 'node:assert/strict'
import {players} from './players.mjs'
import {inventory,token,contents} from './solo.mjs'
import {chance} from '../../packages/engine/chance.mjs'
const users=['Amber','Birch','Coral','Delta','Elm','Flint']
const button=token('i00710')
const flags=p=>JSON.parse(p.clbpara)
const slots=p=>contents(p).map(v=>v[0])
const strip=s=>String(s??'').replace(/<[^<>]+>/g,'').trim()
export const buttons=(database,log=()=>{})=>players(database,async t=>{
  const {users:[none,inert,lose,left,right,winner],cmd,send,enter,player,row,restart}=t
  const panel=async who=>(await send(who,'api')).playerState.controlPanel
  const match=()=>row('SELECT * FROM bra_game WHERE groomid=0')
  const history=()=>t.world.store.turn(({view})=>view.read("SELECT a FROM bra_newsinfo WHERE news='death30' ORDER BY nid").map(r=>r.a))
  const arrange=(name,fields)=>t.world.store.turn(({view})=>view.write(
    'UPDATE bra_players SET '+Object.keys(fields).map(k=>k+'=?').join(',')+' WHERE type=0 AND name=?',
    ...Object.values(fields),name))
  for(const name of users)await enter(name)
  assert.equal(await panel(none),null)
  const csl='consle_dbutton'
  await cmd(none,csl)
  assert.ok(!flags(await player(none)).diceRolled)
  assert.deepEqual(await history(),[])
  const game=await match()
  const offset=t.world.arena.settings.utcOffsetMinutes*60
  let age=10,digit=0,dice=0,uses=0,pressed=0
  const attach=()=>{
    const world=t.world
    const original=world.arena.request.bind(world.arena)
    const random=chance({seed:1981}).random
    world.arena.request=(view,input)=>{
      const now=1000*(game.starttime-offset+age)
      if(input.page!=='command')return original(view,{...input,now})
      const overrides={...input.overrides,
        random_int:(lo,hi)=>{
          if(lo===0&&hi===99&&input.post.command===csl){dice++;return digit}
          return random(lo,hi)
        },
        rand:(lo,hi)=>{
          if(lo===1&&hi===10&&input.post.command==='itm1'){uses++;return digit}
          return random(lo,hi)
        }}
      return original(view,{...input,now,overrides})
    }
  }
  attach()
  const click=async (who,roll,action=csl,opts={})=>{
    age+=3
    digit=roll
    const response=await cmd(who,action,{},opts)
    const p=await player(who)
    const msg=strip(response.innerHTML?.log)
    log(who,action,roll,p.state,p.hp,p.itm1,msg.slice(-179),response.url??'')
    if(!opts.language)assert.doesNotMatch(msg,/\p{Script=Han}/u)
    assert.doesNotMatch(msg,/[⟬⟦⟪]/)
    pressed++
    return {msg,p,response}
  }
  // The actual terminal unlock is also exercised in terminal.mjs.
  for(const name of users){
    const p=await player(name)
    await arrange(name,{...inventory(),action:'',bid:0,state:0,club:0,inf:'',horizon:0,pgroup:0,
      clbpara:JSON.stringify({...flags(p),console:1})})
    assert.ok(!(await panel(name)).noButton)
  }
  for(const roll of [0,74]){
    const {msg,p}=await click(none,roll)
    assert.match(msg,/did anything happen/i)
    assert.ok(!flags(p).nobutton&&!slots(p).includes(button)&&p.hp>0)
  }
  assert.equal(flags(await player(none)).diceRolled,2)
  const opt={nonce:'terminal_button_unlock_01'}
  const start=await click(inert,75,csl,opt)
  assert.match(start.msg,/button pops right out/i)
  assert.equal(start.p.itm1,button)
  assert.equal(start.p.itmk1,'Z')
  assert.equal(Number(start.p.itms1),1)
  assert.equal((await panel(inert)).noButton,1)
  assert.ok(!start.response.innerHTML.cmd?.includes('consle_dbutton'))
  await restart()
  attach()
  assert.deepEqual((await click(inert,99,csl,opt)).response,start.response)
  assert.equal(dice,3)
  const hidden=await click(inert,99)
  assert.match(hidden.msg,/Invalid command/)
  assert.equal(dice,3)
  assert.equal(slots(hidden.p).filter(v=>v===button).length,1)
  assert.equal(flags(hidden.p).diceRolled,1)
  const empty=await click(inert,4,'itm1')
  assert.equal(empty.p.itm1,'')
  assert.ok(empty.p.hp>0)
  assert.match(empty.msg,/press the Strange Button, but nothing/)
  assert.equal((await panel(inert)).noButton,1)
  for(const [name,roll]of [[left,95],[right,99]]){
    const {p}=await click(name,roll,csl,{language:name===left?'zh-Hans':'zh-Hant'})
    assert.deepEqual([p.state,p.hp],[30,0])
    assert.ok(!slots(p).includes(button))
  }
  assert.equal((await click(lose,94)).p.itm1,button)
  const fatal=await click(lose,8,'itm1')
  assert.deepEqual([fatal.p.state,fatal.p.hp],[30,0])
  assert.deepEqual(await history(),[left,right,lose].map(name=>'0|'+name))
  assert.equal((await click(winner,94)).p.itm1,button)
  const finale={nonce:'terminal_button_finale_01'}
  const end=await click(winner,7,'itm1',finale)
  const result=await match()
  assert.deepEqual([result.gamestate,result.winmode,result.winner],[0,5,winner])
  assert.equal(end.response.url,'end.php')
  assert.equal(end.p.state,6)
  assert.deepEqual([dice,uses],[7,3])
  const paid=()=>row('SELECT validgames,wingames,credits,credits2 FROM bra_users WHERE username=?',winner)
  const archive=()=>row('SELECT name,vnum,wmode FROM bra_winners WHERE gid=?',game.gamenum)
  const award=await paid()
  log('ledger',award)
  assert.deepEqual([award.credits,award.credits2],[100,110])
  assert.deepEqual([award.validgames,award.wingames],[1,1])
  assert.deepEqual({...await archive()},{name:winner,vnum:users.length,wmode:5})
  await restart()
  attach()
  assert.deepEqual((await click(winner,10,'itm1',finale)).response,end.response)
  assert.equal(uses,3)
  assert.deepEqual(await paid(),award)
  assert.deepEqual(await history(),[left,right,lose].map(name=>'0|'+name))
  return {pressed,dice,uses,winner,mode:result.winmode}
},{users})
