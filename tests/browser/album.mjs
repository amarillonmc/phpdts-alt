import assert from 'node:assert/strict'
import {chromium} from '@playwright/test'
import path from 'node:path'
import fs from 'node:fs'

export function seedAlbum({view}){
  const progress={
    16:{l:3,v:180},17:{l:2,v:10},29:{l:3,v:999999},69:{l:2,v:0},205:{l:1,v:1234567},208:{l:2,v:['nurse','jc','fan']},
    611:{l:2,v:63324},630:{l:1,v:1},659:{l:1,v:1},661:{l:1,v:1},672:{l:1,v:1}
  }
  const stand={items:{rook:{count:7,first:17,time:1612345678,mode:2},bishop:{count:1},knight:{count:3}},slots:[]}
  view.write('UPDATE bra_users SET credits2=9000,achrev=?,showcase=? WHERE uid=1',JSON.stringify(progress),JSON.stringify(stand))
}

export async function inspectAlbum({base,executablePath,password,username,shots,log=()=>{}}){
  assert.equal(new URL(base).hostname,'127.0.0.1')
  const browser=await chromium.launch({executablePath,headless:true,args:['--disable-background-networking','--disable-sync','--no-default-browser-check']})
  const issues=[],art=[]
  async function surface(){
    const page=await browser.newPage({baseURL:base,locale:'en-US',viewport:{width:1440,height:940},reducedMotion:'reduce'})
    page.setDefaultTimeout(7500)
    page.on('dialog',d=>d.accept())
    page.on('pageerror',e=>issues.push(e.message.slice(0,160)))
    page.on('response',r=>{
      if(r.status()>=400)issues.push([r.status(),r.url().slice(0,140)])
      if(r.url().includes('img/showcase/'))art.push(r.url().split('/').at(-1).split('?')[0])
    })
    await page.route('**/*',route=>{
      const url=route.request().url()
      if(url.startsWith(base+'/')||/^(?:data|blob):/.test(url))return route.continue()
      issues.push('offsite '+new URL(url).hostname)
      return route.abort()
    })
    return page
  }
  const page=await surface()
  const $=sel=>page.locator(sel)
  const data=async(p=page)=>JSON.parse(await p.locator('#showcase-data').textContent())
  const album='/user_profile.php'
  const shot=async label=>{if(shots)await page.screenshot({path:path.join(shots,'album-'+label+'.png')})}
  const submit=async sel=>{
    const [rep]=await Promise.all([page.waitForResponse(r=>r.request().method()==='POST'&&r.url().endsWith(album)),$(sel).click()])
    assert.equal(rep.status(),303,sel+' response '+rep.status())
    await page.waitForLoadState()
  }
  const prefs=(p,lang)=>p.context().addCookies([{url:base,name:'buffalo.skin',value:'universal'},{url:base,name:'buffalo.lang',value:lang}])
  try{
    assert.equal((await page.request.post('/login.php',{form:{username,password},headers:{Origin:base}})).status(),200)
    await prefs(page,'en')
    await page.goto(album)
    const pre=await data()
    assert.equal(pre.owner.balance,9000)
    assert.equal(pre.slots.length,0)
    assert.equal(pre.items.rook.tier,3)
    assert.equal(pre.items.bishop.tier,1)
    assert.equal(pre.items.knight.tier,2)
    assert.equal(await $('.ac-claim .ac-action').count(),1)
    await submit('.ac-claim .ac-action')
    await $('.ac-board').waitFor()
    assert.equal(await $('.ac-board .ac-cell').count(),9)
    assert.equal(await $('.ac-lines .ac-line').count(),8)
    assert.equal(await $('.ac-claim').count(),0)
    await shot('daily')
    await $('[data-arrange]').click()
    await $('.sc-edit[open]').waitFor()
    await shot('before-buy')
    await submit('dialog [data-buy]')
    await $('.sc-edit[open]').waitFor()
    const paid=await data()
    assert.deepEqual(paid.slots,[''])
    assert.equal(paid.owner.balance,pre.owner.balance-paid.owner.price)
    assert.ok(paid.owner.price>0)
    await $('.sc-edit [data-place="rook"]').click()
    await submit('dialog [data-save]')
    await $('#showcase [data-inspect="rook"]').waitFor()
    const state=await data()
    assert.deepEqual(state.slots,['rook'])
    assert.equal(state.owner.balance,paid.owner.balance)
    log('slot',state.owner.price,state.items.rook.name,state.items.rook.history)
    await $('#showcase [data-inspect="rook"]').click()
    await $('.sc-detail[open]').waitFor()
    await page.waitForFunction(()=>document.querySelector('.sc-detail [data-play]')?.offsetWidth||
      document.querySelector('.sc-detail img')?.src.includes('/rook.webp'))
    if(await $('.sc-detail [data-still]').isVisible()){
      await $('.sc-detail [data-play]').click()
      await $('.sc-detail [data-reset]').click()
      await $('.sc-detail [data-still]').click()
      assert.ok(await $('.sc-detail img').isVisible())
      await $('.sc-detail [data-still]').click()
      assert.ok(await $('.sc-detail canvas').isVisible())
    }
    await shot('inspect')
    log('art',Array.from(new Set(art)).join(' '))
    await $('.sc-detail .sc-close').click()
    await $('[data-fold]').click()
    await $('[data-expand]').click()
    const visitor=await surface()
    await prefs(visitor,'en')
    await visitor.goto(album+'?playerID='+encodeURIComponent(username))
    const publicView=await data(visitor)
    assert.equal(publicView.owner,undefined)
    assert.deepEqual(publicView.slots,['rook'])
    assert.deepEqual(Object.keys(publicView.items),['rook'])
    assert.equal(await visitor.locator('[data-arrange],.ac-claim').count(),0)
    await visitor.close()
    let count
    for(const lang of ['en','zh-Hans','zh-Hant']){
      await prefs(page,lang)
      await page.goto(album)
      await $('#showcase [data-inspect="rook"]').waitFor()
      assert.deepEqual((await data()).slots,['rook'])
      const names=await $('.ac-tab').evaluateAll(nodes=>nodes.map(el=>el.dataset.tab))
      const cards=await $('.ac-card').count()
      if(!count)count=cards
      assert.equal(cards,count)
      assert.ok(names.includes('daily')&&names.includes('raid')&&names.includes('end')&&names.includes('lifetime'))
      for(const tab of names){
        await $('.ac-tab[data-tab="'+tab+'"]').click()
        const root=$('[data-page="'+tab+'"]')
        assert.ok(await root.isVisible(),tab)
        if(tab!=='daily'){
          const all=await root.locator('.ac-card').count()
          const keep=await root.locator('.ac-card.is-done').count()
          await root.locator('[data-filter=done]').click()
          assert.equal(await root.locator('.ac-card:visible').count(),keep)
          if(keep){
            const one=root.locator('.ac-card.is-done').first()
            await one.press('Enter')
            assert.equal(await one.getAttribute('aria-pressed'),'true')
            await one.press('Space')
            assert.equal(await one.getAttribute('aria-pressed'),'false')
          }
          await root.locator('[data-filter=locked]').click()
          assert.equal(await root.locator('.ac-card:visible').count(),all-keep)
          await root.locator('[data-filter=all]').click()
        }
      }
      const text=await $('#ach-album').evaluate(el=>{
        const copy=el.cloneNode(true)
        copy.querySelectorAll('script,style,input').forEach(x=>x.remove())
        return copy.textContent
      })
      assert.doesNotMatch(text,/[⟪⟫⟦⟧]/)
      if(lang==='en'){
        if(shots)fs.writeFileSync(path.join(shots,'album-copy.txt'),text.split(/\s*\n\s*/g).filter(Boolean).join('\n'))
        const han=text.match(/[\p{Script=Han}]+/gu)
        if(han)issues.push(['Han',han.slice(0,12)])
        assert.doesNotMatch(text,/\b1 times\b|[、]/)
        assert.match(text,/Defeat Crimson once/)
        assert.match(text,/Student Nurse, Good Character!, Legacy of Fantasy/)
        assert.match(text,/0\.16/)
        assert.match(text,/RP ≥ 150/)
        assert.match(text,/1234567|1,234,567/)
      }
      for(const width of [1440,840,393,320]){
        await page.setViewportSize({width,height:width>=980?935:820})
        const over=await page.evaluate(()=>{
          const doc=document.documentElement
          const panels=Array.from(document.querySelectorAll('.ac-paper [data-page]'))
          const last=panels.find(p=>!p.hidden)
          const res=[]
          for(const panel of panels)panel.hidden=false
          const widthIssue=doc.scrollWidth-doc.clientWidth
          if(widthIssue>1)res.push(['page',widthIssue])
          for(const el of document.querySelectorAll('.ac-face,.ac-name strong,.ac-desc,.ac-tab,.ac-filter,.sc-actions button,.ac-reward,.ac-line')){
            if(el.offsetWidth<1||el.offsetHeight<1)continue
            const s=getComputedStyle(el)
            if(el.scrollWidth>el.clientWidth+3||el.scrollHeight>el.clientHeight+3&&s.overflowY==='hidden')
              res.push([el.className,el.textContent.trim().slice(0,35),el.scrollWidth-el.clientWidth,el.scrollHeight-el.clientHeight])
          }
          for(const panel of panels)panel.hidden=panel!==last
          return res
        })
        if(over.length)issues.push([lang,width,over.length,over.slice(0,4)])
        if(lang==='en'){
          await $('[data-tab="raid"]').click()
          await $('[data-page=raid]').scrollIntoViewIfNeeded()
          await shot('raid-'+width)
          await $('[data-tab="daily"]').click()
          await $('[data-page=daily]').scrollIntoViewIfNeeded()
          await shot('daily-'+width)
        }
      }
      log('album',lang,cards,names.length)
    }
    log('issues',JSON.stringify(issues.slice(0,14)))
    assert.deepEqual(issues,[])
    return {cards:count,daily:9,publicSlots:1}
  }catch(error){
    log('page',new URL(page.url()).pathname,await $('body').innerText({timeout:1500}).then(t=>t.slice(0,174)).catch(()=>''),issues.slice(0,3))
    await shot('error').catch(()=>{})
    throw error
  }finally{await browser.close()}
}
