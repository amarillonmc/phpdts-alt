import assert from 'node:assert/strict'
import {chromium} from '@playwright/test'
import path from 'node:path'

export async function inspectEntry({base,executablePath,password,username,shots,log=()=>{}}){
  assert.equal(new URL(base).hostname,'127.0.0.1')
  const browser=await chromium.launch({executablePath,headless:true,args:['--disable-background-networking','--disable-sync','--no-default-browser-check']})
  const page=await browser.newPage({baseURL:base,locale:'en-US',viewport:{width:1440,height:940}})
  page.setDefaultTimeout(12000)
  const issues=[]
  page.on('pageerror',e=>issues.push(e.message.slice(0,200)))
  page.on('response',r=>{if(r.status()>=400)issues.push(r.status()+' '+r.url().slice(0,98))})
  await page.route('**/*',route=>{
    const url=route.request().url()
    if(url.startsWith(base+'/')||/^(?:data|blob):/.test(url))return route.continue()
    issues.push('offsite '+new URL(url).hostname)
    return route.abort()
  })
  async function preferences(skin,language){
    await page.context().addCookies([{name:'buffalo.skin',value:skin,url:base},{name:'buffalo.lang',value:language,url:base}])
  }
  async function checkLayout(width){
    await page.setViewportSize({width,height:width>=980?935:820})
    const bad=await page.evaluate(()=>{
      const doc=document.documentElement
      const rows=[]
      if(doc.scrollWidth>doc.clientWidth+1)rows.push('page overflow '+(doc.scrollWidth-doc.clientWidth))
      for(const node of document.querySelectorAll('form[name=valid] :is(button,input,select)')){
        const box=node.getBoundingClientRect()
        if(!box.width||!box.height)continue
        if(box.left< -2||box.right>doc.clientWidth+2)rows.push([node.name,'off screen'])
        if(node.tagName==='BUTTON'&&(node.scrollWidth>node.clientWidth+2||node.scrollHeight>node.clientHeight+3))rows.push([node.name,'clipped',node.textContent])
      }
      return rows
    })
    return bad
  }
  const skins=['classic','nouveau','mobile','universal']
  const locales=['zh-Hans','zh-Hant','en']
  const form=page.locator('form[name=valid]')
  try{
    const reply=await page.request.post('/login.php',{form:{username,password},headers:{Origin:base}})
    assert.equal(reply.status(),200)
    let available=null
    for(const language of locales){
      await preferences('universal',language)
      await page.goto('/announce.php')
      const news=await page.locator('.bf-announcements').innerText()
      assert.match(news,/暂无公告|暫無公告|No announcements yet/i)
      for(const skin of skins){
        await preferences(skin,language)
        await page.goto('/valid.php')
        await form.waitFor()
        const actual=await form.evaluate(el=>Array.from(el.elements)
          .filter(e=>e.name&&!['reset','submit'].includes(e.type))
          .map(e=>[e.name,e.tagName==='SELECT'?[...e.options].map(o=>o.value):e.value]).sort((a,b)=>a[0].localeCompare(b[0])))
        if(!available)available=actual
        else assert.deepEqual(actual,available,'Entry choices must agree for '+language+' '+skin)
        if(language==='en'){
          const text=await form.innerText()
          const han=text.match(/[\p{Script=Han}]+/gu)
          if(han)issues.push('Untranslated entry text '+skin+': '+han.slice(0,8).join(', '))
        }
        for(const width of (skin==='mobile'?[393,320]:[1440,840,393,320])){
          const problems=await checkLayout(width)
          if(problems.length)issues.push([language,skin,width,problems.slice(0,6)])
          if(shots&&skin==='universal'&&(width===1440||width===320))await page.screenshot({path:path.join(shots,'entry-'+language+'-'+width+'.png'),fullPage:true})
        }
        if(skin==='universal'){
          const icon=form.locator('#icon')
          const old=await icon.inputValue()
          await form.locator('#female').check()
          await form.locator('[data-step="1"]').click()
          assert.notEqual(await icon.inputValue(),old)
          const src=await form.locator('#userIconImg img').getAttribute('src')
          assert.match(src,/f_\d+\./)
          await form.locator('[name=motto]').fill('Testing')
          await form.locator('button[type=reset]').click()
          await page.waitForFunction(()=>document.querySelector('#userIconImg img').alt===document.querySelector('#icon').value)
          assert.equal(await icon.inputValue(),old)
          assert.notEqual(await form.locator('[name=motto]').inputValue(),'Testing')
        }
        log('entry',language,skin,'OK')
      }
    }
    await form.locator('#female').check()
    await form.locator('#icon').selectOption('1')
    await form.locator('[name=club]').selectOption('1')
    await form.locator('[name=motto]').fill('Hello, world!')
    // Work through the visible controls rather than setting a test cookie.
    // The form is posted only after returning to the original layout.
    await page.setViewportSize({width:320,height:820})
    const swap=async(key,value)=>{
      const skin=await page.locator('html').getAttribute('data-theme')
      if(['mobile','nouveau'].includes(skin)){
        await page.locator('.bf-display-toggle').click()
        await page.locator('#bf-display').waitFor()
        if(shots)await page.screenshot({path:path.join(shots,'display-'+skin+'-320.png')})
      }
      const input=page.locator('.bf-prefs select[name='+key+']')
      assert.equal(await input.count(),1,skin+' selector')
      await input.waitFor()
      const box=await input.boundingBox()
      assert.ok(box&&box.x>=0&&box.x+box.width<=321,skin+' selector fits')
      await Promise.all([
        page.waitForEvent('load'),
        input.selectOption(value)
      ])
      assert.equal(await page.locator('html').getAttribute(key==='skin'?'data-theme':'lang'),value)
      await form.waitFor()
      assert.equal(await form.locator('[name=gender]:checked').inputValue(),'f')
      for(const [name,val] of [['icon','1'],['club','1'],['motto','Hello, world!']])
        assert.equal(await form.locator('[name='+name+']').inputValue(),val,skin+' → '+value+' '+name)
      assert.match(await form.locator('#userIconImg img').getAttribute('src'),/f_1\./)
      assert.equal(await page.evaluate(()=>sessionStorage.getItem('buffalo.entry.once')),null)
      log('switched',skin,key,value)
    }
    await swap('skin','classic')
    await swap('language','zh-Hans')
    await swap('skin','nouveau')
    await swap('language','zh-Hant')
    await swap('skin','mobile')
    await swap('language','en')
    assert.match(await page.locator('#mb-nav-toggle').innerText(),/Menu/)
    await swap('skin','universal')
    const [submission]=await Promise.all([
      page.waitForResponse(r=>r.request().method()==='POST'&&r.url().endsWith('/valid.php')),
      form.locator('button[type=submit]').click(),
    ])
    assert.ok(submission.status()<400,'Entry failed')
    await page.goto('/game.php')
    assert.ok(page.url().endsWith('/game.php'),'Could not enter match')
    await page.request.post('/command.php',{form:{mode:'command',command:'end_dialogue'},headers:{Origin:base}})
    const scripts=new Set()
    for(const language of locales){
      for(const skin of skins){
        await preferences(skin,language)
        const width=skin==='classic'?1280:393
        await page.setViewportSize({width,height:900})
        await page.goto('/game.php',{waitUntil:'load'})
        const script=await page.locator('script[src*="/shell/packed/panel-"]').getAttribute('src')
        assert.match(script,/^\/shell\/packed\/panel-[0-9a-f]{20}\.js$/)
        scripts.add(script)
        const button=page.locator('#side-panel-button').first()
        await button.click({timeout:4000})
        const pane=page.locator('#sliding-panel.open')
        await pane.waitFor()
        await pane.locator('.tab-button').nth(1).click()
        assert.ok(await page.locator('#misc-tab2').isVisible())
        await pane.locator('.close-button').click()
        await pane.waitFor({state:'hidden'})
        log('panel',language,skin,'OK')
      }
    }
    assert.equal(scripts.size,locales.length)
    for(const src of scripts){
      const response=await page.request.get(src)
      assert.equal(response.status(),200)
      assert.match(response.headers()['cache-control'],/immutable/)
    }
    log('issues',issues)
    assert.deepEqual(issues,[])
  }finally{await browser.close()}
}
