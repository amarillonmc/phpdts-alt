import {withPlayer} from './player.mjs'
import assert from 'node:assert/strict'
import path from 'node:path'

const samples=[['universal','en',320],['classic','zh-Hans',393],['nouveau','zh-Hant',840],['mobile','en',393]]
export const touchHints=config=>withPlayer({...config,touch:true},'hints',async({page,$,p,base,world,act,loadGame,log,shots})=>{
  const cdp=await page.context().newCDPSession(page)
  const tip=$('#bf-hint:popover-open')
  const posts=[]
  page.setDefaultTimeout(15500)
  page.setDefaultNavigationTimeout(46000)
  page.on('request',req=>{
    if(req.url()===base+'/command.php'&&req.method()==='POST')posts.push(new URLSearchParams(req.postData()).get('command'))
  })
  const check=async(text,width)=>{
    await tip.waitFor()
    assert.equal((await tip.textContent()).trim(),text.trim())
    const b=await tip.boundingBox()
    const viewport=await tip.evaluate(el=>({width:innerWidth,height:innerHeight,root:document.documentElement.clientHeight,
      top:el.style.top,max:el.style.maxHeight,mode:document.compatMode,zoom:getComputedStyle(el).zoom}))
    assert.ok(parseFloat(viewport.max)<=viewport.height*.65+.1,JSON.stringify(viewport))
    assert.ok(b&&b.x>=0&&b.x+b.width<=width&&b.y>=0&&b.y+b.height<=page.viewportSize().height,JSON.stringify({b,viewport}))
    const data=await tip.evaluate(el=>[el.scrollHeight,el.clientHeight,el.scrollWidth-el.clientWidth])
    assert.equal(data[2],0)
    assert.equal(await $('#mb-tooltip-toast:not([hidden])').count(),0)
    return data
  }
  await world.store.turn(({view})=>view.write('UPDATE bra_players SET club=11,pls=1,pgroup=0 WHERE pid=?',p.pid))
  for(const [skin,lang,width] of samples){
    await loadGame(skin,lang,width)
    await page.waitForFunction(()=>window.refchat!=null)
    const control=$('#gamecmd [name=itemmerge]').first()
    await control.evaluate(el=>el.scrollIntoView({behavior:'instant',block:'center',inline:'nearest'}))
    await page.waitForFunction(()=>document.fonts.status==='loaded')
    const label=await control.evaluate(b=>b.closest('[tooltip]')?.getAttribute('tooltip'))
    assert.ok(label,skin+' item description')
    const b=await control.boundingBox()
    const point={x:b.x+b.width/2,y:b.y+b.height/2}
    const hit=await page.evaluate(({x,y})=>document.elementFromPoint(x,y)?.name,point)
    assert.equal(hit,'itemmerge',skin+' button reachable')
    const before=posts.length
    log(skin,lang,label,'hold')
    await cdp.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[point]})
    try{await tip.waitFor({timeout:6200})}
    finally{await cdp.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]})}
    await check(label,width)
    assert.equal(posts.length,before)
    assert.equal(await control.isDisabled(),false)
    await page.screenshot({path:path.join(shots,'hints-'+skin+'.png')})
    await page.keyboard.press('Escape')
    await tip.waitFor({state:'hidden'})
    await act('itemmerge',()=>control.tap())
    await $('#gamecmd [name=merge1]').waitFor({state:'attached'})
    assert.equal(posts.length,before+1)
    log(skin,'tap ok')
    await page.goto('/help.php#guide-19',{waitUntil:'load'})
    const host=$('[data-test-overlong-hint]')
    const note=await page.evaluate(()=>{
      const tips=Array.from(document.querySelectorAll('.help-body td.b3>span[tooltip]'))
        .filter(el=>!el.closest('a,button,dialog,[onclick]')&&el.offsetWidth)
      const rows=x=>x.getAttribute('tooltip').trim().split(/[\r\n]+/).length
      tips.sort((a,b)=>rows(b)-rows(a)||b.getAttribute('tooltip').length-a.getAttribute('tooltip').length)
      const node=tips[0]
      if(!node)return ''
      node.dataset.testOverlongHint='1'
      node.scrollIntoView({block:'center',inline:'center'})
      return node.getAttribute('tooltip')
    })
    log(skin,'source',note.length,note.split(/[\n\r]+/).length)
    assert.ok(note.trim().split(/[\n\r]+/).length>=18,'long ingredient-source list')
    await host.tap()
    const [full,shown]=await check(note,width)
    if(width===320)assert.ok(full>shown)
    assert.ok(shown<=page.viewportSize().height*.65+1)
    if(full>shown){
      await tip.evaluate(el=>{el.scrollTop=el.scrollHeight})
      assert.ok(await tip.evaluate(el=>el.scrollTop>0))
    }
    log(skin,'long hint',full,shown)
    await page.keyboard.press('Escape')
    assert.equal(await tip.count(),0)
  }
  await loadGame('universal','en',1400)
  const command=$('#gamecmd [name=itemmerge]')
  await command.focus()
  await page.keyboard.press('Shift+Tab')
  await page.keyboard.press('Tab')
  assert.equal(await command.evaluate(el=>el===document.activeElement),true)
  await check(await command.evaluate(b=>b.closest('[tooltip]').getAttribute('tooltip')),1400)
  await page.keyboard.press('Escape')
  await tip.waitFor({state:'hidden'})
  await command.hover()
  await tip.waitFor()
  await page.mouse.move(2,2)
  await tip.waitFor({state:'hidden'})
  assert.deepEqual(posts,samples.map(()=>'itemmain'))
  log('commands',posts)
})
