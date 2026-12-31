<script setup lang="ts">
import {computed,ref,onMounted} from 'vue'
import {get,post,useOffice,plain,asTime,roomName,type Params} from './office.ts'
import {t} from './ui.ts'
const props=defineProps<{mode:'actors'|'overview'}>()
const o=useOffice()
interface Match{
  round:number,state:number,room:number,roomKey:string,alive:number,weather:number,hack:number,starttime:number,areatime:number,
  now:number,zones:number,afkMin:number,states:Record<string,string>,weathers:Record<string,string>,places:Record<string,string>,
  order:number[],areaadd:number
  bots?:{enabled:boolean,paused:boolean,waiting:number,scheduled:number,start:number,respawn:number}
}
interface Actor{pid:number,name:string,pls:number,lvl:number,hp:number,mhp:number,sp:number,msp:number,state:number,killnum:number}
interface ActorDetail{id:number,name:string,fields:Record<string,number|string|null>,stamp:string,round:number}
const room=ref(0),match=ref<Match>(),value=ref(0),phase=ref(0),date=ref(''),minutes=ref(1)
const actors=ref<Actor[]>([]),editing=ref<ActorDetail>(),initial=ref<Record<string,number|string|null>>({})
const q=ref(''),kind=ref('pc'),next=ref(false),offset=ref(0),chosen=ref<number[]>([]),key=ref('')
const canManage=computed(()=>(o.overview?.rank||0)>=5)
const keys=computed(()=>Object.keys(editing.value?.fields||{}).filter(k=>k.toLowerCase().includes(key.value.toLowerCase())))
const areas=computed(()=>Object.values(match.value?.order??{}))
async function loadActors(start:number){
  const res=await get<{rows:Actor[],next:boolean}>('actors',{room:room.value,q:q.value,kind:kind.value,offset:start})
  actors.value=res.rows
  offset.value=start
  next.value=res.next
  chosen.value=[]
  editing.value=undefined
}
async function load(){
  const data=await get<Match>('round',{room:room.value})
  match.value=data
  value.value=data.weather
  phase.value=data.state
  date.value=asTime(data.starttime>data.now?data.starttime:data.now+3600).replace(' ','T')
  minutes.value=data.afkMin
  if(props.mode==='actors')await loadActors(0)
}
function refresh(){
  if(!o.discard())return
  void o.run(async()=>{await o.refresh();await load()})
}
function move(id:number){
  if(!o.discard())return
  match.value=editing.value=undefined
  actors.value=[]
  chosen.value=[]
  room.value=id
  void o.run(load)
}
function page(start=0){
  if(o.discard())void o.run(()=>loadActors(start))
}
function show(actor:Actor){
  if(!o.discard())return
  void o.run(async()=>{
    const result=await get<ActorDetail>('actors',{room:room.value,id:actor.pid})
    editing.value=result
    initial.value={...result.fields}
    key.value=''
  })
}
function command(label:string,action:string,extra:Params={},service='round'){
  if(!match.value||o.pending)return
  const confirmText=service==='actors'&&action!=='edit'?
    t('askBatch',{n:chosen.value.length,action:t(label)}):
    t('askRound',{room:roomName(room.value),n:match.value.round,action:t(label)})
  if(!confirm(confirmText))return
  void o.run(async()=>{
    const {round,room:roomId,roomKey}=match.value!
    const answer=await post<{count?:number,affected?:number}>(service,{action,round,room:roomId,roomKey,...extra})
    o.dirty=false
    if(service==='rooms')room.value=0
    await o.refresh()
    await load()
    const n=answer.count??answer.affected
    o.message=n==null?t('done'):t('doneN',{n})
  })
}
function save(){
  const actor=editing.value
  if(!actor)return
  const changed=Object.fromEntries(Object.entries(actor.fields).filter(([k,v])=>v!==initial.value[k]))
  if(!Object.keys(changed).length){o.error=t('invalidFields');return}
  command('edit','edit',{id:actor.id,stamp:actor.stamp,fields:JSON.stringify(changed)},'actors')
}
onMounted(()=>o.run(load))
</script>
<template>
  <section class="pane">
    <div class="office-row">
      <h2>{{ t(mode) }}</h2>
      <select :value="room" :aria-label="t('roomTitle')" :disabled="!!o.pending" @change="e=>{move(Number((e.target as HTMLSelectElement).value));(e.target as HTMLSelectElement).value=String(room)}">
        <option v-for="r of o.overview?.rooms" :key="r.groomid" :value="r.groomid">{{ roomName(r.groomid) }} · {{ r.gruleset||'BUFFALO' }}</option>
      </select>
      <button :disabled="!!o.pending" @click="refresh">{{ t('refresh') }}</button>
    </div>
    <template v-if="match&&mode==='overview'">
      <div class="readouts">
        <div><small>{{ t('currentGame') }}</small><strong>{{ t('round',{n:match.round}) }}</strong></div>
        <div><small>{{ t('state') }}</small><strong>{{ plain(match.states?.[match.state]||match.state) }}</strong></div>
        <div><small>{{ t('alive') }}</small><strong>{{ match.alive }}</strong></div>
        <div><small>{{ t('zones') }}</small><strong>{{ match.zones }}</strong></div>
      </div>
      <div class="office-row">
        <button :disabled="!!o.pending" @click="command('repair','repair')">{{ t('repair') }}</button>
        <button v-if="(o.overview?.rank||0)>=4" :disabled="!!o.pending" @click="command('clearCache','clear',{},'cache')">{{ t('clearCache') }}</button>
        <button v-if="canManage" :disabled="!!o.pending" @click="command('closeIdle','idle',{},'rooms')">{{ t('closeIdle') }}</button>
      </div>
      <template v-if="canManage">
        <section class="subpane" v-if="match.bots" data-bots>
          <div class="office-row">
            <h3>{{ t('botRoster') }}</h3>
            <strong>{{ t(!match.bots.enabled?'botOff':match.bots.paused?'botPaused':'botOn') }}</strong>
            <button type="button" v-if="match.bots.enabled&&match.state>=20" :disabled="!!o.pending"
              @click="command(match.bots.paused?'botResume':'botPause','bots',{value:match.bots.paused?0:1})">
              {{ t(match.bots.paused?'botResume':'botPause') }}
            </button>
          </div>
          <p>{{ t('botCounts',{start:match.bots.start,scheduled:match.bots.scheduled,waiting:match.bots.waiting,rate:match.bots.respawn}) }}</p>
          <small>{{ t('botHelp') }}</small>
        </section>
        <details class="subpane">
          <summary>{{ t('zoneOrder') }} · {{ asTime(match.areatime) }}</summary>
          <div class="zones-grid"><span v-for="(id,i) of areas" :key="i" :class="{banned:i<=match.zones,upcoming:i<=match.zones+match.areaadd&&i>match.zones}">{{ i+1 }} · {{ plain(match.places[id]||id) }}</span></div>
        </details>
        <div class="grid-inputs">
          <div class="subpane">
            <label>{{ t('weather') }}<select v-model.number="value">
              <option v-for="(label,id) of match.weathers" :key="id" :value="Number(id)">{{ plain(label) }}</option>
            </select></label>
            <button :disabled="!!o.pending||value===match.weather" @click="command('weather','weather',{value})">{{ t('apply') }}</button>
          </div>
          <div class="subpane">
            <label>{{ t('phase') }}
              <select v-model.number="phase">
                <option v-for="(label,id) of match.states" :key="id" :value="Number(id)" :disabled="!Number(id)||Number(id)<match.state||(match.state<20&&Number(id)>20)">{{ plain(label) }}</option>
              </select>
            </label>
            <button :disabled="!!o.pending||!phase||phase===match.state" @click="command('phase','state',{value:phase})">{{ t('phase') }}</button>
          </div>
          <div class="subpane" v-if="!match.state">
            <label>{{ t('schedule') }}<input type="datetime-local" v-model="date"></label>
            <small>{{ t('roundHint') }} · {{ asTime(match.now) }}</small>
            <button :disabled="!!o.pending||!date" @click="command('schedule','schedule',{value:Math.floor(Date.parse(date+'Z')/1000)})">{{ t('apply') }}</button>
          </div>
        </div>
        <div class="office-row">
          <button :disabled="!!o.pending" @click="command(match.hack?'zoneClose':'zoneAccess','hack',{value:match.hack?0:1})">{{ t(match.hack?'zoneClose':'zoneAccess') }}</button>
          <button :disabled="!!o.pending||match.state<20" @click="command('advance','zones')">{{ t('advance') }}</button>
          <button v-if="match.state" :disabled="!!o.pending" class="danger" @click="command('forceEnd','state',{value:0})">{{ t('forceEnd') }}</button>
          <button v-if="room" :disabled="!!o.pending" class="danger" @click="command('closeRoom','close',{},'rooms')">{{ t('closeRoom') }}</button>
        </div>
      </template>
      <div class="office-row" v-if="(o.overview?.rank||0)>=4">
        <label>{{ t('minutes') }} <input type="number" v-model.number="minutes" :min="match.afkMin"></label>
        <button class="danger" :disabled="!!o.pending||minutes<match.afkMin||match.state<20" @click="command('afk','afk',{value:minutes})">{{ t('afk') }}</button>
      </div>
    </template>
    <template v-if="match&&mode==='actors'">
      <form class="office-row" @submit.prevent="page()">
        <select v-model="kind" :aria-label="t('kind')" :disabled="!!o.pending" @change="page()"><option value="pc">{{ t('pc') }}</option><option value="npc">NPC</option><option value="bot">BOT</option></select>
        <input v-model="q" type="search" :placeholder="t('findActor')">
        <button>{{ t('query') }}</button>
      </form>
      <div class="subpane" v-if="editing">
        <div class="office-row">
          <strong>{{ plain(editing.name) }} · #{{ editing.id }}</strong>
          <input v-model="key" type="search" :placeholder="t('key')">
          <button @click="o.discard()&&(editing=undefined)">{{ t('cancel') }}</button>
          <button :disabled="!!o.pending||!o.dirty" class="hot" @click="save">{{ t('save') }}</button>
        </div>
        <small>{{ t('actorHint') }}</small>
        <div class="terms">
          <label class="field-edit" v-for="k of keys" :key="k">
            <code>{{ k }}</code>
            <textarea v-if="String(initial[k]??'').length>90" v-model="editing.fields[k]" rows="4" @input="o.dirty=true"></textarea>
            <input v-else v-model="editing.fields[k]" :type="typeof initial[k]==='number'?'number':'text'" @input="o.dirty=true">
          </label>
        </div>
      </div>
      <template v-else>
        <div class="office-row">
          <small>{{ t('chosen',{n:chosen.length}) }}</small>
          <button v-for="action of ['kill','revive','remove']" :key="action" :class="{danger:action!=='revive'}" :disabled="!!o.pending||!chosen.length" @click="command(action,action,{ids:chosen.join(',')},'actors')">{{ t(action) }}</button>
        </div>
        <div class="scroller"><table>
          <thead><tr><th><input type="checkbox" :aria-label="t('all')" :checked="!!actors.length&&chosen.length===actors.length" @change="chosen=chosen.length===actors.length?[]:actors.map(a=>a.pid)"></th>
            <th>PID</th><th>{{ t('name') }}</th><th>{{ t('where') }}</th><th>{{ t('level') }}</th><th>HP</th><th>SP</th><th>{{ t('killnum') }}</th><th></th>
          </tr></thead>
          <tbody><tr v-for="actor of actors" :key="actor.pid">
            <td><input type="checkbox" v-model="chosen" :value="actor.pid" :aria-label="actor.name"></td>
            <td>{{ actor.pid }}</td><td>{{ plain(actor.name) }}</td>
            <td>{{ plain(match.places?.[actor.pls]||actor.pls) }}</td><td>{{ actor.lvl }}</td>
            <td>{{ actor.hp }}/{{ actor.mhp }}</td><td>{{ actor.sp }}/{{ actor.msp }}</td><td>{{ actor.killnum }}</td>
            <td><button :disabled="!!o.pending" @click="show(actor)">{{ t('edit') }}</button></td>
          </tr></tbody>
        </table></div>
        <p v-if="!actors.length">{{ t('noResult') }}</p>
        <div class="office-row">
          <button :disabled="!offset||!!o.pending" @click="page(offset-50)">{{ t('back') }}</button>
          <button :disabled="!next||!!o.pending" @click="page(offset+50)">{{ t('next') }}</button>
        </div>
      </template>
    </template>
  </section>
</template>
