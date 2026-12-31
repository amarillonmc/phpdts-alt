// Every nonempty 4-slot roster, allowing each contract to be away or
// present. Match the PHP hit handler's random stream, including its next
// draw, and account separately for each corrected choice of assistant.
import assert from 'node:assert/strict'
import {spawnSync} from 'node:child_process'
import {impactContext} from './impact-context.mjs'
import * as R from '../../packages/engine/values.mjs'
import {Projection} from '../../packages/storage/projection.ts'
import {RuleDatabase} from '../../packages/engine/database.mjs'
const view=new Projection(),db=new RuleDatabase(view)
const tablepre='bra_s22_'
const c=impactContext(db,{tablepre})
const base={type:0,club:0,race:0,nick:0,lvl:19,inf:'',state:0,action:'',bid:0,pose:0,tactic:0,
 hp:380,mhp:400,artk:'',sp:215,msp:320,wep:'Staff',wepk:'WP',weps:21,wepe:100,wepsk:'',ex_keys:[],rage:109,
 pls:5,pgroup:0,horizon:0,wep_kind:'P',wep_range:1}
const foe={...base,pid:45,name:'Gray',nm:'Gray',clbpara:{skill:[]}}
const stats={samples:0,rosters:0,matched:0,assists:0,absent:0,missed:0,changed:0,wrongOdds:0}
const troops=[305,490,222,681]
const groups=[]
for(let mask=1;mask<81;mask++){
  const group={cancover:{},id:{},coverp:{}}
  for(let n=0,s=mask;n<4;n++,s=Math.floor(s/3)){
    if(s%3===0)continue
    group.cancover[n]=s%3===1?1:0
    group.id[n]=troops[n]
    group.coverp[n]=[5,15,37,90][n]
  }
  groups.push(group)
}
view.begin()
try{
  view.ensure('bra_s22_players')
  for(const id of troops){
    // Identical PIDs in the main room must never qualify an ally here.
    view.write('INSERT INTO bra_players(pid,type,hp,pls) VALUES(?,25,100,2)',id)
    view.write('INSERT INTO bra_s22_players(pid,type,hp,pls) VALUES(?,25,100,5)',id)
  }
  const input=groups.flatMap((group,index)=>{
    const player={...base,pid:19,name:'Aria',nm:'Aria',club:11,clbpara:{skill:['c11_merc'],skillpara:{c11_merc:group}}}
    return Array.from({length:128},(_,i)=>['support',440567+index*128+i,player,foe,i%2,0])
  })
  const result=spawnSync(process.env.DTS_PHP??'php',['-d','short_open_tag=1','tests/reference/impact.php'],{
      input:input.map(item=>JSON.stringify(item)).join('\n')+'\n',encoding:'utf8',maxBuffer:3000000})
  if(result.error)throw result.error
  assert.equal(result.status,0,result.stderr.slice(-320)+' '+result.stdout.slice(-220))
  const rows=result.stdout.trim().split('\n').map(s=>JSON.parse(s))
  assert.equal(rows.length,input.length)
  stats.rosters=groups.length
  for(const [i,[order,roll,legacy,next]] of rows.entries()){
    const [,seed,p,q,active]=input[i]
    const group=p.clbpara.skillpara.c11_merc
    const key=order.find(n=>group.cancover[n]&&roll<group.coverp[n])
    const expected=group.id[key]??0
    const broken=order.findIndex((n,j)=>group.cancover[n]&&roll<group.coverp[j])
    assert.equal(legacy,group.id[broken]??0)
    c.reseed(seed)
    const a=R.temp(R.from(p)),b=R.temp(R.from(q))
    c.f['revcombat\\attack_result_events'](a,b,active)
    assert.equal(c.f.rand(0,999999),next)
    assert.equal(a.value.coveratk_flag??0,expected)
    stats.samples++
    if(expected)stats.assists++
    if(expected===legacy)stats.matched++
    else if(!legacy)stats.missed++
    else if(!group.cancover[troops.indexOf(legacy)])stats.absent++
    else if(!expected)stats.wrongOdds++
    else stats.changed++
  }
}finally{view.finish(false);view.close()}
console.log(stats)
assert.deepEqual(stats,{samples:10240,rosters:80,matched:6562,assists:4305,absent:797,missed:2584,changed:297,wrongOdds:0})
