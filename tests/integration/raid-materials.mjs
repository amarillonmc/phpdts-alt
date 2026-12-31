// Compare the indexed path with both original SELECT * loops. Use two
// independent room projections and identical RNG so the order of every new
// supply drop and the top three hints can be checked, not just the totals.
import assert from 'node:assert/strict'
import {RuleContext} from '../../packages/engine/context.mjs'
import {RuleDatabase} from '../../packages/engine/database.mjs'
import {Projection} from '../../packages/storage/projection.ts'
import {modules} from '../../packages/rules/modules.mjs'
import * as R from '../../packages/engine/values.mjs'

const prefix='bra_s42_',bucket=prefix+'mapitem'
function run(indexed,{kind='HH',hack=0,threshold=0,held=false,release=false,sourceOnly=false,name='⟦i00002⟧'}){
  const c=new RuleContext({modules,strict:true,seed:53,constants:{GAME_ROOT:'/',IN_GAME:true,CURSCRIPT:'game',TEMPLATEID:1}})
  c.run('gamedata/ruleset/RAIDCAGEDBIRD/include/ruleset.func.php')
  const g=c.globals,f=c.f
  const view=new Projection()
  const db=new RuleDatabase(view,{strict:true})
  if(!indexed)db.mapMaterial=undefined
  view.begin()
  try{
    view.ensure(bucket)
    view.ensure(prefix+'players')
    const columns={itm:name,itmk:'HH',itme:12,itms:'1',itmsk:'',itmpara:''}
    const score=value=>JSON.stringify({raid_pve_supply_value:value})
    const add=(pls,value,extra={})=>db.array_insert(bucket,R.from({...columns,pls,itmpara:score(value),...extra}))
    Object.assign(g,{db,tablepre:prefix,nosta:'∞',hack,arealist:R.list([0,5,4,3]),areanum:1,
      plsinfo:R.from({1:'East',2:'North',3:'South',4:'West',5:'Banned',121:'Source'})})
    const state=R.value(f.raid_routes_state())
    R.put(state,'material',R.from({...columns,itmk:kind}))
    R.put(state,'parts_released',release)
    R.put(state,'progress',threshold)
    add(2,4500)
    add(1,4500)
    add(2,38766,{itms:'0'})
    add(3,2400,{itms:'2'})
    add(3,9999,{itm:name+'+'})
    add(4,24000,{itmk:'Y'})
    add(5,75000)
    add(7,77000)
    add(121,1)
    if(sourceOnly){
      g.areanum=4
      g.arealist=R.list([1,2,3,4,5])
    }
    const actor=(pid,value,extra={})=>({pid,name:'Player'+pid,hp:500,type:0,pass:'a',itm3:name,itmk3:'HH',
      itme3:2,itms3:'1',itmsk3:'',itmpara3:score(value),...extra})
    // Never double-count the active player's old persisted inventory.
    for(const row of [actor(1,75000),actor(2,1200),actor(3,75000,{pass:'bot'}),actor(4,75000,{hp:0}),actor(5,75000,{type:2})])
      db.array_insert(prefix+'players',R.from(row))
    const current=R.from(actor(1,held?75000:2000))
    const hint=()=>R.vals(f.raid_get_pve_material_hint_locations(3))
    const replenish=()=>f.raid_ensure_pve_material_supply(current,false)
    const hints=hint()
    const first=replenish(),second=replenish()
    const after=hint()
    const drops=view.read('SELECT * FROM '+bucket+' WHERE iid>9 ORDER BY iid')
    // Mutations in this same transaction must be visible to the second pass.
    view.write('UPDATE '+bucket+' SET itms=? WHERE pls<>?', '0',121)
    const remaining=hint()
    const third=replenish()
    const all=view.read('SELECT * FROM '+bucket+' ORDER BY iid')
    return {hints,first,second,after,drops,remaining,third,all}
  }finally{view.finish(false);view.close()}
}
export function raidMaterials(){
  const cases=[{}, {kind:''}, {kind:'Y'}, {hack:1}, {threshold:49999}, {threshold:50000},
    {held:true}, {release:true}, {sourceOnly:true}, {name:"Lens '1' ? % _"}, {name:'⟦i03119⟧[+5]'}]
  let spawned=0
  for(const [idx,options] of cases.entries()){
    const fast=run(true,options),reference=run(false,options)
    assert.deepEqual(fast,reference,'Material comparison '+idx)
    assert.equal(fast.second,0)
    if(idx===0){
      assert.deepEqual(fast.hints,['【South】','【North】','【East】'])
      assert.deepEqual(fast.remaining,['【Source】'])
      assert.ok(fast.first>0&&fast.third>fast.first)
      assert.ok(fast.drops.every(row=>row.pls>0&&row.pls<5))
    }
    if(options.sourceOnly)assert.ok(fast.drops.length>0&&fast.drops.every(row=>row.pls===121))
    if(options.hack||options.held||options.release||options.threshold)assert.equal(fast.first,0)
    if(options.kind==='')assert.equal(fast.hints[0],'【West】')
    spawned+=fast.first+fast.third
  }
  return {cases:cases.length,spawned}
}
