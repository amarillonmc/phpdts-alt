import assert from 'node:assert/strict'
import {chromium} from '@playwright/test'
import path from 'node:path'

export async function inspectOffice({base,executablePath,password,username='Operator',language='en',shots,editFixtures=false}){
  assert(new URL(base).hostname==='127.0.0.1')
  const browser=await chromium.launch({executablePath,headless:true,args:['--disable-background-networking','--disable-sync','--no-default-browser-check']})
  const page=await browser.newPage({baseURL:base,locale:'en-US',viewport:{width:1440,height:940}})
  const issues=[]
  page.setDefaultTimeout(18000)
  page.on('pageerror',e=>issues.push(e.message.slice(0,200)))
  page.on('response',r=>{if(r.status()>=400)issues.push(r.status()+' '+r.url().slice(0,110))})
  await page.route('**/*',route=>{
    const url=route.request().url()
    if(url.startsWith(base+'/')||/^(?:data|blob):/.test(url))return route.continue()
    issues.push('offsite '+new URL(url).hostname)
    return route.abort()
  })
  async function ready(){
    await page.locator('.workspace[aria-busy=false]').waitFor({state:'attached'})
    assert.equal(await page.locator('[role=alert]').count(),0,await page.locator('[role=alert]').first().textContent({timeout:50}).catch(()=>''))
    await page.locator('.pane h2').waitFor()
  }
  async function inspect(name){
    for(const width of [1440,842,393,320]){
      await page.setViewportSize({width,height:width>=980?935:820})
      const bad=await page.evaluate(()=>{
        const doc=document.documentElement
        const rows=[]
        if(doc.scrollWidth>doc.clientWidth+1)rows.push('page overflow '+(doc.scrollWidth-doc.clientWidth))
        for(const node of document.querySelectorAll('button,h2,input,select,textarea,summary')){
          const {x,y,width,height}=node.getBoundingClientRect()
          if(width<1||height<1||node.closest('.scroller')||node.type==='file')continue
          if(x<0||x+width>doc.clientWidth+2||node.matches('button')&&node.scrollWidth>node.clientWidth+2)rows.push([node.tagName,Math.round(x),Math.round(width),node.innerText.slice(0,32)])
        }
        return rows.slice(0,5)
      })
      if(bad.length)issues.push([name,width,bad])
      if(shots&&[1440,393].includes(width))await page.screenshot({path:path.join(shots,[language,width,'admin',name].join('-')+'.png')})
    }
    const label=await page.locator('.pane h2').innerText()
    const content=await page.locator('.pane').innerText()
    console.log(name,label,content.length,language==='en'?content.match(/[\p{Script=Han}]+/gu)?.slice(0,6)||'':"")
  }
  try{
    await page.context().addCookies([{name:'buffalo.skin',value:'universal',url:base},{name:'buffalo.lang',value:language,url:base}])
    const r=await page.request.post('/login.php',{form:{username,password},headers:{Origin:base}})
    assert.equal(r.status(),200)
    await page.goto('/admin.php')
    await ready()
    const nav=page.locator('.office-tabs button')
    assert.equal(await nav.count(),9)
    for(let i=0;i<9;i++){
      await nav.nth(i).click()
      await ready()
      const name=new URL(page.url()).hash.slice(1)
      if(name==='overview'&&editFixtures){
        const control=page.locator('[data-bots] button')
        await control.waitFor()
        const previous=await control.innerText()
        for(let i=0;i<2;i++){
          const response=page.waitForResponse(r=>r.request().method()==='POST'&&r.url().endsWith('/v1/admin/round'))
          page.once('dialog',d=>d.accept())
          await control.click()
          assert.equal((await response).status(),200)
          await ready()
          assert.equal((await control.innerText())===previous,i===1)
        }
      }
      if(name==='actors'){
        await page.locator('.pane form select').selectOption('npc')
        await ready()
        assert.ok(await page.locator('.pane tbody tr').count())
      }
      await inspect(name)
      if(name==='actors'){
        await page.locator('.pane tbody button').first().click()
        await ready()
        assert.ok(await page.locator('.field-edit').count())
        await inspect('edit')
      }
      if(name==='shop'){
        assert.ok(await page.locator('.pane tbody tr').count()>=30)
        await page.locator('.pane tbody button').first().click()
        await inspect('product')
      }
      if(name==='files'){
        const find=page.locator('.editor .office-row input[type=search]')
        const id=await page.locator('.entry code').first().innerText()
        await find.fill(id)
        assert.equal(await page.locator('.entry').count(),1)
        const box=page.locator('.entry textarea').first()
        await box.fill('temporary draft')
        assert.ok(await page.locator('.dirty').isVisible())
        const download=page.waitForEvent('download')
        await page.locator('.editor .pick-file').locator('..').locator('button').nth(1).click()
        const text=(await import('node:fs')).readFileSync(await (await download).path(),'utf8')
        assert.equal(JSON.parse(text)[id],'temporary draft')
        page.once('dialog',d=>d.accept())
        const files=page.locator('.editor .grid-inputs select').last()
        await files.selectOption('ui/card-effects.json')
        await ready()
        await page.locator('.parallel-labels').first().waitFor()
        const entries=page.locator('.sheet-row')
        await inspect('card-rules')
        await find.fill('k001')
        assert.equal(await entries.count(),1)
        const caption=entries.locator('textarea').nth(2)
        assert.equal(await caption.inputValue(),'Energy')
        async function publish(field,value){
          await field.fill(value)
          const res=page.waitForResponse(r=>r.request().method()==='POST'&&r.url().endsWith('/v1/admin/files'))
          await page.locator('.editor .hot').first().click()
          const saved=await res
          assert.equal(saved.status(),200,await saved.text().then(s=>s.slice(0,160)))
          await ready()
          assert.equal(await page.locator('.editor .dirty').count(),0)
        }
        if(editFixtures){
          await publish(caption,'Energy Preview')
          await find.fill('k001')
          assert.equal(await caption.inputValue(),'Energy Preview')
          const fcg=await page.request.get('/fcg.php')
          assert.equal(fcg.status(),200)
          assert.ok((await fcg.text()).includes('Energy Preview'))
          await publish(caption,'Energy')
        }
        await files.selectOption('tables/cache/mapitem_1.csv')
        await ready()
        await page.locator('.sheet-cells').first().waitFor()
        await inspect('drop-table')
        await find.fill('i00533')
        const amount=entries.first().locator('input').nth(2)
        assert.equal(await amount.inputValue(),'16')
        if(editFixtures){
          await publish(amount,'17')
          assert.equal(await amount.inputValue(),'17')
          await publish(amount,'16')
        }
        const duplicate=entries.first().locator('button').first()
        await duplicate.click()
        await find.fill('i00533')
        assert.ok(await entries.count()>=2)
        page.once('dialog',d=>d.accept())
        await entries.first().locator('button').nth(1).click()
        page.once('dialog',d=>d.accept())
      }
    }
    assert.deepEqual(issues,[])
  }finally{if(issues.length)console.error(issues.slice(0,10));await browser.close()}
}
