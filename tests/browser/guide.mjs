import assert from 'node:assert/strict'
import {chromium} from '@playwright/test'
import path from 'node:path'
import fs from 'node:fs'

export async function inspectGuide({base,executablePath,password,username,shots,log=()=>{},locales=['en','zh-Hans','zh-Hant'],skins=['universal','classic','nouveau','mobile'],strictText=true}){
  assert.equal(new URL(base).hostname,'127.0.0.1')
  const browser=await chromium.launch({executablePath,channel:executablePath?undefined:'msedge',headless:true,args:['--disable-background-networking','--disable-sync']})
  const page=await browser.newPage({baseURL:base,locale:'en-US',viewport:{width:1440,height:940}})
  page.setDefaultTimeout(7500)
  const issues=[],errors=[],art=[],requests=[]
  page.on('pageerror',e=>errors.push(e.message.slice(0,164)))
  page.on('response',r=>{if(r.status()>=400)errors.push([r.status(),r.url().slice(0,122)])})
  await page.route('**/*',route=>{
    const url=route.request().url()
    if(url.startsWith(base+'/')||/^(?:data|blob):/.test(url)){
      if(url.includes('img/help/'))art.push(url)
      if(url.includes('help.php'))requests.push(url)
      return route.continue()
    }
    errors.push('offsite '+new URL(url).hostname)
    return route.abort()
  })
  let checked=0
  try{
    const reply=await page.request.post('/login.php',{form:{username,password},headers:{Origin:base}})
    assert.equal(reply.status(),200)
    for(const language of locales)for(const skin of skins){
      const label=language+'-'+skin
      await page.context().addCookies([{name:'buffalo.skin',value:skin,url:base},{name:'buffalo.lang',value:language,url:base}])
      const count=art.length
      await page.setViewportSize({width:1280,height:840})
      await page.goto('/help.php')
      const nav=page.locator('.bf-guide-index')
      await nav.waitFor()
      if(count!==art.length)issues.push([label,'loaded closed screenshots',art.length-count])
      const content=await page.evaluate(()=>{
        const root=document.documentElement
        const handbook=document.querySelector('.help-body')
        const heads=[...document.querySelectorAll('.bf-guide-index a')].map(a=>[a.hash,!!document.querySelector(a.hash),a.textContent])
        const han=s=>/\p{Script=Han}/u.test(s)
        const rows=handbook.innerText.split('\n').filter(han)
        const tips=[...handbook.querySelectorAll('[tooltip],[title]')].map(n=>n.getAttribute('tooltip')||n.title).filter(han)
        const modal=[...document.querySelectorAll('dialog[id^=skillhelp]')].map(n=>n.id)
        const desc=[...document.querySelectorAll('.skilldesc')].map(n=>n.textContent.trim()).filter(han)
        return {heads,modal,rows,tips,desc,text:handbook.innerText,skin:root.dataset.theme,language:root.lang}
      })
      const {heads,modal,rows,tips,desc,text}=content
      assert.equal(content.skin,skin)
      assert.equal(content.language,language)
      assert.equal(heads.length,28)
      assert.equal(new Set(heads.map(x=>x[0])).size,28)
      assert.ok(heads.every(x=>x[1]&&x[2]))
      assert.doesNotMatch(text,/short_open_tag|php\.ini|MySQL|mariadb|install\.php|⟪|⟦/i)
      for(const check of ['PostgreSQL','install.cmd','./install.sh','start.cmd','./start.sh'])assert.ok(text.includes(check),check)
      if(language==='en'){
        if(shots)fs.writeFileSync(path.join(shots,'guide-'+label+'.txt'),text)
        assert.equal(text.match(/Poor visibility\./g)?.length,3)
        assert.match(text,/exactly one item must have the Tuner trait/)
        assert.match(text,/34 Fireseed opponents/)
        assert.match(text,/28 offer Hard mode/)
        if(rows.length||tips.length||desc.length){
          log(label,'Han',[rows.length,tips.length,desc.length],rows.slice(0,2).map(s=>s.slice(0,72)))
          if(strictText)issues.push([label,'untranslated',[rows.length,tips.length,desc.length]])
        }
      }
      const pageRequests=requests.length
      const targets=skin==='universal'?heads:[heads[0],heads[16],heads[26]]
      for(const [hash] of targets){
        await page.locator('.bf-guide-index a[href="'+hash+'"]').click({timeout:3000})
        if(!page.url().endsWith(hash))issues.push([label,hash,'wrong target'])
        const box=await page.locator(hash).boundingBox()
        if(!box||box.y>=840||box.y+box.height<0)issues.push([label,hash,'target hidden',box?.y])
        checked++
      }
      if(requests.length>pageRequests)issues.push([label,'reloaded guide unnecessarily',requests.length-pageRequests])
      for(const width of [1440,840,393,320]){
        await page.setViewportSize({width,height:width>900?960:840})
        await page.evaluate(()=>window.scrollTo(0,0))
        const size=await page.evaluate(()=>{
          const d=document.documentElement,w=d.clientWidth
          const miss=[...document.querySelectorAll('.bf-guide-index a')].some(a=>a.scrollWidth>a.clientWidth+1)
          const b=document.querySelector('.help-body').getBoundingClientRect()
          return [d.scrollWidth-w,b.x,b.right-w,miss]
        })
        if(size[0]>2||size[1]<-1||size[2]>2||size[3]){
          issues.push([label,width,'overflow',size])
          if(width===320)log('offscreen',label,await page.evaluate(()=>{
            let d=document.documentElement
            return Array.from(document.querySelectorAll('body *')).flatMap(el=>{
              if(el.closest('.help-body table,dialog'))return []
              const r=el.getBoundingClientRect()
              if(!r.width||r.right<=d.clientWidth+1)return []
              return [[el.tagName,el.id,el.className.toString().slice(0,27),Math.round(r.x),Math.round(r.right)]]
            }).slice(0,6)
          }))
        }
        if(shots&&[1440,393].includes(width)&&language==='en')await page.screenshot({path:path.join(shots,label+'-'+width+'-guide.png')})
      }
      if(!modal.length)issues.push([label,'no skills'])
      else{
        const id=modal[0]
        const button=page.locator('input[onclick*="'+id+'\\\'"]')
        const dialog=page.locator('#'+id)
        if(!await button.count())issues.push([label,'skill button missing',id])
        else{
          await button.first().click()
          await dialog.waitFor()
          if(shots&&language==='en'&&skin==='universal')await page.screenshot({path:path.join(shots,'guide-popup.png')})
          const off=await dialog.evaluate(d=>d.scrollWidth-d.clientWidth)
          if(off>3)issues.push([label,'popup overflow',off])
          await page.keyboard.press('Escape')
          await dialog.waitFor({state:'hidden'})
        }
      }
      if(skin==='universal'){
        const examples=page.locator('.bf-guide-picture')
        assert.equal(await examples.count(),3)
        for(let i=0;i<3;i++){
          const ex=examples.nth(i)
          await ex.locator('summary').click()
          await ex.locator('img').scrollIntoViewIfNeeded()
          await ex.locator('img').evaluate(e=>e.decode())
          const ok=await ex.evaluate(e=>e.querySelector('img').naturalWidth>0&&e.querySelector('figcaption').innerText.trim().length>20)
          if(!ok)issues.push([label,'bad illustration',i])
        }
      }
      log(label,targets.length,modal.length,art.length-count,'errors',errors.length,'issues',issues.length)
    }
    log('errors',errors.slice(0,7),'issues',issues.slice(0,15))
    assert.deepEqual(errors,[])
    assert.deepEqual(issues,[])
    return {checked}
  }finally{await browser.close()}
}
