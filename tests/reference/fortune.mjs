import assert from 'node:assert/strict'
import {spawnSync} from 'node:child_process'
import {mkdtempSync,mkdirSync,writeFileSync,unlinkSync,rmdirSync} from 'node:fs'
import {tmpdir} from 'node:os'
import path from 'node:path'
import {Parser} from 'htmlparser2'
import {RuleContext} from '../../packages/engine/context.mjs'
import {Catalog} from '../../apps/server/catalog.ts'
import {modules} from '../../packages/rules/modules.mjs'

const ordinary={hp:1,sp:5,mhp:517,msp:345,ss:1,mss:86,wp:7,wk:8,wc:9,wd:10,wg:11,wf:12,att:43,def:57,money:14,rage:6,rp:196,nick:0}
const profiles=[ordinary,{...ordinary,hp:516,sp:344,ss:85,rage:99,rp:2,nick:69},
  {...ordinary,hp:517,sp:345,ss:86,rage:100,rp:0,nick:70}]
const seq=n=>Array.from({length:n},(_,i)=>i+1)
const suites={fortunecookie1:[-1,0,...seq(128),129],
  randomfortune:[-1,0,...seq(1024),1025,2048,2049,3072,3073,3086,3087,4096,4097]}
const root=mkdtempSync(path.join(tmpdir(),'buffalo-fortune-'))
const dir=path.join(root,'include'),empty=path.join(dir,'common.inc.php')
let reference
try{
  mkdirSync(dir)
  writeFileSync(empty,'')
  const result=spawnSync(process.env.DTS_PHP??'php',['-d','short_open_tag=1',path.resolve('tests/reference/fortune.php')],
    {encoding:'utf8',input:JSON.stringify({profiles,suites}),cwd:root,maxBuffer:16000000})
  if(result.status!==0||result.error)throw result.error??Error(result.stderr.slice(0,520))
  assert.equal(result.stderr,'')
  reference=JSON.parse(result.stdout)
}finally{
  unlinkSync(empty)
  rmdirSync(dir)
  rmdirSync(root)
}
const context=new RuleContext({modules,strict:true,seed:1,budget:20000000,
  constants:{IN_GAME:true,GAME_ROOT:'/',CURSCRIPT:'game'}})
context.resources.extensions.set('include/common.inc.php',()=>1)
context.include('include/game/fortune.func.php')
const g=context.globals
const catalog=new Catalog('.')
const plain=s=>{
  let text=''
  new Parser({ontext:value=>{text+=value}}).end(s)
  return text
}
const notices=[],problems=[]
let i=0,boosts=0,displays=0
for(const initial of profiles)for(const [fn,numbers] of Object.entries(suites))for(const number of numbers){
  const [values,log,next]=reference[i++]
  Object.assign(g,initial,{log:''})
  context.f.mt_srand(number+4096)
  context.f[fn](number)
  const actual=Object.fromEntries(Object.keys(initial).map(k=>[k,g[k]]))
  const id=fn+' #'+number+' nick '+initial.nick
  assert.deepEqual(actual,values,id)
  assert.equal(context.f.mt_rand(0,999999),next,id)
  if(Object.keys(initial).some(k=>actual[k]!==initial[k]))boosts++
  // Three code jokes use straight ASCII quotes. The common text layer
  // substitutes typographic quotes when labels can enter HTML or JS.
  const source=log.replaceAll('\r\n','\n').replaceAll("'∞'","‘∞’").replaceAll("I'm","I’m")
  for(const lang of ['zh-Hans','zh-Hant','en']){
    const text=catalog.render(g.log,lang)
    assert.doesNotMatch(text,/[⟪⟫⟦⟧⟬⟭]/u)
    if(lang==='zh-Hans'){
      const normalized=text.replace('<code>&lt;!--{if ...}--&gt;</code>','<!--{if ...}-->').replaceAll('\r\n','\n')
      if(normalized!==source)problems.push([id,source.slice(0,145),normalized.slice(0,145)])
    }
    const visible=plain(text)
    if(lang==='en'&&/[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}]/u.test(visible))notices.push([id,visible.slice(-102)])
    if(number===604){
      assert.ok(visible.includes('<!--{if ...}-->'),id+' '+lang)
      if(lang==='en')assert.match(visible,/like <!--\{if \.\.\.\}--> in the first place\?/)
    }
    if(number===751){
      assert.ok(visible.includes('?>'),id+' '+lang)
      if(lang==='en')assert.match(visible,/Why do some PHP files end with \?>, while others leave it out\?/)
    }
    displays++
  }
}
console.log({examples:i,displays,boosts,differences:problems.length,untranslated:notices.length})
assert.equal(i,reference.length)
assert.deepEqual(problems.slice(0,3),[])
assert.deepEqual(notices.slice(0,3),[])
