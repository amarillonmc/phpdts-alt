(function(){
  'use strict'
  const menu=document.querySelector('.bf-more')
  if(menu){
    document.addEventListener('pointerdown',e=>{if(menu.open&&!menu.contains(e.target))menu.open=false})
    document.addEventListener('keydown',e=>{
      if(e.key==='Escape'&&menu.open){menu.open=false;menu.querySelector('summary').focus()}
    })
  }
  const entry=document.getElementById('bf-entry')
  if(entry){
    const select=entry.querySelector('#icon')
    const nick=entry.querySelector('#nick')
    const updateTitle=()=>{
      if(nick)entry.querySelector('#nickcmt').textContent=nick.selectedOptions[0]?.dataset.effect?.trim()||''
    }
    const showIcon=()=>window.userIconMover()
    entry.addEventListener('change',e=>{
      if(e.target.matches('[name="gender"],[name="icon"]'))showIcon()
      if(e.target===nick)updateTitle()
    })
    for(const step of entry.querySelectorAll('button[data-step]')){
      step.addEventListener('click',()=>{
        const options=Array.from(select.options).filter(o=>!o.disabled&&!o.hidden)
        if(!options.length)return
        const n=options.indexOf(select.selectedOptions[0])
        select.value=options[(n+Number(step.dataset.step)+options.length)%options.length].value
        showIcon()
      })
    }
    entry.addEventListener('reset',()=>requestAnimationFrame(()=>{showIcon();updateTitle()}))
    entry.addEventListener('submit',()=>entry.classList.add('bf-submitting'))
    window.addEventListener('pageshow',()=>entry.classList.remove('bf-submitting'))
    updateTitle()
    showIcon()
  }
  const main=document.querySelector('.bf-field #main')
  if(!main)return
  const side=document.getElementById('side-panel-button')
  if(side)document.querySelector('.bf-place')?.append(side)
  const mini=document.querySelector('.bf-mini')
  const summary=()=>{
    const bars=main.querySelectorAll('.bf-gauges>div')
    mini.hidden=!bars.length
    mini.replaceChildren()
    for(const bar of bars){
      const label=document.createElement('span')
      const value=document.createElement('b')
      label.className=bar.className
      label.append(bar.querySelector('dt').textContent.trim(),' ')
      value.textContent=bar.querySelector('dd').textContent.trim()
      label.append(value)
      mini.append(label)
    }
    const gear=document.querySelector('a[href="#bf-gearShort"]')
    if(gear)gear.hidden=!main.querySelector('#bf-gearShort')
  }
  summary()
  new MutationObserver(summary).observe(main,{childList:true})
  const cmd=document.getElementById('cmd')
  const jump=()=>{
    if(!matchMedia('(max-width:950px)').matches||!cmd)return
    if(document.activeElement?.closest?.('dialog,input:not([type=button]),textarea'))return
    const action=document.getElementById('bf-controls')
    const bounds=action.getBoundingClientRect()
    if(bounds.top<-120||bounds.top>window.innerHeight)action.scrollIntoView({block:'start'})
  }
  if(cmd)new MutationObserver(jump).observe(cmd,{childList:true})
})()
