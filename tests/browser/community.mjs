import assert from 'node:assert/strict'
import path from 'node:path'
import {withPlayer} from './player.mjs'

const pages=['vnworld.php','vn_postitem.php','vn_create.php?kind=npc','vn_create.php?kind=npc&mode=post','vn_create.php?kind=item','vn_create.php?kind=item&mode=post']
export const community=options=>withPlayer(options,'community',async({page,$,base,world,log,shots})=>{
  const rows=(sql,...args)=>world.store.turn(({view})=>view.read(sql,...args))
  const credit=async()=>(await rows("SELECT credits2 FROM bra_users WHERE username='Player'"))[0].credits2
  await world.store.turn(({view})=>view.write("UPDATE bra_users SET credits2=13000 WHERE username='Player'"))
  const prefs=async(skin,lang,width)=>{
    await page.context().addCookies([{name:'buffalo.skin',value:skin,url:base},{name:'buffalo.lang',value:lang,url:base}])
    await page.setViewportSize({width,height:width>=980?941:833})
  }
  const check=async (name,snap=false)=>{
    const info=await page.evaluate(()=>{
      const body=document.body
      const han=/[\p{Script=Han}\p{Script=Katakana}\p{Script=Hiragana}]/u
      const fields=[...document.querySelectorAll('input:not([type=hidden]),select,button,textarea')]
      const foreign=[...body.innerText.split('\n'),...fields.map(el=>el.placeholder||el.value||'')].filter(s=>han.test(s)&&!/^(简体中文|繁體中文)$/.test(s.trim()))
      const outside=fields.filter(el=>el.offsetWidth&&(el.getBoundingClientRect().right>innerWidth+2||el.getBoundingClientRect().left < -2))
      return {width:innerWidth,scroll:document.documentElement.scrollWidth,n:fields.length,outside:outside.slice(0,4).map(el=>el.name||el.id||el.tagName),
        text:foreign.slice(0,3).map(s=>s.slice(0,80)),lang:document.documentElement.lang}
    })
    log('page',name,JSON.stringify(info))
    if(snap)await page.screenshot({path:path.join(shots,'community-'+name+'.png')})
    assert.ok(info.scroll<=info.width+1,name+' horizontal overflow')
    assert.deepEqual(info.outside,[],name+' controls')
    if(info.lang==='en')assert.deepEqual(info.text,[],name+' English')
    return info
  }
  const layouts=[['universal','en',1440],['classic','en',320],['mobile','zh-Hant',393],['nouveau','zh-Hans',840],['universal','en',320],['mobile','en',393],['nouveau','en',770]]
  for(const [skin,lang,width] of layouts){
    await prefs(skin,lang,width)
    for(const [ix,url]of pages.entries()){
      await page.goto('/'+url,{waitUntil:'load'})
      if(await $('center details').count())await $('center summary').first().click()
      await check(skin+'-'+lang+'-'+width+'-'+ix,lang==='en'&&(ix===1||ix===3))
    }
  }
  await prefs('universal','en',393)
  await page.goto('/vn_postitem.php')
  assert.equal(await $('[name=vrname]').inputValue(),'')
  const submit=()=>$('form[name=vn_postitem] input[data-publish]').click()
  await $('[name=vsname0]').fill('@r999999')
  await $('[name=vsname1]').fill('@i00600')
  await $('[name=vrk]').selectOption('HH')
  await $('[name=vrname]').fill('Moon jar')
  await $('[name=vre]').fill('35')
  await $('[name=vrs]').fill('2')
  await submit()
  await page.waitForFunction(()=>document.querySelector('#vmixprint')?.textContent.trim())
  log('rejected',await $('#vmixprint').innerText())
  assert.equal(await credit(),13000)
  await $('[name=vsname0]').fill('Empty Bottle')
  await submit()
  await page.waitForURL(/vnworld\.php/)
  assert.equal(await credit(),12800)
  await check('post',true)
  await $('#vnlogs [type=submit]').first().click()
  await page.waitForURL(/vn_postitem\.php/)
  await check('edit',true)
  assert.equal(await $('[name=vsname0]').inputValue(),'@i00579')
  assert.equal(await $('[name=vsname1]').inputValue(),'@i00600')
  assert.equal(await $('#hint-vsname0').innerText(),'Empty Bottle')
  assert.equal(await $('#hint-vsname1').innerText(),'Battery')
  assert.equal(await $('[name=vrname]').inputValue(),'Moon jar')
  await $('[name=vrname]').fill('Moon jar 2')
  await $('#evrsk').selectOption({index:1})
  await $('input[value="+"]').click()
  assert.ok(await $('#vrsk').inputValue())
  await $('input[value="-"]').click()
  assert.equal(await $('#vrsk').inputValue(),'')
  await $('#evrsk').selectOption({value:'+'})
  await $('input[value="+"]').click()
  assert.equal(await $('#vrsk').inputValue(),'+')
  await submit()
  await page.waitForURL(/vnworld\.php/)
  assert.match(await $('#vnlogs').innerText(),/Moon jar 2/)
  assert.equal((await rows('SELECT itmsk FROM bra_vnmixitem'))[0]?.itmsk,'+')
  assert.equal(await credit(),12800)

  for(const [kind,skin,width] of [['item','nouveau',320],['npc','mobile',393]]){
    await prefs(skin,'en',width)
    await page.goto('/vn_create.php?kind='+kind+'&mode=post')
    const before=await credit()
    const slot=kind==='item'?'main':'bag_1'
    if(kind==='item'){
      await $('#vn_name_main').fill('Nectar')
      await $('[name="data[k]"]').selectOption('HH')
      await $('#vn_item_count').fill('3')
    }else{
      await $('[name="data[name]"]').fill('Keeper')
      await $('#vn_npc_level').selectOption('1')
      await $('#vn_eq_tier_wep').selectOption('2')
      await $('#vn_eq_name_wep').fill('Weathervane')
      await $('#vn_name_bag_1').fill('Crystal')
    }
    await $('#vn_e_'+slot).fill('25')
    await $('#vn_s_'+slot).fill('1')
    const select=$('#evrsk_'+slot)
    await select.selectOption({index:1})
    await select.locator('..').locator('input[value="+"]').click()
    const quoted=Number(await $('#vquote_live').innerText())
    assert.ok(quoted>0&&quoted<before,kind+' wanted '+quoted)
    const send=async action=>{
      await Promise.all([page.waitForNavigation({waitUntil:'load'}),$('button[value='+action+']').click()])
    }
    await send('quote')
    const summary=await $('#vmixlog').innerText()
    log(kind,'live',quoted,'server',summary)
    assert.ok(summary.includes(String(quoted)))
    assert.equal(await credit(),before)
    assert.equal(Number(await $('#vquote_live').innerText()),quoted)
    await check(kind+'-quote',true)
    await send('save')
    await check(kind+'-saved',true)
    assert.equal(before-(await credit()),quoted,kind+' saved')
    assert.equal(Number(await $('#vquote_live').innerText()),0)
    await page.goto('/vn_create.php?kind='+kind)
    await check(kind+'-list',true)
  }
  return {layouts:layouts.length,pages:layouts.length*pages.length}
})
