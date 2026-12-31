// Load only on the survivor list. All names, prices, limits and translations
// come from the server. Selecting an item never submits a game command.
;(function(){
  'use strict'
  const form=document.forms.alive
  if(!form)return
  const panel=document.getElementById('support-panel')
  const board=document.getElementById('alivelist')
  function refreshQuote(){
    const select=form.elements.gbid
    if(!select)return
    const option=select.selectedOptions[0]
    const total=document.getElementById('gb-total')
    const quantity=form.elements.gbinum
    const haveItem=option?.dataset.price!==undefined
    const count=Number(quantity.value)
    const good=haveItem&&/^\d+$/.test(quantity.value)&&count>0&&count<=Number(option.dataset.max)
    const cost=haveItem?Math.round(count*Number(option.dataset.price)/Number(select.dataset.rate)):0
    document.getElementById('gb-details').textContent=haveItem?option.dataset.details:''
    total.textContent=haveItem&&Number.isInteger(count)&&count>0?total.dataset.quote.replace('#',String(cost)):''
    total.classList.toggle('bf-over-limit',haveItem&&!good)
    quantity.setAttribute('aria-invalid',String(haveItem&&!good))
    const target=form.elements.bet.value!=='none'
    form.querySelector('[data-action=gsponsor]').disabled=!good||!target
    const wager=form.querySelector('[data-action=gamble]')
    if(wager)wager.disabled=!target||!/^\d+$/.test(form.elements.wager.value)||Number(form.elements.wager.value)<=0
  }
  function labelRows(table){
    if(!table)return
    const [head,...rows]=table.rows
    if(!head)return
    const labels=Array.from(head.cells,cell=>cell.textContent.trim())
    for(const cell of head.cells)cell.setAttribute('role','columnheader')
    for(const row of rows){
      for(const cell of row.cells)cell.dataset.column=labels[cell.cellIndex]
      if(table.closest('#alivelist')){
        const rate=panel?row.cells.length-3:row.cells.length-1
        row.cells[rate-1]?.classList.add('bf-motto')
        row.cells[rate]?.classList.add('bf-rate')
      }
    }
  }
  function list(){
    labelRows(board?.querySelector('table'))
    for(const button of form.querySelectorAll('[data-list]')){
      button.setAttribute('aria-pressed',String(button.dataset.list===form.elements.alivemode.value))
    }
  }
  list()
  refreshQuote()
  labelRows(form.querySelector('.bf-results table'))
  if(board)new MutationObserver(list).observe(board,{childList:true})
  if(panel)new MutationObserver(refreshQuote).observe(panel,{childList:true})
  form.addEventListener('input',refreshQuote)
  form.addEventListener('change',refreshQuote)
  form.addEventListener('click',e=>{
    const button=e.target.closest('[data-list],[data-action]')
    if(!button)return
    e.preventDefault()
    e.stopPropagation()
    if(form.inert||button.disabled)return
    const before=form.elements.alivemode.value
    form.elements.alivemode.value=button.dataset.list||before
    form.elements.gbmode.value=button.dataset.action||'none'
    const done=()=>{
      form.inert=false
      form.removeAttribute('aria-busy')
      list()
    }
    form.inert=true
    form.setAttribute('aria-busy','true')
    try{
      window.postCmd('alive','alive.php',{
        bypassDelay:true,timeout:18000,
        onSuccess:done,
        onError:({message})=>{
          form.elements.alivemode.value=before
          done()
          if(typeof window.showNotice==='function')window.showNotice(message)
        }
      })
    }catch(error){done();throw error}
  },true)
})()
