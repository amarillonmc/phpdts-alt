// Fireseed selections are scoped to this player's current round. The game
// sends inventory updates separately from the live follower health table.
const seedCopy=__BUFFALO_SEED_TEXT__
const seedSelectors={deploy:'fireseed_id_panel',items:'fireseed_item_id_panel',enhance:'enhance_fireseed_id_panel'}
const seedChosen=Object.create(null)
let seedQueue=Promise.resolve()
let seedLive={},seedRequest=0
function saveFireseedSelectToServer(key,id){
  if(!Object.hasOwn(seedSelectors,key)||!id)return
  seedChosen[key]=id
  // A slow response must not restore a choice the player has since changed.
  seedQueue=seedQueue.then(()=>new Promise((resolve,reject)=>{
    const data=new URLSearchParams({mode:'command',command:'special',
      sp_cmd:'sp_save_fireseed_select',select_type:key,fireseed_id:id})
    const xhr=new XMLHttpRequest()
    xhr.open('POST','command.php',true)
    xhr.timeout=15000
    xhr.onload=()=>{
      if(xhr.status!==200)return reject()
      if(!clbpara.fireseed_ui_state)clbpara.fireseed_ui_state={}
      clbpara.fireseed_ui_state[key]=id
      resolve()
    }
    xhr.onerror=xhr.ontimeout=xhr.onabort=reject
    xhr.send(data)
  })).catch(()=>{
    if(seedChosen[key]===id)showUpdateMessage(seedCopy.saveError,'error')
  })
}
function seedOptionName(id,level){
  const name=seedLive[id]?.name||seedCopy.fallback
  return name+' · '+seedCopy.level+' '+level+' · #'+id
}
function seedEntries(){
  return Object.entries(clbpara.fireseed||{}).filter(([,seed])=>seed&&seed.level)
}
function updateFireseedSelects(){
  const entries=seedEntries()
  for(const [key,name] of Object.entries(seedSelectors)){
    const select=document.getElementById(name)
    if(!select)continue
    const saved=String(seedChosen[key]||clbpara.fireseed_ui_state?.[key]||select.value||'')
    select.replaceChildren()
    for(const [id,seed] of entries)select.add(new Option(seedOptionName(id,seed.level),id,false,id===saved))
    if(!entries.length)select.add(new Option(seedCopy.empty,''))
  }
}
function seedHeaders(table){
  const rows=table.rows
  if(!rows.length)return
  const headers=Array.from(rows[0].cells,cell=>{
    cell.scope='col'
    return cell.textContent
  })
  for(const row of Array.from(rows).slice(1))for(const cell of row.cells){
    if(cell.colSpan>1)continue
    const label=headers[cell.cellIndex]
    cell.dataset.col=label
    const radio=cell.querySelector('input[type="radio"]')
    if(radio)radio.setAttribute('aria-label',seedCopy.pick+' · '+row.cells[0].textContent)
  }
}
function paintSeeds(table,live,stale){
  if(!table.isConnected)return
  const modes=Array.from(document.getElementById('deploy_mode_panel')?.options||[],o=>o.textContent)
  const missing=seedCopy.unknown
  for(;table.rows.length>1;)table.deleteRow(1)
  const entries=seedEntries()
  if(!entries.length||stale){
    const note=table.insertRow().insertCell()
    note.colSpan=9
    note.textContent=stale?seedCopy.unavailable:seedCopy.empty
  }
  for(const [id,summary] of entries){
    const s=live[id]||summary
    const row=table.insertRow()
    row.dataset.seed=id
    const name=document.createElement('span')
    name.className=s.alive===false?'red':'yellow'
    name.textContent=s.name||seedCopy.fallback+' #'+id
    row.insertCell().appendChild(name)
    for(const value of [s.level,modes[s.mode],s.pls==null?missing:getPlsName(s.pls),
      s.hp==null?missing:s.hp+'/'+s.mhp,s.sp==null?missing:s.sp+'/'+s.msp,s.att,s.def,id]){
      row.insertCell().textContent=value??missing
    }
    for(const control of Object.values(seedSelectors)){
      const opt=Array.from(document.getElementById(control)?.options||[]).find(o=>o.value===id)
      if(opt)opt.textContent=seedOptionName(id,s.level)
    }
  }
  seedHeaders(table)
}
function updateFireseedTab(){
  const tab=document.getElementById('fireseed-tab')
  if(!tab)return
  updateFireseedSelects()
  updateFireseedItemsList()
  for(const table of tab.querySelectorAll('.fireseed-items .fireseed-table'))seedHeaders(table)
  const selected=document.getElementById(seedSelectors.items)
  if(selected?.value)updateFireseedItems(selected.value)
  updateFireseedEnhanceItems()
  const table=tab.querySelector('.fireseed-table')
  if(!table)return
  const cur=++seedRequest
  table.classList.add('bf-seed-status')
  // Only the active roster needs a fresh snapshot. The first page load,
  // song and quest panels stay independent of this additional request.
  if(!seedEntries().length||!isPanelOpen()||!tab.classList.contains('active')){
    paintSeeds(table,seedLive,false)
    return
  }
  fetchFireseedRealTimeData().then(data=>{
    if(cur!==seedRequest)return
    seedLive=data
    paintSeeds(table,data,false)
  },()=>{
    if(cur===seedRequest)paintSeeds(table,seedLive,true)
  })
}
