// The form and CSRF proof live across folder changes. Each successful
// response replaces just the current folder and its available actions.
;(function(){
  'use strict'
  const form=document.forms.message_cmd,root=document.getElementById('messages')
  if(!form||!root)return
  const info=document.getElementById('info')
  const selected=()=>Array.from(root.querySelectorAll('.message_sl:checked'))
  const boxes=()=>root.querySelectorAll('.message_sl')
  const action=name=>root.querySelector('[data-mail-action="'+name+'"]')
  const preview=()=>root.querySelector('.mail-check')
  const visibleCount=(template,count)=>template.replaceAll('__quantity__',String(count))
  let busy=false,pending=''
  function refresh(){
    pending=''
    const panel=preview()
    if(!panel)return
    panel.hidden=true
    const list=selected()
    const label=root.querySelector('[data-mail-selected]')
    label.textContent=visibleCount(label.dataset.mailSelected,list.length)
    for(const mode of ['del','del2','recover'])if(action(mode))action(mode).disabled=!list.length
    if(action('check'))action('check').disabled=!list.some(el=>el.hasAttribute('data-unclaimed'))
  }
  async function send(mode){
    const app=root.querySelector('.mail-app')
    if(!app||busy)return
    const ids=mode.startsWith('show')?'':selected().map(el=>el.name.slice(2)).join(',')
    if(!ids&&!mode.startsWith('show'))return
    const body=new URLSearchParams({mode,selected:ids,reward_csrf:form.elements.reward_csrf.value})
    const operation=Array.from(crypto.getRandomValues(new Uint8Array(16)),b=>b.toString(16).padStart(2,'0')).join('')
    busy=true
    app.inert=true
    root.setAttribute('aria-busy','true')
    info.textContent=''
    try{
      const response=await fetch('/messages.php',{method:'POST',headers:{'X-DTS-Request':operation},body,signal:AbortSignal.timeout(30000)})
      const packet=await response.json()
      const html=packet.innerHTML
      if(!response.ok||typeof html?.messages!=='string')throw new Error()
      root.innerHTML=html.messages
      info.innerHTML=html.info||''
      refresh()
      const top=root.querySelector('button')
      top?.focus({preventScroll:true})
      if(root.getBoundingClientRect().top<0)info.scrollIntoView({block:'start'})
    }catch{
      info.textContent=app.dataset.mailError
      app.inert=false
      refresh()
    }finally{
      busy=false
      root.removeAttribute('aria-busy')
    }
  }
  root.addEventListener('change',e=>{if(e.target.matches('.message_sl'))refresh()})
  root.addEventListener('click',e=>{
    const button=e.target.closest('button[data-mail-action]')
    if(!button||busy)return
    const mode=button.dataset.mailAction
    if(mode==='all'||mode==='invert'){
      for(const field of boxes())field.checked=mode==='all'||!field.checked
      refresh()
      return
    }
    if(mode==='cancel'){const back=action(pending);refresh();back?.focus();return}
    if(mode==='confirm'){if(pending)send(pending);return}
    if(mode==='collect'){
      button.closest('.message_box').querySelector('.message_sl').checked=true
      refresh()
      send('check')
      return
    }
    if(['recover','del','del2'].includes(mode)){
      const count=selected().length
      if(!count)return
      const panel=preview(),cost=Number(root.querySelector('.mail-app').dataset.mailCost)
      pending=mode
      panel.querySelector('strong').textContent=visibleCount(panel.dataset[mode],count).replaceAll('__cost__',String(count*cost))
      panel.hidden=false
      action('confirm')?.focus()
      return
    }
    send(mode)
  })
  refresh()
})()
