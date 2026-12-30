import {chromium} from '@playwright/test'
import {pathToFileURL} from 'node:url'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'

export async function inspectTranslations({executablePath,shots,source='artifacts/translations.html'}={}){
 const b=await chromium.launch({executablePath,headless:true,args:['--disable-background-networking','--disable-sync','--no-default-browser-check']})
 try{
  const p=await b.newPage({viewport:{width:1440,height:940},acceptDownloads:true,locale:'zh-CN'})
  const url=pathToFileURL(path.resolve(source)).href
  const issues=[]
  p.on('pageerror',e=>issues.push(e.message.slice(0,200)))
  await p.route('**/*',route=>{
   if(route.request().url()===url||route.request().url().startsWith('blob:'))return route.continue()
   issues.push('Unexpected request '+route.request().url().slice(0,110))
   return route.abort()
  })
  p.setDefaultTimeout(7500)
  async function capture(name){
   if(shots)await p.screenshot({path:path.join(shots,name+'.png'),fullPage:true})
   const size=await p.evaluate(()=>[innerWidth,document.documentElement.scrollWidth])
   assert.equal(size[0],size[1],name+' overflow')
  }
  await p.goto(url)
  await p.locator('#en').waitFor()
  assert.equal(await p.locator('#en').inputValue(),'Decoupling')
  assert.equal(await p.locator('.row[aria-current=true]').count(),1)
  await capture('terms')
  for(const w of [1090,850,844,393,320]){
   await p.setViewportSize({width:w,height:820})
   await capture('terms-'+w)
  }
  await p.setViewportSize({width:1280,height:870})
  await p.locator('#en').fill('<img>')
  assert(await p.locator('.save').isDisabled())
  await p.locator('#en').fill('Test Decoupling')
  await p.locator('.save').click()
  assert.match(await p.locator('.major').textContent(),/1/)
  const waiting=p.waitForEvent('download')
  await p.locator('.major').click()
  const file=await waiting
  const blob=await fs.promises.readFile(await file.path())
  const delta=JSON.parse(blob.toString())
  assert.equal(delta.rows.length,1)
  assert.equal(delta.rows[0].code,'E08')
  assert.equal(delta.rows[0].en,'Test Decoupling')
  await p.reload()
  await p.locator('input[type=file]').setInputFiles({name:'change.json',mimeType:'application/json',buffer:blob})
  await p.waitForFunction(()=>document.querySelector('#en').value==='Test Decoupling')
  await p.getByRole('button',{name:'还原'}).click()
  assert.equal(await p.locator('#en').inputValue(),'Decoupling')
  await p.locator('.tabs button').first().click()
  await p.locator('input[type=search]').fill('i00600')
  await p.locator('input[type=search]').press('Enter')
  assert.equal(await p.locator('.crumb code').textContent(),'i00600')
  await p.locator('input[type=search]').fill('W01')
  await p.locator('input[type=search]').press('Enter')
  assert.equal(await p.locator('#en').inputValue(),'Crimson')
  assert.deepEqual(issues,[])
  return {passed:true,delta:delta.rows[0].id,term:'W01'}
 }finally{await b.close()}
}
