// Compare the executable BUFFALO definitions, not dormant numeric examples
// in the configuration, with the localized JS implementation.
import assert from 'node:assert/strict'
import {spawnSync} from 'node:child_process'
import {mkdirSync,writeFileSync} from 'node:fs'
import {RuleContext} from '../../packages/engine/context.mjs'
import {modules} from '../../packages/rules/modules.mjs'
import * as R from '../../packages/engine/values.mjs'
import {originals,item} from '../../tools/port/object-data.mjs'
import {Catalog} from '../../apps/server/catalog.ts'
const c=new RuleContext({modules,strict:true,seed:42,budget:9000000,
  constants:{IN_GAME:true,GAME_ROOT:'/',CURSCRIPT:'game'},globals:{gamecfg:1,gamevars:R.record(),log:''},
  overrides:{ending_routes_enabled:()=>true}})
for(const name of ['include/global.func','include/game/elementmix.func','gamedata/cache/resources_1',
    'gamedata/cache/combatcfg_1','gamedata/cache/elementmix_1'])c.run(name+'.php')
const f=c.f,config=c.globals
const catalog=new Catalog('.')
const restore=s=>s.replace(/⟦([a-z]\d{5})⟧/g,(_,k)=>originals[k])
const all=Object.entries(originals).filter(([id])=>id[0]==='i')
const seeds=[0,1,7,10,37,42,3433,65535,4294967294,2048]
const kinds=R.keys(config.iteminfo)
const special=['','d','iw','e','f','up','k','H','K','x','v','^','dDfG','q','z','V','J']
const items=all.map(([id,text],i)=>[i+1,restore(item(text)),kinds[i%kinds.length],i%224,i%5?2+(i*3%51):'∞',special[i%special.length]])
const levels=[1,2,3,7,9,13,16,24,29,30,31,32,33,40,49,60,101,255,300,500]
const combos=R.vals(config.dommix_list).map(v=>R.vals(v.stuff))
const types=[]
for(const combo of combos)for(const tags of [combo,[...combo].reverse(),[...combo,combo[0]]])
  for(const luck of [-2,1,2,3,4])types.push([types.length+13,tags,luck])
const kindsToTest=[...new Set(['WP','WK','WC','WG','WD','WF','DB','DH','DA','DF','HB','HS','HH','M','A','V','X',
  ...R.vals(config.dommix_list).map(v=>v.result)])]
const names=[]
for(const kind of kindsToTest)for(let t=0;t<42;t++)names.push([t+1,kind,t*34,[-2,1,2,3,4][t%5]])
const mix=[]
for(const kind of kindsToTest)for(let t=0;t<23;t++){
  const n=1+t%6
  const ids=Array.from({length:n},(_,k)=>(t+k)%6)
  const nums=ids.map((_,k)=>t===0?1:t%5===1?10:1+(t+5)*(23+k*11))
  const main=nums.flatMap((v,i)=>v===Math.max(...nums)?[i]:[])
  mix.push([mix.length+27,levels[t%levels.length],ids,nums,main,[5,65,99,100][t%4],
    [1,19,20,21,50,79,80,81,99][t%9],kind,[-2,1,2,3,4][t%5]])
}
const cases={seeds,items,levels,types,mix,names}
const opts=process.env.DTS_PHP??'php'
const result=spawnSync(opts,['-d','short_open_tag=1','-d','opcache.enable_cli=1','tests/reference/elements.php'],{
  encoding:'utf8',input:JSON.stringify(cases),maxBuffer:24*1024*1024,timeout:240000,windowsHide:true})
if(result.status!==0||result.stderr)throw Error('PHP reference failed '+(result.stderr||result.stdout||result.error).toString().slice(0,830))
const reference=JSON.parse(result.stdout)
const totals={},mismatches={},examples={}
const normalized=value=>JSON.stringify(value,(_,v)=>typeof v==='number'?Math.round(v*1e8)/1e8:v)
const test=(key,i,actual,params)=>{
  const before=reference[key][i]
  totals[key]=(totals[key]??0)+1
  if(normalized(before)!==normalized(actual)){
    mismatches[key]=(mismatches[key]??0)+1
    const list=examples[key]??=[]
    if(list.length<12)list.push({params,before,actual})
  }
}
const player=lvl=>R.temp(R.from({lvl,clbpara:{elements:{tags:[],info:[]}}}))
const next=()=>f.mt_rand(1,1000000)
for(const [i,seed] of seeds.entries()){
  c.reseed(seed)
  config.gamevars=R.record()
  const a=f.esp_spawn_rand_emixfixres(),b=f.esp_spawn_rand_emixsubres()
  test('draws',i,[R.plain(a),R.plain(b),next()],seed)
}
for(const [i,q] of items.entries()){
  const [seed,,itmk,itme,itms,itmsk]=q
  c.reseed(seed)
  const itm=item(all[i][1])
  const p=player(15),gear=R.from({itm,itmk,itme,itms,itmsk})
  const blocked=f.split_to_elements_filter(gear)
  const raw=f.esplit_get_values_by_iarr(R.list([gear]),R.record(),p)
  const gain=JSON.parse(restore(JSON.stringify(R.plain(raw))))
  test('split',i,[blocked,gain,R.plain(p.value.clbpara.elements.info),next()],q)
}
for(const [i,lvl] of levels.entries())test('caps',i,f.emix_calc_maxenum(player(lvl)),lvl)
for(const [i,q] of types.entries()){
  const [seed,tags,luck]=q
  c.reseed(seed)
  test('types',i,[f.emix_spawn_itmk(R.from(tags),luck),next()],q)
}
for(const [i,q] of mix.entries()){
  const [seed,level,ids,nums,main,limit,ratio,kind,luck]=q
  const p=player(level),list=R.temp(R.from(ids)),cost=R.temp(R.from(nums)),key=R.from(main)
  const total=R.temp(nums.reduce((s,n)=>s+n,0))
  c.reseed(seed)
  const dom=f.emix_get_domtags(list.value,cost.value,key,p)
  const parts=f.emix_spawn_itmes(list,cost,key,limit,ratio,total,kind,p,luck)
  const tags=f.emix_get_subtags(list.value,cost.value,parts?parts[0]:0,kind,p,luck)
  const attr=f.emix_spawn_itmsk(tags,kind,p,luck)
  test('mix',i,[R.plain(dom),R.plain(parts),R.plain(cost.value),total.value,R.plain(tags),R.vals(attr),
    R.plain(p.value.clbpara.elements),next()],q)
}
for(const [i,q] of names.entries()){
  const [seed,kind,effect,luck]=q
  c.reseed(seed)
  const name=f.emix_spawn_itmname(R.from([0,1,2,3,4,5]),R.from([20,25,11,14,30,7]),R.from([1,4]),kind,effect,50,'',player(25),luck)
  const output=['zh-Hans','zh-Hant','en'].map(lang=>catalog.render(name,lang))
  assert.ok(output.every(t=>t&&!/[⟪⟫⟦⟧]/.test(t))&&!/\p{Script=Han}/u.test(output[2]),JSON.stringify([q,...output]))
  test('names',i,[restore(name),next()],q)
}
mkdirSync('.work/report',{recursive:true})
const report={totals,mismatches,examples,warnings:reference.warnings}
writeFileSync('.work/report/element-diff.json',JSON.stringify(report,null,2))
console.log({totals,mismatches,referenceNotices:Object.keys(reference.warnings).length})
assert.deepEqual(mismatches,{},'See .work/report/element-diff.json')
