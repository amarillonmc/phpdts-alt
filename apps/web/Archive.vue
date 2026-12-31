<script setup lang="ts">
import {computed,onMounted,onUnmounted,watch,ref,nextTick} from 'vue'
import TopBar from './TopBar.vue'
import ReplayTable from './ReplayTable.vue'
import {useArchive} from './archive-store.ts'
import {t,date,clock} from './ui.ts'
const a=useArchive()
const r=computed(()=>a.selected)
const f=computed(()=>a.frame)
const link=ref(''),copied=ref(false),address=ref<HTMLInputElement>()
const tableNames={practice:'tablePractice',hard:'tableHard',live:'tableLive',mirror:'tableMirror',draft:'tableDraft'}
watch(()=>[r.value?.id,r.value?.published,a.index],()=>{link.value='';copied.value=false})
async function share(){
  if(!r.value?.published||a.scope==='local')return
  a.stop()
  const url=new URL('/record.php',location.origin)
  url.searchParams.set('r',r.value.id)
  url.searchParams.set('frame',String(a.index+1))
  link.value=url.href
  await nextTick()
  address.value?.select()
}
async function copy(){
  const url=link.value
  address.value?.select()
  try{
    await navigator.clipboard.writeText(url)
    copied.value=url===link.value
  }catch{address.value?.focus();address.value?.select()}
}
const common=['lvl','exp','money','skillpoint','att','def','rage','killnum']
const statKeys=computed(()=>{
  const mode=r.value?.mode
  const keys=mode==='ANOTHER'?['lvl','exp','money','rep','att','def']:
    mode==='ELEVATOR'?['money','revive','exposure','remaining',...common.filter(k=>k!=='money')]:
    mode==='FLASH'?['deaths','tier','remaining',...common]:common
  return keys.filter(k=>f.value?.stats[k]!=null)
})
const gauges=computed(()=>f.value?.stats.mss?['hp','sp','ss']:['hp','sp'])
function formatted(k:string,n:number){
  if(k==='rep')return n.toFixed(2)
  if(k==='exposure'||k==='remaining')return clock(1000*n)
  return String(n)
}
const commands:Record<string,string>={
  game:'Load',end:'Result',search:'Search',move:'Travel',switch:'Switch',race_ai_switch:'Body',menu:'Overview',
  elevator_call:'Call',elevator_leave:'Leave',elevator_target:'Ride',elevator_event:'Event',elevator_shop:'Shop',
  elevator_board:'Board',elevator_status:'Transit',elevator_vote:'Vote',elevator_riddle:'Riddle',
  elevator_escape:'Escape',elevator_endless_skill:'Gift',elevator_fight:'Fight',elevator_quit:'Quit',
  elevator_claim:'Pickup',elevator_offer:'Trade',elevator_environment:'Inspect',elevator_object:'Inspect',
  itemget:'Pickup',dropitm0:'Drop',pickup:'Pickup',drop:'Drop',equip:'Equip',unequip:'Equip',use:'Use',
  flash_talk:'Talk',end_dialogue:'Talk',attack:'Fight',shop:'Shop',itemmix:'Craft'
}
const cardCommands:Record<string,string>={fcg_start:'tableStart',fcg_accept:'tableStart',fcg_draft_battle:'tableStart',fcg_mirror:'tableStart',
  fcg_play:'tablePlay',fcg_discard:'tableDiscard',fcg_destroy:'tableDestroy',fcg_surrender:'tableConcede',fcg_end_turn:'tableEndTurn'}
const action=computed(()=>{
  const v=f.value?.action??''
  if(f.value?.board)return t(Object.hasOwn(cardCommands,v)?cardCommands[v]:'tableAction')
  const key=Object.hasOwn(commands,v)?commands[v]:
    /^(?:(?:flash|elevator)_)?(?:sell|buy|trade)/.test(v)?'Trade':
    /^(?:bskill_|skill_|flskill_|bdskill_|lkskill_)/.test(v)?'Skill':
    /^(?:attack|revcombat|combat|fight|chase|[PKGCDF]$)/.test(v)?'Fight':
    /^itm\d$/.test(v)?'Use':/^dialogue_choice/.test(v)?'Talk':/^itemmix/.test(v)?'Craft':
    /^item/.test(v)?'Inventory':'Step'
  return t('record'+key)
})
function gearSlot(slot:string){
  if(/^itm[1-6]$/.test(slot))return t('bagSlot',{n:slot.slice(-1)})
  if(!/^(?:itm0|wep2?|ar[bhfat])$/.test(slot))return ''
  return t('slot'+slot.charAt(0).toUpperCase()+slot.slice(1))
}
const locationImage=computed(()=>{
  const id=f.value?.stats.pls??-1
  if(!Number.isInteger(id)||['ANOTHER','ELEVATOR'].includes(r.value?.mode??''))return 'none'
  const media=id>=120&&id<=129?'bay/'+id:id>=0&&id<=34||id===134?String(id):''
  return media?'url(/img/location/'+media+'.jpg)':'none'
})
function key(e:KeyboardEvent){
  if(e.defaultPrevented||!f.value||e.altKey||e.ctrlKey||e.metaKey||/^(BUTTON|SELECT|INPUT|A)$/.test((e.target as HTMLElement)?.tagName))return
  if(e.code==='Space')a.toggle()
  else if(e.code==='Home')a.seek(0)
  else if(e.code==='End')a.seek(a.last)
  else if(e.code==='ArrowRight')a.seek(a.index+(e.shiftKey?10:1))
  else if(e.code==='ArrowLeft')a.seek(a.index-(e.shiftKey?10:1))
  else return
  e.preventDefault()
}
watch(()=>[a.trim,a.speed],()=>{if(a.playing)void a.advance()})
onMounted(()=>{void a.open();window.addEventListener('keydown',key)})
onUnmounted(()=>{a.stop();window.removeEventListener('keydown',key)})
</script>

<template>
  <TopBar active="replay"/>
  <main class="sheet">
    <div class="page-title">
      <div>
        <h1>{{ t('replay') }}</h1>
        <p>{{ t('blurb') }}</p>
      </div>
      <div class="toolbar">
        <button v-if="a.signedIn" class="switch" role="switch" :aria-checked="a.online" @click="a.enable">
          <span aria-hidden="true"></span>{{ t('online') }}
        </button>
        <label class="button file">
          <svg width="16" viewBox="0 0 18 18" aria-hidden="true"><path d="M1 4h6l2 2h7v3M1 4v11h14l2-6H5l-4 6" fill="none" stroke="currentColor" stroke-width="1.5"/></svg>
          {{ t('openFile') }}<input type="file" accept=".json,application/json" @change="a.file">
        </label>
      </div>
    </div>
    <p v-if="a.error" class="error" role="alert">{{ a.error }} <button @click="a.error=''">{{ t('close') }}</button></p>
    <div class="archive-grid">
      <aside class="library">
        <div class="tabs">
          <button v-if="a.signedIn" :aria-pressed="a.scope==='mine'" @click="a.load('mine')">{{ t('mine') }}</button>
          <button :aria-pressed="a.scope==='shared'" @click="a.load('shared')">{{ t('shared') }}</button>
          <button class="reload" :aria-label="t('refresh')" @click="a.load(a.scope==='shared'?'shared':'mine',a.offset)">↻</button>
        </div>
        <div class="takes">
          <button v-for="row in a.list" :key="row.id" :class="{selected:r?.id===row.id}" class="take" :disabled="a.scope==='local'" @click="a.select(row)">
            <small><span>{{ row.mode }}　{{ t('round',{n:row.round}) }}</span><span class="dot" :class="{running:!row.complete}">{{ a.scope==='local'?t('local'):t(row.complete?'finished':'current') }}</span></small>
            <strong>{{ row.versus?t('versus',{player:row.actor,opponent:row.versus}):row.actor }}</strong>
            <small v-if="row.table">{{ t(tableNames[row.table]) }}</small>
            <small>{{ date(row.started) }} · {{ t('frames',{n:row.frames}) }}</small>
          </button>
          <p v-if="!a.list.length&&!a.loading">{{ t('nothing') }}</p>
        </div>
        <div v-if="a.more||a.offset" class="toolbar pager">
          <button v-if="a.offset" @click="a.load(a.scope==='shared'?'shared':'mine',a.offset-50)">{{ t('back') }}</button>
          <button v-if="a.more" @click="a.load(a.scope==='shared'?'shared':'mine',a.offset+50)">{{ t('next') }}</button>
        </div>
      </aside>

      <section v-if="f&&r" class="studio">
        <div class="scene" :style="{'--spot':locationImage}">
          <div class="scene-top">
            <span class="mode">{{ r.mode }}</span>
            <span>{{ r.room?t('room',{n:r.room}):t('mainRoom') }}</span>
            <span>{{ t('round',{n:r.round}) }}</span>
            <time>{{ date(f.at) }}</time>
          </div>
          <ReplayTable v-if="f.board" :board="f.board" :actor="r.actor"/>
          <div v-else class="scene-info">
            <div class="landmark">
              <small>{{ t('perspective',{player:f.subject||r.actor}) }}</small>
              <h2>{{ f.place || f.stats.pls }} <span>{{ f.weather }}</span></h2>
            </div>
            <div class="vitals">
              <div v-for="k in gauges" :key="k" :class="k">
                <small>{{ t(k) }} <b>{{ f.stats[k] }} <span>/ {{ f.stats['m'+k] }}</span></b></small>
                <div class="meter"><div :style="{width: Math.min(100,Math.max(0,100*f.stats[k]/(f.stats['m'+k]||1)))+'%'}"></div></div>
              </div>
            </div>
          </div>
          <div class="caption" :key="a.index">
            <b class="frame-action">{{ action }}</b>
            <span v-for="(run,i) of f.log" :key="i" :class="'tone-'+(run.tone||'normal')">{{ run.t }}</span>
            <span v-if="!f.log.length" class="muted">{{ t('noLog') }}</span>
          </div>
        </div>
        <div class="playback">
          <input type="range" min="0" :max="a.last" step="1" :value="a.index" :aria-label="t('jump')"
            :style="{'--position':(a.last?100*a.index/a.last:0)+'%'}"
            @input="a.seek(Number(($event.target as HTMLInputElement).value))">
          <div class="transport">
            <button :aria-label="t('prevFrame')" :disabled="a.index===0" @click="a.seek(a.index-1)"><svg viewBox="0 0 20 20"><path d="M3 3h2v14H3zm14 1v12L6 10z"/></svg></button>
            <button class="start" :aria-label="t(a.playing?'pause':'play')" :disabled="!a.last" @click="a.toggle">
              <svg viewBox="0 0 20 20"><path :d="a.playing?'M4 3h4v14H4zm8 0h4v14h-4z':'M5 2l13 8L5 18Z'"/></svg>
            </button>
            <button :aria-label="t('nextFrame')" :disabled="a.index===a.last" @click="a.seek(a.index+1)"><svg viewBox="0 0 20 20"><path d="M15 3h2v14h-2zM3 4v12l11-6z"/></svg></button>
            <span class="stamp">{{ clock(a.elapsed) }} <span>/ {{ clock(a.duration) }}</span></span>
            <span class="stamp">{{ t('frame',{n:a.index+1}) }} <span>/ {{ r.frames }}</span></span>
            <label class="trim"><input type="checkbox" v-model="a.trim"> {{ t('trim') }}</label>
            <select v-model="a.speed" :aria-label="t('speed')"><option v-for="n of [0.5,1,1.5,2,4,8]" :key="n" :value="n">{{ n }}×</option></select>
          </div>
        </div>
        <div class="details" v-if="!f.board">
          <section>
            <h3>{{ t('health') }}</h3>
            <dl class="stats">
              <div v-for="k of statKeys" :key="k"><dt>{{ t(k) }}</dt><dd>{{ formatted(k,f.stats[k]) }}</dd></div>
            </dl>
            <p class="muted">{{ [f.club,f.pose,f.tactic].filter(Boolean).join(' · ') }}</p>
          </section>
          <section>
            <h3 class="gear-heading">{{ t('gear') }} <small v-if="f.gear.length">{{ t('gearCaption') }}</small></h3>
            <div v-if="f.gear.length" class="gear">
              <p v-for="g of f.gear" :key="g.slot"><span><small v-if="gearSlot(g.slot)">{{ gearSlot(g.slot) }}</small>{{ g.name }}</span><span>{{ g.effect }} / {{ g.count }}</span></p>
            </div>
            <p v-else>{{ t('emptyGear') }}</p>
          </section>
          <details v-if="f.prompt.length"><summary>{{ t('actions') }}</summary><p class="text-runs"><span v-for="(run,i) of f.prompt" :key="i" :class="'tone-'+(run.tone||'normal')">{{ run.t }}</span></p></details>
        </div>
        <footer class="toolbar">
          <button v-if="a.scope!=='local'" :disabled="a.saving" @click="a.save">{{ t(a.saving?'wait':'export') }}</button>
          <small v-else>{{ t('localOnly') }}</small>
          <button v-if="a.scope!=='local'&&r.published" class="frame-link" @click="share">{{ t('frameLink') }}</button>
          <template v-if="a.scope==='mine'">
            <button v-if="r.complete" @click="a.change(r.published?'private':'publish')">{{ t(r.published?'private':'publish') }}</button>
            <button class="danger" @click="a.change('delete')">{{ t('delete') }}</button>
          </template>
          <div class="frame-address" v-if="link&&r.published">
            <input ref="address" type="text" :aria-label="t('frameAddress')" readonly :value="link" @focus="address?.select()">
            <button type="button" @click="copy">{{ t(copied?'copiedAddress':'copyAddress') }}</button>
            <button type="button" :aria-label="t('close')" @click="link=''">×</button>
          </div>
        </footer>
      </section>
      <section v-else class="empty">
        <svg viewBox="0 0 86 72" aria-hidden="true"><path d="M2 9h82v54H2zm14 0v54M70 9v54M2 22h14M2 36h14M2 50h14M70 22h14M70 36h14M70 50h14M36 24v24l19-12Z"/></svg>
        <h2>{{ t(a.loading?'wait':'nothing') }}</h2>
        <p v-if="!a.loading">{{ t(a.scope==='shared'?'emptyShared':'start') }}</p>
      </section>
    </div>
  </main>
</template>
