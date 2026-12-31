// An actual redirected admission, status timer, native disabled buttons
// and vote. Freeze the clock between advances so every skin sees the same stop.
import assert from 'node:assert/strict'
import {World} from '../../apps/server/world.ts'
import {value} from '../../packages/engine/values.mjs'
import {temporaryServer} from './server.mjs'
import {inspectRoom} from './rooms.mjs'

export async function liftVote({database,scratch,log,shots,executablePath}){
  let read,advance
  async function createGateway(settings){
    const world=await new World(settings).open()
    let now=Date.now(),triggered=false
    const request=world.arena.request.bind(world.arena)
    world.arena.request=(view,input)=>request(view,{...input,now})
    const lift=()=>world.store.turn(({view})=>view.read("SELECT * FROM bra_game WHERE gruleset='ELEVATOR'")[0])
    read=async()=>JSON.parse((await lift()).gamevars).elevator
    advance=async seconds=>{
      assert.ok(Number.isInteger(seconds)&&seconds>0)
      now+=seconds*1000
      await world.tick(now)
    }
    const file='gamedata/ruleset/ELEVATOR/include/elevator.events.php'
    const {modules,extensions}=world.arena.resources
    extensions.set(file,(ctx,scope)=>{
      const result=modules.get(file)(ctx,scope)
      const choose=ctx.f.elevator_intrusion_arbiter
      ctx.f.elevator_intrusion_arbiter=(state,players,at)=>{
        if(triggered||Number(value(state).floor)!==7)return false
        const seen=choose(state,players,at,'watcher')
        if(seen)triggered=true
        return seen
      }
      return result
    })
    return {ready:true,close:()=>world.close(),handle:async input=>{
      const response=await world.handle(input)
      if(input.page==='index'&&input.post?.roomact==='create_ruleset'){
        const room=await lift()
        now=(room.starttime-world.arena.settings.utcOffsetMinutes*60)*1000
        for(let i=0;i<5;i++)await advance(1)
      }
      return response
    }}
  }
  async function exercise({page,$,visit,inspect,skins,languages}){
    const select=cmd=>$('[data-el-command="elevator_'+cmd+'"]:visible')
    async function doAction(cmd,button=select(cmd).first()){
      await advance(2)
      const wait=page.waitForResponse(r=>r.request().method()==='POST'&&r.url().endsWith('command.php')&&
        (r.request().postData()??'').includes('elevator_'+cmd))
      const [response]=await Promise.all([wait,button.click()])
      assert.ok(response.ok())
      const result=await response.json()
      assert.ok(result.innerHTML?.['elevator-panel'])
    }
    await visit('valid')
    await $('button[name=el_club][value="4"]').click()
    await doAction('call')
    await advance(2)
    await select('target').first().waitFor({timeout:13500})
    await doAction('target',select('target').filter({hasText:/^\+7$/}))
    for(let i=0;i<29&&(await read()).state!=='hold';i++)await advance(2)
    const stop=await read()
    assert.equal(stop.event?.type,'watcher')
    const vote=select('vote').first()
    await vote.waitFor({timeout:11000}) // arrived via the real periodic refresh
    await page.waitForFunction(()=>Number(document.querySelector('.el-event [data-el-countdown]')?.dataset.elCountdown)<20)
    assert.match(await $('.el-event [data-el-countdown]').innerText(),/^\d+ s$/)
    for(const language of languages)for(const skin of skins){
      await visit('game',language,skin)
      await vote.waitFor()
      assert.ok(await vote.isDisabled())
      assert.ok(await select('escape').first().isDisabled())
      assert.ok(await select('event').first().isEnabled())
      const label=await vote.getAttribute('aria-describedby')
      assert.equal(label,'elDoorWait')
      assert.equal(await $('#'+label).count(),1)
      const width=skin==='classic'?1280:skin==='nouveau'?393:320
      await page.setViewportSize({width,height:820})
      await vote.evaluate(el=>el.scrollIntoView({block:'center'}))
      await inspect('wait-for-doors',width,skin==='universal',language==='en'?'Wait for the doors to unlock.':'')
    }
    await visit('game')
    await doAction('event',select('event').nth(1))
    for(let i=0;i<3;i++){
      const e=await read()
      if(e.state!=='hold')break
      await advance(e.event.deadline-e.last_tick)
    }
    await page.waitForFunction(()=>document.querySelector('[data-el-command="elevator_vote"]:enabled'),null,{timeout:13000})
    assert.equal(await $('#elDoorWait').count(),0)
    await doAction('vote')
    const second=select('vote').nth(1)
    await second.waitFor()
    await doAction('vote',second)
    const e=await read()
    assert.deepEqual(Object.values(e.endless_vote.opts),[-1])
    await advance(e.endless_vote.deadline-e.last_tick)
    await page.waitForURL(/end\.php/,{timeout:14500})
    await inspect('voted-exit',393,true)
    assert.match(await $('body').innerText(),/Attic/)
    return {type:stop.event.type,choice:'leave'}
  }
  return temporaryServer({database,scratch,copyFiles:false,createGateway},info=>
    inspectRoom({...info,log,shots,executablePath,mode:'ELEVATOR',exercise}))
}
