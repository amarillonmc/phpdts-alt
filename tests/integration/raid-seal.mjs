// From a newly drawn material through the last seal. Move real samples
// from this room's map into a player's bag to avoid hours of random walks.
// The regular buttons perform the conversions, pickups and deployments.
import assert from 'node:assert/strict'
import {inspectRaidParts} from './raid-parts.mjs'
import {expedition,meta} from './expedition.mjs'
import {inventory,token,contents} from './solo.mjs'
import {from} from '../../packages/engine/values.mjs'
const users=['Amber','Birch','Coral','Delta','Elm']
const beacon=[token('i02623'),'Y',1,'1','Z','']
const fields=['itm','itmk','itme','itms','itmsk','itmpara']
const bagItem=item=>fields.map(k=>item[k])
const progress=p=>meta(p).raid
const carried=(p,key)=>contents(p).findIndex(slot=>slot[5]&&JSON.parse(slot[5]).raid_part?.id===key)
const toCoin=p=>Number(progress(p).score||0)
const trophy=(value=9000)=>['⟪010694⟫','RAIDT',value,'1','Z',JSON.stringify({raid_treasure:{rarity:5,value}})]

export const raidSeal=(database,log=()=>{})=>expedition(database,'RAIDCAGEDBIRD',async t=>{
  const {actors,player,update,team,join,cmd,restart,visit,read,db,table,room,row}=t
  const [last,first,extract,duplicate,other]=actors
  const state=async()=>JSON.parse((await room()).gamevars).raid
  const ground=t.prefix+'mapitem'
  const news=async kind=>(await row('SELECT COUNT(*) AS n FROM '+t.prefix+'newsinfo WHERE news=?',kind)).n
  for(const name of actors)await join(name)
  await team(last,'make')
  for(const name of [first,extract,duplicate])await team(name,'join')
  // An ordinary teammate who shares the final deployer's address is
  // excluded. A party member who has already left keeps their own result.
  await update(duplicate,{ip:(await player(last)).ip})
  const game=await visit(first,'game')
  const init=await state()
  const material=init.material
  assert.ok(material?.itm)
  assert.equal(init.progress,0)
  assert.ok(!init.parts_released)
  const score=item=>Number(game.f.raid_pve_item_score(from(item)))
  const samples=async()=> (await read('SELECT * FROM '+ground+" WHERE itm=? AND itmk=? AND itms<>'0' AND pls<100",material.itm,material.itmk))
    .filter(x=>!game.f.raid_is_protected_item(from(x))).map(x=>({...x,points:score(x)}))
    .sort((a,b)=>b.points-a.points||a.iid-b.iid)
  const initial=await samples()
  log('material',material.itm,material.itmk,'target',game.f.raid_get_config('pve').data_target,'ground',initial.length,initial[0]?.points)
  assert.ok(initial.length&&initial[0].points>0)
  const transfer=async(owner,items)=>{
    const held={6:beacon}
    for(const [i,x] of items.entries())held[i+1]=bagItem(x)
    await db(view=>{
      for(const x of items)view.write('DELETE FROM '+ground+' WHERE iid=?',x.iid)
    })
    await update(owner,{...inventory(held),sp:400,action:'',bid:0})
  }
  await transfer(first,[initial[0]])
  await cmd(first,'raid_convert_1')
  assert.equal((await player(first)).itm1,material.itm)
  assert.equal((await state()).progress,0)
  await cmd(first,'raid_store_6')
  assert.equal((await player(first)).itm6,beacon[0])
  const ahead=await player(first)
  await cmd(first,'itm6')
  const inside=await player(first)
  assert.deepEqual([inside.pls,inside.pgroup,inside.itm6],[121,3,beacon[0]])
  assert.equal(progress(inside).visited_source,1)
  const target=50000
  let donated=0,batches=0,converted=0
  let next=[initial[0]]
  while(donated<target){
    assert.ok(++batches<=32,'too many deliveries for material '+material.itm)
    for(const [i,x] of next.entries()){
      if(donated>=target)break
      const slot=i+1
      const current=await player(first)
      const data=from(Object.fromEntries(fields.map(k=>[k,current[k+slot]])))
      const unit=Number(game.f.raid_pve_unit_score(data))
      const stacked=game.f.raid_is_stackable_pve_material(data)
      const take=stacked?Math.min(Number(x.itms),Math.ceil((target-donated)/unit)):1
      const amount=stacked?take*unit:x.points
      await cmd(first,'raid_convert_'+slot)
      donated+=amount
      converted++
      const after=await player(first)
      const stackedLeft=stacked&&take<Number(x.itms)
      assert.equal(after['itm'+slot],stackedLeft?x.itm:'')
      if(stackedLeft)assert.equal(Number(after['itms'+slot]),Number(x.itms)-take)
      assert.equal(progress(after).pve_contribution,donated)
      assert.equal((await state()).progress,Math.min(donated,target))
      if(donated<target)assert.equal(await news('raid_pve_ready'),0)
    }
    await cmd(first,'itm6')
    assert.equal((await player(first)).pgroup,0)
    if(donated>=target)break
    if(batches===1)await restart()
    next=(await samples()).slice(0,5)
    assert.ok(next.length,'no more supplies')
    await transfer(first,next)
    await cmd(first,'itm6')
    assert.equal((await player(first)).pls,121)
  }
  const route=await state()
  const pieces=Object.values(route.parts)
  log('released',converted,donated,pieces.map(p=>[p.id,p.map,p.deploy]),'start',ahead.pls)
  assert.equal(pieces.length,3)
  assert.equal(new Set(pieces.map(p=>p.pickup)).size,3)
  assert.equal(new Set(pieces.map(p=>p.deploy)).size,3)
  assert.equal(await news('raid_pve_ready'),1)
  const drops=()=>read("SELECT * FROM "+ground+" WHERE itmpara LIKE '%raid_part%'")
  assert.equal((await drops()).length,3)
  for(const p of pieces)assert.notEqual(p.pickup,p.deploy)
  await restart()
  assert.equal((await state()).progress,target)

  async function pick(name,id){
    const who=await player(name)
    const p=(await state()).parts[id]
    assert.equal(p.status,'ground')
    const pile=(await drops()).filter(x=>JSON.parse(x.itmpara).raid_part.id===id)
    assert.equal(pile.length,1)
    assert.equal(pile[0].pls,p.map)
    // Keep only this part at its actual drop position. The game's search
    // and inventory routines still decide whether the player finds it.
    const dest=p.map===1?2:1
    await db(view=>{
      view.write('UPDATE '+table+' SET pls=? WHERE pls=? AND pid<>?',dest,p.map,who.pid)
      view.write('UPDATE '+t.prefix+'maptrap SET pls=? WHERE pls=?',dest,p.map)
      view.write('UPDATE '+ground+' SET pls=? WHERE pls=? AND iid<>?',dest,p.map,pile[0].iid)
    })
    await update(name,{...inventory({6:beacon}),action:'',bid:0,pls:p.map,pgroup:0,sp:400})
    for(let i=0;i<16&&carried(await player(name),id)<0;i++)await cmd(name,'search',{},{seed:101+i})
    let carrier=await player(name)
    if(carried(carrier,id)===0)await cmd(name,'itemadd',{mode:'itemmain'})
    carrier=await player(name)
    const slot=carried(carrier,id)
    log('picked',id,name,slot,carrier.pls)
    assert.ok(slot>0)
    const held=(await state()).parts[id]
    assert.equal(held.holder_pid,carrier.pid)
    assert.equal(held.status,'held')
    await cmd(name,'raid_store_'+slot)
    await cmd(name,'itm6')
    const still=await player(name)
    assert.equal(still.pls,p.map)
    assert.equal(carried(still,id),slot)
    if(p.map!==p.deploy){
      await cmd(name,'raid_deploy_'+id)
      assert.equal((await state()).parts[id].status,'held')
      assert.equal(carried(await player(name),id),slot)
    }
    return slot
  }
  const recover=pieces[0]
  await pick(extract,recover.id)
  const treasure=trophy()
  await update(extract,Object.fromEntries(fields.map((f,i)=>[f+'5',treasure[i]])))
  const leaving=await cmd(extract,'raid_extract')
  assert.match(t.text(leaving),/The carrier extracted\. .+ has been dropped again at .+\./)
  const left=await player(extract)
  assert.deepEqual([left.hp,left.state,left.pls,left.money],[0,63,254,0])
  assert.equal(progress(left).final_score,9000)
  assert.ok(contents(left).every(slot=>!slot[0]))
  const again=(await state()).parts[recover.id]
  assert.equal(again.status,'ground')
  assert.notEqual(again.map,recover.map)
  assert.equal((await drops()).length,3)
  assert.equal(await news('raid_extract'),1)
  await restart()
  let alternate
  for(const [i,piece]of pieces.entries()){
    const who=i===2?last:first
    const slot=await pick(who,piece.id)
    const p=(await state()).parts[piece.id]
    if(i===1)alternate=await inspectRaidParts(t,who,pieces,log)
    await update(who,{pls:p.deploy})
    await cmd(who,i===1?'itm'+slot:'raid_deploy_'+piece.id)
    const after=await state()
    log('deploy',piece.id,who,after.parts[piece.id].status,after.winner_names)
    assert.ok(after.parts[piece.id].deployed)
    assert.equal((await drops()).length,2-i)
    if(i===1)await restart()
  }
  const finish=await state()
  assert.deepEqual(finish.winner_names,[last,first])
  assert.equal(finish.final_deployer,last)
  assert.equal(finish.winning_team,'Sparrows')
  assert.ok(finish.victory_complete)
  const gameOver=await room()
  log('finish',gameOver.winmode,gameOver.winner,gameOver.gamestate)
  assert.equal(gameOver.winmode,8)
  const scores=async()=>{
    for(const [name,count,given]of [[last,1,0],[first,2,donated]]){
      const p=await player(name)
      const a=progress(p)
      assert.equal(a.pve_winner,1)
      assert.equal(a.parts_deployed,count)
      assert.equal(a.final_score,(toCoin(p)+given+count*10000+50000)*2)
    }
    for(const name of [other,duplicate,extract])assert.ok(!progress(await player(name)).pve_winner)
    assert.equal(progress(await player(extract)).final_score,9000)
  }
  await scores()
  await restart()
  await scores()
  return {converted,donated,...alternate,progress:finish.progress,winners:finish.winner_names,extracted:extract,actions:t.actions}
},{users,log})
