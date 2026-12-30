<script setup lang="ts">
import {computed,ref,onMounted} from 'vue'
import {get,post,useOffice,plain,asTime,type Params} from './office.ts'
import {t} from './ui.ts'
const props=defineProps<{mode:'submissions'|'recipes'}>()
interface Submission {
  id:number,iid:number,creator:string,summary:string[],content:unknown,stamp:string,note:string,status:number,spent:number,
  updated:number,istatus:number,itm:string,itmk:string,itme:number,itms:string,itmsk:string,stf0:string,stf1:string,stf2:string,stf3:string,stf4:string
}
interface Queue{rows:Submission[],next:boolean,count:number,enabled:boolean,version:string}
const o=useOffice(),isCreation=computed(()=>props.mode==='submissions')
const status=ref('0'),kind=ref('npc'),source=ref('pending'),quota=ref(0),queue=ref<Queue>(),offset=ref(0)
const service=computed(()=>isCreation.value?'creations':'recipes')
const step=computed(()=>isCreation.value?20:50)
const states=['pending','approved','rejected']
async function fetchPage(start=0){
  queue.value=await get<Queue>(service.value,{status:status.value,kind:kind.value,source:source.value,offset:start})
  quota.value=queue.value.count
  offset.value=start
}
function page(next=0){void o.run(()=>fetchPage(next))}
function commit(action:string,params:Params){
  if(o.pending||!confirm(t('askAction',{action:t(action)})))return
  void o.run(async()=>{
    await post(service.value,params)
    await fetchPage(offset.value)
    await o.refresh()
    o.message=t('done')
  })
}
function decide(item:Submission,action:string){
  const first:Params={id:isCreation.value?item.id:item.iid,stamp:item.stamp}
  if(isCreation.value)commit(action,{...first,action:'review',status:action==='approve'?1:action==='reject'?2:0,note:item.note||''})
  else commit(action,{...first,source:source.value,action})
}
onMounted(()=>page())
</script>
<template>
  <section class="pane">
    <div class="office-row">
      <h2>{{ t(mode) }}</h2>
      <a v-if="!isCreation" href="/vnworld.php" class="button">{{ t('edit') }}</a>
      <button :disabled="!!o.pending" @click="page(offset)">{{ t('refresh') }}</button>
    </div>
    <div v-if="isCreation&&queue?.enabled" class="subpane">
      <div class="office-row">
        <label>{{ t('quota') }}<input v-model.number="quota" type="number" step="1" min="0" max="100"></label>
        <button class="hot" :disabled="o.pending>0||quota===queue.count" @click="commit('quota',{action:'quota',count:quota,revision:queue.version})">{{ t('save') }}</button>
      </div>
      <small>{{ t('quotaHint') }}</small>
    </div>
    <div class="office-row" v-if="isCreation">
      <select v-model="kind" :aria-label="t('kind')" :disabled="!!o.pending" @change="page()">
        <option value="npc">NPC</option><option value="item">{{ t('item') }}</option>
      </select>
      <select v-model="status" :aria-label="t('state')" :disabled="!!o.pending" @change="page()">
        <option v-for="(key,id) in states" :key="key" :value="String(id)">{{ t(key) }}</option>
      </select>
    </div>
    <div class="office-row" v-else>
      <button v-for="key of ['pending','approved']" :key="key" :aria-pressed="key===source" :disabled="!!o.pending" @click="source=key;page()">{{ t(key) }}</button>
    </div>
    <article v-for="row in queue?.rows" :key="row.id||row.iid" class="subpane">
      <div class="office-row">
        <strong>#{{ row.id||row.iid }} · {{ row.creator }}</strong>
        <small v-if="isCreation">{{ asTime(row.updated) }} · {{ t('spent') }} {{ row.spent }}</small>
        <small v-else>{{ t(source==='approved'?'approved':states[row.istatus]||'pending') }}</small>
      </div>
      <template v-if="isCreation">
        <p v-for="(line,i) of row.summary" :key="i">{{ plain(line) }}</p>
        <details><summary>{{ t('details') }}</summary><pre>{{ JSON.stringify(row.content,null,2) }}</pre></details>
        <label>{{ t('reviewNote') }}<textarea rows="2" maxlength="255" v-model="row.note"></textarea></label>
      </template>
      <template v-else>
        <p>{{ t('recipeIn') }} · {{ [row.stf0,row.stf1,row.stf2,row.stf3,row.stf4].filter(Boolean).join(' + ') }}</p>
        <p>{{ t('recipeOut') }} · {{ row.itm }} ({{ row.itmk }} / {{ row.itme }} / {{ row.itms }} / {{ row.itmsk }})</p>
      </template>
      <div class="office-row">
        <button v-if="isCreation||source!=='approved'" class="hot" :disabled="!!o.pending" @click="decide(row,'approve')">{{ t('approve') }}</button>
        <button v-if="isCreation||source!=='approved'" :disabled="!!o.pending" @click="decide(row,'reject')">{{ t('reject') }}</button>
        <button v-if="isCreation?row.status!==0:source==='approved'" :disabled="!!o.pending" @click="decide(row,'withdraw')">{{ t('withdraw') }}</button>
      </div>
    </article>
    <p v-if="!queue?.rows.length" class="muted">{{ t('noResult') }}</p>
    <div class="office-row">
      <button :disabled="!offset||!!o.pending" @click="page(offset-step)">{{ t('back') }}</button>
      <button :disabled="!queue?.next||!!o.pending" @click="page(offset+step)">{{ t('next') }}</button>
    </div>
  </section>
</template>
