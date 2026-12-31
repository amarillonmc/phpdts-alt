import assert from 'node:assert/strict'
import path from 'node:path'
import {withPlayer} from './player.mjs'
import {inventory,token} from '../integration/solo.mjs'

const settings=[['universal',1440,'en'],['classic',1220,'zh-Hans'],['nouveau',1050,'en'],['mobile',393,'zh-Hant'],['universal',320,'en']]
const onboard=async({page,base,username,password})=>{
  const post=async(path,form)=>{
    const res=await page.request.post(path,{form,headers:{Origin:base}})
    assert.ok(res.ok())
  }
  await post('/login.php',{username,password})
  await post('/valid.php',{mode:'enter',race:'0',club:'0',gender:'m',icon:'1',nick:'0',motto:'',killmsg:'',lastword:'',llm_assist:'1'})
  await post('/command.php',{mode:'command',command:'end_dialogue'})
}

export const assistPanel=config=>withPlayer({...config,onboard},'assists',async({world,page,p,player,$,act,loadGame,log,shots})=>{
  const name=(key,lang='en')=>world.catalog.title(lang,key)
  const panel=$('#gamecmd .wheelchair-panel')
  const field=key=>panel.locator('[name="'+key+'"]')
  const action=command=>panel.locator('button[onclick*="'+command+'"]')
  const opts=inventory({
    1:[token('i02044'),'Y',1,'1',''],2:[token('i02180'),'Y',1,'1',''],
    3:[token('i00547'),'WD',16,'3','Z'],4:[token('i00463'),'A',40,'1','']
  })
  await world.store.turn(({view})=>view.write(
    'UPDATE bra_players SET '+Object.keys(opts).map(k=>k+'=?').join(',')+' WHERE pid=?',...Object.values(opts),p.pid))
  page.setDefaultTimeout(18000)
  let steps=0
  const press=async(command,control)=>{
    await page.waitForFunction(()=>!window.lastRun||Date.now()-window.lastRun>window.delay+40)
    const result=await act(command,()=>control.click())
    await page.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))))
    const data=new URLSearchParams(result.request().postData())
    const body=await result.json()
    log(++steps,command,data.getAll('command').at(-1)?.slice(0,20),body.assist?.penaltyDivisor)
    assert.equal(body.assist.penaltyDivisor,32)
    assert.doesNotMatch(await panel.innerText(),/[⟦⟧⟬⟭⟪⟫]/)
    return data
  }
  const wc=cmd=>press(cmd,action(cmd))
  const state=async()=>JSON.parse((await player()).clbpara).wheelchair
  const recipeButtons=$('#log button[onclick*="wc_route_pick_"]')
  const target='i01569'
  const first=async()=>{
    await page.waitForFunction(()=>window.refchat!=null)
    await panel.waitFor()
  }
  await loadGame('universal','en',1440)
  await first()
  await field('wc_target').fill(name('i00405'))
  await wc('wc_route_find')
  assert.equal(await recipeButtons.count(),0)
  await field('wc_target').fill('emErALd cuB')
  const req=await wc('wc_route_find')
  assert.equal(req.get('wc_target'),'emErALd cuB')
  await recipeButtons.first().waitFor()
  assert.equal(await recipeButtons.count(),2)
  await press('wc_route_pick_',recipeButtons.first())
  const recipe=(await state()).recipe
  assert.ok(recipe)
  assert.equal(await field('wc_target').inputValue(),name(target))
  await Promise.all([page.waitForEvent('load'),$('.bf-prefs select[name=language]').selectOption('zh-Hant')])
  await first()
  assert.equal(await field('wc_target').inputValue(),name(target,'zh-Hant'))
  assert.equal((await state()).recipe,recipe)
  const issues=[]
  for(const [skin,width,language] of settings){
    await loadGame(skin,language,width)
    await first()
    assert.equal(await field('wc_target').inputValue(),name(target,language))
    for(const key of ['wc_target','wc_hunt_kind','wc_hunt_target']){
      assert.ok(await field(key).getAttribute('aria-label'))
    }
    const pathList=panel.locator('details').nth(1)
    await pathList.locator('summary').click()
    assert.ok((await pathList.innerText()).includes(name(target,language)))
    await panel.locator('details').last().locator('summary').click()
    const content=await panel.innerText()
    if(language==='en')assert.doesNotMatch(content,/\p{Script=Han}/u)
    const bounds=await panel.evaluate(el=>{
      const over=node=>Math.max(0,node.scrollWidth-node.clientWidth)
      const bad=[...el.querySelectorAll('button,select')].filter(n=>over(n)>3).map(n=>n.textContent.slice(0,45))
      return {page:over(document.documentElement),panel:over(el),bad}
    })
    log(skin,width,bounds)
    if(bounds.page>2||bounds.panel>2||bounds.bad.length)issues.push([skin,width,bounds])
    await panel.scrollIntoViewIfNeeded()
    if(shots)await page.screenshot({path:path.join(shots,'assists-'+skin+width+'.png')})
    await field('wc_hunt_kind').selectOption('npc')
    await field('wc_hunt_target').fill('1')
    await wc('wc_hunt_set')
    assert.equal((await state()).hunt.target,'1')
    await wc('wc_hunt_stop')
    assert.ok(!(await state()).hunt)
    await wc('wc_toggle_wc_hunt')
    assert.ok((await state()).paused.wc_hunt)
    assert.equal((await state()).recipe,recipe)
  }
  await wc('wc_route_stop')
  assert.ok(!(await state()).recipe)
  const rewrite=async(index,slot,value)=>{
    await press('itm'+index,$('#gamecmd [id="'+index+index+'"]'))
    const form=$('#gamecmd')
    const entry=form.locator('input[name=rename]')
    await entry.waitFor()
    assert.equal(await form.locator('[name=ntitm]').inputValue(),String(index))
    assert.equal(await form.locator('[name=usemode]').inputValue(),index===1?'nametag':'supernametag')
    assert.equal(await form.locator('[name=rename][list],datalist').count(),0)
    await form.locator('input[value="renitm'+slot+'"]').check()
    await entry.fill(value)
    const req=await press('renitm'+slot,form.locator('input[name=submit]'))
    assert.equal(req.get('rename'),value)
    await entry.waitFor({state:'detached'})
  }
  const alias="Keeper's Edge & Echo"
  await rewrite(1,3,alias)
  assert.ok((await $('#log').innerText()).includes(alias))
  assert.equal((await player()).itmsk3,'x🔰')
  await loadGame('mobile','zh-Hant',393)
  await first()
  await rewrite(2,4,name('i00425','zh-Hant'))
  assert.equal((await player()).itm4,token('i00425'))
  await loadGame('classic','en',1280)
  await first()
  const pageText=await $('body').innerText()
  assert.ok(pageText.includes(alias))
  assert.ok(pageText.includes(name('i00425')))
  assert.ok(!pageText.includes('dtsRename'))
  assert.deepEqual(issues,[])
})
