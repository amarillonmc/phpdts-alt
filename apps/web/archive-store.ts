import {computed,ref,shallowRef} from 'vue'
import {defineStore} from 'pinia'
import {api,t} from './ui.ts'
import type {Recording,ReplayFrame,Film} from '../../packages/protocol/replay.ts'
import {batch,openFilm,exportFilm,type LocalFilm} from '../../packages/protocol/replay-file.ts'
type Page={list:Recording[],more:boolean}
export const useArchive=defineStore('archive',()=>{
  const scope=ref<'mine'|'shared'|'local'>('mine')
  const loading=ref(false),online=ref(true),signedIn=ref(false),playing=ref(false),more=ref(false),saving=ref(false),trim=ref(true)
  const offset=ref(0),index=ref(0),speed=ref(1),selected=ref<Recording>(),list=ref<Recording[]>([])
  const frame=shallowRef<ReplayFrame>()
  const error=ref('')
  const pages=new Map<number,Promise<ReplayFrame[]>>()
  let generation=0,request=0,timer=0
  let stored:LocalFilm|undefined
  const duration=computed(()=>selected.value?new Date(selected.value.updated).getTime()-new Date(selected.value.started).getTime():0)
  const elapsed=computed(()=>frame.value&&selected.value?frame.value.at-new Date(selected.value.started).getTime():0)
  const last=computed(()=>Math.max((selected.value?.frames||1)-1,0))
  function problem(e:unknown){error.value=e instanceof Error?e.message:t('error')}
  function stop(){
    playing.value=false
    window.clearTimeout(timer)
    timer=0
  }
  async function enable(){
    try{online.value=(await api<{enabled:boolean}>('/v1/recording',{enabled:online.value?'0':'1'})).enabled}
    catch(e){problem(e)}
  }
  function page(i:number):Promise<ReplayFrame[]>{
    const start=Math.floor(i/batch)*batch
    if(!pages.has(start)){
      const token=generation
      const result=(stored?stored.read(start):api<Film>(`/v1/replays/${selected.value!.id}?start=${start}&limit=${batch}`)
        .then(p=>p.frames)).catch(e=>{if(token===generation)pages.delete(start);throw e})
      if(pages.size>=10)pages.delete(pages.keys().next().value!)
      pages.set(start,result)
    }
    return pages.get(start)!
  }
  async function advance(){
    window.clearTimeout(timer)
    if(!playing.value||!frame.value||index.value>=last.value)return stop()
    const n=index.value+1,current=frame.value,token=generation
    try{
      const data=await page(n)
      if(!playing.value||token!==generation||current!==frame.value)return
      const next=data[n%batch]
      if(!next)return stop()
      const delay=Math.max(150,Math.min(trim.value?4000:3600000,next.at-current.at)/speed.value)
      timer=window.setTimeout(()=>void seek(n,false),delay)
    }catch(e){stop();problem(e)}
  }
  async function seek(n:number,manual=true){
    if(manual)stop()
    const seq=++request,k=Math.min(Math.max(0,Math.floor(n)||0),last.value)
    const token=generation
    try{
      const rows=await page(k)
      if(seq!==request||token!==generation)return
      index.value=k
      frame.value=rows[k%batch]
      if(!frame.value)throw Error(t('error'))
      if(playing.value)void advance()
    }catch(e){stop();problem(e)}
  }
  async function toggle(){
    if(playing.value)return stop()
    if(index.value>=last.value)await seek(0)
    playing.value=true
    void advance()
  }
  async function select(record?:Recording,local?:LocalFilm,position=0){
    stop()
    generation++
    selected.value=record
    index.value=0
    frame.value=undefined
    pages.clear()
    stored=local
    if(record)await seek(position)
  }
  async function load(kind:'mine'|'shared'='mine',start=0,pin?:{id:string,position:number}){
    loading.value=true
    error.value=''
    try{
      scope.value=kind
      offset.value=Math.max(start,0)
      await select()
      const page=await api<Page>(`/v1/replays?scope=${kind}&start=${offset.value}`)
      if(scope.value!==kind||offset.value!==start)return
      list.value=page.list
      more.value=page.more
      if(pin){
        let item=page.list.find(r=>r.id===pin.id)
        if(!item){
          try{
            const r=await api<Film>('/v1/replays/'+pin.id+'?limit=1')
            if(!r.recording.published)throw Error()
            if(scope.value!==kind||offset.value!==start)return
            item=r.recording
            list.value.unshift(item)
          }catch{throw Error(t('linkError'))}
        }
        await select(item,undefined,pin.position)
      }else await select(page.list[0])
    }catch(e){problem(e)}
    finally{loading.value=false}
  }
  async function open(){
    try{
      signedIn.value=!!(await api<{user:unknown}>('/v1/me')).user
      if(signedIn.value)online.value=(await api<{enabled:boolean}>('/v1/recording')).enabled
      const params=new URLSearchParams(location.search)
      const id=params.get('r')
      if(id&&/^[a-f0-9]{32}$/.test(id)){
        const position=Number(params.get('frame')??1)-1
        await load('shared',0,{id,position:Number.isSafeInteger(position)?position:0})
      }else await load(signedIn.value?'mine':'shared')
    }catch(e){problem(e)}
  }
  async function change(action:'publish'|'private'|'delete'){
    const record=selected.value
    if(!record||scope.value!=='mine')return
    if(action!=='private'&&!confirm(t(action==='delete'?'deleteAsk':record.mode==='FCG'?'tableShareAsk':'shareAsk')))return
    try{
      await api('/v1/replays/'+record.id,{action})
      if(action==='delete')await load('mine',offset.value)
      else record.published=action==='publish'
    }catch(e){problem(e)}
  }
  async function save(){
    const record=selected.value
    if(!record||saving.value)return
    saving.value=true
    const token=generation
    try{
      const file=await exportFilm(record,page,()=>token===generation)
      if(!file||token!==generation)return
      const url=URL.createObjectURL(file)
      const anchor=document.createElement('a')
      anchor.href=url
      anchor.download=`BUFFALO-${record.round}-${record.id}.json`
      anchor.click()
      setTimeout(()=>URL.revokeObjectURL(url),2000)
    }catch(e){problem(e)}
    finally{saving.value=false}
  }
  async function file(e:Event){
    const target=e.target as HTMLInputElement
    const input=target.files?.[0]
    target.value=''
    if(!input)return
    try{
      const seq=++request
      const token=generation
      stop()
      const data=await openFilm(input)
      if(token!==generation||seq!==request)return
      error.value=''
      scope.value='local'
      list.value=[data.recording]
      more.value=false
      offset.value=0
      await select(data.recording,data)
    }catch{error.value=t('fileError')}
  }
  return {scope,list,selected,index,frame,signedIn,error,loading,online,offset,more,playing,saving,trim,speed,duration,elapsed,last,
    advance,seek,open,enable,load,select,toggle,stop,change,save,file}
})
