import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {expedition,meta} from './expedition.mjs'
import {inventory,token,contents} from './solo.mjs'
import {vals} from '../../packages/engine/values.mjs'

const cfg=JSON.parse(readFileSync('resources/rules/LAIKAADVENT/base/laika_1.json','utf8')).laika_mode_config
const state=p=>meta(p).laika
const text=s=>s.replace(/<br\s*\/?>/gi,'\n').replace(/<[^<>]+>/g,'').trim()
const types=['EE','Y','Y','X','Y','Y','Y','X','X','Y','A','A','Y','Y','ss','ss','ss','Y','Y']
const languages=['zh-Hans','zh-Hant','en']
const rod=token('i00588'),blank=token('i00428')
const tools={wep:rod,wepk:'WK',wepe:55,weps:'40',wepsk:'',weppara:'',
  wep2:blank,wep2k:'WN',wep2e:0,wep2s:'∞',wep2sk:'',wep2para:'',
  art:'',artk:'',arte:0,arts:'0',artsk:'',artpara:''}
const combat={hp:380,mhp:440,sp:338,msp:390,att:80,def:90,ss:600,mss:600,pls:2,pgroup:0,pose:0,tactic:2,club:0,
  wp:130,wk:126,wg:110,wc:126,wd:113,wf:109,money:605,rp:25,state:0,action:'',bid:0}
const flags=(start,extra)=>JSON.stringify({...meta(start),laika:{...state(start),actions:0,next_blessing:1000,...extra}})
const food=[token('i01930'),'HS',80,'4','']
const blessing=(id,debuff_id,remaining=8)=>({id,debuff_id,remaining,name:cfg.blessing.pool[id].name})
const itemSlot=(p,id)=>[1,2,3,4,5,6].find(i=>p['itm'+i]===id&&+p['itms'+i]!==0)

export const starPrice=(database,log=()=>{})=>expedition(database,'LAIKAADVENT',async t=>{
  const {actors:[a,b],prefix,player,update,join,cmd,visit,render,restart}=t
  const start=await join(a)
  const neighbor=await join(b)
  assert.equal(start.wep2,blank)
  assert.equal(start.wep2k,'WN')
  const reset=(data={},extra={})=>update(a,{...tools,...combat,...inventory(),clbpara:flags(start,extra),...data})
  const take=(extra={})=>cmd(a,'itemget',{mode:'itemmain'},extra)
  const reply=choice=>cmd(a,'dialogue_choice laika_tax '+choice)
  const important=cfg.tax.important_items,results=new Set()
  assert.equal(important.length,19)
  for(const [i,name] of important.entries()){
    const stack=i%4===0?'3':'1'
    await reset(inventory({0:[name,types[i],1,stack,''],1:food}))
    const action=await take()
    const before=await player(a)
    const pending=state(before).pending
    assert.equal(pending?.source,'important_item',name+' '+t.text(action).slice(-159))
    assert.equal(pending.rollback.item_name,name)
    assert.equal(pending.rollback.amount,Number(stack))
    assert.equal(before.itm0,'')
    assert.ok(itemSlot(before,name))
    assert.equal(meta(before).dialogue,'laika_tax')
    assert.ok(meta(before).noskip_dialogue)
    if(i===0||i===15)await restart()
    const view=await visit(a,'game')
    const options=vals(view.globals.dialogue_branch.laika_tax)
    assert.equal(options.length,pending.demands.length+1)
    assert.equal(render(options.at(-1),'en'),'Refuse (lose what you just picked up)')
    for(const lang of languages){
      const label=render(name,lang)
      assert.ok(render(pending.description,lang).includes(label))
      if(lang==='en')assert.equal(render(pending.description,lang),'You reached a milestone by obtaining '+label+'.')
      assert.doesNotMatch(render(pending.description,lang),/[⟪⟫⟦⟧⟬⟭]/u)
    }
    const tax=pending.demands.find(option=>option.type==='item')
    assert.ok(tax)
    assert.ok(!cfg.tax.protected_items.includes(tax.name))
    const pay=i%3===1
    const actionId=pay?pending.demands.indexOf(tax):pending.demands.length
    const resolved=await reply(actionId)
    const after=await player(a)
    assert.equal(!!state(after).pending,false)
    assert.equal(!!meta(after).noskip_dialogue,false)
    assert.equal(state(after).stats[pay?'tax_paid':'tax_refused'],1)
    if(pay){
      assert.ok(itemSlot(after,name))
      assert.equal(after[tax.slot],'')
      const suffix=tax.slot.startsWith('itm')?tax.slot.slice(3):''
      for(const field of ['k','e','s','sk','para']){
        const column=suffix?'itm'+field+suffix:tax.slot+field
        assert.ok(!after[column]||['0','[]','{}'].includes(after[column]),column)
      }
    }else{
      assert.equal(itemSlot(after,name),undefined)
      assert.equal(before[tax.slot],after[tax.slot])
    }
    if(i<2)log('toll',name,tax.slot,render(pending.description,'en'),t.text(resolved))
    results.add(pay?tax.slot:'decline')
  }
  assert.deepEqual([...results].sort(),['decline','itm1','wep2'])
  // Two items can have one catalog ID but different battery levels,
  // enhancements or custom parameters. Only undo the newly received units.
  const duplicates=[
    [important[0],'EE',1,5,false],
    [important[0],'EE',4,1,false],
    [important[1],'Y',1,4,true],
    [important[1],'Y',5,3,true],
    [important[15],'ss',2,1,false]
  ]
  for(const [name,kind,old,at,merged] of duplicates){
    const original=[name,kind,74,'8','e',JSON.stringify({order:17})]
    const incoming=[name,kind,18,'2','',JSON.stringify({order:21})]
    const same=[...incoming]
    same[3]='3'
    const slots={[old]:original,...merged?{[at]:same}:{}}
    const expected=inventory(slots)
    await reset(inventory({...slots,0:incoming}))
    const action=await take()
    const before=await player(a)
    const fee=state(before).pending
    assert.equal(fee?.rollback.amount,2,t.text(action).slice(-200))
    const bag=contents(before)
    assert.equal(bag[old][3],'8')
    assert.ok(bag.some(it=>it[0]===name&&it[3]===(merged?'5':'2')))
    await restart()
    await reply(fee.demands.length)
    const next=await player(a)
    for(const [i,it] of contents(expected).entries()){
      if(!i)continue
      const now=contents(next)[i]
      const tag=name+' '+old+' '+at+' slot '+i
      assert.equal(now[0],it[0],tag)
      if(!it[0])continue
      assert.deepEqual(now,it,tag)
    }
  }
  const pc=[important[0],'EE',1,'1','']
  const stow=(item=food)=>update(a,Object.fromEntries(Object.entries(inventory({0:item})).filter(([k])=>k.endsWith('0'))))
  // Refusing a progress check after crossing several thresholds resets
  // only the affected field to the *lowest* crossed value.
  await reset({...inventory({0:food}),mhp:5333,hp:4700})
  await take()
  const pending=state(await player(a)).pending
  assert.deepEqual(pending.rollback.keys,['mhp:800','mhp:2000','mhp:5000'])
  assert.equal(pending.rollback.threshold,800)
  const decline=vals((await visit(a,'game')).globals.dialogue_branch.laika_tax).at(-1)
  log('threshold',render(pending.description,'en'),render(decline,'en'))
  assert.match(render(pending.description,'en'),/5000/)
  assert.equal(render(decline,'en'),'Refuse (Max HP drops to 800)')
  await reply(pending.demands.length)
  const lowered=await player(a)
  assert.deepEqual([lowered.mhp,lowered.hp],[800,800])
  assert.equal(state(lowered).stats.tax_refused,1)
  await reset({...inventory({0:pc}),mhp:5333,hp:4700},{blessing:blessing('axiom_eclipse','thrust_decay')})
  const veil=await take()
  const free=await player(a)
  assert.ok(!state(free).pending)
  assert.equal(free.mhp,5333)
  assert.equal(free.itm1,pc[0])
  for(const key of pending.rollback.keys)assert.equal(state(free).thresholds[key],1)
  log('eclipse',text(render(veil.globals.log,'en')).slice(-266))
  const contracts=new Set()
  for(let seed=500;contracts.size<3&&seed<545;seed++){
    await reset(inventory({0:pc}))
    await take({seed})
    const lease=state(await player(a)).pending
    const clause=lease.demands.find(x=>x.type==='condition')
    if(contracts.has(clause.condition_key)){
      await reply(lease.demands.length)
      continue
    }
    const signed=await reply(lease.demands.indexOf(clause))
    contracts.add(clause.condition_key)
    const cond=clause.condition
    let current=await player(a)
    assert.equal(state(current).tax_conditions[0].key,clause.condition_key)
    assert.equal(state(current).tax_conditions[0].actions,cond.actions)
    log('contract',render(clause.description,'en'),text(render(signed.globals.log,'en')))
    await cmd(a,'menu')
    assert.equal(state(await player(a)).tax_conditions[0].actions,cond.actions)
    const hit=Math.ceil(current.mhp*cond.hp_loss_percent/100)
    const drain=Math.ceil(current.msp*cond.sp_loss_percent/100)
    for(let i=1;i<=cond.actions;i++){
      if(i===4)await restart()
      await stow()
      const answer=await take()
      const next=await player(a)
      assert.equal(next.hp,current.hp-hit)
      assert.equal(next.sp,Math.max(0,current.sp-drain))
      assert.equal(state(next).tax_conditions[0]?.actions??0,cond.actions-i)
      if(i===cond.actions)log('release',text(render(answer.globals.log,'en')).slice(-152))
      current=next
    }
    assert.equal(state(current).tax_conditions.length,0)
    assert.equal(state(current).stats.tax_paid,1)
    assert.ok(!state(current).pending)
  }
  assert.deepEqual([...contracts].sort(),Object.keys(cfg.tax.conditions).sort())
  // Singing in the same room: the listener receives the base benefit,
  // while the performer gets the blessing and a public position marker.
  await update(b,{...tools,...combat,...inventory(),clbpara:flags(neighbor)})
  await reset({art:'【'+token('s00001')+'】',artk:'ss',arte:30,arts:'1'},
    {blessing:blessing('musica_universalis','coordinate_broadcast')})
  const concert=await cmd(a,'song')
  const original=await player(a)
  const mark=await t.row('SELECT * FROM '+prefix+'newsinfo WHERE news=? ORDER BY nid DESC LIMIT 1','laika_star_mark')
  log('concert',original.hp,original.sp,original.def,original.ss,original.mss,mark?.a,mark?.b)
  assert.equal(mark?.a,a,t.text(concert).slice(-180))
  assert.equal(original.def,120)
  assert.equal((await player(b)).def,120)
  assert.equal(original.ss,570)
  assert.equal(original.hp,433)
  const story=(await visit(b,'news')).output
  for(const lang of languages){
    const announcement=render(story,lang)
    const loc=render(mark.b,lang)
    const found=announcement.split('\n').find(line=>line.includes(loc)&&line.includes(a))
    assert.ok(found,lang+' missing '+loc)
    if(lang==='en')assert.ok(text(found).includes('Stellar Trace · The stars reveal Amber’s location at '+loc+'.'))
    log('broadcast',lang,text(found).slice(-135))
  }
  return {actions:t.actions,items:important.length,duplicates:duplicates.length,choices:[...results],contracts:contracts.size}
},{users:['Amber','Birch'],log})
