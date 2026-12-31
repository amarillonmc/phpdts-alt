// Test the real special command and gear skill, including persistence after
// losing the gear. Single and mass bandages have distinct cost rules.
import assert from 'node:assert/strict'
import {playSolo,inventory,token} from './solo.mjs'

const meta=p=>JSON.parse(p.clbpara)
const languages=['en','zh-Hans','zh-Hant']
export const firstAid=(database,log=()=>{})=>playSolo(database,async t=>{
  const {initial,player,arrange,advance,cmd,text,restart}=t
  const base={club:0,hp:500,mhp:500,sp:50,msp:500,action:'',bid:0,state:0,pls:2,pose:0,
    inf:'h',clbpara:initial.clbpara,...inventory()}
  let steps=0
  const run=async(mode,command)=>{
    advance()
    const ctx=await cmd({mode,command},{language:languages[steps++%3]})
    const p=await player()
    const lines=languages.map(lang=>text(ctx,lang))
    log(steps,command,p.inf,p.sp,p.arbs,p.weps,lines[0].slice(0,395))
    for(const s of lines){
      assert.ok(s.length>0,command)
      assert.doesNotMatch(s,/[⟬⟦⟪]/u)
    }
    assert.doesNotMatch(lines[0],/[\p{Script=Han}\p{Script=Katakana}\p{Script=Hiragana}]/u)
    return {p,lines,info:meta(p)}
  }
  const dress=pos=>run('special','inf'+pos)
  const equip=slot=>run('command','itm'+slot)
  const injection=()=>run('revskpts','upgskill_set_nurse')
  const outcome=({p},inf,sp)=>assert.deepEqual([p.inf,p.sp],[inf,sp])
  const short=({lines},price)=>{
    assert.match(lines[0],new RegExp('costs '+price+' SP.*at least 1 SP'))
    for(const line of lines.slice(1))assert.match(line,new RegExp(price+'.*至少保留 1'))
  }
  // With no kit the exact cost is insufficient, even when it is positive.
  await arrange(base)
  const denied=await dress('h')
  outcome(denied,'h',50)
  short(denied,50)
  await arrange({sp:51})
  outcome(await dress('h'),'',1)
  await arrange({...base,inf:'hhbafp',club:0,sp:400})
  outcome(await dress('A'),'hhbafp',400)
  outcome(await dress('p'),'hhbafp',400)

  // Each injured part counts once. Treating every wound at once uses
  // neither a free bandage nor the status treatment.
  const gifted=JSON.stringify({...meta(initial),boon_bandage_left:2})
  await arrange({club:16,sp:200,clbpara:gifted})
  const all=await dress('A')
  outcome(all,'hhbafp',200)
  short(all,200)
  await arrange({sp:201})
  const paid=await dress('A')
  outcome(paid,'p',1)
  assert.equal(paid.info.boon_bandage_left,2)
  await arrange({sp:200})
  const poison=await dress('p')
  outcome(poison,'p',200)
  short(poison,200)
  await arrange({sp:201})
  outcome(await dress('p'),'',1)
  outcome(await dress('A'),'',1)

  const kit=inventory({
    1:[token('i00798'),'DB',10,'2',''],
    2:[token('i00790'),'DH',3,'8',''],
    3:[token('i00789'),'WK',10,'5','']
  })
  await arrange({...base,...kit})
  const coat=await equip(1)
  assert.equal(coat.p.arb,token('i00798'))
  assert.match(coat.lines[0],/Still missing.*Syringe.*Nurse’s Cap/)
  assert.match(coat.lines[0],/Tear Strips.*Clinical Rotation/)
  outcome(await dress('h'),'h',50)
  const cap=await equip(2)
  assert.ok(cap.info.skill.includes('set_bandage'))
  assert.ok(!cap.info.skill.includes('set_nurse'))
  const missing=await injection()
  assert.equal(missing.p.inf,'h')
  const full=await equip(3)
  assert.ok(full.info.skill.includes('set_nurse'))
  const none=await injection()
  assert.equal(none.p.weps,'5')
  assert.match(none.lines[0],/injection could treat/)

  // Free charges take priority over both SP and the coat. With sufficient
  // SP left, the next single bandage still costs SP, even in uniform.
  await arrange({sp:51,inf:'hbaf',clbpara:JSON.stringify({...full.info,boon_bandage_left:2})})
  for(const [pos,left,exp] of [['h',1,'baf'],['b',0,'af']]){
    const v=await dress(pos)
    outcome(v,exp,51)
    assert.equal(v.info.boon_bandage_left,left)
    assert.equal(v.p.arbs,'2')
    assert.match(v.lines[0],new RegExp('Free treatments left.*'+left))
    assert.ok(v.lines[1].includes('剩余免费包扎 '+left))
    assert.ok(v.lines[2].includes('剩餘免費包紮 '+left))
  }
  const spaid=await dress('a')
  outcome(spaid,'f',1)
  assert.equal(spaid.p.arbs,'2')
  await arrange({sp:50})
  const tear=await dress('f')
  outcome(tear,'',50)
  assert.equal(tear.p.arbs,'1')
  assert.match(tear.lines[0],/tear a strip off your White Coat/)

  // Reverse the statuses to prove priority is independent of storage order.
  await arrange({inf:'weiuph',clbpara:JSON.stringify({...tear.info,c25_poison_owner:23,phosphorus_burn:5})})
  let last
  for(const [i,[name,inf]] of [['Poison','weiuh'],['Burn','weih'],['Freeze','weh'],['Paralysis','wh'],['Confusion','h']].entries()){
    const v=await injection()
    outcome(v,inf,50)
    assert.equal(v.info.c25_poison_owner,undefined)
    assert.equal(v.info.phosphorus_burn,i===0?5:undefined)
    assert.match(v.lines[0],new RegExp('injection.*'+name))
    if(i<4)assert.equal(v.p.weps,String(4-i))
    else last=v
    if(i===1)assert.equal((await restart()).inf,inf)
  }
  assert.equal(last.p.wepk,'WN')
  assert.ok(!last.info.skill.includes('set_nurse')&&last.info.skill.includes('set_bandage'))
  // Breaking an item silently recomputes set skills, unlike equipping it.
  assert.match(last.lines[0],/Syringe is empty/)
  assert.doesNotMatch(last.lines[0],/Clinical Rotation/)
  assert.equal(last.p.weps,'∞')
  assert.equal((await restart()).wepk,'WN')
  const broken=await dress('h')
  outcome(broken,'',50)
  assert.equal(broken.p.arbk,'DN')
  assert.ok(!broken.info.skill.includes('set_bandage'))
  await arrange({inf:'bu'})
  outcome(await dress('b'),'bu',50)
  outcome(await injection(),'bu',50)
  assert.equal((await restart()).inf,'bu')
  return {steps,locales:languages.length,free:2,injections:5}
})
