// Field labels come from the localized table header. Keep the original inputs
// and their order so keyboard navigation and the form payload don't change.
;(function(){
  'use strict'
  for(const table of document.querySelectorAll('center table')){
    const [head,...rows]=table.rows
    if(!head||!head.cells[0]?.matches('.b1')||!rows.length)continue
    const labels=[...head.cells].map(cell=>cell.textContent.trim())
    table.classList.add('bf-submission')
    if(table.closest('form[name=vn_postitem],form[name=vn_creation_form]'))table.classList.add('bf-entry-grid')
    for(const row of rows){
      for(const field of row.cells){
        const name=labels[field.cellIndex]
        if(!name){
          if(!field.querySelector('input,button,a')&&/^[→↪]$/.test(field.textContent.trim()))field.classList.add('bf-flow')
          continue
        }
        field.dataset.column=name
        for(const input of field.querySelectorAll('input:not([type=hidden]),select')){
          if(input.hasAttribute('aria-label'))continue
          input.setAttribute('aria-label',input.closest('[tooltip2]')?.getAttribute('tooltip2')||name)
        }
        if(field.querySelector('select')&&field.querySelector('[type=button]'))field.classList.add('bf-attributes')
      }
    }
  }

  const form=document.querySelector('[data-page=vn_postitem] form[name=vn_postitem]')
  if(!form)return
  const hint=document.getElementById('vmixprint')
  hint?.setAttribute('role','status')
  const labels=new Map()
  for(const entry of document.querySelectorAll('#vsnamelist option[label]'))labels.set(entry.value,entry.label)
  for(const field of form.querySelectorAll('input[name^=vsname]')){
    const note=document.createElement('span')
    note.className='bf-ingredient'
    note.id='hint-'+field.name
    field.setAttribute('aria-describedby',note.id)
    field.after(note)
    const update=()=>{note.textContent=labels.get(field.value.trim())||''}
    update()
    field.addEventListener('input',update)
  }
  const action=form.querySelector('input[data-publish]')
  if(action)action.addEventListener('click',()=>{
    if(action.disabled)return
    action.disabled=true
    const unlock=()=>{action.disabled=false}
    form.elements.vnmode.value='postmode'
    window.postCmd('vn_postitem','vn_postitem.php',{
      timeout:30000,bypassDelay:true,onSuccess:unlock,
      onError:({message})=>{unlock();if(hint)hint.textContent=message}
    })
  })
})()
