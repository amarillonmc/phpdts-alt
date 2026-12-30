<script setup lang="ts">
import {computed,onMounted,ref,shallowRef,watch} from 'vue'
import {get,post,stamp,useOffice} from './office.ts'
import {locale,t} from './ui.ts'
import ResourceGrid from './ResourceGrid.vue'
interface Entry {file:string,kind:string}
interface History {id:number,uid:number,state:string,at:string}
interface Version extends Entry{body:string,revision:string,history:History[],labels?:RecordText}
type RecordText=Record<string,string>
const o=useOffice()
const fileList=shallowRef<Entry[]>([]),active=shallowRef<Version>(),current=ref(''),filter=ref(''),kind=ref('')
const grid=ref(false)
const canGrid=computed(()=>active.value?.kind==='news'||active.value?.kind==='ui'||current.value.endsWith('.csv'))
const raw=ref(''),structured=ref(false),reference=ref('zh-Hans'),q=ref(''),start=ref(0)
const table=shallowRef<RecordText>({}),compare=shallowRef<RecordText>({})
const kinds=computed(()=>Array.from(new Set(fileList.value.map(x=>x.kind))))
const options=computed(()=>fileList.value.filter(row=>(!kind.value||row.kind===kind.value)&&row.file.toLowerCase().includes(filter.value.toLowerCase())))
const visibleFile=computed(()=>options.value.some(row=>row.file===current.value)?current.value:'')
const ids=computed(()=>{
  const term=q.value.trim().toLowerCase()
  return Object.keys(table.value).filter(k=>!term||k.includes(term)||table.value[k].toLowerCase().includes(term)||(compare.value[k]||'').toLowerCase().includes(term))
})
const batchSize=24
const selectedLang=computed(()=>active.value?.file.split('/')[1])
const languages={'zh-Hans':'简体中文','zh-Hant':'繁體中文','en':'English'}
const lines=computed(()=>ids.value.slice(start.value,start.value+batchSize))
const body=()=>structured.value?JSON.stringify(table.value,null,2)+'\n':raw.value
function parse(text:string){
  try{
    const data=JSON.parse(text)
    if(typeof data!=='object'||!data||Array.isArray(data)||Object.values(data).some(x=>typeof x!=='string'))throw Error()
    return data as RecordText
  }catch{throw Error(t('badJson'))}
}
watch(q,()=>{start.value=0})
function setValue(key:string,e:Event){
  table.value[key]=(e.target as HTMLTextAreaElement).value
  o.dirty=true
}
async function readReference(){
  const file=active.value?.file
  compare.value={}
  if(!file||active.value?.kind!=='labels')return
  const alternate=file.replace(/\/(zh-Hans|zh-Hant|en)\//, '/'+reference.value+'/')
  const item=await get<Version>('files',{file:alternate})
  compare.value=parse(item.body)
}
async function load(file:string){
  const item=await get<Version>('files',{file})
  active.value=item
  current.value=file
  raw.value=item.body
  structured.value=item.kind==='labels'
  grid.value=canGrid.value
  table.value=structured.value?parse(item.body):{}
  if(selectedLang.value===reference.value)reference.value=selectedLang.value==='en'?'zh-Hans':'en'
  start.value=0
  q.value=''
  o.dirty=false
  await readReference()
}
function switchFile(file:string){
  if(!file||o.pending||!o.discard())return
  void o.run(()=>load(file))
}
function formatToggle(){
  void o.run(async()=>{
    if(structured.value)raw.value=body()
    else{table.value=parse(raw.value);start.value=0}
    structured.value=!structured.value
  })
}
function updateRaw(text:string){
  if(structured.value)table.value=parse(text)
  else raw.value=text
  start.value=0
  o.dirty=true
}
async function preview(id:number){
  if(!o.discard())return
  const previous=await get<Version>('files',{file:current.value,version:id})
  updateRaw(previous.body)
  o.message=t('changePreview')
}
function save(){
  if(!active.value||!o.dirty||o.pending)return
  void o.run(async()=>{
    const file=active.value!.file
    await post('files',{action:'save',file,body:body(),revision:active.value!.revision})
    await load(file)
    o.message=t('fileSaved')
  })
}
function reload(){
  if(!o.discard())return
  void o.run(async()=>{
    await post('files',{action:'reload'})
    if(current.value)await load(current.value)
    o.message=t('refreshDone')
  })
}
function download(){
  const a=document.createElement('a')
  a.href=URL.createObjectURL(new Blob([body()],{type:'text/plain;charset=utf-8'}))
  a.download=current.value.replaceAll('/','-')
  a.click()
  setTimeout(()=>URL.revokeObjectURL(a.href),3000)
}
function upload(e:Event){
  const input=e.target as HTMLInputElement
  const file=input.files?.[0]
  input.value=''
  if(!file||!o.discard())return
  void o.run(async()=>{updateRaw(await file.text())})
}
onMounted(()=>o.run(async()=>{
  const listing=await get<{files:Entry[]}>('files')
  fileList.value=listing.files
  const first=listing.files.find(x=>x.file==='names/'+locale+'/items.json')||listing.files[0]
  if(first)await load(first.file)
}))
</script>
<template>
  <section class="pane editor">
    <div class="office-row">
      <h2>{{ t('files') }}</h2>
      <button v-if="(o.overview?.rank||0)>=7" :disabled="!!o.pending" @click="reload">{{ t('loadDisk') }}</button>
    </div>
    <div class="grid-inputs">
      <label>{{ t('folder') }}
        <select v-model="kind"><option value="">{{ t('all') }}</option><option v-for="k of kinds" :key="k" :value="k">{{ t(k) }}</option></select>
      </label>
      <label>{{ t('findFile') }} <input v-model="filter" type="search" placeholder="JSON / CSV" @keydown.enter="options[0]&&switchFile(options[0].file)"></label>
      <label class="wide">{{ t('currentFile') }} · {{ t('nRows',{n:options.length}) }}
        <select :value="visibleFile" :disabled="!!o.pending" @change="e=>{switchFile((e.target as HTMLSelectElement).value);(e.target as HTMLSelectElement).value=visibleFile}">
          <option value="" disabled>{{ t('choose') }}</option>
          <option v-for="row of options" :key="row.file" :value="row.file">{{ row.file }}</option>
        </select>
      </label>
    </div>
    <template v-if="active">
      <div class="office-row">
        <h3 class="break"><code>{{ current }}</code></h3>
        <span v-if="o.dirty" class="dirty">{{ t('draft') }}</span>
      </div>
      <p class="muted">{{ active.kind==='registration'?t('registrationTip'):t('changesLive') }}</p>
      <div class="office-row">
        <button v-if="active.kind==='labels'" @click="formatToggle">{{ t(structured?'raw':'entries') }}</button>
        <button v-if="canGrid" @click="grid=!grid">{{ t(grid?'raw':'entries') }}</button>
        <button :disabled="!!o.pending" @click="download">{{ t('export') }}</button>
        <label class="pick-file">{{ t('dropFile') }}<input type="file" accept=".csv,.json,.txt" @change="upload"></label>
        <button class="hot" :disabled="!!o.pending||!o.dirty" @click="save">{{ t('updateDisk') }}</button>
      </div>
      <template v-if="structured">
        <div class="office-row">
          <input v-model="q" type="search" :placeholder="t('findLabel')" :aria-label="t('findLabel')">
          <label>{{ t('compare') }}
            <select v-model="reference" @change="o.run(readReference)">
              <option v-for="(label,id) of languages" :key="id" :value="id">{{ label }}</option>
            </select>
          </label>
          <small>{{ t('nRows',{n:ids.length}) }}</small>
        </div>
        <div class="terms">
          <div class="entry" v-for="id of lines" :key="id">
            <code>{{ id }}</code>
            <p>{{ compare[id] }}</p>
            <textarea :aria-label="id" :value="table[id]" :rows="Math.max(1,Math.min(6,Math.ceil(table[id].length/32)))" @input="setValue(id,$event)"></textarea>
          </div>
          <p v-if="!lines.length">{{ t('noResult') }}</p>
        </div>
        <div class="office-row">
          <button :disabled="!start" @click="start-=batchSize">{{ t('back') }}</button>
          <small>{{ ids.length?start+1:0 }}–{{ start+lines.length }} / {{ ids.length }}</small>
          <button :disabled="start+batchSize>=ids.length" @click="start+=batchSize">{{ t('next') }}</button>
          <button class="hot" :disabled="!!o.pending||!o.dirty" @click="save">{{ t('updateDisk') }}</button>
        </div>
      </template>
      <template v-else-if="grid">
        <ResourceGrid :key="current" :file="current" :source="raw" :labels="active.labels"
          @change="v=>{raw=v;o.dirty=true}"/>
        <div class="office-row">
          <button class="hot" :disabled="!!o.pending||!o.dirty" @click="save">{{ t('updateDisk') }}</button>
        </div>
      </template>
      <textarea v-else v-model="raw" class="source" :aria-label="current" spellcheck="false" wrap="off" @input="o.dirty=true"></textarea>
      <details>
        <summary>{{ t('history') }} ({{ active.history.length }})</summary>
        <div class="office-row" v-for="row of active.history" :key="row.id">
          <small>#{{ row.id }} · {{ stamp(row.at) }} · UID {{ row.uid }} · {{ t(row.state) }}</small>
          <button :disabled="!!o.pending" @click="o.run(()=>preview(row.id))">{{ t('beforeChange') }}</button>
        </div>
      </details>
    </template>
  </section>
</template>
