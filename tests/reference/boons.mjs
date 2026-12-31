// Feed the same action transitions to the original post-action handler
// and to the game modules. Keep all data fields, including unchanged ones.
import assert from 'node:assert/strict'
import {spawnSync} from 'node:child_process'
import {resolve} from 'node:path'
import {Catalog} from '../../apps/server/catalog.ts'
import {RuleContext} from '../../packages/engine/context.mjs'
import * as R from '../../packages/engine/values.mjs'
import {modules} from '../../packages/rules/modules.mjs'

const catalog=new Catalog('.'),news=[]
const c=new RuleContext({modules,strict:true,seed:185,budget:9000000,
  constants:{GAME_ROOT:'/',IN_GAME:true,CURSCRIPT:'command'},overrides:{addnews:(...args)=>news.push(args)}})
c.run('gamedata/ruleset/LAIKAADVENT/include/ruleset.func.php')
const f=c.f,g=c.globals,pool=g.laika_mode_config.blessing.pool
g.nosta='∞'
g.now=1770000019
g.plsinfo=R.from({2:'Campus'})
g.hplsinfo=R.from({1:{2:'Roof'}})
const pairs=R.keys(pool).flatMap(id=>R.vals(pool[id].allowed_debuffs).map(debuff_id=>({id,debuff_id,name:pool[id].name})))
const actions=[['revcombat','K'],['combat','P'],['corpse','money'],['rest','recover'],['command','rest1'],
  ['command','song'],['command','itm0','i00580','Y'],['command','itm2','i00677','Y'],
  ['command','itm2','i00581','Y'],['command','itm2','i01930','HS'],['command','itm2','i01930','HB'],
  ['command','itm2','i01054','VG'],['command','itm6','i00580','Y'],['itemmain','itemget'],['command','search']]
const item=k=>'⟦'+k+'⟧'
const common={name:'Morgan',pls:2,hp:245,mhp:400,sp:171,msp:320,ss:254,mss:263,money:43,exp:87,
  att:111,def:124,wep:item('i00588'),wepe:22,weps:'11',arb:'Coat',arbe:137,arbs:64,arh:item('i01101'),arhe:17,arhs:3,
  ara:'Cuffs',arae:30,aras:0,arf:'Shoes',arfe:125,arfs:'∞',art:'Watch',arts:'1',
  wp:11,wk:22,wg:33,wc:44,wd:55,wf:66,inf:'bhfa',itm1:item('i01152'),itmk1:'EE',itms1:'3',
  itm3:'Radio',itmk3:'ER',itms3:1,itm4:'Radio',itmk4:'ER',itms4:'8',itm5:'Other',itmk5:'Y',itms5:'7'}
const stats={checks:0,broadcasts:0,broken:0,repairs:0,extraSP:0,tools:0,refills:0}
const english=new Set()
function render(value,lang='zh-Hans'){
  if(!value||typeof value!=='object')return typeof value==='string'?catalog.render(value,lang):value
  if(Array.isArray(value))return value.map(v=>render(v,lang))
  return Object.fromEntries(Object.entries(value).map(([k,v])=>[k,render(v,lang)]))
}
const flat=s=>s.replace(/<[^<>]+>/g,'').replace(/\s+/gu,'')
for(let profile=0;profile<6;profile++){
  const input=[]
  for(const pair of pairs)for(const [mode,command,name,kind] of actions){
    const data={...common,pgroup:profile%2,clbpara:{laika:{blessing:{...pair,remaining:profile===4?0:1},
      _break_peace_pact:profile===2,_initiated_attack:profile===1}}}
    if(name){
      const slot=command[3]
      data['itm'+slot]=item(name)
      data['itmk'+slot]=kind
      data['itms'+slot]='1'
    }
    const change={hp:[292,399,246,13,310,0][profile],sp:command==='song'?[132,110,170,174,0,90][profile]:[238,211,319,87,171,103][profile],
      exp:[91,119,87,89,87,87][profile],ss:profile%2?277:250,mss:profile%2?264:263,
      money:profile===3?28:44+profile,att:114,def:128,wepe:35,arbe:133,arhe:17,arae:31,arfe:145,
      wp:20,wk:5,wg:37,wc:44,wd:56,wf:68,weps:'9',arb:'Changed',arbs:42,arhs:'1',aras:15,arfs:'42',art:'',arts:0,
      itms1:'2',itms3:'0',itms4:'5',itms5:'4'}
    input.push([mode,command,data,change])
  }
  const proc=spawnSync(process.env.DTS_PHP??'php',['-d','short_open_tag=1',resolve('tests/reference/boons.php')],
    {cwd:'.work/base',input:input.map(entry=>JSON.stringify(render(entry))).join('\n')+'\n',encoding:'utf8',maxBuffer:10_000_000})
  if(proc.error)throw proc.error
  assert.equal(proc.status,0,proc.stderr.slice(-380))
  assert.equal(proc.stderr,'')
  const oracle=proc.stdout.trim().split('\n').map(line=>JSON.parse(line))
  assert.equal(oracle.length,input.length)
  for(const [i,[mode,command,source,after]] of input.entries()){
    g.mode=mode
    g.log=''
    news.length=0
    const pre=f.laika_capture_pre_action_snapshot(R.from(source),command)
    const actor=R.temp(R.from({...source,...after}))
    f.laika_apply_post_action_blessing_effects(actor,pre)
    const expected=oracle[i],words=expected.pop()
    const result=actor.value
    const key=[mode,command,source.clbpara.laika.blessing.id,source.clbpara.laika.blessing.debuff_id,profile].join(' ')
    const got=render([R.plain(pre),R.plain(result),news])
    try{
      assert.deepEqual(got,expected)
      assert.equal(flat(catalog.render(g.log,'zh-Hans')),flat(words))
    }catch(error){console.error(key);throw error}
    stats.checks++
    stats.broadcasts+=news.length
    if(!result.clbpara.laika.blessing)stats.broken++
    if(result.weps===11)stats.repairs++
    if(result.sp>after.sp)stats.extraSP++
    if(result.wepe>after.wepe)stats.tools++
    if(result.hp>after.hp)stats.refills++
    const line=catalog.render(g.log,'en')
    if(!english.has(line)){
      assert.doesNotMatch(line,/[\p{Script=Han}⟪⟦]/u)
      assert.doesNotMatch(catalog.render(g.log,'zh-Hant'),/[⟪⟦]/u)
      if(process.env.DTS_EVENT_LINES&&line)console.log(line.replace(/<[^<>]+>/g,''))
      english.add(line)
    }
  }
}
// An ordinary user label must never confer the properties of a tool.
for(const label of ['磨刀石','钉子','針線包','Whetstone','Nail','Sewing Kit']){
  const data={...common,itm1:label,itmk1:'Y',clbpara:{laika:{blessing:{id:'nebula_plenty',remaining:1}}}}
  const pre=f.laika_capture_pre_action_snapshot(R.from(data),'itm1')
  const changed=R.temp(R.from({...data,wepe:30}))
  f.laika_apply_post_action_blessing_effects(changed,pre)
  assert.equal(changed.value.wepe,30)
}
assert.equal(stats.checks,4230)
for(const [name,value] of Object.entries(stats))assert.ok(value>0,name)
console.log({...stats,labels:6,logForms:english.size})
