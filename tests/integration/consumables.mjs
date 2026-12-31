// Item use goes through the command controller. The food in a slot has an
// independent serial so a spent item cannot silently leave its metadata.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {playSolo,inventory,token,contents} from './solo.mjs'
import {chance} from '../../packages/engine/chance.mjs'
const serial=JSON.stringify({serial:127})
const food=(id,type,amount,count='1')=>[token(id),type,amount,count,'',serial]
export const consumables=(database,log=()=>{})=>playSolo(database,async t=>{
  const {initial,player,arrange,advance,restart,cmd,text,row}=t
  const usable=(props={})=>JSON.stringify({...JSON.parse(initial.clbpara),...props})
  const base={...inventory(),hp:100,mhp:750,sp:90,msp:800,ss:113,mss:160,rage:244,
    action:'',state:0,bid:0,inf:'',pls:2,pgroup:0,clbpara:initial.clbpara}
  const up=food('i01300','HM',50)
  const refill=food('i01301','HT',50)
  const lunch=food('i01929','HR',50)
  let actions=0
  const use=async (i,roll=17,prize)=>{
    advance(3100)
    const random=chance({seed:875}).random
    const c=await cmd({mode:'command',command:'itm'+i},{
      seed:108,overrides:{random_int:(lo,hi)=>lo===0&&hi===20?roll:random(lo,hi),
        rand:(lo,hi)=>prize&&lo===0&&hi===prize.length-1?prize.i:random(lo,hi)}})
    const p=await player()
    const line=text(c)
    if(!prize)log(i,line.slice(0,128),p.ss,p.mss,p.rage)
    for(const lang of ['en','zh-Hans','zh-Hant']){
      const msg=text(c,lang)
      assert.doesNotMatch(msg,/[⟬⟦⟪]/)
      if(lang==='en')assert.doesNotMatch(msg,/\p{Script=Han}/u)
    }
    actions++
    return {p,line}
  }
  const checkSpent=(p,i)=>{
    const it=contents(p)[i]
    assert.equal(it[0],'')
    assert.ok(!it[5])
    assert.equal(+it[3],0)
  }
  await arrange({...base,...inventory({1:up,2:refill,3:lunch})})
  const {p:first}=await use(1)
  assert.deepEqual([first.ss,first.mss],[163,210])
  checkSpent(first,1)
  const {p:second,line:song}=await use(2)
  assert.deepEqual([second.ss,second.mss],[210,210])
  assert.match(song,/47/)
  checkSpent(second,2)
  const {p:third,line:rage}=await use(3)
  assert.equal(third.rage,255)
  assert.match(rage,/11/)
  checkSpent(third,3)
  const final=await restart()
  assert.deepEqual([final.ss,final.mss,final.rage],[210,210,255])
  await arrange({...inventory({1:up,2:refill,3:lunch}),clbpara:usable({kimi_no_ss:1})})
  for(const i of [1,2,3]){
    const {p}=await use(i)
    assert.deepEqual([p.ss,p.mss,p.rage],[210,210,255])
    assert.deepEqual(contents(p)[i],[up,refill,lunch][i-1])
  }
  for(const die of [17,18,20]){
    await arrange({...base,...inventory({2:food('i01300','HM',50,'2')}),clbpara:usable({BGMBrand:'lila'})})
    const {p}=await use(2,die)
    const extra=die>17?die*2:0
    assert.deepEqual([p.ss,p.mss],[163+extra,210+extra])
    assert.equal(p.itms2,'1')
    assert.equal(p.itmpara2,serial)
  }
  for(const entry of [food('i00590','HH',55),food('i00544','HS',75),food('i00591','HB',100)]){
    await arrange({...base,...inventory({5:entry})})
    const {p}=await use(5)
    checkSpent(p,5)
    if(entry[1]!=='HS')assert.ok(p.hp>base.hp)
    if(entry[1]!=='HH')assert.ok(p.sp>base.sp)
  }
  // This device exists as an item handler only. Never add it to live pools.
  const reset=food('i03295','Y',1)
  await arrange({...base,...inventory({3:reset}),rp:947})
  const result=await use(3)
  assert.equal(result.p.rp,0)
  assert.match(result.line,/RP Reset Device/)
  assert.deepEqual(contents(result.p)[3],reset)
  let prizes=0
  // f99 has no world drops. Seed a test item only, without creating any
  // new production drop or shop. Protect the JSON after the first 5 fields.
  for(const kind of ['fy','f99']){
    const table=readFileSync('resources/tables/cache/'+kind+'_1.csv','utf8').trim().split(/\r?\n/)
    for(const [i,line] of table.entries()){
      const box=food('i00918',kind,1)
      await arrange({...base,...inventory({1:box})})
      const {p}=await use(1,17,{i,length:table.length})
      const parts=line.replace(/,$/,'').split(',')
      const got=contents(p).filter(v=>v[0])
      assert.equal(got.length,1,kind+' #'+i)
      assert.deepEqual(got[0].slice(0,5).map(String),parts.slice(0,5))
      if(kind==='f99')assert.deepEqual(JSON.parse(got[0][5]),JSON.parse(parts.slice(5).join(',')))
      else assert.ok(!got[0][5])
      prizes++
    }
  }
  assert.equal((await row("SELECT count(*) n FROM bra_newsinfo WHERE news='present'")).n,prizes)
  const last=await player()
  assert.deepEqual(contents(await restart()),contents(last))
  return {actions,prizes}
})
