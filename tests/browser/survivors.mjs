import assert from 'node:assert/strict'
import {withPlayer} from './player.mjs'
import path from 'node:path'

const locales=['en','zh-Hans','zh-Hant']
const layouts={universal:1440,classic:1170,nouveau:812,mobile:320}
export const survivorPanel=options=>withPlayer(options,'survivors',async({world,page,p,$,base,issues,log,shots})=>{
  const [sid,stock]=await world.store.turn(({view})=>{
    view.write("UPDATE bra_users SET credits2=9000 WHERE username='Player'")
    view.write("UPDATE bra_users SET motto='We will see this through together.' WHERE username='Player'")
    const item=view.read("SELECT sid,num FROM bra_shopitem WHERE item='⟦i01930⟧' AND price=13 AND area=0 AND num>5 LIMIT 1")[0]
    return [String(item.sid),item.num]
  })
  let orders=0,staked=0,screens=0
  page.on('request',req=>{
    if(req.url()===base+'/command.php')issues.push('Survivors sent an unrelated game command')
  })
  const press=async(select)=>{
    const [response]=await Promise.all([
      page.waitForResponse(r=>r.request().method()==='POST'&&r.url()===base+'/alive.php'),
      $(select).click()
    ])
    assert.equal(response.status(),200)
    await response.finished()
    await page.waitForFunction(()=>!document.forms.alive.inert)
    assert.equal((await $(select).count()),1)
  }
  const check=async(skin,lang,phase)=>{
    const info=await page.evaluate(()=>{
      const view=document.querySelector('#aliveinfo')
      const row=document.querySelector('#alivelist tr.b3')
      const bad=[...view.querySelectorAll('select,input[type=button],input[type=text],button,#gb-details,#gbinfo,#support-pool,td,#gb-total')].filter(e=>{
        const r=e.getBoundingClientRect()
        return r.width>0&&r.height>0&&(r.left<-1||r.right>innerWidth+1)
      }).map(e=>[e.name||e.id||e.dataset.column||e.tagName,e.getBoundingClientRect().right]).slice(0,5)
      if(row&&row.scrollWidth>row.clientWidth+1&&getComputedStyle(row).display==='grid')bad.push(['row',row.scrollWidth,row.clientWidth])
      const english=view.innerText.replace(/[\s\n]+/g,' ').match(/.{0,18}[\p{Script=Han}⟪⟦⟬].{0,30}/u)?.[0]
      const outside=document.documentElement.scrollWidth<=innerWidth+1?[]:[...document.querySelectorAll('body *')].filter(e=>e.getBoundingClientRect().right>innerWidth+1).slice(0,6).map(e=>[e.id||e.className||e.tagName,e.getBoundingClientRect().right])
      return {width:document.documentElement.scrollWidth,bad,outside,english,cells:row?.cells.length,labels:[...(row?.cells??[])].filter(c=>c.dataset.column).length,
        extra:row?.innerText.replace(/\s+/g,' ').slice(0,135),pool:document.querySelector('#support-pool')?.innerText}
    })
    log(skin,lang,phase,info,issues.slice(0,3))
    assert.equal(info.cells,13)
    assert.equal(info.labels,13)
    if(lang==='en')assert.equal(info.english,undefined)
    assert.deepEqual(info.bad,[])
    assert.ok(info.width<=layouts[skin]+1)
    assert.match(info.extra,/Player/)
    assert.doesNotMatch(info.extra,/[⟪⟦⟬]/)
    screens++
  }
  for(const [skin,width] of Object.entries(layouts))for(const lang of locales){
    await page.context().addCookies([{name:'buffalo.skin',value:skin,url:base},{name:'buffalo.lang',value:lang,url:base}])
    await page.setViewportSize({width,height:width>=980?941:833})
    await page.goto('/alive.php',{waitUntil:'load'})
    await $('[name=bet]').selectOption(String(p.pid))
    await $('#gbid').selectOption(sid)
    assert.equal(await $('#gbid').isEnabled(),true)
    await $('#gbinum').fill('2')
    assert.match(await $('#gb-total').innerText(),/13/)
    if(lang==='en')assert.match(await $('#gb-details').innerText(),/Mineral Water.*7 Qiegao.*in stock/)
    await check(skin,lang,'quote')
    if(lang==='en'){
      await press('[data-list=all]')
      assert.equal(await $('[name=bet]').inputValue(),String(p.pid))
      assert.equal(await $('#gbid').inputValue(),sid)
      assert.equal(await $('#gbinum').inputValue(),'2')
      assert.equal(await $('[data-list=all]').getAttribute('aria-pressed'),'true')
      await press('[data-action=gsponsor]')
      if(!orders){
        orders++
        assert.match(await $('#gbinfo').innerText(),/spent 13.*Mineral Water/)
        assert.match(await $('#gbinfo').innerText(),/in transit/)
      }else assert.match(await $('#gbinfo').innerText(),/courier is still out/)
      assert.match(await $('#gb-details').innerText(),new RegExp((stock-2)+' in stock'))
      assert.equal(await $('#credits2').innerText(),String(8987-staked))
    }
    await $('[name=wager]').fill('11')
    await press('[data-action=gamble]')
    staked+=11
    assert.equal(await $('#credits2').innerText(),String(8987-staked))
    assert.match(await $('#support-pool').innerText(),new RegExp(String(staked)))
    const stats=await $('#alivelist tr.b3 td').allInnerTexts()
    assert.deepEqual(stats.slice(-2).map(s=>s.trim()),['1',String(staked)])
    if(lang==='en'){
      assert.match(await $('#gbinfo').innerText(),new RegExp('total bet on Player is '+staked+' Qiegao'))
      assert.equal(await $('[data-action=gamble]').inputValue(),'Add')
      await page.screenshot({path:path.join(shots,'survivors-'+skin+'.png'),fullPage:true})
    }
    await check(skin,lang,'posted')
    if(lang==='zh-Hant'){
      await press('[data-list=last]')
      assert.equal(await $('[data-list=last]').getAttribute('aria-pressed'),'true')
    }
  }
  const [order,wager]=await world.store.turn(({view})=>[
    view.read('SELECT COUNT(*) AS n FROM bra_newsinfo WHERE news=?','gpost')[0].n,
    view.read('SELECT wager FROM bra_gambling WHERE uid=(SELECT uid FROM bra_users WHERE username=?)','Player')[0].wager
  ])
  assert.equal(order,1)
  assert.equal(wager,132)
  return {screens,order,wager}
})
