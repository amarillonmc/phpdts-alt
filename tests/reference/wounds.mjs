// An old combat configuration is missing the new body-part table.
// Check the exact combat result, including wear, wound counts and RNG.
import assert from 'node:assert/strict'
import {spawnSync} from 'node:child_process'
import {RuleContext} from '../../packages/engine/context.mjs'
import {modules} from '../../packages/rules/modules.mjs'
import * as R from '../../packages/engine/values.mjs'
import {Catalog} from '../../apps/server/catalog.ts'

const modes=['ACBRA_2009','ACDTS_2011','ACDTS_298SP4','ACDTS_298SP4_AR','YELLOWKNIFE','BUFFALO','LAIKAADVENT','RAIDCAGEDBIRD']
const cases=[]
for(const kind of 'NPKGCDFJB')for(const hits of [0,1,2,4,10,16])for(let profile=0;profile<6;profile++){
  const target={type:0,club:0,race:0,nick:0,clbpara:{skill:[]},name:'Birch',nm:'Birch',inf:profile===3?'hp':''}
  for(const [i,letter] of [...'bhaf'].entries()){
    const slot='ar'+letter
    const worn=profile===1||((profile===2||profile===3)&&i%2===0)||profile===4
    target[slot]=worn?'Guard':''
    target[slot+'k']=worn?'D'+letter.toUpperCase():'DN'
    target[slot+'s']=worn?120:0
    if(profile===4)target[slot+'sdmg']=130
  }
  if(profile===5)target.skill_buff_shield=1
  cases.push([71279+cases.length*101,{type:0,wep_kind:kind,inf_times:hits,final_damage:220},target])
}
const php=spawnSync(process.env.DTS_PHP??'php',['-d','short_open_tag=1','tests/reference/wounds.php'],{
  encoding:'utf8',input:JSON.stringify({modes,cases}),maxBuffer:4000000
})
if(php.status!==0)throw php.error??Error(php.stderr.slice(0,480)+' '+php.stdout.slice(0,240))
const base=JSON.parse(php.stdout),catalog=new Catalog('.')
let count=0,silent=0,wounds=0
for(const [i,mode] of modes.entries()){
  const c=new RuleContext({modules,strict:true,seed:1,budget:8000000,
    constants:{IN_GAME:true,GAME_ROOT:'/',CURSCRIPT:'game'},
    globals:{log:'',now:1000,gamecfg:1,ending_routes_v2:1,club_skills:1,nosta:'∞'},
    overrides:{diceroll:n=>c.random(0,n),get_clbpara:x=>x}})
  for(const name of ['revattr','severe_status'])c.include('include/game/'+name+'.func.php',c.globals,true)
  const root='gamedata/'+(mode==='BUFFALO'?'':'ruleset/'+mode+'/')+'cache/'
  for(const name of ['combatcfg','resources'])c.run(root+name+'_1.php')
  assert.equal(base[mode].mapped,i>=4)
  assert.equal(!!c.globals.infatt_rev,i>=4)
  // Notices are confined to missing tables, their empty lookup and the
  // resulting empty injury description in the four original PHP modes.
  const warnings=Object.keys(base[mode].warnings)
  if(i>=4)assert.deepEqual(warnings,[])
  else for(const key of warnings)assert.match(key,/^revattr\.func\.php:(?:1523|1528|1529|2752|2583)$/)
  assert.equal(base[mode].cases.length,cases.length)
  for(const [n,[seed,pa,pd]] of cases.entries()){
    const a=R.temp(R.from(pa)),b=R.temp(R.from(pd))
    if(n%2)b.value.nm='⟦v00003⟧'
    c.globals.log=''
    c.reseed(seed)
    c.f['revattr\\get_hurt_prepare_events'](a,b,1)
    c.f['revattr\\get_hurt_events'](a,b,1)
    const p=b.value
    const output=[p.inf,p.arbs,p.arhs,p.aras,p.arfs,R.keys(p.inf_hurt),R.vals(p.armor_hurt),c.random()]
    assert.deepEqual(output,base[mode].cases[n],mode+' '+n)
    for(const language of ['zh-Hans','zh-Hant','en']){
      const text=catalog.render(c.globals.log,language)
      assert.doesNotMatch(text,/⟦|⟪|⟬|的了！|undefined/)
      if(language==='en')assert.doesNotMatch(text,/\p{Script=Han}/u)
    }
    if(i<4&&pa.inf_times>0&&!pd.skill_buff_shield){
      assert.equal(c.globals.log,'')
      silent++
    }
    if(p.inf!==pd.inf){assert.ok(c.globals.log);wounds++}
    count++
  }
}
assert.ok(silent>0&&wounds>0)
console.log({count,silent,wounds})
