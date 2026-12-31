// All versions of the main prologue and epilogue have real DOM pages.
// Reuse those controls and their existing postCmd / return-to-lobby handlers.
;(()=>{
  const byId=id=>document.getElementById(id)
  const frame=byId('shootings_container'),controls=byId('storyboard_control')
  const index=byId('op_sht_markpage'),end=byId('op_sht_endpage')
  const back=byId('shooting_previous'),next=byId('shooting_next'),finish=byId('shooting_ending')
  if(!frame||!controls||!index||!end||!back||!next||!finish)return
  const prologue=frame.closest('dialog')
  const count=Number(end.textContent)+1
  if(!Number.isInteger(count)||count<=0)return
  const progress=document.createElement('output')
  progress.setAttribute('aria-live','polite')
  progress.setAttribute('aria-atomic','true')
  progress.className='bf-story-position'
  controls.insertBefore(progress,next)
  const at=()=>Number(index.textContent)
  const sync=()=>{
    progress.textContent=(at()+1)+' / '+count
    frame.scrollTop=0
    frame.scrollLeft=0
  }
  sync()
  controls.addEventListener('click',event=>{
    const button=event.target.closest('button')
    if(button!==next&&button!==back)return
    sync()
    if(!prologue&&frame.getBoundingClientRect().top<0)frame.scrollIntoView({block:'start'})
    if(event.detail===0&&button.offsetParent===null){
      const target=at()===count-1?finish:next
      target.focus({preventScroll:true})
    }
  })
  document.addEventListener('keydown',e=>{
    if(e.defaultPrevented||e.isComposing||e.altKey||e.ctrlKey||e.metaKey||e.shiftKey)return
    if(e.key!=='ArrowLeft'&&e.key!=='ArrowRight')return
    if(prologue&&!prologue.open||!frame.getClientRects().length)return
    const modal=document.querySelector('dialog:modal')
    if(modal&&!modal.contains(frame))return
    if(e.target!==document.body&&e.target!==frame&&e.target!==prologue&&!controls.contains(e.target))return
    const button=e.key==='ArrowRight'?next:back
    e.preventDefault()
    if(!e.repeat&&button.getClientRects().length)button.click()
  })
})()
