import assert from 'node:assert/strict'
import {playSolo,inventory,contents,token} from './solo.mjs'

const supplies=(quantity=60)=>Object.fromEntries(Array.from({length:6},(_,i)=>['element'+i,quantity]))
const stock=p=>Object.keys(supplies()).map(k=>p[k])
const account=p=>[...stock(p),contents(p),p.hp]
const product=(p,id)=>contents(p).find(row=>row[0]===token(id))
const info=p=>JSON.parse(p.clbpara)?.elements?.info??{}
const cards=['i00473','i00492','i00480']
export function elements(database,log=()=>{}){
  return playSolo(database,async t=>{
    const {initial,player,arrange,cmd,advance,row,text,restart}=t
    const base={...supplies(),...inventory(),club:20,clbstatusa:0,clbpara:initial.clbpara,
      hp:500,mhp:500,sp:500,msp:500,lvl:20,pls:2,att:80,def:80,rage:0,action:'',bid:0,state:0}
    const formulas=async()=>JSON.parse((await row('SELECT gamevars FROM bra_game WHERE groomid=0')).gamevars).rand_emixfixres
    const logs=[]
    let steps=0
    const request=async(post,seed=1543)=>{
      advance(4500)
      const c=await cmd(post,{seed})
      steps++
      logs.push(c)
      log('elements',steps,post.command,text(c).slice(0,200))
      return c
    }
    const combine=(emixlist,emixnums,extra={},seed)=>request({mode:'itemmain',command:'elementmix',emixlist,emixnums,...extra},seed)
    const extract=id=>request({mode:'itemmain',command:'split_itm'+id})
    const notebook=async()=>{
      const ctx=await request({mode:'command',command:'itemmain',itemcmd:'elementmix'})
      const json=JSON.parse(ctx.output)
      const ui=Object.values(json.innerHTML).join(' ')
      return {ui,quick:Array.from(ui.matchAll(/AddMixElements\((\[[\d,\[\]]+\])\)/g),m=>JSON.parse(m[1]))}
    }
    await arrange(base)
    let protectedState=account(await player())
    for(const [ids,nums]of [['0','61'],['1+1','30+31'],['1+2','30'],['0','1+2'],['2','-2'],['5','1.5'],['6','1'],['0','0']]){
      await combine(ids,nums)
      assert.deepEqual(account(await player()),protectedState)
    }
    await combine('0+1+2+3+4+5+0','1+1+1+1+1+1+1')
    assert.deepEqual(account(await player()),[...protectedState.slice(0,-1),1])
    for(const setup of [{club:0},{clbstatusa:1}]){
      await arrange({...base,...setup})
      protectedState=account(await player())
      await combine('0+4','20+20')
      assert.deepEqual(account(await player()),protectedState)
    }
    await arrange(base)
    await combine('0+4','20+20')
    let p=await player()
    assert.deepEqual(stock(p),[40,60,60,60,40,60])
    assert.deepEqual(product(p,'i01152')?.slice(1,5),['EE',5,'1','z'])
    assert.equal(info(p).d.d0,1)
    await combine('0+1+2+3+4+5','7+7+7+7+7+7')
    p=await player()
    assert.deepEqual(stock(p),[33,53,53,53,33,53])
    assert.ok(product(p,'i00403'))
    assert.equal(info(p).d.d1,1)
    const fixed=(await notebook()).quick
    assert.deepEqual(fixed,[[[0,20],[4,20]],suppliesArray(7)])
    await combine('0+1+2+3+4+5','1+1+1+1+1+1')
    assert.ok(!product(await player(),'i00402'))
    await arrange({...base,...supplies(0),...inventory({1:[token('i00600'),'Y',1,'1'],2:[token('i00521'),'X',1,'1']})})
    await extract(1)
    p=await player()
    assert.deepEqual(stock(p),[15,0,0,0,17,0])
    assert.equal(p.itms1,'0')
    await extract(2)
    assert.ok(product(await player(),'i00401'))
    // In BUFFALO a special key records one clue. The PHP caller does not
    // use the returned element vector, so the clue itself grants no stock.
    const holding=Object.fromEntries(cards.map((id,i)=>[i+1,[token(id),'Y',1,'1']]))
    await arrange({...base,...supplies(0),...inventory(holding)})
    const secret=(await formulas())[3].stuff
    assert.equal(secret.length,3)
    for(let i=0;i<3;i++){
      await extract(i+1)
      p=await player()
      assert.equal(info(p).hd.h3['s'+i],1)
      assert.deepEqual(stock(p),[0,0,0,0,0,0])
      const {ui,quick}=await notebook()
      log('unlocked',i,quick.length)
      assert.deepEqual(quick,i===2?[secret]:[])
      assert.equal((ui.match(/？？/gu)??[]).length,2-i)
    }
    const back=await restart()
    assert.deepEqual(info(back).hd,info(p).hd)
    assert.deepEqual((await formulas())[3].stuff,secret)
    const inputs=supplies(0)
    for(const [id,n]of secret)inputs['element'+id]+=n
    await arrange(inputs)
    await combine(secret.map(x=>x[0]).join('+'),secret.map(x=>x[1]).join('+'))
    p=await player()
    assert.deepEqual(stock(p),[0,0,0,0,0,0])
    assert.ok(product(p,'i00406'))
    const mix={change_emax:'1',change_emr:'1',emixitmemax:'37',emixitmer:'77'}
    await arrange({...base,...supplies(650)})
    await combine('0+1+0','303+80+38',mix,505)
    p=await player()
    log('custom',stock(p),contents(p).find(x=>x[0])?.slice(0,5))
    assert.deepEqual(stock(p),[309,570,650,650,650,650])
    // At level 20 base cap 580 turns into ceil(580*37%) = 215.
    // The ordinary roll adds 10% to each portion, rounded up separately.
    const cap=Math.ceil(580*.37)
    assert.deepEqual(contents(p).find(x=>x[0])?.slice(1,4),['WD',Math.ceil(cap*.77*1.1),String(Math.ceil(cap*.23*1.1))])
    assert.ok(JSON.parse(p.clbpara).achvars.immix)
    for(const entry of logs){
      for(const lang of ['en','zh-Hans','zh-Hant']){
        const line=text(entry,lang)
        assert.doesNotMatch(line,/[⟪⟫⟦⟧⟬⟭]/u)
        if(lang==='en')assert.doesNotMatch(line,/\p{Script=Han}/u)
      }
    }
    return {steps,fixed:fixed.length,fragments:secret.length,logs:logs.length*3}
  })
}
function suppliesArray(n){return Array.from({length:6},(_,i)=>[i,n])}
