<script setup lang="ts">
import {computed,ref,shallowRef,watch,nextTick} from 'vue'
import {reviewStates,translationSchema,translationLanguages as locales,different,reviewIssue,type TranslationRow,type TranslationPack} from '../../packages/protocol/translations.ts'

const raw=JSON.parse(document.getElementById('data')!.textContent!) as TranslationPack
const sources=JSON.parse(document.getElementById('origins')!.textContent!) as Record<string,[string,number,number]>
const langNames={'zh-Hans':'简体中文','zh-Hant':'繁體中文',en:'English'}
const groups:Record<string,string>={
 'ui/terms':'核心词参考','ui/admin':'后台','ui/notices':'提示与错误','ui/common':'共用控件','ui/archive':'对局录像','ui/arena':'战场界面','ui/card-effects':'卡牌效果与关键词',
 'names/items':'物品','names/actors':'角色','names/songs':'曲名','names/fragments':'代码片段','names/effects':'效果','names/affixes':'词缀','names/roles':'身份','names/elements':'名称元素','names/titles':'称号',
 'messages/site/general':'站点与账号','messages/site/resources_1':'站点资源','messages/data/general':'基础设定','messages/data/achievement_1':'成就与挑战',
 'messages/data/clubskills_1':'社团技能','messages/data/resources_1':'技能与物品','messages/data/tooltip_1':'装备提示',
 'messages/screen/general':'游戏界面','messages/screen/help':'游戏指南','messages/site/help':'指南入口',
 'messages/screen/itemhelp':'物品图鉴','messages/site/itemhelp':'图鉴索引','messages/screen/mixhelp':'合成手册',
 'messages/rules/general':'对局消息','messages/rules/fortune':'运势','messages/browser/general':'浏览器提示',
 'messages/rooms/ruleset_config.php':'房间规则','messages/rooms/story_config.php':'房间对白'
}
const label=(s:string)=>groups[s]??s.split('/').pop()
const pathOf=(r:TranslationRow)=>r.group.startsWith('ui/')?r.group+'.json':r.group.replace('/','/en/')+'.json'
const selectors=[['all','全部'],['core','核心术语'],['name','名词'],['option','待选'],['edits','本次修订']] as const
const index=new Map(raw.rows.map(r=>[r.id,r]))
const nextMap=shallowRef(new Map<string,TranslationRow>())
const changed=computed(()=>nextMap.value.size)
const core=raw.rows.filter(r=>r.code).sort((a,b)=>a.code.localeCompare(b.code))
const names=raw.rows.filter(r=>r.group.startsWith('names/'))
const order=[...new Set([...core,...names,...raw.rows])]
const data=(r:TranslationRow)=>nextMap.value.get(r.id)??r
const groupSet=[...new Set(order.map(r=>r.group))].sort((a,b)=>(a.startsWith('names/')?0:a.startsWith('ui/')?1:2)-(b.startsWith('names/')?0:b.startsWith('ui/')?1:2))
const text=(r:TranslationRow)=>[r.id,r.code,r['zh-Hans'],r['zh-Hant'],r.en,r.description,label(r.group),sources[r.id]?.[0]].join('\n').normalize('NFKC').toLowerCase()
const keys=new Map(order.map(r=>[r.id,text(r)]))
const search=ref(''),group=ref(''),state=ref(''),which=ref('core')
const id=ref(core.find(r=>r.code==='E08')?.id||core[0].id)
const detail=ref<HTMLElement>(),results=ref<HTMLElement>(),picker=ref<HTMLInputElement>(),query=ref<HTMLInputElement>()
const page=ref(0),limit=60
const feedback=ref(''),error=ref(''),pending=ref(false)
const source=computed(()=>index.get(id.value)!)
const draft=ref({...source.value})
const validation=computed(()=>reviewIssue(draft.value,source.value))
const editing=computed(()=>different(draft.value,data(source.value)))
const unsaved=computed(()=>editing.value||pending.value)
const selected=computed(()=>{
 const words=search.value.normalize('NFKC').toLowerCase().trim().split(/\s+/).filter(Boolean)
 const mode=which.value
 const base=mode==='core'?core:mode==='name'?names:order
 const edits=nextMap.value
 return base.filter(row=>{
  const r=edits.get(row.id)??row
  if(group.value&&r.group!==group.value||state.value&&r.state!==state.value||mode==='option'&&r.state!=='待选'||mode==='edits'&&!edits.has(r.id))return false
  if(!words.length)return true
  const key=keys.get(row.id)!
  return words.every(w=>key.includes(w)||row!==r&&text(r).includes(w))
 })
})
const pages=computed(()=>Math.max(1,Math.ceil(selected.value.length/limit)))
const visible=computed(()=>selected.value.slice(page.value*limit,(page.value+1)*limit))
const at=computed(()=>selected.value.indexOf(source.value))
const refs=computed(()=>{
 const current=source.value,phrase=current['zh-Hans']
 if(phrase.length<2||phrase.length>50)return []
 return order.filter(t=>current!==t&&t['zh-Hans'].includes(phrase))
})
const lastCount=computed(()=>order.filter(r=>data(r).state==='待选').length)
const count=(v:number)=>v.toLocaleString('en-US')
function show(message:string,bad=false){
 feedback.value=bad?'':message
 error.value=bad?message:''
}
function remember(){
 if(validation.value){show(validation.value,true);return false}
 if(!editing.value)return true
 const changes=new Map(nextMap.value)
 if(different(draft.value,source.value))changes.set(id.value,{...draft.value})
 else changes.delete(id.value)
 nextMap.value=changes
 pending.value=true
 show('已暂存。关闭此页前请导出修订文件。')
 return true
}
function jump(term:TranslationRow,scroll=true){
 if(!remember())return
 id.value=term.id
 draft.value={...data(term)}
 if(at.value>=0)page.value=Math.floor(at.value/limit)
 if(scroll)nextTick(()=>{
  if(innerWidth<850)detail.value?.scrollIntoView({block:'start'})
  else {detail.value?.scrollTo(0,0);results.value?.querySelector('[aria-current=true]')?.scrollIntoView({block:'nearest'})}
 })
}
function step(n:number){
 if(at.value<0){if(selected.value.length)jump(selected.value[0]);return}
 const row=selected.value[at.value+n];if(row)jump(row)
}
function restore(){
 draft.value={...source.value}
 if(remember())show('已还原至载入时的内容。')
}
function reset(mode='all',q=''){
 if(!remember())return
 which.value=mode;group.value='';state.value='';search.value=q
}
function findText(){
 reset('all',source.value['zh-Hans'])
 if(innerWidth<850)results.value?.scrollIntoView()
}
function movePage(n:number){page.value=Math.max(0,Math.min(pages.value-1,page.value+n));results.value?.scrollTo(0,0)}
watch([which,search,group,state],()=>{page.value=0;results.value?.scrollTo(0,0)})
watch(pages,n=>{if(page.value>=n)page.value=n-1})
function download(full=false){
 if(!remember())return
 const rows=full?raw.rows.map(data):[...nextMap.value.values()]
 if(!rows.length){show('尚无修订可导出。',true);return}
 const body='{\n  "format": "'+translationSchema+'",\n  "rows": [\n'+rows.map(r=>'    '+JSON.stringify(r)).join(',\n')+'\n  ]\n}\n'
 const blob=new Blob([body],{type:'application/json;charset=utf-8'})
 const link=document.createElement('a')
 link.href=URL.createObjectURL(blob)
 link.download=full?'buffalo-translations.json':'buffalo-edits.json'
 link.click();setTimeout(()=>URL.revokeObjectURL(link.href),30000)
 pending.value=false
 show('已请求下载 '+count(rows.length)+' 条。请保留下载的 JSON 文件。')
}
async function loadFile(){
 const f=picker.value?.files?.[0]
 if(!f||!remember())return
 try{
  if(f.size>64*1024*1024)throw Error('文件超过了 64 MiB。')
  const input=JSON.parse((await f.text()).replace(/^\uFEFF/,'')) as TranslationPack
  if(input.format!==translationSchema||!Array.isArray(input.rows))throw Error('请选择本工具支持的译名表或修订文件。')
  const fresh=input.rows.length===raw.rows.length&&input.rows.some(t=>t?.revision!==index.get(t?.id)?.revision)
  if(fresh&&changed.value)throw Error('请先导出当前修订，重新打开本页面后再载入新版全表。')
  const baseline:TranslationRow[]=[]
  const set=new Map(nextMap.value),seen=new Set<string>()
  let first:TranslationRow|undefined
  for(const entry of input.rows){
    const row=index.get(entry?.id)
    if(!row||seen.has(row.id))throw Error('文件中有未知或重复的编号。')
    seen.add(row.id)
    const issue=reviewIssue(entry,row)
    if(issue)throw Error(row.id+' · '+issue)
    if(fresh){
      if(!/^[a-f\d]{32}$/.test(entry.revision))throw Error('版本编号有误。')
      baseline.push(entry)
      continue
    }
    if(!different(entry,row))continue
    if(row.revision!==entry.revision||set.has(row.id)&&different(entry,set.get(row.id)!))throw Error(row.id+' 的版本不同，请先核对两份修订。')
    const updated={...row,description:entry.description,state:entry.state,en:entry.en,'zh-Hans':entry['zh-Hans'],'zh-Hant':entry['zh-Hant']}
    set.set(row.id,updated)
    first??=row
  }
  if(fresh)for(const entry of baseline){
    const row=index.get(entry.id)!
    Object.assign(row,{description:entry.description,state:entry.state,en:entry.en,'zh-Hans':entry['zh-Hans'],'zh-Hant':entry['zh-Hant'],revision:entry.revision})
    keys.set(row.id,text(row))
  }
  nextMap.value=set
  draft.value={...data(source.value)}
  if(fresh){show('已载入站点最新全表，后续修订以此版本为准。');return}
  if(first){reset('edits');jump(first);pending.value=true}
  show('已读取 '+count(seen.size)+' 条。当前共有 '+count(set.size)+' 项修订。')
 }catch(e){show(e instanceof SyntaxError?'JSON 格式错误。':String((e as Error).message||'文件格式错误。'),true)}
 finally{if(picker.value)picker.value.value=''}
}
nextTick(()=>{page.value=Math.max(0,Math.floor(at.value/limit));nextTick(()=>{const row=results.value?.querySelector<HTMLElement>('[aria-current=true]');if(row&&results.value)results.value.scrollTop=row.offsetTop-results.value.offsetTop-70})})
window.addEventListener('keydown',e=>{
 if(e.ctrlKey||e.metaKey){
  if(e.key==='s'){e.preventDefault();download()}
  if(e.key==='Enter'){e.preventDefault();remember()}
  if(e.key==='k'){e.preventDefault();query.value?.focus();query.value?.select()}
 }
 if(e.altKey&&e.key==='ArrowDown'){e.preventDefault();step(1)}
 if(e.altKey&&e.key==='ArrowUp'){e.preventDefault();step(-1)}
})
window.addEventListener('beforeunload',event=>{
 if(unsaved.value){event.preventDefault();event.returnValue=true}
})
</script>
<template>
 <header>
  <div class="brand">
   <svg viewBox="0 0 52 48" width="46" height="44" aria-hidden="true"><path fill="currentColor" d="M1 4l8 9 10-5h14l10 5 8-9-2 14-9 5-4 14-10 7-10-7-4-14-9-5z"/><path fill="#123933" d="m13 17 10 5-3 3-4-2zm26 0-10 5 3 3 4-2zM20 33h12l-6 6z"/></svg>
   <div><small>BUFFALO &nbsp;/&nbsp; LEXICON</small><h1>三语译名表</h1></div>
  </div>
  <div class="actions">
   <input ref="picker" hidden type="file" accept=".json,application/json" @change="loadFile">
   <button @click="picker?.click()">载入 JSON</button>
   <button @click="download(true)">导出全表</button>
   <button class="major" @click="download()">导出修订 <span>{{changed}}</span></button>
  </div>
 </header>
 <main>
  <aside>
   <div class="filters">
    <div class="tabs">
     <button v-for="[key,name] of selectors" :key="key" :aria-pressed="which===key" @click="reset(key)">{{name}}<small v-if="key==='edits'">{{changed}}</small><small v-if="key==='option'">{{lastCount}}</small></button>
    </div>
    <div class="search">
     <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><circle cx="10" cy="10" r="7" stroke="currentColor" stroke-width="2" fill="none"/><path d="m15 15 6 6" stroke="currentColor" stroke-width="2"/></svg>
     <input ref="query" v-model="search" type="search" aria-label="搜索" placeholder="查词、编号、来源或备注" @keydown.enter="selected.length&&jump(selected[0])">
     <kbd>Ctrl K</kbd>
    </div>
    <div class="facet">
     <select v-model="group" aria-label="内容分组"><option value="">全部分组</option><option v-for="name of groupSet" :key="name" :value="name">{{label(name)}}</option></select>
     <select v-model="state" aria-label="审订状态"><option value="">全部状态</option><option v-for="s of reviewStates" :key="s">{{s}}</option></select>
    </div>
   </div>
   <div class="range"><span>匹配 <strong>{{ count(selected.length) }}</strong> / {{count(raw.rows.length)}}</span><span>{{ page+1 }} / {{pages}}</span>
    <button aria-label="上一页" :disabled="page===0" @click="movePage(-1)">‹</button><button aria-label="下一页" :disabled="page+1>=pages" @click="movePage(1)">›</button>
   </div>
   <div class="results" ref="results">
    <button v-for="r of visible" :key="r.id" class="row" :aria-current="id===r.id" @click="jump(r)">
     <code :title="r.id">{{r.code||r.id.split('/').pop()}}</code>
     <span><b>{{data(r)['zh-Hans']}}</b><em>{{data(r).en}}</em></span>
     <small :class="{hold:data(r).state==='待选',new:nextMap.has(r.id)}">{{nextMap.has(r.id)?'已改':data(r).state}}</small>
    </button>
    <div v-if="!selected.length" class="empty"><b>没有匹配条目</b><button @click="reset()">清除筛选并查看全部</button></div>
   </div>
  </aside>
  <section ref="detail">
   <div class="paper">
    <div class="crumb"><span>{{ label(source.group) }}</span><code>{{source.id}}</code>
     <button aria-label="上一条" :disabled="at===0" @click="step(-1)">↑</button>
     <button aria-label="下一条" :disabled="at===selected.length-1" @click="step(1)">↓</button>
    </div>
    <div class="subject"><h2><i v-if="source.code">{{source.code}}</i>{{source['zh-Hans']}}</h2>
      <select aria-label="当前条目状态" v-model="draft.state"><option v-for="s of reviewStates" :key="s">{{s}}</option></select>
    </div>
    <p class="hint" v-if="source.group==='ui/terms'">此项用于统一译名。请打开下方的相关用法，逐句调整语序与含义。</p>
    <label v-for="l of locales" :key="l" class="formrow">
      <span>{{langNames[l]}}<small>{{l}}</small></span>
      <div>
        <textarea :id="l" v-model="draft[l]" :rows="Math.min(7,Math.max(1,Math.ceil(draft[l].length/(l==='en'?52:29))))" :spellcheck="l==='en'" :lang="l"></textarea>
        <span class="old" v-if="draft[l]!==source[l]">原文　{{source[l]}}</span>
      </div>
    </label>
    <label class="formrow note"><span>用法备注</span><textarea v-model="draft.description" rows="2" placeholder="记录译法依据、梗或待确认的问题" maxlength="1000"></textarea></label>
    <div class="commit">
     <span class="result" v-if="validation||error" role="alert">{{validation||error}}</span><span class="result ok" role="status" v-else>{{editing?'切换条目时自动暂存':feedback}}</span>
     <button :disabled="!editing&&!nextMap.has(id)" @click="restore()">还原</button>
     <button class="save" :disabled="!!validation||!editing" @click="remember()">暂存本条</button>
    </div>
    <div class="related" v-if="refs.length">
      <div><b>相关用法</b><button @click="findText()">查看全部 {{count(refs.length)}} 条 ↗</button></div>
      <button v-for="r in refs.slice(0,4)" :key="r.id" class="sample" @click="jump(r)"><code>{{r.id}}</code><span>{{data(r)['zh-Hans']}}</span></button>
    </div>
    <footer><span>英文资源</span> <code>resources/{{pathOf(source)}}</code>
     <template v-if="sources[id]"><br><span>基线出处</span> <code>{{sources[id][0]}} · {{sources[id][1]}}</code>　共 {{sources[id][2]}} 处</template>
     <p>离线校订仅保存在当前页面。离开前请导出修订，重新打开时可载入 JSON 继续。</p>
    </footer>
   </div>
  </section>
 </main>
</template>
