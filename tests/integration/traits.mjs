// Perform real Code Fragment operations. Pin two of the fields available
// this round. Give the same objects unrelated labels in all three catalogs.
import assert from 'node:assert/strict'
import {playSolo,inventory,contents,token} from './solo.mjs'

const source=token('i00006'),first=token('f00106'),second=token('f00107'),knife=token('i00588')
const target=[knife,'WK',65,'8','en']
const item=[knife,'WK',35,'13','ec']
const naming=[source,'DB',14,'6','']
const info=p=>JSON.parse(p.clbpara)
const locales=['zh-Hans','en','zh-Hant']

export async function fragmentsForTest(world,pid,clbpara){
  const skillpara={c21_discovery:{rank:1,count:3,frag:first},c21_stormedge:{ms:0},c21_sacrifice:{active:0}}
  const state={...JSON.parse(clbpara),skill:Object.keys(skillpara),skillpara,consumpt:0}
  await world.store.turn(({view})=>{
    const game=JSON.parse(view.read('SELECT gamevars FROM bra_game WHERE groomid=0')[0].gamevars)
    game.name_fragment_list=[[],[first,second],[],[]]
    view.write('UPDATE bra_game SET gamevars=? WHERE groomid=0',JSON.stringify(game))
    view.write('UPDATE bra_players SET club=21,lvl=16,rage=100,clbpara=?,hp=500,mhp=500,sp=500,msp=500,pls=2,state=0 WHERE pid=?',JSON.stringify(state),pid)
  })
}

export const traits=(database,log=()=>{})=>playSolo(database,async t=>{
  const {player,initial,advance,cmd,arrange,text,render,restart}=t
  await fragmentsForTest(t.world,initial.pid,initial.clbpara)
  const base=(await player()).clbpara
  const rename=()=>{
    for(const [index,lang] of locales.entries()){
      const labels=t.world.catalog.labels[lang]
      labels.i00006='Variant '+index
      labels.f00106='Key '+index
      labels.f00107='Field '+index
    }
  }
  rename()
  const kit=async(items,data={})=>arrange({...inventory(items),club:21,hp:500,mhp:500,sp:500,msp:500,
    rage:100,lvl:16,exp:0,state:0,action:'',bid:0,clbpara:base,...data})
  let turns=0
  const step=async(s,choice,choice2,options={})=>{
    const params={mode:'command',command:'special',sp_cmd:'sp_'+s+'_trait'+(choice==null?'':'_selected')}
    if(choice!=null)params.choice=String(choice)
    if(choice2!=null)params.choice2=String(choice2)
    advance(3200)
    const result=await cmd(params,{language:locales[turns++%3],...options})
    const note=text(result),p=await player()
    const menu=render(result.globals.gamedata?.innerHTML?.cmd??'')
    log(params.sp_cmd,choice,choice2,note.slice(0,104),p.hp,p.sp,p.rage)
    for(const lang of locales)assert.doesNotMatch(text(result,lang),/[⟬⟦⟪]/u)
    assert.doesNotMatch(note,/\p{Script=Han}/u)
    assert.doesNotMatch(menu,/[⟬⟦⟪]/u)
    return {p,note,menu}
  }
  const extract=choice=>step('extract',choice)
  const merge=(a,b)=>step('add',a,b)
  await kit({1:naming,2:item,3:item,4:item,5:target})
  const firstView=await step('extract')
  for(const name of ['itm','itme','itms','itmsk'])assert.ok(firstView.menu.includes("'"+name+"1'"))
  const field=await extract('itm1')
  assert.equal(field.p.itmk1,'🥚')
  assert.equal(field.p.sp,500)
  assert.ok(field.p.itm1.includes(first+second))
  assert.ok(field.note.includes('Key 1'))
  assert.deepEqual(info(field.p).skillpara.c21_discovery,{rank:2,count:4,frag:token('v00013')})
  const effect=await extract('itme2')
  assert.deepEqual(contents(effect.p)[2].slice(1,5),['🥚',35,'1',''])
  assert.equal(effect.p.sp,465)
  const durability=await extract('itms3')
  assert.deepEqual(contents(durability.p)[3].slice(1,5),['🥚',0,'14',''])
  assert.equal(durability.p.sp,452)
  const attr=await extract('itmsk4')
  assert.deepEqual(contents(attr.p)[4].slice(1,5),['🥚',0,'1','ec'])
  assert.equal(attr.p.sp,382)
  assert.match((await step('add')).menu,/name="choice2"/)
  for(const [a,b] of [[1,1],[5,1],[0,2],[6,2],[3,7]]){
    assert.deepEqual(contents((await merge(a,b)).p),contents(attr.p))
  }
  await merge(1,2)
  await merge(2,3)
  const mixed=await merge(3,4)
  assert.deepEqual(contents(mixed.p)[4].slice(1,5),['🥚',35,'14','ec'])
  assert.equal(mixed.p.rage,100)
  assert.ok(mixed.p.itm4.includes(first+second))
  await restart()
  rename()
  await arrange({rage:49})
  assert.deepEqual(contents((await merge(4,5)).p),contents(mixed.p))
  await arrange({rage:50})
  const result=await merge(4,5)
  assert.equal(result.p.rage,0)
  assert.equal(result.p.itm4,'')
  assert.deepEqual(contents(result.p)[5].slice(0,5),[first+second+'🥚'+knife,'WK',Math.trunc(100*1.15*1.15),'21','ecn'])
  for(const [index,lang] of locales.entries()){
    const display=render(result.p.itm5,lang)
    assert.ok(display.includes('Key '+index)&&display.includes('Field '+index))
  }
  // The new occurrence of a field counts for power but is not repeated
  // twice in the visible prefix. Width is the design value, not UTF-8 bytes.
  await arrange({itm1:field.p.itm1,itmk1:'🥚',itme1:0,itms1:'1',rage:50})
  const twice=await merge(1,5)
  assert.equal(twice.p.itm5,result.p.itm5)
  assert.equal(twice.p.itme5,Math.trunc(result.p.itme5*(1.15*1.15)))

  await kit({2:[knife,'WK',6,'∞',''],3:target})
  const forever=await extract('itms2')
  assert.equal(forever.p.sp,450)
  assert.equal(forever.p.itms2,'∞')
  assert.match((await step('consume')).menu,/sp_consume_trait_selected/)
  const spent=await step('consume',2)
  assert.equal(info(spent.p).consumpt,120)
  assert.equal(spent.p.itm2,'')
  const stale=await step('consume',3)
  assert.deepEqual(contents(stale.p),contents(spent.p))
  assert.equal(info(stale.p).consumpt,120)
  // Re-open the game and insert a fragment into another weapon.
  const forged=await restart()
  assert.equal(info(forged).consumpt,120)
  await kit({2:[knife,'WK',6,'∞',''],3:target})
  await extract('itms2')
  assert.equal((await merge(2,3)).p.itms3,'∞')
  // Multi-byte attributes must keep their full Unicode scalar values.
  await kit({1:[knife,'WK',1,'3','🧰🍎e'],2:[knife,'WK',9,'1','🍎en']},{msp:3000,sp:3000})
  assert.equal((await extract('itmsk1')).p.sp,1150)
  const multi=await merge(1,2)
  assert.equal(multi.p.itmsk2,'🧰🍎en')
  assert.ok(multi.p.itmsk2.isWellFormed())
  // No upgrade marker or invalid mode may turn a non-fragment into an egg.
  await kit({1:[knife,'WK',13,'1','🔰'],2:item,3:[knife,'HS',4,'1','']})
  const snapshot=contents(await player())
  for(const mode of ['itme1','itme3','itme0','itme7','menu','misc2','itm2']){
    assert.deepEqual(contents((await extract(mode)).p),snapshot,mode)
  }
  await arrange({sp:12})
  assert.deepEqual(contents((await extract('itme2')).p),snapshot)
  const sacrifice=JSON.parse(base)
  sacrifice.skillpara.c21_sacrifice.active=1
  await arrange({clbpara:JSON.stringify(sacrifice)})
  const paid=await extract('itme2')
  assert.deepEqual([paid.p.hp,paid.p.sp,paid.p.itmk2],[477,0,'🥚'])
  const final=JSON.parse(base)
  final.skillpara.c21_discovery.count=6
  final.skillpara.c21_discovery.rank=2
  await kit({1:naming},{clbpara:JSON.stringify(final)})
  const seven=await extract('itm1')
  assert.equal(info(seven.p).skillpara.c21_discovery.count,7)
  assert.match(seven.note,/Blood Rejection/)
  assert.equal(seven.p.exp,888)
  return {turns,composite:result.p.itme5,traits:multi.p.itmsk2}
})
