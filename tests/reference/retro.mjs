import assert from 'node:assert/strict'
import {spawnSync} from 'node:child_process'
import {readFileSync} from 'node:fs'
import {RuleContext} from '../../packages/engine/context.mjs'
import {modules} from '../../packages/rules/modules.mjs'
import * as R from '../../packages/engine/values.mjs'
import {Catalog} from '../../apps/server/catalog.ts'
import {originals} from '../../tools/port/object-data.mjs'
const source={...originals,...JSON.parse(readFileSync('tools/port/language-ids.json','utf8'))}
const restore=object=>JSON.parse(JSON.stringify(object,(k,v)=>typeof v==='string'?
  v.replace(/[⟦⟪]([a-z0-9]{6})[⟧⟫]/gu,(_,key)=>source[key]):v))
const catalog=new Catalog('.')
const folder='gamedata/ruleset/ACDTS_298SP4_AR/'
const equipment=['wep','arb','arh','ara','arf','art']
const stats='mhp hp msp sp att def lvl exp skill wp wk wg wc wd wf money rp'.split(' ')
const enemy={type:3,pls:34,wepk:'WG',name:'Observer'}
for(const [i,k] of stats.entries())enemy[k]=i%4===0?0:20+i
for(const [i,k]of equipment.entries()){
  enemy[k+'e']=100+i
  enemy[k+'s']=i%2===0?'5':'∞'
}
for(let i=0;i<7;i++){
  enemy['itme'+i]=3*i
  enemy['itms'+i]=[1,'∞','0',0,8,'3','4'][i]
}
let calls=0,stays=0
const products=new Set(),tiles=new Set()
for(const [preload,mixFirst,n]of [[true,false,768],[false,false,256],[false,true,256]]){
  const samples=Array.from({length:n},(_,i)=>{
    const count=[35,36,53,40][i%4]
    const zones=Array.from({length:count},(_,j)=>(j+7)%count)
    const sparse=i%19===0
    return {seed:7546+i,enabled:i===0||i%11!==0,preload,mixFirst:mixFirst!==(i%2===1),count,
      zones:i%7?zones:zones.slice(0,10),banned:i%9===1?count-1:i%10,hack:i%3===0?1:0,where:1+i%(count-1),
      enemy:sparse?{skill:72,wp:0,hp:3,mhp:841,sp:0,msp:550}:enemy,
      item:{itm0:'Tester',itmk0:'HH',itme0:[0,1,7,500,7100][i%5],itms0:[7,'1','∞',0,'0',3][i%6],itmsk0:'z',itmpara0:''}}
  })
  const cli=spawnSync(process.env.DTS_PHP??'php',['-d','short_open_tag=1','tests/reference/retro.php'],
    {encoding:'utf8',input:JSON.stringify({preload,samples}),maxBuffer:8000000})
  assert.equal(cli.status,0,cli.stderr.slice(-510))
  const reference=JSON.parse(cli.stdout)
  const c=new RuleContext({modules,strict:true,seed:1,budget:8000000,
    constants:{IN_GAME:true,CURSCRIPT:'command',GAME_ROOT:'/'}})
  const g=c.globals,f=c.f
  c.include(folder+'include/ruleset_functions.php')
  c.include(folder+'cache/mixitem_1.php')
  assert.equal(R.size(g.mixinfo),172)
  g.nosta='∞'
  f.get_mixinfo=()=>g.mixinfo
  if(preload)c.include(folder+'cache/resources_1.php')
  for(const [index,s] of samples.entries()){
    c.reseed(s.seed)
    f.is_all_random_mode=()=>s.enabled
    g.log=''
    const a=R.temp(R.from(s.item)),b=R.temp(R.from(s.item)),e=R.temp(R.from(s.enemy))
    if(s.mixFirst){f.ruleset_itemmix_hook(b);f.ruleset_itemget_hook(a)}
    else{f.ruleset_itemget_hook(a);f.ruleset_itemmix_hook(b)}
    const npc=f.ruleset_get_random_npc_location(s.count)
    const move=f.ruleset_get_random_move_destination(s.where,R.list(Array.from({length:s.count},(_,i)=>i)),R.list(s.zones),s.banned,s.hack)
    f.ruleset_randomize_npc_stats(e)
    const result={get:R.plain(a.value),mix:R.plain(b.value),npc,move,enemy:R.plain(e.value),
      itemEnabled:f.ruleset_should_randomize_item(34,20,1),npcEnabled:f.ruleset_should_randomize_npc(34),
      moveEnabled:f.ruleset_should_randomize_move(),log:g.log,next:f.mt_rand(0,999999)}
    assert.deepEqual(restore(result),reference[index],'ALL RANDOM seed '+s.seed+' preload '+preload+' first mix '+s.mixFirst)
    assert.notEqual(npc,34)
    if(move!==s.where){
      assert.notEqual(move,34)
      if(!s.hack)assert.ok(s.zones.indexOf(move)>s.banned)
    }else stays++
    for(const lang of ['en','zh-Hans','zh-Hant']){
      const text=catalog.render(g.log,lang)
      assert.doesNotMatch(text,/[⟦⟪]/u)
      if(lang==='en')assert.doesNotMatch(text,/\p{Script=Han}/u)
    }
    if(s.enabled)products.add(b.value.itm0)
    tiles.add(npc)
    calls++
  }
}
assert.ok(products.size>=130&&stays>40)
console.log({calls,products:products.size,npcLocations:tiles.size,stays})
