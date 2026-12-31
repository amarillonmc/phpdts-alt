// Apply every legal blessing and cost on both sides. The live room
// also calls the movement, discovery and end-of-battle hooks, in order.
import {spawnSync} from 'node:child_process'
import assert from 'node:assert/strict'
import path from 'node:path'
import {Catalog} from '../../apps/server/catalog.ts'
import {RuleContext} from '../../packages/engine/context.mjs'
import * as R from '../../packages/engine/values.mjs'
import {modules} from '../../packages/rules/modules.mjs'

const c=new RuleContext({modules,strict:true,seed:1,budget:16000000,
  constants:{GAME_ROOT:'/',IN_GAME:true,CURSCRIPT:'command'}})
c.run('gamedata/ruleset/LAIKAADVENT/include/ruleset.func.php')
const f=c.f,g=c.globals
g.nosta='∞'
const cfg=g.laika_mode_config.blessing
const pairs=R.keys(cfg.pool).flatMap(id=>R.vals(cfg.pool[id].allowed_debuffs).map(cost=>[id,cost]))
assert.equal(pairs.length,47)
const catalog=new Catalog('.')
const keys=['hp','sp','money','wepe','arbe','weps','rp','wp','wk','wg','wc','wd','wf']
const view=p=>[...keys.map(k=>p[k]),p.clbpara.laika._break_peace_pact??null]
const pick=(i,a)=>a[i%a.length]
function who([id,debuff_id],n,test){
  const mhp=pick(n,[400,1101,1101,788,788,12001,1,39,89,400])
  return {type:test===4&&n%4===0?7:0,name:'Actor',mhp,hp:pick(n,[mhp,1,2,mhp,0,234,1,36,77,mhp]),sp:pick(n,[0,1,24,25,26,310,399]),
    msp:400,rp:4,lvl:n%57+1,money:125,wepe:n%4===1?0:250,arbe:n%4===3?0:120,
    wep:n%5?'Staff':'',arb:n%7?'Vest':'',weps:pick(n,[15,2,'∞',1,21,0,'30']),
    wepk:pick(n,['WN','WP','WK','WG','WJ','WC','WB','WD','WF','W','WZ']),
    wp:22,wk:39,wg:17,wc:n%1100,wd:63,wf:32,
    clbpara:{laika:{_initiated_attack:n%2,next_blessing:23,_pre_action:{sp:307},
      blessing:{id,debuff_id,remaining:test===4&&n%3===0?0:1,unactivated_cog_bonus:n%3===0,
        legacy_changes:{att:pick(n,[-117,0,30,7]),def:pick(n,[4,0,-37,-180])}}}}}
}
const summary={pairs:pairs.length,checks:0,first:0,last:0,zero:0,skills:new Set(),logs:new Set()}
const plain=text=>text.replace(/<[^<>]+>/g,'').replace(/\s+/gu,'')
const seen=new Map(),issues=[]
for(let test=0;test<5;test++){
  const input=[]
  for(const [aa,one] of pairs.entries())for(const [bb,two] of pairs.entries()){
    const n=test*pairs.length**2+aa*pairs.length+bb
    input.push([1137+37*n,who(one,n,test),who(two,n+test+1,test),
      pick(n,[-3,0,1,2,3,7,10,15,20,51,100,150,579,1075,14999]),
      pick(n,[0,1,3,10,22,55,89,199,2100,9999,1234567]),n%3===0?'move':'search',test!==3])
  }
  const proc=spawnSync(process.env.DTS_PHP??'php',['-d','short_open_tag=1',path.resolve('tests/reference/blessings.php')],
    {cwd:'.work/base',input:input.map(data=>JSON.stringify(data)).join('\n')+'\n',encoding:'utf8',maxBuffer:24_000_000})
  if(proc.error)throw proc.error
  assert.equal(proc.status,0,proc.stderr.slice(-340))
  assert.equal(proc.stderr,'')
  const oracle=proc.stdout.trim().split('\n').map(line=>JSON.parse(line))
  assert.equal(oracle.length,input.length)
  for(const [i,[seed,one,two,damage,attr,act,ok]] of input.entries()){
    c.reseed(seed)
    g.log=''
    const a=R.temp(R.from(one)),b=R.temp(R.from(two))
    const attrs=[a.value,b.value].flatMap(side=>['att','def','hit','other'].map(key=>f.ruleset_attribute_value_hook(side,key,attr)))
    const first=f.ruleset_force_player_initiative_hook(b.value,a.value)
    const hit=f.ruleset_attack_damage_hook(a,b,true,damage)
    const reply=f.ruleset_attack_damage_hook(b,a,false,damage+3)
    const immune=f.ruleset_damage_immunity_hook(a,'trap',damage)
    const other=f.ruleset_damage_immunity_hook(b,'event',damage)
    f.ruleset_battle_finish_hook(a,b)
    f.ruleset_move_search_success_hook(a,act,ok)
    f.ruleset_move_search_success_hook(b,act,ok)
    const got=[attrs,first,hit,reply,immune,other,view(a.value),view(b.value),f.mt_rand(0,999999)]
    const expected=oracle[i],words=expected.pop()
    summary.checks++
    if(first===true)summary.first++
    if(first===false)summary.last++
    if(immune===0&&damage>0)summary.zero++
    if(['wp','wk','wg','wc','wd','wf'].some(key=>one[key]!==a.value[key]))summary.skills.add(one.wepk)
    if(issues.length<5)try{assert.deepEqual(got,expected)}catch(e){issues.push([seed,e.message.slice(0,427)])}
    if(!seen.has(g.log)){
      const rendered=['zh-Hans','zh-Hant','en'].map(lang=>catalog.render(g.log,lang))
      assert.doesNotMatch(rendered.join(''),/[⟬⟦⟪]/u)
      assert.doesNotMatch(rendered[2],/\p{Script=Han}/u)
      seen.set(g.log,plain(rendered[0]))
      for(const row of rendered[2].split(/<br\s*\/?>/gi)){
        if(!row)continue
        const part=row.replace(/<[^<>]+>/g,'')
        assert.doesNotMatch(part,/\s[,!]|[，。、]/)
        const key=part.replace(/\d+/g,'#')
        if(process.env.DTS_EVENT_LINES&&!summary.logs.has(key))console.log(part)
        summary.logs.add(key)
      }
    }
    if(seen.get(g.log)!==plain(words)&&issues.length<5)issues.push([seed,plain(words).slice(-121),seen.get(g.log).slice(-121)])
  }
}
assert.deepEqual(issues,[])
assert.ok(summary.first&&summary.last&&summary.zero)
assert.equal(summary.skills.size,11)
console.log({pairs:pairs.length,checks:summary.checks,first:summary.first,last:summary.last,
  zero:summary.zero,weapons:summary.skills.size,logs:summary.logs.size})
