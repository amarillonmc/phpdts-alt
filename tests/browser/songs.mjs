import assert from 'node:assert/strict'
import {chromium} from '@playwright/test'
import {World} from '../../apps/server/world.ts'
import {temporaryServer} from './server.mjs'
import path from 'node:path'

const skins=['universal','classic','nouveau','mobile']
const start=[1,0,2,3,4,5,6,7,8,9,10,11,12,13],correct=[...start].sort((a,b)=>a-b)
export async function songPanel({database,scratch,executablePath,shots,log=()=>{}}){
  let world
  async function createGateway(settings){
    world=await new World(settings).open()
    return {ready:true,handle:request=>world.handle(request),close:()=>world.close()}
  }
  return temporaryServer({database,scratch,copyFiles:false,createGateway,username:'Player'},async({base,username,password})=>{
    const browser=await chromium.launch({executablePath,headless:true,args:['--disable-background-networking','--disable-sync','--no-default-browser-check']})
    const page=await browser.newPage({baseURL:base,locale:'en-US',viewport:{width:1440,height:940}})
    page.setDefaultTimeout(7500)
    const issues=[]
    page.on('pageerror',e=>issues.push(e.message.slice(0,200)))
    page.on('response',r=>{if(r.status()>=400)issues.push(r.status()+' '+r.url().slice(0,98))})
    await page.route('**/*',route=>{
      const url=route.request().url()
      if(url.startsWith(base+'/')||/^(?:data|blob):/.test(url))return route.continue()
      issues.push('offsite '+new URL(url).hostname)
      return route.abort()
    })
    const post=async(path,form)=>{
      const res=await page.request.post(path,{form,headers:{Origin:base}})
      assert.ok(res.ok(),path+' '+res.status())
    }
    const player=()=>world.store.turn(({view})=>view.read("SELECT * FROM bra_players WHERE type=0 AND name='Player'")[0])
    const stored=async()=>JSON.parse((await player()).clbpara).sis?.segments
    const $=sel=>page.locator(sel)
    const rows=$('#sis-board .sis-lyric-item')
    const visible=()=>rows.evaluateAll(els=>els.map(e=>Number(e.dataset.seg)))
    const act=async(name,action)=>{
      const [response]=await Promise.all([
        page.waitForResponse(r=>r.request().method()==='POST'&&r.url()===base+'/command.php'&&r.request().postData()?.includes(name)),
        action()
      ])
      assert.equal(response.status(),200)
      await response.finished()
    }
    const open=async(skin,language,width)=>{
      await page.context().addCookies([{name:'buffalo.skin',value:skin,url:base},{name:'buffalo.lang',value:language,url:base}])
      await page.setViewportSize({width,height:width>=980?941:833})
      await page.goto('/game.php',{waitUntil:'load'})
      await $('#side-panel-button').first().click()
      await $('#sliding-panel.open #sis-tab-button').click()
      await rows.first().waitFor({state:'visible'})
      const saved=await stored()
      assert.deepEqual(await visible(),saved)
      const board=$('#sis-board')
      const text=await board.innerText()
      assert.doesNotMatch(text,/[⟪⟫⟦⟧⟬⟭]/)
      if(language==='en'){
        assert.doesNotMatch(text,/\p{Script=Han}/u)
        assert.doesNotMatch(text,/\bfirst8verse\b|\bsegments6\b/)
      }
      assert.equal(await board.locator('.bf-song-stat strong').last().textContent(),'45%')
      assert.equal(await board.locator('.bf-note.is-used').count(),4)
      const disclosure=board.locator('.bf-song-tip')
      assert.ok(!await disclosure.locator('p').isVisible())
      await disclosure.locator('summary').click()
      assert.ok(await disclosure.locator('p').isVisible())
      await disclosure.locator('summary').click()
      const measures=await board.evaluate(el=>{
        const host=el.closest('#sliding-panel')
        const r=el.getBoundingClientRect()
        return [Math.round(r.left),Math.round(r.right),el.scrollWidth-el.clientWidth,host.scrollWidth-host.clientWidth]
      })
      log(skin,language,width,measures)
      if(measures[2]>3||measures[3]>3)issues.push([skin,width,...measures])
    }
    try{
      await post('/login.php',{username,password})
      await post('/valid.php',{mode:'enter',race:'0',club:'0',gender:'m',icon:'1',nick:'0',motto:'',killmsg:'',lastword:''})
      await post('/command.php',{mode:'command',command:'end_dialogue'})
      const p=await player()
      assert.ok(p,'No entrant')
      const data=JSON.parse(p.clbpara)
      data.sis={active:1,pool:[],segments:start,used_shop:['A','B','C','D']}
      await world.store.turn(({view})=>view.write(
        "UPDATE bra_players SET art=?,artk='ss',arts=1,arte=1,artsk='',artpara='',clbpara=?,action='',bid=0 WHERE pid=?",
        '【⟦s00021⟧】',JSON.stringify(data),p.pid))
      await open('universal','en',1440)
      await page.screenshot({path:path.join(shots,'songs-desktop.png')})
      await act('sort_silent',()=>rows.nth(1).dragTo(rows.first()))
      assert.deepEqual(await visible(),correct)
      assert.deepEqual(await stored(),correct)
      for(const skin of skins)for(const lang of ['en','zh-Hans','zh-Hant']){
        await open(skin,lang,skin==='classic'?1280:393)
        if(lang==='en'&&skin==='universal')await page.screenshot({path:path.join(shots,'songs-phone.png')})
        const prev=await visible()
        await act('sort_silent',()=>rows.first().locator('.sis-move-btn').last().click())
        const next=prev.slice()
        ;[next[0],next[1]]=[next[1],next[0]]
        assert.deepEqual(await visible(),next)
        assert.deepEqual(await stored(),next)
      }
      await open('universal','en',320)
      assert.deepEqual(await visible(),correct)
      await act('sort',()=>$('#sis-board .sis-sing-bar .cmdbutton').click())
      assert.deepEqual(await stored(),correct)
      await open('universal','en',1440)
      await act('sing',()=>$('#sis-board .sis-sing-bar .update-button').click())
      assert.equal(await stored(),undefined)
      assert.equal((await player()).art,'')
      assert.equal((await player()).mhp,p.mhp+60)
      await page.goto('/game.php')
      assert.ok(!await $('#sis-tab-button').isVisible())
      log('Song panel',issues)
      assert.deepEqual(issues,[])
    }catch(error){
      log('song panel failure',page.url(),issues)
      await page.screenshot({path:path.join(shots,'songs-failure.png')}).catch(()=>{})
      throw error
    }finally{await browser.close()}
  })
}
