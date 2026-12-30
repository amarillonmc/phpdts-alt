<script setup lang="ts">
import {computed,ref,onMounted,onUnmounted} from 'vue'
import TopBar from './TopBar.vue'
import ResourceEditor from './ResourceEditor.vue'
import Community from './Community.vue'
import RoundTools from './RoundTools.vue'
import Accounts from './Accounts.vue'
import Audit from './Audit.vue'
import Shop from './Shop.vue'
import {useOffice} from './office.ts'
import {t} from './ui.ts'
const store=useOffice()
const menu=[['overview',2],['actors',5],['submissions',5],['recipes',5],['accounts',6],['codes',6],['shop',7],['files',6],['audit',7]] as const
const sections=computed(()=>menu.filter(([,role])=>(store.overview?.rank??0)>=role))
const current=ref('overview')
const selected=computed(()=>sections.value.some(([key])=>key===current.value)?current.value:'overview')
function go(section:string){
  if(store.pending||!store.discard())return
  store.error=store.message=''
  current.value=section
  history.replaceState(null,'','#'+section)
}
function leaving(e:BeforeUnloadEvent){
  if(store.dirty){e.preventDefault();e.returnValue=true}
}
onMounted(()=>{
  window.addEventListener('beforeunload',leaving)
  void store.run(async()=>{
    await store.refresh()
    current.value=location.hash.slice(1)||(new URLSearchParams(location.search).get('mode')==='vncreation'?'submissions':'overview')
  })
})
onUnmounted(()=>window.removeEventListener('beforeunload',leaving))
</script>
<template>
  <TopBar active="admin"/>
  <main class="sheet office">
    <div class="page-title">
      <div>
        <h1>{{ t('admin') }}</h1>
        <p v-if="store.overview">{{ t('homeSummary',store.overview.counts) }}</p>
      </div>
      <div v-if="store.overview" class="user-tag">{{ store.overview.actor }} <small>{{ t('rankLabel') }} {{ store.overview.rank }}</small></div>
    </div>
    <div class="office-grid">
      <nav class="office-tabs">
        <button v-for="[key] in sections" :key="key" :aria-current="selected===key?'page':undefined" @click="go(key)">
          {{ t(key) }}
          <small v-if="key==='submissions'&&store.overview?.counts.pending">{{ store.overview.counts.pending }}</small>
        </button>
      </nav>
      <div class="workspace" :aria-busy="store.pending>0">
        <p v-if="store.pending" class="progress" role="status">{{ t('wait') }}</p>
        <p v-else-if="store.error" class="problem" role="alert">{{ store.error }}</p>
        <p v-else-if="store.message" class="success" role="status">{{ store.message }}</p>
        <template v-if="store.overview">
          <ResourceEditor v-if="selected==='files'"/>
          <Community v-else-if="selected==='recipes'||selected==='submissions'" :key="selected" :mode="selected"/>
          <RoundTools v-else-if="selected==='actors'||selected==='overview'" :key="selected" :mode="selected"/>
          <Accounts v-else-if="selected==='accounts'||selected==='codes'" :key="selected" :mode="selected"/>
          <Shop v-else-if="selected==='shop'"/>
          <Audit v-else-if="selected==='audit'"/>
        </template>
      </div>
    </div>
  </main>
</template>
