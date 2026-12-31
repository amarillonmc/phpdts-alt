// Public entry point used by the shared chat form in all four layouts.
// Refreshes post only a cursor. Never transmit a draft on a polling request.
var refchat=null
var chat=(function(){
  'use strict'
  let timerDelay=15000,newsSequence=0,refreshing=false,again=false,sending=false,retry
  const byId=id=>document.getElementById(id)
  function operation(){
    return Array.from(crypto.getRandomValues(new Uint8Array(16)),b=>b.toString(16).padStart(2,'0')).join('')
  }
  function schedule(){
    clearTimeout(refchat)
    refchat=setTimeout(()=>{
      const mode=byId('sendmode')
      if(mode)update(mode.value==='news'?'news':'ref',timerDelay)
    },timerDelay)
  }
  function append(result,cursor){
    const floor=Number(cursor.value)||0
    const list=byId('chatlist')
    if(!list||!result.msg)return
    // Administrative feedback has no ID. Real chat entries have positive
    // IDs and appear newest-first, including when two replies overlap.
    const rows=result.msg
    const data=Array.isArray(rows)?rows.join(''):Object.keys(rows)
      .map(Number).filter(n=>Number.isSafeInteger(n)&&n>floor)
      .sort((a,b)=>b-a).map(n=>rows[n]).join('')
    if(data)list.insertAdjacentHTML('afterbegin',data)
    if(Number(result.lastcid)>floor)cursor.value=String(result.lastcid)
  }
  async function update(mode,delay){
    const selected=byId('sendmode'),cursor=byId('lastcid')
    if(!cursor||!selected)return
    const news=mode==='news',send=mode==='send'
    const field=byId('chatmsg'),button=byId('send')
    if(send)selected.value='ref'
    if(!news&&!send&&selected.value==='news')return
    if(send&&(sending||!field.value))return
    if(!news&&!send&&(refreshing||sending)){again=true;return}
    const panel=news?byId('newslist'):byId('chatlist')
    const warning=byId(send?'chat-send-issue':'chat-read-issue')
    const turn=news?++newsSequence:0
    clearTimeout(refchat)
    if(Number(delay)>0)timerDelay=Math.max(1000,Number(delay))
    const init={method:'POST',signal:AbortSignal.timeout(20000)}
    if(send){
      const text=field.value,type=document.forms.sendchat.elements.chattype.value
      if(!retry||retry.text!==text||retry.type!==type){
        retry={text,type,id:operation(),body:new URLSearchParams({
          sendmode:'send',lastcid:cursor.value,chattype:type,chatmsg:text
        })}
      }
      sending=button.disabled=true
      init.headers={'X-DTS-Request':retry.id}
      init.body=retry.body
    }else if(news){
      init.body=new URLSearchParams({sendmode:'news'})
    }else{
      refreshing=true
      init.body=new URLSearchParams({sendmode:'ref',lastcid:cursor.value})
    }
    try{
      const response=await fetch(news?'/news.php':'/chat.php',init)
      if(!response.ok)throw Error('Request failed')
      if(news){
        const html=await response.text()
        if(turn!==newsSequence)return
        panel.innerHTML=html
      }else{
        const result=await response.json()
        append(result,cursor)
        if(send){
          if(field.value===retry.text)field.value=''
          retry=undefined
        }
      }
      if(warning)warning.hidden=true
    }catch{
      if(warning&&(!news||turn===newsSequence))warning.hidden=false
    }finally{
      if(send)sending=button.disabled=false
      else if(!news)refreshing=false
      if(!sending&&!refreshing&&again&&selected.value==='ref'){
        again=false
        update('ref',timerDelay)
      }else schedule()
    }
  }
  return update
})()

