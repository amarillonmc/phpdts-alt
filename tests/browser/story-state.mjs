// Rare states are seeded in a disposable room. All actions after the seed
// go through the public pages and authenticated command handler.
import assert from 'node:assert/strict'
import {World} from '../../apps/server/world.ts'
import {RuleContext} from '../../packages/engine/context.mjs'
import {modules} from '../../packages/rules/modules.mjs'
import * as R from '../../packages/engine/values.mjs'
import {temporaryServer} from './server.mjs'
import {inspectRoom,join,runButton} from './rooms.mjs'

export async function storyState({database,scratch,log=()=>{},mode,shots,saveText,executablePath}){
  let world,failure
  async function createGateway(settings){
    world=await new World(settings).open()
    let ticking=false
    const timer=setInterval(async()=>{
      if(ticking||failure)return
      ticking=true
      try{await world.tick()}catch(e){failure=e}finally{ticking=false}
    },1000)
    return {
      ready:true,
      handle:request=>world.handle(request),
      close:async()=>{clearInterval(timer);await world.close()}
    }
  }
  async function exercise(ctx){
    const {page,$,visit,base}=ctx
    await visit('valid')
    const form=$('form[name=valid]')
    await form.locator('#icon').selectOption('1')
    await join(ctx,form.locator('[type=submit]'))
    const command=async command=>{
      const answer=await page.request.post('/command.php',{form:{mode:'command',command},headers:{Origin:base}})
      assert.equal(answer.status(),200)
      return answer.text()
    }
    await command('end_dialogue')
    const id=await world.store.turn(({view})=>view.read('SELECT roomid FROM bra_users WHERE uid=1')[0].roomid)
    assert.ok(Number.isSafeInteger(id)&&id>0)
    const table='bra_s'+id+'_players'
    const turn=fn=>world.store.turn(({view})=>fn(view))
    const get=()=>turn(v=>v.read('SELECT * FROM '+table+' WHERE type=0')[0])
    const update=data=>turn(view=>view.write('UPDATE '+table+' SET '+Object.keys(data).map(k=>k+'=?').join(',')+' WHERE type=0',...Object.values(data)))
    const room=()=>turn(v=>v.read('SELECT gamevars FROM bra_game WHERE groomid=?',id)[0])
    const setState=data=>turn(v=>v.write('UPDATE bra_game SET gamevars=? WHERE groomid=?',JSON.stringify(data),id))
    const initial=await get()
    assert.ok(initial?.pid)
    assert.ok(!JSON.parse(initial.clbpara).dialogue)
    const actions={get,update,command,room,setState,initial,table,turn}
    return mode==='LAIKAADVENT'?laikaChoices(ctx,actions):raidAlerts(ctx,actions)
  }
  const result=await temporaryServer({database,scratch,copyFiles:false,createGateway,username:'Player'},info=>
    inspectRoom({...info,log,shots,saveText,executablePath,mode,exercise}))
  if(failure)throw failure
  return result
}

async function raidAlerts(ctx,{room,setState,update}){
  const {visit,inspect,$,log,languages,skins}=ctx
  const vars=JSON.parse((await room()).gamevars)
  const setup=async(pls,remaining=0,pgroup=0)=>{
    await update({pls,pgroup})
    const state=structuredClone(vars)
    assert.ok(state.raid)
    Object.assign(state.raid,{boss_spawned:1,boss_pls:2,boss_charging:remaining>0?1:0,boss_charge_remaining:remaining})
    await setState(state)
  }
  await setup(2,1)
  const alert=$('#main [role=alert]')
  const proximity=$('#main [role=status]')
  for(const lang of languages)for(const skin of skins){
    await visit('game',lang,skin)
    await inspect('last-action',skin==='classic'?393:320,lang==='en')
    const label=await alert.first().innerText()
    const visible=$('[role=alert]:visible')
    assert.ok(await visible.count(),skin+' alert hidden')
    const box=await visible.first().boundingBox()
    assert.ok(box&&box.y>=0&&box.y+box.height<820&&box.x>=0&&box.x+box.width<=394,skin+' alert off screen '+JSON.stringify(box))
    assert.equal(await alert.count(),1)
    if(lang==='en'){
      assert.match(label,/AREA ERASURE ALERT/)
      assert.match(label,/in 1 boss action!/)
      assert.match(label,/warp beacon/)
    }else assert.match(label,/1 回合/)
    assert.equal(await alert.locator('strong').last().innerText(),'1')
  }
  await setup(2,3)
  await visit('game')
  assert.match(await alert.innerText(),/in 3 boss actions!/)
  await inspect('charging',1440)
  await setup(2)
  await visit('game')
  assert.equal(await alert.count(),0)
  assert.match(await proximity.first().innerText(),/PROXIMITY ALERT/)
  await inspect('near',393,true)
  await setup(3,1)
  await visit('game')
  await inspect('away',393)
  assert.equal(await alert.count(),0)
  assert.equal(await $('[data-bf-urgent]').count(),0)
  assert.equal(await proximity.filter({hasText:'PROXIMITY ALERT'}).count(),0)
  log('raid alerts',1,3,'near','away')
  return {lastAction:12,otherStates:3}
}

function choiceData(actor,key){
  const c=new RuleContext({modules,strict:true,seed:183,constants:{GAME_ROOT:'/',IN_GAME:true,CURSCRIPT:'game',TEMPLATEID:1}})
  c.run('gamedata/ruleset/LAIKAADVENT/include/ruleset.func.php')
  c.run('gamedata/ruleset/LAIKAADVENT/cache/dialogue_1.php')
  const g=c.globals,f=c.f
  const ref=R.temp(R.from({...actor,clbpara:JSON.parse(actor.clbpara)}))
  f.laika_init_state(ref)
  const meta=ref.value.clbpara,state=meta.laika
  if(key==='blessing'){
    state.actions=state.next_blessing
    assert.ok(f.laika_maybe_offer_blessing(ref))
  }else if(key==='tax'){
    assert.ok(f.laika_schedule_tax(ref,'threshold','⟪010365⟫',R.record(),'ordinary'))
  }else{
    if(key==='cog_start'){
      const data=R.vals(g.laika_mode_config.cog.trigger_items)[0]
      R.put(state,'cog',R.from({active:1,route:data.route,route_name:data.name,budget:data.budget,progress:0,applied_progress:0,stage:0,checkpoints:[],member_pids:[actor.pid]}))
    }
    f.laika_set_dialogue(ref,'laika_'+key,true)
  }
  return JSON.parse(JSON.stringify(R.plain(ref.value.clbpara)))
}

async function laikaChoices(ctx,{get,update,command,initial,table,turn}){
  const {visit,inspect,page,$,log,languages,issues}=ctx
  const story=$('#dialogue'),finish=story.locator('[data-finish-opening]')
  const options=story.locator('[onclick*="handleDialogueChoice"]:visible')
  const meta=async()=>JSON.parse((await get()).clbpara)
  const set=async(key,extra={})=>{
    const seed=choiceData(initial,key)
    assert.equal(seed.dialogue,'laika_'+key)
    await update({clbpara:JSON.stringify(seed),itms0:'0',itm0:'',itmk0:'',itme0:0,itmsk0:'',itmpara0:'',...extra})
    return seed
  }
  async function last(key,choice,lang='en',skin='universal'){
    await visit('game',lang,skin)
    await story.waitFor()
    await page.keyboard.press('Escape')
    assert.ok(await story.isVisible())
    const end=Number(await story.locator('#dendpage').textContent())
    assert.ok(Number.isInteger(end)&&end>=0&&end<35)
    for(let i=0;i<=end;i++){
      await story.locator('#d'+i).waitFor()
      if(lang==='en')assert.doesNotMatch(await story.locator('#d'+i).innerText(),/[\p{Script=Han}⟪⟦]/u)
      if(i<end||choice)await story.locator('#p:visible').click()
    }
    if(choice){
      await options.first().waitFor()
      assert.equal(await finish.count(),0)
    }else await finish.waitFor()
    const label=key+'-'+(choice?'choice':'end')
    await inspect(label,320,lang==='en')
    const overflow=await story.evaluate(el=>[el,...el.querySelectorAll('[onclick*="handleDialogueChoice"]')].filter(n=>n.clientWidth>0&&(n.scrollWidth>n.clientWidth+4||n!==el&&n.scrollHeight>n.clientHeight+3)).map(n=>[n.id,n.scrollWidth,n.clientWidth,n.scrollHeight,n.clientHeight]))
    if(overflow.length)issues.push([key,lang,overflow])
    log(key,lang,end+1,'options',await options.count(),'overflow',overflow)
    return end+1
  }
  const inHand={itm0:'⟦i01152⟧',itmk0:'Y',itms0:'1',itme0:1,itmsk0:'',itmpara0:''}
  const sizes={}
  for(const key of ['pc_warning','cog_start']){
    const seed=await set(key,inHand)
    sizes[key]=await last(key,false)
    assert.equal(sizes[key],3,key+' must include all three pages, even after reloading')
    if(key==='cog_start')assert.match(await story.locator('#d2').innerText(),/100/)
    await runButton(ctx,finish,'end_dialogue')
    await story.waitFor({state:'hidden'})
    const after=await meta()
    assert.ok(!after.dialogue&&!after.noskip_dialogue)
    assert.equal(after.laika.actions,seed.laika.actions)
    if(key==='cog_start')assert.equal(after.laika.cog.budget,seed.laika.cog.budget)
    const p=await get()
    for(const [k,v] of Object.entries(inHand))assert.equal(p[k],v,k)
    await $('#cmd input[name=dropitm0]').waitFor()
  }
  let checks=0
  for(const key of ['tax','blessing']){
    const tryChoice=async(extra)=>{
      const seed=await set(key,extra?inHand:{})
      const pending=seed.laika.pending
      for(const invalid of ['end_dialogue','skip_dialogue','dialogue_choice laika_'+key+' 91','move']){
        const result=await command(invalid)
        const state=await meta()
        log('declined',invalid,state.dialogue,state.laika?.pending?.type,Object.keys(JSON.parse(result)).join(','),result.includes('Laika'),state.laika?.stats)
        assert.equal(state.dialogue,seed.dialogue,invalid)
        assert.deepEqual(state.laika.pending,pending)
        checks++
      }
      if(!extra){
        for(const [i,lang]of languages.entries()){
          await last(key,true,lang,['classic','mobile','nouveau'][i])
          assert.equal((await meta()).laika.pending.type,key)
        }
      }
      sizes[key]=await last(key,true)
      let n=await options.count()
      assert.ok(n>1)
      if(key==='blessing'){
        assert.equal(n,5)
        if(extra){
          await runButton(ctx,options.nth(3),'dialogue_choice')
          const state=await meta()
          assert.equal(state.laika.rerolls_left,seed.laika.rerolls_left-1)
          assert.equal(state.laika.pending.type,key)
          await last('reroll',true)
          n=await options.count()
        }
      }else assert.equal(n,Object.keys(pending.demands).length+1)
      const idx=extra?n-1:0
      const before=await meta()
      const row=await get()
      await runButton(ctx,options.nth(idx),'dialogue_choice')
      const after=await meta()
      assert.ok(!after.laika.pending&&!after.dialogue)
      if(extra){
        await $('#cmd input[name=dropitm0]').waitFor()
        const got=await get()
        for(const [k,v] of Object.entries(inHand))assert.equal(got[k],v,k)
        assert.doesNotMatch(await page.locator('body').innerText(),/Both hands are full|conjure up a phantom limb/)
      }
      if(key==='blessing'){
        if(!extra){
          assert.equal(after.laika.blessing.id,before.laika.pending.offers[0].id)
          assert.equal(after.laika.stats.blessings_taken,1)
        }else assert.ok(!after.laika.blessing)
      }else{
        assert.equal(after.laika.stats[extra?'tax_refused':'tax_paid'],1)
        const demand=pending.demands[0]
        if(!extra&&demand.type==='stat')assert.equal((await get())[demand.field],row[demand.field]-demand.amount)
      }
    }
    await tryChoice(false)
    await tryChoice(true)
  }
  // A pickup and a contact can each be interrupted by a Laika offer.
  // Choose in the original browser dialog. No attack, initiative roll or
  // extra loot operation is due until the player acts on the restored view.
  const source=await turn(v=>v.read('SELECT * FROM '+table+' WHERE type=90 AND hp>0 AND pgroup=0 AND pls BETWEEN 1 AND 31 LIMIT 1')[0])
  assert.ok(source)
  const target=()=>turn(v=>v.read('SELECT * FROM '+table+' WHERE pid=?',source.pid)[0])
  const setup=fields=>turn(v=>v.write('UPDATE '+table+' SET hp=?,pls=?,pgroup=?,horizon=?,teamID=? WHERE pid=?',fields.hp,fields.pls,fields.pgroup,fields.horizon,fields.teamID,source.pid))
  const situations=[
    ['corpse','same'],['enemy','same'],['chase','same'],['enemy','moved'],['corpse','revived'],
    ['enemy','other group'],['enemy','fallen'],['enemy','other view'],['corpse','other view'],
    ['pacorpse','same'],['team','same'],['team','left'],['enemy','joined']
  ]
  for(const [action,change] of situations){
    const corpse=action==='corpse'||action==='pacorpse'
    const teamID=action==='team'||change==='joined'?'001':''
    const body={hp:corpse?0:source.hp,pls:source.pls,pgroup:source.pgroup,horizon:initial.horizon,teamID:action==='team'?teamID:''}
    await setup(body)
    const seed=await set('blessing',{pls:body.pls,pgroup:body.pgroup,hp:initial.hp,sp:initial.sp,action,horizon:body.horizon,teamID,bid:source.pid})
    await last('interrupt',true)
    const before=await get()
    if(change==='other view')body.horizon=body.horizon?0:1
    if(change==='left')body.teamID='1' // "001" and "1" are distinct
    if(change==='joined')body.teamID=teamID
    if(change==='moved')body.pls=body.pls===1?2:1
    if(change==='other group')body.pgroup=3
    if(change==='revived')body.hp=source.hp
    if(change==='fallen')body.hp=0
    await setup(body)
    if(action==='chase'){
      for(const invalid of ['dialogue_choice laika_blessing 94','dialogue_choice laika_tax 0','dialogue_choice laika_blessing 1.5']){
        await command(invalid)
        const pending=await get()
        assert.deepEqual(JSON.parse(pending.clbpara).laika.pending,seed.laika.pending)
        assert.equal(pending.action,action)
        assert.equal(pending.bid,source.pid)
        assert.equal(pending.hp,before.hp)
        assert.equal((await target()).hp,body.hp)
        checks++
      }
      await last('interrupt',true)
    }
    const reply=await runButton(ctx,options.first(),'dialogue_choice')
    const parts=(await reply.json()).innerHTML
    const got=await get(),same=change==='same'
    log('contact',action,change,got.action,got.bid,(parts.cmd||'').slice(0,89))
    assert.equal(got.action,same?action:'')
    assert.equal(got.bid,same?source.pid:0)
    assert.equal(got.hp,before.hp)
    assert.equal(got.sp,before.sp)
    assert.equal((await target()).hp,body.hp)
    assert.equal(JSON.parse(got.clbpara).laika.stats.blessings_taken,1)
    if(same)assert.ok(parts.cmd.includes(corpse?'corpse':action==='team'?'senditem':'revcombat'))
    else assert.doesNotMatch(parts.cmd,/(?:value|name)="(?:corpse|senditem|revcombat)"/)
  }
  await setup(source)
  return {sizes,rejected:checks,interruptions:situations.length}
}
