<script setup lang="ts">
import {computed,ref,shallowRef,watch} from 'vue'
import {columnsFor,deleteRow,insertCopy,tableRows,tableText} from '../../packages/protocol/resource-table.ts'
import {t} from './ui.ts'
const props=defineProps<{file:string,source:string,labels?:Record<string,string>}>()
const emit=defineEmits<{change:[body:string]}>()
const csv=computed(()=>props.file.endsWith('.csv'))
const columns=computed(()=>csv.value?columnsFor(props.file):['简体中文','繁體中文','English'])
const records=shallowRef<string[][]>([])
const keys=shallowRef<string[]>([])
const query=ref(''),start=ref(0),invalid=ref(false)
const batch=csv.value?12:10
let previous=''
function readSource(text:string){
  if(text===previous&&text.length)return
  previous=text
  invalid.value=false
  start.value=0
  if(csv.value){records.value=tableRows(text);return}
  try{
    const rows=JSON.parse(text)
    keys.value=Object.keys(rows)
    records.value=keys.value.map(k=>{
      if(!Array.isArray(rows[k])||rows[k].length!==3||!rows[k].every((v:unknown)=>typeof v==='string'))throw Error()
      return rows[k]
    })
  }catch{invalid.value=true;records.value=[]}
}
watch(()=>props.source,readSource,{immediate:true})
watch(query,()=>{start.value=0})
const caption=(raw:string)=>raw.replace(/⟦[a-z]\d{5}⟧|⟪\d{6}⟫/g,s=>props.labels?.[s]??s)
const positions=computed(()=>{
  const term=query.value.toLocaleLowerCase().trim()
  const result:number[]=[]
  records.value.forEach((row,i)=>{
    if(csv.value&&row.length<2)return
    if(term){
      const combined=(csv.value?String(i/2+1):keys.value[i])+' '+row.join(' ')
      if(!combined.toLocaleLowerCase().includes(term)&&!caption(combined).toLocaleLowerCase().includes(term))return
    }
    result.push(i)
  })
  return result
})
const page=computed(()=>positions.value.slice(start.value,start.value+batch))
function update(){
  const raw=csv.value?tableText(records.value):JSON.stringify(Object.fromEntries(keys.value.map((key,i)=>[key,records.value[i]])),null,2)+'\n'
  previous=raw
  emit('change',raw)
}
function change(index:number,col:number,event:Event){
  const field=event.target as HTMLInputElement
  const cells=records.value[index]!
  const old=cells[col]!
  cells[col]=field.value
  if(csv.value&&tableRows(cells.join(','))[0]?.length!==cells.length){
    field.value=old
    cells[col]=old
    field.setCustomValidity(t('commaHint'))
    field.reportValidity()
    return
  }
  field.setCustomValidity('')
  const preview=field.parentElement?.querySelector('small')
  if(preview)preview.textContent=caption(field.value)===field.value?'':caption(field.value)
  update()
}
function adjust(index:number,copy:boolean){
  if(!copy&&!confirm(t('deleteConfirm',{n:index/2+1})))return
  const rows=records.value.slice()
  if(copy)insertCopy(rows,index)
  else deleteRow(rows,index)
  records.value=rows
  if(start.value&&positions.value.length<=start.value)start.value-=batch
  update()
}
</script>
<template>
  <div class="resource-grid">
    <div class="office-row">
      <input v-model="query" type="search" :placeholder="t('findLabel')" :aria-label="t('findLabel')">
      <small>{{ t('nRows',{n:positions.length}) }}</small>
    </div>
    <p v-if="invalid" class="dirty">{{ t('badJson') }}</p>
    <p v-else-if="!page.length">{{ t('noResult') }}</p>
    <div v-for="i of page" :key="i" class="sheet-row">
      <div class="office-row">
        <code>{{ csv?'#'+(i/2+1):keys[i] }}</code>
        <template v-if="csv">
          <button @click="adjust(i,true)">{{ t('copyRow') }}</button>
          <button @click="adjust(i,false)">{{ t('deleteRow') }}</button>
        </template>
      </div>
      <div :class="csv?'sheet-cells':'parallel-labels'">
        <template v-for="(value,j) of records[i]" :key="j">
          <label v-if="!csv||j+1!==records[i]?.length||value.length>0" :class="{wider:csv&&(/⟦|⟪|[{]/.test(value)||value.length>12)}">
            {{ csv?(columns[j]?t(columns[j]!):'#'+(j+1)):columns[j] }}
            <input v-if="csv" :aria-label="(i/2+1)+' · '+t(columns[j]||'value')" :value="value" @input="change(i,j,$event)">
            <textarea v-else :aria-label="keys[i]+' · '+columns[j]" :value="value" :rows="Math.max(2,Math.min(10,Math.ceil(value.length/22)))" @input="change(i,j,$event)"></textarea>
            <small v-if="csv">{{ caption(value)===value?'':caption(value) }}</small>
          </label>
        </template>
      </div>
    </div>
    <div class="office-row">
      <button :disabled="!start" @click="start-=batch">{{ t('back') }}</button>
      <small>{{ positions.length?start+1:0 }}–{{ start+page.length }} / {{ positions.length }}</small>
      <button :disabled="start+batch>=positions.length" @click="start+=batch">{{ t('next') }}</button>
    </div>
  </div>
</template>
