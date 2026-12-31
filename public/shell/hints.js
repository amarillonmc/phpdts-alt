// One tooltip per document. Delegation also covers post-command HTML,
// scrolling reference tables and dialogs without scanning thousands of cells.
(function(){
  'use strict'
  if(!('showPopover' in HTMLElement.prototype))return
  const root=document.documentElement
  const selector='[tooltip],[tooltip2]'
  const action='input,button,select,textarea,a,label,summary,[onclick],[role=button],[contenteditable=true]'
  const hint=document.createElement('div')
  hint.id='bf-hint'
  hint.setAttribute('role','tooltip')
  hint.setAttribute('popover','manual')
  let source,described,previous,pinned=false,hold,suppress,showTimer,hideTimer
  function cancel(){
    clearTimeout(hold?.timer)
    hold=null
  }
  function hide(){
    clearTimeout(showTimer)
    clearTimeout(hideTimer)
    if(described&&described.getAttribute('aria-describedby')===[previous,hint.id].filter(Boolean).join(' ')){
      if(previous)described.setAttribute('aria-describedby',previous)
      else described.removeAttribute('aria-describedby')
    }
    source=described=previous=null
    pinned=false
    if(hint.matches(':popover-open'))hint.hidePopover()
  }
  function show(host,anchor,fix){
    const text=(host.getAttribute('tooltip')||host.getAttribute('tooltip2')||'').trim()
    if(!host.isConnected||!text||!host.getClientRects().length)return
    hide()
    source=host
    pinned=fix
    const parent=host.closest('dialog[open],[popover]:popover-open')||document.body
    if(hint.parentElement!==parent)parent.append(hint)
    hint.textContent=text
    const box=(anchor||source).getBoundingClientRect()
    // In the classic skin's HTML 4 quirks mode root.clientHeight is
    // the whole guide (tens of thousands of pixels). Use visible coordinates
    // including the panned viewport when the player zooms in.
    const screen=window.visualViewport
    const width=screen?.width??window.innerWidth,height=screen?.height??window.innerHeight
    const left=screen?.offsetLeft??0,top=screen?.offsetTop??0
    const bottom=top+height
    const below=bottom-box.bottom-16,above=box.top-top-16
    hint.style.maxWidth=Math.min(420,Math.max(0,width-20))+'px'
    hint.style.maxHeight=Math.min(height*.65,Math.max(68,above,below))+'px'
    hint.showPopover()
    const {width:w,height:h}=hint.getBoundingClientRect()
    // On keyboard entry a modal may focus a recipe link immediately.
    // Prefer free space outside that dialog, especially on narrow screens
    // where a short hint would otherwise cover the close button.
    let y=below>=h||below>=above?box.bottom+8:box.top-h-8
    if(parent.matches('dialog[open]')){
      const modal=parent.getBoundingClientRect()
      if(modal.top-top>=h+16)y=modal.top-h-8
      else if(bottom-modal.bottom>=h+16)y=modal.bottom+8
    }
    hint.toggleAttribute('data-scroll',hint.scrollHeight>hint.clientHeight+1)
    hint.style.left=Math.max(left+8,Math.min(left+width-w-8,box.left+box.width/2-w/2))+'px'
    hint.style.top=Math.max(top+8,Math.min(bottom-h-8,y))+'px'
    hint.scrollTop=0
    described=anchor||host
    previous=described.getAttribute('aria-describedby')
    described.setAttribute('aria-describedby',[previous,hint.id].filter(Boolean).join(' '))
  }
  const pointerHost=e=>e.target.closest?.(selector)
  const hoverOut=()=>{clearTimeout(hideTimer);hideTimer=setTimeout(hide,160)}
  document.addEventListener('pointerover',e=>{
    if(e.pointerType!=='mouse'||pinned)return
    if(hint.contains(e.target)){clearTimeout(hideTimer);return}
    const host=pointerHost(e)
    if(!host||host.contains(e.relatedTarget))return
    clearTimeout(hideTimer)
    clearTimeout(showTimer)
    if(source===host)return
    showTimer=setTimeout(()=>show(host,e.target.closest(action),false),175)
  })
  document.addEventListener('pointerout',e=>{
    if(e.pointerType!=='mouse'||pinned)return
    const host=pointerHost(e)
    if(host&&!host.contains(e.relatedTarget)||e.target===hint){
      clearTimeout(showTimer)
      hoverOut()
    }
  })
  document.addEventListener('pointerdown',e=>{
    cancel()
    suppress=null
    if(hint.contains(e.target))return
    const host=pointerHost(e)
    if(e.pointerType==='mouse'||!host||host!==source)hide()
    if(!host||e.pointerType==='mouse'||!e.isPrimary||e.button!==0)return
    const button=e.target.closest(action)
    if(!button||button.matches('select,textarea,[contenteditable=true],input:not([type=button],[type=submit],[type=radio],[type=checkbox])'))return
    const press={id:e.pointerId,x:e.clientX,y:e.clientY,host,button}
    press.timer=setTimeout(()=>{
      if(hold!==press||!button.isConnected)return
      suppress=press
      show(host,button,true)
    },480)
    hold=press
  },true)
  document.addEventListener('pointermove',e=>{
    if(hold&&hold.id===e.pointerId&&Math.hypot(e.clientX-hold.x,e.clientY-hold.y)>9)cancel()
  },{passive:true,capture:true})
  document.addEventListener('pointerup',cancel,true)
  document.addEventListener('pointercancel',cancel,true)
  document.addEventListener('contextmenu',e=>{
    if((hold||suppress)?.button.contains(e.target))e.preventDefault()
  },true)
  document.addEventListener('click',e=>{
    if(suppress&&suppress.button.contains(e.target)&&e.detail!==0){
      suppress=null
      e.preventDefault()
      e.stopImmediatePropagation()
      return
    }
    const host=pointerHost(e)
    if(!host||e.target.closest(action)||window.getSelection()?.toString())return
    // A non-interactive span has no application command. Keep the older
    // mobile toast from duplicating the same information underneath.
    e.stopPropagation()
    if(pinned&&source===host)hide()
    else show(host,null,true)
  },true)
  document.addEventListener('focusin',e=>{
    const host=pointerHost(e)
    if(host&&!hold&&e.target.matches(':focus-visible'))show(host,e.target,false)
  })
  document.addEventListener('focusout',e=>{
    if(!pinned&&source?.contains(e.target))hide()
  })
  document.addEventListener('keydown',e=>{
    if(e.key==='Escape'&&source){
      hide()
      e.preventDefault()
      e.stopImmediatePropagation()
    }else if(e.key==='Tab')hide()
  },true)
  document.addEventListener('scroll',e=>{
    if(e.target!==hint&&source)hide()
  },{passive:true,capture:true})
  document.addEventListener('close',hide,true)
  window.addEventListener('resize',hide)
  window.addEventListener('pagehide',()=>{cancel();hide()})
  root.classList.add('bf-hints')
})()
