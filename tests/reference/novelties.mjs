import assert from 'node:assert/strict'
import {spawnSync} from 'node:child_process'
import {mkdtempSync,mkdirSync,writeFileSync,unlinkSync,rmdirSync} from 'node:fs'
import {tmpdir} from 'node:os'
import path from 'node:path'
import {Catalog} from '../../apps/server/catalog.ts'
import {originals} from '../../tools/port/object-data.mjs'
import {RuleContext} from '../../packages/engine/context.mjs'
import {modules} from '../../packages/rules/modules.mjs'
import * as R from '../../packages/engine/values.mjs'

const input=[]
const brand=['crimson','azure','altazure','fleur','lila','rimefire','rixolamal','christ','altchrist']
const lists=Object.fromEntries(brand.map((name,i)=>[name+'tracks',[i,200-i]]))
const token=id=>'⟦i'+id+'⟧'
const player=(id,slot,sk='',values={})=>{
  const p={name:'Alfa',pid:17,nick:0,exp:123,money:41,hp:351,mhp:590,sp:219,msp:470,
    att:80,def:62,rage:60,rp:100,pls:2,wp:50,wk:80,wg:90,wc:70,wd:60,wf:65,inf:'',
    clbpara:{randver1:128,randver2:256,randver3:1024,BGMBrand:'',traitorRoll:5,touchedByBunny:0,
      iAmGreat:0,iAmHandsome:0,iAmStrong:0,iAmRich:0},...values}
  for(let i=0;i<7;i++)Object.assign(p,{['itm'+i]:slot===i?token(id):'', ['itmk'+i]:slot===i?'Y':'',
    ['itme'+i]:slot===i?1:0,['itms'+i]:slot===i?'1':'0',['itmsk'+i]:slot===i?sk:'',['itmpara'+i]:''})
  return p
}
const add=(p,i=1,tape=[])=>input.push([151+input.length*721,tape,i,p])
for(let i=0;i<8;i++)for(let n=0;n<128;n++){
  const face=Array.from({length:8},(_,k)=>(k+n)%8)
  const ready=Array.from({length:8},(_,k)=>(n+((k+8-i)%8<3?7:0))%8)
  const sk=n<48?'':face.join('')+(n<112?face.reverse():ready).join('')
  if(i===7)add({itm:token('02068'),itmk:'Y',itme:1,itms:'1',itmsk:sk},null)
  else add(player('02068',i,sk),i)
}
const rotations=input.length
for(let first=0;first<=128;first++)for(const target of [666,667,668,750]){
  const extra=first<18?[0,5]:first<24?[11,3,7]:first<62?[2,0]:first<81?[1]:[0,4]
  const hurt=target===667?[2,1]:[156,2,target===668?1020:1021]
  add(player('02076',1,String(target-first)),1,[first,...extra,...hurt])
}
const boxes=input.length-rotations
for(const id of ['02064','02065','02066','02067','02690','02945','02946','02961'])
  for(const sample of [0,1,2,3,4,5,6,7]){
    const p=player(id,4)
    Object.assign(p.clbpara,{randver1:sample&1?63:64,randver3:sample&2?511:512,touchedByBunny:sample&2?1:0,
      event_bgmbook:[100,300],BGMBrand:sample&4?'rixolamal':'lila'})
    add(p,4)
  }
for(let n=0;n<128;n++){
  const idx=1+n%6
  add(player('02947',idx,'',{pls:n%7===1?101:1,hp:150,mhp:199+n%10}),idx)
  add(player('02948',idx,'',{rage:n%2?200:201}),idx)
  add(player('01542',idx,'',{exp:n*2}),idx,[n%2,n%7])
  add(player('02070',idx),idx,[n%93])
  add(player('02072',idx),idx,[n%99])
}
for(const mhp of [99,100,101,300])add(player('02071',1,'',{hp:mhp,mhp}))
for(const id of ['02069','02913'])for(let i=1;i<=6;i++)add(player(id,i),i)

const catalog=new Catalog('.')
const raw=s=>s.replace(/⟦([a-z]\d{5})⟧/g,(_,id)=>{assert.ok(originals[id],id);return originals[id]})
const plain=s=>s.replace(/<[^>]*?>/g,'').replace(/\s+/g,'').replaceAll("'",'’')
const root=mkdtempSync(path.join(tmpdir(),'buffalo-novelties-'))
const dir=path.join(root,'include'),shim=path.join(dir,'state.func.php')
let expected
try{
  mkdirSync(dir)
  writeFileSync(shim,'')
  const php=spawnSync(process.env.DTS_PHP??'php',['-d','short_open_tag=1','-d','error_reporting=1',path.resolve('tests/reference/novelties.php'),root],
    {cwd:'.work/base',input:raw(JSON.stringify([lists,input])),encoding:'utf8',maxBuffer:24_000_000})
  if(php.status!==0||php.error)throw php.error??Error((php.stderr+php.stdout.slice(-300)).slice(0,528))
  assert.equal(php.stderr,'')
  expected=php.stdout.trim().split('\n').map(s=>JSON.parse(s))
  assert.equal(expected.length,input.length)
}finally{
  unlinkSync(shim)
  rmdirSync(dir)
  rmdirSync(root)
}
let tape=[],used=[],effects=[]
const c=new RuleContext({modules,strict:true,seed:1,budget:16000000,
  constants:{IN_GAME:true,GAME_ROOT:'/',CURSCRIPT:'game'},overrides:{
    diceroll:max=>{used.push(max);return tape.shift()},
    addnews:(...args)=>effects.push(['news',args]),death:(...args)=>effects.push(['death',args])}})
c.resources.extensions.set('include/state.func.php',()=>1)
c.include('include/game/item.nachster_booster.php')
Object.assign(c.globals,{db:{query:s=>{effects.push(['query',s]);return true}},now:154400,
  tablepre:'fixture_',event_bgm:R.from(lists),plsinfo:R.list(Array(50).fill('place'))})
const diffs=[],logs=[]
let sweets=0,broken=0,draws=0,events=0,cannonFailures=0
for(const [n,[seed,pattern,slot,profile]] of input.entries()){
  const data=R.from(profile)
  c.reseed(seed)
  c.globals.log=''
  tape=pattern.slice()
  used=[]
  effects=[]
  if(slot===null)c.f.octitem_rotate(R.temp(data),7)
  else c.f.item_nachster_booster(slot,R.temp(data))
  const [ref,calls,actions,next,msg,initialDraw]=expected[n]
  const output=JSON.parse(catalog.render(JSON.stringify([R.plain(data),used,effects,c.f.mt_rand(0,999999)]),'zh-Hans'))
  let wanted=[ref,calls,actions,next],message=plain(msg)
  if(slot!==null&&profile['itm'+slot]===token('02947')&&profile.mhp<=200){
    // BUFFALO falls through after the failure. Assert the original bug
    // and separately verify the corrected outcome, including no draws.
    cannonFailures++
    assert.equal(ref.hp,profile.mhp-200)
    assert.equal(ref.mhp,profile.mhp-200)
    assert.match(message,/你被炮弹射了一脸，受到了巨大的伤害！你点燃了这门炮的引线，然后迅速/)
    message=message.split('你点燃了这门炮的引线，然后迅速')[0]
    const failure={...profile,hp:1,['itm'+slot]:'',['itmk'+slot]:'',['itme'+slot]:0,['itms'+slot]:0,['itmsk'+slot]:''}
    wanted=[failure,[],[],initialDraw]
  }
  try{assert.deepEqual(output,wanted)}catch(e){if(diffs.length<5)diffs.push([n,e.message.slice(0,333)])}
  draws+=used.length
  events+=effects.length
  if(n<rotations&&data[slot===null?'itm':'itm'+slot]===token('02664'))sweets++
  if(n>=rotations&&n<rotations+boxes&&!data.itm1)broken++
  for(const lang of ['en','zh-Hans','zh-Hant']){
    const text=plain(catalog.render(c.globals.log,lang))
    assert.doesNotMatch(text,/[⟬⟦⟪]/u)
    if(lang==='en')assert.doesNotMatch(text,/\p{Script=Han}/u)
    if(lang==='zh-Hans'&&text!==message&&logs.length<3)logs.push([n,message.slice(-121),text.slice(-121)])
  }
}
console.log({examples:input.length,rotations,sweets,boxes,broken,draws,events,cannonFailures})
if(diffs.length||logs.length)console.log(JSON.stringify({diffs,logs}).slice(0,2700))
assert.deepEqual(diffs,[])
assert.deepEqual(logs,[])
assert.equal(cannonFailures,26)
assert.equal(sweets,128)
assert.equal(broken,387)
