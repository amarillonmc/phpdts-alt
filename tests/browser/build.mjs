import assert from 'node:assert/strict'
import {chromium} from '@playwright/test'
import path from 'node:path'
import {decodeLook} from '../../packages/protocol/appearance.ts'

export function seedCity({view}){
  view.write('UPDATE bra_users SET credits=10000,credits2=10000 WHERE uid=1')
}

export async function inspectCity({base,executablePath,password,username,shots,log=()=>{}}){
  assert.equal(new URL(base).hostname,'127.0.0.1')
  const browser=await chromium.launch({executablePath,headless:true,args:['--disable-background-networking','--disable-sync','--no-default-browser-check']})
  const page=await browser.newPage({baseURL:base,locale:'en-US',viewport:{width:1440,height:940}})
  page.setDefaultTimeout(7500)
  const issues=[]
  page.on('dialog',d=>d.accept())
  page.on('pageerror',e=>issues.push(e.message.slice(0,200)))
  page.on('response',r=>{if(r.status()>=400)issues.push(r.status()+' '+r.url().slice(0,98))})
  await page.route('**/*',route=>{
    const url=route.request().url()
    if(url.startsWith(base+'/')||/^(?:data|blob):/.test(url))return route.continue()
    issues.push('offsite '+new URL(url).hostname)
    return route.abort()
  })
  const $=sel=>page.locator(sel)
  const click=name=>$('[data-action="'+name+'"]:visible').first().click()
  const tab=name=>$('#build-app [data-tab="'+name+'"]:visible').first().click()
  const close=()=>$('#bd-dialog .bd-dialog__close:visible').first().click()
  const dialog=$('#bd-dialog[open]')
  const current=async()=>JSON.parse(await $('#build-bootstrap').textContent())
  async function send(action,button=action){
    const waiting=page.waitForResponse(r=>r.url()===base+'/build.php'&&r.request().method()==='POST'&&r.request().postDataJSON().action===action)
    const [reply]=await Promise.all([waiting,typeof button==='string'?click(button):button()])
    assert.equal(reply.status(),200,action)
    const payload=await reply.json()
    assert.ok(!payload.error,action+' '+payload.error)
    await page.evaluate(()=>new Promise(res=>requestAnimationFrame(()=>requestAnimationFrame(()=>res()))))
    return payload.state
  }
  async function layout(scene,language,width,shot=false){
    await page.setViewportSize({width,height:width>=980?935:820})
    await page.evaluate(()=>new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(()=>resolve()))))
    const {over,text}=await page.evaluate(()=>{
      const doc=document.documentElement
      const shown=document.querySelector('#bd-dialog[open]')||document.getElementById('build-app')
      const over=[]
      if(doc.scrollWidth>doc.clientWidth+1)over.push('page '+(doc.scrollWidth-doc.clientWidth))
      if(shown.scrollWidth>shown.clientWidth+2)over.push('content '+(shown.scrollWidth-shown.clientWidth))
      for(const node of shown.querySelectorAll('button')){
        const box=node.getBoundingClientRect()
        if(!box.width||!box.height)continue
        if(node.scrollWidth>node.clientWidth+3||node.scrollHeight>node.clientHeight+3)over.push([node.dataset.action||node.className,node.textContent.slice(0,30)])
      }
      return {over,text:shown.innerText}
    })
    if(language==='en'&&text.match(/\p{Script=Han}/u))issues.push([scene,'Han',text.match(/[\p{Script=Han}]+/gu).slice(0,6)])
    if(over.length)issues.push([scene,language,width,over.slice(0,5)])
    if(shots&&shot)await page.screenshot({path:path.join(shots,'city-'+scene+'-'+language+'-'+width+'.png')})
  }
  async function reset(lang){
    await page.context().addCookies([{name:'buffalo.skin',value:'universal',url:base},{name:'buffalo.lang',value:lang,url:base}])
    await page.goto('/build.php')
    await $('#build-app').waitFor()
    return current()
  }
  try{
    assert.equal((await page.request.post('/login.php',{form:{username,password},headers:{Origin:base}})).status(),200)
    const button=(act,attrs='')=>$('[data-action="'+act+'"]'+attrs+':visible').first()
    const widths=[1440,840,393,320]
    let original
    for(const lang of ['zh-Hans','zh-Hant','en']){
      const {state,catalog}=await reset(lang)
      assert.equal(state.grid_size,3)
      assert.equal(state.budget,240)
      assert.equal(state.free_pulls_left,1)
      assert.equal(state.buildings.length,2)
      assert.equal(state.fireseeds.length,1)
      assert.equal(state.selfy_enabled,true)
      assert.equal(state.fireseeds[0].studio_url,'/studio/#look='+state.fireseeds[0].sf1)
      if(!original)original=state.fireseeds[0].sf1
      else assert.equal(state.fireseeds[0].sf1,original)
      assert.equal(Object.keys(catalog.breed_slots).length,12)
      if(lang==='en'){
        const data=JSON.stringify(catalog)
        if(/\p{Script=Han}/u.test(data))issues.push(['catalog',data.match(/[\p{Script=Han}]+/gu).slice(0,8)])
      }
      await dialog.waitFor()
      for(const width of widths)await layout('intro',lang,width,lang==='en')
      if(lang==='en')assert.equal((await send('tutorial_done','finish-tutorial')).tutorial,true)
      else await close()
      assert.equal(state.prices.daily_free,1)
      assert.equal(state.prices.hourly_cap,1.2)
      if(lang==='en'){
        const body=await $('#bd-workbench').innerText()
        assert.match(body,/Erwin Ruby/)
        assert.match(body,/Pauline Snow/)
        assert.match(body,/1.2\/h/)
        assert.doesNotMatch(body,/undefined|Generation\d/)
      }
      for(const [pool,count,price] of [['normal',5,1000],['normal',10,2000],['deep',5,135],['deep',10,240]]){
        const label=await button('gacha','[data-count="'+count+'"][data-pool="'+pool+'"]').innerText()
        assert.ok(label.includes(String(price)),label)
      }
      await $('#bd-city-img').evaluate(i=>i.decode())
      assert.equal(await $('.bd-cell-poly').count(),9)
      for(const key of ['gacha','city','fireseeds','rewards']){
        await tab(key)
        for(const width of widths)await layout(key,lang,width,lang==='en'&&[1440,393].includes(width))
      }
      log([lang,'tabs',issues.length])
    }
    await tab('gacha')
    const free=await send('gacha',()=>button('gacha','[data-count="1"][data-pool="normal"]').click())
    assert.equal(free.free_pulls_left,0)
    assert.equal(free.budget,240)
    assert.equal(free.pulled.length,1)
    assert.equal(free.fireseeds.length,2)
    assert.equal(free.buildings.length,3)
    const {building_id:bid,fireseed_id:fid}=free.pulled[0]
    await close()
    // Deliver a real paid draw to the server and discard its first reply.
    // The browser must retry with the same receipt, not buy another bundle.
    const seen=[]
    let accepted
    const lostReply=async route=>{
      const req=route.request()
      if(req.method()!=='POST'||req.postDataJSON().action!=='gacha')return route.continue()
      seen.push(req.headers()['x-dts-request'])
      if(seen.length>1)return route.continue()
      const response=await route.fetch()
      assert.equal(response.status(),200)
      accepted=(await response.json()).state
      await route.abort('connectionreset')
    }
    await page.route('**/build.php',lostReply)
    const paid=await send('gacha',()=>button('gacha','[data-count="10"][data-pool="deep"]').click())
    await page.unroute('**/build.php',lostReply)
    assert.equal(seen.length,2)
    assert.match(seen[0],/^[a-f0-9]{32}$/)
    assert.equal(seen[0],seen[1])
    assert.deepEqual(paid,accepted)
    // Ten deep drills cost 80% of 10×30. Achievement 663 pays 50 once.
    const firstSSR=paid.fireseeds.some(f=>f.rarity==='SSR')&&!free.fireseeds.some(f=>f.rarity==='SSR')
    assert.equal(paid.credits2,free.credits2-240+(firstSSR?50:0))
    assert.equal(paid.buildings.length,13)
    assert.equal(paid.fireseeds.length,12)
    assert.equal(paid.pulled.length,10)
    assert.ok(paid.fireseeds.slice(2).some(f=>f.rarity.includes('SR')))
    log(['drills',paid.credits2,paid.pulled.length])
    for(const width of widths)await layout('pull','en',width,true)
    await close()
    await tab('city')
    await button('start-place','[data-bid="'+bid+'"]').click()
    const place=await send('place_building',()=>$('.bd-cell-poly[data-r="0"][data-c="0"]').click())
    assert.equal(place.buildings.find(b=>b.id===bid).row,0)
    await $('#bd-assign-select').selectOption(String(fid))
    const staffed=await send('assign_fireseed','assign-fs')
    assert.deepEqual(staffed.buildings.find(b=>b.id===bid).fireseeds,[fid])
    assert.equal(staffed.fireseeds.find(f=>f.id===fid).building_id,bid)
    assert.notEqual(staffed.city_image,paid.city_image)
    for(const width of widths)await layout('staffed','en',width,width===393||width===1440)
    await tab('fireseeds')
    await button('inspect-fs','[data-fid="'+fid+'"]').last().click()
    await $('#bd-modal-memo').fill('Azure Iris')
    const noted=await send('memo_fireseed','save-memo')
    assert.equal(noted.fireseeds.find(f=>f.id===fid).memo,'Azure Iris')
    const named=await send('set_secretary','set-sec')
    assert.equal(named.secretary_fid,fid)
    const fs=named.fireseeds.find(f=>f.id===fid)
    assert.equal(await $('#bd-dialog a[href*="#look="]').first().getAttribute('href'),'/studio/#look='+fs.sf1)
    for(const width of widths)await layout('assistant','en',width,true)
    await close()
    const breed=named.fireseeds.filter(f=>f.id!==fid&&f.id!==1)
    const parent=breed.find(a=>breed.some(b=>a.id!==b.id&&a.rarity===b.rarity))
    const other=breed.find(b=>parent.id!==b.id&&parent.rarity===b.rarity)
    await $('#bd-breed-a').selectOption(String(parent.id))
    await $('#bd-breed-b').selectOption(String(other.id))
    await $('[data-breed-slot="hair"]').check()
    for(const width of widths)await layout('parent','en',width,width===393)
    const bred=await send('breed_fireseeds','do-breed')
    const kid=bred.fireseeds.find(f=>f.id===bred.child_id)
    assert.ok(kid)
    assert.equal(kid.gen,2)
    assert.equal(bred.fireseeds.length,11)
    assert.equal(bred.budget,240)
    assert.ok(!bred.fireseeds.some(f=>f.id===parent.id||f.id===other.id))
    assert.equal(decodeLook(kid.sf1).hair,decodeLook(parent.sf1).hair)
    log(['bred',kid.rarity,kid.gen])
    await close()
    const {state:loaded}=await reset('zh-Hant')
    assert.equal(loaded.credits2,bred.credits2)
    assert.equal(loaded.fireseeds.find(f=>f.id===fid).memo,'Azure Iris')
    assert.equal(loaded.fireseeds.find(f=>f.id===kid.id).sf1,kid.sf1)
    assert.equal(loaded.secretary_fid,fid)
    assert.equal(loaded.fireseeds.find(f=>f.id===fid).building_id,bid)
    await $('#bd-city-img').evaluate(i=>i.decode())
    log(['reloaded',loaded.fireseeds.length,issues])
    assert.deepEqual(issues,[])
  }catch(e){if(issues.length)log(issues.slice(0,15));throw e}
  finally{await browser.close()}
}
