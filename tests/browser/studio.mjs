import assert from 'node:assert/strict'
import {chromium} from '@playwright/test'
import path from 'node:path'
import fs from 'node:fs/promises'
import {encodeLook,decodeLook,wearables,themes} from '../../packages/protocol/appearance.ts'

export async function inspectStudio({base,executablePath,shots,log=()=>{}}){
  assert.equal(new URL(base).hostname,'127.0.0.1')
  const browser=await chromium.launch({executablePath,headless:true,args:['--disable-background-networking','--disable-sync','--no-default-browser-check']})
  const page=await browser.newPage({baseURL:base,locale:'en-US',viewport:{width:1440,height:940}})
  page.setDefaultTimeout(7500)
  const issues=[],requests=[]
  page.on('pageerror',e=>issues.push(e.message.slice(0,200)))
  page.on('response',r=>{if(r.status()>=400)issues.push(r.status()+' '+r.url().slice(0,98))})
  page.on('console',e=>{if(e.type()==='error')issues.push(e.text().slice(0,180))})
  await page.route('**/*',route=>{
    const url=route.request().url()
    if(url.startsWith(base+'/')){requests.push(new URL(url).pathname);return route.continue()}
    if(/^(?:data|blob):/.test(url))return route.continue()
    issues.push('offsite '+new URL(url).hostname)
    return route.abort()
  })
  const at=x=>page.locator(x),code=()=>at('#share-code').innerText()
  const src=()=>at('img#look').getAttribute('src')
  const getSvg=async()=>decodeURIComponent((await src()).split(',').slice(1).join(','))
  const checkLook=async()=>{
    const look=await code()
    const svg=await getSvg()
    const image=await page.request.get('/build_avatar.php?code='+look)
    assert.equal(image.status(),200)
    assert.match(image.headers()['content-type'],/^image\/svg\+xml/)
    assert.equal((await image.text()).trim()===svg.trim(),true,'HTTP avatar must match preview')
    assert.equal(await at('#look').evaluate(async img=>{await img.decode();return img.naturalHeight}),380)
    return look
  }
  async function checkLayout(width,lang){
    await page.setViewportSize({width,height:width>=980?965:838})
    const bad=await page.evaluate(async()=>{
      await document.fonts.ready
      await Promise.all([...document.images].map(x=>x.decode()))
      const doc=document.documentElement
      const rows=[]
      if(doc.scrollWidth>doc.clientWidth+1)rows.push('page overflow '+(doc.scrollWidth-doc.clientWidth))
      for(const el of document.querySelectorAll('button,a.button,code,h1,h2,.sf-note')){
        if(el.clientWidth>0&&el.scrollWidth>el.clientWidth+2)rows.push(el.textContent.slice(0,80)+' overflow '+(el.scrollWidth-el.clientWidth))
      }
      return rows
    })
    for(const msg of bad)issues.push([width,lang,msg])
    if(shots&&[1440,840,393,320].includes(width))await page.screenshot({path:path.join(shots,lang+'-'+width+'-studio.png'),fullPage:true})
  }
  try{
    await page.context().addCookies([{name:'buffalo.lang',value:'en',url:base}])
    const look=encodeLook({hair:11342,face:5010,coat:12120,top:2823,bottom:34234,shoe:4838,hat:8067,accen:6,motion:0})
    await page.goto('/studio/#look='+look)
    assert.equal(await code(),look)
    const start=await src()
    await checkLook()
    for(const lang of ['en','zh-Hans','zh-Hant','en']){
      if(await at('html').getAttribute('lang')!==lang){
        await at('.locale select').selectOption(lang)
        await at('html[lang="'+lang+'"] #share-code').waitFor()
        assert.equal(await code(),look)
      }
      const text=await page.locator('main').innerText()
      if(lang==='en')assert.doesNotMatch(text,/\p{Script=Han}/u)
      for(const width of [1440,840,781,520,393,320])await checkLayout(width,lang)
      log([lang,await at('.sf-head h1').innerText(),issues.length])
    }
    const before=requests.length
    const action=s=>at(s).click()
    for(const slot of wearables){
      await action('[data-slot="'+slot+'"]')
      const first=at('[data-part]').first()
      const id=Number(await first.getAttribute('data-part'))
      await first.click()
      assert.equal(decodeLook(await code())[slot],id)
      await checkLook()
    }
    await action('[data-slot="hair"]')
    for(const color of themes){
      await action('[data-color="'+color+'"]')
      await at('[data-part]').first().click()
    }
    await action('.sf-clear')
    assert.equal(decodeLook(await code()).hair,undefined)
    await at('#part-id').fill('0')
    await action('.sf-id button')
    await at('.sf-note.sf-invalid').waitFor()
    await at('#part-id').fill('18372')
    await action('.sf-id button')
    assert.equal(decodeLook(await code()).hair,18372)
    const beforeShuffle=await code()
    await action('#shuffle')
    const afterShuffle=await checkLook()
    assert.notEqual(beforeShuffle,afterShuffle)
    const newSrc=await src()
    assert.notEqual(start,newSrc)
    await at('.sf-compare').hover()
    await page.mouse.down()
    await page.waitForFunction(()=>document.querySelector('.sf-compare').ariaPressed==='true')
    assert.equal(await src()===start,true)
    await page.mouse.up()
    assert.equal(await src()===newSrc,true)
    await action('#undo')
    assert.equal(await code(),beforeShuffle)
    await action('#redo')
    assert.equal(await code(),afterShuffle)
    await action('#reset-look')
    assert.equal(await code(),look)
    await action('#open-look')
    await at('#load-input').fill(afterShuffle+'A')
    await action('.sf-import button[type=submit]')
    await at('.sf-import [role=alert]').waitFor()
    assert.equal(await code(),look)
    await at('#load-input').fill(base+'/studio/#look='+afterShuffle)
    await action('.sf-import button[type=submit]')
    assert.equal(await code(),afterShuffle)
    const pending=page.waitForEvent('download')
    await action('#download-look')
    const saved=await pending
    assert.equal(saved.suggestedFilename(),afterShuffle+'.svg')
    assert.equal(await fs.readFile(await saved.path(),'utf8')===await getSvg(),true)
    assert.deepEqual(requests.slice(before),[],'try-on must work locally')
    assert.equal(new URL(page.url()).hash,'#look='+afterShuffle)
    await page.reload()
    assert.equal(await checkLook(),afterShuffle)
    log({wearables:wearables.length,palettes:themes.length,download:true,local:true,issues})
    assert.deepEqual(issues,[])
  }catch(e){if(issues.length)log(issues.slice(0,8));throw e}
  finally{await browser.close()}
}
