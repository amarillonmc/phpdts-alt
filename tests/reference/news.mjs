// Independently exercise every news branch with the original PHP renderer.
// Compare all visible Chinese, including the titles, last words and numbers.
import assert from 'node:assert/strict'
import {spawnSync} from 'node:child_process'
import {readFileSync,writeFileSync} from 'node:fs'
import {RuleContext} from '../../packages/engine/context.mjs'
import {modules} from '../../packages/rules/modules.mjs'
import {Catalog} from '../../apps/server/catalog.ts'
import * as R from '../../packages/engine/values.mjs'

const source=readFileSync('.work/base/include/news.func.php','utf8')
const kinds=new Set(Array.from(source.matchAll(/\$news\s*===?\s*'(\w+)'/g),m=>m[1]))
for(const id of ['jiaotou_challenge','jiaotou_final','retro_jiaotou','dissociation_final',
  'ask_foo','bsk_foo','getsk_foo','inssk_foo','inssk_failed','mercmove1','mercleave1','death77','room_test'])kinds.add(id)
const globals={week:['W0','W1','W2','W3','W4','W5','W6'],nowep:'Fists',newslimit:50,tablepre:'bra_',
  wthinfo:{1:'Drizzle',2:'Snow'},typeinfo:['Human','Student','Agent'],cskills:{foo:{name:'Strike'},2:{name:'Copy'}},
  plsinfo:{1:'Ferry',2:'Grove'},hplsinfo:{3:{45:'Island'}},exdmginf:{1:'Poison'},lwinfo:{}}
const rows=[]
function add(news,opts={}){
  const n=rows.length
  const base={news,time:1712279192+n*33019,routes:true,a:'Alpha',b:'Bravo',c:'Cedar',d:'Delta',e:'Echo'}
  if(news.startsWith('death'))Object.assign(base,{a:'9|Alpha',b:'1',c:'8|Cedar',e:n%2?'Last words':''})
  if(['death11','death32','inf','fsmove','keyuu','mercmove1'].includes(news))base.c='1'
  if(['death28','dissociation_p1','gpost','c25_hide','c25_trip'].includes(news))base.d='2'
  if(['newroomgame','newgame','gameover','roomgameover','syswthchg'].includes(news))base.a='1'
  if(['wthchange','csl_wthchange','inssk_foo','inssk_failed','hongmu_retreat','yinchui_bomb'].includes(news))base.b='2'
  if(news==='addarea')Object.assign(base,{a:'1_2_45',b:'1'})
  rows.push({...base,...opts})
}
for(const k of kinds)add(k)
for(const k of ['death26','death27'])add(k,{c:'',e:''})
for(const a of ['20','30','40','50'])add('sysgschg',{a})
for(const a of ['','⟦n00224⟧'])add('yinchui_bomb',{a,b:'45'})
for(const a of ['⟦n00024⟧','⟦n00239⟧'])add('evonpc',{a})
add('syshackchg',{a:'0'})
add('secphase',{routes:false})
add('dissociation_enter',{b:'true',a:''})
add('hongmu_retreat',{b:'99'})
add('jiaotou_challenge',{a:''})
for(const d of ['0','-4'])add('dissociation_p1',{d})
add('c25_hide',{a:'Alpha & <b>Beta</b>',b:'Bravo',c:'Snack'})
const names=JSON.parse(readFileSync('resources/names/zh-Hans/actors.json','utf8'))
const input=JSON.stringify({rows,globals}).replace(/⟦(n\d+)⟧/g,(_,id)=>names[id])
const ref=spawnSync(process.env.DTS_PHP??'php',['-d','short_open_tag=1','tests/reference/news.php'],
  {encoding:'utf8',input,maxBuffer:16000000})
if(ref.status!==0||ref.error)throw ref.error??Error(ref.stderr.slice(0,480)+' '+ref.stdout.slice(0,180))
const {report,warnings}=JSON.parse(ref.stdout)
let current,routes=true
const catalog=new Catalog('.')
const db={
  query(sql){assert.ok(sql.startsWith('SELECT * FROM bra_newsinfo '));return 1},
  fetch_array(){const result=current;current=false;return result}
}
const c=new RuleContext({modules,strict:true,seed:4,budget:2000000,
  constants:{IN_GAME:true,GAME_ROOT:'/',CURSCRIPT:'news'},
  globals:{...Object.fromEntries(Object.entries(globals).map(([k,v])=>[k,R.from(v)])),db},
  overrides:{
    parse_nameinfo_desc:x=>'<b>'+x+'</b>',titles_get_desc:x=>'<i>'+x+'</i>',
    ending_routes_enabled:()=>routes,ruleset_format_news_hook:k=>k==='room_test'?'<li>Room hook<br>':null
  }})
c.include('include/news.func.php',c.globals,true)
const visible=s=>s.replace(/<[^>]+>/g,'').trim()
const differences=[],results=[],badEnglish=[]
for(const [i,row] of rows.entries()){
  routes=row.routes
  current=R.from(row)
  const raw=c.f.nparse_news()
  const [zh,tw,en]=['zh-Hans','zh-Hant','en'].map(lang=>catalog.render(raw,lang))
  const expected=visible(report[i]),actual=visible(zh)
  if(expected!==actual)differences.push({i,key:row.news,expected,actual})
  for(const s of [zh,tw,en]){
    assert.doesNotMatch(s,/[⟪⟫⟦⟧⟬⟭]/u)
    assert.equal(s.split('<span').length,s.split('</span>').length,row.news)
  }
  if(/\p{Script=Han}/u.test(en))badEnglish.push(row.news)
  results.push({i,key:row.news,expected,actual,tw:visible(tw),en:visible(en),raw})
}
if(process.env.DTS_NEWS_DEBUG)writeFileSync('.work/report/news.json',JSON.stringify({results,differences,warnings}))
console.log({branches:kinds.size,cases:rows.length,differences:differences.length,badEnglish,warnings})
if(differences.length)console.log(differences.slice(0,4))
assert.equal(differences.length,0)
assert.deepEqual(badEnglish,[])
assert.deepEqual(Object.keys(warnings),[])
