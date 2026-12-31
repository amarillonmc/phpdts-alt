import assert from 'node:assert/strict'
import {chromium} from '@playwright/test'
import path from 'node:path'
import fs from 'node:fs'

export async function inspectGuide({base,executablePath,password,username,shots,log=()=>{},locales=['en','zh-Hans','zh-Hant'],skins=['universal','classic','nouveau','mobile'],strictText=true}){
  assert.equal(new URL(base).hostname,'127.0.0.1')
  const browser=await chromium.launch({executablePath,channel:executablePath?undefined:'msedge',headless:true,args:['--disable-background-networking','--disable-sync']})
  const page=await browser.newPage({baseURL:base,locale:'en-US',viewport:{width:1440,height:940}})
  page.setDefaultTimeout(20000)
  // Reading all sections builds a large document. Record its own timing
  // separately from the interactive timeout, including on slow CI hosts.
  page.setDefaultNavigationTimeout(45000)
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
      const started=performance.now()
      const response=await page.goto('/help.php')
      assert.equal(response.status(),200)
      log(label,'navigation',Math.round(performance.now()-started),await page.evaluate(()=>{
        const n=performance.getEntriesByType('navigation')[0]
        const files=performance.getEntriesByType('resource')
        return [n.responseStart,n.responseEnd,n.domInteractive,n.loadEventEnd,files.length].map(Math.round)
      }))
      const nav=page.locator('.bf-guide-index')
      await nav.waitFor()
      if(count!==art.length)issues.push([label,'loaded closed screenshots',art.length-count])
      const portraits=await page.evaluate(()=>{
        const images=Array.from(document.querySelectorAll('.help-body img[width="140"][src]'))
        return [images.length,images.filter(el=>el.loading==='lazy').length,images.filter(el=>el.complete&&el.naturalWidth).length]
      })
      assert.ok(portraits[0]>100&&portraits[1]===portraits[0]&&portraits[2]===0,'NPC portraits at navigation '+label+' '+portraits)
      const heads=await page.evaluate(()=>[...document.querySelectorAll('.bf-guide-index a')].map(a=>[a.hash,!!document.querySelector(a.hash),a.textContent]))
      assert.equal(heads.length,28)
      assert.equal(new Set(heads.map(x=>x[0])).size,28)
      assert.ok(heads.every(x=>x[1]&&x[2]))
      const inspectText=async()=>{
        const content=await page.evaluate(()=>{
          const root=document.documentElement
          const handbook=document.querySelector('.help-body')
          // innerText omits the rows of offscreen, unpainted tables. Only force
          // their layout after completing the real browser navigation checks.
          const tables=handbook.querySelectorAll(':scope>table')
          for(const table of tables)table.style.contentVisibility='visible'
          const text=handbook.innerText
          for(const table of tables)table.style.removeProperty('content-visibility')
          const han=s=>/\p{Script=Han}/u.test(s)
          const rows=text.split('\n').filter(han)
          const tips=[...handbook.querySelectorAll('[tooltip],[title]')].map(n=>n.getAttribute('tooltip')||n.title).filter(han)
          const modal=[...document.querySelectorAll('dialog[id^=skillhelp]')].map(n=>n.id)
          const desc=[...document.querySelectorAll('.skilldesc')].map(n=>n.textContent.trim()).filter(han)
          const keys=[...handbook.querySelectorAll('kbd.bf-guide-command')].map(n=>n.textContent.trim())
          return {modal,rows,tips,desc,text,keys,skin:root.dataset.theme,language:root.lang}
        })
        const {modal,rows,tips,desc,text}=content
        assert.equal(content.skin,skin)
        assert.equal(content.language,language)
        assert.equal(content.keys.length,8)
        assert.equal(content.keys[5],skin==='universal'?{en:'Enter Match','zh-Hans':'确认入场','zh-Hant':'確認入場'}[language]
          :{en:'Submit','zh-Hans':'提交','zh-Hant':'提交'}[language])
        assert.doesNotMatch(text,/short_open_tag|php\.ini|MySQL|mariadb|install\.php|⟪|⟦/i)
        if(!text.includes('PostgreSQL'))log(label,'missing-install',text.length,text.slice(-200),await page.evaluate(()=>{
          const el=document.querySelector('.bf-guide-setup')
          const guide=document.querySelector('.help-body')
          return [guide?.contains(el),guide?.textContent?.length,document.querySelectorAll('.help-body').length,
            el?.innerText.slice(0,175),el?.parentElement?.tagName,el?.parentElement?.className,el?.getBoundingClientRect().width,document.body.innerText.includes('PostgreSQL')]
        }))
        for(const check of ['PostgreSQL','install.cmd','./install.sh','start.cmd','./start.sh'])assert.ok(text.includes(check),check)
        if(language==='en'){
          if(shots)fs.writeFileSync(path.join(shots,'guide-'+label+'.txt'),text)
          assert.match(text,/Select Search to look around without moving\./)
          assert.match(text,/choose Attack, use a combat skill or Flee\./)
          assert.match(text,/During Free-for-All, new players can no longer join\. Existing bodies/)
          assert.ok(!/Clickto|you canor|、/u.test(text),'Unexpected guide separator or missing example')
          for(const sentence of ['Special Modes (7)','FCG and Rebuild Bay City are free to open.',
            'defeat Crimson and pick up the Crimson Swear Instructor Challenge.',
            '■ Move ■ menu','HOROU, ORIHIME, SAYA'])assert.ok(text.includes(sentence),sentence)
          assert.equal(text.match(/Poor visibility\./g)?.length,3)
          assert.match(text,/exactly one item must have the Tuner trait/)
          assert.match(text,/34 Fireseed opponents/)
          assert.match(text,/28 offer Hard mode/)
          if(rows.length||tips.length||desc.length){
            log(label,'Han',[rows.length,tips.length,desc.length],rows.slice(0,2).map(s=>s.slice(0,72)))
            if(strictText)issues.push([label,'untranslated',[rows.length,tips.length,desc.length]])
          }
        }
        return modal
      }
      if(skin==='universal'){
        const found=await page.evaluate(()=>{
          const title=document.querySelector('#guide-19')
          const headings=Array.from(document.querySelectorAll('.help-body>table')).filter(t=>t.compareDocumentPosition(title)&Node.DOCUMENT_POSITION_PRECEDING)
          const line=headings[0]?.rows[1]?.cells[6]?.textContent?.trim()
          if(!line)return false
          const range=document.createRange()
          range.selectNodeContents(title)
          const selection=getSelection()
          selection.removeAllRanges()
          selection.addRange(range)
          const ok=window.find(line,false,false,false,false,false,false)
          selection.removeAllRanges()
          return ok
        })
        assert.ok(found,'Find in recipes '+label)
      }
      const pageRequests=requests.length
      const targets=skin==='universal'?heads:[heads[0],heads[16],heads[26]]
      for(const [hash] of targets){
        await page.locator('.bf-guide-index a[href="'+hash+'"]').click({timeout:12000})
        await page.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))))
        if(!page.url().endsWith(hash))issues.push([label,hash,'wrong target'])
        const box=await page.locator(hash).boundingBox()
        if(!box||box.y>=840||box.y+box.height<0)issues.push([label,hash,'target hidden',box?.y])
        if(hash==='#guide-22'){
          const icon=page.locator('.help-body img[width="140"][src]').first()
          await icon.scrollIntoViewIfNeeded()
          await icon.evaluate(n=>n.decode())
          await page.locator("input[onclick*='showModalDialog'][onclick*='ty7_ibis']").first().click()
          const roster=page.locator('dialog#ty7_ibis')
          await roster.waitFor()
          const more=roster.locator('img[width="140"][src]').first()
          await more.scrollIntoViewIfNeeded()
          await more.evaluate(n=>n.decode())
          await page.keyboard.press('Escape')
          await roster.waitFor({state:'hidden'})
          log(label,'NPC portraits',portraits)
        }
        checked++
      }
      if(requests.length>pageRequests)issues.push([label,'reloaded guide unnecessarily',requests.length-pageRequests])
      const modal=await inspectText()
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
      if(shots&&language==='en'&&skin==='universal'){
        await page.locator('.bf-guide-command').first().evaluate(el=>el.scrollIntoView({block:'center'}))
        await page.screenshot({path:path.join(shots,'guide-controls-320.png')})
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
