// Compare both clocks in the pinned PHP build. Search recovery uses the
// same scale and has a separate two-player test in integration/orbs.mjs.
import {spawnSync} from 'node:child_process'
import {isDeepStrictEqual} from 'node:util'
import assert from 'node:assert/strict'
import {RuleContext} from '../../packages/engine/context.mjs'
import {modules} from '../../packages/rules/modules.mjs'
import * as R from '../../packages/engine/values.mjs'
import {Catalog} from '../../apps/server/catalog.ts'

const catalog=new Catalog('.')
let calls=[],news=[],upper=false,die=0
const c=new RuleContext({modules,strict:true,seed:1,budget:19000000,
  constants:{IN_GAME:true,GAME_ROOT:'/',CURSCRIPT:'game'},
  globals:{log:'',now:1000,gamecfg:1,ending_routes_v2:1,club_skills:1,nosta:'∞',gamevars:{},weather:0},
  overrides:{
    addnews:(date,key,who,nick)=>news.push([date,key,who,String(nick)]),
    diceroll:max=>{calls.push(max);return max===99?die:upper?max:0}
  }})
for(const name of ['global.func','game/revcombat.func','game/severe_status.func','game/title_rewards.func',
  'game/revbattle.calc','game/revclubskills.func','game/raid_skills.func','state.func'])
  c.include('include/'+name+'.php',c.globals,true)
for(const cfg of ['combatcfg','resources','clubskills'])c.run('gamedata/cache/'+cfg+'_1.php')
const f=c.f,g=c.globals
Object.assign(g,{active_obbs:51,chase_active_obbs:49})
const common={type:0,club:0,race:0,nick:0,lvl:19,inf:'',state:0,action:'',bid:0,pose:0,tactic:0,
 hp:380,mhp:400,artk:'',sp:215,msp:320,wep:'Staff',wepk:'WP',weps:21,wepe:100,wepsk:'',ex_keys:[],rage:109}
const ages=[0,29,30,89,90,119,150,209,210,270,330,389,390,419,420,421,450,451,510,511,570,599,600]
const cap=age=>Math.min(7,Math.max(1,Math.round((age<=420?age:600-age)/60)))
const total={samples:0,changed:0,head:0,aurora:0,npc:0,orbs:0,none:0,earlier:0}
const localized=v=>JSON.parse(catalog.render(JSON.stringify(v),'zh-Hans'))
const flat=t=>t.replace(/<[^<>]+>/g,'').replace(/\s+/g,'')
const mismatches=[]
function batch(weather,owner,rolls,npc=0,protection=''){
  const input=[]
  for(const age of weather===18?ages:[0])for(const edge of [0,1])for(const active of [0,1]){
    for(let i=0;i<rolls;i++){
      const mode=(i+edge+active)%3
      const a={...common,pid:13,name:'Aria',wep_kind:'P',wep_range:1,clbpara:{skill:[]}}
      const b={...common,pid:27,name:'Bow',type:npc,wep_kind:'C',wep_range:2,clbpara:{skill:[]},hp:-15,sp:6,state:25}
      if((active+i)%2){b.gg_flag=1;b.clbpara.severe_head=1}
      if(protection)b.clbpara[protection]=1
      input.push([weather,age,owner,edge,i,active,mode,a,b])
    }
  }
  const ref=spawnSync(process.env.DTS_PHP??'php',['-d','short_open_tag=1','tests/reference/skies.php'],{
    encoding:'utf8',input:input.map(item=>JSON.stringify(item)).join('\n')+'\n',maxBuffer:24_000_000})
  if(ref.error)throw ref.error
  if(process.env.DTS_SKY_WARNINGS)console.log(ref.stderr.slice(0,540))
  assert.equal(ref.status,0,ref.stderr.slice(-460)+' '+ref.stdout.slice(-300))
  const rows=ref.stdout.trim().split('\n').map(s=>JSON.parse(s))
  assert.equal(rows.length,input.length)
  for(const [i,[,age,,edge,roll,active,mode,pa,pd]] of input.entries()){
    const [wall,relative,revival,dice,qa,qd,events,log]=rows[i]
    const before=[weather,age,owner,edge,roll,active,mode,npc,protection]
    if(!isDeepStrictEqual(wall,relative)){
      assert.equal(owner,pa.pid)
      assert.deepEqual(wall[1],[1,1])
      assert.deepEqual(relative[1],[cap(age),cap(age)])
      assert.equal(relative[0]-wall[0],edge*2*(cap(age)-1))
      if(wall[0]!==relative[0])total.changed++
    }
    upper=edge
    die=roll
    g.log=''
    g.weather=weather
    g.gamevars=R.from({wth18pid:owner,wth18stime:g.now-age})
    const a=R.temp(R.from(pa)),b=R.temp(R.from(pd))
    calls=[];news=[]
    const rate=f['revbattle\\calc_active_rate'](a,b,mode)
    const actual=[rate,calls]
    calls=[]
    const flag=f.revive_process(a,b,active)
    const result=localized([actual,flag,calls,R.plain(a.value),R.plain(b.value),news])
    const expected=[relative,revival,dice,qa,qd,events]
    if(!isDeepStrictEqual(result,expected)&&mismatches.length<4){
      try{assert.deepEqual(result,expected)}catch(e){mismatches.push([before,e.message.slice(0,440)])}
    }
    const lang=['zh-Hans','zh-Hant','en'].map(l=>catalog.render(g.log,l))
    assert.doesNotMatch(lang.join(''),/[⟬⟦⟪]/u)
    assert.doesNotMatch(lang[2],/\p{Script=Han}/u)
    assert.equal(flat(lang[0]),flat(log))
    if(flag&&pd.gg_flag){assert.ok(!b.value.gg_flag&&!b.value.clbpara.severe_head);total.head++}
    if(protection){
      assert.ok(flag&&typeof flag==='string')
      assert.equal(news.length+calls.length,0)
      total.earlier++
    }else if(weather===18&&owner===pd.pid){
      const size=cap(age)
      const chance=10+edge*2*size
      assert.deepEqual(calls,[size,size,99])
      assert.equal(flag,roll<chance?18:0)
      if(flag){
        assert.deepEqual([b.value.hp,b.value.sp,b.value.state],[chance,chance,0])
        total.orbs++
      }
    }else if(weather===17){
      assert.deepEqual(calls,[99])
      assert.equal(flag,roll<=(npc?1:10)?17:0)
      if(flag)total[npc?'npc':'aurora']++
    }else{
      assert.deepEqual(calls,[])
      assert.equal(flag,0)
    }
    total.samples++
    if(!flag)total.none++
  }
}
batch(18,13,3)
batch(18,89,1)
batch(18,27,100)
batch(18,27,1,0,'song_rolling')
batch(18,27,1,0,'kimi_no_ss')
batch(17,89,100)
batch(17,89,100,1)
batch(0,27,1)
console.log(total)
assert.deepEqual(total,{
  samples:10556,changed:90,head:718,aurora:44,npc:8,orbs:1200,none:9120,earlier:184
})
assert.deepEqual(mismatches,[])
