// Development-only extraction of declarative assignments into editable JSON.
// Never evaluates a rule as code: only literal expressions are understood here.
import fs from 'node:fs'
import path from 'node:path'
import {walk} from './files.mjs'
import {unbindHint} from './messages.mjs'
import * as R from '../../packages/engine/values.mjs'
import {jsonStringify,readJson} from '../../packages/engine/codecs.mjs'
const dynamic=Symbol('dynamic')
export function literal(n,env=new Map()){
  if(!n)throw dynamic
  switch(n.kind){
    case 'string':case 'boolean':case 'nowdoc':return n.value
    case 'number':return /^0[0-7]+$/.test(n.value)?parseInt(n.value,8):Number(n.value.replaceAll('_',''))
    case 'nullkeyword':return null
    case 'unary':
      if(n.type==='-')return -Number(literal(n.what,env))
      throw dynamic
    case 'bin':
      if(n.type==='.')return R.str(literal(n.left,env))+R.str(literal(n.right,env))
      throw dynamic
    case 'encapsed':return n.value.map(v=>R.str(literal(v.expression,env))).join('')
    case 'variable':
      if(env.has(n.name))return env.get(n.name)
      throw dynamic
    case 'array':{
      const data=[]
      for(const entry of n.items){
        if(!entry||entry.byRef||entry.unpack)throw dynamic
        data.push(entry.key?literal(entry.key,env):null,literal(entry.value,env))
      }
      return R.dict(data)
    }
    default:throw dynamic
  }
}
// Pool lines are independent slots, including intentional duplicates. Preserve
// the five fields read by BUFFALO as strings (including the infinity glyph).
export const isPrizeTable=file=>/\/cache\/random\w+_\d+\.php$/.test(file)
export function prizeRows(n){
  const source=literal(n)
  if(typeof source!=='string')throw Error('Missing draw table')
  return source.split(/\r?\n/).map(line=>{
    const row=line.split(',')
    if(row.length===6&&row[5]==='')row.pop()
    if(row.length!==5||!row[0]||!row[1])throw Error('Bad draw line '+line)
    return row
  })
}
function location(file){
  const match=/^gamedata\/(?:(?:ruleset\/([A-Z_0-9]+)\/)?(?:cache\/|include\/)?)?([\w.-]+)\.php$/.exec(file)
  if(match)return (match[1]||'BUFFALO')+'/'+(file.includes('/cache/')?'':file.includes('/include/')?'extra/':'base/')+match[2]
  if(/^bot\/revbot\.config\.php$/.test(file))return 'BUFFALO/bots'
  if(/^include\/(?:fcg|build|game)\/.+\.php$/.test(file))return 'BUFFALO/'+file.slice(8,-4)
}
export function dataTables(file,ast,registry,{localized=true}={}){
  const result=new WeakMap()
  const dest=location(file)
  if(!dest||/\/(?:templates\/|admin|system\.php|banlist)/.test(file))return result
  const scalars=/\/(?:gamecfg_\d+|vncreation_\d+|revbot\.config|club21cfg|fishing)\.php$/.test(file)
  const config=file.includes('/cache/')||file.includes('config.php')||file.includes('content.php')||!file.includes('include/')
  const values=R.record(),env=new Map()
  const top=new Set(ast.children.map(child=>child.expression).filter(Boolean))
  if(dest==='ELEVATOR/extra/elevator.content'){
    const body=ast.children.find(n=>n.kind==='function'&&n.name.name==='elevator_objects')?.body
    const literalList=body?.children.find(n=>n.kind==='return')?.expr
    if(!literalList)throw Error('Missing elevator interactions')
    R.put(values,'interactions',literal(literalList))
    result.set(literalList,'c.table("ELEVATOR/extra/elevator.content","interactions")')
  }
  if(dest==='ANOTHER/extra/another.talents'||dest==='ANOTHER/extra/another.items.config'){
    const talents=dest.endsWith('.talents')
    const body=talents?ast.children.find(n=>n.kind==='function'&&n.name.name==='another_talent_definitions')?.body:ast
    const value=body?.children.find(n=>n.kind==='return')?.expr
    if(!value)throw Error('Missing AN:OTHER balance table '+dest)
    const name=talents?'talents':'items',data=literal(value)
    if(talents&&R.size(data)!==41)throw Error('Missing AN:OTHER talent definitions')
    R.put(values,name,data)
    result.set(value,'c.table('+JSON.stringify(dest)+','+JSON.stringify(name)+')')
  }
  if(dest==='FCG/base/cards'||dest==='FCG/base/npc_decks'||dest==='BUFFALO/build/selfy_seeds'){
    const value=ast.children.find(n=>n.kind==='return')?.expr
    const name=dest.split('/').pop()
    if(!value)throw Error('Missing '+name+' data')
    const data=name==='cards'?readJson(value.arguments[0].value):literal(value,env)
    if(name==='cards'&&R.size(data)!==470)throw Error('Incomplete card list')
    R.put(values,name,data)
    result.set(value,'c.table('+JSON.stringify(dest)+','+JSON.stringify(name)+')')
  }
  walk(ast,(n,p)=>{
    if(n.kind!=='assign'||n.operator!=='='||n.left.kind!=='variable'||typeof n.left.name!=='string')return
    const name=n.left.name,value=n.right
    if(top.has(n)&&value.kind==='string'&&name.startsWith('skt'))env.set(name,value.value)
    if(name==='bgmlist'||file.endsWith('audio_1.php')&&name.includes('bgm')&&name==='fcg_bgmlist')return
    if(!top.has(n)&&value.kind!=='array')return
    if(value.kind==='array'){
      if(!value.items.length&&!scalars)return
      if(!top.has(n)&&value.items.length<(config?3:12))return
      if(!config&&value.items.length<8)return
    }else if(!scalars||!['string','boolean','number','unary'].includes(value.kind))return
    let x
    try{x=literal(value,env)}catch(e){if(e===dynamic)return;throw e}
    let key=name,i=1
    while(Object.hasOwn(values,key))key=name+'__'+(++i)
    R.put(values,key,x)
    result.set(value,'c.table('+JSON.stringify(dest)+','+JSON.stringify(key)+')')
  })
  if(R.size(values)){
    if(localized&&dest==='BUFFALO/talent_1'){
      const mapping={action_sp:'talentMove',supply_food:'talentFood',supply_drink:'talentDrink',
        weapon_care:'talentCare',kill_sp:'talentKill',corpse_money:'talentLoot',rest_recovery:'talentRest'}
      for(const [key,message] of Object.entries(mapping)){
        if(typeof values.descs[key]!=='string')throw Error('Missing talent '+key)
        unbindHint(values.descs[key])
        values.descs[key]=message
      }
    }
    const mercenary=values.cskills?.c11_merc
    if(localized&&mercenary?.desc){
      const wages="⟪001689⟫/⟪001690⟫<span class='yellow'>[:mst:]</span>⟪001684⟫"
      if(!mercenary.desc.includes(wages))throw Error('Missing pay rule '+file)
      unbindHint(wages)
      mercenary.desc=mercenary.desc.replace(wages,'[:mercenaryPayRule:]')
    }
    if(registry.has(dest))throw Error('Table path collision '+dest)
    registry.set(dest,{source:file,values})
  }
  return result
}
// Many old tooltip lines refer to retired achievements. Keep the actual
// account rules and attach the live card caption to a numeric stage. Exclude
// hidden goals, special hints, and campaign or contributor awards.
function linkTitleHints(data,ach){
  const awards=new Map()
  for(const id of R.keys(ach)){
    const a=ach[id]
    for(const i of R.keys(a.title)){
      const title=a.title[i]
      if(title)awards.set(title,{stage:+i+1,first:a.name[0],name:a.name[i],levels:+a.lvl})
    }
  }
  for(const k of R.keys(data.title_desc)){
    const id=+k
    if(id<1||id>113||[57,58,98].includes(id))continue
    const t=data.title_desc[k],lines=t.title.trimEnd().split(/\n\s+-\s+/)
    const row=awards.get(data.titles_list[k])
    if(lines.length!==3||!row?.first||row.stage<1||row.stage>3)throw Error('Ambiguous title hint '+k)
    const caption=['⟪p00003⟫'+row.first]
    if(row.levels>1)caption.push('⟪p0000'+(row.stage+3)+'⟫')
    if(row.stage>1&&row.name&&row.name!==row.first)caption.push(row.name)
    const original=lines[2].trim()
    unbindHint(original)
    R.put(t,'title',t.title.replace(original,()=>caption.join(' · ')))
  }
}
// In verification mode, compare the effective, ordered values to the
// snapshot without touching editable resources. Balance edits are allowed.
export function writeTables(registry,replace,checking=false){
  const differences=[]
  const defs=[]
  let total=0
  for(const [id,{values}] of registry){
    const file=path.join('resources/rules',id+'.json')
    if(!checking)fs.mkdirSync(path.dirname(file),{recursive:true})
    if(/^(?:BUFFALO|LAIKAADVENT|RAIDCAGEDBIRD|YELLOWKNIFE)\/titles_1$/.test(id)){
      linkTitleHints(values,registry.get(id.replace('titles_1','achievement_1')).values.ach_list)
    }
    // The failed-hack and player-kill hints are missing the end of one
    // speaker's turn. A nested span hides the next speaker on narrow screens.
    if(values.dinfo)for(const state of [14,25]){
      const line=values.dinfo[state]
      if(typeof line==='string')R.put(values.dinfo,state,
        line.replace(/(<span class="redseed">[^<]+)<br>/g,'$1</span><br>'))
    }
    if(values.npcdescription)for(const kind of R.vals(values.npcdescription)){
      for(const row of R.vals(kind.sub))if(!Object.hasOwn(row,'description'))
        throw Error('Missing NPC handbook caption '+id)
    }
    if(id==='ANOTHER/extra/another.config'){
      // Bind each distinct historical drop variant at migration time. Some
      // vendors delivered the exact standard model, others a themed variant.
      const items=registry.get('ANOTHER/extra/another.items.config').values.items.catalog
      const assigned=new Map()
      for(const rows of R.vals(values.special))for(const drop of R.vals(rows)){
        const key=drop[0]+':'+drop[1]
        if(!assigned.has(key))assigned.set(key,items[drop[0]].name===drop[1]?'':'drop'+String(assigned.size+1).padStart(3,'0'))
        R.put(drop,3,assigned.get(key))
      }
    }
    if(id==='BUFFALO/buildcfg_1'){
      // Independent installations use the bundled deterministic SF1 renderer.
      for(const field of ['selfy_url','selfy_token'])R.put(values.buildcfg,field,'')
      R.put(values.buildcfg,'selfy_public_url','/studio')
    }
    const encoded=jsonStringify(values,256|128|64)+'\n'
    if(!R.eq(values,readJson(encoded),true))throw Error('Roundtrip changed '+id)
    const keys=R.keys(values)
    total+=keys.length
    defs.push({id,keys})
    if(checking){
      if(!fs.existsSync(file))throw Error('Missing resource '+id)
      const current=readJsonCached(file)
      if(!R.eq(values,current,true)){
        const fields=[...new Set([...keys,...R.keys(current)])]
        differences.push({id,fields:fields.filter(k=>!R.eq(values[k],current[k],true))})
      }
    }else if(replace===true||typeof replace==='string'&&replace.split(',').includes(id)||!fs.existsSync(file))fs.writeFileSync(file,encoded)
    else if(keys.some(key=>!Object.hasOwn(readJsonCached(file),key)))throw Error('Missing resource binding in '+id)
  }
  if(checking){
    const sameIndex=JSON.stringify(JSON.parse(fs.readFileSync('resources/rules.json','utf8')))===JSON.stringify(defs)
    const comparison={tables:defs.length,bindings:total,sameIndex,differences}
    fs.writeFileSync('.work/report/rule-comparison.json',JSON.stringify(comparison,null,2)+'\n')
    console.log('Compared editable resources',defs.length,'tables',total,'bindings. Changed tables:',differences.length)
    if(!sameIndex)throw Error('Index mismatch for editable rule tables')
    return
  }
  fs.writeFileSync('resources/rules.json',JSON.stringify(defs,null,2)+'\n')
  console.log('Editable rule resources',defs.length,'tables',total)
}
const cache=new Map()
function readJsonCached(file){
  if(!cache.has(file))cache.set(file,readJson(fs.readFileSync(file,'utf8')))
  return cache.get(file)
}
