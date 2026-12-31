import assert from 'node:assert/strict'
import path from 'node:path'
import {withPlayer} from './player.mjs'

export async function inspectPlayer(page,shots,lang,tag,log){
  await page.locator('.studio .caption').waitFor({timeout:15000})
  for(const width of [1440,1000,840,393,320]){
    await page.setViewportSize({width,height:width>=980?941:833})
    const data=await page.evaluate(()=>{
      const doc=document.documentElement
      const clipped=Array.from(document.querySelectorAll('.studio,.details,.transport,.page-title,.rail,.vitals,.stats,.gear p,button'))
        .filter(el=>el.offsetWidth&&el.scrollWidth>el.clientWidth+2)
        .map(el=>[el.className,el.scrollWidth-el.clientWidth])
      const text=document.querySelector('main').innerText
      return {clipped,width:doc.scrollWidth-doc.clientWidth,han:[...new Set(text.match(/\p{Script=Han}+/gu)||[])].slice(0,6),
        markers:/⟪|⟫|⟦|⟧|⟬|⟭|undefined|NaN/.test(text)}
    })
    log('player',lang,width,data)
    assert.equal(data.markers,false)
    if(lang==='en')assert.deepEqual(data.han,[])
    assert.ok(data.width<=1)
    assert.deepEqual(data.clipped,[])
    if(shots&&[1440,320].includes(width))await page.screenshot({path:path.join(shots,tag+'-'+lang+'-'+width+'.png'),fullPage:true})
  }
}

export const archive=options=>withPlayer(options,'archive',async({world,page,$,p,base,post,log,shots})=>{
  const slider=$('.transport').locator('..').locator('input[type=range]')
  const index=i=>page.waitForFunction(n=>Number(document.querySelector('.playback input')?.value)===n,i)
  const open=async lang=>{
    await page.context().addCookies([{name:'buffalo.lang',value:lang,url:base}])
    const response=await page.goto('/record.php')
    assert.ok(response.ok())
    await slider.waitFor()
  }
  await world.store.turn(({view})=>{
    view.write('UPDATE bra_players SET money=99999,wep=?,weps=?,wepe=?,wepk=?,itm0=?,itms0=?,itme0=?,itmk0=? WHERE pid=?',
      '⟦i00588⟧','∞',120,'WK','⟦i00579⟧','2',1,'X',p.pid)
  })
  // Cross a real 50-frame pagination boundary. Also exercise the outstanding
  // item prompt before and after the discard command.
  await page.request.get('/game.php')
  await post('/command.php',{mode:'itemmain',command:'dropitm0'})
  for(let i=0;i<49;i++)await post('/command.php',{mode:'command',command:'menu'})
  const out=await (await page.request.get('/v1/replays')).json()
  assert.equal(out.list.length,1)
  const last=out.list[0].frames-1
  assert.ok(last>50)
  for(const lang of ['zh-Hans','zh-Hant','en']){
    await open(lang)
    await $('.transport button').nth(2).click()
    await index(1)
    await inspectPlayer(page,shots,lang,'archive',log)
    if(lang==='en')assert.match(await $('.gear').innerText(),/In hand.*Empty Bottle/)
  }
  await $('.switch').click()
  await $('.switch[aria-checked=false]').waitFor()
  await $('.switch').click()
  await $('.switch[aria-checked=true]').waitFor()
  await $('.scene-top').click()
  await page.keyboard.press('End')
  await index(last)
  await page.keyboard.press('Shift+ArrowLeft')
  await index(last-10)
  await page.keyboard.press('Home')
  await index(0)
  await $('.transport select').selectOption('8')
  await $('.transport .trim input').uncheck()
  await $('.start').click()
  await page.waitForFunction(()=>Number(document.querySelector('.playback input').value)>0)
  await $('.start').click()
  const [download]=await Promise.all([page.waitForEvent('download'),$('.studio footer button').first().click()])
  const stream=await download.createReadStream()
  const chunks=[]
  for await(const piece of stream)chunks.push(piece)
  const buffer=Buffer.concat(chunks)
  const film=JSON.parse(buffer.toString())
  assert.equal(film.frames.length,last+1)
  assert.equal(film.frames[1].gear.find(v=>v.slot==='itm0').count,2)
  assert.equal(film.frames[2].gear.some(v=>v.slot==='itm0'),false)
  assert.doesNotMatch(buffer.toString(),/clbpara|csrf|⟦|⟪|\p{Script=Han}/u)
  log('download',buffer.length,film.frames.length)
  const load=buffer=>$('.file input').setInputFiles({name:'local.json',mimeType:'application/json',buffer})
  await load(Buffer.from('{}'))
  await $('.error').waitFor()
  await load(buffer)
  await $('.error').waitFor({state:'detached'})
  await $('.studio footer small').waitFor()
  await $('.scene-top').click()
  await page.keyboard.press('End')
  await index(last)
  await page.keyboard.press('Home')
  await index(0)
  assert.equal(await $('.studio footer button').count(),0)
  // Imported labels remain text, including strings that would be tags in HTML.
  film.frames[0].subject='<b>Viewer</b>'
  film.frames[0].log=[{t:'<i>Safe text</i>'}]
  await load(Buffer.from(JSON.stringify(film)))
  await $('.caption').filter({hasText:'Safe text'}).waitFor()
  assert.equal(await $('.caption i,.landmark b').count(),0)
  assert.match(await $('.landmark small').innerText(),/<b>Viewer<\/b>/)
  await $('.tabs button').first().click()
  await $('.studio footer button').first().waitFor()
  await $('.studio footer .danger').waitFor()
  page.once('dialog',d=>d.dismiss())
  await $('.studio footer .danger').click()
  assert.equal((await (await page.request.get('/v1/replays')).json()).list.length,1)
  return {last,bytes:buffer.length}
})
