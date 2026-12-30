import {computed,nextTick,onMounted,onUnmounted,ref,shallowRef,watch} from 'vue'
import {wearables,themes,encodeLook,decodeLook,assertSwatches,assertWardrobe,type Theme,type Look,type Wardrobe,type Wearable,type Swatches} from '../../packages/protocol/appearance.ts'
import {portrait} from '../../packages/protocol/portrait.ts'
import {t} from './ui.ts'

const windows:Record<Wearable,string>={
  hair:'27 0 208 208',face:'60 69 140 140',hat:'25 -19 210 210',accef:'61 69 138 138',
  top:'55 144 150 150',coat:'39 124 182 182',bottom:'57 190 146 146',shoe:'61 234 138 138',
  accen:'85 140 90 90',back:'-10 45 280 280',acceh:'151 161 108 108',motion:'-51 8 362 362'
}
export const pictograms:Record<Wearable,string>={
  hair:'M4 20v-9a8 8 0 0 1 16 0v9m-16-8q6-1 9-7 1 5 7 7M7 14v4m10-4v4',
  face:'M3 11a9 9 0 1 0 18 0 9 9 0 1 0-18 0M8 9v1m8-1v1m-7 4q3 3 6 0',
  hat:'M5 14l1-8 3-2 3 2 3-2 3 2 1 8m-14-3h14M3 15q9-2 18 0v3q-9 2-18 0z',
  accef:'M3 10h7v3a3 3 0 0 1-7 0zM14 10h7v3a3 3 0 0 1-7 0zM10 11h4m-11 0-1-3m19 3 1-3',
  top:'M8 4q4 5 8 0l6 4-2 5-3-1v9H7v-9l-3 1-2-5z',
  coat:'M9 3h6l6 6-2 11-2-1-1 2H8l-1-2-2 1L3 9zM8 5l4 7 4-7m-4 7v9',
  bottom:'M7 4h10l4 15q-9 2-18 0zM7 8h10m-7 3-1 8m5-8 1 8',
  shoe:'M4 6h6l2 5 7 3q2 1 2 5H3v-4zM3 16h17m-4-4-1 2m-2-4-1 2',
  accen:'M3 4v3q0 7 9 7 9 0 9-7V4M12 14l3 3-3 4-3-4z',
  back:'M12 12 3 5q-2 10 5 11l-1 3 5-4 5 4-1-3q7-1 5-11zM12 10V7',
  acceh:'M11 3q8 6 8 12a7 7 0 0 1-14 0q0-4 3-5l1 2zM12 13q5 5 0 8-5-3 0-8z',
  motion:'M13 5a2 2 0 1 0 4 0 2 2 0 1 0-4 0M4 11l5-3 5 1 2 4 5-1m-8-3-3 6 5 1 1 5m-6-6-3 4H3'
}
const url=(svg:string)=>'data:image/svg+xml;charset=UTF-8,'+encodeURIComponent(svg)
const atRandom=<T>(values:T[])=>values[Math.floor(Math.random()*values.length)]
const required=new Set<Wearable>(['face','top','hair','bottom','shoe'])
const rowsPerPage=12

export function useStudio(){
  const {colors,parts}:{colors:Swatches,parts:Wardrobe}=JSON.parse(document.getElementById('studio-options')!.textContent!)
  assertSwatches(colors)
  assertWardrobe(parts)
  const slot=ref<Wearable>('hair')
  const theme=ref<'all'|Theme>('all')
  const page=ref(0)
  const light=ref(0)
  const compare=ref(false)
  const error=ref(''),partError=ref('')
  const inputCode=ref(''),number=ref('')
  const sharing=ref<HTMLDialogElement>()
  const fallbackText=ref<HTMLInputElement>()
  const manual=ref(''),copyStatus=ref('')
  const initial:Look={hair:parts.general.hair[0],face:parts.general.face[2],top:parts.general.top[2],bottom:parts.general.bottom[0],shoe:parts.general.shoe[0],hat:parts.general.hat[1],back:parts.general.back[0],acceh:parts.general.acceh[0]}
  const current=shallowRef<Look>(initial)
  const original=shallowRef<Look>(initial)
  const undo=shallowRef<Look[]>([]),redo=shallowRef<Look[]>([])
  const code=computed(()=>encodeLook(current.value))
  const originalCode=computed(()=>encodeLook(original.value))
  const changed=computed(()=>code.value!==originalCode.value)
  const source=computed(()=>url(portrait(compare.value?original.value:current.value,colors)))
  const asLink=computed(()=>location.origin+'/studio/#look='+code.value)
  const currentId=computed(()=>current.value[slot.value])
  const partName=computed(()=>currentId.value===undefined?t('useDefault'):String(currentId.value))
  const selectedIds=(s:Wearable)=>theme.value==='all'?undefined:parts.by_color[theme.value][s]
  const themed=computed(()=>!!selectedIds(slot.value)?.length)
  function values(s:Wearable){
    const preferred=selectedIds(s)
    if(preferred?.length)return preferred
    if(theme.value!=='all')return parts.general[s]
    return [...new Set([...parts.general[s],...themes.flatMap(key=>parts.by_color[key][s]||[])])]
  }
  const options=computed(()=>values(slot.value))
  const count=computed(()=>Math.ceil(options.value.length/rowsPerPage))
  const tiles=computed(()=>options.value.slice(page.value*rowsPerPage,(page.value+1)*rowsPerPage).map(id=>{
    const svg=portrait({...current.value,[slot.value]:id},colors)
      .replace('viewBox="0 0 260 380" width="260" height="380"','viewBox="'+windows[slot.value]+'" width="196" height="196"')
    return {id,url:url(svg)}
  }))
  function selectedPage(){
    const at=currentId.value==null?-1:options.value.indexOf(currentId.value)
    page.value=at<0?0:Math.floor(at/rowsPerPage)
  }
  watch([slot,theme],()=>{selectedPage();number.value='';partError.value=''})
  function apply(next:Look,replace=false){
    const updated=encodeLook(next)
    if(!replace&&updated===code.value)return
    if(replace){original.value=next;undo.value=[]}
    else undo.value=undo.value.slice(-59).concat(current.value)
    redo.value=[]
    current.value=next
    copyStatus.value=''
    number.value='';partError.value=''
    if(replace)selectedPage()
  }
  function pick(id?:number){
    const next={...current.value}
    if(id===undefined)delete next[slot.value]
    else next[slot.value]=id
    apply(next)
  }
  function shuffle(){
    const next={...current.value}
    for(const s of wearables){
      if(required.has(s)||Math.random()<0.52)next[s]=atRandom(values(s))
      else delete next[s]
    }
    apply(next)
    selectedPage()
  }
  function historyStep(back:boolean){
    const from=back?undo:redo,to=back?redo:undo
    if(!from.value.length)return
    to.value=to.value.concat(current.value)
    current.value=from.value.at(-1)!
    from.value=from.value.slice(0,-1)
    number.value='';partError.value=''
    selectedPage()
  }
  let timer:number|undefined
  function notify(text:string){
    clearTimeout(timer)
    copyStatus.value=text
    timer=window.setTimeout(()=>copyStatus.value='',2400)
  }
  function importText(value:string,replace=false){
    const match=value.trim().match(/(?:^|#look=)(SF1-[A-Za-z0-9_-]+)$/i)
    try{
      if(!match)throw Error('format')
      const look=decodeLook(match[1])
      apply(look,replace)
      selectedPage()
      error.value=''
      inputCode.value=''
      sharing.value?.close()
      return true
    }catch{error.value=t('badCode');return false}
  }
  function setNumber(){
    try{
      if(!/^\d{1,10}$/.test(number.value.trim()))throw Error('number')
      pick(Number(number.value))
      selectedPage()
      partError.value=''
    }catch{partError.value=t('badPart')}
  }
  function showImport(){
    inputCode.value=manual.value=error.value=''
    sharing.value?.showModal()
  }
  async function copy(value:string){
    try{
      await navigator.clipboard.writeText(value)
      notify(t('copied'))
    }catch{
      manual.value=value
      sharing.value?.showModal()
      await nextTick()
      fallbackText.value?.select()
    }
  }
  const hashChange=()=>{
    if(location.hash&&!importText(location.hash,true)){
      manual.value=''
      inputCode.value=location.hash.slice(6,106)
      sharing.value?.showModal()
    }
  }
  const stopCompare=()=>{compare.value=false}
  watch(code,(value)=>{
    if(location.hash!=='#look='+value)history.replaceState(null,'','#look='+value)
  })
  onMounted(()=>{
    hashChange()
    window.addEventListener('hashchange',hashChange)
    window.addEventListener('blur',stopCompare)
  })
  onUnmounted(()=>{
    clearTimeout(timer)
    window.removeEventListener('hashchange',hashChange)
    window.removeEventListener('blur',stopCompare)
  })
  return {wearables,themes,current,slot,theme,themed,page,count,tiles,light,compare,currentId,partName,source,
    changed,undo,redo,historyStep,shuffle,pick,setNumber,number,partError,error,inputCode,importText,showImport,
    code,asLink,sharing,fallbackText,copyStatus,copy,manual,reset:()=>{apply(original.value);selectedPage()}}
}
