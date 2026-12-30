// Compare every prize row and then exercise both sides of each draw boundary
// using the same die roll and the same subsequent MT19937 stream.
import assert from 'node:assert/strict'
import {spawnSync} from 'node:child_process'
import {isDeepStrictEqual} from 'node:util'
import {resolve} from 'node:path'
import fs from 'node:fs'
import {RuleContext} from '../../packages/engine/context.mjs'
import {Resources} from '../../packages/engine/resources.mjs'
import {defaults} from '../../packages/engine/library.mjs'
import {modules} from '../../packages/rules/modules.mjs'
import * as R from '../../packages/engine/values.mjs'
import {originals,item} from '../../tools/port/object-data.mjs'
const read=file=>fs.readFileSync(file,'utf8')
const csv=JSON.parse(read('resources/index.json'))
const lib=defaults(),tables={},expected={},cases=[]
const restore=s=>s.replace(/⟦(i\d{5})⟧/g,(_,key)=>{assert.ok(originals[key]);return originals[key]})
const neutral=x=>JSON.parse(restore(JSON.stringify(R.plain(x))))
const byMode=new Map()
for(const {id,keys} of JSON.parse(read('resources/rules.json'))){
  const [mode,pool]=id.split('/')
  if(!/^random\w+_\d+$/.test(pool))continue
  const prefix=mode==='BUFFALO'?'gamedata/cache/':'gamedata/ruleset/'+mode+'/cache/'
  const file=prefix+pool+'.php'
  tables[file]=keys
  expected[file]=Object.fromEntries(keys.map(k=>[k,neutral(lib.table(id,k))]))
  byMode.set(mode,prefix)
}
for(const [mode,dir] of byMode){
  const draw=(kind,dice,nick=0,opened=false,learned=true)=>{
    const seed=cases.length*97561+17
    const code=kind==='🎆B'?'i00322':kind==='🎆C'?'i02120':kind==='ps'?'i00005':
      kind==='p0KEY'?'i02178':kind==='p'?'i02018':'i02740'
    const data={name:'Gift',type:0,gamecfg:1,nick,money:777,now:1000,itm1:originals[code],
      itmk1:kind,itme1:1,itms1:cases.length%3===0?1:cases.length%3===1?2:'∞',itmsk1:'',
      itm0:'',itmk0:'',itme0:0,itms0:0,itmsk0:'',
      clbpara:{skill:learned?['tl_reward_'+nick]:[],fireseedAshUsage:0,
        achvars:{gacha_sr:0,gacha_ssr:0},opened_pack:opened?originals.i02740:''}}
    cases.push([dir,dice,seed,data])
  }
  for(const [suffix,table] of [['P','WP'],['KEY','KEY'],['K','WK'],['G','WG'],['C','WC'],
    ['D','WD'],['F','WF'],['O1','O1'],['00','00'],['AV','O1'],['?','O1']]){
    if(!tables[dir+'random'+table+'_1.php'])continue
    for(const n of [1,550,551,888,889,995,996,1000])draw('p0'+suffix,n,94)
    draw('p0'+suffix,900,94,true)
    draw('p0'+suffix,55,93)
    draw('p0'+suffix,551,93)
    draw('p0'+suffix,55,94,false,false)
  }
  for(const n of [1,75,76,95,96,97,98,99,100])draw('ps',n)
  for(const n of [1,420,421,740,741,927,928,998,999,1000])draw('🎆B',n)
  for(const n of [1,660,661,996,997,1000])draw('🎆C',n)
  draw('p',1)
}
const scratch=fs.mkdtempSync(resolve('.work/gifts-'))
let oracle
try{
  fs.mkdirSync(scratch+'/include/game',{recursive:true})
  fs.copyFileSync('.work/base/include/game/title_rewards.func.php',scratch+'/include/game/title_rewards.func.php')
  fs.writeFileSync(scratch+'/include/game/itemmain.func.php','')
  const php=spawnSync(process.env.DTS_PHP??'php',['-d','short_open_tag=1',resolve('tests/reference/gifts.php')],{
    cwd:scratch,encoding:'utf8',input:JSON.stringify({cases,tables}),windowsHide:true,timeout:160000,maxBuffer:16000000})
  if(php.status!==0||php.stderr)throw Error('PHP failed '+(php.stderr||php.stdout||php.error).toString().slice(0,600))
  oracle=JSON.parse(php.stdout)
}finally{
  fs.rmSync(scratch,{recursive:true,force:true})
}
assert.deepEqual(Object.keys(oracle.tables),Object.keys(tables))
for(const [file,groups] of Object.entries(expected))assert.deepEqual(oracle.tables[file],groups,file)
const errs=[],resources=new Resources({modules}),refs=new Map()
for(const [num,[dir,ticket,seed,base]] of cases.entries()){
  let claims=0,discard=0,shop=0
  const news=[],rolls=[]
  const config=name=>dir+name+'_1.php'
  const openfile=file=>{
    if(!refs.has(file))refs.set(file,R.list(read('resources/'+csv[file].file).split(/\r?\n/).filter(Boolean)))
    return R.copy(refs.get(file))
  }
  const c=new RuleContext({resources,strict:true,seed,constants:{IN_GAME:true,GAME_ROOT:'/'},
    globals:{log:'',now:1000,gamecfg:1,nosta:'∞',tablepre:'bra_',db:{query(s){
      assert.ok(s.startsWith('INSERT INTO bra_shopitem'));shop++
    }},current_ruleset_config:R.from({title_system:2})},
    overrides:{config,openfile,diceroll:max=>{rolls.push(max);return ticket},
      itemget:()=>{claims++},destory_single_item:()=>{discard++},
      addnews:(at,type,user,from,to)=>{news.push([type,from,to])}}})
  c.loaded.add('include/game/itemmain.func.php')
  c.run('include/game/item.giftbox.php')
  c.run('include/game/item.other.php')
  const p=R.temp(R.from({...base,itm1:item(base.itm1),
    clbpara:{...base.clbpara,opened_pack:item(base.clbpara.opened_pack)}}))
  const method=base.itmk1.startsWith('🎆')?'item_fireworks':'item_giftbox'
  c.f[method](1,p)
  const fields=['itm0','itmk0','itme0','itms0','itmsk0','itms1','clbpara','money'].map(k=>p.value[k])
  const actual=neutral([fields,rolls,claims,discard,news,shop,c.f.mt_rand()])
  const original=oracle.draws[num]
  if(!isDeepStrictEqual(actual,original))errs.push({num,kind:base.itmk1,ticket,original,actual})
}
fs.mkdirSync('.work/report',{recursive:true})
fs.writeFileSync('.work/report/gift-diff.json',JSON.stringify({warnings:oracle.warnings,errs},null,2))
const rows=Object.values(expected).flatMap(table=>Object.values(table))
console.log({modes:byMode.size,pools:Object.keys(expected).length,tiers:rows.length,slots:rows.flat().length,
  draws:cases.length,refunds:oracle.draws.filter(row=>row[0][7]>777).length,
  returns:oracle.draws.filter(row=>row[5]>0).length,mismatches:errs.length})
assert.equal(errs.length,0,JSON.stringify(errs.slice(0,1)))
