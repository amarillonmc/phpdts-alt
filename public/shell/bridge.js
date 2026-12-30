// Shared by the original three layouts and the multilingual shell.
(function(){
  'use strict'
  const originalOpen=XMLHttpRequest.prototype.open
  function operation(){
    const bytes=crypto.getRandomValues(new Uint8Array(16))
    return Array.from(bytes,b=>b.toString(16).padStart(2,'0')).join('')
  }
  XMLHttpRequest.prototype.open=function(method,url){
    const res=originalOpen.apply(this,arguments)
    const target=new URL(url,location.href)
    if(String(method).toUpperCase()==='POST'&&target.origin===location.origin&&
      /^\/(?:command|index|valid|alive|gambling|user_profile|vn_create|vn_postitem|messages|user|fireseed_shop)\.php$/.test(target.pathname)){
      this.setRequestHeader('X-DTS-Request',operation())
    }
    return res
  }
  window.forEachMessage=function(action){
    for(const box of document.querySelectorAll('.message_sl'))action.call(box)
  }
  window.buffaloPreference=async function(change){
    const res=await fetch('/v1/preferences',{method:'POST',body:new URLSearchParams(change)})
    if(res.ok)location.replace(location.pathname+location.search+location.hash)
  }
  window.stopRecording=function(){return window.buffaloRecording(false)}
  window.startRecording=function(){return window.buffaloRecording(true)}
  window.buffaloRecording=async function(enabled){
    const res=await fetch('/v1/recording',{method:'POST',body:new URLSearchParams({enabled:enabled?'1':'0'})})
    if(res.ok){
      const link=document.querySelector('[data-bf-record],a[onclick*="Recording()"]')
      if(link){
        const lang=document.documentElement.lang
        const start=link.dataset.start||(lang==='en'?'Start recording':lang==='zh-Hant'?'開始錄影':'开始录像')
        const stop=link.dataset.stop||(lang==='en'?'Stop recording':lang==='zh-Hant'?'停止錄影':'停止录像')
        link.textContent=enabled?stop:start
        link.setAttribute('onclick',(enabled?'stopRecording()':'startRecording()')+';return false')
      }
    }
  }
  function streams(){
    if(!window.EventSource||!document.getElementById('gamecmd'))return
    const events=new EventSource('/v1/events')
    let notify
    events.addEventListener('chat',()=>{
      clearTimeout(notify)
      notify=setTimeout(()=>{
        if(typeof window.chat==='function'&&document.getElementById('chatmsg'))window.chat('ref',15000)
      },350)
    })
    window.addEventListener('pagehide',()=>events.close(),{once:true})
  }
  document.addEventListener('DOMContentLoaded',streams,{once:true})
})()
