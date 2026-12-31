// Build a reverse index once per ruleset revision. Lookup cost no longer scales
// with the product of recipe count and the entire NPC inventory.
import * as R from './values.mjs'
import {event} from './events.mjs'
const equip=['wep','arb','arh','ara','arf','art','itm1','itm2','itm3','itm4','itm5','itm6']
export function itemSources(c){
  if(c.itemIndex)return c.itemIndex
  const $=c.globals,f=c.f
  const paths=new Map()
  const file=key=>{
    if(!paths.has(key))paths.set(key,f.config(key,$.gamecfg))
    return paths.get(key)
  }
  const rows=key=>{
    const t=f.file_get_contents(file(key))
    return t?t.split('\n').filter(l=>l.includes(',')).map(l=>l.split(',')):[]
  }
  const places=new Map(),loot=new Map()
  const add=(name,line)=>{if(name)places.set(name,(places.get(name)??'')+line)}
  const mapNames={...$.plsinfo}
  for(const group of R.vals($.hplsinfo))for(const k of R.keys(group))mapNames[k]??=group[k]
  for(const [zone,place,count,name] of rows('mapitem')){
    const when=zone==99?event('sourceEach'):zone==0?event('sourceStart'):event('sourceWave',{wave:zone})
    const row=place==99?event('sourceRandom',{when,count}):event('sourceSpot',{when,count,place:mapNames[place]??''})
    add(name,row+' \r')
  }
  for(const [category,,price,wave,name] of rows('shopitem')){
    if(category=='0')continue // Column 5 of a category header is a menu label.
    const row=wave==0?event('sourceShopStart',{price}):event('sourceShop',{wave,price})
    add(name,row+' \r')
  }
  for(const name of new Set(R.vals(f.get_mixinfo()).map(x=>R.str(x.result?.[0]).trimEnd())))add(name,'⟪015859⟫ \r')
  for(const [source,description] of [['synitem','⟪015903⟫'],['overlay','⟪015902⟫'],['present','⟪015865⟫'],['box','⟪015901⟫']]){
    for(const name of new Set(rows(source).map(x=>x[0])))add(name,description+' \r')
  }
  const local=Object.assign(R.scope(),{npcinfo:R.record(),anpcinfo:R.record(),enpcinfo:R.record()})
  for(const src of ['npc','addnpc','evonpc'])if(f.file_exists(file(src)))c.include(file(src),local)
  const groups=new Map()
  for(const key of R.keys(local.npcinfo)){
    const npc=local.npcinfo[key]
    groups.set(key,{npc,sub:new Map(R.keys(npc.sub).map(k=>[k,npc.sub[k]]))})
  }
  for(const key of R.keys(local.anpcinfo)){
    const npc=local.anpcinfo[key]
    if(!groups.has(key))groups.set(key,{npc,sub:new Map()})
    for(const k of R.keys(npc.sub))groups.get(key).sub.set('a'+k,npc.sub[k])
  }
  for(const key of R.keys(local.enpcinfo)){
    if(!groups.has(key))groups.set(key,{npc:{},sub:new Map()})
    for(const k of R.keys(local.enpcinfo[key]))groups.get(key).sub.set(k,local.enpcinfo[key][k])
  }
  for(const {npc,sub} of groups.values())for(const k of equip)for(const child of sub.values()){
    const item=child?.[k]??npc[k],who=child?.name??npc.name
    if(!item||!who)continue
    const line=event('sourceBody',{who})+' \r'
    if(!loot.has(item))loot.set(item,new Set())
    loot.get(item).add(line)
  }
  const drops=new Map([...loot].map(([k,lines])=>[k,[...lines].join('')]))
  for(const [name,d] of drops)add(name,d)
  for(const id of R.keys($.title_valid)){
    const data=$.title_valid[id]
    for(const name of new Set(equip.map(k=>data?.[k])))add(name,event('sourceTitle',{name:R.str($.titles_list?.[id])})+' \r')
  }
  add(c.objects.refs.grief,'⟪015875⟫ \r')
  return c.itemIndex={places,drops}
}
export function itemPlace(c,name){
  return (itemSources(c).places.get(name)??'')+(c.objects.has(name,'hiddenIngredient')?'⟪022784⟫\r⟪022785⟫':'')
}
