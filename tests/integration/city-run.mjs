// Start with an ordinary, penniless account. Only the clock and the normal
// game random streams are supplied by the test. No grants or saved fixtures.
import assert from 'node:assert/strict'
import {chance} from '../../packages/engine/chance.mjs'
import {decodeLook} from '../../packages/protocol/appearance.ts'
import {plain} from './expedition-run.mjs'
import {players} from './players.mjs'

const hours=h=>h*3600000
const languages=['en','zh-Hans','zh-Hant']
export function cityRun(database,log=()=>{}){
  return players(database,async t=>{
    const {users:[owner],row,send}=t
    const account=()=>row('SELECT uid,credits,credits2,achrev,nicksrev,boons,paperdoll,citydata FROM bra_users WHERE username=?',owner)
    const snapshot=async()=>JSON.parse((await account()).citydata)
    const epoch=Date.UTC(2026,1,1,4,0)
    let battlefield=0,now=epoch,sequence=13416,calls=0,stream,csrf,state,catalog
    const warnings=new Set()
    const inspect=(label,value)=>{
      const s=JSON.stringify(value)
      for(const m of s.matchAll(/.{0,30}[⟬⟦⟪\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}].{0,30}/gu)){
        if(warnings.size<10)warnings.add(label+' '+m[0])
      }
    }
    function instrument(){
      const request=t.world.arena.request.bind(t.world.arena)
      t.world.arena.request=(view,input)=>{
        if(input.page!=='build'){
          if(!battlefield)return request(view,input)
          const seed=input.page==='command'?11:input.page==='valid'?501:511
          return request(view,{...input,seed,now:battlefield,overrides:{...input.overrides,random_int:chance({seed:seed+1000}).random}})
        }
        const seed=stream??sequence++
        return request(view,{...input,now,seed,
          overrides:{...input.overrides,random_int:chance({seed}).random}})
      }
    }
    instrument()
    async function restart(){
      const original=await account()
      await t.restart()
      instrument()
      assert.deepEqual(await account(),original)
    }
    const home=async(language='en')=>{
      const html=await send(owner,'build',null,{language})
      const content=/<script\b[^>]*id="build-bootstrap"[^>]*>([\s\S]*?)<\/script>/.exec(html)?.[1]
      assert.ok(content)
      const result=JSON.parse(content)
      if(language==='en')inspect('city',result.state)
      return result
    }
    const request=(action,data={},options={})=>send(owner,'build',{},
      {raw:JSON.stringify({csrf,action,...data}),...options})
    const act=async(action,data={},options={})=>{
      const {expected=200,seed,...rest}=options
      const old=expected===200?null:await account()
      stream=seed
      const response=await request(action,data,{...rest,expected})
      stream=undefined
      if(expected!==200||!response.state||calls%12===0)log('action',calls+1,action,Math.round((now-epoch)/hours(24)),state?.grid_size,state?.budget,state?.credits2,response.error??response.state?.notices?.[0]?.slice(0,93))
      calls++
      if(!options.language||options.language==='en')inspect(action,response)
      if(old){
        assert.ok(response.error)
        assert.deepEqual(await account(),old)
        return response.error
      }
      assert.ok(response.state,action)
      state=response.state
      return state
    }
    assert.equal((await account()).credits2,0)
    ;({state,catalog,csrf}=await home())
    const cache='gamedata/city_cache/city_'+state.uid+'.png'
    const picture=async()=>{
      const get=Object.fromEntries(new URLSearchParams(state.city_image.split('?')[1]))
      const data=await send(owner,'build',null,{get})
      assert.ok(Buffer.isBuffer(data))
      assert.equal(data.subarray(0,8).toString('hex'),'89504e470d0a1a0a')
      assert.ok(t.world.arena.assets.get(cache)?.equals(data))
      return data
    }
    assert.ok(!t.world.arena.assets.has(cache))
    const originalImage=await picture()
    const originalLink=state.city_image
    const building=id=>state.buildings.find(o=>o.id===id)
    const seedling=id=>state.fireseeds.find(o=>o.id===id)
    const fail=(action,fields)=>act(action,fields,{expected:409})
    const place=(building_id,row,col)=>act('place_building',{building_id,row,col})
    const assign=(fireseed_id,building_id)=>act('assign_fireseed',{fireseed_id,building_id})
    const bad=await fail('gacha',{pool:'deep',count:1})
    assert.match(bad,/Qiegao/)
    await fail('store_building',{building_id:1})
    await fail('memo_fireseed',{fireseed_id:1,memo:'abcdefghijklm'})
    assert.deepEqual([state.grid_size,state.budget,state.free_pulls_left,state.credits2],[3,240,1,0])
    assert.equal(state.buildings.length,2)
    assert.equal(state.fireseeds.length,1)
    assert.equal(state.rates.budget_ph,42.64)
    const first='city_first_free_0001'
    const pull=await act('gacha',{pool:'normal',count:1},{nonce:first,seed:23})
    assert.deepEqual([building(3).type,seedling(2).gen,state.budget,state.free_pulls_left],['park',1,240,0])
    await restart()
    assert.deepEqual((await request('gacha',{pool:'normal',count:1},{nonce:first})).state,pull)
    const firstSave=await account()
    await request('gacha',{pool:'normal',count:5},{expected:409,nonce:first})
    assert.deepEqual(await account(),firstSave)
    // Storage for 12 h and 13 h respectively. Qiegao uses a 24 h cap.
    now+=hours(26)
    const result=await act('claim_all',{},{seed:13417})
    assert.deepEqual([result.budget,result.credits2,result.free_pulls_left,result.armed_boons.length],[776,11,1,1])
    assert.match(result.notices[0],/536 Block Power, 11 Qiegao, 1 Entry Blessing /)
    assert.equal(state.city_image,originalLink)
    assert.ok(!t.world.arena.assets.has(cache))
    assert.ok(originalImage.equals(await picture()))
    const scanner=result.armed_boons[0]
    assert.equal(scanner.desc,'[R] Computer Lab Scanner (Firearms +25, Cash +650, Carry “Life Detector”)')
    assert.equal(result.pending_event.budget,120)
    await act('claim_event')
    assert.equal(state.budget,896)
    await fail('claim_event',{})
    await fail('unarm_boon',{index:0})
    await act('gacha',{pool:'normal',count:1},{seed:30})
    assert.equal(building(4).type,'func_warehouse')
    await fail('place_building',{building_id:4,row:1,col:1})
    await place(4,0,0)
    assert.ok(!t.world.arena.assets.has(cache))
    assert.notEqual(state.city_image,originalLink)
    assert.ok(!originalImage.equals(await picture()))
    assert.equal(state.warehouse_cap,4)
    await act('unarm_boon',{index:0})
    assert.deepEqual(state.warehouse_boons,[scanner])
    assert.equal(state.armed_boons.length,0)
    await act('arm_boon',{index:0})
    assert.deepEqual(state.armed_boons,[scanner])
    await place(3,2,0)
    await assign(2,3)
    await act('unassign_fireseed',{fireseed_id:2})
    assert.equal(seedling(2).building_id,null)
    await assign(2,3)
    await act('memo_fireseed',{fireseed_id:2,memo:'Cloud ☆ Park'})
    assert.equal(seedling(2).memo,'Cloud ☆ Park')
    await act('set_secretary',{fireseed_id:2})
    assert.equal(state.secretary_fid,2)
    let days=0
    const collect=async()=>{
      assert.ok(++days<70)
      now+=hours(24)
      const before=state
      await act('claim_all')
      assert.equal(state.credits2-before.credits2,state.qiegao_claimed_today)
      assert.ok(state.qiegao_claimed_today<=28)
      assert.equal(state.free_pulls_left,1)
      assert.ok(state.ready_boons.length<=12)
      assert.ok(state.warehouse_boons.length<=state.warehouse_cap)
    }
    const fund=async budget=>{
      while(state.budget<budget)await collect()
    }
    const expand=async size=>{
      const cost=state.next_expand_cost
      await fund(cost)
      const balance=state.budget
      await act('expand')
      log('expand',size,state.budget,state.credits2,state.notices.join(' ').slice(0,165))
      assert.equal(state.grid_size,size)
      assert.equal(state.budget,balance-cost)
      assert.equal(building(1).level,size-2)
    }
    await collect()
    const income=state.budget
    await act('scrap_boon',{index:0})
    assert.ok(state.budget>income)
    await expand(4)
    const streams={shop:[5,7,13,18],edu:[4,6,8,14],res:[1,2,10,11],office:[12,17,33,36],civic:[9,16,28,62],park:[3,22,23,25]}
    // Single draws use the same resource costs and seeded random_int stream
    // as all other actions. The selected seeds make each recipe reproducible.
    async function grow(type){
      await fund(1400)
      const ids=[]
      for(const seed of streams[type]){
        const price=state.free_pulls_left>0?0:200,budget=state.budget
        await act('gacha',{pool:'normal',count:1},{seed})
        const id=state.pulled[0].building_id
        assert.equal(building(id).type,type)
        assert.equal(state.budget,budget-price)
        ids.push(id)
      }
      const merge=async(primary_id,material_id,level)=>{
        const balance=state.budget
        await act('merge_buildings',{primary_id,material_id})
        assert.equal(building(material_id),undefined)
        assert.equal(building(primary_id).level,level)
        assert.equal(state.budget,balance-[0,0,120,360][level])
      }
      await merge(ids[0],ids[1],2)
      await merge(ids[2],ids[3],2)
      await merge(ids[0],ids[2],3)
      return ids[0]
    }
    async function fuse(type,row,col){
      const spec=catalog.wonders[type],count=state.buildings.length
      assert.equal(state.grid_size>=spec.min_grid,true)
      const material=[]
      for(const [kind,level]of Object.entries(spec.recipe)){
        assert.equal(level,3)
        material.push(await grow(kind))
      }
      await fund(spec.cost_budget)
      const balance=state.budget
      if(spec.edge)await fail('fuse_wonder',{wonder_type:type,row:3,col:1})
      await act('fuse_wonder',{wonder_type:type,row,col})
      assert.equal(state.buildings.length,count+1)
      for(const id of material)assert.equal(building(id),undefined)
      const target=state.buildings.find(b=>b.type===type)
      assert.ok(target.is_wonder)
      assert.equal(state.budget,balance-spec.cost_budget)
      assert.deepEqual([target.row,target.col],[row??null,col??null])
      log('wonder',type,target.id,state.budget,state.credits2,state.notices.join(' ').slice(0,197))
      return target.id
    }
    await fail('fuse_wonder',{wonder_type:'wonder_jishan'})
    const link=await fuse('wonder_underlink',2,2)
    await fail('fuse_wonder',{wonder_type:'wonder_underlink'})
    await assign(1,link)
    await assign(3,2)
    await restart()
    await collect()
    assert.ok(state.unlocked_paperdoll.length>=1)
    assert.equal(state.warehouse_boons.length,4)
    assert.equal(state.ready_boons.length,12)
    await fail('unarm_boon',{index:0})
    await expand(5)
    const bridge=await fuse('wonder_azure_bridge',0,3)
    const freeIds=()=>state.fireseeds.filter(f=>f.building_id===null&&f.id!==state.secretary_fid)
    await assign(freeIds()[0].id,bridge)
    await expand(6)
    const newPark=await fuse('wonder_xuanwu')
    await expand(7)
    await fail('expand',{})
    // Move the existing buildings, keeping staff, and deploy one stored wonder.
    await place(1,6,0)
    await place(2,6,2)
    await place(3,6,3)
    await place(4,6,1)
    await place(link,4,5)
    await fail('place_building',{building_id:bridge,row:0,col:4})
    await place(bridge,0,5)
    await place(newPark,3,0)
    await assign(freeIds()[0].id,newPark)
    const estuary=await fuse('wonder_estuary',2,5)
    const academy=await fuse('wonder_jishan',0,0)
    await assign(freeIds()[0].id,estuary)
    await assign(freeIds()[0].id,academy)
    await fail('scrap_building',{building_id:academy})
    const structures=state.buildings.filter(b=>b.is_wonder)
    const occupied=new Set()
    for(const {row,col,w,h} of state.buildings){
      for(let y=row;y<row+h;y++)for(let x=col;x<col+w;x++){
        assert.ok(y<7&&x<7&&!occupied.has(7*y+x))
        occupied.add(7*y+x)
      }
    }
    assert.equal(occupied.size,34)
    assert.equal(structures.length,5)
    await restart()
    await collect()
    assert.equal(state.qiegao_claimed_today,28)
    const balance=state.credits2
    now+=hours(5)
    await act('claim_all')
    assert.equal(state.credits2,balance)
    assert.ok(state.pending_qiegao>=5)
    const before=state
    assert.ok(before.credits2>=240)
    const ten={pool:'deep',count:10},ticket='city_deep_paid_ten_2'
    const granted=await act('gacha',ten,{seed:20,nonce:ticket})
    assert.equal(state.credits2,before.credits2-240+50)
    assert.equal(state.pulled.length,10)
    await restart()
    assert.deepEqual((await request('gacha',ten,{nonce:ticket})).state,granted)
    assert.equal((await account()).credits2,before.credits2-240+50)
    const ssr=state.fireseeds.find(o=>o.rarity==='SSR')
    assert.ok(ssr)
    assert.ok(ssr.talents.includes('resonance'))
    const records=await account()
    const badges=JSON.parse(records.achrev),titles=JSON.parse(records.nicksrev).nicks
    for(let i=1;i<=4;i++){
      assert.deepEqual(badges[660+i],{l:1,v:1})
      assert.ok(titles.includes(9360+i))
    }
    const color=Object.keys(catalog.colors).find(k=>k!==ssr.color&&k!==ssr.sub_color)
    await fail('set_resonance_color',{fireseed_id:ssr.id,sub_color:ssr.color})
    await act('set_resonance_color',{fireseed_id:ssr.id,sub_color:color})
    assert.equal(seedling(ssr.id).sub_color,color)
    await act('memo_fireseed',{fireseed_id:ssr.id,memo:'Comet'})
    await act('set_secretary',{fireseed_id:ssr.id})
    await assign(ssr.id,newPark)
    await fund(250)
    const parents=freeIds().filter(f=>f.rarity==='N')
    const [mother,father]=parents
    const base={parent_a:mother.id,parent_b:father.id}
    await fail('breed_fireseeds',{...base,locks:['hair','face','coat']})
    const left=state.budget
    await act('breed_fireseeds',{...base,locks:['hair',{slot:'face',from:'b'}]})
    const child=seedling(state.child_id)
    assert.equal(child.gen,2)
    assert.ok(!seedling(mother.id)&&!seedling(father.id))
    assert.equal(state.budget,left-250)
    assert.equal(decodeLook(child.sf1).hair,decodeLook(mother.sf1).hair)
    assert.equal(decodeLook(child.sf1).face,decodeLook(father.sf1).face)
    const next=freeIds().find(o=>o.id!==child.id&&o.rarity===child.rarity)
    await act('breed_fireseeds',{parent_a:child.id,parent_b:next.id,locks:['hair'],keep_talent:child.talents[0]??''})
    const heir=seedling(state.child_id)
    assert.equal(heir.gen,3)
    const rare=freeIds().filter(f=>f.rarity==='SR'&&f.gen===1)
    assert.ok(rare.length>=3)
    const chosen=rare[0].talents[0]
    await act('breed_fireseeds',{parent_a:rare[0].id,parent_b:rare[1].id,locks:[],keep_talent:chosen})
    const second=seedling(state.child_id)
    assert.equal(second.rarity,'SR')
    assert.ok(second.talents.includes(chosen))
    await act('breed_fireseeds',{parent_a:second.id,parent_b:rare[2].id,locks:[],keep_talent:chosen},{seed:4})
    const promoted=seedling(state.child_id)
    assert.equal(promoted.gen,3)
    assert.equal(promoted.rarity,'SSR')
    assert.ok(promoted.talents.includes('resonance'))
    assert.ok(promoted.talents.includes(chosen))
    const loose=state.buildings.find(o=>o.row===null),discharged=freeIds().find(o=>o.gen===1&&o.rarity==='N')
    await act('scrap_building',{building_id:loose.id})
    assert.equal(building(loose.id),undefined)
    await act('dismiss_fireseed',{fireseed_id:discharged.id})
    assert.equal(seedling(discharged.id),undefined)
    await act('store_building',{building_id:academy})
    assert.equal(building(academy).row,null)
    await place(academy,0,0)
    // Two queued blessings. Rearming the scanner sends it to the front.
    await act('arm_boon',{index:0})
    assert.deepEqual(state.armed_boons[1],scanner)
    await act('unarm_boon',{index:1})
    assert.deepEqual(state.warehouse_boons.at(-1),scanner)
    await act('arm_boon',{index:state.warehouse_boons.length-1})
    assert.deepEqual(state.armed_boons[0],scanner)
    const complete=await snapshot()
    assert.deepEqual(complete.stats,{pulls:60,merges:36,breeds:4,claimed_qiegao:440,claimed_boons:6})
    const queue=JSON.parse((await account()).boons)
    assert.equal(queue.length,2)
    assert.equal(complete.layout_rev,21)
    const preview=await picture()
    assert.ok(!originalImage.equals(preview))
    assert.equal(Number(new URLSearchParams(state.city_image.split('?')[1]).get('rev')),complete.layout_rev)
    await restart()
    assert.ok(!t.world.arena.assets.has(cache))
    const seen=new Set()
    for(const lang of languages){
      const site=await home(lang)
      seen.add(site.catalog.wonders.wonder_azure_bridge.name)
      assert.equal(site.state.city_image,state.city_image)
      assert.equal(site.state.armed_boons.length,2)
      assert.equal(site.state.fireseeds.find(o=>o.id===ssr.id).memo,'Comet')
      assert.equal(site.state.fireseeds.find(o=>o.id===ssr.id).sf1,ssr.sf1)
    }
    assert.equal(seen.size,3)
    assert.ok(preview.equals(await picture()))
    assert.equal((await snapshot()).layout_rev,complete.layout_rev)
    const main=await row('SELECT starttime,gamestate FROM bra_game WHERE groomid=0')
    assert.equal(main.gamestate,20)
    battlefield=1000*(main.starttime+7-t.world.arena.settings.utcOffsetMinutes*60)
    await t.enter(owner,{nick:'9363'})
    const entered=await t.player(owner),clb=JSON.parse(entered.clbpara)
    assert.deepEqual([Number(entered.nick),entered.wg,entered.money,+entered.weps,+entered.arbs],[9363,25,670,6,15])
    assert.equal(entered.itm5,'⟦i00599⟧')
    assert.deepEqual(clb.entry_boon.stats,{wg:25,money:650})
    assert.equal(clb.entry_boon.item.itm,entered.itm5)
    assert.deepEqual([clb.build_comp.steps,clb.build_comp.mix_saves,clb.build_comp.memo,clb.build_comp.rarity],[0,4,'Comet','SSR'])
    assert.equal(clb.build_comp.serial,ssr.serial)
    assert.equal(clb.build_comp.sf1,ssr.sf1)
    const remaining=JSON.parse((await account()).boons)
    assert.deepEqual(remaining,queue.slice(1))
    assert.equal(remaining.length,1)
    for(let i=1;i<=12;i++){
      const p=await t.player(owner)
      battlefield+=2200
      const res=await t.cmd(owner,p.pls===21?'search':'move',p.pls===21?{}:{moveto:'21'})
      const player=await t.player(owner)
      const comp=JSON.parse(player.clbpara).build_comp
      assert.equal(comp.steps,i%12)
      assert.equal(player.money-p.money,573)
      assert.equal(+player.weps,i===12?9:6)
      assert.equal(+player.arbs,i===12?18:15)
      const line=plain(res.innerHTML?.log)
      inspect('field',line)
      assert.equal(line.includes('taps away at your gear'),i===12)
      if(i===6)await restart()
    }
    const reopened=await account()
    assert.deepEqual(JSON.parse(reopened.boons),remaining)
    assert.equal(reopened.credits2,410)
    for(const language of languages){
      const recorded=await send(owner,'v1/replays')
      const film=recorded.list.find(r=>r.mode==='BUFFALO')
      const {frames}=await send(owner,'v1/replays/'+film.id,null,{language})
      const last=frames.at(-1).log.map(k=>k.t).join('')
      assert.equal(frames.length,13)
      assert.ok(last.includes('Comet'))
      assert.match(last,language==='en'?/Weapon durability \+3, Body armor durability \+3/:/武器耐久\+3、身[体體]防具耐久\+3/)
      for(const f of frames.slice(0,-1)){
        assert.doesNotMatch(f.log.map(k=>k.t).join(''),/repairs it|替你修[补補]了/)
      }
    }
    assert.deepEqual([...warnings],[])
    return {days,calls,wonders:structures.length,...complete.stats,preview:preview.length}
  },{users:['Sora']})
}
