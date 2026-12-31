// Compare special hooks on both sides of the fight. Values and side effects
// are checked along with the next rand(), including rolls that do nothing.
import assert from 'node:assert/strict'
import {spawnSync} from 'node:child_process'
import {RuleContext} from '../../packages/engine/context.mjs'
import * as R from '../../packages/engine/values.mjs'
import {modules} from '../../packages/rules/modules.mjs'
import {originals} from '../../tools/port/object-data.mjs'
import {Catalog} from '../../apps/server/catalog.ts'

const inputs=[]
const tag=(kind,n)=>'⟦'+kind+String(n).padStart(5,'0')+'⟧'
const common={nick:0,club:0,type:0,pls:17,hp:859,mhp:1000,sp:199,msp:400,rage:100,lvl:5,
  inf:'',wep_kind:'K',wepk:'WK',wep:tag('i',588),wepe:22,weps:10,wepsk:'',wk:300,wf:200,
  weppara:'blade',money:128,att:300,def:90,pass:'',race:0,statusa:0,clbpara:{skill:[]},rp:10,
  original_dmg:500,final_damage:1000}
const hero={...common,pid:201,name:'Player',nm:'Player'}
const npc=(id,fields={})=>({...common,pid:93,type:id<=33?19:89,name:tag('n',id),nm:tag('n',id),...fields})
const put=(key,a,b,phase=0,...rolls)=>{
  const fn=key==='ach53_check'?'attr_'+key:'attr_extra_'+key
  inputs.push([fn,89671+inputs.length*10037,a,b,phase,rolls])
}
const gear={}
for(const [i,key] of ['arb','arh','ara','arf'].entries()){
  gear[key]='Armor'+i
  gear[key+'e']=30
  gear[key+'s']=[50,12,5,'∞'][i]
  gear[key+'k']=['DB','DH','DA','DF'][i]
  gear[key+'sk']=''
  gear[key+'para']='fitting'+i
}
for(const kind of ['K','P'])put('19_crimson',{...hero,wep_kind:kind},npc(32),'defend')
for(let i=0;i<350;i++){
  const boss=npc(32,{wep:tag('i',i%7===6?588:194+i%7)})
  put('19_crimson',boss,{...hero,...gear,sp:i%2?480:80,hp:i%5?859:237,clbpara:{binglai_shield:[0,50,1750][i%3]}},'attack')
}
for(const die of [0,4,5,100])for(const hp of [1,55,1200])for(const damage of [1,100,2000,11021]){
  put('19_azure',{...hero,hp,mhp:hp+32,final_damage:damage},npc(33),0,die,die?200:0)
}
const bag=(n,mask=63)=>{
  const out={}
  for(let i=1;i<=6;i++){
    const filled=Boolean(mask&(1<<(i-1)))
    const item=[filled?tag('i',n+i):'',filled?'WK':'',filled?i*4:0,filled?i:0,filled?'en':'',filled?'serial'+(n+i):'']
    ;['itm','itmk','itme','itms','itmsk','itmpara'].forEach((key,j)=>{out[key+i]=item[j]})
  }
  return out
}
for(const die of [0,126,127,269,634,635,636,1023,1024])for(let mask=0;mask<=63;mask++){
  put('89_efox',npc(34,{...bag(100),weppara:'old',wep_kind:'G',wepk:'WG'}),
    {...hero,...bag(200,mask),wep:tag('i',196),wepsk:'ez',wepe:830},0,die)
}
for(const id of [38,99,100]){
  for(const damage of [399,400,401,1e6])put('89_bookworm',{...hero,original_dmg:damage},npc(id),'defend')
  for(const rp of [-700,0,60,3455])for(const nick of [0,98])for(const die of [0,200,201,400,401,444,1777]){
    if(id===38&&die>444)continue
    put('89_bookworm',{...hero,rp,nick},npc(id),'rp',die)
  }
}
for(const lvl of [0,254,255,262])for(const rage of [0,254,255,262]){
  put('89_100lifecat',hero,npc(35,{lvl,rage}))
  put('89_100lifecat',npc(35,{lvl,rage}),hero)
}
for(const [statusa,edge] of [5003,13377,33777,40000].entries()){
  for(const msp of [edge-1,edge,edge+1])for(const die of [0,13,14,20]){
    for(let i=0;i<(die>=14?36:1);i++)put('89_cagedbird',npc(36,{statusa,msp}),{...hero,hp:[1,157,555,795][i%4]},0,die)
  }
}
for(let die=0;die<=99;die++){
  put('89_walksheep',npc(37),{...hero,...gear,wepe:die%5?20:0},0,die)
}
for(let die=0;die<=4;die++)put('89_minibee',npc(39),hero,0,die)
for(const prev of [null,201,93])for(const arbs of [0,10]){
  const achvars=prev?{ach503:{a:prev,t:5}}:[]
  put('ach53_check',{...hero,arb:tag('i',730),arbs,clbpara:{achvars}},npc(39))
}
// Wrong class, or a name typed by a player in place of a system id.
for(const [id,key] of [[32,'19_crimson'],[33,'19_azure'],[34,'89_efox'],[38,'89_bookworm'],[36,'89_cagedbird'],[37,'89_walksheep'],[39,'89_minibee']]){
  const imposter=npc(id,{type:0})
  put(key,imposter,hero,'attack')
  put(key,hero,imposter,'defend')
}

const source=s=>s.replace(/⟦([a-z]\d{5})⟧/g,(_,id)=>originals[id])
const ref=spawnSync(process.env.DTS_PHP??'php',['-d','short_open_tag=1','-d','memory_limit=384M','tests/reference/bosses.php'],
  {input:source(JSON.stringify(inputs)),maxBuffer:48*1024*1024,encoding:'utf8'})
if(ref.status!==0)throw ref.error??Error(ref.stderr.slice(0,600)+' '+ref.stdout.slice(0,300))
const [results,warnings]=JSON.parse(ref.stdout)
assert.equal(results.length,inputs.length)
const catalog=new Catalog('.')
let rolls,calls,queries
const c=new RuleContext({modules,strict:true,seed:42,budget:10000000,
  constants:{IN_GAME:true,GAME_ROOT:'/',CURSCRIPT:'game'},
  globals:{log:'',now:1000,gamecfg:1,ending_routes_v2:1,club_skills:1,nosta:'∞',tablepre:'test_'},
  overrides:{
    diceroll:max=>{calls.push(max);assert.ok(rolls.length);return rolls.shift()},
    get_clbpara:x=>x,get_itmpara:()=>R.list([]),check_skill_unlock:()=>1,
    config:(name,id)=>{assert.equal(name,'dissociation');assert.equal(+id,1);return 'gamedata/cache/dissociation_1.php'}
  }})
for(const script of ['revcombat','mianhuping'])c.include('include/game/'+script+'.func.php',c.globals,true)
for(const cfg of ['combatcfg','resources'])c.run('gamedata/cache/'+cfg+'_1.php')
c.globals.db={query:sql=>{queries.push(sql)}}
const compare=x=>JSON.parse(catalog.render(JSON.stringify(x),'zh-Hans'))
const text=line=>line.replace(/<[^>]+>|\s+/g,'')
const categories=new Map()
const inventorySlots=new Set()
let traps=0,broken=0
for(const [i,[hook,seed,att,def,phase,dice]] of inputs.entries()){
  c.reseed(seed)
  rolls=[...dice];calls=[];queries=[];c.globals.log=''
  const a=R.temp(R.from(att)),b=R.temp(R.from(def))
  const result=c.f['revattr\\'+hook](a,b,seed%2,phase)
  const [expected,left,right,used,writes,next,log]=results[i]
  const label=i+' '+hook+' '+phase+' '+dice
  const p=R.plain(a.value),q=R.plain(b.value)
  if(hook==='attr_extra_89_efox'&&att.type===89){
    // BUFFALO copied the five item columns without the item's own
    // parameters. Verify the old result, then expect complete transfers.
    assert.equal(left.weppara,att.weppara)
    if(dice[0]<=126)left.weppara=def.weppara
    for(let n=1;n<=6;n++){
      const key='itmpara'+n
      assert.equal(left[key],att[key])
      assert.equal(right[key],def[key])
      if(dice[0]===1024&&def['itms'+n]){
        left[key]=def[key]
        right[key]=''
      }else if(dice[0]>126&&dice[0]<=635&&left['itm'+n]===originals.i00196){
        left[key]=def.weppara
        inventorySlots.add(n)
      }
    }
  }
  assert.deepEqual(result??null,expected,label)
  assert.deepEqual(compare(p),left,label)
  assert.deepEqual(compare(q),right,label)
  assert.deepEqual(used,calls,label)
  assert.deepEqual(compare(queries),writes,label)
  assert.equal(c.f.rand(),next,label)
  const line=c.globals.log
  for(const lang of ['en','zh-Hans','zh-Hant']){
    const rendered=catalog.render(line,lang)
    assert.doesNotMatch(rendered,/[⟪⟦⟬]/)
    if(lang==='en')assert.doesNotMatch(rendered,/\p{Script=Han}/u)
    if(lang==='zh-Hans')assert.equal(text(rendered),text(log),label)
  }
  if(def.wepe>0&&q.wepe===0)broken++
  traps+=writes.length
  categories.set(hook,1+(categories.get(hook)??0))
}
assert.equal(categories.size,9)
assert.equal(inventorySlots.size,5)
assert.equal(traps,144)
assert.ok(broken>0)
console.log({hooks:categories.size,cases:inputs.length,traps,broken,warnings})
