export type Labels=Record<string,string>
const strings:Labels=JSON.parse(document.querySelector('#interface-copy')?.textContent||'{}')
export const locale=document.documentElement.lang||'en'
export const t=(key:string,args:Record<string,string|number>={})=>(strings[key]??key).replace(/\{(\w+)\}/g,(s,k)=>String(args[k]??s))
export const pad=(n:number)=>String(n).padStart(2,'0')
export const date=(at:string|number)=>new Date(at).toLocaleString(locale,{month:'short',day:'numeric',hour:'2-digit',minute:'2-digit',hour12:false})
export const clock=(dt:number)=>{
  const seconds=Math.max(0,Math.floor(dt/1000))
  return (seconds>=3600?pad(Math.floor(seconds/3600))+':':'')+pad(Math.floor(seconds/60)%60)+':'+pad(seconds%60)
}
export async function api<T>(url:string,fields?:Record<string,string>):Promise<T>{
  const response=await fetch(url,fields?{method:'POST',body:new URLSearchParams(fields)}:{})
  if(!response.ok){
    let message=t('error')
    try{message=(await response.json()).error||message}catch{}
    throw Error(message)
  }
  return response.json()
}
export async function prefer(choice:Record<string,string>){
  await api('/v1/preferences',choice)
  location.reload()
}
