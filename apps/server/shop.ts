import {Office,plainText} from './office.ts'
import {json,languages,Notice,type Language} from './contracts.ts'
import {digest} from './identity.ts'
import {from,at,plain} from '../../packages/engine/values.mjs'
import type {Context} from '../../packages/engine/game.mjs'
import type {Row} from '../../packages/storage/projection.ts'

type Copy={name:string,description:string}
type LocaleCopy=Partial<Record<Language,Partial<Copy>>>

function labels(o:Office,row:Row){
  const overrides:LocaleCopy=JSON.parse(String(row.locales||'{}'))
  const translations=Object.fromEntries(languages.map(lang=>[lang,{
    name:overrides[lang]?.name??o.world.catalog.render(String(row.name),lang),
    description:overrides[lang]?.description??o.world.catalog.render(String(row.description),lang)
  }])) as Record<Language,Copy>
  return {translations,stamp:digest(JSON.stringify([row,translations]))}
}
function describe(o:Office,row:Row){
  const {name,description,locales,...other}=row
  return {...other,...labels(o,row)}
}
function edited(o:Office,row:Row|undefined){
  if(row&&o.text('stamp')!==labels(o,row).stamp)throw new Notice('conflict',409)
  const name=row?String(row.name):plainText(o.text('name_zh-Hans'),60,false)
  const description=row?String(row.description):plainText(o.text('description_zh-Hans'),2000)
  const locales:LocaleCopy={}
  for(const lang of languages){
    const changed:Partial<Copy>={}
    for(const k of ['name','description'] as const){
      const inherited=o.world.catalog.render(k==='name'?name:description,lang)
      const value=o.text(k+'_'+lang).trim()
      if(value===inherited)continue
      changed[k]=plainText(value,k==='name'?60:2000,k!=='name')
    }
    if(Object.keys(changed).length)locales[lang]=changed
  }
  return {name,description,locales:JSON.stringify(locales)}
}
function payload(o:Office,c:Context,type:string){
  if(type==='fcg_pack'){
    const filter:Record<string,string|number|boolean>={count:1,color:o.text('pack_color')||'all',series:o.text('pack_series')||'all'}
    for(const k of ['rare','upgraded']){
      const value=o.text('pack_'+k)||'all'
      if(!['yes','no','all'].includes(value))throw new Notice('invalid')
      if(value!=='all')filter[k]=value==='yes'
    }
    c.f.fcg_pack_pool!(from(filter))
    return JSON.stringify(filter)
  }
  if(type==='title'){
    const title=o.integer('title_id')
    if(at(c.globals.titles_list,title)==null)throw new Notice('invalid')
    return JSON.stringify({title})
  }
  if(type!=='custom')throw new Notice('invalid')
  try{
    const parsed=JSON.parse(plainText(o.text('reward_payload'),65535,false))
    if(!parsed||typeof parsed!=='object'||Array.isArray(parsed))throw new Notice('invalid')
    const value=JSON.stringify(parsed)
    if(/[<>⟪⟫⟦⟧⟬⟭]/u.test(value)||/"(?:__proto__|constructor|prototype)"\s*:/.test(value))throw new Notice('invalid')
    return value
  }catch{throw new Notice('invalid')}
}
export function manageShop(o:Office){
  o.permit(7)
  return json(o.rules(c=>{
    c.include('include/fcg/account.php',c.globals,true)
    c.f.fcg_ensure_storage!()
    if(!o.writing){
      const items=o.view.read('SELECT * FROM bra_shop_items ORDER BY sort_order,item_id')
      return {items:items.map(item=>describe(o,item)),titles:plain(c.globals.titles_list,true)}
    }
    if(o.action!=='save')throw new Notice('invalid')
    const item=o.integer('item_id'),category=o.text('category')
    if(!['fcg_pack','title','special'].includes(category))throw new Notice('invalid')
    const old=item?o.view.read('SELECT * FROM bra_shop_items WHERE item_id=?',item)[0]:undefined
    if(item&&!old)throw new Notice('missing',404)
    const reward_type=o.text('reward_type')
    const values={...edited(o,old),category,reward_type,reward_payload:payload(o,c,reward_type),
      price_credits2:o.integer('price_credits2',0,8388607),daily_limit:o.integer('daily_limit',0,1000000),
      total_limit:o.integer('total_limit',0,1000000),sort_order:o.integer('sort_order',-1000000,1000000),enabled:o.integer('enabled',0,1)}
    const keys=Object.keys(values)
    let id=item
    if(id)o.view.write('UPDATE bra_shop_items SET '+keys.map(k=>k+'=?').join(',')+' WHERE item_id=?',...Object.values(values),id)
    else id=Number(o.view.write('INSERT INTO bra_shop_items ('+keys.join(',')+') VALUES ('+keys.map(()=>'?').join(',')+')',...Object.values(values)).lastInsertRowid)
    o.audit('shop.'+(item?'update':'create'),{id,category,type:reward_type,price:values.price_credits2,enabled:values.enabled})
    return {id}
  }))
}
