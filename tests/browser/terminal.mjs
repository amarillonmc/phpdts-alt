import assert from 'node:assert/strict'
import path from 'node:path'
import {withPlayer} from './player.mjs'
import {token} from '../integration/solo.mjs'

const settings=[['universal',1440,'en'],['classic',1220,'en'],['nouveau',1100,'zh-Hans'],['nouveau',1440,'en'],
  ['mobile',393,'zh-Hant'],['universal',320,'en'],['classic',393,'en']]
export const fieldTerminal=options=>withPlayer(options,'terminal',async({world,page,p,$,act,loadGame,log,shots})=>{
  page.setDefaultTimeout(15500)
  const turn=fn=>world.store.turn(({view})=>fn(view))
  const vars=async()=>JSON.parse((await turn(view=>view.read('SELECT gamevars FROM bra_game WHERE groomid=0')[0])).gamevars)
  const current=await vars()
  await turn(view=>{
    view.write('UPDATE bra_players SET clbpara=?,horizon=0 WHERE pid=?',JSON.stringify({...JSON.parse(p.clbpara),console:1}),p.pid)
    view.write("INSERT INTO bra_mapitem (itm,itmk,itme,itms,pls) VALUES(?,'ER',1,'1',?)",token('i00976'),p.pls)
  })
  const terminal=$('#terminal'),form=$('#consle_search'),main=$('#main')
  const go=async()=>{
    await $('#gamecmd [name=sp_terminal]').click()
    await terminal.waitFor()
  }
  const problems=[]
  let requests=0
  page.on('request',req=>{if(new URL(req.url()).pathname==='/v1/terminal')requests++})
  const inspect=async(tag,widget,skin,width,lang)=>{
    const info=await widget.evaluate((el)=>{
      const r=el.getBoundingClientRect()
      const wide=[]
      const selectable='select,input:not([type=hidden]),.dangerbutton'
      for(const field of el.querySelectorAll(selectable)){
        const rect=field.getBoundingClientRect()
        if(!rect.width)continue
        if(rect.right>Math.min(innerWidth,r.right)+3||rect.left<Math.max(0,r.left)-3||
           field.type==='button'&&field.scrollWidth>field.clientWidth+3)
          wide.push([field.id||field.value||field.className,Math.round(rect.left),Math.round(rect.right),field.scrollWidth-field.clientWidth])
      }
      return {page:document.documentElement.scrollWidth-innerWidth,overflow:el.scrollWidth-el.clientWidth,
        visible:Math.round(r.width),wide:wide.slice(0,4),cn:/\p{Script=Han}/u.test(el.innerText)}
    })
    log('terminal',skin,width,lang,tag,info)
    if(info.wide.length||info.page>4||info.overflow>3||!info.visible||lang==='en'&&info.cn)
      problems.push([skin,width,lang,tag,info])
  }
  for(const [skin,width,lang]of settings){
    await turn(view=>view.write('UPDATE bra_game SET weather=0,gamevars=? WHERE groomid=0',
      JSON.stringify({...current,api:3,apis:3})))
    await loadGame(skin,lang,width)
    const snap=async tag=>{
      if(skin==='universal'||skin==='nouveau'||width===393)
        await page.screenshot({path:path.join(shots,'terminal-'+skin+'-'+width+'-'+tag+'.png')})
    }
    const before=requests
    await go()
    assert.equal(requests,before)
    await inspect('panel',terminal,skin,width,lang)
    const map=terminal.locator('.terminal-chart,.mb-terminal-map-wrap')
    assert.ok(await map.locator('td.map2 a').count()>30)
    assert.equal(await map.locator('td.map2').count(),100)
    const overlap=await map.evaluate(el=>{
      const controls=el.parentElement.querySelector('.terminal-options,.mb-terminal-console')
      const a=el.getBoundingClientRect(),b=controls.getBoundingClientRect()
      return Math.min(a.right,b.right)-Math.max(a.left,b.left)>1&&Math.min(a.bottom,b.bottom)-Math.max(a.top,b.top)>1
    })
    if(overlap)problems.push([skin,width,'map overlap'])
    await snap('panel')
    const find=terminal.locator('input[onclick*="consle_search"]')
    await find.click()
    await form.waitFor()
    await inspect('find',form,skin,width,lang)
    const name=world.catalog.render(token('i00976'),lang)
    await page.waitForFunction(label=>Array.from(document.querySelectorAll('#terminal-suggestions option')).some(el=>el.value===label),name)
    assert.equal(requests,before+1)
    await form.locator('#csearch0').check()
    assert.ok(await form.locator('#cstype').isHidden())
    await form.locator('[name=csnm]').fill(name)
    await snap('find')
    const res=await act('consle_search',()=>form.locator('input[type=button][name=submit]').click())
    assert.equal(new URLSearchParams(res.request().postData()).get('csnm'),name)
    assert.equal((await vars()).api,2)
    await $('#log').getByText(name,{exact:false}).first().waitFor()
    await go()
    if(skin==='universal'){
      await find.click()
      await form.waitFor()
      await form.locator('[name=csnm]').focus()
      assert.equal(requests,before+1)
      await page.keyboard.press('Escape')
      await form.waitFor({state:'hidden'})
      await go()
    }
    await act('consle_wthchange',()=>terminal.locator('#cwth').selectOption('7'))
    assert.equal((await vars()).api,1)
    await go()
    await act('consle_radar',()=>terminal.locator('input[onclick*="consle_radar"]').click())
    const table=main.locator('table:has(.nttx)').first()
    await table.waitFor({state:'attached'})
    log('radar',skin,width,await table.isVisible(),await table.locator('tr').count())
    const pane=main.locator('.radar-grid')
    await pane.waitFor()
    await page.waitForFunction(()=>document.querySelector('.radar-grid')?.style.getPropertyValue('--scan-inset'))
    await snap('result')
    assert.equal((await vars()).api,1)
    assert.ok(await table.locator('tr').count()>30)
    await inspect('results',main.locator('.field-radar'),skin,width,lang)
    const pinned=await pane.evaluate(async el=>{
      const x=el.querySelector('tr:last-child td')
      const y=el.querySelector('tr:first-child td:last-child')
      const before=el.getBoundingClientRect()
      el.scrollTop=el.scrollHeight
      el.scrollLeft=el.scrollWidth
      await new Promise(resolve=>requestAnimationFrame(resolve))
      const [a,b]=[x.getBoundingClientRect(),y.getBoundingClientRect()]
      const overlays=[.15,.85].flatMap(x=>[.02,.52,.9].map(y=>
        document.elementFromPoint(before.x+before.width*x,before.y+before.height*y)))
        .filter(node=>!el.contains(node))
      return [Math.round(a.x-before.x),Math.round(b.y-before.y),!overlays.length,overlays.map(n=>n?.className)]
    })
    log('pin',pinned)
    if(Math.abs(pinned[0])>3||Math.abs(pinned[1])>3||!pinned[2])problems.push([skin,width,'pin',pinned])
    await act('menu',()=>$('#gamecmd #zz').click())
    await table.waitFor({state:'detached'})
  }
  assert.deepEqual(problems,[])
})
