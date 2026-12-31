// Public room and command routes including a restart after storing the weapon.
import {withLift} from './lift-room.mjs'
import * as R from '../../packages/engine/values.mjs'
import assert from 'node:assert/strict'
export async function liftTrades(database,{log=()=>{},inspect=()=>{}}={}){
  return withLift(database,{log,inspect},async t=>{
    const {id,catalog,player,merchant,players,stock,slotFor,sstate,args,button,panel,act,run,restart}=t
    const before=await panel(2,'initial')
    const index=stock(await merchant()).findIndex(r=>r.item.itmpara?.el_upgrade===5)
    assert.ok(index>=0)
    assert.equal(stock(await merchant())[index].price,180)
    const target=button(before,'buy',b=>+b.value===index)
    const tip=await act(2,'shop',{value:'tip'})
    assert.equal(tip.after.money,290)
    const sale=await panel(2,'sale')
    assert.deepEqual(button(sale,'buy',b=>+b.value===index),target)
    const purchase=await act(2,'buy',target)
    {
      const {clean}=purchase
      assert.equal(clean('en'),'You received Old Crowbar[+5].\nYou put Old Crowbar[+5] in your inventory.')
      assert.match(clean('zh-Hans'),/^获得了物品[^.]+\[\+5\]。\n将.+放入包裹。$/u)
      assert.match(clean('zh-Hant'),/^獲得了物品[^.]+\[\+5\]。\n將.+放入包裹。$/u)
    }
    assert.equal(purchase.after.money,146)
    assert.equal(stock(await merchant())[index].count,0)
    assert.ok(!sstate(purchase.after).discount)
    assert.equal((await act(2,'buy',target,purchase.post)).after.money,146)
    assert.equal((await act(3,'buy',target)).after.money,300)
    const slot=slotFor(purchase.after)
    assert.ok(slot,'Purchase missing from inventory')
    const stored=await act(2,'store',button(await panel(2),'store',b=>+b.slot===slot))
    assert.ok(!slotFor(stored.after))
    assert.equal(sstate(stored.after).box[0].itmpara.el_upgrade,5)
    await restart()
    const off=await panel(2,'restart')
    const took=await act(2,'withdraw',button(off,'withdraw'))
    const pos=slotFor(took.after)
    assert.ok(pos)
    const buyer=await player(3)
    const batch=await act(2,'offer',{...button(await panel(2),'offer',b=>+b.slot===pos),target:buyer.pid,price:'70'})
    assert.ok(!slotFor(batch.after))
    assert.equal(sstate(batch.after).trade.item.itmpara.el_upgrade,5)
    assert.equal((await player(3)).money,300)
    const accept=button(await panel(3,'offer'),'accept')
    const done=await act(3,'accept',accept)
    assert.equal(done.after.money,230)
    assert.equal((await player(2)).money,216)
    const dest=slotFor(done.after)
    assert.ok(dest)
    assert.equal((await act(3,'accept',accept)).after.money,230)
    assert.equal((await player(2)).money,216)
    assert.ok(!sstate(await player(2)).trade)
    await run(3,'game',null,c=>{
      const f=c.f
      const item=f.elevator_slot(R.from(done.after),dest)
      assert.equal(item.itmpara.el_upgrade,5)
      const fixture=R.temp(R.record())
      const plain=R.from({itm:'Old Crowbar [+5]',itmk:'WP',itme:120,itms:50,itmsk:'',itmpara:{}})
      const recipe=R.from({stuff1:{kind:'W',count:1},stuff2:{kind:'W',upgrade:5,count:1}})
      f.elevator_set_slot(fixture,1,plain)
      f.elevator_set_slot(fixture,2,plain)
      assert.equal(f.rr_materials(fixture.value,recipe),false)
      item.itm='Renamed'
      f.elevator_set_slot(fixture,1,item)
      assert.deepEqual(Object.entries(R.plain(f.rr_materials(fixture.value,recipe))),[['1',1],['2',1]])
      // Use a real room's round identifier and a deterministic combination of
      // rare optional modifiers. Neither the transient recipe nor the trial
      // inventory is written back to the world.
      const e=c.globals.gamevars.elevator
      const result=f.rr_generate_recipe('WK').result
      R.put(result,'itms','∞')
      R.put(recipe,'result',result)
      R.put(recipe,'extra',R.from({learnable:true,consume_recipe:false,materials:2}))
      R.put(c.globals.gamevars.rr_recipes,301,recipe)
      const craft=(token,slot=3)=>f.rr_craft(fixture,301,slot,token,e)
      const slot=n=>f.elevator_slot(fixture.value,n)
      R.put(fixture.value,'clbpara',R.from(JSON.parse(done.after.clbpara)))
      f.elevator_set_slot(fixture,3,f.rr_blueprint_item(301))
      const token=f.elevator_slot_token(fixture.value,3)
      assert.throws(()=>craft('wrong token'))
      assert.equal(slot(1).itm,'Renamed')
      assert.equal(slot(3).itmk,'R')
      craft(token)
      assert.equal(slot(1).itm,result.itm)
      assert.equal(slot(1).itms,'∞')
      assert.equal(slot(2).itms,0)
      assert.equal(slot(3).itmk,'R')
      assert.equal(fixture.value.clbpara.rr_learned_round,e.round)
      assert.equal(fixture.value.clbpara.rr_learned[301],1)
      f.elevator_set_slot(fixture,3)
      f.elevator_set_slot(fixture,1,item)
      f.elevator_set_slot(fixture,2,plain)
      craft('',-1)
      assert.equal(slot(1).itm,result.itm)
      assert.equal(slot(1).itms,'∞')
      assert.throws(()=>craft('',-1))
      f.elevator_set_slot(fixture,1,item)
      f.elevator_set_slot(fixture,2,plain)
      assert.throws(()=>f.rr_craft(fixture,301,-1,'',R.from({round:'different'})))
      assert.equal(slot(1).itm,'Renamed')
      R.put(recipe,'extra',R.from({learnable:false,consume_recipe:true,materials:2}))
      R.put(c.globals.gamevars.rr_recipes,302,recipe)
      f.elevator_set_slot(fixture,3,f.rr_blueprint_item(302,-1))
      f.rr_craft(fixture,302,3,f.elevator_slot_token(fixture.value,3),e)
      assert.equal(slot(1).itm,result.itm)
      assert.equal(slot(2).itms,0)
      assert.equal(slot(3).itms,0)
      assert.equal(fixture.value.clbpara.rr_learned[302],undefined)
    })
    // The four object rewards enter inventory through the same kill hook
    // as the actual floor battle. A name containing the visible phrase alone
    // must not earn the error-log premium.
    await run(3,'game',null,(c,view)=>{
      const f=c.f
      const hero=R.temp(R.from({...done.after,clbpara:JSON.parse(done.after.clbpara)}))
      const names={204:'i03292',402:'i03029',601:'i03293',801:'i03294'}
      for(const [object,key] of Object.entries(names)){
        const defeated=R.temp(R.from({type:96,hp:0,wep:'Same name',weps:5,clbpara:{elevator_npc:{object:Number(object),floor:1}}}))
        f.ruleset_player_kill_hook(hero,defeated,true)
        const loot=f.elevator_slot(defeated.value,1)
        assert.equal(loot.itm,'⟦'+key+'⟧')
        assert.equal(defeated.value.clbpara.elevator_rewarded,true)
        assert.equal(hero.value.clbpara.elevator.floors[1].objects[object].done,true)
        if(object==='601')assert.equal(defeated.value.wep,'')
        if(object==='801'){
          assert.equal(f.elevator_sale_price(loot),120)
          assert.equal(f.elevator_sale_price(R.from({itm:'「Query failed」日志',itme:1})),5)
          assert.equal(f.elevator_sale_price(R.from({itm:catalog.render(loot.itm,'en'),itme:1})),5)
          view.write('UPDATE '+players+' SET itm6=?,itmk6=?,itme6=?,itms6=?,itmsk6=?,itmpara6=? WHERE pid=?',
            loot.itm,loot.itmk,Number(loot.itme),String(loot.itms),loot.itmsk,JSON.stringify(R.plain(loot.itmpara)),done.after.pid)
        }
      }
    })
    const priced=await panel(3,'error-log')
    const sell=button(priced,'sell',b=>+b.slot===6)
    for(const lang of ['en','zh-Hans','zh-Hant']){
      const line=catalog.render(priced,lang)
      assert.ok(line.includes(catalog.title(lang,'i03294')))
      assert.ok(line.includes('120'))
    }
    const beforeSell=(await player(3)).money
    const invalid=await act(3,'sell',{...sell,token:'stale'})
    assert.equal(invalid.after.money,beforeSell)
    assert.equal(invalid.after.itm6,'⟦i03294⟧')
    const paid=await act(3,'sell',sell)
    assert.equal(paid.after.money,beforeSell+120)
    assert.equal(paid.after.itm6,'')
    assert.equal((await act(3,'sell',sell,paid.post)).after.money,beforeSell+120)
    const shop=await panel(2)
    const attack=button(shop,'shop',b=>b.value==='attack')
    const service=await merchant()
    const engaged=await act(2,'shop',attack)
    assert.equal(JSON.parse((await merchant()).clbpara).hostile,1)
    assert.equal(engaged.after.action,'enemy')
    assert.equal(engaged.after.bid,service.pid)
    const refused=await panel(3,'hostile')
    assert.deepEqual(args(refused,'sell'),[])
    const focus=button(refused,'fight',b=>Number(b.value)===service.pid)
    const attacker=await act(3,'fight',focus)
    assert.equal(attacker.after.action,'enemy')
    assert.equal(attacker.after.bid,service.pid)
    log({room:id,commands:t.commands,price:180,discount:144,transfer:70,grade:5,rewards:4,logSale:120,hostile:true})
    return {commands:t.commands}
  })
}
