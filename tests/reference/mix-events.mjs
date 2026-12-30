import assert from 'node:assert/strict'
import {spawnSync} from 'node:child_process'
import {readFileSync} from 'node:fs'
import {RuleContext} from '../../packages/engine/context.mjs'
import {Catalog} from '../../apps/server/catalog.ts'
import {modules} from '../../packages/rules/modules.mjs'
import * as R from '../../packages/engine/values.mjs'
const catalog=new Catalog('.')
const names=JSON.parse(readFileSync('resources/names/zh-Hans/items.json','utf8'))
const zh=raw=>raw.replace(/⟦(i\d+)⟧/g,(_,id)=>names[id])
const items=JSON.parse(readFileSync('resources/rules/BUFFALO/game/itemmix.func.json','utf8')).slip_list
const slots=Object.fromEntries(Array.from({length:6},(_,i)=>Object.entries(
  {itm:'Already carried '+i,itmk:'WK',itme:41+i,itms:20,itmsk:'9',itmpara:'slot'+i}
).map(([field,v])=>[field+(i+1),v])).flat())
const rows=[]
const add=(seed,id,extra={})=>rows.push({seed,player:{...slots,club:0,wd:2,art:'',itm0:'⟦'+id+'⟧',
  itmk0:'WK',itms0:12,itme0:30,itmsk0:'',...extra}})
for(let i=0;i<256;i++)add(i,'i01484')
for(let mask=0;mask<16;mask++){
  const clbpara=Object.fromEntries(['iAmHandsome','iAmGreat','iAmRich','iAmStrong'].map((k,n)=>[k,(mask>>n)&1]))
  add(mask,'i02927',{clbpara})
}
add(0,'i00402')
add(0,'i00402',{art:'⟦i00402⟧'})
add(0,'i01711')
add(0,Object.keys(names).find(k=>names[k]==='「X」印·魅魔的心核匣'))
for(const club of [0,5,7,12])for(const itmk0 of ['WD','WDG','WK','EE','ER','HB','HS']){
  for(const itms0 of [1,11,'∞']){
    if(itms0==='∞'&&club===5&&itmk0.startsWith('WD'))continue
    add(42,'i00600',{club,itmk0,itms0})
  }
}
const ref=spawnSync(process.env.DTS_PHP??'php',['-d','short_open_tag=1','tests/reference/mix-events.php'],
  {encoding:'utf8',input:zh(JSON.stringify(rows)),maxBuffer:8000000})
if(ref.status!==0||ref.error)throw ref.error??Error(ref.stderr.slice(0,600)+' '+ref.stdout.slice(0,250))
const {report,warnings}=JSON.parse(ref.stdout)
const draws=new Set()
let saves=0
const c=new RuleContext({modules,strict:true,seed:42,budget:2000000,
  constants:{IN_GAME:true,GAME_ROOT:'/',CURSCRIPT:'game'},
  globals:{nosta:'∞'},overrides:{save_gameinfo(){saves++}}})
c.include('include/game/itemmix.func.php',c.globals,true)
const g=c.globals
for(const [i,{seed,player}] of rows.entries()){
  c.f.mt_srand(seed)
  saves=0
  g.log=''
  g.gamevars=R.record()
  g.pdata=R.from(player)
  c.f.itemmix_events(R.slot(g,'pdata'))
  const draw=g.gamevars.random_mixlist?.royal_rose?.stuff[2]??''
  if(draw){
    assert.ok(items.includes(draw))
    draws.add(draw)
    c.f.itemmix_events(R.slot(g,'pdata'))
    assert.equal(g.gamevars.random_mixlist.royal_rose.stuff[2],draw)
  }
  const actual={player:JSON.parse(zh(JSON.stringify(R.plain(g.pdata,true)))),saves,draw:zh(draw),
    log:catalog.render(g.log,'zh-Hans'),next:c.f.mt_rand(0,999999)}
  // Source checkouts can use CRLF. Normalize line breaks only in HTML.
  report[i].log=report[i].log.replaceAll('\r\n','\n')
  assert.deepEqual(actual,report[i],'Seed '+seed+' item '+player.itm0)
  for(const lang of ['en','zh-Hans','zh-Hant']){
    const result=catalog.render(g.log,lang)
    assert.doesNotMatch(result,/[⟪⟫⟦⟧⟬⟭]/u)
    if(lang==='en')assert.doesNotMatch(result,/\p{Script=Han}/u)
    if(draw){
      const label=catalog.render(draw,lang)
      assert.ok(!result.includes(label))
      const [mask]=result.match(/‘[^’]+’/u)??[]
      assert.ok(mask)
      assert.equal(Array.from(mask).length-2,Array.from(label).length)
      if(lang!=='en')assert.equal(mask.slice(1,-1),label.replace(/[^红紅]/gu,'＊'))
      else assert.equal(mask.replace(/[‘’＊ ]/gu,''),label.match(/\p{L}/u)[0])
    }
  }
}
console.log({examples:rows.length,roseSeeds:256,slots:items.length,materials:draws.size,warnings})
assert.equal(items.length,15)
assert.equal(draws.size,14)
assert.deepEqual(draws,new Set(items))
assert.deepEqual(Object.keys(warnings),[])
