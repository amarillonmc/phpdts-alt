<script setup lang="ts">
import {computed,onMounted,ref,reactive} from 'vue'
import {get,post,useOffice,plain,stamp,roomName,type Params} from './office.ts'
import {t} from './ui.ts'
const props=defineProps<{mode:'accounts'|'codes'}>()
interface Account {
  uid:number,username:string,groupid:number,roomid:number,ip:string,credits:number,credits2:number,
  validgames:number,wingames:number,lastgame:number,nick:string,nicksrev:string
}
interface Activation {
  id:number,code:string,bound_name?:string,enabled:number,per_account_once:number,limited:number,
  title:string,content:string,created_at:number,used_count:number,enclosure:string
}
interface Directory{
  titles:Record<string,string>,stats:Record<string,string>,achievements:{id:string,level:number,name:string}[]
}
const o=useOffice()
const isCode=computed(()=>props.mode==='codes')
const people=ref<Account[]>([]),codes=ref<Activation[]>([]),chosen=ref<number[]>([]),result=ref<string[]>([])
const rewards=ref<Directory>(),next=ref(false),offset=ref(0)
const filter=reactive({q:'',sort:'uid',dir:'desc',scope:''})
const action=ref('mail'),title=ref(''),group=ref(1)
const code=reactive({per_account_once:true,limited:false,custom_code:'',bound_username:'',count:1,seed:''})
const empty=()=>({stitle:'',scontent:'',reward_credits:0,reward_credits2:0,reward_titles:'',reward_achievements:'',boon_name:''})
const letter=ref<Params>(empty())
const fields={uid:'UID',username:t('nickname'),groupid:t('group'),roomid:t('roomTitle'),ip:'IP',
  credits:t('credits'),credits2:t('credits2'),validgames:t('validgames'),wingames:t('wingames'),lastgame:t('lastgame')}
const titles=computed(()=>Object.entries(rewards.value?.titles??{}).filter(([id,label])=>label&&Number(id)>0))
const actions=computed(()=>['mail','grant','revoke','suspend','restore',...((o.overview?.rank??0)>=9?['role']:[]),'delete','purge'])
const removing=computed(()=>['delete','purge'].includes(action.value))
const list=computed(()=>people.value.filter(p=>chosen.value.includes(p.uid)).map(p=>p.username).join(', '))
async function load(start=0){
  if(isCode.value){
    const res=await get<{rows:Activation[],next:boolean,seed:string}>('codes',{offset:start})
    codes.value=res.rows
    next.value=res.next
    if(!code.seed)code.seed=res.seed
  }else{
    const res=await get<{rows:Account[],next:boolean}>('accounts',{...filter,offset:start})
    people.value=res.rows
    chosen.value=[]
    next.value=res.next
  }
  offset.value=start
}
function page(start=0){if(!o.pending)void o.run(()=>load(start))}
function disable(row:Activation){
  if(o.pending||!confirm(t('disable')+' '+row.code+'?'))return
  void o.run(async()=>{
    await post('codes',{action:'disable',id:row.id})
    await load(offset.value)
    o.message=t('done')
  })
}
function clear(){
  letter.value=empty()
  Object.assign(code,{custom_code:'',bound_username:'',count:1,per_account_once:true,limited:false,seed:''})
  o.dirty=false
}
function submit(){
  if(o.pending)return
  if(isCode.value){
    if(!confirm(t('generate')+' × '+(code.custom_code?1:code.count)+'?'))return
    void o.run(async()=>{
      const res=await post<{codes:string[]}>('codes',{action:'generate',...letter.value,...code,
        limited:Number(code.limited),per_account_once:Number(code.per_account_once)})
      result.value=Object.values(res.codes)
      clear()
      await load()
      o.message=t('doneN',{n:result.value.length})
    })
  }else{
    if(!chosen.value.length)return
    const question=t('askBatch',{n:chosen.value.length,action:t(action.value)})+'\n'+list.value
    if(!confirm(question+(removing.value?'\n'+t('retire'):'')))return
    void o.run(async()=>{
      const res=await post<{count:number}>('accounts',{action:action.value,ids:chosen.value.join(','),title:title.value,group:group.value,
        ...(action.value==='mail'?letter.value:{})})
      if(action.value==='mail')clear()
      action.value='mail'
      await o.refresh()
      await load(offset.value)
      o.message=t('doneN',{n:res.count})
    })
  }
}
function selectTitle(id:string){
  const values=String(letter.value.reward_titles??'').split(/[，,\s]+/).filter(Boolean)
  letter.value.reward_titles=[...new Set([...values,id])].join(',')
  o.dirty=true
}
onMounted(()=>o.run(async()=>{
  await load()
  rewards.value=await get<Directory>('rewards')
  title.value=titles.value[0]?.[0]??''
}))
</script>
<template>
  <section class="pane">
    <div class="office-row">
      <h2>{{ t(mode) }}</h2>
      <button :disabled="!!o.pending" @click="page(offset)">{{ t('refresh') }}</button>
    </div>
    <template v-if="!isCode">
      <form class="office-row" @submit.prevent="page()">
        <input v-model="filter.q" type="search" :placeholder="t('findUser')" :aria-label="t('findUser')">
        <select v-model="filter.scope" :aria-label="t('group')" @change="page()">
          <option value="">{{ t('noFilter') }}</option>
          <option v-for="k of ['staff','suspended','inactive']" :key="k" :value="k">{{ t(k) }}</option>
        </select>
        <select v-model="filter.sort" :aria-label="t('sort')" @change="page()">
          <option v-for="(label,k) of fields" :key="k" :value="k">{{ label }}</option>
        </select>
        <select v-model="filter.dir" :aria-label="t('sort')" @change="page()">
          <option v-for="d of ['desc','asc']" :key="d" :value="d">{{ t(d) }}</option>
        </select>
        <button :disabled="!!o.pending">{{ t('query') }}</button>
      </form>
      <div class="scroller"><table>
        <thead><tr>
          <th><input type="checkbox" :aria-label="t('all')" :checked="!!people.length&&chosen.length===people.length" @change="chosen=chosen.length===people.length?[]:people.map(p=>p.uid)"></th>
          <th v-for="(label,k) of fields" :key="k">{{ label }}</th>
          <th>{{ t('titleName') }}</th>
        </tr></thead>
        <tbody><tr v-for="p of people" :key="p.uid">
          <td><input v-model="chosen" type="checkbox" :value="p.uid" :aria-label="p.username"></td>
          <td>{{ p.uid }}</td><td>{{ p.username }}</td><td>{{ p.groupid }}</td><td>{{ roomName(p.roomid) }}</td><td>{{ p.ip }}</td>
          <td>{{ p.credits }}</td><td>{{ p.credits2 }}</td><td>{{ p.validgames }}</td><td>{{ p.wingames }}</td>
          <td>{{ p.lastgame||'—' }}</td><td>{{ plain(rewards?.titles[p.nick]||'—') }}</td>
        </tr></tbody>
      </table></div>
      <p v-if="!people.length" class="muted">{{ t('noResult') }}</p>
      <div class="office-row">
        <button :disabled="!offset||!!o.pending" @click="page(offset-50)">{{ t('back') }}</button>
        <button :disabled="!next||!!o.pending" @click="page(offset+50)">{{ t('next') }}</button>
        <small>{{ t('chosen',{n:chosen.length}) }} · {{ list }}</small>
      </div>
    </template>
    <form class="subpane" @submit.prevent="submit">
      <div class="office-row" v-if="!isCode">
        <select v-model="action" :aria-label="t('actions')">
          <option v-for="key of actions" :key="key" :value="key">{{ t(key) }}</option>
        </select>
        <label v-if="action==='grant'||action==='revoke'">{{ t('titleName') }}
          <select v-model="title" required><option v-for="[id,label] of titles" :key="id" :value="id">{{ id }} · {{ plain(label) }}</option></select>
        </label>
        <label v-if="action==='role'">{{ t('group') }}
          <input type="number" v-model.number="group" min="1" :max="(o.overview?.rank??1)-1" required>
        </label>
        <small v-if="removing" class="danger">{{ t('retire') }}</small>
      </div>
      <template v-else>
        <h3>{{ t('generate') }}</h3>
        <div class="grid-inputs" @input="o.dirty=true">
          <label>{{ t('custom') }}<input v-model="code.custom_code" autocomplete="off"></label>
          <label>{{ t('bound') }}<input v-model="code.bound_username" :disabled="!!code.custom_code" autocomplete="off"></label>
          <label>{{ t('count') }}<input v-model.number="code.count" type="number" min="1" max="200" required :disabled="!!code.custom_code"></label>
          <label class="wide">{{ t('seed') }}<input v-model="code.seed" minlength="16" maxlength="200" required :disabled="!!code.custom_code" autocomplete="off"></label>
        </div>
        <small>{{ t('customHint') }}</small>
        <div class="office-row">
          <label><input v-model="code.per_account_once" type="checkbox">{{ t('perOnce') }}</label>
          <label><input v-model="code.limited" type="checkbox">{{ t('limited') }}</label>
        </div>
      </template>
      <template v-if="isCode||action==='mail'">
        <div class="grid-inputs" @input="o.dirty=true">
          <label class="wide">{{ t('stitle') }}<input v-model="letter.stitle" name="stitle" maxlength="100" required></label>
          <label class="wide">{{ t('scontent') }}<textarea v-model="letter.scontent" name="scontent" rows="3"></textarea></label>
        </div>
        <h3>{{ t('award') }}</h3>
        <div class="grid-inputs" @input="o.dirty=true">
          <label>{{ t('credits') }}<input v-model.number="letter.reward_credits" type="number" min="0" max="2147483647" required></label>
          <label>{{ t('credits2') }}<input v-model.number="letter.reward_credits2" type="number" min="0" max="8388607" required></label>
          <label class="wide">{{ t('reward_titles') }}<input v-model="letter.reward_titles"></label>
          <label class="wide">{{ t('reward_achievements') }}<input v-model="letter.reward_achievements"></label>
        </div>
        <details>
          <summary>{{ t('boon') }}</summary>
          <div class="grid-inputs" @input="o.dirty=true">
            <label>{{ t('boon_name') }}<input v-model="letter.boon_name"></label>
            <label v-for="(label,k) in rewards?.stats" :key="k">{{ plain(label) }}
              <input v-model.number="letter['boon_'+k]" type="number" min="0" :max="String(k).startsWith('w')?65535:1000000000">
            </label>
          </div>
        </details>
        <details>
          <summary>{{ t('catalog') }}</summary>
          <h3>{{ t('titles') }}</h3>
          <div class="office-row scroll-ref">
            <button type="button" v-for="[id,label] of titles" :key="id" @click="selectTitle(id)">{{ id }} · {{ plain(label) }}</button>
          </div>
          <h3>{{ t('achievements') }}</h3>
          <div class="office-row scroll-ref"><span v-for="ach of rewards?.achievements" :key="ach.id">{{ ach.id }}:{{ ach.level }} · {{ plain(ach.name) }}</span></div>
        </details>
      </template>
      <div class="office-row">
        <button :class="removing||action==='suspend'?'danger':'hot'" :disabled="!!o.pending||!isCode&&!chosen.length">{{ t(isCode?'generate':action) }}</button>
      </div>
    </form>
    <template v-if="isCode">
      <label v-if="result.length">{{ t('codesCreated') }}<textarea readonly :rows="Math.min(result.length,12)" :value="result.join('\n')"></textarea></label>
      <div class="scroller"><table>
        <thead><tr><th v-for="k of ['code','bound','useRules','used','stitle','when','state']" :key="k">{{ t(k) }}</th></tr></thead>
        <tbody><tr v-for="c of codes" :key="c.id">
          <td><code>{{ c.code }}</code></td><td>{{ c.bound_name||'—' }}</td>
          <td>{{ [c.per_account_once?t('perOnce'):'',c.limited?t('limited'):''].filter(Boolean).join(' · ')||t('noLimit') }}</td>
          <td>{{ c.used_count }}</td><td><details><summary>{{ plain(c.title) }}</summary><p>{{ plain(c.content) }}</p><pre>{{ c.enclosure }}</pre></details></td>
          <td>{{ stamp(c.created_at*1000) }}</td>
          <td><button v-if="c.enabled" class="danger" :disabled="!!o.pending" @click="disable(c)">{{ t('disable') }}</button><span v-else>{{ t('disabled') }}</span></td>
        </tr></tbody>
      </table></div>
      <p v-if="!codes.length" class="muted">{{ t('noResult') }}</p>
      <div class="office-row">
        <button :disabled="!offset||!!o.pending" @click="page(offset-50)">{{ t('back') }}</button>
        <button :disabled="!next||!!o.pending" @click="page(offset+50)">{{ t('next') }}</button>
      </div>
    </template>
  </section>
</template>
