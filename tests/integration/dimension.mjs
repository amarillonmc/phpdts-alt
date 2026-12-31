// OMICRON's temporary equipment is a projection. The storage entry belongs to
// its original player, even if a different player takes the last hit.
import assert from 'node:assert/strict'
import {players} from './players.mjs'
import {inventory,contents,token} from './solo.mjs'
import {sparring,strip} from './duel-flow.mjs'
import {chance} from '../../packages/engine/chance.mjs'
const meta=p=>JSON.parse(p.clbpara)
const store=npc=>meta(npc).dimension_store||[]
const data=value=>value?typeof value==='string'?JSON.parse(value):value:{}
const serial=item=>data(item.itmpara).serial
const item=(id,kind,e,s,sk,n)=>[token(id),kind,e,String(s),sk,JSON.stringify({serial:n})]
const prizes=[
  item('i00588','WK',95,36,'c',8001),item('i01727','DB',80,30,'v',8002),
  item('i00947','HH',65,2,'',8003),item('i01730','DA',133,44,'u',8004),
  item('i01930','HS',44,5,'',8005),item('i01729','DF',68,21,'',8006),
  item('i00878','WP',64,99,'',8007)]
const fromPack=p=>contents(p).slice(1).filter(it=>it[0]).map(it=>data(it[5]).serial).filter(Boolean)
const form=(a,b)=>Object.fromEntries(['itm','itmk','itme','itms','itmsk','itmpara'].map((k,i)=>[k+a,b[i]]))
export const dimensionVault=(database,log=()=>{})=>players(database,async t=>{
  const [a,b,c,d]=t.users
  for(const name of t.users)await t.enter(name)
  const {player,row,cmd,restart}=t
  await sparring(t.world,a,b)
  const set=(sql,...args)=>t.world.store.turn(({view})=>view.write(sql,...args))
  const all=(sql,...args)=>t.world.store.turn(({view})=>view.read(sql,...args))
  const update=(pid,fields)=>set('UPDATE bra_players SET '+Object.keys(fields).map(k=>k+'=?').join(',')+
    ' WHERE pid=?',...Object.values(fields),pid)
  const roster=Object.fromEntries(await Promise.all(t.users.map(async name=>[name,await player(name)])))
  const foeId=(await row('SELECT pid FROM bra_players WHERE type=1 AND hp>0 ORDER BY pid LIMIT 1')).pid
  const foe=()=>row('SELECT * FROM bra_players WHERE pid=?',foeId)
  const clean={...inventory(),hp:80000,mhp:80000,sp:5000,msp:5000,lvl:25,exp:0,club:0,race:0,nick:0,
    rage:0,att:100,def:90,inf:'',state:0,action:'',bid:0,pgroup:0,horizon:0,pls:2,wk:500,pose:0,tactic:2,
    wep:token('i00588'),wepk:'WK',wepe:70,weps:'410',wepsk:'',weppara:'',wep2:'',wep2k:'WN',wep2s:'0'}
  for(const slot of ['arb','arh','ara','arf','art']){
    Object.assign(clean,{[slot]:'',[slot+'k']:'',[slot+'e']:0,[slot+'s']:'0',[slot+'sk']:'',[slot+'para']:''})
  }
  await update(foeId,{...clean,name:token('n00091'),type:41,
    clbpara:JSON.stringify({skill:['npc_dimension_theft']})})
  let now=Date.now(),seed=311,steps=0,forceSwap=false
  const attach=()=>{
    const exec=t.world.arena.request.bind(t.world.arena)
    t.world.arena.request=(view,input)=>{
      if(input.page==='command'){
        input={...input,now:now+=5300,seed,overrides:{...input.overrides,random_int:forceSwap?min=>min:chance({seed:2000+seed}).random}}
        seed+=31
      }
      return exec(view,input)
    }
  }
  attach()
  const face=async(name,extra={})=>{
    const v=await player(name)
    await update(v.pid,{...clean,action:'enemy',bid:foeId,
      clbpara:JSON.stringify({...meta(v),skill:[],skillpara:{}}),
      // Empty body armor becomes a default DN garment before battle. Use
      // protected gear here to leave exactly one eligible prize per hit.
      weppara:JSON.stringify({quest:'protected'}),
      arb:token('i01727'),arbk:'DB',arbe:20,arbs:'360',arbpara:JSON.stringify({quest:'protected'}),
      ...form(3,[token('i00405'),'QK',40,'1','',JSON.stringify({serial:8013})]),
      ...extra})
  }
  const hit=async(name,language='en',nonce)=>{
    const r=await cmd(name,'K',{mode:'revcombat'},{language,...nonce&&{nonce}})
    const line=strip(r.innerHTML.log)
    if(language==='en')assert.doesNotMatch(line,/\p{Script=Han}/u)
    assert.doesNotMatch(line,/[⟬⟦⟪]/u)
    const p=await player(name),npc=await foe()
    log(++steps,name,p.hp,npc.hp,store(npc).map(entry=>serial(entry.item)),line.slice(-173))
    return {p,npc,line}
  }
  const turn=async(name,prize,cap=false)=>{
    const before=store(await foe())
    for(let i=0;i<32;i++){
      await face(name,form(2,prize))
      const lang=['en','zh-Hans','zh-Hant'][before.length%3]
      const {p,npc,line}=await hit(name,lang)
      assert.equal(p.itm3,token('i00405'))
      if(store(npc).length===before.length&&!cap)continue
      if(cap){
        if(p.hp===clean.hp)continue
        assert.deepEqual(store(npc),before)
        assert.equal(p.itm2,prize[0])
        return
      }
      if(lang==='en')assert.match(line,/dimensional rift/)
      const after=store(npc)
      assert.equal(after.length,before.length+1)
      assert.equal(p.itm2,'')
      assert.equal(Number(meta(p).dimension_mark),foeId)
      assert.equal(Number(after.at(-1).owner),Number(p.pid))
      assert.equal(serial(after.at(-1).item),data(prize[5]).serial)
      assert.equal(after.at(-1).item.itm,prize[0])
      assert.equal(after.at(-1).item.itmk,prize[1])
      return
    }
    assert.fail('No counter for '+name+' '+prize[0])
  }
  await turn(a,prizes[0])
  await turn(a,prizes[1])
  await turn(a,prizes[2])
  await turn(a,prizes[6],true)
  await turn(b,prizes[3])
  await turn(b,prizes[4])
  await turn(c,prizes[5])
  await turn(d,prizes[6],true)
  const before=await foe()
  assert.equal(before.wep,prizes[0][0])
  assert.equal(before.arb,prizes[1][0])
  assert.equal(before.ara,prizes[3][0])
  assert.equal(before.arf,prizes[5][0])
  await restart()
  attach()
  assert.deepEqual(store(await foe()),store(before))
  // Three targets are marked. Only A is alive, in this group and elsewhere.
  // Search all players via the actual erc_finish query after a new command.
  await update(roster[a].pid,{pls:8})
  await update(roster[b].pid,{pls:9,pgroup:2})
  await update(roster[c].pid,{hp:0,state:27,pls:15})
  await face(d,form(2,prizes[6]))
  forceSwap=true
  const swap=await hit(d)
  forceSwap=false
  assert.deepEqual(store(swap.npc),store(before))
  const swapped=await player(a)
  assert.deepEqual([swap.npc.pls,swapped.pls,(await player(b)).pls,(await player(c)).pls],[8,2,9,15])
  assert.equal(Number(meta(swapped).dimension_mark),foeId)
  assert.match(swap.line,/trades places with the marked target/i)
  await restart()
  attach()
  assert.equal((await foe()).pls,8)
  assert.equal((await player(a)).pls,2)
  const filler=[token('i01930'),'HS',45,'2','']
  const busy=(n)=>inventory(Object.fromEntries(Array.from({length:n},(_,i)=>[i+1,filler])))
  await update(roster[b].pid,{...busy(5),pgroup:0,pls:9})
  await update(roster[c].pid,{...inventory(),hp:0,state:27,pls:15})
  const ground=async()=> (await all("SELECT pls,itm,itmk,itme,itms,itmsk,itmpara FROM bra_mapitem WHERE itmpara LIKE '%serial%80%'"))
    .filter(x=>serial(x)>=8001&&serial(x)<=8006).sort((a,b)=>serial(a)-serial(b))
  assert.deepEqual(await ground(),[])
  const finish='dimension_final_command_01'
  let victory=null
  for(let n=0;n<20&&!victory;n++){
    await update(foeId,{hp:1,def:0,pls:2,state:0})
    await face(a,{...busy(4),att:20000,wk:5000,wepe:4000})
    const result=await hit(a,'en',finish+n)
    if(result.npc.hp<=0)victory={...result,nonce:finish+n}
  }
  assert.ok(victory)
  const verify=async()=>{
    const killer=await player(a),owner=await player(b),late=await player(c)
    const dead=await foe()
    assert.equal(dead.hp,0)
    assert.equal(meta(dead).erc_death_done,1)
    assert.deepEqual(store(dead),[])
    for(const slot of ['wep','arb','ara','arf'])assert.ok(!dead[slot]||!data(dead[slot+'para']).serial,slot)
    assert.deepEqual(fromPack(killer),[8001,8002])
    assert.deepEqual(fromPack(owner),[8004])
    assert.deepEqual(fromPack(late),[])
    assert.equal(late.hp,0)
    const drops=await ground()
    assert.deepEqual(drops.map(x=>[serial(x),x.pls]),[[8003,2],[8005,9],[8006,15]])
    for(const drop of drops){
      const base=prizes[serial(drop)-8001]
      assert.deepEqual([drop.itm,drop.itmk,Number(drop.itme),String(drop.itms),drop.itmsk],base.slice(0,5))
    }
    return drops
  }
  const original=await verify()
  await restart()
  attach()
  const repeated=await hit(a,'en',victory.nonce)
  assert.equal(repeated.line,victory.line)
  assert.deepEqual(await verify(),original)
  return {steps,capacities:[3,6],returned:3,ground:original.length}
},{users:['Amber','Birch','Coral','Dawn']})
