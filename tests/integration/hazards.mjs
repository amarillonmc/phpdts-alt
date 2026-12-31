// Check trap and food effects between independent accounts. Make a quiet
// test area and provide the gear, but never call the damage routines directly.
import assert from 'node:assert/strict'
import {players} from './players.mjs'
import {inventory,token} from './solo.mjs'
const locales=['en','zh-Hans','zh-Hant']
const bread=(e,qty='1')=>[token('i00947'),'HH',e,qty,'']
const dose=()=>[token('i00751'),'Y',1,'1','']
const mine=(power,k='TN')=>[token('i00567'),k,power,'1','']
const detector=(power,n='1')=>[token('i01916'),'U',power,n,'']
const bare={pls:2,pgroup:0,club:0,state:0,action:'',bid:0,inf:'',nick:'0',hp:400,mhp:400,sp:400,msp:400,art:'',artk:'',arte:0,arts:'0',artsk:'',artpara:''}
const equipped=item=>item?{art:token(item),artk:'A',arte:1,arts:'1'}:{}
const plain=s=>(s||'').replace(/<br\s*\/?>/gi,'\n').replace(/<[^>]+>/g,'').trim()
export const hazards=(database,log=()=>{})=>players(database,async t=>{
  const {users:[owner,recipient,walker],cmd,enter,player,row,restart}=t
  const set=(query,...args)=>t.world.store.turn(({view})=>view.write(query,...args))
  const ready=(name,data)=>set('UPDATE bra_players SET '+Object.keys(data).map(key=>key+'=?').join(',')+
    ' WHERE type=0 AND name=?',...Object.values(data),name)
  const gear=(name,items,extra={})=>ready(name,{...bare,...inventory(items),...extra})
  const traps=()=>t.world.store.turn(({view})=>view.read('SELECT * FROM bra_maptrap WHERE pls=2 ORDER BY tid'))
  let now=Date.now(),actions=0
  const clock=()=>{
    const next=t.world.arena.request.bind(t.world.arena)
    t.world.arena.request=(view,input)=>{
      if(input.page==='command')input={...input,now:now+=5800,seed:981+actions++}
      return next(view,input)
    }
  }
  const act=async(who,command,extra={},options={})=>{
    const packet=await cmd(who,command,extra,options)
    const note=plain(packet.innerHTML.log)
    log(who,command,note.slice(-124))
    assert.doesNotMatch(note,/[⟪⟫⟦⟧⟬⟭]/)
    if(!options.language||options.language==='en')assert.doesNotMatch(note,/\p{Script=Han}/u)
    return {packet,note}
  }
  clock()
  for(const name of t.users)await enter(name)
  const maker=await player(owner),other=await player(recipient),last=await player(walker)
  await set('UPDATE bra_game SET weather=0 WHERE groomid=0')
  await set('UPDATE bra_players SET pls=8 WHERE pls=2 AND type>0')
  await set('UPDATE bra_maptrap SET pls=8 WHERE pls=2')
  await set('UPDATE bra_mapitem SET pls=8 WHERE pls=2')
  await gear(owner,{1:mine(79),2:mine(80),3:mine(399,'TNc')})
  await gear(walker,{1:detector(80),2:detector(80),3:detector(79)})
  for(const k of [1,2])await act(owner,'itm'+k)
  assert.deepEqual((await traps()).map(t=>[t.itmk,t.itme,Number(t.itmsk)]),[['TO',79,maker.pid],['TO',80,maker.pid]])
  assert.equal((await player(owner)).wd,maker.wd+2)
  const first=await act(walker,'itm1')
  assert.deepEqual((await traps()).map(t=>t.itme),[79])
  const miss=await act(walker,'itm2')
  assert.equal((await traps()).length,1)
  await act(walker,'itm3',{},{language:'zh-Hant'})
  assert.equal((await traps()).length,0)
  assert.equal((await player(walker)).itms3,'0')

  // Carry prepared food through the normal teammate hand-off. A second
  // command with the same request ID must not consume a second portion.
  const share=async item=>{
    await gear(recipient,{},{teamID:'League'})
    await ready(owner,{teamID:'League',action:'team',bid:other.pid})
    await act(owner,'itm'+item,{mode:'senditem',message:'Bread'})
    assert.equal((await player(owner))['itm'+item],'')
    const sent=await player(recipient)
    assert.equal(sent.itm1,token('i00947'))
    await ready(owner,{action:'',bid:0,teamID:''})
    await ready(recipient,{teamID:''})
    return sent
  }
  const lace=async (amount,club=0,art='',count='1')=>{
    await gear(owner,{1:dose(),2:bread(amount,count)},{club,...equipped(art)})
    const menu=await act(owner,'itm1')
    assert.match(menu.packet.innerHTML.cmd,/name="itmp" value="1"/)
    await act(owner,'itm2',{mode:'item',usemode:'poison',itmp:'1'})
    const p=await player(owner)
    assert.equal(p.itm1,'')
    return p
  }
  const purified=await lace(50,0,'i00048')
  assert.equal(purified.itmk2,'HH')
  assert.equal((await lace(50)).itmk2,'PH')
  assert.equal((await lace(51,0,'i00980','2')).itmk2,'PH1')
  const box=await share(2)
  assert.equal(box.itmk1,'PH1')
  assert.equal(Number(box.itmsk1),maker.pid)
  await restart()
  clock()
  const eat=()=>act(recipient,'itm1',{},{nonce:'bite_food_once_0001'})
  const [a,b]=await Promise.all([eat(),eat()])
  assert.deepEqual(a,b)
  assert.ok(a.note.includes(owner)&&a.note.includes('77'))
  const hit=await player(recipient)
  assert.deepEqual([hit.hp,hit.itms1,hit.inf],[323,'1','p'])
  assert.equal(JSON.parse(hit.clbpara).c25_poison_owner,maker.pid)
  assert.equal(JSON.parse(hit.itmpara1).c25_poison_done,1)
  const report=await row("SELECT * FROM bra_newsinfo WHERE news='poison' ORDER BY nid DESC LIMIT 1")
  assert.equal(report.a,recipient)
  assert.equal(report.b,owner)
  assert.equal(report.c,token('i00947'))
  await act(recipient,'itm1',{},{language:'zh-Hant'})
  assert.equal((await player(recipient)).hp,246)
  const fatal=await lace(203,8)
  assert.equal(fatal.itmk2,'PH2')
  await share(2)
  const killed=await act(recipient,'itm1')
  assert.ok(killed.note.includes('406')&&killed.note.includes(owner))
  const dead=await player(recipient)
  assert.ok(dead.hp<=0&&dead.state>=10)
  assert.equal((await player(owner)).killnum,1)
  await gear(owner,{3:mine(399,'TNc')})
  await act(owner,'itm3')
  assert.equal((await traps())[0].itmk,'TOc')
  await ready(owner,{pls:8})
  await ready(recipient,{pls:8})
  await gear(walker,{},{sp:5000,msp:5000})
  await restart()
  clock()
  for(let i=0;i<32&&(await traps()).length;i++)await act(walker,'search',{},{language:locales[i%3]})
  assert.equal((await traps()).length,0)
  const gone=await player(walker)
  assert.ok(gone.hp<=0&&gone.state>=10)
  assert.equal((await player(owner)).killnum,2)
  const trap=await row("SELECT * FROM bra_newsinfo WHERE news='trap' ORDER BY nid DESC LIMIT 1")
  assert.deepEqual([trap.a,trap.b,trap.c],[walker,owner,token('i00567')])
  const reply=await row("SELECT log FROM bra_log WHERE toid=? AND type='b' ORDER BY lid DESC LIMIT 1",maker.pid)
  for(const language of locales){
    const text=plain(t.world.catalog.render(reply.log,language))
    assert.ok(text.includes(walker)&&text.includes(t.world.catalog.title(language,'i00567')))
    assert.doesNotMatch(text,/[⟦⟧⟪⟫]/)
  }
  await restart()
  const stable=await row('SELECT alivenum,deathnum FROM bra_game WHERE groomid=0')
  assert.deepEqual([stable.alivenum,stable.deathnum],[1,2])
  assert.equal((await player(walker)).pid,last.pid)
  for(const use of [first,miss]){
    const hint=use.note.split('\n').filter(line=>!/used up|ran out|is gone/i.test(line)).join(' ')
    assert.ok(hint.includes('Mine Detector'),use.note)
  }
  return {actions,dead:stable.deathnum,defused:2,trap:gone.state,food:dead.state}
})
