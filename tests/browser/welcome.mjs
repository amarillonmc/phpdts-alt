// Start with an unrecognized account, through the same sign-up, validation,
// profile, logout and return path available to a first-time visitor.
import assert from 'node:assert/strict'
import {randomBytes} from 'node:crypto'
import {chromium} from '@playwright/test'
import path from 'node:path'

export async function inspectWelcome({base,executablePath,shots,log=()=>{}}){
  assert.equal(new URL(base).hostname,'127.0.0.1')
  const browser=await chromium.launch({executablePath,headless:true,args:['--disable-background-networking','--disable-sync','--no-default-browser-check']})
  const page=await browser.newPage({baseURL:base,locale:'en-US',viewport:{width:1440,height:940}})
  page.setDefaultTimeout(9000)
  const issues=[]
  page.on('pageerror',e=>issues.push(e.message.slice(0,200)))
  page.on('response',r=>{if(r.status()>=400)issues.push(r.status()+' '+new URL(r.url()).pathname)})
  await page.route('**/*',route=>{
    const url=route.request().url()
    if(url.startsWith(base+'/')||/^(?:data|blob):/.test(url))return route.continue()
    issues.push('offsite '+new URL(url).hostname)
    return route.abort()
  })
  const $=selector=>page.locator(selector)
  const languages=['en','zh-Hans','zh-Hant']
  const skins=['universal','classic','nouveau','mobile']
  const preferences=(skin,lang)=>page.context().addCookies([
    {name:'buffalo.skin',value:skin,url:base},{name:'buffalo.lang',value:lang,url:base}])
  async function shot(key,width=1440){
    await page.setViewportSize({width,height:width>=980?940:860})
    await page.evaluate(()=>document.fonts.ready)
    const details=await page.evaluate(()=>{
      const doc=document.documentElement
      const footer=document.getElementById('footer')
      return {page:doc.dataset.page,lang:doc.lang,theme:doc.dataset.theme,width:doc.scrollWidth-doc.clientWidth,
        size:doc.scrollHeight,forms:Array.from(document.forms,f=>f.name).slice(0,7),
        footer:footer?.innerText.slice(0,103)}
    })
    log('page',key,width,details)
    await page.screenshot({path:path.join(shots,'welcome-'+key+'-'+width+'.png'),fullPage:true})
    if(!key.startsWith('create-'))assert.equal(details.width,0,key+' '+width)
  }
  try{
    await page.goto('/')
    assert.equal((await $('#lastwin').innerText()).trim(),'No previous round')
    await shot('guest')
    await shot('guest',320)
    await $('form[name="login"] a[href="register.php"]').click()
    await $('#reg').waitFor()
    await shot('create',320)
    await shot('create')
    log('form', (await $('#reg').innerText()).slice(0,592))
    const variants=[]
    for(const skin of skins)for(const lang of languages){
      await preferences(skin,lang)
      await page.goto('/register.php')
      const form=$('#reg')
      const body=await form.innerText()
      assert.equal(await $('html').getAttribute('lang'),lang)
      assert.equal(await $('html').getAttribute('data-theme'),skin)
      assert.doesNotMatch(body,/Leave blank|⟪|⟦|⟬/i)
      if(lang==='en')assert.doesNotMatch(body,/[\p{Script=Han}\p{Script=Katakana}]/u)
      assert.ok(body.includes('256'),lang+' '+skin)
      assert.equal(await form.locator('[name="npass"]').getAttribute('maxlength'),'256')
      await $('#reg [name="gender"][value="f"]').check()
      await $('#reg [name="icon"]').selectOption('7')
      await page.waitForFunction(()=>document.querySelector('#reg #userIconImg img').alt==='7')
      await form.locator('#reset').click()
      await page.waitForFunction(()=>document.querySelector('#reg #icon').value==='0'&&document.querySelector('#reg #userIconImg img').alt==='0')
      assert.equal(await form.locator('#male').isChecked(),true)
      for(const width of [1440,768,393,320]){
        await page.setViewportSize({width,height:860})
        const layout=await form.evaluate(f=>{
          const doc=document.documentElement
          const atRisk=Array.from(f.elements).filter(el=>{
            const r=el.getBoundingClientRect()
            return r.width&&(r.left<-1||r.right>doc.clientWidth+1)
          }).map(el=>el.name)
          const width=doc.scrollWidth-doc.clientWidth
          const edges=width?Array.from(document.querySelectorAll('body *')).filter(n=>n.getBoundingClientRect().right>doc.clientWidth)
            .map(n=>n.tagName+'.'+n.className+'#'+n.id+' '+Math.round(n.getBoundingClientRect().right)).slice(0,5):[]
          return [width,atRisk,edges]
        })
        if(layout[0]||layout[1].length)variants.push([skin,lang,width,...layout])
      }
      if(lang==='en'&&skin!=='universal')await shot('create-'+skin,320)
    }
    log('layouts',variants)
    assert.deepEqual(variants,[])
    await preferences('universal','en')
    await page.goto('/register.php')
    const account='NewPilot'
    const password=randomBytes(19).toString('hex')
    await $('#reg [name="username"]').fill(account)
    await $('#reg [name="npass"]').fill(password)
    await $('#reg [name="rnpass"]').fill(password)
    await $('#reg [name="gender"][value="f"]').check()
    await $('#reg [name="icon"]').selectOption('7')
    await $('#reg [name="motto"]').fill("We're here & ready!")
    await $('#reg [name="killmsg"]').fill('Wait for “dawn” <3')
    await $('#reg [name="lastword"]').fill('One \\ two "three".')
    await $('#reg [name="rnpass"]').fill(password+'x')
    await $('#reg #post').click()
    await $('#reg #notice').waitFor()
    log('error',await $('#reg #notice').innerText())
    assert.equal(await $('#reg [name="rnpass"]').getAttribute('aria-invalid'),'true')
    assert.equal(await $('#reg [name="motto"]').inputValue(),"We're here & ready!")
    await $('#reg [name="rnpass"]').fill(password)
    await $('#reg [name="rnpass"]').press('Enter')
    await $('form[name="togame"]').waitFor()
    await shot('return')
    await shot('return',320)
    await $('form[name="quitgame"] [type="submit"]').click()
    await $('form[name="login"]').waitFor()
    await $('form[name="login"] input[name=username]').fill(account)
    await $('form[name="login"] input[name=password]').fill(password)
    await $('form[name="login"] button').click()
    await $('form[name="togame"] [type="submit"]').click()
    await $('#bf-entry').waitFor()
    assert.equal(await $('#bf-entry input[name=motto]').inputValue(),"We're here & ready!")
    assert.equal(await $('#bf-entry input[name=killmsg]').inputValue(),'Wait for “dawn” <3')
    assert.equal(await $('#bf-entry input[name=lastword]').inputValue(),'One \\ two "three".')
    assert.equal(await $('#bf-entry #icon').inputValue(),'7')
    assert.ok(await $('#bf-entry #female').isChecked())
    const lines={motto:"We're here & ready!",killmsg:'Wait for “dawn” <3',lastword:'One \\ two "three".'}
    for(const skin of skins){
      await preferences(skin,'zh-Hant')
      await page.goto('/user.php')
      for(const [key,text]of Object.entries(lines)){
        assert.equal(await $('#userdata [name='+key+']').inputValue(),text,key+' in '+skin)
        assert.ok((await $('#us-live-'+key).innerText()).includes(text))
      }
      await page.goto('/valid.php')
      for(const [key,text]of Object.entries(lines)){
        assert.equal(await $('form[name=valid] [name='+key+']').inputValue(),text,key+' before entry in '+skin)
      }
    }
    assert.deepEqual(issues,[])
    return {layouts:skins.length*languages.length*4,settings:skins.length}
  }finally{await browser.close()}
}
