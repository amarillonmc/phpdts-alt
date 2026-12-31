// Load the current membership and prices when the player opens the list.
// No game command is submitted on opening, refreshing or switching groups.
(function(){
  'use strict'
  const dialog=document.querySelector('dialog#roomlist.room-dialog')
  if(!dialog)return
  const get=selector=>dialog.querySelector(selector)
  const host=get('.room-content'),refresh=get('[data-refresh]')
  const error=get('#roomerror'),status=get('.room-state')
  let pending=false,loading=null,lastGroup=''
  function activity(key){
    status.textContent=key?status.dataset[key]:''
    refresh.disabled=!!key
    host.inert=!!key
    host.setAttribute('aria-busy',String(!!key))
  }
  function report(message){
    error.textContent=message||status.dataset.error
    dialog.scrollTop=0
  }
  function group(key){
    const select=get('#rulesetDialog')
    if(!select)return
    get('.room-directory').hidden=!!key
    select.hidden=!key
    for(const node of select.querySelectorAll('[data-intro],[data-ruleset-group]'))
      node.hidden=(node.dataset.intro||node.dataset.rulesetGroup)!==key
    if(key)lastGroup=key
    const focus=key?get('[data-back]'):get('[data-group="'+lastGroup+'"]')
    focus?.focus({preventScroll:true})
    dialog.scrollTop=0
  }
  async function load(){
    if(!dialog.open||pending)return
    loading?.abort()
    const active=new AbortController()
    loading=active
    activity('loading')
    error.textContent=''
    host.replaceChildren()
    try{
      const response=await fetch('/index.php?roomview=1',{cache:'no-store',
        signal:AbortSignal.any([active.signal,AbortSignal.timeout(20000)])})
      if(!response.ok)throw Error()
      const template=document.createElement('template')
      template.innerHTML=await response.text()
      if(!template.content.firstElementChild?.matches('[data-room-panel]'))throw Error()
      if(active.signal.aborted||!dialog.open)return
      host.replaceChildren(template.content)
      lastGroup=''
      dialog.scrollTop=0
    }catch{
      if(!active.signal.aborted)report()
    }finally{
      if(loading===active){loading=null;activity('')}
    }
  }
  async function submit(button){
    if(pending||loading||button.disabled||!dialog.open)return
    const body=new URLSearchParams({roomact:button.dataset.roomAction})
    const room=button.closest('[data-stamp]'),option=button.closest('[data-ruleset]')
    if(room)body.set('roomstamp',room.dataset.stamp)
    if(option)body.set('ruleset',option.dataset.ruleset)
    pending=true
    error.textContent=''
    activity('busy')
    const bytes=crypto.getRandomValues(new Uint8Array(16))
    const id=Array.from(bytes,n=>n.toString(16).padStart(2,'0')).join('')
    try{
      const res=await fetch('/index.php',{method:'POST',body,headers:{'X-DTS-Request':id},signal:AbortSignal.timeout(30000)})
      const data=await res.json()
      if(res.ok&&['index.php','build.php','fcg.php'].includes(data.url)){
        location.assign('/'+data.url)
        return
      }
      const message=data.innerHTML?.roomerror
      if(typeof message==='string'){
        const t=document.createElement('template')
        t.innerHTML=message
        report(t.content.textContent.trim())
      }else report()
    }catch{report()}
    finally{pending=false;activity('')}
  }
  dialog.addEventListener('click',event=>{
    const button=event.target.closest('button')
    if(!button||button.disabled)return
    if(button.hasAttribute('data-dismiss')){
      if(window.closeDialog)window.closeDialog(dialog)
      else dialog.close()
    }else if(button.hasAttribute('data-refresh'))load()
    else if(button.hasAttribute('data-back'))group('')
    else if(button.dataset.group)group(button.dataset.group)
    else if(button.dataset.roomAction)submit(button)
  })
  dialog.addEventListener('cancel',e=>{
    if(get('#rulesetDialog:not([hidden])')&&!pending){
      e.preventDefault()
      group('')
    }
  })
  function changed(){
    if(dialog.open)load()
    else loading?.abort()
  }
  new MutationObserver(changed).observe(dialog,{attributes:true,attributeFilter:['open']})
  if(dialog.open)load()
})()
