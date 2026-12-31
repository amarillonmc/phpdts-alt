// An ordinary NPC can trigger a levy, with a choice to undo the kill.
// Drive both accounts while the first one is still reading the dialogue.
import assert from 'node:assert/strict'
import {expedition,meta} from './expedition.mjs'
import {inventory,token,contents} from './solo.mjs'
import {vals} from '../../packages/engine/values.mjs'
const tokenItem=token('i01054')
const bound=[token('i01101'),'DH',45,'7','v',JSON.stringify({order:351})]
const jewel=[tokenItem,'X',9,'1','',JSON.stringify({order:139})]
const flags=p=>meta(p).laika
export const killPrice=(database,log=()=>{})=>expedition(database,'LAIKAADVENT',async t=>{
  const {actors:[a,b],prefix,table,player,update,join,cmd,visit,render,restart}=t
  const p=await join(a)
  const q=await join(b)
  const target=(await t.npc(90)).find(n=>!meta(n).quest_id)
  assert.ok(target)
  const id=target.pid
  const victim=()=>t.row('SELECT * FROM '+table+' WHERE pid=?',id)
  const party=async()=>[await player(a),await player(b),await victim()]
  const common={hp:380,mhp:440,sp:338,msp:390,att:80,def:90,ss:600,mss:600,pls:2,pgroup:0,pose:0,tactic:2,club:0,
    wp:130,wk:126,wg:110,wc:126,wd:113,wf:109,money:605,rp:25,state:0,action:'',bid:0,horizon:0,...inventory()}
  const plan=(actor,points=0)=>JSON.stringify({...meta(actor),laika:{...flags(actor),actions:0,next_blessing:1000,npc_tax_points:points}})
  const clean=()=>t.db(view=>{
    for(const name of ['players','mapitem','maptrap'])view.write('UPDATE '+prefix+name+' SET pls=6 WHERE pls=2')
  })
  const tally=async()=>Number((await t.room()).deathnum)
  const setup=async()=>{
    await clean()
    await update(id,{...common,...inventory({5:bound,6:jewel}),hp:1,def:0,pose:0,tactic:0,arb:'',arbe:0,arbs:'0',rage:33,
      bid:0,inf:'',deathtime:0,endtime:0,clbpara:target.clbpara})
    await update(a,{...common,clbpara:plan(p,14),att:225,wk:227,wep:token('i00588'),wepk:'WK',wepe:335,weps:'30',wepsk:'',
      bid:id,action:'enemy',lvl:10,exp:2})
    await update(b,{...common,clbpara:plan(q),pls:6})
  }
  const strike=async()=>{
    for(let i=0;i<8;i++){
      await update(a,{bid:id,action:'enemy'})
      const hit=await cmd(a,'K',{mode:'revcombat'},{seed:3861+i*14})
      const [killer,,fallen]=await party()
      if(fallen.hp>0)continue
      const pending=flags(killer).pending
      log('kill',id,killer.action,killer.bid,fallen.state,fallen.endtime,fallen.deathtime,fallen.itm6,await tally())
      assert.equal(pending?.source,'ordinary_npc',t.text(hit).slice(-200))
      assert.equal(pending.rollback.npc_pid,id)
      assert.equal(pending.rollback.npc_tax_points_before,14)
      assert.equal(pending.rollback.npc_inventory.itm6,tokenItem)
      assert.equal(pending.rollback.npc_inventory.itm5,bound[0])
      assert.equal(fallen.itm5,'')
      assert.equal(flags(killer).npc_tax_points,0)
      const choices=vals((await visit(a,'game')).globals.dialogue_branch.laika_tax)
      assert.equal(render(choices.at(-1)),'Refuse (lose the rewards and revive the enemy)')
      assert.match(render(pending.description),/15\s*\/\s*15/)
      log('fee',render(pending.description),choices.map(x=>render(x)))
      return pending
    }
    assert.fail('Failed to defeat ordinary NPC')
  }
  // Another player passes through after ordinary corpse protection.
  async function search(actor=b){
    if(actor===b)await update(b,{pls:2,action:'',bid:0})
    t.advance(70000)
    for(let i=0;i<7;i++){
      const ctx=await cmd(actor,'search',{},{seed:637+i*3,overrides:{shuffle:()=>true,rand:(_,max)=>max,'revbattle\\calc_meetman_rate':()=>100}})
      const s=await player(actor)
      log('search',s.hp,s.action,s.bid,ctx.globals.corpse_obbs)
      if(s.action==='corpse'&&s.bid===id)return true
      assert.equal(s.action,'')
    }
    return false
  }
  const refuse=due=>cmd(a,'dialogue_choice laika_tax '+due.demands.length)
  const take=()=>cmd(b,'itm6',{mode:'corpse'})
  const describe=(x)=>[x.pid,x.hp,x.sp,x.state,x.action,x.bid,x.itm6,x.itm0,x.money]
  await setup()
  const before=await tally()
  const due=await strike()
  const found=await search()
  assert.ok(found)
  await take()
  await restart()
  const first=await party()
  log('awaiting',found,first.map(describe))
  await refuse(due)
  const [unwound,other,returned]=await party()
  log('undone',[unwound,other,returned].map(describe),before,await tally())
  assert.equal(returned.hp,returned.mhp)
  assert.equal(returned.sp,returned.msp)
  assert.equal(returned.state,0)
  assert.equal(returned.deathtime,0)
  assert.equal(returned.endtime,0)
  assert.equal(returned.bid,0)
  assert.equal(returned.action,'')
  assert.equal(flags(unwound).npc_tax_points,14)
  assert.equal(flags(unwound).stats.tax_refused,1)
  assert.equal(!!flags(unwound).pending,false)
  for(const [key,value] of Object.entries(due.rollback.progress_snapshot)){
    if(key!=='_clbpara')assert.equal(Number(unwound[key]),Number(value),key)
  }
  assert.deepEqual(contents(returned)[5],bound)
  assert.ok(contents(other).some(it=>it[0]===tokenItem))
  const copies=[unwound,other,returned].flatMap(contents).filter(it=>it[0]===tokenItem)
  assert.equal(copies.length,1,'Duplicate item after refusing the kill')
  assert.equal(await tally(),before)
  assert.equal(returned.itm6,'')
  assert.deepEqual(contents(other).find(it=>it[0]===tokenItem),jewel)

  // A stale looting page must not take items from a living NPC.
  await setup()
  const pending=await strike()
  assert.ok(await search())
  await refuse(pending)
  await restart()
  const rejected=await take()
  log('stale',t.text(rejected).slice(-180))
  assert.equal((await victim()).hp,common.mhp)
  assert.deepEqual(contents(await victim())[6],jewel)
  assert.ok(!contents(await player(b)).some(it=>it[0]===tokenItem))
  assert.equal(await tally(),before)

  // Paying a stat demand retains the kill. The ordinary loot entry and
  // the bound-item destruction still apply, including after a restart.
  await setup()
  const bill=await strike()
  const choice=bill.demands.findIndex(value=>value.type==='stat')
  assert.ok(choice>=0)
  const stat=bill.demands[choice]
  const current=await player(a)
  assert.equal(current.action,'corpse')
  assert.equal(current.bid,id)
  const pay=await cmd(a,'dialogue_choice laika_tax '+choice)
  const line=render(pay.globals.log).replace(/<[^<>]+>/g,'')
  log('paid',line.slice(-316))
  assert.match(line,/Search the area again/)
  assert.ok(line.includes(stat.amount+' '+render(stat.name)+'.'),line)
  const paid=await player(a)
  assert.equal(paid.bid,0)
  assert.equal(paid.action,'')
  assert.equal(paid[stat.field],current[stat.field]-stat.amount)
  assert.equal(flags(paid).stats.tax_paid,1)
  assert.equal(!!flags(paid).pending,false)
  assert.equal((await victim()).hp,0)
  assert.equal(await tally(),before+1)
  await restart()
  // A dialogue leaves the old encounter just like any other command.
  // Search for the remains again to collect the item.
  assert.ok(await search(a))
  const loot=await cmd(a,'itm6',{mode:'corpse'})
  log('paid loot',t.text(loot).slice(-196))
  assert.equal((await victim()).itm5,'')
  assert.equal((await victim()).itm6,'')
  assert.deepEqual(contents(await player(a)).find(it=>it[0]===tokenItem),jewel)
  assert.equal(await tally(),before+1)
  return {actions:t.actions,npc:id,refused:2,paid:1}
},{users:['Amber','Birch'],log})
