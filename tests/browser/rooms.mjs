// Isolate each ruleset in a new room. No third-party requests from tests.
import assert from 'node:assert/strict'
import {chromium} from '@playwright/test'
import path from 'node:path'

export async function inspectRoom({base,executablePath,password,username,shots,saveText,log=()=>{},mode,strict=true,exercise}){
  assert.equal(new URL(base).hostname,'127.0.0.1')
  const browser=await chromium.launch({executablePath,headless:true,args:['--disable-background-networking','--disable-sync','--no-default-browser-check']})
  const page=await browser.newPage({baseURL:base,locale:'en-US',viewport:{width:1440,height:940}})
  page.setDefaultTimeout(7500)
  const issues=[]
  page.on('pageerror',e=>issues.push(e.message.slice(0,200)))
  page.on('response',r=>{if(r.status()>=400)issues.push(r.status()+' '+r.url().slice(0,98))})
  await page.route('**/*',route=>{
    const url=route.request().url()
    if(url.startsWith(base+'/')||/^(?:data|blob):/.test(url))return route.continue()
    issues.push('offsite '+new URL(url).hostname)
    return route.abort()
  })
  const $=sel=>page.locator(sel)
  const languages=['en','zh-Hans','zh-Hant']
  const skins=['universal','classic','mobile','nouveau']
  let lang,skin,layouts=0
  async function visit(name,language='en',theme='universal'){
    lang=language
    skin=theme
    await page.context().addCookies([{name:'buffalo.skin',value:skin,url:base},{name:'buffalo.lang',value:lang,url:base}])
    const response=await page.goto('/'+name+'.php')
    assert.ok(response?.ok(),mode+' '+name+' '+response?.status())
  }
  async function inspect(scene,width,capture=false,expected=''){
    layouts++
    const label=[mode,lang,skin,scene,width].join('-')
    await page.setViewportSize({width,height:width>=980?935:820})
    await page.evaluate(()=>document.fonts.ready)
    const data=await page.evaluate(()=>{
      const body=document.body,doc=document.documentElement
      const problems=[]
      if(doc.scrollWidth>doc.clientWidth+1)problems.push('overflow '+(doc.scrollWidth-doc.clientWidth))
      const terms=[]
      for(const el of body.querySelectorAll('input,button,select,textarea,[alt],[title],[aria-label],[placeholder]')){
        if(el.getBoundingClientRect().width<1)continue
        for(const a of ['alt','title','aria-label','placeholder'])if(el.getAttribute(a))terms.push(el.getAttribute(a))
        if(el.matches('input[type=button],input[type=submit]'))terms.push(el.value)
        if(el.matches('button')&&(el.scrollWidth>el.clientWidth+2||el.scrollHeight>el.clientHeight+3))problems.push('clipped '+el.innerText.slice(0,30))
      }
      return {text:body.innerText+'\n'+terms.join('\n'),problems}
    })
    if(/⟪|⟫|⟦|⟧/.test(data.text))issues.push(label+' untranslated key')
    if(lang==='en'){
      const chinese=[...new Set(data.text.split('\n').filter(t=>!['简体中文','繁體中文'].includes(t.trim())).join('\n').match(/[\p{Script=Han}]+/gu)??[])].slice(0,9)
      if(chinese.length)issues.push(label+' '+chinese.join(' '))
    }
    if(expected&&!data.text.includes(expected))issues.push(label+' missing '+expected)
    if(data.problems.length)issues.push(label+' '+data.problems.slice(0,5).join(', '))
    if(capture&&saveText)saveText(label,data.text)
    if(capture&&shots)await page.screenshot({path:path.join(shots,label+'.png')})
    return data.text
  }
  try{
    assert.equal((await page.request.post('/login.php',{form:{username,password},headers:{Origin:base}})).status(),200)
    const made=await page.request.post('/index.php',{form:{roomact:'create_ruleset',ruleset:mode},headers:{Origin:base}})
    assert.equal(made.status(),200)
    assert.ok((await made.json()).url)
    // The lobby announces the next match before it actually opens. Exercise
    // this same public route instead of modifying the host or server clock.
    const deadline=Date.now()+71000
    while(Date.now()<deadline){
      const res=await page.request.get('/valid.php')
      const html=await res.text()
      if(mode==='ANOTHER'?html.includes('id="an-join"'):/name="(?:flash_csrf|el_join_token|valid)"/.test(html))break
      await page.waitForTimeout(1200)
    }
    const result=await exercise({page,$,visit,inspect,log,languages,skins,base,issues,mode})
    log({mode,layouts,issues:issues.slice(0,15),result})
    if(strict)assert.deepEqual(issues,[])
    return {layouts,issues,result}
  }catch(error){
    if(shots)await page.screenshot({path:path.join(shots,[mode,lang,skin,'error'].join('-')+'.png')}).catch(()=>{})
    log('page '+page.url().slice(0,90)+' '+(await $('body').innerText()).slice(0,510))
    log(issues.slice(0,12))
    throw error
  }finally{await browser.close()}
}

export async function anotherUI({page,$,visit,inspect,log,languages,skins,base}){
  const checkButton=$('#an-join [type="submit"]')
  const preset=(name,target=1)=>$('[data-build="'+target+'"] [data-preset="'+name+'"]').click()
  const check=$('[data-build="1"] [data-build-error]')
  const current=$('.an-character.current strong').first()
  for(const lang of languages){
    await visit('valid',lang)
    assert.equal(await $('#an-join [data-talent]').count(),82)
    for(const width of [1440,840,393,320])await inspect('join',width,[1440,393].includes(width))
    await preset('clear')
    await $('[data-build="1"] [data-talent="SU"]').selectOption('1')
    assert.equal(await checkButton.isDisabled(),true)
    const text=await check.innerText()
    assert.ok(text.includes('9')&&(lang!=='en'||!/\p{Script=Han}/u.test(text)),text)
    await preset('melee')
    await $('[data-build="1"] [data-talent="I1"]').selectOption('1')
    assert.equal(await checkButton.isDisabled(),true)
    const extra=await check.innerText()
    assert.ok(extra.includes('35')&&(lang!=='en'||!/\p{Script=Han}/u.test(extra)),extra)
  }
  await visit('valid')
  await $('[name="controls"][value="2"]').check()
  await preset('escape',1)
  await preset('support',2)
  for(const row of await $('[data-budget]').allInnerTexts())assert.equal(row.trim(),'35 / 35')
  assert.equal(await checkButton.isEnabled(),true)
  await checkButton.click()
  await current.waitFor()
  assert.equal(await $('.an-character').count(),2)
  const use=async(name)=>{
    const old=await $('#another-app').getAttribute('data-seq')
    const waiting=page.waitForResponse(r=>r.url()===base+'/command.php'&&r.request().method()==='POST')
    const [reply]=await Promise.all([waiting,$('form:has(input[name="action"][value="'+name+'"]) button:enabled').first().click()])
    assert.equal(reply.status(),200)
    const response=await reply.json()
    assert.ok(response.html,response.error)
    await page.waitForFunction(seq=>document.querySelector('#another-app').dataset.seq!==seq,old,{timeout:3500})
    return current.innerText()
  }
  const first=await current.innerText()
  const second=await use('switch')
  assert.notEqual(first,second)
  assert.equal(await use('switch'),first)
  await use('search')
  for(const lang of languages)for(const skin of skins){
    await visit('game',lang,skin)
    await current.waitFor()
    assert.equal(await current.innerText(),first)
    const primary=skin==='universal'
    if(primary){
      await page.setViewportSize({width:1440,height:940})
      const panel=$('#an-full-map')
      if(!await panel.evaluate(e=>e.open))await panel.locator('summary').click()
      await panel.locator('svg[data-positioned]').waitFor()
      const trouble=await panel.evaluate(root=>{
        const labels=Array.from(root.querySelectorAll('.an-map-node text:not(.an-node-id)'))
        const boxes=Array.from(root.querySelectorAll('circle')).map(n=>n.getBBox())
        const bad=[]
        for(const label of labels){
          const q=label.getBBox()
          if(q.x< -48||q.x+q.width>1292||q.y<0||q.y+q.height>650)bad.push(label.textContent+' outside')
          for(const b of boxes){
            if(q.x<b.x+b.width&&b.x<q.x+q.width&&q.y<b.y+b.height&&b.y<q.y+q.height)bad.push(label.textContent+' overlap')
          }
          boxes.push(q)
        }
        if(labels.length!==18)bad.push('map count '+labels.length)
        return bad
      })
      assert.deepEqual(trouble,[])
      await panel.scrollIntoViewIfNeeded()
      await inspect('map',1440,true)
      await page.evaluate(()=>window.scrollTo(0,0))
    }
    for(const width of primary?[1440,840,393,320]:[1440,393])
      await inspect('match',width,primary&&[1440,393].includes(width))
  }
  return {first,second}
}

export async function liftUI({page,$,visit,inspect,log,languages,skins,base,issues}){
  const panel=$('#elevator-panel .el-panel')
  const button=(name,attr='command')=>$('[data-el-'+attr+'="'+(attr==='command'?'elevator_':'')+name+'"]:visible')
  const sideQuest=$('#quest-list .el-quest-board')
  const layouts=async(scene,skin,capture=false)=>{
    for(const width of (skin==='universal'||skin==='mobile'?[1440,840,393,320]:skin==='classic'?[1440,1280]:[1440,393]))await inspect(scene,width,capture&&[1440,393].includes(width))
    await page.setViewportSize({width:1440,height:940})
  }
  for(const lang of languages){
    await visit('valid',lang)
    assert.equal(await $('button[name=el_club]').count(),6)
    await layouts('join','universal',true)
  }
  await visit('valid')
  await $('button[name=el_club][value="4"]').click()
  await panel.waitFor()
  for(const language of languages)for(const skin of skins){
    await visit('game',language,skin)
    await panel.waitFor()
    await layouts('lobby',skin,true)
    assert.ok(await sideQuest.count(),language+' '+skin+' quest missing')
    await button('call').first().click({trial:true})
    if(skin==='nouveau'){
      const covered=await page.evaluate(()=>{
        const chat=document.querySelector('#nv-chat-window').getBoundingClientRect()
        const action=document.querySelector('#nv-action').getBoundingClientRect()
        return chat.top<action.bottom&&chat.bottom>action.top
      })
      assert.ok(!covered,'Chat overlaps commands')
    }
    await $('[data-el-quest-open]').click()
    await $('#sliding-panel.open #quest-list .el-quest-board').waitFor()
    await $('#sliding-panel .close-button').click()
    await $('#sliding-panel.open').waitFor({state:'detached'})
  }
  await visit('game')
  await panel.waitFor()
  const send=async(name,node=button(name).first())=>{
    const seq=await panel.getAttribute('data-el-seq')
    await node.waitFor()
    const reply=page.waitForResponse(r=>r.request().method()==='POST'&&r.url().includes('command.php')&&
      (r.request().postData()??'').includes(name))
    const [res]=await Promise.all([reply,node.click()])
    assert.equal(res.status(),200)
    const result=await res.json()
    log({action:name,url:result.url,log:result.innerHTML?.log?.replace(/<[^<>]+>/g,' ').slice(-118)})
    await page.waitForFunction(old=>{
      const current=document.querySelector('#elevator-panel .el-panel')
      return current&&current.dataset.elSeq!==old
    },seq,{timeout:8500})
  }
  await send('call')
  await button('target').first().waitFor({timeout:13500})
  const destination=button('target').filter({hasText:/^\+2$/})
  const shop=$('#el-shop')
  if(!await shop.evaluate(e=>e.open))await shop.locator(':scope > summary').click()
  await shop.scrollIntoViewIfNeeded()
  await inspect('shop',1440,true)
  await send('shop',button('shop').filter({hasText:/Tip/}))
  await button('buy').first().waitFor()
  const offers=await shop.innerText()
  assert.match(offers,/144/)
  const buy=shop.locator('.el-goods>div').filter({hasText:/Old Crowbar.*\[\+5\]/}).locator('[data-el-command="elevator_buy"]').first()
  await send('buy',buy)
  assert.ok((await panel.locator('.el-stats').innerText()).includes('146'))
  await send('target',destination)
  const floor=button('move','native').first()
  // The destination may be an anomaly stop. The door locks during a 20 s
  // announcement and up to 60 s of resolution. Never bypass it in the server.
  await page.waitForFunction(()=>{
    const heading=document.querySelector('.el-heading h2')
    return heading?.textContent?.includes('+2')&&document.querySelector('.el-event,[data-el-command="elevator_leave"]')
  },null,{timeout:37000})
  let choiceMade
  const anomaly=panel.locator('.el-event')
  if(await anomaly.count()){
    log({anomaly:await anomaly.locator('h3').innerText()})
    await inspect('anomaly',1440,true)
    // Volunteering satisfies the rule and places us in this floor's lobby.
    // Wait out echoes and the other timed events, which may damage the player.
    const options=await button('event').evaluateAll(nodes=>nodes.map(el=>JSON.parse(el.dataset.elArgs).value))
    const choice=['volunteer','away','pose','expel','listen'].find(x=>options.includes(x))
    if(choice){
      await send('event',button('event').nth(options.indexOf(choice)))
      choiceMade=choice
    }
    await anomaly.waitFor({state:'detached',timeout:95500})
    await page.waitForFunction(()=>document.querySelector('[data-el-command="elevator_leave"],[data-el-native="move"]'),null,{timeout:15000})
  }
  if(await button('leave').count())await send('leave')
  await floor.waitFor()
  await send('move',floor)
  const back=button('move','native').filter({hasText:/Return to elevator lobby/})
  await back.waitFor()
  await inspect('floor',393,true)
  // Exploring a room can put an item in the player's hands. The regular
  // command handler blocks movement until we finish the pickup prompt.
  const drop=$('#gamecmd [name=dropitm0]:visible')
  const dropped=!!await drop.count()
  if(dropped){
    await send('dropitm0',drop.first())
    await drop.waitFor({state:'detached'})
  }
  await send('move',back)
  await button('call').first().waitFor()
  // Don't rely on the next four-second background poll. The status panel
  // itself should offer a usable exit in the command response.
  const help=$('#el-help')
  if(!await help.evaluate(node=>node.open))await help.locator(':scope > summary').click()
  const finish=button('quit').first()
  await finish.waitFor()
  const quit=page.waitForResponse(r=>r.request().method()==='POST'&&r.url()===base+'/command.php'&&
    (r.request().postData()??'').includes('elevator_quit'))
  const [leaving]=await Promise.all([quit,finish.click()])
  const change=await leaving.json()
  assert.match(change.innerHTML?.cmd??'',/class="bf-lift-journal"/)
  const link=$('#gamecmd a.bf-lift-journal:visible').first()
  await link.waitFor()
  assert.equal(await link.getAttribute('href'),'end.php')
  assert.equal((await link.innerText()).trim(),'View ride results')
  assert.ok((await link.boundingBox()).height>=44)
  await Promise.all([page.waitForURL('**/end.php'),link.click()])
  await inspect('journal',320,true,'Here ends this journey')
  assert.match(await $('body').innerText(),/2 Qiegao \(credited\)/)
  for(const language of languages){
    await visit('end',language,'classic')
    for(const w of [1440,393])await inspect('journal',w,true)
  }
  return {floor:2,paid:144,cash:146,choiceMade,dropped,journal:true}
}

export async function join({page,base},button){
  const [submitted]=await Promise.all([
    page.waitForResponse(r=>r.request().method()==='POST'&&r.url()===base+'/valid.php'),
    button.click()
  ])
  assert.ok(submitted.status()<400,'Entry failed')
  await page.goto('/game.php',{waitUntil:'load'})
  assert.ok(page.url().endsWith('/game.php'))
}
export async function runButton({page,base,log},node,command){
  const started=Date.now()
  const posted=r=>r.method()==='POST'&&r.url()===base+'/command.php'
  const [reply,request]=await Promise.all([
    page.waitForResponse(r=>posted(r.request()),{timeout:32000}),
    page.waitForRequest(posted,{timeout:10000}),
    typeof node==='function'?node():node.click()
  ])
  log('command',command,reply.status(),Date.now()-started,request.failure()?.errorText)
  assert.equal(reply.status(),200)
  const data=await reply.request().postData()
  if(command)assert.ok(data.includes(command),'Unexpected command instead of '+command)
  await reply.finished()
  await page.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(()=>r()))))
  return reply
}
const roomWidths=skin=>skin==='mobile'?[393,320]:skin==='universal'?[1440,840,393,320]:[1440,393]
export async function flashUI(ctx){
  const {page,$,visit,inspect,skins,languages,log}=ctx
  const form=$('form:has([name=flash_csrf])')
  let classes
  for(const lang of languages)for(const skin of skins){
    await visit('valid',lang,skin)
    await form.waitFor()
    const weapons=await form.locator('[name=weapon] option').evaluateAll(nodes=>nodes.map(el=>el.value))
    assert.deepEqual(weapons,['WK','WP','WG','WC','WD','WF'])
    const values=await form.locator('[name=club] option').evaluateAll(nodes=>nodes.map(el=>el.value))
    classes??=values
    assert.deepEqual(values,classes)
    for(const width of roomWidths(skin)){
      await inspect('join',width,[1440,393].includes(width)&&lang==='en')
      const outside=await form.locator('select,[type=submit]').evaluateAll(nodes=>nodes.filter(el=>{
        const {x,right,width}=el.getBoundingClientRect()
        return x<0||right>document.documentElement.clientWidth+1||width<44||
            (el.type==='submit'&&el.scrollWidth>el.clientWidth+2)
      }).map(el=>el.name||el.type))
      assert.deepEqual(outside,[],[lang,skin,width].join('/'))
    }
  }
  await visit('valid','en','universal')
  await form.locator('[name=weapon]').selectOption('WG')
  const chosen=await form.locator('[name=club] option').filter({hasText:'Eagle Eye'}).getAttribute('value')
  await form.locator('[name=club]').selectOption(chosen)
  await join(ctx,form.locator('[type=submit]'))
  await $('#flash-clock').waitFor()
  const atStart=await inspect('joined',393,true)
  assert.ok(atStart.includes('Pistol You Woke Up Holding')&&atStart.includes('Eagle Eye'))
  assert.ok(atStart.includes('30 SP each'))
  const talk=$('button[data-action=talk]')
  assert.deepEqual(await talk.allTextContents(),['Talk to Porter','Talk to Nursemaid','Talk to Kitchen Maid'])
  for(const lang of languages)for(const skin of skins){
    await visit('game',lang,skin)
    await $('#flash-clock').waitFor()
    for(const width of roomWidths(skin))await inspect('field',width,width===393&&lang==='en')
    const avatar=$('#flash-jojo-toggle')
    await avatar.click()
    await $('#flash-jojo-bubble').waitFor()
    assert.equal(await avatar.getAttribute('aria-expanded'),'true')
    await $('#flash-jojo-bubble .flash-jojo__close').click()
    await $('[data-flash-quest-open]').click()
    const panel=$('#sliding-panel.open')
    await panel.waitFor()
    assert.ok((await panel.locator('#quest-list').innerText()).trim().length>20)
    assert.equal(await avatar.isVisible(),false,'Jojo obscures '+skin+' quest list')
    await inspect('tasks',393,lang==='en')
    await panel.locator('.close-button').click()
    await panel.waitFor({state:'hidden'})
    assert.equal(await avatar.isVisible(),true,'Jojo missing after closing '+skin+' quest list')
  }
  await visit('game')
  const reply=await runButton(ctx,talk.first(),'flash_talk')
  const result=await reply.json()
  assert.ok(result)
  const answer=await inspect('talk',393,true)
  assert.ok(answer.includes('Porter'))
  // At the death prompt, the player should be able to change both the
  // language and the layout without consuming a revival or losing the offer.
  const button=(name,arg)=>$('#cmd [data-action="'+name+'"]'+(arg===undefined?'':'[data-arg="'+arg+'"]'))
  await $('#flash-rewind > summary').click()
  await runButton(ctx,button('rewind'),'flash_rewind')
  await button('revive').waitFor()
  const death=await inspect('rewind',393,true)
  assert.ok(death.includes('Continue to Revive'))
  const revision=()=>$('#flash-state').getAttribute('data-revision')
  const dead=await revision()
  await visit('game','zh-Hant','mobile')
  await button('revive').waitFor()
  assert.equal(await revision(),dead)
  await inspect('rewind',320,true)
  await runButton(ctx,button('revive'),'flash_revive')
  await button('keep','stats').waitFor()
  const awakened=await revision()
  assert.equal(+awakened,+dead+1)
  for(const [lang,skin,width] of [['zh-Hans','nouveau',393],['en','classic',768],['en','universal',320]]){
    await visit('game',lang,skin)
    await button('keep','weapon').waitFor()
    assert.equal(await revision(),awakened)
    assert.equal(await button('keep').count(),3)
    await inspect('keep',width,true)
  }
  await runButton(ctx,button('keep','stats'),'flash_keep')
  await $('[data-flash-quest-open]').waitFor()
  await $('[data-flash-quest-open]').click()
  const recovery=$('#sliding-panel.open #quest-list')
  await recovery.waitFor()
  assert.match(await recovery.innerText(),/Recover the package lost on death 1/)
  assert.match(await recovery.innerText(),/Searches or kills: 0 \/ 2\./)
  assert.equal(await recovery.locator('[data-action="claim"]').isDisabled(),true)
  await inspect('loss',320,true)
  log('flash join',classes.length,chosen)
  return {weapon:'WG',club:chosen,rewinds:1}
}

// The regular entry form leads to different story UIs. Read every page
// through the displayed controls, including going back to the first panel.
export async function storyUI(ctx){
  const {page,$,visit,inspect,skins,languages,log,mode}=ctx
  const laika=mode==='LAIKAADVENT'
  const historical=!laika&&mode!=='RAIDCAGEDBIRD'
  const form=$('form[name=valid]')
  for(const lang of languages){
    await visit('valid',lang)
    for(const width of [1440,320])await inspect('join',width,lang==='en')
    assert.ok(await form.locator('select[name=icon] option').count()>1)
  }
  await visit('valid')
  const special=historical&&mode!=='YELLOWKNIFE'
  if(special){
    const limit=mode==='ACBRA_2009'?43:mode==='ACDTS_2011'?21:22
    const male=form.locator('#icon option:not([disabled])')
    await form.locator('#male').check()
    assert.equal(await male.count(),limit)
    await form.locator('#icon').selectOption(String(limit-1))
    assert.ok((await form.locator('#userIconImg img').getAttribute('src')).endsWith('/'+mode+'/img/m_'+(limit-1)+'.gif'))
  }
  await form.locator('#female').check()
  if(special)assert.equal(await form.locator('#icon option:not([disabled])').count(),mode==='ACBRA_2009'?43:21)
  await form.locator('#icon').selectOption('1')
  await join(ctx,form.locator('[type=submit]'))
  const story=$(laika?'#dialogue':'#opening')
  if(special){
    const avatar=page.locator('img[src*="/'+mode+'/img/f_1.gif"]').first()
    await avatar.evaluate(el=>el.decode())
    assert.ok(await avatar.evaluate(el=>el.naturalWidth>0))
  }
  await story.waitFor()
  await page.keyboard.press('Escape')
  assert.ok(await story.isVisible())
  const n=Number(await $(laika?'#dendpage':'#op_sht_endpage').textContent())
  assert.ok(Number.isInteger(n)&&n>=(historical?0:1)&&n<=64)
  if(laika)assert.equal(n,4)
  const next=story.locator(laika?'#p:visible':'#shooting_next')
  const back=story.locator(laika?'#i:visible':'#shooting_previous')
  const sheet=i=>story.locator((laika?'#d':'#op_sht_')+i)
  const seen=[]
  for(let i=0;i<=n;i++){
    await sheet(i).waitFor()
    const content=await sheet(i).innerText()
    assert.ok(content.trim().length>0)
    assert.doesNotMatch(content,/[\p{Script=Han}⟪⟦]/u)
    seen.push(content)
    await inspect('story-'+i,i%2?393:320,i===0||i===n)
    const dimensions=await story.evaluate(el=>[el.clientWidth,el.scrollWidth])
    if(dimensions[1]>dimensions[0]+3)ctx.issues.push('story '+i+' '+dimensions.join('/'))
    if(i===1){
      await back.click()
      await sheet(0).waitFor()
      await next.click()
      await sheet(1).waitFor()
    }
    if(i!==n)await next.click()
  }
  if(laika)assert.ok(seen.some(row=>row.includes('Price of the Stars')))
  else if(!historical)assert.ok(seen.some(row=>row.includes('Caged Bird')))
  const finish=laika?sheet(n).locator('[data-finish-opening]'):$('#shooting_ending')
  log('story',mode,n+1,(await sheet(n).innerText()).slice(-130),await finish.count())
  await runButton(ctx,finish,'end_dialogue')
  await story.waitFor({state:'hidden'})
  for(const lang of languages)for(const skin of skins){
    await visit('game',lang,skin)
    if(laika){
      const ledger=await $('#main [role=status]').first().innerText()
      assert.ok(ledger.includes('/15'),ledger)
      if(lang==='en')assert.match(ledger,/Ledger of Stars/)
    }
    for(const width of roomWidths(skin))await inspect('field',width,width===393&&lang==='en')
  }
  await visit('game')
  // Moonless Shadow is closed from the start. Movement can put an
  // item in hand or open combat instead of returning to the search menu.
  const search=$('#cmd [name=search]')
  assert.equal(await search.isDisabled(),true)
  await runButton(ctx,()=>$('#moveto').selectOption('2'),'move')
  await inspect('moved',393,true)
  const resolved=[]
  for(let turn=0;turn<4&&!await search.count();turn++){
    const menu=$('#cmd')
    const drop=menu.locator('input[name=dropitm0]')
    const flee=menu.locator('input[name=back]#x')
    const done=menu.locator('[name=command][value=back]')
    const dropped=!!await drop.count()
  if(dropped){
      await runButton(ctx,drop,'dropitm0')
      resolved.push('drop')
    }else if(await flee.count()){
      await runButton(ctx,flee,'back')
      resolved.push('back')
    }else if(await done.count()){
      if(await done.first().isVisible())await done.first().check()
      await runButton(ctx,menu.locator('[type=button]:visible').first(),'back')
      resolved.push('dismiss')
    }else{
      log('unrecognized action',await menu.evaluate(el=>[el.innerText.slice(0,200),Array.from(el.querySelectorAll('input,button'),v=>[v.id,v.name,v.value?.slice(0,25)])]))
      break
    }
  }
  await search.waitFor()
  assert.equal(await search.isDisabled(),false)
  await runButton(ctx,search,'search')
  await inspect('search',393,true)
  return {pages:seen.length,resolved,search:true}
}
