// OMICRON can pick the placeholders for an unarmed, unarmored target.
// Snapshot both combatants before and after the original return step.
import assert from 'node:assert/strict'
import {spawnSync} from 'node:child_process'
import * as R from '../../packages/engine/values.mjs'
import {Catalog} from '../../apps/server/catalog.ts'
import {impactContext} from './impact-context.mjs'
import {inventory,contents,token} from '../integration/solo.mjs'
const catalog=new Catalog('.'),c=impactContext()
const local=x=>JSON.parse(catalog.render(JSON.stringify(x),'zh-Hans'))
const base={type:0,club:0,race:0,nick:0,lvl:6,horizon:0,rp:0,inf:'',state:0,action:'',bid:0,tactic:0,
 hp:400,mhp:500,sp:199,msp:470,def:90,att:80,wf:650,wepk:'WK',wep_kind:'K',wepe:70,weps:41,
 wepsk:'p',weppara:'',wep:token('i00588'),art:'',artk:'',ex_keys:[],rage:90,pass:'',
 wp:180,wk:301,wg:251,wd:300,wc:50,wb:25,clbpara:{skill:[]}}
const boss={...base,pid:78,type:41,name:token('n00091'),nm:token('n00091'),clbpara:{skill:['npc_dimension_theft']}}
const common={...base,pid:15,name:'Arden',nm:'Arden',arb:token('i01727'),arbk:'DB',arbe:70,arbs:11,arbsk:'',arbpara:''}
const bare={wep:token('i00428'),wepk:'WN',wepe:0,weps:'∞',wepsk:''}
const cloth={arb:token('i02635'),arbk:'DN',arbe:0,arbs:'∞'}
const rows=[]
for(let n=0;n<2048;n++){
  const flags=n%64
  const p={...common,...flags&1?bare:{},...flags&2?cloth:{},
    race:flags&4?2:0,weppara:flags&8?'{"quest":true}':'',
    ...inventory({
      4:[token('i00405'),'QK',40,'1',''],
      5:[token('i01930'),'HS',33,'2','',flags&16?'{"quest":1}':''],
      ...flags&32?{6:[token('i00947'),'HH',65,'2','','{"serial":124}']}:{}
    })}
  rows.push(['vault',n*181+314,boss,p,0,1+Math.floor(n/64)%5])
}
const php=spawnSync(process.env.DTS_PHP??'php',['-d','short_open_tag=1','tests/reference/impact.php'],{
  encoding:'utf8',input:rows.map(r=>JSON.stringify(local(r))).join('\n')+'\n',maxBuffer:24_000_000,
  env:{...process.env,DTS_IMPACT_WARNINGS:'1'}})
if(php.error)throw php.error
assert.equal(php.status,0,php.stderr.slice(-506)+' '+php.stdout.slice(-194))
assert.deepEqual(Object.keys(JSON.parse(php.stderr)),[])
const answers=php.stdout.trim().split('\n').map(s=>JSON.parse(s))
assert.equal(answers.length,rows.length)
const report={cases:0,protected:0,projected:0,invalid:0,invalidCases:0}
for(const [i,[,seed,thief,target,,count]] of rows.entries()){
  c.reseed(seed)
  c.globals.log=''
  const a=R.temp(R.from(thief)),b=R.temp(R.from(target))
  for(let turn=0;turn<count;turn++)c.f.erc_steal(a,b)
  const combat=local([R.plain(a.value),R.plain(b.value)])
  const [original,dead,owner,next,log]=answers[i]
  assert.deepEqual(combat,original,'attack '+i)
  const taken=original[0].clbpara.dimension_store||[]
  report.projected+=taken.length
  assert.ok(taken.length<=3)
  assert.equal(combat[1].itmk4,'QK')
  if(target.weppara){
    assert.equal(combat[1].wep,local(target.wep))
    report.protected++
  }
  if(target.race===2)assert.equal(combat[1].arb,local(target.arb))
  const invalid=contents(owner).slice(1).filter(([,kind])=>kind==='WN'||kind==='DN')
  report.invalid+=invalid.length
  if(invalid.length)report.invalidCases++
  c.f.erc_return_stolen(a,b)
  assert.deepEqual(local(R.plain(a.value)),dead,'cleared boss '+i)
  const restored=local(R.plain(b.value))
  if(invalid.length){
    // Slots 1..3 started empty. Only restore real objects, in the same
    // transfer order, preserving all six values and every other slot.
    const expected=original[1]
    let slot=0
    for(const {item} of taken)if(!['WN','DN'].includes(item.itmk)){
      slot++
      for(const field of ['itm','itmk','itme','itms','itmsk','itmpara'])expected[field+slot]=item[field]
    }
    assert.deepEqual(restored,expected,'clean return '+i)
  }else assert.deepEqual(restored,owner,'returned '+i)
  assert.equal(c.f.rand(0,999999),next)
  const tidy=x=>x.replace(/<[^<>]+>|\s+/g,'')
  assert.equal(tidy(catalog.render(c.globals.log,'zh-Hans')),tidy(log))
  for(const lang of ['en','zh-Hant'])assert.doesNotMatch(catalog.render(c.globals.log,lang),/[⟬⟦⟪]/u)
  report.cases++
}
console.log(report)
assert.deepEqual(report,{cases:2048,protected:1024,projected:3768,invalid:1389,invalidCases:965})

// A copied player talent picks only loot that could also be taken by
// hand. Run it with both placeholder kinds, a quest key and one real prize.
let fired=0,missed=0
for(let n=0;n<640;n++){
  c.reseed(6391+n)
  c.globals.log=''
  const p={...common,...inventory(),clbpara:{skill:['npc_dimension_theft']}}
  const q={...common,...bare,...cloth,pid:8,type:1,hp:0,...inventory({
    1:[token('i00405'),'QK',40,'1',''],
    ...n%2?{2:[token('i00947'),'HH',65,'2','','{"serial":124}']}:{}
  })}
  const a=R.temp(R.from(p)),b=R.temp(R.from(q))
  c.f.erc_final_death(a,b)
  assert.equal(b.value.wepk,'WN')
  assert.equal(b.value.arbk,'DN')
  assert.equal(b.value.itmk1,'QK')
  if(a.value.sp<p.sp&&n%2){
    assert.equal(a.value.itm1,token('i00947'))
    assert.equal(b.value.itm2,'')
    fired++
  }else{
    assert.equal(a.value.itm1,'')
    missed++
  }
}
assert.ok(fired&&missed)
console.log({fired,missed})
