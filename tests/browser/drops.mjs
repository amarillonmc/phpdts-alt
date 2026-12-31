import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'
import {chromium} from '@playwright/test'
import {Catalog} from '../../apps/server/catalog.ts'

export async function inspectDrops({base,executablePath,password,username,shots,log=()=>{}}){
  const browser=await chromium.launch({executablePath,channel:executablePath?undefined:'msedge',headless:true,
    args:['--disable-background-networking','--disable-sync','--no-default-browser-check']})
  const page=await browser.newPage({baseURL:base,locale:'en-US',viewport:{width:1440,height:940}})
  const issues=[]
  page.setDefaultTimeout(16000)
  page.setDefaultNavigationTimeout(45000)
  page.on('pageerror',e=>issues.push(e.message.slice(0,186)))
  page.on('response',r=>{if(r.status()>=400)issues.push([r.status(),r.url().slice(0,101)])})
  await page.route('**/*',route=>{
    if(route.request().url().startsWith(base+'/')||/^(?:blob|data):/.test(route.request().url()))return route.continue()
    issues.push('offsite')
    return route.abort()
  })
  const raw=fs.readFileSync('resources/tables/cache/mapitem_1.csv','utf8').trimEnd().split(/\r?\n/).filter(s=>s.includes(',')).map(s=>s.split(','))
  const catalog=new Catalog('.')
  const $=s=>page.locator(s)
  const filter=$('#bf-drop-filter')
  const count=async()=>Number(await filter.locator('output b').textContent())
  const select=async(name,value)=>filter.locator('select[name='+name+']').selectOption(value)
  const expected=new Map()
  try{
    assert.ok((await page.request.post('/login.php',{form:{username,password},headers:{Origin:base}})).ok())
    for(const [skin,width] of [['universal',1440],['classic',1220],['nouveau',840],['mobile',393],['universal',320],['classic',320]]){
      for(const lang of ['en','zh-Hans','zh-Hant']){
        await page.context().addCookies([{name:'buffalo.skin',value:skin,url:base},{name:'buffalo.lang',value:lang,url:base}])
        await page.setViewportSize({width,height:width>=980?941:833})
        const r=await page.goto('/itemhelp.php',{waitUntil:'load'})
        assert.equal(r.status(),200)
        await filter.waitFor()
        const info=await page.evaluate(async()=>{
          await document.fonts.ready
          const table=document.getElementById('bf-drop-table')
          const rows=Array.from(table.tBodies).flatMap(g=>Array.from(g.rows))
          const overflow=el=>Math.max(0,el.scrollWidth-el.clientWidth)
          const header=Array.from(table.tHead.rows[0].cells,cell=>cell.textContent)
          const list=rows.map(row=>[row.dataset.w,row.dataset.p,...Array.from(row.cells,cell=>cell.textContent)])
          const data=rows[0].cells[0]
          return {list,header,title:document.querySelector('.bf-drops h1').textContent,
            mobile:getComputedStyle(data,'::before').content,overflow:[overflow(document.documentElement),overflow(table),overflow(document.getElementById('bf-drop-filter'))]}
        })
        const {list,header,title,mobile,overflow}=info
        log('drops',skin,lang,width,list.length,title,overflow,mobile,list[0]?.[7])
        if(lang==='en'&&(width>=1200||width<=393))await page.screenshot({path:path.join(shots,'drops-'+skin+'-'+width+'.png')})
        assert.equal(header.length,6)
        assert.equal(list.length,raw.length)
        assert.equal(await count(),raw.length)
        assert.deepEqual(overflow,[0,0,0])
        if(width<=840)assert.ok(mobile.includes(header[0]))
        if(lang==='en'){
          assert.doesNotMatch(title,/\p{Script=Han}|[⟪⟦]/u)
          const leaks=list.filter(row=>/\p{Script=Han}|[⟪⟦]/u.test(row.join(' ')))
          assert.deepEqual(leaks.slice(0,3),[])
          assert.match(list[0][7],/Match start × 16/)
        }
        if(!expected.has(lang)){
          for(const [i,[wave,place,n,name,,effect,durability]] of raw.entries()){
            const row=list[i]
            const item=catalog.render(name,lang)
            assert.deepEqual([row[0],row[1],row[3],row[5]],[wave,place,item,effect+'/'+durability],lang+' row '+i)
            assert.ok(row[7].includes(n),lang+' quantity '+i)
          }
          expected.set(lang,list)
        }else assert.deepEqual(list,expected.get(lang))
        const rows=$('#bf-drop-table tbody tr')
        const end=rows.last()
        await end.scrollIntoViewIfNeeded()
        assert.ok(await end.isVisible())
        assert.equal((await end.locator('td').nth(1).textContent()),list.at(-1)[3])
        await select('place','0')
        assert.equal(await count(),raw.filter(x=>x[1]==='0').length)
        await select('wave','1')
        assert.equal(await count(),raw.filter(x=>x[0]==='1'&&x[1]==='0').length)
        const query=filter.locator('[name=query]')
        await query.fill('NoMatchesForThisUniqueQuery999')
        assert.equal(await count(),0)
        assert.ok(await $('#bf-drop-none').isVisible())
        await filter.locator('button[type=reset]').click()
        assert.equal(await count(),raw.length)
        const find=list.at(-1)[3]
        await query.fill(find.toUpperCase())
        assert.ok(await count()>0&&await count()<raw.length)
        assert.ok(await end.isVisible())
        assert.equal(await $('.bf-drops>header a').getAttribute('href'),'help.php#guide-19')
      }
    }
    assert.deepEqual(issues,[])
    log('rows per language',raw.length,'languages',expected.size)
  }catch(error){
    log('drops issues',issues)
    await page.screenshot({path:path.join(shots,'drops-failure.png')}).catch(()=>{})
    throw error
  }finally{await browser.close()}
}
