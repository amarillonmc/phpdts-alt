// The supplied card data, drag/drop handlers and server rules remain shared
// by the four skins. Keep localized copy outside string concatenation.
const songPanelText=__BUFFALO_SIS_TEXT__
function songPanelSummary(n,extra,used){
  const copy=songPanelText
  const head=document.createElement('div')
  head.className='sis-status-box'
  head.dataset.sisPanel='1'
  function add(host,tag,style,text){
    const node=document.createElement(tag)
    node.className=style
    if(text!=null)node.textContent=String(text)
    host.append(node)
    return node
  }
  const numbers=add(head,'div','bf-song-stats')
  function count(title,value){
    const cell=add(numbers,'div','bf-song-stat')
    add(cell,'span','',title)
    add(cell,'strong','',value)
  }
  count(copy.verse,n+' / 8')
  count(copy.outro,extra+' / 6')
  if(n===8)count(copy.recovery,(15+5*extra)+'%')
  const shop=add(head,'div','bf-song-shop')
  add(shop,'span','',copy.shop)
  for(const letter of ['A','B','C','D']){
    const usedUp=used.includes(letter)
    const point=add(shop,'span','bf-note'+(usedUp?' is-used':''),letter)
    point.setAttribute('aria-label',letter+' · '+(usedUp?copy.used:copy.unused))
    point.title=point.getAttribute('aria-label')
  }
  add(head,'div','bf-song-rule',copy.reuse)
  add(head,'p','bf-song-next',n===8?copy.arrange:copy.find)
  if(n===8){
    const tip=add(head,'details','bf-song-tip')
    add(tip,'summary','',copy.tip)
    add(tip,'p','',copy.noSound)
  }
  const status=add(head,'span','bf-song-sync')
  status.setAttribute('role','status')
  return head.outerHTML
}
// Multiple short drags may occur before the first POST returns. Preserve their
// order across HTTP connections. A manual save/perform carries its own order.
let songSavePending=Promise.resolve()
function sisSyncOrderSilent(orderArr){
  const value=orderArr.join(',')
  const hint=text=>{
    const slot=document.querySelector('#sis-board .bf-song-sync')
    if(slot)slot.textContent=text
  }
  songSavePending=songSavePending.then(()=>new Promise(resolve=>{
    const xhr=new XMLHttpRequest()
    const fd=new FormData()
    fd.append('mode','sis')
    fd.append('command','sort_silent')
    fd.append('sis_order',value)
    xhr.open('POST','command.php',true)
    xhr.timeout=12000
    xhr.addEventListener('loadend',()=>{
      hint(xhr.status===200?'':songPanelText.retry)
      resolve()
    },{once:true})
    xhr.send(fd)
  })).catch(()=>hint(songPanelText.retry))
}
function songPanelCommand(cmd,order){
  songSavePending.then(()=>sisCmd(cmd,order))
}
