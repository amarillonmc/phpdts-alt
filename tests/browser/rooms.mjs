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
    const result=await exercise({page,$,visit,inspect,log,languages,skins,base,issues})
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
  await send('move',back)
  await button('call').first().waitFor()
  return {floor:2,paid:144,cash:146,choiceMade}
}
