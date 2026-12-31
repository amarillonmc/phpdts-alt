// Compare every die against the pinned PHP caller. Supply identical results
// for random_int in both games. Let both engines draw their own MT sequence.
import assert from 'node:assert/strict'
import {spawnSync} from 'node:child_process'
import {mkdtempSync,mkdirSync,writeFileSync,readFileSync,unlinkSync,rmdirSync} from 'node:fs'
import {tmpdir} from 'node:os'
import path from 'node:path'
import {originals} from '../../tools/port/object-data.mjs'
import * as R from '../../packages/engine/values.mjs'
import {RuleContext} from '../../packages/engine/context.mjs'
import {modules} from '../../packages/rules/modules.mjs'
import {Catalog} from '../../apps/server/catalog.ts'

const raw=text=>text.replace(/⟦([a-z]\d{5})⟧/g,(_,id)=>{assert.ok(originals[id],id);return originals[id]})
const plain=s=>s.replace(/<[^>]*>/g,'').trim().replaceAll('\r\n','\n').replaceAll("I'm","I’m")
const ids=['i02073','i02074','i00152','i02650','i00154','i00156','i03198']
const input=[]
const gears=['wep','wep2','arb','arh','ara','arf']
const putItem=(p,i,id,k,e,s,sk)=>Object.assign(p,{['itm'+i]:id,['itmk'+i]:k,['itme'+i]:e,['itms'+i]:s,['itmsk'+i]:sk,['itmpara'+i]:''})
const stock=Array.from({length:17},(_,i)=>({itm:'⟦i00588⟧',itmk:'WK',itme:String(50+i),itms:'7',itmsk:i%2?'e':'',
  itmpara:'',iid:String(i+1),pls:i%3===0?4:2}))
const triplets=[[1,1,1],[64,128,1024],[65,129,1023],[77,233,573],[111,211,765],[128,256,450],[76,133,574]]
for(let n=0;n<128;n++)for(const id of ids){
  const [randver1,randver2,randver3]=triplets[n%triplets.length]
  const p={pls:2,hp:351,mhp:590,sp:219,msp:470,ss:1,mss:32,att:80,def:62,money:300,rage:60,rp:100,
    wp:87,wk:66,wg:114,wc:70,wd:250,wf:510,club:n%3===0?24:1,nick:n%5===0?69:0,nikstatusa:n%5,nikstatuse:n*5,
    clbpara:{randver1,randver2,randver3,BGMBrand:n%4===0?'rixolamal':'',traitorRoll:n%3,diceRolled:n}}
  if(n%7===2)p.clbpara.tl_allin_val=137
  for(const [i,k] of gears.entries()){
    p[k+'e']=n%2||i%3?16+25*i:0
    p[k+'s']=!i&&n%4===1?'∞':p[k+'e']?String(8+i):'0'
  }
  for(let i=0;i<=6;i++)putItem(p,i,i?'⟦i00588⟧':'',i?'WK':'',i,i?'7':'0','')
  const idx=[0,1,3,6][n%4]
  putItem(p,idx,'⟦'+id+'⟧','🎲',1,'1','')
  input.push([543+n*173,n,idx,p,stock.slice(0,[0,6,7,9,10,17][n%6])])
}
const rolls=input.length
for(const hp of [1,2,40])for(let n=0;n<180;n++)input.push([709+n*17,0,null,{hp,mhp:150,att:110,def:22},[]])

const temp=mkdtempSync(path.join(tmpdir(),'buffalo-dice-'))
const dir=path.join(temp,'include','game')
const files=[]
const fixture=(file,text)=>{
  writeFileSync(file,text)
  files.push(file)
}
let expected
try{
  mkdirSync(dir,{recursive:true})
  fixture(path.join(temp,'include','common.inc.php'),'')
  for(const name of ['dice.func','item.dice','fortune.func','item2.func','aievent_minion.func','title_rewards.func']){
    let src=readFileSync('.work/base/include/game/'+name+'.php','utf8')
    if(name==='dice.func'){
      assert.equal(src.match(/random_int\(/g)?.length,1)
      src=src.replace('random_int(','fixture_draw(')
    }
    fixture(path.join(dir,name+'.php'),src)
  }
  const php=spawnSync(process.env.DTS_PHP??'php',['-d','short_open_tag=1','-d','error_reporting=1',path.resolve('tests/reference/dice.php')],
    {encoding:'utf8',input:raw(JSON.stringify(input)),maxBuffer:24_000_000,cwd:temp})
  if(php.status!==0||php.error)throw php.error??Error((php.stderr+php.stdout.slice(-300)).slice(0,528))
  assert.equal(php.stderr,'')
  expected=php.stdout.trim().split('\n').map(s=>JSON.parse(s))
  assert.equal(expected.length,input.length)
}finally{
  files.forEach(f=>unlinkSync(f))
  rmdirSync(dir)
  rmdirSync(path.dirname(dir))
  rmdirSync(temp)
}
let policy,bounds
const roll=(lo,hi)=>{
  lo=Number(lo)
  hi=Number(hi)
  bounds.push([lo,hi])
  if(policy===0)return lo
  if(policy===1)return hi
  return lo+(policy*137+59*bounds.length+173)%(hi-lo+1)
}
class Stock{
  claimed=[]
  constructor(rows){this.rows=rows}
  query(sql){
    const select=/^SELECT \* FROM test_mapitem( WHERE pls = '2')?$/.exec(sql)
    if(select){
      this.active=select[1]?this.rows.filter(x=>x.pls===2):this.rows
      return 1
    }
    const del=/^DELETE FROM test_mapitem WHERE iid='(\d+)'$/.exec(sql)
    assert.ok(del,sql)
    this.claimed.push(+del[1])
    return true
  }
  num_rows(){return this.active.length}
  data_seek(_,idx){this.index=idx}
  fetch_array(){return R.from(this.active[this.index])}
}
const catalog=new Catalog('.')
const c=new RuleContext({modules,strict:true,seed:1,budget:16000000,
  constants:{IN_GAME:true,GAME_ROOT:'/',CURSCRIPT:'game'},overrides:{random_int:roll}})
c.resources.extensions.set('include/common.inc.php',()=>1)
c.include('include/game/item2.func.php')
c.include('include/game/item.dice.php')
const g=c.globals
const diffs=[],logs=[]
let deleted=0,repeated=0,draws=0
for(const [n,[seed,pattern,idx,profile,rows]] of input.entries()){
  const data=R.from(profile)
  for(const key of Object.keys(profile))R.alias(R.slot(g,key),R.slot(data,key))
  policy=pattern
  bounds=[]
  c.reseed(seed)
  g.log=''
  g.tablepre='test_'
  g.db=new Stock(rows)
  if(idx===null)c.f.divining()
  else c.f.item_dice(idx,R.temp(data))
  const [reference,claims,limits,next,msg]=expected[n]
  const sample=[JSON.parse(raw(JSON.stringify(R.plain(data)))),g.db.claimed,bounds,c.f.mt_rand(0,999999)]
  try{assert.deepEqual(sample,[reference,claims,limits,next])}catch(e){if(diffs.length<3)diffs.push([n,e.message.slice(0,304)])}
  draws+=bounds.length
  deleted+=claims.length
  if(claims.length>new Set(claims).size)repeated++
  for(const locale of ['zh-Hans','zh-Hant','en']){
    const text=plain(catalog.render(g.log,locale))
    assert.doesNotMatch(text,/[⟬⟦⟪]/u)
    if(locale==='zh-Hans'&&text!==plain(msg)&&logs.length<3)logs.push([n,plain(msg).slice(-107),text.slice(-107)])
    if(locale==='en')assert.doesNotMatch(text,/\p{Script=Han}/u)
  }
}
console.log({rolls,divinations:input.length-rolls,draws,deleted,repeated})
if(diffs.length||logs.length)console.log(JSON.stringify({diffs,logs}).slice(0,1750))
assert.deepEqual(diffs,[])
assert.deepEqual(logs,[])
assert.ok(repeated>0)
