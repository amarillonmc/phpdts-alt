import assert from 'node:assert/strict'
import {chromium} from '@playwright/test'
import path from 'node:path'
import {inspectPlayer} from './archive.mjs'

export function seedCards({view}){
  view.write('UPDATE bra_users SET credits=10000,credits2=10000 WHERE uid=1')
}

export async function inspectCards({base,executablePath,password,username,shots,log=()=>{}}){
  assert.equal(new URL(base).hostname,'127.0.0.1')
  const browser=await chromium.launch({executablePath,headless:true,args:['--disable-background-networking','--disable-sync','--no-default-browser-check']})
  const page=await browser.newPage({baseURL:base,locale:'en-US',viewport:{width:1440,height:940}})
  page.setDefaultTimeout(7500)
  const issues=[],images=new Set()
  // The first five portraits are shared NPC GIFs. The rest are dedicated
  // PNGs. Count the URLs from the actual roster instead of a directory.
  page.on('request',req=>{
    if(req.resourceType()==='image')images.add(new URL(req.url()).pathname)
  })
  let roster=[]
  const loadedFoes=()=>roster.filter(file=>images.has(file))
  page.on('pageerror',e=>issues.push(e.message.slice(0,200)))
  page.on('response',r=>{if(r.status()>=400)issues.push(r.status()+' '+r.url().slice(0,98))})
  await page.route('**/*',route=>{
    const url=route.request().url()
    if(url.startsWith(base+'/')||/^(?:data|blob):/.test(url))return route.continue()
    issues.push('offsite '+new URL(url).hostname)
    return route.abort()
  })
  const $=sel=>page.locator(sel)
  const click=name=>$('[data-action="'+name+'"]:visible').first().click()
  const tab=name=>$('#fcg-app [data-tab="'+name+'"]:visible').first().click()
  const close=()=>$('#fcg-dialog .fcg-dialog-close:visible').first().click()
  const dialog=$('#fcg-dialog[open]')
  const current=async()=>JSON.parse(await $('#fcg-bootstrap').textContent())
  async function send(action,button=action){
    const waiting=page.waitForResponse(r=>r.url()===base+'/fcg.php'&&r.request().method()==='POST'&&r.request().postDataJSON().action===action)
    const [reply]=await Promise.all([waiting,typeof button==='string'?click(button):button()])
    assert.equal(reply.status(),200,action)
    const payload=await reply.json()
    assert.ok(!payload.error,action+' '+payload.error)
    return payload.state
  }
  async function layout(scene,language,width,shot=false){
    await page.setViewportSize({width,height:width>=980?935:820})
    await page.evaluate(()=>new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(()=>resolve()))))
    const {over,text}=await page.evaluate(()=>{
      const doc=document.documentElement
      const shown=document.querySelector('#fcg-dialog[open]')||document.getElementById('fcg-app')
      const over=[]
      if(doc.scrollWidth>doc.clientWidth+1)over.push('page '+(doc.scrollWidth-doc.clientWidth))
      if(shown.scrollWidth>shown.clientWidth+2)over.push('content '+(shown.scrollWidth-shown.clientWidth))
      for(const node of shown.querySelectorAll('button')){
        const box=node.getBoundingClientRect()
        if(!box.width||!box.height||node.closest('.fcg-tbl-hand'))continue
        if(node.scrollWidth>node.clientWidth+3||node.scrollHeight>node.clientHeight+3)over.push([node.dataset.action||node.className,node.textContent.slice(0,30)])
      }
      return {over,text:shown.innerText}
    })
    if(language==='en'&&text.match(/\p{Script=Han}/u))issues.push([scene,'Han',text.match(/[\p{Script=Han}]+/gu).slice(0,6)])
    if(over.length)issues.push([scene,language,width,over.slice(0,5)])
    if(shots&&shot)await page.screenshot({path:path.join(shots,'cards-'+scene+'-'+language+'-'+width+'.png')})
  }
  async function reset(lang){
    await page.context().addCookies([{name:'buffalo.skin',value:'universal',url:base},{name:'buffalo.lang',value:lang,url:base}])
    const started=Date.now()
    const active=new Set()
    const added=r=>active.add(r)
    const done=r=>active.delete(r)
    page.on('request',added)
    page.on('requestfinished',done)
    page.on('requestfailed',done)
    try{
      await page.goto('/fcg.php')
      await $('#fcg-app').waitFor()
      log('fcg load',lang,Date.now()-started,await page.evaluate(()=>{
        const n=performance.getEntriesByType('navigation')[0]
        const files=performance.getEntriesByType('resource')
        return {response:Math.round(n.responseStart),interactive:Math.round(n.domContentLoadedEventEnd),
          load:Math.round(n.loadEventEnd),files:files.length,images:files.filter(x=>x.initiatorType==='img').length,
          bytes:files.reduce((sum,x)=>sum+x.transferSize,n.transferSize),largest:files.sort((a,b)=>b.duration-a.duration).slice(0,3)
            .map(x=>[new URL(x.name).pathname.slice(0,76),Math.round(x.duration)])}
      }))
      return current()
    }catch(error){
      log('fcg load failed',lang,Date.now()-started,active.size,[...active].slice(0,4).map(r=>new URL(r.url()).pathname))
      throw error
    }finally{
      page.off('request',added)
      page.off('requestfinished',done)
      page.off('requestfailed',done)
    }
  }
  try{
    assert.equal((await page.request.post('/login.php',{form:{username,password},headers:{Origin:base}})).status(),200)
    let baseAmbush
    for(const [lang,word] of [['zh-Hans','伏击'],['zh-Hant','伏擊'],['en','aMbUsH']]){
      const {state,cards,opponents}=await reset(lang)
      roster=opponents.map(o=>new URL(o.portrait,base+'/').pathname)
      assert.equal(new Set(roster).size,34)
      assert.equal(cards.length,470)
      assert.equal(state.deck.length,30)
      assert.equal(state.deck_slots,1)
      assert.equal(state.credits,10000)
      assert.ok(!state.in_room)
      const ambush=cards.filter(c=>c.ambush).map(c=>c.id)
      assert.ok(ambush.length)
      if(!baseAmbush)baseAmbush=ambush
      else assert.deepEqual(ambush,baseAmbush)
      if(!await dialog.isVisible())await click('tutorial')
      for(const width of [1440,393,320])await layout('intro',lang,width,lang==='en')
      if(!state.tutorial)assert.equal(loadedFoes().length,0,'The covered lobby must not request portraits')
      await click('keyword-reference')
      await $('#fcg-keyword-search').fill(word)
      const rows=$('.fcg-keyword-table tbody tr')
      assert.ok(await rows.count())
      assert.ok(((await rows.allInnerTexts()).join(' ')).toLowerCase().includes(word.toLowerCase()))
      await layout('reference',lang,393,lang==='en')
      await click('lesson-resume')
      if(lang!=='en'){log(lang,ambush.length,'ambush');continue}
      for(let i=0;i<4;i++)await click('lesson-next')
      const thinker=await send('set_options',()=>$('[data-action=set-turn-mode][data-classroom=true][data-mode=think]').click())
      assert.equal(thinker.turn_mode,'think')
      await click('quiz-intro')
      await click('quiz-start')
      await layout('quiz',lang,393,true)
      for(let i=0;i<4;i++)await click('quiz-answer')
      const quiz=await send('quiz','quiz-answer')
      assert.ok(quiz.quiz_result&&quiz.quiz_result!=='ORIG')
      const starter=await send('starter_claim','starter-claim')
      assert.ok(starter.starter_claimed)
      assert.equal(starter.credits,10000)
      assert.equal(starter.deck.length,30)
      log(lang,ambush.length,'ambush, quiz, starter pick',quiz.quiz_result)
    }
    await dialog.waitFor({state:'hidden'})
    for(const width of [1440,393,320])await layout('lobby','en',width,true)
    const portraits=$('.fcg-opponents .fcg-opponent img')
    assert.equal(await portraits.count(),34)
    const ready=async image=>{
      await image.scrollIntoViewIfNeeded()
      await page.waitForFunction(img=>img.complete&&img.naturalWidth>0,await image.elementHandle())
    }
    await ready(portraits.first())
    log('visible opponents',loadedFoes().length)
    assert.ok(images.has(roster[0]))
    assert.ok(!images.has(roster.at(-1)))
    await ready(portraits.last())
    log('after scrolling',loadedFoes().length)
    assert.ok(images.has(roster.at(-1)))
    await page.evaluate(()=>window.scrollTo(0,0))
    await tab('deck')
    for(const width of [1440,840,393,320])await layout('deck','en',width,true)
    const {cards,state}=await reset('en')
    assert.ok(state.tutorial&&state.starter_claimed)
    await tab('deck')
    await $('#fcg-keyword').selectOption({label:'Ambush'})
    const count=async()=>Number((await $('#fcg-filter-count').textContent()).match(/\d+/)?.[0])
    assert.equal(await count(),baseAmbush.length)
    await click('reset-filters')
    await $('#fcg-search').fill('aMbUsH')
    assert.ok(await count()>=baseAmbush.length)
    await click('reset-filters')
    assert.equal(await count(),470)
    await page.setViewportSize({width:1440,height:935})
    const slots=await send('buy',()=>$('.fcg-deck-slots [data-action=buy]').click())
    assert.equal(slots.deck_slots,2)
    assert.equal(slots.credits,9500)
    await click('new-deck-slot')
    await $('#fcg-slot-name').fill('Fire & Snow')
    const named=await send('deck_slot','rename-slot')
    assert.equal(named.decks[1].name,'Fire & Snow')
    await click('clear-deck')
    assert.ok(await $('[data-action=sample-hand]').isDisabled())
    // Use real inventory. Fill exactly three slots, then draw from the unsaved build.
    const add=id=>$('#fcg-deck-grid [data-action=add][data-card="'+id+'"]')
    const pool=Object.entries(named.available).map(([id,n])=>[+id,Math.min(Number(n),cards[id].unlimited?100:7)]).sort((a,b)=>b[1]-a[1])
    const wanted=[]
    for(const [id,n] of pool){
      await $('#fcg-search').fill(cards[id].name)
      for(let i=0;i<n&&wanted.length<3;i++){await add(id).click();wanted.push(id)}
      if(wanted.length===3)break
    }
    await click('sample-hand')
    const sample=await $('.fcg-sample-hand [data-action=detail]').evaluateAll(nodes=>[...new Set(nodes.map(n=>+n.dataset.card))])
    assert.deepEqual(sample.sort(),[...new Set(wanted)].sort())
    await close()
    const [id,n]=pool.find(([id,n])=>!cards[id].unlimited&&n>=1)
    await click('clear-deck')
    await $('#fcg-search').fill(cards[id].name)
    for(let i=0;i<n;i++)await add(id).click()
    assert.ok(await add(id).isDisabled())
    await $('[data-action=edit-slot][data-slot="0"]').click()
    assert.equal(await $('[data-action=edit-slot][data-slot="1"]').getAttribute('aria-pressed'),'true')
    await click('restore-deck')
    assert.deepEqual(named.decks[1].cards,[])
    const counts=new Map()
    for(const id of named.decks[0].cards)counts.set(id,(counts.get(id)||0)+1)
    for(const [id,count] of counts){
      await $('#fcg-search').fill(cards[id].name)
      for(let i=0;i<count;i++)await add(id).click()
    }
    const saved=await send('deck','save-deck')
    assert.equal(saved.active_deck,1)
    assert.deepEqual([...saved.deck].sort(),[...named.decks[0].cards].sort())
    log('Deck slot, sample and inventory limit',id,n)
    await tab('shop')
    for(const width of [1440,393,320])await layout('shop','en',width,true)
    await click('pool')
    await layout('pool','en',393,true)
    await close()
    const made=await page.request.post('/index.php',{form:{roomact:'create_ruleset',ruleset:'FCG'},headers:{Origin:base}})
    assert.equal(made.status(),200)
    const room=await reset('en')
    assert.ok(room.state.in_room)
    assert.equal(room.state.active_deck,1)
    assert.equal(room.state.decks[1].name,'Fire & Snow')
    const live=await send('start')
    assert.ok(live.match.id)
    assert.equal(live.match.sides[1].deck,undefined)
    for(const width of [1440,393,320])await layout('duel','en',width,true)
    const used=await send('discard')
    assert.equal(used.match.sides[0].hand.length,live.match.sides[0].hand.length-1)
    const next=await send('end_turn')
    assert.ok(next.match.turn>live.match.turn||next.match.my_turn_done)
    await click('surrender')
    const done=await send('surrender','surrender-confirm')
    assert.ok(done.match.result)
    log('Practice completed',live.match.turn,next.match.turn)
    await reset('en')
    await tab('draft')
    const draft=await send('draft_enter','draft-enter')
    assert.equal(room.draft_tiers.entry,250)
    assert.equal(draft.run.entry_cost,250)
    assert.equal(draft.credits,9250)
    assert.equal(draft.run.stage,'draft')
    await layout('expedition','en',393,true)
    let updated=draft
    for(let i=1;i<=24;i++){
      updated=await send('draft_pick','draft-pick')
      assert.equal((updated.run.picks??[]).length,i)
    }
    assert.equal(updated.run.deck.length,32)
    assert.equal(updated.run.stage,'battle')
    const lastDuel=await send('draft_battle','draft-battle')
    await click('surrender')
    await send('surrender','surrender-confirm')
    await reset('en')
    const settled=await current()
    assert.equal(settled.state.credits,9250)
    assert.equal(settled.state.run.stage,'over')
    const claimed=await send('draft_reward',()=>dialog.locator('[data-action=draft-reward]').click())
    assert.equal(claimed.credits,9250)
    assert.equal(claimed.last_reward.total_cost,250)
    assert.ok(!claimed.run)
    assert.deepEqual(settled.state.decks,saved.decks)
    log('Draft completed',updated.run.deck.length,settled.state.credits)
    const films=(await (await page.request.get('/v1/replays')).json()).list
    assert.equal(films.length,2)
    assert.ok(films.every(f=>f.complete&&f.mode==='FCG'))
    const savedBoard=await (await page.request.get('/v1/replays/'+films[0].id)).json()
    assert.equal(savedBoard.frames[0].board.kind,'draft')
    assert.deepEqual(savedBoard.frames[0].board.hand.map(v=>v.id),lastDuel.match.sides[0].hand)
    const raw=JSON.stringify(savedBoard)
    assert.doesNotMatch(raw,/["](?:invite|online|collection|csrf|decks|temp_cards|credits|last_reward|purchases)["]\s*:/)
    assert.ok(!raw.includes(lastDuel.match.id))
    for(const lang of ['zh-Hans','zh-Hant','en']){
      await page.context().addCookies([{name:'buffalo.lang',value:lang,url:base}])
      await page.goto('/record.php')
      await $('.hand img').first().waitFor()
      assert.equal(await $('.seat').count(),2)
      assert.equal(await $('.pip').count(),10)
      const loaded=await $('.hand img').evaluateAll(async images=>{
        await Promise.all(images.map(i=>i.decode()))
        return images.map(img=>Number(img.src.match(/(\d{3})\.png$/)[1]))
      })
      assert.deepEqual(loaded,lastDuel.match.sides[0].hand)
      await inspectPlayer(page,shots,lang,'card-film',log)
      await $('.scene-top').click()
      await page.keyboard.press('End')
      await $('.duel-summary .loss').waitFor()
      await $('.take').last().click()
      await $('.duel-summary .loss').waitFor({state:'detached'})
      await $('.hand img').first().waitFor()
      assert.equal(await $('.hand img').count(),live.match.sides[0].hand.length)
    }
    assert.match(await $('.take').first().innerText(),/Expedition/)
    assert.match(await $('.take').last().innerText(),/Practice/)
    await $('.scene-top').click()
    await page.keyboard.press('End')
    await $('.duel-summary .loss').waitFor()
    let notice=''
    page.once('dialog',d=>{notice=d.message();return d.accept()})
    await $('.studio footer button').filter({hasText:'Publish'}).click()
    await $('.frame-link').waitFor()
    assert.match(notice,/your hand/i)
    await $('.frame-link').click()
    const direct=new URL(await $('.frame-address input').inputValue())
    assert.equal(direct.origin,base)
    assert.equal(direct.searchParams.get('r'),films[1].id)
    assert.equal(Number(direct.searchParams.get('frame')),films[1].frames)
    const visitor=await browser.newContext({locale:'en-US',viewport:{width:320,height:833}})
    try{
      const guest=await visitor.newPage()
      await guest.route('**/*',r=>r.request().url().startsWith(base+'/')?r.continue():r.abort())
      await guest.goto(direct.href)
      await guest.locator('.duel-summary .loss').waitFor()
      assert.equal(await guest.locator('.switch,.danger').count(),0)
      assert.equal(Number(await guest.locator('.playback input[type=range]').inputValue()),films[1].frames-1)
      await $('.studio footer button').filter({hasText:/Withdraw|Unpublish|Make private|Stop sharing/i}).click()
      await $('.frame-address').waitFor({state:'detached'})
      await guest.reload()
      await guest.locator('.error').waitFor()
      assert.equal(await guest.locator('.table-view').count(),0)
    }finally{await visitor.close()}
    log('Frame link verified',films[1].frames)
    const load=film=>$('.file input').setInputFiles({name:'table.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify(film))})
    await load(savedBoard)
    await $('.studio footer small').waitFor()
    savedBoard.frames[0].board.hand[0].id='https://invalid.example'
    await load(savedBoard)
    await $('.error').waitFor()
    log('Issues',JSON.stringify(issues.slice(0,15)))
    assert.equal(issues.length,0)
  }catch(e){
    log('Visible',((await dialog.isVisible()?await dialog.innerText():await $('body').innerText()).slice(0,570)))
    log('Issues',JSON.stringify(issues.slice(0,10)))
    if(shots)await page.screenshot({path:path.join(shots,'cards-failure.png')})
    throw e
  }finally{await browser.close()}
}
