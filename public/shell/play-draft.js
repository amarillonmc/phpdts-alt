// Only an explicit switch of layout/language creates a draft. Do not copy
// form contents wholesale: some original team passwords are type="text".
(function(){
  'use strict'
  const storageKey='buffalo.battle.once'
  const options=/^(?:mitm[1-6]|change_emax|change_emr|emixitmemax|emixitmer|merge[12]|from|to|message|songkind|ticon|nteamID|c25_net_item|c24_reforge_target|c23_patch_mode|c22_seed_\d+|c11_merc\d+moveto|tl_(?:v_sound|g_head|g_tail|sp_slot)|upgskill_[a-z0-9_]+_nums)$/
  function ids(){
    const value=document.getElementById('bf-draft')?.value
    if(!value)return
    const [actor,team,stage,menu]=value.split(':')
    if(actor&&team&&stage)return {actor,team,stage,menu}
  }
  function controls(){
    const result=[]
    for(const input of document.querySelectorAll('#gamecmd [name], #main [name], #skillpage [name], #sendchat [name]')){
      if(!input.matches('select,input[type="radio"],input[type="checkbox"],input[type="text"],input[type="number"],input[type="range"],textarea')||
        input.matches(':disabled')||input.value.length>512)continue
      const {name,type}=input
      if(name==='chatmsg'||name==='chattype'){
        if(input.closest('#sendchat'))result.push({input,scope:'team'})
      }else if(options.test(name)||input.matches('select[data-code-slot]')||(name==='command'&&type==='radio')){
        result.push({input,scope:'stage'})
      }
    }
    return result
  }
  window.buffaloSavePlayDraft=function(target){
    try{
      sessionStorage.removeItem(storageKey)
      const id=ids()
      if(!id)return
      const rows=controls().map(({input,scope})=>({
        name:input.name,type:input.type,value:input.value,checked:input.checked,scope
      }))
      if(!rows.length&&!id.menu)return
      const until=Date.now()+45000
      const batches=id.menu.startsWith('elementmix.')&&document.querySelector('#gamecmd #emixlist')?
        window.selectedElements?.():undefined
      sessionStorage.setItem(storageKey,JSON.stringify({id,until,rows,batches}))
      if(id.menu)target.searchParams.set('reopen',id.menu)
    }catch{ /* Navigation still works when storage is blocked. */ }
  }
  function restore(){
    try{
      const data=sessionStorage.getItem(storageKey)
      sessionStorage.removeItem(storageKey)
      const current=ids()
      if(!current||!data)return
      const {id,rows,until,batches}=JSON.parse(data)
      if(id.actor!==current.actor||!(Date.now()<until)||!Array.isArray(rows))return
      const channel=rows.find(row=>row.scope==='team'&&row.name==='chattype')
      const select=document.querySelector('#sendchat select[name=chattype]')
      const validChat=select&&channel&&Array.from(select.options).some(o=>o.value===channel.value&&!o.matches(':disabled'))
      for(const {input,scope} of controls()){
        if(id[scope]!==current[scope])continue
        if(scope==='team'?!validChat:id.menu!==current.menu)continue
        const check=input.type==='radio'||input.type==='checkbox'
        const row=rows.find(r=>r.scope===scope&&r.name===input.name&&r.type===input.type&&(!check||r.value===input.value))
        if(!row||typeof row.value!=='string'||row.value.length>512)continue
        // Never dispatch an event: several menus post immediately on change.
        if(check){
          if(input.type==='checkbox'||row.checked===true)input.checked=row.checked===true
        }else if(input.tagName==='SELECT'){
          if(Array.from(input.options).some(o=>o.value===row.value&&!o.matches(':disabled')))input.value=row.value
        }else if(input.type==='number'||input.type==='range'){
          const test=input.cloneNode()
          test.value=row.value
          if(test.value===row.value&&test.validity.valid)input.value=row.value
        }else if(input.maxLength<0||row.value.length<=input.maxLength)input.value=row.value
      }
      if(current.menu.startsWith('elementmix.')&&id.menu===current.menu&&current.stage===id.stage&&
        document.querySelector('#gamecmd #emixlist')&&Array.isArray(batches)){
        window.replaceElements?.(batches)
        window.getEmitmeR?.(0)
        window.getEmitmeR?.(1)
      }
      const icon=document.getElementById('ticon')
      if(icon&&document.getElementById('ticonImg'))window.IconMover?.('ticonImg','ticon','t')
    }catch{ /* A stale or inaccessible draft does not block the battle. */ }
  }
  if(location.search.includes('reopen=')){
    const clean=new URL(location.href)
    clean.searchParams.delete('reopen')
    history.replaceState(history.state,'',clean.pathname+clean.search+clean.hash)
  }
  // A native select can clip the end of long item names even when the
  // form itself fits on screen. Show the full selection and its numbers
  // separately without adding a successful form control or posting an action.
  function showFragmentSlots(){
    const area=document.getElementById('cmd')
    if(!area)return
    function update(select){
      const option=select.selectedOptions[0]
      let row=select.nextElementSibling
      if(!row?.matches('output.bf-code-slot')){
        row=document.createElement('output')
        row.className='bf-code-slot'
        row.htmlFor.add(select.id)
        select.after(row)
      }
      row.hidden=!option||!/^[1-6]$/.test(option.value)
      if(row.hidden)return
      const value=option.textContent.trim()
      const last=value.lastIndexOf('/'),middle=value.lastIndexOf('/',last-1)
      if(middle<1){row.textContent=value;return}
      const item=document.createElement('span')
      const numbers=document.createElement('b')
      item.textContent='#'+option.value+' · '+value.slice(0,middle)
      numbers.textContent=select.dataset.power+' '+value.slice(middle+1,last)+' · '+
        select.dataset.uses+' '+value.slice(last+1)
      row.replaceChildren(item,numbers)
    }
    const populate=()=>area.querySelectorAll('select[data-code-slot]').forEach(update)
    area.addEventListener('change',e=>{if(e.target.matches('select[data-code-slot]'))update(e.target)})
    new MutationObserver(populate).observe(area,{childList:true})
    populate()
  }
  window.addEventListener('load',()=>{restore();showFragmentSlots()},{once:true})
})()
