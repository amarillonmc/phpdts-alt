// Compare BUFFALO and the four local event tables. No player data or
// network service is used. Draw order is checked even for empty locations.
import assert from 'node:assert/strict'
import {spawnSync} from 'node:child_process'
import {mkdtempSync,mkdirSync,writeFileSync,unlinkSync,rmdirSync} from 'node:fs'
import {tmpdir} from 'node:os'
import path from 'node:path'
import {RuleContext} from '../../packages/engine/context.mjs'
import {RuleDatabase} from '../../packages/engine/database.mjs'
import * as R from '../../packages/engine/values.mjs'
import {modules} from '../../packages/rules/modules.mjs'
import {Catalog} from '../../apps/server/catalog.ts'

const catalog=new Catalog('.')
const plain=s=>s.replace(/<[^>]*?>/g,'').replace(/\s+/g,'')
const root=mkdtempSync(path.join(tmpdir(),'buffalo-location-'))
const shims=['include/state.func.php','include/system.func.php','include/game/title_battle.func.php']
const levels=[0,39,40,45,46,70,71,120,121,499,500,999,1000,4999,5000,5001]
const input=[]
const add=(pls,rp,kills,game,other,route)=>{
  const i=input.length
  const p={name:'Alfa',hp:[441,13,105,1,688][i%5],mhp:691,sp:125,msp:393,inf:['','af','h','bwu','f','hbafipe'][i%6],
    arhs:i%3,art:i%7?'':'Untainted Glory',money:1251,rage:15,wp:101,wk:91,wg:62,wc:35,wd:94,wf:50,
    killnum:kills,rp,pls,state:0}
  input.push([5993+763*i,p,game,other,route,i%2])
}
for(let place=0;place<35;place++)for(let i=0;i<64;i++)
  add(place,levels[i%16],i%3,i%9===1?50:20,[null,0,45][i%3],i%7===1)
for(const place of [26,33])for(const rp of levels)for(const state of [20,50])for(const kills of [0,2])
  for(let n=0;n<26;n++)add(place,rp,kills,state,null,true)
for(let i=0;i<640;i++)add(21,121,1,20,null,true)
const differences=[],texts=[],events=new Map(),variants=new Set()
const totals={cases:0,locations:35,specialists:0,helmets:0,dead:{},news:0,teleports:0}
try{
  mkdirSync(path.join(root,'include','game'),{recursive:true})
  for(const name of shims)writeFileSync(path.join(root,name),'')
  for(const folder of ['BUFFALO','ACBRA_2009','ACDTS_2011','ACDTS_298SP4','ACDTS_298SP4_AR']){
    const cases=folder==='BUFFALO'?input:folder==='ACBRA_2009'||folder==='ACDTS_2011'?input.slice(0,2240):input.filter(([seed,p])=>p.pls!==33||seed%5===1)
    const php=spawnSync(process.env.DTS_PHP??'php',['-d','short_open_tag=1','-d','error_reporting=1',path.resolve('tests/reference/locations.php'),root,folder],
      {cwd:'.work/base',input:JSON.stringify(cases),encoding:'utf8',maxBuffer:24_000_000})
    if(php.error)throw php.error
    assert.equal(php.status,0,(php.stderr+php.stdout.slice(-465)).slice(-510))
    assert.equal(php.stderr,'')
    const expected=php.stdout.trim().split('\n').map(line=>JSON.parse(line))
    assert.equal(expected.length,cases.length)
    let rows,effects,ending
    const db=new RuleDatabase({has:name=>name==='bra_players',read:()=>rows})
    const overrides={ending_routes_enabled:()=>ending,
      rpup_rev:(ref,n)=>{effects.push(['rp',n]);R.value(ref).rp+=n},
      title_helmet_block:ref=>{effects.push(['helmet']);return R.value(ref).arhs>1},
      death:why=>{effects.push(['death',why]);c.globals.state=13},
      addnews:(...args)=>effects.push(['news',args]),save_gameinfo:()=>effects.push(['save'])}
    const c=new RuleContext({modules,strict:true,seed:1,budget:16000000,
      extensions:new Map(shims.map(file=>[file,()=>true])),overrides,
      constants:{IN_GAME:true,CURSCRIPT:'command',GAME_ROOT:'/'}})
    const g=c.globals
    const area=Array.from({length:35},(_,i)=>i)
    Object.assign(g,{now:591010,tablepre:'bra_',db,areanum:7,arealist:R.from(area),plsinfo:R.from(area.map(i=>'P'+i)),
      infwords:R.from({h:'head',b:'chest',a:'arm',f:'foot'})})
    c.include((folder==='BUFFALO'?'':'gamedata/ruleset/'+folder+'/')+'include/game/event.func.php')
    for(const [index,[seed,p,gamestate,alive,routes,hack]] of cases.entries()){
      c.reseed(seed)
      rows=alive==null?[]:[{pid:19,hp:alive}]
      effects=[];ending=routes
      Object.assign(g,{gamestate,hack,log:'',alivenum:8,deathnum:4,mode:'command'})
      g.pdata=R.from({...p,art:p.art?'⟦i00402⟧':''})
      R.extract(g,g.pdata,c.constant('EXTR_REFS'))
      const flag=c.f.event()
      const current=JSON.parse(JSON.stringify(R.plain(g.pdata)))
      delete current.art
      const result=[current,flag,g.mode,g.alivenum,g.deathnum,effects,c.f.mt_rand(0,999999)]
      const row=expected[index]
      const raw=row.pop()
      totals.cases++
      if(p.pls!==current.pls)totals.teleports++
      if(p.wk!==current.wk)totals.specialists++
      for(const [type,tag] of effects){
        if(type==='death')totals.dead[tag]=(totals.dead[tag]??0)+1
        if(type==='news')totals.news++
        if(type==='helmet')totals.helmets++
      }
      if(differences.length<4)try{assert.deepEqual(result,row)}
      catch(e){differences.push([folder,index,seed,p.pls,e.message.slice(0,520)])}
      variants.add(folder+':'+p.pls+':'+flag)
      if(!events.has(g.log)){
        const words=['zh-Hans','zh-Hant','en'].map(lang=>plain(catalog.render(g.log,lang)))
        assert.doesNotMatch(words.join(''),/[⟬⟦⟪]/u)
        assert.doesNotMatch(words[2],/\p{Script=Han}/u)
        const line=catalog.render(g.log,'en').replace(/<[^>]*?>/g,'')
        assert.doesNotMatch(line,/\byou you\b|\btake\d|\bpool Spent\b|\bpcs 1\b|, You take/i)
        if(process.env.DTS_EVENT_LINES&&g.log)console.log(folder+' '+p.pls+' '+catalog.render(g.log,'en')
          .replace(/<br\s*\/?>/gi,' | ').replace(/<[^>]*?>/g,'').trim())
        events.set(g.log,words[0])
      }
      if(events.get(g.log)!==plain(raw)&&texts.length<4)texts.push([folder,index,p.pls,plain(raw).slice(-121),events.get(g.log).slice(-121)])
    }
  }
}finally{
  for(const file of shims)unlinkSync(path.join(root,file))
  for(const dir of ['include/game','include','.'])rmdirSync(path.join(root,dir))
}
console.log({...totals,stories:events.size,branches:variants.size})
assert.deepEqual(differences,[])
assert.deepEqual(texts,[])
assert.ok(totals.specialists&&totals.teleports&&totals.helmets&&totals.news)
for(const reason of ['gradius','event','kagari1','kagari2','kagari3'])assert.ok(totals.dead[reason])
