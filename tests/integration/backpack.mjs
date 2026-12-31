// Real equipment, item management and map drop paths. Use distinct marker
// data for two copies of one item and check sparse indices after a restart.
import assert from 'node:assert/strict'
import {playSolo,inventory,contents,token} from './solo.mjs'
const bag=token('i02169'),knife=token('i00588'),landmine=token('i00567'),bread=token('i00947')
const parse=s=>typeof s==='string'?JSON.parse(s||'[]'):s
const stored=p=>parse(p.itembag)
const data=n=>({serial:n,label:'Item '+n,details:[3,7]})
const pack=[bag,'DB',5,'5','^',JSON.stringify(data(22))]
const supply=(n,id=knife,kind='WK',attrs='en',para=data(n))=>[id,kind,n,'7',attrs,JSON.stringify(para)]
const normal={arb:'',arbk:'',arbe:0,arbs:0,arbsk:'',arbpara:'',itembag:'[]',getitem:'[]',itmnum:0,itmnumlimit:0}
const slots=p=>Object.keys(stored(p))
const combinations=(...n)=>Object.fromEntries(n.map(i=>['mitm'+i,String(i)]))
export const backpack=(database,log=()=>{})=>playSolo(database,async t=>{
  const {arrange,player,advance,cmd,row,text,render,restart}=t
  let turns=0
  const send=async(command,values={},mode='itemmain')=>{
    advance(3500)
    const result=await cmd({mode,command,...values},{seed:716+turns,language:['zh-Hans','en','zh-Hant'][turns++%3]})
    for(const lang of ['en','zh-Hans','zh-Hant']){
      const line=text(result,lang)
      assert.doesNotMatch(line,/[⟬⟦⟪]/)
      if(lang==='en')assert.doesNotMatch(line,/\p{Script=Han}/u)
    }
    const p=await player()
    const html=render(result.globals.gamedata?.innerHTML?.cmd??'')
    log(turns,command,values.itemcmd??'',text(result).slice(0,104),p.itmnum,p.itmnumlimit,slots(p).join(','))
    assert.equal(p.itmnum,slots(p).length)
    return {p,html,note:text(result)}
  }
  const action=(command,values)=>send(command,values,'command')
  const store=(...i)=>send('itemencase',combinations(...i))
  const take=i=>send('usebagitm_'+i)
  const move=(a,b)=>send('itemmove',{from:String(a),to:String(b)})
  const menu=itemcmd=>action('itemmain',{itemcmd})
  const dropped=async start=>t.world.store.turn(({view})=>view.read('SELECT * FROM bra_mapitem WHERE iid>? ORDER BY iid',start))
  const latest=async()=>Number((await row('SELECT max(iid) n FROM bra_mapitem')).n)
  const seed={...normal,pls:2,pgroup:0,state:0,action:'',bid:0,hp:500,mhp:500,sp:500,msp:500,club:0}
  await arrange({...seed,...inventory({1:pack,2:supply(21),3:supply(31,landmine,'TO',''),4:supply(41),
    5:supply(51,bread,'HS','v'),6:supply(61,knife,'WK','','')})})
  const denied=await store(2)
  assert.equal(denied.p.itm2,knife)
  assert.equal(denied.p.itmnum,0)
  const equipped=await action('itm1')
  assert.equal(equipped.p.arb,bag)
  assert.equal(equipped.p.arbsk,'^')
  assert.equal(equipped.p.itmnumlimit,5)
  assert.match((await menu('itemencase')).html,/name="mitm2"/)
  const stuff=await store(2,3,4,5)
  assert.equal(stuff.p.itm5,bread)
  assert.deepEqual(slots(stuff.p),['0','1','2'])
  assert.deepEqual(parse(stored(stuff.p)[2].itmpara),data(41))
  assert.equal(stuff.p.itm2,'')
  const info=await send('iteminfo')
  assert.match(info.note,/3\s*\/\s*5/)
  assert.match(info.note,/Land Mine/)
  assert.match(info.note,/Shock\+Piercing/)
  assert.match(info.note,/Backpack slots used/)
  assert.match((await menu('itemout')).html,/usebagitm_1/)
  const first=await take(1)
  assert.deepEqual(slots(first.p),['0','2'])
  const index=contents(first.p).findIndex(item=>item[0]===landmine)
  assert.ok(index>=1)
  assert.deepEqual(parse(first.p['itmpara'+index]),data(31))
  const after=await restart()
  assert.deepEqual(stored(after),stored(first.p))
  const invalid=await take(1)
  assert.deepEqual(contents(invalid.p),contents(after))
  assert.deepEqual(stored(invalid.p),stored(after))
  assert.equal((await move(index,6)).p.itm6,landmine)
  const swapped=await move(6,3)
  assert.equal(swapped.p.itm3,landmine)
  assert.equal(swapped.p.itm6,'')
  assert.deepEqual(parse(swapped.p.itmpara3),data(31))
  await arrange({itmpara1:JSON.stringify({fcg_phantom:1}),itmsk5:'V'})
  const protectedItems=await store(1,5)
  assert.equal(protectedItems.p.itm1,knife)
  assert.equal(protectedItems.p.itm5,bread)
  assert.deepEqual(slots(protectedItems.p),['0','2'])
  await arrange({...inventory({1:supply(71),2:supply(81),3:supply(91),4:supply(101)})})
  const full=await store(1,2,3,4)
  assert.deepEqual(slots(full.p),['0','2','3','4','5'])
  assert.equal(full.p.itm4,knife)
  assert.equal(full.p.itme4,101)
  assert.equal((await take(2)).p.itmnum,4)
  // When capacity is damaged the last entries disappear once, in order.
  await arrange({arbs:2})
  const shrunk=await action('menu')
  assert.deepEqual(slots(shrunk.p),['0','3'])
  assert.deepEqual(parse(stored(shrunk.p)[3].itmpara),data(71))
  assert.deepEqual(stored((await action('menu')).p),stored(shrunk.p))
  // Unequipping keeps the contents, discarding the last bag drops them.
  await arrange(inventory())
  const off=await send('offarb')
  const held=contents(off.p).findIndex(x=>x[0]===bag)
  assert.ok(held>=1)
  assert.deepEqual(stored(off.p),stored(shrunk.p))
  // A refused discard and discarding a spare are both non-destructive.
  const possible=await latest()
  await arrange({['itmsk'+held]:'^V'})
  const refusedDrop=await send('dropitm'+held)
  assert.equal(refusedDrop.p['itm'+held],bag)
  assert.deepEqual(stored(refusedDrop.p),stored(shrunk.p))
  assert.equal((await dropped(possible)).length,0)
  const spare=held===6?5:6
  await arrange({['itmsk'+held]:'^',['itm'+spare]:bag,['itmk'+spare]:'DB',['itme'+spare]:3,
    ['itms'+spare]:'3',['itmsk'+spare]:'^',['itmpara'+spare]:JSON.stringify(data(32))})
  const kept=await send('dropitm'+spare)
  assert.deepEqual(stored(kept.p),stored(shrunk.p))
  assert.deepEqual((await dropped(possible)).map(x=>parse(x.itmpara).serial),[32])
  const start=await latest()
  const gone=await send('dropitm'+held)
  assert.equal(gone.p['itm'+held],'')
  assert.equal(gone.p.itmnum,0)
  assert.deepEqual(slots(gone.p),[])
  const ground=await dropped(start)
  assert.equal(ground.length,3)
  assert.deepEqual(ground.map(x=>parse(x.itmpara).serial).sort((a,b)=>a-b),[21,22,71])
  assert.ok(ground.every(x=>x.pls===2))
  assert.ok(ground.filter(x=>x.itm===knife).every(x=>x.itmsk==='en'&&x.itms==='7'))
  assert.deepEqual(slots(await restart()),[])
  assert.equal((await dropped(start)).length,3)
  // Only the three new drops can be encountered here. Pick them up with
  // ordinary searches and menu commands, then restart a second time.
  await t.world.store.turn(({view})=>{
    view.write('UPDATE bra_game SET weather=0 WHERE groomid=0')
    view.write('UPDATE bra_players SET pls=3 WHERE pls=2 AND type<>0')
    view.write('UPDATE bra_maptrap SET pls=3 WHERE pls=2')
    view.write('UPDATE bra_mapitem SET pls=3 WHERE pls=2 AND iid<=?',start)
  })
  await arrange({sp:1000,msp:1000})
  const picked=[]
  for(let i=0;i<60&&picked.length<3;i++){
    const found=await action('search')
    if(!found.p.itms0||found.p.itms0==='0')continue
    const serial=parse(found.p.itmpara0).serial
    assert.deepEqual(parse(found.p.itmpara0),data(serial))
    assert.ok(!picked.includes(serial))
    const after=await send('itemget')
    const row=contents(after.p).slice(1).find(x=>x[0]&&parse(x[5]).serial===serial)
    assert.ok(row,'Dropped item did not return to inventory')
    assert.deepEqual(parse(row[5]),data(serial))
    picked.push(serial)
  }
  assert.deepEqual(picked.sort((a,b)=>a-b),[21,22,71])
  assert.equal((await dropped(start)).length,0)
  const saved=contents(await restart()).slice(1).filter(x=>x[0]).map(x=>parse(x[5]).serial)
  assert.deepEqual(saved.sort((a,b)=>a-b),picked)
  return {turns,ground:ground.length,picked}
})
