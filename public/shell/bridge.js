// Shared by the original three layouts and the multilingual shell.
(function(){
  'use strict'
  const originalOpen=XMLHttpRequest.prototype.open
  function operation(){
    const bytes=crypto.getRandomValues(new Uint8Array(16))
    return Array.from(bytes,b=>b.toString(16).padStart(2,'0')).join('')
  }
  XMLHttpRequest.prototype.open=function(method,url){
    const res=originalOpen.apply(this,arguments)
    const target=new URL(url,location.href)
    if(String(method).toUpperCase()==='POST'&&target.origin===location.origin&&
      /^\/(?:command|index|valid|alive|gambling|user_profile|vn_create|vn_postitem|messages|user|fireseed_shop)\.php$/.test(target.pathname)){
      this.setRequestHeader('X-DTS-Request',operation())
    }
    return res
  }
  window.forEachMessage=function(action){
    for(const box of document.querySelectorAll('.message_sl'))action.call(box)
  }
  // Preserve only public entry choices across the one navigation caused
  // by a language/layout change. No credentials, hidden inputs or nonces.
  const entryDraft='buffalo.entry.once'
  const entryFields=['gender','icon','race','nick','club','motto','killmsg','lastword','weapon','el_club','controls']
  function transferEntry(restore){
    try{
      const data=restore?sessionStorage.getItem(entryDraft):null
      sessionStorage.removeItem(entryDraft)
      const id=document.querySelector('[data-bf-entry]')?.dataset.bfEntry
      const form=document.querySelector('form[name=valid]')
      if(!id||!form)return
      if(!restore){
        const values={}
        for(const field of entryFields){
          const el=form.querySelector('[name="'+field+'"]:enabled:not([type=hidden],[type=password]):is(:checked,select,input[type=text],textarea)')
          if(el&&el.value.length<=500)values[field]=el.value
        }
        sessionStorage.setItem(entryDraft,JSON.stringify({id,until:Date.now()+30000,values}))
        return
      }
      if(!data)return
      const draft=JSON.parse(data)
      if(draft.id!==id||!(Date.now()<draft.until))return
      for(const field of entryFields){
        const answer=draft.values[field]
        if(typeof answer!=='string')continue
        for(const el of form.querySelectorAll('[name="'+field+'"]:enabled')){
          if(el.type==='radio'){
            if(el.value!==answer)continue
            el.checked=true
          }else if(el.tagName==='SELECT'){
            if(!Array.from(el.options).some(o=>o.value===answer&&!o.matches(':disabled')))continue
            el.value=answer
          }else if(el.type==='text'||el.tagName==='TEXTAREA'){
            el.value=el.maxLength<0?answer:answer.slice(0,el.maxLength)
          }else continue
          el.dispatchEvent(new Event('change',{bubbles:true}))
        }
      }
      window.userIconMover?.()
    }catch{ /* Storage can be disabled. Never block navigation. */ }
  }
  window.addEventListener('load',()=>transferEntry(true),{once:true})
  let switching=false
  window.buffaloPreference=async function(change){
    if(switching)return
    switching=true
    const selectors=document.querySelectorAll('.bf-prefs select')
    for(const input of selectors)input.disabled=true
    try{
      const res=await fetch('/v1/preferences',{method:'POST',body:new URLSearchParams(change)})
      if(!res.ok)throw Error('preferences')
      transferEntry(false)
      const target=new URL(location.href)
      window.buffaloSavePlayDraft?.(target)
      location.replace(target.pathname+target.search+target.hash)
    }catch{
      switching=false
      for(const input of selectors){
        input.disabled=false
        input.value=input.name==='skin'?document.documentElement.dataset.theme:document.documentElement.lang
      }
      const text=document.querySelector('.bf-prefs')?.dataset.saveError
      if(text)(window.showNotice||window.alert).call(window,text)
    }
  }
  function positionClassicPanel(){
    const dock=document.querySelector('.bf-classic-tools')
    const button=document.getElementById('side-panel-button')
    if(!dock||!button)return
    const spot=document.createComment('panel')
    button.before(spot)
    const compact=matchMedia('(max-width:1069px)')
    const form=document.getElementById('gamecmd')
    const board=form?.closest('table[cellspacing="10"]')||form
    // Classic's desktop table fits before the floating button fits beside it.
    // Keep the original edge position whenever the actual label and font fit.
    let needed=button.offsetWidth+10
    const update=()=>{
      const inside=button.parentElement===dock
      if(!inside)needed=button.offsetWidth+10
      const gap=board?document.documentElement.clientWidth-board.getBoundingClientRect().right:Infinity
      const placeInBar=compact.matches||gap<needed
      if(placeInBar===inside)return
      const focused=document.activeElement===button
      if(placeInBar)dock.append(button)
      else spot.after(button)
      if(focused)button.focus({preventScroll:true})
    }
    if(typeof ResizeObserver==='function'){
      const sizes=new ResizeObserver(update)
      for(const node of [document.documentElement,board,button])if(node)sizes.observe(node)
    }else window.addEventListener('resize',update)
    update()
  }
  document.addEventListener('DOMContentLoaded',positionClassicPanel,{once:true})
  window.stopRecording=function(){return window.buffaloRecording(false)}
  window.startRecording=function(){return window.buffaloRecording(true)}
  window.buffaloRecording=async function(enabled){
    const res=await fetch('/v1/recording',{method:'POST',body:new URLSearchParams({enabled:enabled?'1':'0'})})
    if(res.ok){
      const link=document.querySelector('[data-bf-record],a[onclick*="Recording()"]')
      if(link){
        const lang=document.documentElement.lang
        const start=link.dataset.start||(lang==='en'?'Start recording':lang==='zh-Hant'?'開始錄影':'开始录像')
        const stop=link.dataset.stop||(lang==='en'?'Stop recording':lang==='zh-Hant'?'停止錄影':'停止录像')
        link.textContent=enabled?stop:start
        link.setAttribute('onclick',(enabled?'stopRecording()':'startRecording()')+';return false')
      }
    }
  }
  // Mandatory plain introductions can finish only at their final page.
  document.addEventListener('click',event=>{
    const button=event.target.closest?.('[data-finish-opening]')
    const dialog=button?.closest('#dialogue')
    if(!button||!dialog||button.disabled||!dialog.open)return
    if(dialog.querySelector('#dmarkpage')?.textContent!==dialog.querySelector('#dendpage')?.textContent)return
    button.disabled=true
    const reset=()=>{button.disabled=false}
    const result=window.postCmd('gamecmd','command.php',{
      data:{mode:'command',command:'end_dialogue'},bypassDelay:true,timeout:15000,
      onSuccess(){if(dialog.open)dialog.close()},
      onError(error){reset();window.showNotice?.(error.message)}
    })
    if(result===false)reset()
  })
  document.addEventListener('cancel',e=>{
    if(e.target.matches?.('dialog#dialogue:not([data-skippable]),dialog#opening'))e.preventDefault()
  },true)
  // On small devices the full profile is below the controls or on a
  // separate tab. Keep urgent zone notices next to the actions as well.
  function zoneWarnings(){
    const main=document.querySelector('#main')
    const anchor=document.querySelector('.bf-controls .bf-mini,.mb-card--log')
    if(!main||!anchor)return
    let current
    const render=()=>{
      const warning=main.querySelector('.red[role=alert],.ltcrimson[role=status]')
      if(current?.textContent&&current.textContent===warning?.textContent)return
      current?.remove()
      current=null
      if(!warning)return
      current=warning.cloneNode(true)
      current.setAttribute('data-bf-urgent','')
      if(anchor.classList.contains('bf-mini'))anchor.after(current)
      else anchor.before(current)
    }
    render()
    new MutationObserver(render).observe(main,{childList:true})
  }
  document.addEventListener('DOMContentLoaded',zoneWarnings,{once:true})
  // A command replaces the controls, including this dialog. Preserve the
  // suggestions on the page rather than transferring them on every action.
  let suggesting=false
  async function terminalList(){
    if(suggesting||document.getElementById('terminal-suggestions'))return
    const input=document.querySelector('#consle_search input[list="terminal-suggestions"]')
    if(!input)return
    suggesting=true
    try{
      const r=await fetch('/v1/terminal',{cache:'no-store',signal:AbortSignal.timeout(10000)})
      if(!r.ok)return
      const names=await r.json()
      const list=document.createElement('datalist')
      list.id='terminal-suggestions'
      for(const name of names){
        const option=document.createElement('option')
        option.value=name
        list.append(option)
      }
      document.body.append(list)
    }catch{
      // Direct entry still works. Refocusing retries a failed lookup.
    }finally{suggesting=false}
  }
  document.addEventListener('click',e=>{
    if(e.target.matches?.('#terminal input[onclick*="consle_search"]'))terminalList()
  },true)
  document.addEventListener('focusin',e=>{
    if(e.target.matches?.('#consle_search input[list="terminal-suggestions"]'))terminalList()
  })
  function revealScans(){
    const main=document.querySelector('#main')
    if(!main||!document.getElementById('gamecmd'))return
    const reveal=()=>{
      const pane=main.querySelector('.radar-grid')
      if(!pane)return
      requestAnimationFrame(()=>{
        if(!pane.isConnected||!pane.clientWidth)return
        let top=0
        for(const bar of document.querySelectorAll('.nv-topbar,.mb-topbar,.mb-hud,.bf-jump')){
          if(['sticky','fixed'].includes(getComputedStyle(bar).position))
            top=Math.max(top,bar.getBoundingClientRect().bottom)
        }
        pane.style.setProperty('--scan-inset',(top+10)+'px')
        const r=pane.getBoundingClientRect()
        if(r.top<top||r.bottom>innerHeight-12)pane.scrollIntoView({block:'start',behavior:'instant'})
      })
    }
    new MutationObserver(reveal).observe(main,{childList:true})
    reveal()
  }
  document.addEventListener('DOMContentLoaded',revealScans,{once:true})
  // Legacy sign-up forms reset form controls but their portrait is an image.
  document.addEventListener('reset',e=>{
    if(e.target.id==='reg'&&document.documentElement.dataset.theme!=='universal')
      requestAnimationFrame(()=>window.userIconMover?.())
  })
  function streams(){
    if(!window.EventSource||!document.getElementById('gamecmd'))return
    const events=new EventSource('/v1/events')
    let notify
    events.addEventListener('chat',()=>{
      clearTimeout(notify)
      notify=setTimeout(()=>{
        if(typeof window.chat==='function'&&document.getElementById('chatmsg'))window.chat('ref',15000)
      },350)
    })
    window.addEventListener('pagehide',()=>events.close(),{once:true})
  }
  document.addEventListener('DOMContentLoaded',streams,{once:true})
})()
