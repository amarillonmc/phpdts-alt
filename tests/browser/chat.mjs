import assert from 'node:assert/strict'
import {withPlayer} from './player.mjs'
import path from 'node:path'

export const chatWindow=opts=>withPlayer(opts,'chat',async({page,$,world,post,base,issues,loadGame,log,shots})=>{
  const emotes=new Set()
  page.on('request',req=>{
    if(req.url().includes('/img/emoticons/'))emotes.add(req.url())
    if(req.url()===base+'/chat.php'||req.url()===base+'/news.php'){
      const params=new URLSearchParams(req.postData())
      if(params.get('sendmode')!=='send'&&params.has('chatmsg'))issues.push('Draft sent on refresh')
    }
  })
  const list=$('#chatlist'),news=$('#newslist')
  const input=$('#chatmsg'),last=$('#lastcid')
  const call=async(endpoint,action,mode)=>{
    const [reply]=await Promise.all([
      page.waitForResponse(r=>r.request().method()==='POST'&&r.url()===base+'/'+endpoint+'.php'&&
        (!mode||new URLSearchParams(r.request().postData()).get('sendmode')===mode),{timeout:17000}),
      action()
    ])
    assert.equal(reply.status(),200)
    await reply.finished()
    await page.waitForFunction(()=>window.refchat!=null)
    return reply
  }
  for(const [skin,lang,width]of [['universal','en',1440],['classic','zh-Hans',842],['nouveau','zh-Hant',393],['mobile','en',320]]){
    const sw=$('#sendchat #switch'),refresh=$('#sendchat #ref')
    // A previous page can still be completing an SSE-triggered poll.
    // Wait for this document and its own initial refresh to settle.
    log('entering',skin)
    await loadGame(skin,lang,width)
    await page.waitForFunction(()=>window.refchat!=null)
    if(skin==='mobile')await $('[data-mb-dock-btn=chat]').click()
    log(skin,lang,'initial',await last.inputValue(),'icons',await $('#empanel img').count(),'requests',emotes.size,issues)
    assert.equal(await $('#empanel img').count(),33)
    if(skin==='universal')assert.equal(emotes.size,0)
    await input.fill('Keep this draft')
    const headline=await $('#chattitle').innerText()
    const chat=await list.innerText()
    // A round initially contains at least its opening bulletin.
    const response=await call('news',()=>sw.click(),'news')
    log('news',response.headers()['content-type'],(await response.text()).slice(0,82),issues)
    assert.ok(await news.isVisible())
    assert.ok((await news.innerText()).trim())
    assert.notEqual(headline,await $('#chattitle').innerText())
    assert.deepEqual(issues,[])
    await call('news',()=>refresh.click(),'news')
    // Visibility changes innerText whitespace around block elements.
    const live=await news.innerHTML()
    await call('chat',()=>sw.click(),'ref')
    assert.ok(await list.isVisible())
    assert.equal(await list.innerText(),chat)
    await call('chat',()=>refresh.click(),'ref')
    assert.equal(await news.innerHTML(),live)
    assert.equal(headline,await $('#chattitle').innerText())
    assert.equal(await input.inputValue(),'Keep this draft')
    const word='signal-'+skin
    await input.fill(word+' ')
    await $('#embtn').click()
    await $('#empanel img[alt=Crimson_1]').click()
    assert.equal(await input.inputValue(),word+' [Crimson_1]')
    await $('#embtn').click()
    const before=Number(await last.inputValue())
    const sent=await call('chat',()=>$('#sendchat #send').click(),'send')
    log('sent',skin,await list.innerText().then(s=>s.slice(0,87)))
    assert.match(sent.request().headers()['x-dts-request']??'',/^[a-f0-9]{32}$/)
    await page.waitForFunction(word=>document.getElementById('chatlist').innerText.includes(word),word)
    assert.equal(await input.inputValue(),'')
    assert.ok(Number(await last.inputValue())>before)
    const portrait=list.locator('img[src*="/Crimson_1.png"]').first()
    await portrait.evaluate(el=>el.decode())
    assert.equal((await list.innerText()).split(word).length,2)
    const interior=await page.evaluate(()=>{
      const flaws=[]
      const box=n=>n.getBoundingClientRect()
      const host=document.querySelector('#nv-chat-window .nv-window__body,.mb-chat-wrap,.bf-chat,#chat')
      const left=Math.max(0,box(host).left),right=Math.min(innerWidth,box(host).right)
      const overlay=document.querySelector('#side-panel-button')
      const lines=document.querySelector('#chatlist')
      lines.scrollIntoView({block:'center'})
      const first=document.createRange()
      first.selectNodeContents(lines)
      const x=first.getClientRects()[0]
      if(x&&(x.left<left-1||x.right>right+1))flaws.push(['first line',x.left,x.right,left,right])
      for(const node of document.querySelectorAll('#chat,#chatlist,#sendchat,#sendchat input,#sendchat select')){
        const r=box(node)
        if(!r.width)continue
        if(r.left<left-2||r.right>right+2)flaws.push([node.id,r.left,r.right,left,right])
        if(node.tagName==='INPUT'&&overlay&&r.bottom>0&&r.top<innerHeight){
          const o=box(overlay)
          if(o.width&&Math.min(o.right,r.right)-Math.max(o.left,r.left)>3&&
             Math.min(o.bottom,r.bottom)-Math.max(o.top,r.top)>3)flaws.push(['covered',node.id])
        }
      }
      return flaws
    })
    for(const problem of interior)issues.push([skin,...problem])
    if(shots)await page.screenshot({path:path.join(shots,'chat-'+skin+'.png')})
    assert.deepEqual(issues,[])
  }
  // An acknowledgement may be lost after the server commits. Replay the
  // same operation after the SSE notification, including the original cursor.
  const text="We're at A & B <3 [wait]"
  const send=$('#sendchat #send')
  const ids=[]
  await page.route('**/chat.php',async route=>{
    const params=new URLSearchParams(route.request().postData())
    if(params.get('chatmsg')===text){
      ids.push(route.request().headers()['x-dts-request'])
      if(ids.length===1){
        const committed=await route.fetch()
        assert.equal(committed.status(),200)
        return route.abort('failed')
      }
    }
    return route.fallback()
  })
  await input.fill(text)
  await send.click()
  await $('#chat-send-issue').waitFor()
  assert.equal(await input.inputValue(),text)
  await page.waitForFunction(text=>document.getElementById('chatlist').innerText.includes(text),text)
  await call('chat',()=>send.click(),'send')
  await $('#chat-send-issue').waitFor({state:'hidden'})
  assert.equal(await input.inputValue(),'')
  assert.equal(ids.length,2)
  assert.equal(ids[0],ids[1])
  assert.equal((await list.innerText()).split(text).length,2)
  const count=await world.store.turn(({view})=>view.read('SELECT COUNT(*) n FROM bra_chat WHERE msg=?',text)[0].n)
  assert.equal(count,1)
  log('lost receipt',ids.length,'requests',count,'row')
  // A separate HTTP request posts while the news feed is active.
  await call('news',()=>$('#sendchat #switch').click(),'news')
  await post('/chat.php',{sendmode:'send',chattype:'0',chatmsg:'Arrived during news'})
  await call('chat',()=>$('#sendchat #switch').click(),'ref')
  await page.waitForFunction(()=>document.getElementById('chatlist').innerText.includes('Arrived during news'))
  assert.ok(await list.isVisible())
})
