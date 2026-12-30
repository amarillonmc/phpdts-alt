import assert from 'node:assert/strict'
import {spawnSync} from 'node:child_process'
import {readFileSync,writeFileSync,mkdirSync} from 'node:fs'
import {isDeepStrictEqual} from 'node:util'
import {originals} from '../../tools/port/object-data.mjs'
import {Arena} from '../../packages/engine/game.mjs'
import {RuleContext} from '../../packages/engine/context.mjs'
import * as R from '../../packages/engine/values.mjs'
const read=f=>JSON.parse(readFileSync(f,'utf8'))
const captions={...originals,...read('tools/port/language-ids.json')}
const names=s=>s.replace(/[⟦⟪]([a-z0-9]{6})[⟧⟫]/g,(_,id)=>captions[id])
const unpack=data=>JSON.parse(names(JSON.stringify(data)))
const arena=new Arena()
const {library,objects,resources}=arena
const context=new RuleContext({library,objects,resources,constants:{IN_GAME:true,GAME_ROOT:'/'},budget:100000000})
context.include('include/game/itemmix.func.php')
const f=context.f
const normal={},cards=[],datasets={}
const {phantom,modified,voracious,sharpened,electric,toxic}=objects.refs
for(const {id,keys} of read('resources/rules.json')){
  if(!keys.includes('mixinfo'))continue
  const recipes=library.table(id,'mixinfo')
  datasets[id]=recipes
  const cases=normal[id]=[]
  for(const [i,row] of R.vals(recipes).entries()){
    const raw=R.vals(row.stuff).reverse()
    cases.push(raw)
    const prefix=[phantom,sharpened,toxic,electric,voracious][i%5]
    cases.push(raw.map((s,k)=>k===0?prefix+s+modified:s))
    if(i%11===0)cases.push([...raw,raw[0]])
  }
}
function add(ranks,effects,ids=[]){
  const slots=[],data={}
  for(const [i,n] of ranks.entries()){
    const k=1+i
    slots.push(k)
    const id=ids[i]??'i00600'
    const itm=id.startsWith('⟦')?id:'⟦'+id+'⟧'
    for(const [key,v] of Object.entries({itm,itmk:'WC'+String(n).padStart(2,'0'),itme:1,itms:1,itmsk:effects[i]??'',itmpara:''}))data[key+k]=v
  }
  cards.push({slots,data})
}
const starIds={}
for(const [id,def] of objects.data){
  if(id[0]==='i'&&def.stars&&!objects.has('⟦'+id+'⟧','replica'))starIds[def.stars]??=id
}
for(let n=1;n<=12;n++){
  for(let m=2;m<=6;m++){
    const group=Array(m).fill(n)
    add(group,Array(m).fill('J'))
    add(group,Array(m-1).fill('J'))
    add(group,[],Array(m).fill(starIds[n]))
    add([...group.slice(0,-1),n+1],Array(m).fill('J'))
  }
  for(const effects of [['s'],['','s'],['s','s'],[],['Js','J']])add([1,n],effects)
}
for(const id of ['i02154','i01691'])for(const effects of [['s'],['','s'],['s','s'],[]]){
  add([1,8],effects,['i00578',id])
  add([1,8],effects,[phantom+'⟦i00578⟧','⟦'+id+'⟧'+modified])
}
const php=spawnSync(process.env.DTS_PHP??'php',['-d','short_open_tag=1','-d','opcache.enable_cli=1','tests/reference/recipes.php'],{
  input:names(JSON.stringify({normal,cards})),encoding:'utf8',timeout:240000,maxBuffer:40*1024*1024,windowsHide:true})
if(php.status!==0||php.stderr)throw Error('PHP failed '+(php.stderr||php.stdout||php.error).toString().slice(0,440))
const expected=JSON.parse(php.stdout)
const issues=[]
let entries=0,questions=0,alternatives=0,cardCases=0,cardHits=0
function check(id,i,data,php){
  const actual=unpack(R.plain(data))
  if(!isDeepStrictEqual(actual,php))issues.push([id,i,JSON.stringify(actual).slice(0,300),JSON.stringify(php).slice(0,300)])
}
for(const [id,recipes] of Object.entries(datasets)){
  const [reference,wants]=expected.out[id]
  const rows=R.vals(recipes)
  assert.equal(rows.length,reference.length)
  entries+=rows.length
  for(const [i,r] of rows.entries())check(id,'recipe '+i,r,reference[i])
  f.get_mixinfo=()=>recipes
  for(const [i,list] of normal[id].entries()){
    const res=f.itemmix_recipe_check(R.from(list.map(itm=>({itm}))))
    check(id,'question '+i,res,wants[i])
    questions++
    if(wants[i].length>1)alternatives++
  }
  console.log(id,rows.length,questions,issues.length)
}
f.get_mixinfo=()=>R.list()
function table(dir,name){
  const text=resources.assets.get('gamedata/'+dir+name+'_1.php').toString('utf8')
  return R.from(text.split(/(?<=\n)/).map(s=>s.split(',')))
}
for(const [dir,ref] of Object.entries(expected.cards)){
  const syn=table(dir,'synitem'),overlay=table(dir,'overlay')
  f.get_syncmixinfo=()=>syn
  f.get_overlaymixinfo=()=>overlay
  for(const [i,{slots,data}] of cards.entries()){
    context.globals.pdata=R.from(data)
    const res=f.itemmix_get_result(R.from(slots))
    check(dir,'card '+i,res,ref[i])
    cardCases++
    cardHits+=ref[i].length
  }
}
const report={tables:Object.keys(datasets).length,entries,questions,alternatives,cardCases,cardHits,mismatches:issues.length}
mkdirSync('.work/report',{recursive:true})
writeFileSync('.work/report/recipes-check.json',JSON.stringify({report,issues},null,1))
console.log(report)
assert.equal(issues.length,0,'See .work/report/recipes-check.json')
