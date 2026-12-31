// Check the public lobby with two signed-in players in separate browsers.
// No direct state updates, including for the owner transfer.
import assert from 'node:assert/strict'
import {chromium} from '@playwright/test'
import path from 'node:path'
import {temporaryServer} from './server.mjs'

export async function lobby({database,scratch,executablePath,shots,log=()=>{}}){
  return temporaryServer({database,scratch,copyFiles:false,username:'North'},async({base,username,password})=>{
    const browser=await chromium.launch({executablePath,headless:true,
      args:['--disable-background-networking','--disable-sync','--no-default-browser-check']})
    const errors=[],visitors=[]
    const session=async name=>{
      const page=await browser.newPage({baseURL:base,locale:'en-US'})
      visitors.push(page)
      page.setDefaultTimeout(20000)
      page.on('pageerror',err=>errors.push([name,err.message.slice(0,200)]))
      let views=0
      page.on('request',req=>{if(req.url()===base+'/index.php?roomview=1')views++})
      page.on('response',r=>{if(r.status()>=400)errors.push([name,r.status(),new URL(r.url()).pathname])})
      await page.route('**/*',route=>{
        const url=route.request().url()
        if(url.startsWith(base+'/')||/^(?:data|blob):/.test(url))return route.continue()
        errors.push('offsite '+new URL(url).hostname)
        return route.abort()
      })
      const owner=name===username
      const auth=await page.request.post(owner?'/login.php':'/register.php',{form:owner?
        {username,password}:{username:name,npass:password,rnpass:password},headers:{Origin:base}})
      assert.equal(auth.status(),200)
      const $=sel=>page.locator('dialog#roomlist '+sel)
      const button=act=>$('[data-room-action="'+act+'"]')
      const mode=key=>$('[data-ruleset="'+key+'"] button')
      const group=key=>$('[data-group="'+key+'"]')
      const shot=key=>page.screenshot({path:path.join(shots,'lobby-'+key+'.png')})
      let lang,tag
      const home=async(skin,width,language)=>{
        lang=language
        tag=skin+'-'+width+'-'+language
        await page.setViewportSize({width,height:width>=980?941:833})
        await page.context().addCookies([{name:'buffalo.skin',value:skin,url:base},{name:'buffalo.lang',value:lang,url:base}])
        const requests=views
        await page.goto('/index.php')
        assert.equal(views,requests)
        assert.equal(await page.locator('dialog#roomlist').count(),1)
        assert.equal(await $('[data-room-panel]').count(),0)
      }
      const check=async label=>{
        const state=await page.locator('dialog#roomlist[open]').evaluate(node=>{
          const rect=node.getBoundingClientRect()
          return {over:node.scrollWidth-node.clientWidth,edge:Math.max(-rect.left,rect.right-innerWidth),
            text:node.innerText+' '+Array.from(node.querySelectorAll('[aria-label],[tooltip2]'),
              el=>(el.getAttribute('aria-label')||'')+' '+(el.getAttribute('tooltip2')||'')).join(' ')}
        })
        assert.ok(state.over<=1&&state.edge<1,tag+' '+label+' overflows '+state.over+' '+state.edge)
        assert.doesNotMatch(state.text,/[⟪⟦⟬]/)
        if(lang==='en')assert.doesNotMatch(state.text,/\p{Script=Han}/u)
      }
      const open=async(refresh=false)=>{
        await page.bringToFront()
        const previous=views
        const loading=page.waitForResponse(r=>r.url()===base+'/index.php?roomview=1')
        if(refresh)await $('[data-refresh]').click()
        else await page.locator('[onclick*="roomlist"]:visible').first().click()
        assert.equal((await loading).status(),200)
        await $('[data-room-panel]').waitFor()
        assert.equal(views,previous+1)
        assert.equal(await $('#roomerror').innerText(),'')
        await check('list')
      }
      const chooser=async()=>{
        await group('special').click()
        assert.equal(await $('[data-ruleset]:visible').count(),7)
        assert.equal(await $('[data-ruleset] button:enabled').count(),owner?12:2)
        assert.equal(await mode('FLASH').isEnabled(),owner)
        await check('special')
        await shot(tag+'-modes')
        await page.keyboard.press('Escape')
        await group('history').click()
        assert.equal(await $('[data-ruleset]:visible').count(),5)
        await check('history')
        await $('[data-back]').last().click()
        await group('special').waitFor()
        await $('[data-dismiss]').click()
        await page.locator('dialog#roomlist').waitFor({state:'hidden'})
        log('lobby',tag,views,owner?12:2)
      }
      const submit=async(control,to='index')=>{
        await page.bringToFront()
        const [response]=await Promise.all([
          page.waitForResponse(r=>r.request().method()==='POST'&&r.url()===base+'/index.php'),
          control.click(),to?page.waitForEvent('framenavigated',f=>f===page.mainFrame()&&f.url()===base+'/'+to+'.php'):null])
        assert.equal(response.status(),200)
        assert.match(response.request().headers()['x-dts-request'],/^[0-9a-f]{32}$/)
        if(!to){
          const result=await response.json()
          assert.ok(result.innerHTML.roomerror)
          await $('#roomerror').waitFor()
          await check('stale')
          return
        }
        assert.equal(page.url(),base+'/'+to+'.php')
        await page.waitForURL(base+'/'+to+'.php')
        await page.locator('dialog#roomlist[open]').waitFor({state:'detached'})
        if(to==='index')await page.locator('dialog#roomlist').waitFor({state:'attached'})
        log('submit',name,to)
      }
      return {page,home,open,check,chooser,submit,button,group,mode,$,shot}
    }
    try{
      const host=await session(username),guest=await session('South')
      for(const row of [['universal',1440,'en'],['classic',1220,'en'],['nouveau',1100,'zh-Hans'],
        ['nouveau',1440,'en'],['mobile',393,'zh-Hant'],['universal',320,'en'],['classic',393,'en']]){
        await host.home(...row)
        await host.open()
        await host.chooser()
      }
      await guest.home('mobile',393,'zh-Hant')
      await guest.open()
      await guest.chooser()
      await guest.open()
      await host.home('universal',1440,'en')
      await host.open()
      await host.group('special').click()
      await host.submit(host.mode('FLASH'))
      await guest.open(true)
      await guest.shot('join')
      await guest.submit(guest.button('join1'))
      await guest.open()
      assert.equal(await guest.button('close').count(),0)
      await host.open()
      await host.shot('owner')
      assert.equal(await host.button('close').count(),1)
      await host.submit(host.button('exit'))
      await host.open()
      await guest.open(true)
      assert.equal(await guest.button('close').count(),1)
      await guest.shot('transfer')
      await guest.submit(guest.button('close'))
      await host.submit(host.button('join1'),null)
      await host.shot('stale')
      await host.open(true)
      assert.equal(await host.$('[data-room]').count(),0)
      await host.submit(host.button('create'))
      await host.open()
      await host.submit(host.button('exit'))
      for(const [which,where] of [[host,'BUILD'],[guest,'FCG']]){
        await which.open()
        await which.group('special').click()
        await which.submit(which.mode(where),where.toLowerCase())
        await which.page.waitForLoadState()
      }
      assert.deepEqual(errors,[])
    }catch(error){
      for(const [i,page] of visitors.entries()){
        log('incident',i,new URL(page.url()).pathname,errors.slice(0,4))
        await page.screenshot({path:path.join(shots,'lobby-error'+i+'.png')}).catch(()=>{})
      }
      throw error
    }finally{await browser.close()}
  })
}
