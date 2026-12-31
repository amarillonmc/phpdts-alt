import {withPlayer} from './player.mjs'
import assert from 'node:assert/strict'

const bindings=[['z','itemget'],['a','itm0'],['c','split_itm0'],['x','dropitm0']]
const languages=['en','zh-Hans','zh-Hant']
export const fieldShortcuts=config=>withPlayer(config,'keys',async({page,$,p,base,world,player,act,loadGame,log})=>{
  const posted=[]
  page.setDefaultTimeout(25000)
  page.setDefaultNavigationTimeout(64000)
  page.on('request',req=>{
    if(req.url()===base+'/command.php'&&req.method()==='POST')posted.push(new URLSearchParams(req.postData()).get('command'))
  })
  const setup=key=>world.store.turn(({view})=>{
    const blade=key==='c'
    const clb=JSON.parse(p.clbpara)
    clb.skill=[]
    view.write(`UPDATE bra_players SET hp=200,mhp=500,sp=500,msp=500,state=0,pls=1,pgroup=0,action='',bid=0,club=?,clbpara=?,
      itm0=?,itmk0=?,itme0=?,itms0=?,itmsk0='',itmpara0='',
      itm1='',itmk1='',itme1=0,itms1='0',itmsk1='',itmpara1='',
      element0=0,element1=0,element2=0,element3=0,element4=0,element5=0 WHERE pid=?`,
      blade?20:1,JSON.stringify(clb),blade?'⟦i00780⟧':'⟦i00947⟧',blade?'WK':'HH',blade?35:40,blade?'6':'1',p.pid)
  })
  for(const lang of languages){
    for(const [key,command] of bindings){
      await setup(key)
      await loadGame('classic',lang,1332)
      const id='#gamecmd #'+key+key
      assert.equal(await $(id).count(),1,key)
      const n=posted.length
      const msg=$('#chatmsg')
      await msg.fill('Testing')
      await page.keyboard.press(key)
      assert.equal(await msg.inputValue(),'Testing'+key)
      await msg.blur()
      await page.keyboard.press('Shift+'+key.toUpperCase())
      assert.equal(posted.length,n)
      log(lang,key,command,await $(id).inputValue())
      const res=await act(command,()=>page.keyboard.press(key))
      const packet=await res.json()
      const current=await player()
      assert.equal(posted.length,n+1)
      assert.equal(posted.at(-1),command)
      assert.equal(Number(current.itms0),0,JSON.stringify(packet.innerHTML?.log).slice(-180))
      assert.equal(current.itm0,'')
      if(key==='z'){
        assert.equal(current.itm1,'⟦i00947⟧')
        assert.equal(current.itms1,'1')
        // The very same slot now maps to a number key for immediate use.
        await page.waitForFunction(()=>!window.lastRun||Date.now()-window.lastRun>window.delay+20)
        await act('itm1',()=>page.keyboard.press('1'))
        const after=await player()
        assert.ok(after.hp>200)
        assert.equal(Number(after.itms1),0)
      }
      if(key==='a')assert.ok(current.hp>200)
      if(key==='c'){
        const elements=Array.from({length:6},(_,i)=>current['element'+i])
        log('elements',elements)
        assert.ok(elements.some(n=>n>0))
      }
      if(key==='x')assert.equal(current.hp,200)
      if(lang==='en')assert.doesNotMatch(packet.innerHTML?.log||'',/[\p{Script=Han}⟪⟦]/u)
    }
  }
  for(const skin of ['classic','universal','nouveau','mobile']){
    await setup('z')
    await loadGame(skin,'en',skin==='mobile'?393:1440)
    const n=posted.length
    const select=$('#sendchat [name=chattype]')
    if(skin==='mobile')await $('[data-mb-dock-btn=chat]').click()
    await select.focus()
    assert.ok(await select.evaluate(el=>el===document.activeElement))
    await page.keyboard.press('z')
    // A real blocking dialog must intercept hotkeys even when the only
    // focused element in it is a link or the dialog itself.
    await page.evaluate(()=>{
      const dialog=document.createElement('dialog')
      dialog.id='test-key-modal'
      dialog.textContent='Pending choice'
      document.body.append(dialog)
      dialog.showModal()
    })
    await page.keyboard.press('z')
    await page.evaluate(()=>document.getElementById('test-key-modal').close())
    await page.waitForLoadState('load')
    assert.equal(posted.length,n,skin+' inactive commands')
    assert.equal((await player()).itm0,'⟦i00947⟧')
    log(skin,'background shortcuts blocked')
  }
  log('commands',posted)
})
