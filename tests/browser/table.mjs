// Two independent authenticated browser contexts. Only the server clock
// and card shuffle are fixed, including after reload. Live notices,
// polling, play, rewards and replays use the same routes as normal clients.
import assert from 'node:assert/strict'
import {chromium} from '@playwright/test'
import path from 'node:path'
import {World} from '../../apps/server/world.ts'
import {temporaryServer} from './server.mjs'
import {seedCards} from './cards.mjs'

export async function liveTable({database,scratch,executablePath,shots,log=()=>{}}){
  let world,clock
  async function createGateway(settings){
    world=await new World(settings).open()
    const original=world.arena.request.bind(world.arena)
    clock=Date.now()
    world.arena.request=(view,input={})=>original(view,
      input.page==='fcg'?{...input,now:clock,seed:3246}:input)
    return {ready:true,handle:req=>world.handle(req),close:()=>world.close()}
  }
  return temporaryServer({database,scratch,copyFiles:false,createGateway,username:'North',seed:seedCards},
    async({base,username,password})=>{
    const browser=await chromium.launch({executablePath,headless:true,
      args:['--disable-background-networking','--disable-sync','--no-default-browser-check']})
    const errors=[]
    const pages=[]
    const account=async(name,language,width)=>{
      const page=await browser.newPage({baseURL:base,locale:language==='en'?'en-US':'zh-TW',
        viewport:{width,height:width>=980?941:833}})
      page.setDefaultTimeout(28000)
      page.on('pageerror',err=>errors.push([name,err.message.slice(0,200)]))
      page.on('response',r=>{if(r.status()>=400)errors.push([name,r.status(),new URL(r.url()).pathname])})
      await page.route('**/*',route=>{
        const url=route.request().url()
        if(url.startsWith(base+'/')||/^(?:data|blob):/.test(url))return route.continue()
        errors.push('offsite '+new URL(url).hostname)
        return route.abort()
      })
      const $=sel=>page.locator(sel)
      const action=key=>$('[data-action="'+key+'"]:visible').first()
      const click=key=>action(key).click()
      const post=async(route,form)=>{
        const req=await page.request.post(route,{form,headers:{Origin:base}})
        assert.equal(req.status(),200,route)
        return req
      }
      const snap=tag=>page.screenshot({path:path.join(shots,'table-'+name+'-'+tag+'.png')})
      const read=async r=>{
        const payload=await r.json()
        assert.ok(!payload.error,name+' '+payload.error)
        const m=payload.state.match
        if(m){
          assert.ok(!m.sides[1].hand&&!m.sides[1].deck,'Hidden cards in state')
          assert.ok(!m.uids&&!m.decks&&!m.recent&&!m.seen,'Private tables in state')
          if(language==='en')assert.doesNotMatch(JSON.stringify(m.log),/\p{Script=Han}/u)
        }
        return payload.state
      }
      const response=key=>page.waitForResponse(r=>r.url()===base+'/fcg.php'&&r.request().method()==='POST'&&r.request().postDataJSON().action===key)
      const send=async(key,how=key)=>{
        const [r]=await Promise.all([response(key),typeof how==='function'?how():click(how)])
        const s=await read(r)
        log(name,key,s.match?.turn,s.match?.my_turn_done,s.match?.result)
        return s
      }
      const wait=async check=>{
        await page.bringToFront()
        for(let i=0;i<8;i++){
          const state=await read(await response('status'))
          if(check(state))return state
        }
        throw Error(name+' did not observe '+check.toString())
      }
      const inspect=async scene=>{
        const content=await $('#fcg-app').evaluate(node=>{
          const labels=Array.from(node.querySelectorAll('button:enabled,input:not([type=hidden]),[role=button]'))
            .filter(b=>b.getBoundingClientRect().width>0)
          const page=document.documentElement
          return {over:page.scrollWidth-page.clientWidth,controls:labels.length,
            text:node.innerText+' '+labels.map(n=>[n.title,n.getAttribute('aria-label')].join(' ')).join(' ')}
        })
        await snap(scene)
        log('layout',name,scene,content.controls,content.over)
        assert.ok(content.controls>0&&content.over<3)
        assert.doesNotMatch(content.text,/[⟪⟫⟦⟧⟬⟭]/u)
        if(language==='en')assert.doesNotMatch(content.text,/\p{Script=Han}/u)
      }
      const open=async()=>{
        await page.bringToFront()
        await page.goto('/fcg.php')
        return JSON.parse(await $('#fcg-bootstrap').textContent()).state
      }
      const setup=async()=>{
        const s=await open()
        assert.ok(s.in_room)
        for(let i=0;i<4;i++)await click('lesson-next')
        const think=await send('set_options',()=>$('[data-action=set-turn-mode][data-classroom=true][data-mode=think]').click())
        assert.equal(think.turn_mode,'think')
        await click('quiz-intro')
        await click('quiz-start')
        for(let i=0;i<4;i++)await click('quiz-answer')
        await send('quiz','quiz-answer')
        const chosen=await send('starter_claim','starter-claim')
        assert.equal(chosen.deck.length,30)
        await $('#fcg-dialog').waitFor({state:'hidden'})
      }
      const list=async()=>(await (await page.request.get('/v1/replays')).json()).list
      await page.context().addCookies([{name:'buffalo.skin',value:'universal',url:base},{name:'buffalo.lang',value:language,url:base}])
      const client={name,page,$,action,click,post,open,inspect,setup,send,wait,snap,list}
      pages.push(client)
      if(name===username)await post('/login.php',{username,password})
      else await post('/register.php',{username:name,npass:password,rnpass:password})
      return client
    }
    try{
      const a=await account(username,'en',1440),b=await account('South','zh-Hant',393)
      const player=client=>world.store.turn(({view})=>view.read(
        'SELECT uid,roomid,fcgdata FROM bra_users WHERE username=?',client.name)[0])
      const room=await a.post('/index.php',{roomact:'create_ruleset',ruleset:'FCG'})
      assert.ok((await room.json()).url)
      const left=await player(a)
      await b.post('/index.php',{roomact:'join'+left.roomid})
      const right=await player(b)
      assert.ok(left.roomid>0)
      assert.equal(right.roomid,left.roomid)
      await a.setup()
      await b.setup()
      await a.click('settings')
      await a.$('[data-action=set-ui][data-ui=table]').click()
      await a.page.keyboard.press('Escape')
      await a.wait(s=>s.online.some(r=>r.name===b.name))
      await a.send('invite')
      await b.wait(s=>s.invite?.from===left.uid)
      await b.inspect('invite')
      const accepted=(await b.send('accept')).match
      const first=(await a.wait(s=>s.match?.live)).match
      assert.equal(first.id,accepted.id)
      assert.equal(first.turn,1)
      assert.equal(first.turn_mode,'think')
      assert.equal(accepted.turn_mode,'think')
      assert.deepEqual(first.names,[a.name,b.name])
      assert.deepEqual(accepted.names,[b.name,a.name])
      for(const client of pages){
        await client.action('end_turn').waitFor()
        await client.inspect('match')
      }
      await a.click('sticker-menu')
      const wave=(await a.send('sticker')).match.stickers[0]
      await b.wait(s=>s.match.stickers?.[1]?.id===wave.id)
      assert.ok(wave.id)
      const hand=client=>client.$('[data-action="play"]:not([disabled]):visible')
      let plays=0
      for(let turn=1;turn<=3;turn++){
        clock+=1000
        for(const [client,other] of [[a,b],[b,a]]){
          const current=(await client.wait(s=>s.match.turn===turn&&!s.match.my_turn_done)).match
          assert.equal(current.opp_turn_done,client===b)
          const cards=hand(client)
          if(await cards.count()){
            const card=cards.first()
            const id=Number(await card.getAttribute('data-card'))
            const after=(await client.send('play',()=>client===a?card.press('Enter'):card.click())).match
            const peer=(await other.wait(s=>s.match.sides[1].hand_count===after.sides[0].hand.length&&s.match.sides[1].hp===after.sides[0].hp)).match
            assert.equal(peer.sides[1].hand_count,after.sides[0].hand.length)
            assert.equal(peer.sides[0].hp,after.sides[1].hp)
            log('played',client.name,id,peer.sides[1].hand_count)
            plays++
          }else if(turn===1){
            const after=(await client.send('discard')).match
            assert.equal(after.sides[0].hand.length,current.sides[0].hand.length-1)
          }
          if(turn===2&&client===b){
            const reload=(await client.open()).match
            assert.equal(reload.id,first.id)
            assert.equal(reload.turn,2)
            assert.equal(reload.opp_turn_done,true)
            await client.action('end_turn').waitFor()
          }
          const end=(await client.send('end_turn')).match
          assert.equal(end.turn,turn+(client===b?1:0))
          assert.equal(end.my_turn_done,client===a)
          if(client===a){
            assert.ok(await a.action('end_turn').isDisabled())
            await a.inspect('ready')
          }
        }
      }
      assert.ok(plays>0)
      // Let both clients go offline. A status request should catch up
      // missed turns via BUFFALO's AI, with no synthetic win or surrender.
      for(const client of pages)await client.page.goto('about:blank')
      clock+=7200_000
      const mine=(await a.open()).match
      const theirs=(await b.open()).match
      log('catch up',mine.turn,mine.result,theirs.result,mine.sides.map(s=>s.hp))
      assert.equal(mine.id,first.id)
      assert.equal(theirs.id,first.id)
      assert.ok(mine.turn>4)
      assert.ok(mine.result&&theirs.result)
      assert.equal(mine.result,{win:'loss',loss:'win',draw:'draw'}[theirs.result])
      for(const client of pages){
        const {fcgdata}=await player(client)
        const data=JSON.parse(fcgdata)
        assert.equal(data.played,1)
        const [film]=await client.list()
        assert.ok(film.complete&&film.frames>3)
        await client.open()
        assert.equal(JSON.parse((await player(client)).fcgdata).played,1)
        assert.equal((await client.list())[0].id,film.id)
        log('archive',client.name,film.frames)
      }
      assert.deepEqual(errors,[])
    }catch(error){
      log('table errors',errors)
      for(const client of pages)await client.snap('failure').catch(()=>{})
      throw error
    }finally{await browser.close()}
  })
}
