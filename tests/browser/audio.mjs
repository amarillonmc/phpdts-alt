import fs from 'node:fs'
import path from 'node:path'
import {chromium} from '@playwright/test'
import assert from 'node:assert/strict'
import {temporaryServer} from './server.mjs'
import {LocalAudio,olderSets} from '../../packages/engine/audio.mjs'

// Routing only. These are byte markers, not media. No decoder or sound
// device is needed and the mock assets never enter the deployment trees.
function prepare(root){
  const dir=path.join(root,'public','audio')
  fs.mkdirSync(dir,{recursive:true})
  const valid=['BUFFALO-0.mp3','BUFFALO-1.ogg','BUFFALO-1.mp3','BUFFALO-3.mp3','BUFFALO-5.ogg','BUFFALO-22.mp3',
    'BUFFALO-123.mp3','BUFFALO-124.mp3','BUFFALO-132.mp3','YELLOWKNIFE-0.ogg','FCG-1.ogg','FCG-2.mp3','FCG-6.mp3','FCG-8.mp3']
  const invalid=['FCG-0.mp3','LAIKAADVENT-124.mp3','BUFFALO-133.mp3','SECRET-33.mp3','BUFFALO-00.mp3']
  for(const name of [...valid,...invalid])fs.writeFileSync(path.join(dir,name),'marker:'+name)
  fs.writeFileSync(path.join(dir,'BUFFALO-4.ogg'),'')
  fs.mkdirSync(path.join(dir,'BUFFALO-2.mp3'))
  const audio=new LocalAudio(root)
  assert.deepEqual([...audio.files].sort(),valid.map(n=>'audio/'+n).sort())
  assert.equal(audio.track('BUFFALO',1).name,'BUFFALO-1.mp3')
  assert.equal(audio.track('BUFFALO',3).type,'audio/mpeg')
  assert.equal(audio.track('YELLOWKNIFE',0).name,'YELLOWKNIFE-0.ogg')
  for(const group of olderSets){
    assert.equal(audio.track(group,123).name,'BUFFALO-123.mp3')
    assert.equal(audio.track(group,124),undefined)
  }
  assert.equal(audio.track('FCG',3),undefined)
}

export async function inspectAudio({database,scratch,executablePath,log=()=>{}}){
  await temporaryServer({database,scratch,prepare,username:'Player'},async({base,username,password})=>{
    const browser=await chromium.launch({executablePath,headless:true,args:['--disable-background-networking','--disable-sync','--no-default-browser-check']})
    try{
      const page=await browser.newPage({baseURL:base,locale:'en-US',viewport:{width:1440,height:940}})
      page.setDefaultTimeout(7500)
      const issues=[]
      page.on('pageerror',e=>issues.push(e.message.slice(0,147)))
      await page.route('**/*',r=>{
        const url=r.request().url()
        if(url.startsWith(base+'/audio/'))return r.fulfill({status:204})
        if(url.startsWith(base+'/')||/^(?:data|blob):/.test(url))return r.continue()
        issues.push('offsite '+new URL(url).hostname)
        return r.abort()
      })
      const range=await page.request.get('/audio/BUFFALO-5.ogg',{headers:{Range:'bytes=0-5'}})
      assert.equal(range.status(),206)
      assert.match(range.headers()['content-type'],/^(?:audio|application)\/ogg/)
      assert.equal(await range.text(),'marker')
      for(const path of ['BUFFALO-133.mp3','SECRET-33.mp3','BUFFALO-2.mp3','BUFFALO-4.ogg']){
        const r=await page.request.get('/audio/'+path)
        assert.equal(r.status(),404,path)
      }
      const post=async(path,form)=>{
        const res=await page.request.post(path,{form,headers:{Origin:base}})
        assert.ok(res.ok(),path+' '+res.status())
      }
      await post('/login.php',{username,password})
      await post('/valid.php',{mode:'enter',race:'0',club:'0',gender:'m',icon:'1',nick:'0',motto:'',killmsg:'',lastword:''})
      await post('/command.php',{mode:'command',command:'end_dialogue'})
      for(const skin of ['universal','classic','nouveau','mobile']){
        await page.context().addCookies([{name:'buffalo.skin',value:skin,url:base}])
        await page.goto('/game.php',{waitUntil:'load'})
        const tracks=await page.evaluate(()=>JSON.parse(document.querySelector('#bgmlist')?.textContent||'[]'))
        log(skin,tracks.map(t=>t.id))
        assert.deepEqual(tracks.map(t=>Number(t.id)).sort((a,b)=>a-b),[0,1,5])
        for(const t of tracks){
          assert.equal(t.url,'/audio/BUFFALO-'+t.id+(t.id==5?'.ogg':'.mp3'))
          assert.equal(t.type,t.id==5?'audio/ogg':'audio/mpeg')
        }
        const state=()=>page.evaluate(()=>{
          const el=document.querySelector('#gbgm')
          return [el.getAttribute('src'),el.type]
        })
        assert.deepEqual(await state(),[tracks[0].url,tracks[0].type])
        await page.evaluate(()=>changeBGM(-1))
        assert.deepEqual(await state(),[tracks.at(-1).url,tracks.at(-1).type])
        await page.evaluate(()=>{changeBGM(1);changeVolume(-2)})
        assert.deepEqual(await state(),[tracks[0].url,tracks[0].type])
        assert.equal(await page.locator('#gamebgm').evaluate(e=>e.volume),0)
      }
      await page.goto('/fcg.php')
      const audio=JSON.parse(await page.locator('#fcg-bootstrap').textContent()).bgm
      assert.deepEqual(audio.tracks.map(t=>t.url),['FCG-1.ogg','FCG-2.mp3','','',''])
      assert.deepEqual(audio.events,{opponent_20:'FCG-6.mp3',victory:'',defeat:'FCG-8.mp3'})
      const current=name=>page.waitForFunction(url=>document.getElementById('fcg-bgm')?.src===url,base+'/audio/'+name)
      await current('FCG-2.mp3')
      await page.locator('.fcg-dialog-close:visible').first().click()
      await current('FCG-1.ogg')
      await page.locator('[data-action=tutorial]:visible').first().click()
      await current('FCG-2.mp3')
      assert.deepEqual(issues,[])
      log('Audio routing and FCG scene selection passed')
    }finally{await browser.close()}
  })
}
