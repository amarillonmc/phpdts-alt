// Branch from an actual three-part mission after player A has deployed
// one part and carries a second. Place the third loose at the same site.
// Roll back each alternate setting so the normal route can still finish.
import {plain,temp} from '../../packages/engine/values.mjs'
import assert from 'node:assert/strict'
const tag=encoded=>encoded?.includes('raid_part')?JSON.parse(encoded).raid_part?.id:undefined
const find=(p,id)=>Array.from({length:7},(_,i)=>i).filter(i=>tag(p['itmpara'+i])===id)
export async function inspectRaidParts(t,name,pieces,log){
  const [deployed,held,loose]=pieces.map(p=>p.id)
  const {table,prefix,id}=t,items=prefix+'mapitem'
  const start=await t.room(),carrier=await t.player(name)
  const site=JSON.parse(start.gamevars).raid.parts[deployed].deploy
  assert.ok(site<100)
  assert.equal(find(carrier,held).length,1)
  const abort=new Error('end of branch')
  let sweeps=0,transfers=0
  for(const current of [true,false])for(const destroy of [false,true])for(const retain of [true,false]){
    await assert.rejects(t.db(view=>{
      const player=()=>view.read('SELECT * FROM '+table+' WHERE pid=?',carrier.pid)[0]
      const floor=()=>view.read("SELECT * FROM "+items+" WHERE itmpara LIKE '%raid_part%'")
      const pile=floor()
      assert.equal(pile.length,1)
      assert.equal(tag(pile[0].itmpara),loose)
      view.write('UPDATE '+items+' SET pls=? WHERE iid=?',site,pile[0].iid)
      view.write('UPDATE '+table+' SET pls=? WHERE pls=? AND pid<>?',site===2?3:2,site,carrier.pid)
      view.write('UPDATE '+table+' SET pls=?,bid=0,action=? WHERE pid=?',site,'',carrier.pid)
      const ctx=t.world.arena.request(view,{page:'game',uid:t.uid[name],now:t.stamp+3200,
        language:'en',skin:'universal',strict:true,seed:324,database:{strict:true}})
      const {f,globals:g}=ctx
      const cfg=f.raid_get_config('boss')
      cfg.destroy_seal_parts_on_wipe=destroy
      cfg.leave_player_corpses_on_wipe=retain
      assert.ok(f.raid_spawn_boss()>0)
      const data=current?temp(g.pdata):temp(null)
      f.raid_reconcile_seal_parts(data)
      assert.equal(g.gamevars.raid.parts[held].status,'held')
      assert.equal(g.gamevars.raid.parts[loose].map,site)
      const result=plain(f.raid_boss_map_wipe(site,data))
      const dead=player()
      const after=plain(g.gamevars.raid.parts)
      const onFloor=floor()
      log('wipe',current,destroy,retain,result,dead.pls,Object.values(after).map(x=>[x.status,x.map]),
        t.text(ctx).slice(-180))
      assert.equal(result.players,1)
      assert.equal(dead.hp,0)
      assert.equal(dead.state,62)
      assert.equal(dead.pls,retain?site:254)
      const onBody=retain&&!destroy
      if(current){
        assert.equal(Number(data.value.hp),dead.hp)
        assert.equal(Number(data.value.pls),dead.pls)
      }
      assert.equal(after[deployed].status,destroy?'ground':'deployed')
      assert.equal(Boolean(after[deployed].deployed),!destroy)
      assert.equal(after[held].status,onBody?'corpse':'ground')
      assert.equal(after[loose].status,'ground')
      assert.equal(onFloor.length,1+Number(destroy)+Number(!onBody))
      const all=view.read('SELECT * FROM '+table)
      for(const key of [deployed,held,loose]){
        const record=after[key]
        const copies=onFloor.filter(item=>tag(item.itmpara)===key)
        const bodies=all.flatMap(p=>find(p,key).map(()=>p))
        assert.equal(copies.length+bodies.length+Number(!!record.deployed),1,key)
        if(record.deployed)continue
        if(record.status==='corpse'){
          assert.equal(bodies[0].pid,carrier.pid)
          assert.equal(Number(record.holder_pid),carrier.pid)
          assert.equal(record.map,site)
        }else{
          assert.equal(copies[0].pls,record.map)
          if(key===loose&&!destroy)assert.equal(record.map,site)
          else{
            assert.notEqual(record.map,site)
            transfers++
          }
        }
      }
      assert.equal(new Set(onFloor.map(item=>item.pls)).size,onFloor.length)
      assert.equal(view.read('SELECT deathnum FROM bra_game WHERE groomid=?',id)[0].deathnum,start.deathnum+1)
      for(const lang of ['en','zh-Hans','zh-Hant']){
        const line=t.text(ctx,lang)
        assert.doesNotMatch(line,/[⟬⟦⟪]|wipe_no_corpse|old_corpse_wipe|bird_direct_hit/u)
        const count=destroy?3:retain?0:1
        const destination=lang==='en'?'has been dropped again at':'已重新投送至'
        assert.equal(line.split(destination).length-1,count)
        if(lang==='en')assert.doesNotMatch(line,/\p{Script=Han}/u)
      }
      sweeps++
      throw abort
    }),e=>e===abort)
    assert.deepEqual(await t.player(name),carrier)
    assert.deepEqual(await t.room(),start)
  }
  return {sweeps,transfers}
}
