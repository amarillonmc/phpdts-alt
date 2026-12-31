import assert from 'node:assert/strict'
import {chromium} from '@playwright/test'
import {World} from '../../apps/server/world.ts'
import {temporaryServer} from './server.mjs'
import path from 'node:path'

export async function withPlayer({database,scratch,executablePath,shots,log=()=>{},touch=false,onboard},tag,exercise){
  let world
  async function createGateway(settings){
    world=await new World(settings).open()
    return {ready:true,handle:request=>world.handle(request),close:()=>world.close()}
  }
  return temporaryServer({database,scratch,copyFiles:false,createGateway,username:'Player'},async({base,username,password})=>{
    const browser=await chromium.launch({executablePath,headless:true,args:['--disable-background-networking','--disable-sync','--no-default-browser-check']})
    const page=await browser.newPage({baseURL:base,locale:'en-US',hasTouch:touch,viewport:{width:1440,height:940}})
    page.setDefaultTimeout(7500)
    const issues=[]
    page.on('pageerror',e=>{
      const trace=(e.stack||'').split('\n').slice(1,4).map(line=>line.replace(/\?[^:\s)]+/g,''))
      log('script error',new URL(page.url()).pathname,e.message.slice(0,200),trace)
      issues.push(e.message.slice(0,200))
    })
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
    const $=sel=>page.locator(sel)
    const act=async(name,action)=>{
      const [response]=await Promise.all([
        page.waitForResponse(r=>r.request().method()==='POST'&&r.url()===base+'/command.php'&&r.request().postData()?.includes(name)),
        action()
      ])
      assert.equal(response.status(),200)
      await response.finished()
      return response
    }
    const loadGame=async(skin,language,width)=>{
      await page.context().addCookies([{name:'buffalo.skin',value:skin,url:base},{name:'buffalo.lang',value:language,url:base}])
      await page.setViewportSize({width,height:width>=980?941:833})
      await page.goto('/game.php',{waitUntil:'load'})
    }
    try{
      if(onboard)await onboard({page,$,base,username,password})
      else{
        await post('/login.php',{username,password})
        await post('/valid.php',{mode:'enter',race:'0',club:'0',gender:'m',icon:'1',nick:'0',motto:'',killmsg:'',lastword:''})
        await post('/command.php',{mode:'command',command:'end_dialogue'})
      }
      const p=await player()
      assert.ok(p,'No entrant')
      const result=await exercise({player,p,world,page,$,base,post,act,issues,loadGame,log,shots})
      log(tag,issues)
      assert.deepEqual(issues,[])
      return result
    }catch(error){
      log(tag+' failure',page.url(),issues)
      await page.screenshot({path:path.join(shots,tag+'-failure.png')}).catch(()=>{})
      throw error
    }finally{await browser.close()}
  })
}

// A language or theme switch must never submit a pending action.
export function trackMenus({page,$,base}){
  const posts=[]
  page.setDefaultTimeout(20500)
  page.setDefaultNavigationTimeout(44000)
  page.on('request',req=>{
    if(req.method()==='POST'&&req.url()===base+'/command.php')posts.push(new URLSearchParams(req.postData()))
  })
  const form=$('#gamecmd')
  const swap=async(key,value)=>{
    const skin=await $('html').getAttribute('data-theme')
    if(skin==='mobile'||skin==='nouveau'){
      await $('.bf-display-toggle').click()
      await $('#bf-display').waitFor()
    }
    const before=posts.length
    await Promise.all([page.waitForEvent('load'),$('.bf-prefs select[name='+key+']').selectOption(value)])
    await page.waitForFunction(()=>window.refchat!=null)
    assert.equal(page.url(),base+'/game.php')
    assert.equal(await $('html').getAttribute(key==='skin'?'data-theme':'lang'),value)
    assert.equal(posts.length,before)
  }
  return {posts,form,swap}
}
