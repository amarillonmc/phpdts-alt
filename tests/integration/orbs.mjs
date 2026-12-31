// Start the weather with the actual class skill. Isolate locations and
// control just the four dice for each actor. A roll for SP must not add HP.
import assert from 'node:assert/strict'
import {players} from './players.mjs'
import {inventory} from './solo.mjs'
import {chance} from '../../packages/engine/chance.mjs'
const flags=p=>JSON.parse(p.clbpara)
const clean=s=>String(s??'').replace(/<br\s*\/?>/gi,' ').replace(/<[^<>]+>/g,'').trim()
export const orbs=(database,log=()=>{})=>players(database,async t=>{
  const {users:[caster,guest],enter,cmd,row,player,restart}=t
  const edit=(sql,...args)=>t.world.store.turn(({view})=>view.write(sql,...args))
  const arrange=(name,patch)=>edit('UPDATE bra_players SET '+Object.keys(patch).map(k=>k+'=?').join(',')+
    ' WHERE type=0 AND name=?',...Object.values(patch),name)
  const game=()=>row('SELECT * FROM bra_game WHERE groomid=0')
  const vars=async()=>JSON.parse((await game()).gamevars)
  const ended=async()=>Number((await row("SELECT COUNT(*) AS n FROM bra_newsinfo WHERE news='wth18end'")).n)
  await enter(caster)
  await enter(guest)
  const actor=await player(caster)
  const first=(await game()).starttime+35
  const offset=t.world.arena.settings.utcOffsetMinutes*60
  let age=0,draw=[],seen=[],steps=0
  const attach=()=>{
    const orig=t.world.arena.request.bind(t.world.arena)
    t.world.arena.request=(view,input)=>{
      const now=1000*(first+age-offset)
      if(input.page!=='command')return orig(view,{...input,now})
      const random=chance({seed:321}).random
      return orig(view,{...input,now,seed:123,overrides:{...input.overrides,random_int:(lo,hi)=>{
        if(lo===0&&hi>0&&hi<=7&&draw.length){
          seen.push(hi)
          const value=draw.shift()
          assert.ok(value<=hi)
          return value
        }
        return random(lo,hi)
      }}})
    }
  }
  attach()
  await edit('UPDATE bra_game SET weather=0,areatime=?,areawarn=0 WHERE groomid=0',first+5000)
  for(const name of ['players','maptrap','mapitem'])await edit('UPDATE bra_'+name+' SET pls=4 WHERE pls IN (2,3)')
  const body={...inventory(),hp:400,mhp:400,sp:400,msp:400,ss:300,mss:300,state:0,inf:'',lvl:35,
    tactic:0,pose:0,race:0,nick:0,club:0,pgroup:0,bid:0,action:'',horizon:0}
  const skill='c19_woesea'
  const state={...flags(actor),skill:[skill],skillpara:{[skill]:{active_t:0}}}
  await arrange(caster,{...body,club:19,pls:3,clbpara:JSON.stringify(state)})
  await arrange(guest,{...body,pls:2})
  const cast=async()=>cmd(caster,'upgskill_'+skill,{mode:'revskpts'})
  const result=await cast()
  const after=await player(caster)
  log('activation',clean(result.innerHTML?.log).slice(-169),after.ss,flags(after).skillpara[skill],(await game()).weather)
  assert.equal((await game()).weather,18)
  assert.equal(after.ss,200)
  assert.equal(flags(after).skillpara[skill].active_t,1)
  const current=await vars()
  assert.deepEqual([current.wth18pid,current.wth18stime,current.wth18etime].map(Number),[actor.pid,first,first+600])
  age=3
  await cast()
  assert.equal((await player(caster)).ss,200)
  assert.equal((await vars()).wth18etime,current.wth18etime)
  const run=async (name,seconds,rolls,language='en')=>{
    age=seconds
    draw=[...rolls]
    seen=[]
    const before=await player(name)
    const active=seconds<=600
    const cap=Math.max(1,Math.min(7,Math.round((seconds<=420?seconds:600-seconds)/60)))
    const action=await cmd(name,'search',{},{language})
    const after=await player(name)
    const actual=[after.hp-before.hp,after.sp-before.sp+15]
    const message=clean(action.innerHTML.log)
    if(language==='en')assert.doesNotMatch(message,/\p{Script=Han}|Xyz|[⟬⟦⟪]/u)
    log(seconds,name,seen,actual,message.slice(0,164))
    assert.deepEqual(seen,active?[cap,cap,cap,cap]:[])
    assert.deepEqual(actual,active?[rolls[0]*rolls[1],rolls[2]*rolls[3]]:[0,0])
    assert.equal((await game()).weather,active?18:1)
    assert.equal(await ended(),active?0:1)
    if(active)assert.deepEqual(flags(after).event_bgmbook,['wth18'])
    steps++
    return {after,message}
  }
  await run(guest,10,[1,1,1,1])
  await run(caster,60,[0,0,1,1],'zh-Hans')
  await run(guest,90,[2,1,1,0],'zh-Hant')
  const peak=await run(guest,420,[7,7,5,4])
  assert.ok(peak.after.hp>peak.after.mhp)
  await restart()
  attach()
  assert.equal((await player(guest)).hp,peak.after.hp)
  await run(guest,421,[3,2,2,3])
  await run(caster,530,[0,1,1,0])
  await run(caster,600,[1,0,0,0])
  const dry=await run(caster,601,[])
  assert.ok(!flags(dry.after).event_bgmbook)
  await run(guest,605,[])
  const final=await vars()
  for(const key of ['wth18stime','wth18etime','wth18pid'])assert.ok(!(key in final))
  await restart()
  assert.equal((await game()).weather,1)
  assert.equal(await ended(),1)
  return {steps,casters:1,dice:28,peak:[49,20],duration:600}
},{users:['Amber','Birch']})
