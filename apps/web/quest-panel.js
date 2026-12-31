// The panel needs task progress only. Never fetch the whole game document:
// reading a round can consume messages intended for the next command.
const panelText=__BUFFALO_PANEL_TEXT__
let panelRefresh
function fetchLatestClbpara(){
  if(panelRefresh)return panelRefresh
  const initial=clbpara
  panelRefresh=(async()=>{
    const reply=await fetch('/v1/panel',{cache:'no-store',signal:AbortSignal.timeout(10000)})
    if(!reply.ok)return false
    const next=await reply.json()
    if(!next||typeof next!=='object'||initial!==clbpara)return false
    const state={...initial}
    for(const key of ['charge1','charge2','charge3','charge4','raid','quest','sis','fireseed',
      'fireseed_ui_state','fireseed_enhance_items','sendo_tasks','jiaotou_targets']){
      if(Object.hasOwn(next,key))state[key]=next[key]
      else delete state[key]
    }
    clbpara=state
    updateChargeProgressBars()
    updateFireseedTab()
    updateQuestPanel()
    return true
  })().catch(()=>false).finally(()=>{panelRefresh=null})
  return panelRefresh
}
async function manualUpdate(){
  const button=document.getElementById('update-button')
  if(!button||button.disabled)return
  const before=clbpara
  button.textContent=panelText.busy
  button.disabled=true
  try{
    if(await fetchLatestClbpara())showUpdateMessage(panelText.done)
    else if(before===clbpara)showUpdateMessage(panelText.error,'error')
  }finally{
    button.textContent=panelText.update
    button.disabled=false
  }
}
