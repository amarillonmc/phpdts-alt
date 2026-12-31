// Four real accounts, one isolated raid. The fixture moves idle characters
// and props. Only successful actions can spawn the bird or advance its AI.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {inspectRaidCorpses} from './raid-corpses.mjs'
import {expedition,meta} from './expedition.mjs'
import {inventory,token,contents} from './solo.mjs'
const raid=p=>meta(p).raid
const ready={action:'',bid:0,pgroup:0,sp:400}
const beacon=[token('i02623'),'Y',1,'1','Z','']
const treasure=['⟪010694⟫','RAIDT',9000,'1','Z',JSON.stringify({raid_treasure:{rarity:5,value:9000}})]
export const raidBird=(database,log=()=>{})=>expedition(database,'RAIDCAGEDBIRD',async t=>{
  const {actors,player,update,join,cmd,restart,db,table,room,row,prefix,npc,text}=t
  const [runner,singer,owner,fighter]=actors
  const vars=async()=>JSON.parse((await room()).gamevars)
  const state=async()=>(await vars()).raid
  const bird=async()=>(await npc(94))[0]
  const news=async kind=>(await row('SELECT COUNT(*) AS n FROM '+prefix+'newsinfo WHERE news=?',kind)).n
  const ground=prefix+'mapitem',traps=prefix+'maptrap'
  for(const name of actors)await join(name)
  assert.equal((await room()).alivenum,4)
  // Keep the search on a reachable map other than the bird and the
  // sanctuary. Two rooms are insufficient if one is occupied by each.
  await db(v=>{
    v.write('UPDATE '+table+' SET pls=11 WHERE type<>94 AND pls IN (1,2,3)')
    for(const bucket of [ground,traps])v.write('UPDATE '+bucket+' SET pls=11 WHERE pls IN (1,2,3)')
  })
  let dispersedAt=-1,shelter=-1
  const step=async()=>{
    const s=await state()
    const pls=[1,2,3].find(n=>n!==Number(s.boss_pls)&&n!==shelter)
    await update(runner,{...ready,pls,rp:500,...inventory()})
    const c=await cmd(runner,'search')
    if(s.boss_turns===dispersedAt&&s.boss_action_counter===0){
      assert.match(text(c),/You heard “Sun Is Shining” at .+ ago\./)
      assert.ok(text(c,'zh-Hans').includes('传来了《Sun Is Shining》'))
      assert.ok(text(c,'zh-Hant').includes('傳來了《Sun Is Shining》'))
    }
    return state()
  }
  for(let i=1;i<=9;i++){
    const s=await step()
    assert.equal(raid(await player(runner)).trigger_actions,i)
    assert.equal(s.boss_spawned,0)
  }
  await restart()
  const spawn=await step()
  assert.equal(spawn.boss_spawned,1)
  assert.equal(spawn.boss_pid,(await bird()).pid)
  assert.equal(spawn.boss_turns,0)
  assert.equal(spawn.boss_action_counter,0)
  assert.equal(await news('raid_boss_spawn'),1)
  // Probe the actual AI in rolled-back turns. Pin just its two 0..99
  // rolls. An idle boss must not even make the second roll. A moving boss
  // starts charging on 29, but not on 30. Restore the exact match each time.
  const network=JSON.parse(readFileSync('resources/rules/RAIDCAGEDBIRD/raid_1.json','utf8')).raid_mode_config.route_graph
  const here=spawn.boss_pls,next=network[here][0]
  const rolledBack=new Error('end of isolated observation')
  for(const [to,roll] of [[here,null],[next,29],[next,30]]){
    await assert.rejects(db(view=>{
      view.write('UPDATE '+table+' SET pls=? WHERE type=0',to)
      const context=t.world.arena.request(view,{page:'game',uid:t.uid[runner],now:t.stamp,strict:true,skin:'classic',seed:543})
      const rolls=[]
      context.f.diceroll=limit=>{
        assert.equal(limit,99)
        const result=rolls.length?roll:0
        rolls.push(result)
        return result
      }
      const result=context.f.raid_boss_take_turn()
      const current=view.read('SELECT pls,icon FROM '+table+' WHERE pid=?',spawn.boss_pid)[0]
      log('charge threshold',here,to,roll,result,rolls,current)
      assert.equal(result,roll==null?'wait':'moved')
      assert.deepEqual(rolls,roll==null?[0]:[0,roll])
      assert.deepEqual([current.pls,Number(current.icon)],[to,roll===29?203:201])
      throw rolledBack
    }),error=>error===rolledBack)
    assert.deepEqual(await state(),spawn)
  }
  const charge=async()=>{
    for(let i=0;i<36;i++){
      const before=await state()
      for(let j=1;j<=3;j++){
        const s=await step()
        assert.equal(s.boss_action_counter,j%3)
        assert.equal(s.boss_turns,before.boss_turns+Number(j===3))
        if(s.boss_charging){
          assert.equal(j,3)
          assert.notEqual(s.boss_pls,before.boss_pls,'Only movement can start a charge')
          assert.equal(s.boss_charge_remaining,3)
          assert.equal(Number((await bird()).icon),203)
          log('charging',s.boss_pls,s.boss_turns)
          return s.boss_pls
        }
      }
    }
    assert.fail('Bird did not begin charging')
  }
  const first=await charge()
  await update(singer,{...ready,pls:first,...inventory({6:beacon})})
  await cmd(singer,'itm6')
  const refused=await player(singer)
  assert.equal(refused.pls,first)
  assert.equal(refused.itm6,beacon[0])
  assert.equal((await state()).boss_action_counter,0)
  const order=[0,1,2,3,4,5,6,7]
  await update(singer,{...ready,art:'【'+token('s00021')+'】',artk:'ss',arte:1,arts:'1',artsk:'',artpara:'',ss:420,mss:500,
    clbpara:JSON.stringify({...meta(refused),sis:{active:1,segments:order,pool:[],used_shop:[]}})})
  await cmd(singer,'sing',{mode:'sis',sis_order:order.join(',')})
  const safe=(await vars()).sunisshining?.[first]
  assert.equal(safe?.singer,singer)
  await restart()
  const dispersed=await state()
  dispersedAt=dispersed.boss_turns
  const moved=await bird()
  assert.deepEqual([dispersed.boss_charging,dispersed.boss_charge_remaining,Number(moved.icon)],[0,0,201])
  assert.equal(dispersed.boss_pls,moved.pls)
  assert.notEqual(moved.pls,first)
  assert.equal(await news('raid_boss_dispersed'),1)
  shelter=first
  // Keep the three idle characters safe. A sitting bird cannot start a
  // charge, so supply a moving, visible target on each turn. The game
  // still chooses its route and determines the actual charge probability.
  for(const name of [owner,fighter])await update(name,{...ready,pls:shelter})
  const site=await charge()
  assert.notEqual(site,first,'Sunlit Sanctuary must be excluded from pursuit')
  const outside=site===29?28:29
  const stash=async(name,pls)=>{
    await update(name,{...ready,pls,rp:0,...inventory({3:treasure,4:beacon})})
    await cmd(name,'raid_store_3')
    const p=await player(name)
    assert.equal(raid(p).score,9000)
    assert.equal(raid(p).stored_items.length,1)
    assert.ok(!p.itm3)
    assert.equal(p.itm4,beacon[0])
    assert.equal(p.rp,70)
  }
  await stash(owner,site)
  await stash(fighter,outside)
  await update(singer,{...ready,pls:site})
  await cmd(singer,'move',{moveto:String(site)})
  assert.equal((await state()).boss_action_counter,0)
  await cmd(singer,'move',{moveto:String(outside)})
  const out=await player(singer)
  assert.equal(out.pls,outside)
  assert.equal(raid(out).escaped_charging_map,1)
  assert.ok(raid(out).charging_maps_visited.includes(site))
  assert.equal((await state()).boss_action_counter,1)
  const box=(await npc(93))[0]
  const bystander=await row('SELECT pid FROM '+table+' WHERE type NOT IN (0,93,94) AND hp>0 LIMIT 1')
  assert.ok(bystander)
  await update(box.pid,{pls:site})
  await update(bystander.pid,{pls:site})
  await db(v=>{
    for(const bucket of [ground,traps])v.write('INSERT INTO '+bucket+' (itm,itmk,itme,itms,pls) VALUES(?,?,?,?,?)',token('i00588'),'WK',50,'1',site)
  })
  const before=await room()
  for(let i=2;i<=9;i++){
    const s=await step()
    assert.equal(s.boss_charge_remaining,3-Math.floor(i/3))
    assert.equal(s.boss_action_counter,i%3)
    assert.equal(s.boss_pls,site)
    assert.equal(s.boss_charging,Number(i<9))
    if(i===6)await restart()
  }
  const dead=await player(owner)
  assert.deepEqual([dead.hp,dead.state,dead.pls,dead.itm4,raid(dead).bird_wipe,raid(dead).score],[0,62,site,beacon[0],1,9000])
  assert.equal((await state()).boss_wipes,1)
  assert.equal(await news('raid_boss_wipe'),1)
  assert.equal((await room()).alivenum,3)
  assert.equal((await room()).deathnum,before.deathnum+1)
  const fetch=pid=>row('SELECT * FROM '+table+' WHERE pid=?',pid)
  const casualty=await fetch(bystander.pid)
  assert.equal(casualty.hp,0)
  assert.equal(raid(casualty).exclude_deathnum,1)
  assert.equal((await fetch(box.pid)).hp,box.hp)
  for(const bucket of [ground,traps]){
    assert.equal((await row('SELECT count(*) AS n FROM '+bucket+' WHERE pls=?',site)).n,0)
  }
  const branches=await inspectRaidCorpses(t,dead,casualty,box,log)
  const finders=[runner,singer]
  const approach=name=>update(name,{pls:site,pgroup:0,action:'corpse',bid:dead.pid,...inventory()})
  for(const who of finders){
    await approach(who)
    await update(who,{rp:0})
  }
  const claim=name=>cmd(name,'raid_claim_corpse',{mode:'corpse'})
  const replies=await Promise.all(finders.map(claim))
  const balances=async()=>Promise.all(finders.map(async name=>{
    const p=await player(name)
    const a=raid(p)
    return [a.score,a.corpse_inherited_score,a.stored_items.length,p.rp]
  }))
  const paid=await balances()
  assert.deepEqual([...paid].sort((a,b)=>a[0]-b[0]),[[0,0,0,0],[9000,9000,1,72]])
  assert.equal(replies.filter(ctx=>text(ctx).includes('9000')).length,1)
  const empty=raid(await player(owner))
  assert.deepEqual([empty.ledger_claimed,empty.score,empty.stored_items.length],[1,0,0])
  await restart()
  for(const who of finders){
    await approach(who)
    await claim(who)
  }
  assert.deepEqual(await balances(),paid)
  // A direct hit ignores normal defense. No gear, carry slots, money or
  // ledger should be recoverable from that player, unlike the map wipe.
  const enemy=await bird()
  await update(fighter,{...ready,pls:site,hp:10000,mhp:10000,sp:500,msp:500,def:99999,money:777,
    wk:400,wep:token('i00588'),wepk:'WK',wepe:9000,weps:'99',wepsk:'',weppara:''})
  for(let i=0;i<20;i++){
    // Sentry stance will not counter the initial hit. Reacquire the
    // opponent from sight so the normal initiative roll can favor the bird.
    await update(fighter,{bid:enemy.pid,action:i?'focus':'enemy'})
    const combat=await cmd(fighter,i?'focus':'K',{mode:'revcombat'},{seed:530+i*71})
    const after=await bird()
    log('attack',i,after.pose,after.hp,text(combat).slice(-180))
    // Damage dealt to the boss is zero. Its own successful execution is
    // above the 5000 threshold and costs floor(4 * current HP / 5).
    if((await player(fighter)).hp<=0){
      assert.ok(i>0)
      assert.doesNotMatch(text(combat),/against You says|You is /)
      assert.match(text(combat),/Caged Bird Unbound says to you, /)
      assert.equal(after.hp,enemy.hp-Math.floor(4*enemy.hp/5))
      break
    }
    assert.equal(after.hp,enemy.hp)
  }
  const gone=await player(fighter)
  assert.deepEqual([gone.hp,gone.state,gone.pls,gone.money],[0,61,254,0])
  assert.deepEqual([raid(gone).bird_direct_hit,raid(gone).stash_destroyed,raid(gone).score,raid(gone).stored_items.length],[1,1,0,0])
  assert.ok(contents(gone).every(slot=>!slot[0]))
  assert.equal((await room()).alivenum,2)
  // Two survivors now make a turn in two valid actions instead of three.
  const tick=(await state()).boss_turns
  assert.equal((await step()).boss_turns,tick)
  assert.equal((await step()).boss_turns,tick+1)
  await restart()
  const extract=async(name,i)=>{
    await update(name,{...ready,pls:outside})
    await cmd(name,'raid_extract')
    const p=await player(name)
    assert.equal(p.state,63)
    assert.equal(raid(p).final_score,paid[i][0])
  }
  await extract(runner,0)
  assert.equal((await room()).alivenum,1)
  assert.ok((await room()).gamestate>=10)
  await extract(singer,1)
  const ended=await room()
  log('end',ended.gamestate,ended.winmode,ended.alivenum)
  assert.equal(ended.winmode,1)
  assert.equal(ended.alivenum,0)
  assert.ok(ended.gamestate<10)
  return {branches,actions:t.actions,dispersed:first,wiped:site,oneClaim:paid.map(p=>p[0]),winmode:ended.winmode}
},{users:['Amber','Birch','Coral','Delta'],log})
