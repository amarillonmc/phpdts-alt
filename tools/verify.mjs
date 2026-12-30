// Verification only. It never uses the live server configuration and never
// regenerates source, editable game settings, or translations.
import fs from 'node:fs'
import path from 'node:path'
import os from 'node:os'
import {randomBytes} from 'node:crypto'
import {spawn} from 'node:child_process'
import {fileURLToPath} from 'node:url'
import assert from 'node:assert/strict'

const root=fileURLToPath(new URL('../',import.meta.url))
process.chdir(root)
const options=new Set(process.argv.slice(2))
if(!options.size)options.add('--core')
const flags=['--core','--source','--database','--browser','--packages','--all']
for(const arg of options)if(!flags.includes(arg))throw Error('Usage: node tools/verify.mjs ['+flags.join(' ')+']')
const active=flag=>options.has('--all')||options.has('--'+flag)
const filter=process.env.DTS_CASE?new RegExp(process.env.DTS_CASE,'i'):null
const work=path.resolve('.work/report'),shots=path.join(work,'browser')
fs.mkdirSync(work,{recursive:true})
const scratch=fs.mkdtempSync(path.join(os.tmpdir(),'buffalo-check-'))
const log=(...args)=>{if(process.env.DTS_VERBOSE)console.log(...args)}
const results=[]
const thisRun=path.join(work,'verify-'+[...options].map(v=>v.slice(2)).join('-')+'.json')
async function step(name,fn,force=false){
  if(filter&&!force&&!filter.test(name))return
  const started=performance.now()
  console.log('RUN',name)
  try{
    await fn()
    const ms=Math.round(performance.now()-started)
    results.push({name,ms,ok:true})
    console.log('OK',name,ms+'ms')
  }catch(error){
    results.push({name,ok:false})
    throw error
  }finally{fs.writeFileSync(thisRun,JSON.stringify(results,null,2)+'\n')}
}
function execute(bin,args){
  return new Promise((ok,fail)=>{
    const child=spawn(bin,args,{stdio:'inherit',windowsHide:true})
    child.once('error',fail)
    child.once('exit',(status,signal)=>{
      if(status===0)ok()
      else fail(Error((args[0]??bin)+' exited with '+(signal??status)))
    })
  })
}
const node=(...args)=>execute(process.execPath,args)
const test=async(file)=>import(new URL('../tests/'+file+'.mjs',import.meta.url))

// All game connections are directed to newly created random databases. Only
// after CREATE succeeds is the corresponding temporary database dropped.
async function isolated(run){
  const filename=process.env.DTS_TEST_PG_FILE
  if(!filename)throw Error('Set DTS_TEST_PG_FILE to a test PostgreSQL connection file. See docs/verification.md.')
  const setting=JSON.parse(fs.readFileSync(filename,'utf8').replace(/^\uFEFF/,''))
  const {default:pg}=await import('pg')
  const client=new pg.Client(setting)
  const name='buffalo_verify_'+randomBytes(12).toString('hex')
  await client.connect()
  try{
    await client.query('CREATE DATABASE '+name+" TEMPLATE template0 ENCODING 'UTF8'")
    try{return await run({...setting,database:name})}
    finally{await client.query('DROP DATABASE '+name)}
  }finally{await client.end()}
}
async function core(){
  await step('typescript',()=>node('node_modules/typescript/bin/tsc','--noEmit'))
  await step('vue',()=>node('node_modules/vue-tsc/bin/vue-tsc.js','--noEmit'))
  await step('units',()=>node('node_modules/vitest/vitest.mjs','run','--maxWorkers=2'))
  const fixtures={
    'resources':'resourcesFixture','skills':'skillFixture','tooltips':'tooltipFixture',
    'guide':'guideFixture','search':'searchFixture','card-guide':'cardGuideFixture',
    'fragments':'fragmentDraw','ending-stories':'endingStories','another-text':'anotherFixture',
    'lift-text':'liftText','flash':'flashFixture','laika':'laika','raid-text':'raidText'
  }
  for(const [file,fn] of Object.entries(fixtures)){
    await step('core/'+file,async()=>{
      const sandbox=file==='decoupling-sandbox'
      const entry=(await test('integration/'+(sandbox?'decoupling':file)))[fn]
      const info=await entry()
      log(file,info)
    })
  }
}
async function source(){
  const php=process.env.DTS_PHP||'php'
  const snapshot=process.env.DTS_SOURCE||'../phpdts'
  await step('source/snapshot',async()=>{
    await node('tools/port/snapshot.mjs',snapshot)
    fs.mkdirSync('.work/base/gamedata/templates',{recursive:true})
  },true)
  await step('source/regressions',async()=>{
    await execute(php,['-d','short_open_tag=1','tools/port/templates.php'])
    await node('--max-old-space-size=6144','tools/port/convert.mjs','--check')
    await node('--max-old-space-size=6144','tools/port/regressions.mjs')
    await node('tools/port/check-regressions.mjs')
    const rows=JSON.parse(fs.readFileSync('.work/report/all.json','utf8'))
    assert.equal(rows.filter(row=>row.status==='ran').length,67)
    assert.equal(rows.filter(row=>row.status==='helper').length,4)
  })
  for(const name of ['objects','recipes','elements','gifts','fishing','combat','news','mix-events'])
    await step('source/'+name,()=>node('tests/reference/'+name+'.mjs'))
  await step('source/build',async()=>log((await test('reference/build')).renderFixture(log)))
}
async function postgres(){
  for(const key of ['true','standard','assist','dark']){
    await step('database/lock-release-'+key,()=>isolated(async database=>{
      const {testLockRelease}=await test('integration/lock-release')
      log('lock-release',await testLockRelease(database,key,log))
    }))
  }
  const fixtures={
    office:'officeFixture',translations:'translationFixture',achievements:'achievementFixture',
    'entry-titles':'testTitleItems',armor:'testArmor',locations:'testLocations',rooms:'roomFixture',
    'lift-trades':'liftTrades',gifts:'testGifts',fishing:'testFishing',duels:'testDuels',minions:'testMinions',rose:'testRose',songs:'testSongs',
    decoupling:'testDecoupling','decoupling-sandbox':'testDecoupling'
  }
  for(const [file,fn] of Object.entries(fixtures)){
    await step('database/'+file,()=>isolated(async database=>{
      const sandbox=file==='decoupling-sandbox'
      const entry=(await test('integration/'+(sandbox?'decoupling':file)))[fn]
      const args=file.startsWith('decoupling')?[log,sandbox]:['rose','songs'].includes(file)?[log]:['office','translations'].includes(file)?[scratch]:[]
      const info=await entry(database,...args)
      log(file,info)
    }))
  }
}
async function browser(){
  fs.mkdirSync(shots,{recursive:true})
  const {temporaryServer}=await test('browser/server')
  const common={executablePath:process.env.DTS_BROWSER||undefined,shots,log}
  const fixtures={
    entry:['inspectEntry'],guide:['inspectGuide'],studio:['inspectStudio'],cards:['inspectCards','seedCards'],
    album:['inspectAlbum','seedAlbum'],build:['inspectCity','seedCity'],office:['inspectOffice']
  }
  for(const [file,[fn,seed]] of Object.entries(fixtures)){
    await step('browser/'+file,()=>isolated(async database=>{
      const module=await test('browser/'+file)
      const admin=file==='office'
      await temporaryServer({database,scratch,copyFiles:admin,seed:module[seed],username:admin?'Operator':'Player'},
        info=>module[fn]({...info,...common,editFixtures:admin}))
    }))
  }
  const rooms=await test('browser/rooms')
  const tests={ANOTHER:rooms.anotherUI,ELEVATOR:rooms.liftUI}
  for(const [mode,exercise] of Object.entries(tests)){
    await step('browser/'+mode,()=>isolated(database=>temporaryServer({database,scratch,copyFiles:false},
      info=>rooms.inspectRoom({...info,...common,mode,exercise}))))
  }
  await step('browser/songs',()=>isolated(async database=>{
    const {songPanel}=await test('browser/songs')
    await songPanel({database,scratch,...common})
  }))
  await step('browser/ELEVATOR-rule',()=>isolated(async database=>{
    const {ruleStop}=await test('browser/anomaly')
    await ruleStop({database,scratch,...common})
  }))
  await step('browser/translations',async()=>{
    const {review}=await import('./locale/review.mjs')
    await review()
    const result=await (await test('browser/translations')).inspectTranslations(common)
    log(result)
  })
}
async function packages(){
  const version=JSON.parse(fs.readFileSync('package.json','utf8')).version
  const {inspectPackage,exercisePackage}=await test('release/package')
  for(const [suffix,host] of [['windows-server-x64.zip','win32'],['baota-linux-x64.tar.gz','linux']]){
    await step('packages/'+host,async()=>{
      const p=await inspectPackage('artifacts/BUFFALO-'+version+'-'+suffix,scratch)
      const local=host!==process.platform
      if(local)console.log('Testing the extracted application with the host runtime on',process.platform)
      await isolated(db=>exercisePackage(p,db,{useLocalNode:local}))
    })
  }
}
try{
  if(active('core'))await core()
  if(active('source'))await source()
  if(active('database'))await postgres()
  if(active('browser'))await browser()
  if(active('packages'))await packages()
  if(!results.some(r=>r.name!=='source/snapshot'))throw Error('No matching tests.')
  console.log(results.length,'checks passed',path.relative(root,thisRun))
}finally{
  fs.rmSync(scratch,{recursive:true,force:true})
}
