// Real PG requests, including a restart with a float in the water, a second
// one while the creel menu is open and exact inventory/condition changes.
import assert from 'node:assert/strict'
import {playSolo,token,inventory,contents} from './solo.mjs'
const basket=token('i02645'),perch=token('i03137'),fugu=token('i02962'),battery=token('i00600')
const data=p=>JSON.parse(p.clbpara)
const slots=p=>contents(p).filter(v=>v[0])
const holding=p=>slots(p).find(row=>row[0]===basket)
const goods=p=>JSON.parse(holding(p)[5])
const cook=(name,count,power=220,kind='HH',effect='')=>({
  itm:name,itmk:kind,itme:power,itms:count,itmsk:effect,itmpara:''
})
export const testFishing=(database,log=()=>{})=>playSolo(database,async t=>{
  const {initial,player,cmd,arrange,advance,restart,text}=t
  const lines=new Set()
  const step=async(mode,command,extra={},seed=521,language='en')=>{
    const ctx=await cmd({mode,command,...extra},{seed,language})
    const after=await player()
    const msg=text(ctx)
    log(mode,command,after.state,after.action,msg.slice(0,164),slots(after).map(row=>row[0]))
    for(const lang of ['en','zh-Hans','zh-Hant']){
      const body=text(ctx,lang)
      assert.doesNotMatch(body,/[⟪⟦⟬]/)
      if(lang==='en')assert.doesNotMatch(body,/\p{Script=Han}/u)
    }
    lines.add(String(ctx.globals.log||''))
    return after
  }
  await arrange({...inventory(),pgroup:0,pls:3,state:0,action:'',race:'4',pose:5,
    ara:token('i02644'),arak:'DA',arae:320,aras:120,arask:'ZN',hp:500,mhp:750,sp:300,msp:700,inf:''})
  advance()
  const cast=await step('command','fishing')
  const timer=data(cast).fishing
  assert.ok(timer)
  assert.equal(timer.start_time,timer.last_check_time)
  assert.deepEqual(timer.caught_items,[])
  advance(19000)
  const early=await step('fishing','rest',{},219)
  assert.equal(timer.last_check_time,data(early).fishing.last_check_time)
  assert.deepEqual(data(early).fishing.caught_items,[])
  const resumed=await restart()
  assert.deepEqual(data(resumed).fishing,data(early).fishing)
  advance(1000)
  const first=await step('fishing','rest',{},184,'zh-Hant')
  assert.equal(data(first).fishing.last_check_time,timer.start_time+20)
  advance(42000)
  const second=await step('fishing','rest',{},310,'zh-Hans')
  assert.equal(data(second).fishing.last_check_time,timer.start_time+60)
  const caught=data(second).fishing.caught_items
  assert.ok(caught.length)
  advance(2000)
  const reeled=await step('fishing','back')
  assert.equal(data(reeled).fishing,undefined)
  assert.equal(reeled.state,0)
  const firstBag=goods(reeled)
  assert.ok(firstBag.length>0&&firstBag.length<=caught.length)
  const opened=await step('command','itm1')
  assert.deepEqual(data(opened).fish_basket.items,firstBag)
  assert.deepEqual(data(await restart()).fish_basket,data(opened).fish_basket)
  advance()
  const taken=await step('command','choose_fish',{choose:'0'})
  assert.equal(data(taken).fish_basket,undefined)
  assert.ok(slots(taken).some(row=>row[0]===firstBag[0].itm))
  if(firstBag.length>1)assert.deepEqual(goods(taken),firstBag.slice(1))
  const before=contents(taken)
  advance()
  assert.deepEqual(contents(await step('command','choose_fish',{choose:'0'})),before)
  // Seed the rare ingredients themselves, never a successful menu response.
  const prep=async(items,opts={})=>{
    advance()
    await arrange({...inventory({1:[basket,'Z',items.length,items.length,'Z',JSON.stringify(items)]}),
      action:'',state:0,clbpara:initial.clbpara,pgroup:0,pls:3,club:0,race:'0',inf:'',...opts})
    const opened=await step('command','itm1')
    assert.deepEqual(data(opened).fish_basket.items,items)
    advance()
    return opened
  }
  const ordinary=cook(perch,1),extra=cook(battery,1,1,'BE')
  const one=await prep([ordinary,extra])
  assert.deepEqual(contents(await step('command','grill_fish')),contents(one))
  const two=await prep([cook(perch,2),extra])
  assert.equal(data(two).fish_basket.cookable_portions,2)
  const skewered=await step('command','grill_fish')
  const result=p=>slots(p).filter(r=>r[0]!==basket).map(r=>[r[0],r[1],+r[2],+r[3],r[4]])
  assert.deepEqual(result(skewered),[[token('i02665'),'HB',275,2,'']])
  assert.deepEqual(goods(skewered),[extra])
  const toxic=cook(fugu,1,1500,'PB')
  await prep([ordinary,toxic])
  const risky=await step('command','grill_fish')
  assert.deepEqual(result(risky),[[token('i02666'),'PB',1075,2,'']])
  assert.equal(holding(risky),undefined)
  await prep([ordinary,toxic],{club:8})
  const filtered=await step('command','grill_fish')
  assert.deepEqual(result(filtered),[[token('i02665'),'HB',1075,2,'']])
  assert.deepEqual(goods(filtered),[cook(token('i00751'),1,1,'Y')])
  await prep([cook(fugu,12,1500,'PB')])
  assert.deepEqual(result(await step('command','grill_fish')),[[token('i02666'),'PB',2000,5,'']])
  const wrong=await prep([ordinary])
  assert.deepEqual(contents(await step('command','soup_fish')),contents(wrong))
  const soup=await prep([ordinary,extra],{pls:34,mss:100,ss:1,inf:'ipea'})
  assert.equal(data(soup).fish_basket.can_stall_soup,1)
  const savory=await step('command','soup_fish')
  assert.deepEqual(result(savory),[[token('i02667'),'HB',450,3,'Z']])
  assert.equal(savory.inf,'a')
  assert.equal(savory.ss,51)
  assert.deepEqual(goods(savory),[extra])
  await prep([cook(perch,99)],{pls:34,ss:87,mss:100})
  const rich=await step('command','soup_fish')
  assert.deepEqual(result(rich),[[token('i02667'),'HB',3000,3,'Z']])
  assert.equal(rich.ss,100)
  assert.deepEqual(contents(await restart()),contents(rich))
  return {checks:3,caught:caught.length,basket:firstBag.length,cooking:8,logs:lines.size}
})
