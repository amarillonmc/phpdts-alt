// Allocate identifiers once from the pinned BUFFALO input. This file is a
// migration aid. The server has no source-name index and never runs this step.
import fs from 'node:fs'
import {files,parse,walk,read} from './files.mjs'
import {ingredientBase} from './object-data.mjs'
import {dataTables,isPrizeTable,prizeRows} from './gamedata.mjs'
import * as R from '../../packages/engine/values.mjs'
const bank={i:new Map(),n:new Map(),s:new Map(),f:new Map(),k:new Map(),m:new Map(),v:new Map(),e:new Map(),t:new Map()}
const indexFile='tools/port/object-names.json'
const existing=!process.argv.includes('--initial')&&fs.existsSync(indexFile)?JSON.parse(fs.readFileSync(indexFile,'utf8')):{}
for(const [id,key] of Object.entries(existing))bank[id[0]].set(key,id)
const add=(kind,key)=>{
  if(typeof key!=='string'||!key.trim()||key==='0'||key==='None'||key==='none'||key.length>170||/[\r\n\t<>]/.test(key))return
  // FCG's "art" holds a picture, unlike the accessory slot of a character.
  if(kind==='i'&&(/^[a-zA-Z]{1,3}$/.test(key)||/^img\//.test(key)))return
  const list=bank[kind]
  if(!list.has(key))list.set(key,kind+String(list.size+1).padStart(5,'0'))
}
const items=s=>add('i',s==='Iku <a>Fever!!</a>'?'Iku Fever!!':s),actor=s=>add('n',s)
const registry=new Map(),cmps=[]
const candidates=[]
const extra=(kind,key,file,line,detail)=>{
  if(!key||typeof key!=='string'||/[\n<>]/.test(key)||key.length>80||!/\p{L}/u.test(key))return
  if(!bank[kind].has(key))candidates.push({kind,key,file,line,detail})
  add(kind,key)
}
for(const [,text] of read('include/game/song.inc.php').split('function song_showcase_songs')[0].matchAll(/'([^'\n]+)'\s*=>\s*\d+/gu))add('s',text)
for(const {file,t,csv} of files()){
  if(csv){
    const headers=t.includes('?>')?t.slice(t.indexOf('?>')+2):t
    for(const line of headers.split('\n')){
      if(!line.trim()||/^\s*(?:\/\/|#)/.test(line))continue
      const bits=line.split(',')
      if(file.includes('/shopitem_')){if(!bits[0]||bits[0]==='0')continue;items(bits[4])}
      else if(file.includes('/mapitem_'))items(bits[3])
      else {items(bits[0]);if(file.includes('/wepchange_'))items(bits[1])}
    }
    continue
  }
  if(file.includes('/templates/'))continue
  const ast=parse(t,file)
  if(isPrizeTable(file)){
    for(const stmt of ast.children)if(stmt.expression?.kind==='assign'){
      for(const row of prizeRows(stmt.expression.right))items(row[0])
    }
    continue
  }
  dataTables(file,ast,registry,{localized:false})
  const src=n=>t.slice(n.loc.start.offset,n.loc.end.offset)
  walk(ast,n=>{
    if(n.kind==='assign'){
      if(n.right.kind==='string'&&/^\$titles_list\[\d+\]$/.test(src(n.left)))add('t',n.right.value)
      if(n.right.kind==='array'){
        const name=n.left.name
        // Some object kills use a fallback drop rather than an item from
        // the elevator catalog. The error log still has its own sale value.
        if(file.endsWith('ELEVATOR/include/ruleset.func.php')&&name==='drops')
          for(const row of n.right.items)items(row.value.value)
        if(file.endsWith('ELEVATOR/include/randnpc.func.php')&&name==='weapons')
          for(const row of n.right.items)items(row.value.value)
        if(file.endsWith('FLASH/include/ruleset.func.php')&&name==='wep_names')
          for(const row of n.right.items)items('醒来时攥着的'+row.value.value)
        if(file.endsWith('/aievent_minion.func.php')&&name==='traps')
          for(const row of n.right.items)items(row.value.items[0].value.value)
      }
    }
    if(n.kind==='array'){
      const [a,b,d]=n.items
      if(file==='include/game/song.inc.php'&&a?.key?.value==='n'&&b?.key?.value==='k'&&d?.key?.value==='e'&&a.value.kind==='string')items(a.value.value)
      if(file.endsWith('/fishing.func.php')&&a?.key?.value==='name'&&b?.key?.value==='type'&&d?.key?.value==='effect'&&a.value.kind==='string')items(a.value.value)
      if(file.endsWith('/aievent_minion.func.php')&&a?.key?.value==='art'&&b?.key?.value==='maid'&&d?.key?.value==='idol'){
        for(const group of n.items)for(const obj of group.value.items)items(obj.value.value)
      }
      if(a?.value?.kind==='string'&&!a.key&&!b?.key&&b?.value?.kind==='string'&&d&&/^(?:W[A-Z]+\d*|D[BAHF]|H[A-Z0-9]+|TN|TO|G[BPNCD]*|ME|ER|Y|A|X)$/.test(b.value.value)){
        extra('i',a.value.value,file,n.loc.start.line,'tuple')
      }
    }
    if(n.kind==='entry'&&n.key?.kind==='string'&&n.value?.kind==='string'){
       if(/^(?:wep2?|itm[0-6]?|ar[bahft])$/.test(n.key.value))extra('i',n.value.value,file,n.loc.start.line,'field')
       if(n.key.value==='name'&&/quest_sendo|flash\.world|elevator\.content|elevator\.trade|_npc|npc_\d+\.php/.test(file))extra('n',n.value.value,file,n.loc.start.line,'actor')
    }
    if(n.kind==='call'&&n.what?.kind==='name'){
       if(n.what.name==='ai93_drop'&&n.arguments[1]?.kind!=='offsetlookup'){
         const arg=n.arguments[1]
         if(arg.kind==='string'||arg.kind==='retif')walk(arg,v=>{if(v.kind==='string')items(v.value)})
       }
       if(['flash_item','flash_place','elevator_find_named','wheelchair_ensure_target','get_item_place','itemmix_name_proc'].includes(n.what.name)){
         const a=n.arguments[n.what.name==='elevator_find_named'?1:0];if(a?.kind==='string')extra('i',a.value,file,n.loc.start.line,'arg')
       }
    }
    if(n.kind==='bin'&&['==','===','!=','!==','<>'].includes(n.type)&&n.right.kind==='string'){
      const key=n.right.value,what=src(n.left)
      if(!/[\p{L}]/u.test(key))return
      cmps.push({key,what,file})
    }else if(n.kind==='assign'&&n.right?.kind==='string'&&n.operator==='='){
      const key=n.right.value
      if(/^(?:\$(?:w_)?(?:itm(?:[0-6]|\[\d+\])?|wep2?|arb|arh|ara|arf|art)|.*\[['"](?:wep2?|itm[0-6]?|arb|arh|ara|arf|art)['"]\])$/.test(src(n.left))&&/\p{L}/u.test(key))items(key)
    }
    if(n.kind==='call'&&n.what?.name==='in_array'&&n.arguments[1]?.kind==='array'){
      const what=src(n.arguments[0])
      if(/item|itm|\$name/.test(what))for(const e of n.arguments[1].items)if(e.value?.kind==='string'&&/[\p{Script=Han}【『]/u.test(e.value.value))items(e.value.value)
    }
  })
}
function walkObjects(v,id){
  if(v===null||typeof v!=='object')return
  for(const [k,val] of Object.entries(v)){
    if(/^(?:wep2?|itm[0-6]?|ar[bahft])$/.test(k)&&typeof val==='string'&&/[\p{L}]/u.test(val)&&!val.includes('$'))items(val)
    if(k==='name'&&/npc|\/bots$|flash\.content/.test(id)&&typeof val==='string')actor(val)
    walkObjects(val,id)
  }
}
for(const [id,b] of registry){
  const values=R.plain(b.values)
  for(const key of ['emix_fixlist','rand_emix_fixlist'])for(const x of Object.values(values[key]??{}))if(Array.isArray(x.result))items(x.result[0])
  for(const group of Object.values(values.set_items??{}))for(const item of Object.keys(group))items(item)
  for(const it of Object.keys(values.split_itm_fix??{}))items(it)
  for(const key of ['tps_name','tps_name_lore'])for(const x of Object.keys(values[key]??{}))if(/\p{Script=Han}/u.test(x))items(x)
  for(const name of Object.values(values.titles_list??{}))if(typeof name==='string')add('t',name)
  for(const [name,defs] of Object.entries(values))if(name.endsWith('_title_defs')){
    for(const entry of Object.values(defs))if(typeof entry?.[0]==='string')add('t',entry[0])
  }
  if(values.item_namelist)for(const v of Object.values(values.item_namelist))items(v)
  if(values.mixinfo)for(const mix of Object.values(values.mixinfo)){
    if(!mix)continue
    for(const v of Object.values(mix.stuff??{}))items(v)
    items(mix.result?.[0])
  }
  if(values.item_name_fragment_list)for(const list of Object.values(values.item_name_fragment_list))for(const word of list)add('f',word)
  for(const field of ['fishing_rods','fishing_items','fishing_spirit_items']){
    for(const k of Object.keys(values[field]??{}))if(k!=='__RANDOM_SONGCARD__')items(k)
  }
  if(id.endsWith('/ending_npc_1'))for(const k of ['er_new','er_old','er_animals'])for(const row of Object.values(values[k]??{})){actor(row[0]);items(row[5])}
  walkObjects(values,id)
}
for(const {key,what,file} of cmps){
  if(!/[\p{Script=Han}【★『]/u.test(key))continue
  if(what==='$sn'&&file.includes('song.'))add('s',key)
  else if(/^(?:\$(?:w_)?(?:itm(_i|\d)?|item|wep2?|ar[bahft]|baoshi|wp|dn|rename|oitm|used_name|poison|which|original|iname)|.*\[['"](?:wep2?|itm[0-6]?|ar[bahft]|wep_name|item)['"].*)$/.test(what)||
    what.startsWith("\${'itm'")||what==='$name'&&/flash\.|dissociation|ending_combat/.test(file))items(key)
  else if(/(?:\$w_name|\$killname|\[['"]name['"]\])/.test(what)&&!/^\S+ /.test(key)&&!bank.i.has(key))actor(key)
  else if(what==='$name'&&file.includes('elevator.trade'))actor(key)
  else if(what==='$a'&&file==='include/news.func.php')actor(key)
  else if(what==='$tagskdesc')add('k',key)
}
for(const spec of Object.values(JSON.parse(read('gamedata/ruleset/ELEVATOR/cache/items.json'))))items(spec.name)
for(const name of ['迁徙的加拿大鹅','猎人团首领','猎人团员','乔乔','无面黑袍剪影'])actor(name)
for(const key of ['无主的补缀匣','剥落的记忆','灌满泥沙的破军靴','生锈的空罐头','最终战术『煤气』','提示纸条A','提示纸条B','提示纸条C','提示纸条D','提示纸条E','提示纸条F','提示纸条G','提示纸条H','提示纸条I','提示纸条J','拳头','内衣','棍棒','钉棍棒','符文册','冰炎钥匙·冰','冰炎钥匙·炎'])items(key)
fs.writeFileSync('.work/report/more-refs.json',JSON.stringify(candidates))
for(const v of ['贪食的','锋利的','电气','毒性','-改','★幻影·','☢','■','-仮'])add('m',v)
for(const v of ['发现尸体','发现队友','你','通常','无','恢复敌方','越线进击'])add('v',v)
function components(x){
  if(typeof x==='string')add('e',x)
  else if(x&&typeof x==='object')for(const v of Object.values(x))components(v)
}
for(const [id,b] of registry)if(id.endsWith('/elementmix_1')){
  const values=R.plain(b.values)
  for(const [k,v] of Object.entries(values))if(/^emix_name_(?:prefix|tail|meta)/.test(k))components(v)
  // Compound weapons use two source characters from the first tail.
  for(const [k,tails] of Object.entries(values.emix_name_tail_arr??{}))if(k.startsWith('W')){
    for(const name of tails)add('e',Array.from(name).slice(0,2).join(''))
  }
}
actor('完全解放的鸟儿')
for(const s of Array.from(bank.i.keys())){
  const base=ingredientBase(s)
  if(base!==s)items(base.replace(/\[\+\d+\]$/,''))
  if(s.includes('棍棒')&&!s.includes('钉'))items(s.replaceAll('棍棒','钉棍棒'))
  if(s.includes('钉棍棒'))items(s.replaceAll('钉棍棒','棍棒'))
  if(/\[\+\d+\]/.test(s))items(s.replace(/\[\+\d+\]/g,''))
  if(s.trim()!==s)items(s.trim())
}
for(const v of ['红杀将军','红杀菁英','武神','天神','真职人','暂无'])add('v',v)
for(const s of ['妖精羽翼·','炎','霜','雷','鸣','毒','宇宙公理之齿轮','按钮'])add('m',s)
for(const s of '车象马兵王后炮士')items(s+'之令牌')
// Conditional grants and the initial passenger kit use a ternary or a
// computed table access. They are whole items, not free-form labels.
// ACBRA 2009 assigns the starting armour through a gender ternary.
for(const s of ['军服','道服'])items(s)
// This test device was recognized by a substring and has no ordinary drop.
for(const [,device] of read('include/game/item.test.php').matchAll(/strpos\(\$itm,'(RP回复设备)'\)/g))items(device)
for(const s of ['白磷高热雷','卸下的箭','微光护符','旧日防护具','阁楼馈赠','钻探拾遗'])items(s)
for(const s of ['撬棍','短刀','飞镖','手枪','爆破包','音叉'])items('乘客制式'+s)
for(const s of ['裂甲拳套','斩钢长刀','旧式突击步枪','巡风飞刃','破城炸药','共鸣法杖'])items('旧红杀·'+s)
const dict={}
for(const [kind,map] of Object.entries(bank))for(const [key,id] of map)dict[id]=key
fs.writeFileSync(indexFile,JSON.stringify(dict,null,2)+'\n')
console.log(Object.entries(bank).map(([k,v])=>[k,v.size]))
const skip=new Set(['你','无','通常','发现尸体','发现队友'])
const unknown=cmps.filter(({key})=>/\p{Script=Han}/u.test(key)&&!Object.values(bank).some(m=>m.has(key))&&!skip.has(key))
fs.writeFileSync('.work/report/missing-refs.json',JSON.stringify(unknown,null,1))
console.log('unclassified comparisons',unknown.length,'conflicting item/actor', [...bank.i.keys()].filter(k=>bank.n.has(k)))
