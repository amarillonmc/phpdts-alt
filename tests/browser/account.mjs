import assert from 'node:assert/strict'
import path from 'node:path'
import {randomBytes} from 'node:crypto'
import {withPlayer} from './player.mjs'

const layouts=[['universal','en',1440],['classic','en',320],['nouveau','zh-Hans',840],['mobile','zh-Hant',393],['universal','en',320],['nouveau','en',393],['mobile','en',320]]
export const account=options=>withPlayer(options,'account',async({page,$,base,world,log,shots})=>{
  const rows=(sql,...args)=>world.store.turn(({view})=>view.read(sql,...args))
  const credits=async()=>(await rows("SELECT credits2 FROM bra_users WHERE username='Player'"))[0].credits2
  await world.store.turn(({view})=>view.write("UPDATE bra_users SET credits2=13000 WHERE username='Player'"))
  const prefs=async(skin,lang,width)=>{
    await page.context().addCookies([{name:'buffalo.skin',value:skin,url:base},{name:'buffalo.lang',value:lang,url:base}])
    await page.setViewportSize({width,height:width>=980?941:833})
  }
  const goTab=async tab=>{
    await $('[data-us-tab="'+tab+'"]').click()
    await $('[data-us-pane="'+tab+'"]').waitFor({state:'visible'})
  }
  const shot=name=>page.screenshot({path:path.join(shots,'account-'+name+'.png')})
  const check=async (name,sel='.us-pane:not([hidden])')=>{
    const report=await page.evaluate(sel=>{
      const pane=document.querySelector(sel)
      const langs=/[\p{Script=Han}\p{Script=Katakana}\p{Script=Hiragana}]/u
      const fields=[...pane.querySelectorAll('input:not([type=hidden]),select,button,textarea,canvas')]
      const text=[...pane.innerText.split('\n'),...fields.flatMap(v=>[v.placeholder,v.getAttribute('aria-label'),v.type==='submit'?v.value:''])].filter(v=>v&&langs.test(v))
      const outside=fields.filter(el=>el.offsetWidth&&(el.getBoundingClientRect().right>innerWidth+2||el.getBoundingClientRect().left < -2))
      return {delta:document.documentElement.scrollWidth-innerWidth,off:outside.slice(0,5).map(el=>el.name||el.id||el.className),
        text:document.documentElement.lang==='en'?text.slice(0,3).map(s=>s.slice(0,75)):[]}
    },sel)
    if(report.delta||report.off.length||report.text.length)log(name,JSON.stringify(report))
    return report
  }
  const issues=[]
  for(const [skin,lang,width] of layouts){
    await prefs(skin,lang,width)
    await page.goto('/user.php#talent-panel',{waitUntil:'load'})
    await $('.ut-grid').waitFor({state:'visible'})
    assert.equal(await $('.ut-node').count(),96)
    assert.equal(await $('.ut-tree').count(),16)
    const filter=async key=>{
      await $('[data-ut-filter='+key+']').click()
      return $('.ut-tree:visible').count()
    }
    for(const [key,n] of [['g0',7],['g1',8],['g2',1],['lit',0],['all',16]])assert.equal(await filter(key),n,key)
    for(const tab of ['talent','identity','prefs','boons','paperdoll']){
      if(tab!=='talent')await goTab(tab)
      const name=[skin,lang,width,tab].join('-')
      const r=await check(name)
      if(r.delta>1||r.text.length||r.off.length)issues.push(name)
      if(lang==='en'&&(width===320||width===1440)&&['talent','paperdoll'].includes(tab))await shot(name)
    }
  }
  await prefs('universal','en',393)
  await page.goto('/user.php#talent-panel')
  const navigate=async action=>Promise.all([page.waitForNavigation({waitUntil:'load'}),action()])
  const action=name=>$('form:has([name=talent_action][value="'+name+'"]) button[type=submit]').first().click()
  await navigate(()=>action('buy'))
  log('purchase',await $('.ut-notice').innerText(),await $('.ut-points').innerText())
  assert.match(await $('.ut-notice').innerText(),/You spent 100 Qiegao/)
  assert.doesNotMatch(await $('#talent-panel').innerText(),/\b1 points\b/)
  assert.match(await $('.ut-node-cost').first().innerText(),/^1 point$/)
  assert.equal(await credits(),12900)
  await navigate(()=>action('learn'))
  assert.equal(await $('.ut-node.is-lit').count(),1)
  await $('[data-ut-filter=lit]').click()
  assert.equal(await $('.ut-tree:visible').count(),1)
  page.once('dialog',d=>d.accept())
  await navigate(()=>action('reset'))
  log('reset',await $('.ut-notice').innerText())
  assert.equal(await $('.ut-node.is-lit').count(),1)
  assert.equal(await credits(),12900)
  await goTab('paperdoll')
  await page.waitForFunction(()=>document.querySelectorAll('[data-pd-preview][data-pd-ready="1"]').length===2)
  const save=async()=>{
    await $('[data-pd-save]').click()
    await page.waitForFunction(()=>document.querySelector('.pd-message')?.textContent&& !document.querySelector('[data-pd-classic]').disabled)
    log('wardrobe',await $('.pd-message').innerText(),await $('[data-pd-balance]').innerText())
  }
  const dye=$('#pd-choice-hair + input[type=color]')
  const initial=await credits()
  await dye.fill('#b5c5a5')
  await save()
  assert.equal(await credits(),initial)
  await dye.fill('#627690')
  await save()
  const dressed=await credits()
  assert.ok(dressed<initial,'Second customization')
  const toggle=$('[data-pd-classic]'),selected=!(await toggle.isChecked())
  await toggle.click()
  await save()
  assert.equal(await credits(),dressed)
  await page.reload()
  await goTab('paperdoll')
  assert.equal(await dye.inputValue(),'#627690')
  assert.equal(await toggle.isChecked(),selected)
  const endpoint='/v1/admin/codes'
  const {seed}=await (await page.request.get(endpoint)).json()
  const issued=await page.request.post(endpoint,{headers:{Origin:base,'X-DTS-Request':randomBytes(16).toString('hex')},
    form:{action:'generate',seed,count:'1',bound_username:'Player',stitle:'Tester',scontent:'Welcome',reward_credits:'50',reward_credits2:'99'}})
  assert.equal(issued.status(),200)
  const {codes}=await issued.json()
  await goTab('boons')
  await $('#activation_code').fill(codes[0])
  await $('#activation_form [type=submit]').click()
  await page.waitForFunction(()=>document.querySelector('#activation_info')?.textContent?.trim())
  assert.equal((await rows('SELECT COUNT(*) AS n FROM bra_activation_uses'))[0].n,1)
  assert.equal(await credits(),dressed)
  await page.goto('/messages.php')
  await shot('inbox')
  const letter=$('.message_box').filter({hasText:'Tester'}).first()
  const button=mode=>$('[data-mail-action="'+mode+'"]')
  const mail=async click=>{
    const [delivered]=await Promise.all([page.waitForResponse(r=>r.url().endsWith('/messages.php')&&r.request().method()==='POST'),click()])
    assert.equal(delivered.status(),200)
    await delivered.finished()
    await page.waitForFunction(()=>!document.getElementById('messages').hasAttribute('aria-busy'))
  }
  await mail(()=>letter.locator('[data-mail-action=collect]').click())
  assert.equal(await credits(),dressed+99)
  assert.ok((await check('inbox','#messages')).delta<=1)
  const amount=21
  await world.store.turn(({view})=>{
    const {sender,receiver,enclosure,timestamp}=view.read('SELECT * FROM bra_messages WHERE receiver=? AND checked=1','Player')[0]
    for(let n=1;n<=amount;n++)view.write(
      'INSERT INTO bra_messages (sender,receiver,enclosure,timestamp,title,content) VALUES (?,?,?,?,?,?)',
      sender,receiver,enclosure,timestamp+n,'Fixture #'+n+' / '+'Guest'.repeat(7),'Paragraph '+n+' – '+'Bay City '.repeat(24))
  })
  for(const [skin,lang,width] of layouts){
    await prefs(skin,lang,width)
    await page.goto('/messages.php')
    const name='mail-'+skin+'-'+width
    const report=await check(name,'#messages')
    if(report.delta>1||report.off.length||report.text.length)issues.push(name)
    assert.equal(await $('.message_box').count(),amount+1)
    if(lang==='en'&&[1440,320].includes(width))await shot(name)
    await letter.locator('.mail-subject').click()
    assert.equal(await $('.message_sl:checked').count(),1)
    await button('invert').click()
    assert.equal(await $('.message_sl:checked').count(),amount)
    await button('all').click()
    assert.equal(await $('.message_sl:checked').count(),amount+1)
  }
  await mail(()=>button('check').click())
  const bulk=await $('#info').innerText()
  assert.match(bulk,/21 messages/)
  log('bulk',bulk.split('\n').at(-1))
  assert.equal(await credits(),dressed+99*(amount+1))
  assert.equal(await $('.message_sl[data-unclaimed]').count(),0)
  const verifyFolder=async(name,count)=>{
    const tables=name==='trash'?'bra_del_messages':'bra_messages'
    assert.equal((await rows('SELECT COUNT(*) AS n FROM '+tables+' WHERE receiver=?','Player'))[0].n,count)
    assert.equal(await $('.message_box').count(),count)
  }
  const ask=async mode=>{
    await button(mode).click()
    await button('confirm').waitFor({state:'visible'})
  }
  const confirm=()=>mail(()=>button('confirm').click())
  const select=async indices=>{for(const i of indices)await $('.mail-subject').nth(i).click()}
  await select([0,2,5])
  await ask('del')
  await button('cancel').click()
  assert.equal(await $('.message_sl:checked').count(),3)
  await ask('del')
  await confirm()
  await verifyFolder('inbox',amount-2)
  await mail(()=>button('showdel').click())
  await verifyFolder('trash',3)
  await button('all').click()
  await ask('recover')
  assert.match(await $('.mail-check').innerText(),/300/)
  await select([1])
  assert.equal(await button('confirm').isVisible(),false)
  await ask('recover')
  assert.match(await $('.mail-check').innerText(),/200/)
  const before=await credits()
  await confirm()
  log('restore',await $('#info').innerText())
  await verifyFolder('trash',1)
  assert.equal(await credits(),before-200)
  await button('all').click()
  await ask('del2')
  await confirm()
  await verifyFolder('trash',0)
  await mail(()=>button('showmail').click())
  await verifyFolder('inbox',amount)
  assert.equal(await $('.message_sl[data-unclaimed]').count(),0)
  assert.equal(await credits(),before-200)
  log('layout failures',issues)
  assert.deepEqual(issues,[])
})
