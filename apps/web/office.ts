import {defineStore} from 'pinia'
import {ref} from 'vue'
import {t} from './ui.ts'
export type Params=Record<string,string|number>
export interface RoomInfo {
  groomid:number,gamerule?:string,gamestate:number,gamenum:number,groomnums:number,gruleset:string,alivenum:number,validnum:number
}
export interface Overview {
  rank:number,actor:string,offset:number,counts:{rooms:number,accounts:number,pending:number},rooms:RoomInfo[]
}
export const roomName=(n:number)=>n?t('room',{n}):t('mainRoom')
export const plain=(s:unknown)=>String(s??'').replace(/<[^>]*>/g,'').replaceAll('&amp;','&')
export const stamp=(date:string|number)=>new Date(date).toLocaleString(document.documentElement.lang,{hour12:false})
export const asTime=(value:number)=>value?new Date(value*1000).toISOString().slice(0,16).replace('T',' '):'—'
export const join=(p:Params)=>new URLSearchParams(Object.entries(p).map(([k,v])=>[k,String(v)]))
const key=()=>Array.from(crypto.getRandomValues(new Uint8Array(16)),b=>b.toString(16).padStart(2,'0')).join('')
async function request<T>(path:string,fields:Params,save=false):Promise<T>{
  const url='/v1/admin'+(path?'/'+path:'')
  const json=path==='files'
  const res=await fetch(save?url:url+'?'+join(fields),save?{
    method:'POST',headers:{'X-DTS-Request':key(),...(json?{'Content-Type':'application/json'}:{})},
    body:json?JSON.stringify(fields):join(fields)
  }:{})
  if(!res.ok){
    let label=t('error')
    try{label=(await res.json()).error||label}catch{}
    throw Error(label)
  }
  return res.json()
}
export const get=<T>(path:string,fields:Params={})=>request<T>(path,fields)
export const post=<T=Record<string,unknown>>(path:string,fields:Params)=>request<T>(path,fields,true)
export const useOffice=defineStore('office',()=>{
  const overview=ref<Overview>()
  const pending=ref(0),dirty=ref(false),error=ref(''),message=ref('')
  async function run(work:()=>Promise<unknown>){
    error.value=''
    message.value=''
    pending.value++
    try{await work()}
    catch(e){error.value=e instanceof Error?e.message:t('error')}
    finally{pending.value--}
  }
  async function refresh(){overview.value=await get<Overview>('')}
  function discard(){
    if(dirty.value&&!confirm(t('discard')))return false
    dirty.value=false
    return true
  }
  return {overview,pending,message,error,dirty,run,refresh,discard}
})
