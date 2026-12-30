<script setup lang="ts">
import {computed,onMounted,ref} from 'vue'
import {get,post,useOffice,plain,type Params} from './office.ts'
import {t,locale} from './ui.ts'
const langs={'zh-Hans':'简体中文','zh-Hant':'繁體中文','en':'English'}
const languages=Object.keys(langs) as (keyof typeof langs)[]
const which=locale as keyof typeof langs
const o=useOffice()
type Product={item_id:number,category:string,price_credits2:number,daily_limit:number,total_limit:number,
  sort_order:number,reward_type:string,reward_payload:string,stamp:string,enabled:number,translations:Record<string,{name:string,description:string}>}
type Listing={items:Product[],titles:Record<string,string>}
const listing=ref<Listing>(),edit=ref<Params>(),category=ref(''),state=ref(0)
const categories=['fcg_pack','title','special']
const rows=computed(()=>listing.value?.items.filter(item=>!category.value||item.category===category.value))
const products=computed(()=>rows.value?.filter(row=>state.value===0||row.enabled===(state.value===1?1:0)))
async function load(){
  const data=await get<Listing>('shop')
  listing.value=data
  edit.value=undefined
  o.dirty=false
}
function refresh(){if(o.discard())void o.run(load)}
function choose(entry?:Product){
  if(!o.discard())return
  const src=entry??{item_id:0,stamp:'',category:category.value||'fcg_pack',reward_type:'fcg_pack',reward_payload:'{"upgraded":false,"count":1}',
    daily_limit:0,total_limit:0,sort_order:100,enabled:1,price_credits2:10}
  const {item_id,stamp,daily_limit,total_limit,sort_order,enabled,category:department,reward_type,price_credits2}=src
  const data=JSON.parse(src.reward_payload)||{}
  const fields:Params={item_id,stamp,daily_limit,total_limit,sort_order,enabled,category:department,reward_type,price_credits2,
    pack_color:data.color??'all',pack_series:data.series??'all',title_id:data.title??0,
    reward_payload:reward_type==='custom'?src.reward_payload:'{"kind":"deck_slot","count":1}'}
  for(const key of ['rare','upgraded']){
    const value=(key==='rare'&&data.rare_only)||data[key]
    fields['pack_'+key]=value==null?'all':value?'yes':'no'
  }
  for(const lang of languages){
    fields['name_'+lang]=entry?.translations[lang].name??''
    fields['description_'+lang]=entry?.translations[lang].description??''
  }
  edit.value=fields
  document.querySelector('.pane')?.scrollIntoView({block:'start'})
}
function save(){
  if(!edit.value||!o.dirty||o.pending)return
  void o.run(async()=>{
    await post('shop',{action:'save',...edit.value})
    await load()
    o.message=t('productSaved')
  })
}
onMounted(()=>o.run(load))
</script>
<template>
  <section class="pane">
    <div class="office-row">
      <h2>{{ t('shop') }}</h2>
      <button :disabled="!!o.pending" @click="refresh">{{ t('refresh') }}</button>
      <button v-if="!edit" :disabled="!!o.pending" class="hot" @click="choose()">{{ t('newProduct') }}</button>
    </div>
    <template v-if="!edit">
      <div class="office-row">
        <select v-model="category" :aria-label="t('category')">
          <option value="">{{ t('all') }}</option><option v-for="k of categories" :key="k" :value="k">{{ t('cat_'+k) }}</option>
        </select>
        <select v-model.number="state" :aria-label="t('state')">
          <option :value="0">{{ t('noFilter') }}</option><option :value="1">{{ t('enabled') }}</option><option :value="2">{{ t('disabled') }}</option>
        </select>
        <small>{{ t('nRows',{n:products?.length??0}) }}</small>
      </div>
      <div class="scroller"><table>
        <thead><tr><th>ID</th><th>{{ t('product') }}</th><th>{{ t('price') }}</th><th>{{ t('daily_limit') }}</th><th>{{ t('total_limit') }}</th><th>{{ t('state') }}</th><th></th></tr></thead>
        <tbody><tr v-for="entry of products" :key="entry.item_id">
          <td>{{ entry.item_id }}</td><td class="break">{{ plain(entry.translations[which].name) }}</td>
          <td>{{ entry.price_credits2 }}</td><td>{{ entry.daily_limit||'∞' }}</td><td>{{ entry.total_limit||'∞' }}</td>
          <td>{{ t(entry.enabled?'enabled':'disabled') }}</td><td><button :disabled="!!o.pending" @click="choose(entry)">{{ t('edit') }}</button></td>
        </tr></tbody>
      </table></div>
    </template>
    <form v-else class="subpane" @submit.prevent="save" @input="o.dirty=true" @change="o.dirty=true">
      <div class="office-row">
        <h3>{{ edit.item_id?t('product')+' #'+edit.item_id:t('newProduct') }}</h3>
        <label><input v-model="edit.enabled" :true-value="1" :false-value="0" type="checkbox">{{ t('showProduct') }}</label>
        <button type="button" :disabled="!!o.pending" @click="o.discard()&&(edit=undefined)">{{ t('cancel') }}</button>
      </div>
      <div class="grid-inputs">
        <div v-for="lang of languages" :key="lang" :lang="lang">
          <label>{{ t('name') }} · {{ langs[lang] }}<input v-model="edit['name_'+lang]" required maxlength="60"></label>
          <label>{{ t('description') }}<textarea v-model="edit['description_'+lang]" rows="4" maxlength="2000"></textarea></label>
        </div>
      </div>
      <div class="grid-inputs">
        <label>{{ t('category') }}<select v-model="edit.category"><option v-for="id of categories" :key="id" :value="id">{{ t('cat_'+id) }}</option></select></label>
        <label>{{ t('rewardType') }}<select v-model="edit.reward_type"><option v-for="id of ['fcg_pack','title','custom']" :key="id" :value="id">{{ t('type_'+id) }}</option></select></label>
        <label>{{ t('price') }}<input type="number" v-model.number="edit.price_credits2" required min="0" max="8388607"></label>
        <label v-for="k of ['daily_limit','total_limit','sort_order']" :key="k">{{ t(k) }}
          <input type="number" v-model.number="edit[k]" required :min="k==='sort_order'?-1000000:0" max="1000000">
        </label>
      </div>
      <div class="grid-inputs" v-if="edit.reward_type==='fcg_pack'">
        <label>{{ t('pack_series') }}<select v-model="edit.pack_series"><option value="all">{{ t('all') }}</option>
          <option v-for="n of 5" :key="n" :value="'vol'+n">Vol. {{ n }}</option></select></label>
        <label>{{ t('pack_color') }}<select v-model="edit.pack_color"><option value="all">{{ t('all') }}</option>
          <option v-for="id of ['W','R','Y','G','B']" :key="id" :value="id">{{ t('col_'+id) }}</option></select></label>
        <label v-for="field of ['pack_upgraded','pack_rare']" :key="field">{{ t(field) }}
          <select v-model="edit[field]"><option v-for="k of ['all','yes','no']" :key="k" :value="k">{{ t(k) }}</option></select>
        </label>
      </div>
      <label v-else-if="edit.reward_type==='title'">{{ t('titleName') }}
        <select v-model.number="edit.title_id" required><option v-for="(label,id) of listing?.titles" :key="id" :value="Number(id)">{{ id }} · {{ plain(label) }}</option></select>
      </label>
      <label v-else>{{ t('reward_payload') }}
        <textarea v-model="edit.reward_payload" rows="3" required spellcheck="false"></textarea>
        <small>{{ t('deck_slot') }}</small>
      </label>
      <p class="muted">{{ t('productNote') }}</p>
      <div class="office-row">
        <button type="submit" class="hot" :disabled="!!o.pending||!o.dirty">{{ t('save') }}</button>
        <button type="button" :disabled="!!o.pending" @click="o.discard()&&(edit=undefined)">{{ t('cancel') }}</button>
      </div>
    </form>
  </section>
</template>
