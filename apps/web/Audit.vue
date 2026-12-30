<script setup lang="ts">
import {ref,onMounted} from 'vue'
import {get,stamp,useOffice} from './office.ts'
import {t} from './ui.ts'
interface AuditRow {id:number,uid:number,event:string,detail:unknown,at:string}
const o=useOffice(),offset=ref(0),next=ref(false),rows=ref<AuditRow[]>([])
function page(delta=0){
  void o.run(async()=>{
    const result=await get<{rows:AuditRow[],next:boolean}>('audit',{offset:offset.value+delta})
    offset.value+=delta
    rows.value=result.rows
    next.value=result.next
  })
}
onMounted(()=>page())
</script>
<template>
  <section class="pane">
    <div class="office-row">
      <h2>{{ t('audit') }}</h2>
      <button :disabled="!!o.pending" @click="page()">{{ t('refresh') }}</button>
    </div>
    <div class="scroller"><table>
      <thead><tr><th>{{ t('when') }}</th><th>UID</th><th>{{ t('event') }}</th><th>{{ t('details') }}</th></tr></thead>
      <tbody><tr v-for="row in rows" :key="row.id">
        <td>{{ stamp(row.at) }}</td><td>{{ row.uid }}</td>
        <td><code>{{ row.event }}</code></td><td class="break"><code>{{ JSON.stringify(row.detail) }}</code></td>
      </tr></tbody>
    </table></div>
    <div class="office-row">
      <button :disabled="!offset||!!o.pending" @click="page(-50)">{{ t('back') }}</button>
      <button :disabled="!next||!!o.pending" @click="page(50)">{{ t('next') }}</button>
    </div>
  </section>
</template>
