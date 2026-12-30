// Use the public rule entry points. Keep the validation and the generated
// player-facing text coupled even if a balance table is re-edited later.
import assert from 'node:assert/strict'
import {RuleContext} from '../../packages/engine/context.mjs'
import {modules} from '../../packages/rules/modules.mjs'
import {Catalog} from '../../apps/server/catalog.ts'
import * as R from '../../packages/engine/values.mjs'
const root='gamedata/ruleset/ANOTHER/include/another.'
const languages=['zh-Hans','zh-Hant','en']
export function anotherFixture({log=()=>{},inspect=()=>{}}={}){
  const catalog=new Catalog('.')
  const c=new RuleContext({modules,strict:true,seed:80,constants:{GAME_ROOT:'/',IN_GAME:true,CURSCRIPT:'game',TEMPLATEID:1}})
  for(const name of ['config','core','talents','items','ui','combat','actions'])c.run(root+name+'.php')
  const f=c.f
  const verify=(tag,raw)=>{
    const lines=languages.map(lang=>catalog.render(raw,lang))
    inspect(tag,...lines)
    for(const text of lines)assert.ok(text&&!/[⟪⟫⟦⟧⟬⟭]/.test(text),tag+' '+text)
    assert.doesNotMatch(lines[2],/\p{Script=Han}/u,tag+' '+lines[2])
    return lines
  }
  const metrics={trees:0,talents:0,allocation:0,presets:0,items:0,recipes:0,maps:0}
  const defs=f.another_talent_definitions()
  const check=(values,ok,tag)=>{
    const why=R.temp('')
    const data=f.another_validate_talents(R.from(values),why)
    metrics.allocation++
    if(ok){
      assert.ok(R.isRecord(data)&&!why.value,tag+' '+why.value)
      assert.equal(f.another_talent_points(data),Object.values(values).reduce((a,b)=>a+Number(b),0))
    }else{
      assert.equal(data,false,tag)
      verify(tag,why.value)
    }
  }
  const trees=new Map()
  for(const id of R.keys(defs)){
    const {name,text,tree,max,ultimate,values}=defs[id]
    assert.equal(R.size(values),max,id)
    const en=verify(id,name+' · '+text)[2]
    assert.equal(text.match(/^⟪\d{6}⟫$/u)?.[0],text,id)
    if(id==='A4')assert.match(en,/50 percentage points.*100%/)
    if(id==='LU')assert.match(en,/Satellite Phone.*50%.*one attempt/)
    if(id==='L4')assert.match(en,/95%.*Earth’s Resolve/)
    if(!trees.has(tree))trees.set(tree,{})
    const t=trees.get(tree)
    if(ultimate)assert.equal(id,tree+'U')
    else t[id]=max
    check({[id]:max+1},false,id+' over')
    check({[id]:String(max)},!ultimate,id+' alone')
    metrics.talents++
  }
  for(const [tree,t] of trees){
    assert.equal(Object.values(t).reduce((a,b)=>a+b),9,tree)
    const first=Object.keys(t)[0],ultimate=tree+'U'
    check({...t,[first]:t[first]-1,[ultimate]:1},false,tree+' 8+1')
    check({...t,[ultimate]:1},true,tree+' 9+1')
    metrics.trees++
  }
  for(const name of ['melee','support','escape']){
    const pre=f.another_ui_preset(name)
    assert.equal(f.another_talent_points(pre),35)
    check(R.plain(pre),true,name+' 35')
    const extra=R.keys(defs).find(id=>!pre[id]&&!defs[id].ultimate)
    check({...R.plain(pre),[extra]:1},false,name+' 36')
    metrics.presets++
  }
  check('invalid',false,'invalid')
  for(const i of [1.5,-1,'abc','3.0',{},true])check({S1:i},false,'invalid rank')
  check({BAD:1},false,'unknown talent')
  const cfg=f.another_items_config()
  for(const id of R.keys(cfg.catalog)){
    const item=f.another_item_make(id)
    assert.equal(f.another_item_id(item),id)
    const lines=verify(id,item.name+' · '+f.another_item_description(item))
    if(id==='food_antidote')assert.match(lines[2],/safe food makes it poisonous/)
    if(id==='satellite')assert.match(lines[2],/Wood’s Splendor/)
    assert.doesNotMatch(lines[2],/[；、。]/)
    if(id==='gun')assert.match(lines[2],/Rounds loaded · 12/)
    metrics.items++
  }
  for(const id of R.keys(cfg.recipes)){
    assert.ok(cfg.catalog[id],id)
    for(const part of R.keys(cfg.recipes[id]))assert.ok(cfg.catalog[part],part)
    metrics.recipes++
  }
  for(const spot of R.vals(f.another_config().maps)){
    verify('map',spot.name+' · '+spot.description)
    metrics.maps++
  }
  // Compare every drop with every other drop for its catalog ID. Preserve
  // the original stacking groups even if all the captions are changed.
  const groups=new Map()
  for(const spot of R.vals(f.another_config().maps))for(const drop of R.vals(spot.drops)){
    const row=f.another_item_make(drop.item)
    if(drop.variant)R.put(row.para.another,'variant',drop.variant)
    if(drop.name)row.name=drop.name
    if(!groups.has(drop.item))groups.set(drop.item,[])
    groups.get(drop.item).push(row)
  }
  let pairs=0,variants=0
  for(const rows of groups.values())for(const [i,left] of rows.entries())for(const right of rows.slice(i)){
    if(/^(?:WK|WG|D)/.test(left.kind))continue
    const equivalent=left.name===right.name
    const a=R.copy(left),b=R.copy(right)
    a.name='Retitled'
    b.name=equivalent?'New caption':'Retitled'
    assert.equal(f.another_item_stackable(a,b),equivalent,JSON.stringify([R.plain(left),R.plain(right)]))
    pairs++
    if(!equivalent)variants++
  }
  assert.ok(pairs>500&&variants>100)
  log({pairs,variants})
  assert.deepEqual(metrics,{trees:7,talents:41,allocation:110,presets:3,items:42,recipes:11,maps:18})
  log(metrics)
  return metrics
}
