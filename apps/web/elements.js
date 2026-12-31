// A lookup returns both the notebook and a new command form. Keep the
// checked slots in memory for that request only, if the inventory, actor,
// menu and round still have the same server-provided tag.
function recipeSelection(form){
  if(form?.id!=='maincmd'||!form.querySelector('[name=itemindex]'))return
  const tag=document.getElementById('bf-draft')?.value
  if(!tag?.includes(':itemmix.'))return
  const selected=[]
  for(let i=1;i<=6;i++){
    const slot=document.getElementById('mitm'+i)
    if(slot?.checked)selected.push(slot.id)
  }
  return ()=>{
    if(document.getElementById('bf-draft')?.value!==tag)return
    for(const id of selected){
      const slot=document.getElementById(id)
      if(slot?.type==='checkbox'&&!slot.disabled)slot.checked=true
    }
  }
}

// Stored rows use IDs and numeric amounts. The wording and punctuation of
// the summary never feed into the next selection or into the request.
function getEmitmeR(which){
  if(which===1){
    const limit=Number($('emitme_max_r').value)
    $('s_emitme_max').textContent=Math.ceil(Number($('emax').value)*limit/100)
  }else{
    const ratio=Number($('emitme_r').value)
    $('s_emitme_r').textContent=ratio
    $('s_emitms_r').textContent=100-ratio
    $('sr_warning').hidden=ratio>=21&&ratio<=79
  }
}
function selectedElements(){
  const raw=$('emixlist').value
  if(!raw)return []
  const amounts=$('emixnums').value.split('+')
  return raw.split('+').map((id,i)=>[Number(id),Number(amounts[i])])
}
function showElementError(key){
  const msg=$('element-alert')
  msg.textContent=key?msg.closest('.element-plan').dataset[key]:''
  return false
}
function replaceElements(rows,quick=false){
  if(!Array.isArray(rows)||rows.length>6)return showElementError('limit')
  const stock=Array.from({length:6},(_,i)=>Number($('maxe'+i+'num')?.defaultValue||0))
  const summary=[]
  for(const entry of rows){
    if(!Array.isArray(entry)||entry.length!==2)return showElementError('invalid')
    const [id,n]=entry
    if(!Number.isInteger(id)||id<0||id>=6||!Number.isSafeInteger(n)||n<=0)return showElementError('invalid')
    stock[id]-=n
    if(stock[id]<0)return showElementError(quick?'quick':'stock')
    summary.push($('edesc'+id).textContent+' × '+n)
  }
  for(const [id,n] of stock.entries()){
    const input=$('e'+id+'num')
    if(!input)continue
    input.max=String(n)
    input.value=String(n)
    $('estock'+id).textContent='/ '+n
  }
  $('emixlist').value=rows.map(row=>row[0]).join('+')
  $('emixnums').value=rows.map(row=>row[1]).join('+')
  $('emixinfo').textContent=summary.join(' › ')
  $('emixinfotop').hidden=rows.length===0
  showElementError('')
  return true
}
function AddElementsToList(id,value){
  const rows=selectedElements()
  rows.push([id,Number(value)])
  replaceElements(rows)
}
function AddMixElements(recipe){
  replaceElements(recipe,true)
}
function removeElements(all){
  replaceElements(all?[]:selectedElements().slice(0,-1))
}
function validateElements(){
  return $('emixlist').value!==''||showElementError('invalid')
}

