// Keep every cell in the HTML, including rows beyond the first screen.
// Search and filtering use only text that the browser is already displaying.
(function(){
  'use strict'
  const form=document.getElementById('bf-drop-filter')
  const table=document.getElementById('bf-drop-table')
  if(!form||!table)return
  const {query,place,wave}=form.elements
  const count=form.querySelector('output b')
  const empty=document.getElementById('bf-drop-none')
  Array.from(table.tHead.rows[0].cells).forEach((el,i)=>{
    table.style.setProperty('--drop-'+(i+1),JSON.stringify(el.textContent))
  })
  const rows=Array.from(table.tBodies,body=>[body,Array.from(body.rows)])
  const normalized=s=>s.normalize('NFKC').toLowerCase().replace(/[\u2018\u2019]/g,"'").trim()
  const labels=new WeakMap()
  function name(row){
    if(!labels.has(row))labels.set(row,normalized(Array.from(row.cells,cell=>cell.textContent).join(' ')))
    return labels.get(row)
  }
  function apply(){
    const terms=normalized(query.value).split(/\s+/).filter(Boolean)
    const p=place.value,w=wave.value
    let matches=0
    for(const [section,group] of rows){
      const start=matches
      for(const row of group){
        const hidden=!!((p&&row.dataset.p!==p)||(w&&row.dataset.w!==w)||terms.some(s=>!name(row).includes(s)))
        if(row.hidden!==hidden)row.hidden=hidden
        if(!hidden)matches++
      }
      section.hidden=start===matches
      // An active filter can leave groups containing very few rows.
      section.classList.toggle('filtered',matches-start!==group.length)
    }
    count.textContent=String(matches)
    empty.hidden=matches!==0
  }
  form.addEventListener('submit',e=>{e.preventDefault();apply()})
  form.addEventListener('input',e=>{if(!e.isComposing)apply()})
  form.addEventListener('compositionend',apply)
  form.addEventListener('reset',event=>{
    // A native reset would also replace the children of <output>, and
    // input listeners run before the browser restores the select values.
    event.preventDefault()
    query.value=''
    place.value=''
    wave.value=''
    apply()
  })
  form.hidden=false
  // Back/forward navigation may restore controls from the browser cache.
  addEventListener('pageshow',()=>{if(query.value||place.value||wave.value)apply()})
})()
