// Two live players. Only their starting gear, the environment, command
// time and dice are fixed. Neither player starts with a combat target.
import assert from 'node:assert/strict'
import path from 'node:path'
import {randomBytes} from 'node:crypto'
import {withPlayer} from './player.mjs'
import {battleClock,sparring,strip,spoils} from '../integration/duel-flow.mjs'
import {contents} from '../integration/solo.mjs'
const enter={mode:'enter',race:'0',club:'2',gender:'m',icon:'1',nick:'0',motto:'',killmsg:'See you soon.',lastword:''}

export async function duel(options){
  const onboard=async({page,base,username,password})=>{
    const post=async(path,form)=>{
      const response=await page.request.post(path,{form,headers:{Origin:base}})
      assert.equal(response.status(),200)
    }
    await post('/login.php',{username,password})
    await post('/valid.php',enter)
    await post('/command.php',{mode:'command',command:'end_dialogue'})
  }
  return withPlayer({...options,onboard},'duel',async({page,$,base,p,world,player,loadGame,act,issues,log,shots})=>{
    const clock=battleClock()
    clock.attach(world)
    const reader=await page.context().browser().newPage({baseURL:base,locale:'zh-TW',viewport:{width:393,height:833}})
    page.setDefaultTimeout(28000)
    reader.setDefaultTimeout(28000)
    await reader.context().addCookies([{name:'buffalo.skin',value:'mobile',url:base},{name:'buffalo.lang',value:'zh-Hant',url:base}])
    const password=randomBytes(16).toString('hex')
    const name='Birch'
    const post=async(path,form)=>{
      const response=await reader.request.post(path,{form,headers:{Origin:base}})
      assert.equal(response.status(),200)
    }
    reader.on('pageerror',err=>issues.push(['reader',err.message.slice(0,200)]))
    reader.on('response',r=>{if(r.status()>=400)issues.push([r.status(),new URL(r.url()).pathname])})
    await reader.route('**/*',route=>{
      const url=route.request().url()
      if(url.startsWith(base+'/')||/^(?:data|blob):/.test(url))return route.continue()
      issues.push(['offsite',new URL(url).hostname])
      return route.abort()
    })
    const snap=(page,tag)=>page.screenshot({path:path.join(shots,'duel-'+tag+'.png')})
    const row=(sql,...args)=>world.store.turn(({view})=>view.read(sql,...args)[0])
    const other=()=>row("SELECT * FROM bra_players WHERE type=0 AND name=?",name)
    const control=$('#gamecmd')
    const search=control.locator('[name=search]:visible')
    const carve=control.locator('[onclick*="bskill_c2_butcher"]:visible')
    const submit=async(command,button)=>{
      const response=await act('command='+command,()=>button.click())
      const packet=await response.json()
      const a=await player(),b=await other()
      const note=strip(packet.innerHTML?.log)
      assert.doesNotMatch(note,/[⟬⟦⟪\p{Script=Han}]|You’s|\bYou is\b|\bat You\b/u)
      log(command,a.hp,b.hp,a.action,note.slice(0,92))
      return {a,b,note}
    }
    try{
      await post('/register.php',{username:name,npass:password,rnpass:password})
      await post('/valid.php',{...enter,club:'1',gender:'f',killmsg:'',lastword:'I left a gift.'})
      await post('/command.php',{mode:'command',command:'end_dialogue'})
      const start=await sparring(world,p.name,name)
      await reader.goto('/game.php')
      await page.bringToFront()
      await loadGame('universal','en',1440)
      let strikes=0,counters=0,ended=false
      // The seeds are a subsequence of the database fixture, with the
      // empty searches omitted to avoid long waits for UI cooldowns.
      for(let i=0;i<32;i++){
        const who=await player()
        if(who.action==='corpse'){ended=true;break}
        const active=who.action==='enemy'
        let result
        if(active){
          assert.equal(who.bid,start.b.pid)
          await carve.waitFor()
          if(!strikes){
            await snap(page,'encounter')
            assert.match(await carve.inputValue(),/Carve/)
            const message=control.locator('[name=message]')
            await message.fill('Watch out!')
            await message.blur()
          }
          clock.set([520,525,545,553,556,558,560,567][strikes%8])
          result=await submit('bskill_c2_butcher',carve)
          assert.match(result.note,/You use Carve on Birch!/)
          if(!strikes){
            assert.match(result.note,/Watch out!/)
            await snap(page,'skill')
            await reader.bringToFront()
            await reader.reload()
            const incoming=await reader.locator('#log').innerText()
            log('counter',incoming.slice(-253))
            assert.ok(incoming.includes('Watch out!')&&incoming.includes(p.name)&&incoming.includes('解牛'))
            await snap(reader,'reply')
            await page.bringToFront()
          }
          if(result.a.action===''){
            const ack=control.locator('input[name=command][value=back]')
            await ack.waitFor({state:'attached'})
            const confirm=control.locator('#zz:visible')
            assert.match(await confirm.inputValue(),/Confirm/)
            await submit('back',confirm)
            await search.waitFor()
          }
          strikes++
        }else{
          assert.equal(who.action,'')
          clock.set([519,524,544,552,555,557,559,566][strikes%8])
          result=await submit('search',search)
        }
        if(result.note.includes('counterattack'))counters++
        if(result.b.hp===0){
          assert.match(result.note,/You tell Birch, “See you soon.”/)
          assert.ok(result.note.includes('I left a gift.'))
        }
      }
      assert.ok(ended&&strikes>=2&&counters>0)
      const loot=control.locator('input[name=command][value=itm6]')
      await loot.waitFor()
      await snap(page,'kill')
      await loot.check()
      await submit('itm6',control.locator('#zz'))
      assert.equal(contents(await player()).filter(item=>item[0]===spoils).length,1)
      assert.equal((await other()).itm6,'')
      await reader.bringToFront()
      await reader.reload()
      const panel=reader.locator('#cmd')
      const death=await panel.innerText()
      log('death',death.slice(-287))
      assert.ok(death.includes(p.name))
      assert.doesNotMatch(death,/[⟪⟦⟬]/)
      await snap(reader,'death')
      await reader.context().addCookies([{name:'buffalo.skin',value:'classic',url:base},{name:'buffalo.lang',value:'en',url:base}])
      await reader.goto('/game.php')
      const text=await panel.innerText()
      assert.doesNotMatch(text,/[\p{Script=Han}⟬⟦⟪]/u)
      assert.ok(text.includes('Killed by: '+p.name))
      await panel.scrollIntoViewIfNeeded()
      await snap(reader,'classic')
      const films=await Promise.all([page,reader].map(async who=>(await (await who.request.get('/v1/replays')).json()).list))
      assert.ok(films.every(rows=>rows.length===1&&rows[0].frames>=3&&!rows[0].published))
      assert.notEqual(films[0][0].id,films[1][0].id)
      const denied=await page.request.get('/v1/replays/'+films[1][0].id)
      assert.equal(denied.status(),404)
      log('result',strikes,counters,films.map(rows=>rows[0].frames))
    }catch(error){
      log('commands',(await control.innerHTML().catch(()=>'' )).slice(-435))
      await snap(reader,'reader-error').catch(()=>{})
      throw error
    }finally{await reader.close()}
  })
}
