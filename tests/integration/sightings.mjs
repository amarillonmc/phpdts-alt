// Pin the event rolls and use the Catstep discovery branch to exclude AI
// interceptions. Cooldowns, equipment,
// title skills, rumors, news, lives and death all go through the live world.
import assert from 'node:assert/strict'
import {players} from './players.mjs'
import {token,inventory} from './solo.mjs'
import {strip} from './duel-flow.mjs'

const list=['Aurora','Bailey','Cascade','Delta','Everett','Frank']
const meta=p=>JSON.parse(p.clbpara)
export const sightings=(database,log=()=>{})=>players(database,async t=>{
  const {users,cmd,enter,player,row,restart}=t
  const [a,b,c,d,e,f]=users
  let now=Date.now(),active=false,tape=[],seen=0,extraRolls=0
  const attach=()=>{
    const arena=t.world.arena
    const next=arena.request.bind(arena)
    arena.request=(view,input)=>next(view,{...input,now:now+=3210,seed:901})
    const {modules,extensions}=arena.resources
    for(const [file,fn] of [['search','discover'],['event','event']]){
      const key='include/game/'+file+'.func.php'
      assert.ok(modules.has(key))
      extensions.set(key,(ctx,scope)=>{
        const returned=modules.get(key)(ctx,scope)
        const run=ctx.f[fn]
        ctx.f[fn]=(...args)=>{
          if(!active)return run(...args)
          if(fn==='discover'){
            args[2]=true
            const before=ctx.globals.event_obbs
            ctx.globals.event_obbs=100
            const initial=seen,roll=ctx.f.diceroll
            ctx.f.diceroll=(...dice)=>{
              if(seen!==initial&&Number(ctx.globals.hp)<=0)extraRolls++
              return roll(...dice)
            }
            try{return run(...args)}finally{ctx.globals.event_obbs=before;ctx.f.diceroll=roll}
          }
          seen++
          const roll=ctx.f.rand
          ctx.f.rand=(min,max)=>{
            if(!tape.length)return roll(min,max)
            const n=tape.shift()
            assert.ok(n>=min&&n<=max,'event roll '+n+' outside '+min+'..'+max)
            return n
          }
          try{return run(...args)}finally{ctx.f.rand=roll}
        }
        return returned
      })
    }
  }
  attach()
  const write=(sql,...args)=>t.world.store.turn(({view})=>view.write(sql,...args))
  const change=(name,patch)=>write('UPDATE bra_players SET '+Object.keys(patch).map(k=>k+'=?').join(',')+
    ' WHERE type=0 AND name=?',...Object.values(patch),name)
  for(const name of users)await enter(name,{lastword:'Stay curious.'})
  const base=await player(a)
  await write('UPDATE bra_game SET weather=0 WHERE groomid=0')
  assert.equal((await row('SELECT COUNT(*) AS n FROM bra_players WHERE type=4')).n,0)
  const setup=async(name,place,stats={},skills={})=>{
    const params=meta(base)
    Object.assign(params,skills)
    const p={...inventory(),hp:397,mhp:590,sp:397,msp:520,rage:17,inf:'',rp:0,killnum:0,att:86,
      pls:place,pgroup:0,action:'',bid:0,state:0,pose:0,tactic:2,nick:'0',clbpara:JSON.stringify(params),...stats}
    await change(name,p)
  }
  const act=async(name,dice,language='en')=>{
    const n=seen
    active=true
    tape=dice.slice()
    let result
    try{result=await cmd(name,'search',{},{language})}finally{active=false}
    const p=await player(name)
    const line=strip(result.innerHTML?.log)
    log(name,language,[p.pls,p.hp,p.sp,p.rp,p.inf,p.state,p.arhs].join('/'),line.slice(-225))
    assert.equal(seen,n+1)
    assert.deepEqual(tape,[])
    assert.doesNotMatch(line,/[⟬⟦⟪]/u)
    if(language==='en')assert.doesNotMatch(line,/\p{Script=Han}/u)
    return {p,line}
  }
  const game=()=>row('SELECT alivenum,deathnum FROM bra_game WHERE groomid=0')
  const before=await game()
  const cap={nick:'107',arh:token('i02168'),arhk:'DH',arhe:30,arhs:'3',arhsk:'',arhpara:''}
  const known={skill:[...meta(base).skill,'tl_reward_107']}
  await setup(a,2,cap,known)
  const blocked=await act(a,[2,23])
  assert.equal(blocked.p.inf,'')
  assert.equal(blocked.p.arhs,'2')
  assert.match(blocked.line,/Hard Hat/i)
  await setup(a,2,{...cap,inf:'h'},known)
  const injured=await act(a,[2,23],'zh-Hans')
  assert.equal(injured.p.inf,'h')
  assert.equal(injured.p.arhs,'3')
  await setup(a,2,cap)
  const nominal=await act(a,[2,23],'zh-Hant')
  assert.equal(nominal.p.inf,'h')
  assert.equal(nominal.p.arhs,'3')
  await setup(a,2,{nick:'98',rp:45,money:300})
  const coins=await act(a,[0,27])
  assert.equal(coins.p.money,327)
  assert.equal(coins.p.rp,68)
  assert.match(coins.line,/27 one-yuan coins/)
  await setup(a,2,{nick:'98',rp:46,money:300})
  assert.equal((await act(a,[0,27])).p.money,300)
  await setup(a,7,{sp:40})
  const wet=await act(a,[2,40])
  assert.equal(wet.p.sp,1)
  assert.match(wet.line,/Climbing out of the pool costs you 24 Stamina/)
  // Betrayal doubles the post-event damage at five stacks. Either a hit
  // which was already lethal or a hit made lethal must spend the save once.
  for(const hp of [37,11]){
    await setup(a,2,{hp},{betrayal_stacks:5,song_rolling:1})
    const saved=await act(a,[3,25])
    assert.match(saved.line,/changes from 25 to 50/)
    assert.equal(saved.p.state,0)
    assert.equal(saved.p.hp,1)
    assert.ok(!meta(saved.p).song_rolling&&!meta(saved.p).betrayal_stacks)
    assert.deepEqual(await game(),before)
  }
  await setup(a,26,{rp:1200,killnum:1},{rewrite_kagari_shield:1})
  const rescue=await act(a,[0,20,1])
  assert.equal(rescue.p.hp,rescue.p.mhp)
  assert.equal(rescue.p.state,0)
  assert.ok(!meta(rescue.p).rewrite_kagari_shield)
  assert.deepEqual(await game(),before)
  await restart()
  attach()
  assert.ok(!meta(await player(a)).rewrite_kagari_shield)
  // Fatal encounters cover both ribbon strikes, a burn, a falling machine
  // and a normal event with more damage than the actor can survive.
  const cases=[
    [a,26,{rp:1200,killnum:1},[0,20,1],38],
    [b,26,{rp:5001},[0,20,1,1],36],
    [c,26,{rp:5001},[0,20,1,2],37],
    [d,21,{rp:121,killnum:1},[1,40],33],
    [e,2,{hp:10},[3,40],13]
  ]
  for(const [i,[name,place,stats,dice,state]] of cases.entries()){
    if(name!==a)await setup(name,place,stats)
    const {p}=await act(name,dice,['zh-Hans','zh-Hant','en'][i%3])
    assert.equal(p.state,state)
    assert.equal(p.hp,0)
    assert.ok(p.deathtime>0)
    const death=await row('SELECT * FROM bra_newsinfo WHERE news=? ORDER BY nid DESC LIMIT 1','death'+state)
    assert.equal(death.a,'0|'+name)
    assert.equal(death.e,'Stay curious.')
    assert.equal((await row("SELECT count(*) n FROM bra_chat WHERE type='3' AND time=? AND msg=?",death.time,death.e)).n,1)
    const current=await game()
    assert.equal(current.alivenum,before.alivenum-i-1)
    assert.equal(current.deathnum,before.deathnum+i+1)
  }
  await restart()
  for(const [name,,,,state] of cases)assert.equal((await player(name)).state,state)
  assert.ok((await player(f)).hp>0)
  assert.equal(extraRolls,0)
  return {seen,shield:1,deaths:cases.map(x=>x[4])}
},{users:list})
