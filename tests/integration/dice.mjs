// Check template -> command -> ground stock -> item instance -> restart.
// Fixtures replace item rows only in this test's isolated database.
import assert from 'node:assert/strict'
import {playSolo,inventory,contents,token} from './solo.mjs'

const ids={3:'i02073',6:'i02074',10:'i00152',20:'i02650',40:'i00154',100:'i00156',1000:'i03198'}
const die=d=>[token(ids[d]),'🎲',1,'1','']
const details=n=>({origin:n,created:[2,4,0]})
const knife=token('i00588')
const extra=itm=>itm?typeof itm==='object'?itm:JSON.parse(itm):null
const rolls=(p)=>JSON.parse(p.clbpara).diceRolled
export const rollDice=(database,log=()=>{})=>playSolo(database,async t=>{
  const {arrange,player,advance,cmd,row,text,initial,restart}=t
  const base={...JSON.parse(initial.clbpara),randver1:77,randver2:233,randver3:573,traitorRoll:0,diceRolled:0}
  const numbers={mhp:700,hp:500,msp:500,sp:480,ss:31,mss:40,def:109,att:148,
    wp:36,wk:39,wg:62,wc:121,wf:100,wd:88,pls:2,pgroup:0,state:0,club:0,bid:0,action:'',nikstatusa:0,nikstatuse:0}
  let commands=0
  const prepare=async(d,{here=0,elsewhere=0,flags={},index=1,stale=true}={})=>{
    const carry={}
    for(let i=1;i<=6;i++){
      const it=i===index?die(d):[knife,'WK',90+i,'8','e']
      carry[i]=[...it,stale?JSON.stringify(details(i)):'']
    }
    await arrange({...numbers,...inventory(carry),wep:knife,wepk:'WK',wepe:55,weps:10,wepsk:'en',
      clbpara:JSON.stringify({...base,...flags})})
    await t.world.store.turn(({view})=>{
      view.write('DELETE FROM bra_mapitem')
      for(let i=0;i<here+elsewhere;i++){
        const origin=1000+i
        view.write('INSERT INTO bra_mapitem(itm,itmk,itme,itms,itmsk,itmpara,pls) VALUES(?,?,?,?,?,?,?)',
          knife,'WK',origin,'9',i%2?'e':'p',JSON.stringify(details(origin)),i<here?2:4)
      }
    })
  }
  const act=async(d,{index=1,high=true}={})=>{
    advance(4100)
    const result=await cmd({mode:'command',command:'itm'+index},{
      seed:3541+commands++,language:['zh-Hans','en','zh-Hant'][commands%3],
      overrides:{random_int:(lo,hi)=>high?hi:lo}})
    for(const lang of ['en','zh-Hans','zh-Hant']){
      const line=text(result,lang)
      assert.doesNotMatch(line,/[⟬⟦⟪]/u)
      if(lang==='en')assert.doesNotMatch(line,/\p{Script=Han}/u)
    }
    const p=await player()
    log('D'+d,rolls(p),p.itm0,contents(p).slice(1).map(x=>x[2]).join(','),text(result).slice(-121))
    assert.ok(rolls(p)>0)
    return p
  }
  const count=async()=>Number((await row('SELECT count(*) n FROM bra_mapitem')).n)
  const mapOrigin=async(d,index,here,elsewhere)=>{
    await prepare(d,{index,here,elsewhere})
    const after=await act(d,{index})
    const landed=contents(after).slice(1)
    for(const [id,kind,e,s,sk,data] of landed){
      assert.equal(id,knife)
      assert.equal(kind,'WK')
      assert.equal(s,'9')
      assert.equal(sk,e%2?'e':'p')
      assert.deepEqual(extra(data),details(e))
      assert.ok(e>=1000&&e<1000+here+elsewhere)
      if(d===20)assert.ok(e<1000+here)
    }
    const picked=new Set(landed.map(it=>it[2]))
    if(d===40)assert.ok([...picked].some(e=>e>=1000+here))
    assert.equal(await count(),here+elsewhere-picked.size)
    for(const e of picked)assert.equal(await row('SELECT iid FROM bra_mapitem WHERE itme=?',e),undefined)
    // The test uses a high roll. D20 and D40 return a die to pending.
    if(d!==1000)assert.equal(after.itm0,die(d)[0])
    const saved=await restart()
    assert.deepEqual(contents(saved),contents(after))
    assert.equal(rolls(saved),rolls(after))
  }
  await mapOrigin(20,1,7,9)
  await mapOrigin(40,4,0,9)
  await mapOrigin(1000,6,0,9)
  for(const [d,lower] of [[20,6],[40,10],[1000,6]]){
    await prepare(d,{here:6,elsewhere:d===20?8:0})
    const fallback=await act(d)
    for(const item of contents(fallback).slice(1)){
      assert.deepEqual(item.slice(0,5),die(lower))
      assert.ok(!item[5]||!Object.keys(extra(item[5])).length)
    }
    assert.equal(await count(),d===20?14:6)
  }
  for(const [d,id] of [[6,'i02648'],[10,'i02649']]){
    await prepare(d,{index:2})
    const generated=await act(d,{index:2,high:false})
    assert.equal(generated.itm0,token(id))
    assert.ok(generated.itme0>=1&&Number(generated.itms0)>=1)
    assert.equal(generated.itm2,'')
  }
  await prepare(3)
  const changed=await act(3)
  assert.notEqual(changed.wepe,55)
  assert.equal(changed.itm1,die(3)[0])
  await prepare(100)
  const stats=await act(100,{high:false})
  assert.equal(stats.hp,4)
  assert.equal(stats.mss,4)
  assert.equal(stats.ss,2)
  assert.equal(stats.itm1,'')
  await prepare(1000,{flags:{randver1:64,randver2:128,randver3:1024}})
  const nothing=await act(1000)
  assert.equal(nothing.wepe,55)
  assert.equal(nothing.mss,numbers.mss)
  assert.equal(nothing.itm1,die(1000)[0])
  return {commands,dice:7}
})
