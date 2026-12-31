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
    'references':'references','resources':'resourcesFixture','skills':'skillFixture','tooltips':'tooltipFixture',
    'guide':'guideFixture','search':'searchFixture','card-guide':'cardGuideFixture',
    'fragments':'fragmentDraw','ending-stories':'endingStories','another-text':'anotherFixture',
    'lift-text':'liftText','flash':'flashFixture','laika':'laika','raid-text':'raidText','raid-materials':'raidMaterials','heritage':'heritage'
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
  for(const name of ['objects','recipes','elements','gifts','fishing','supplies','arrows','dice','novelties','embers','dragon','locations','lift-calls','blessings','boons','combat','wounds','impact','pressure','vault','skies','responders','sleep','bosses','news','mix-events','fortune','retro','pools'])
    await step('source/'+name,()=>node('tests/reference/'+name+'.mjs'))
  await step('source/build',async()=>log((await test('reference/build')).renderFixture(log)))
}
async function postgres(){
  for(const name of ['machines','shutdown'])await step('database/'+name,()=>isolated(async database=>{
    const route=(await test('integration/machines'))[name]
    log(name,await route(database,log))
  }))
  for(const key of ['true','standard','assist','dark']){
    await step('database/lock-release-'+key,()=>isolated(async database=>{
      const {testLockRelease}=await test('integration/lock-release')
      log('lock-release',await testLockRelease(database,key,log))
    }))
  }
  for(const hard of [false,true]){
    const name=hard?'flash-trial':'flash-journey'
    await step('database/'+name,()=>isolated(async database=>{
      const {flashJourney}=await test('integration/flash-journey')
      log(name,await flashJourney(database,log,hard))
    }))
  }
  for(const real of [false,true]){
    const name=real?'sendo-real':'sendo-phantom'
    await step('database/'+name,()=>isolated(async database=>{
      const {sendoRun}=await test('integration/sendo-run')
      log(name,await sendoRun(database,log,real))
    }))
  }
  for(const [name,route] of [['lift-dream','dream'],['lift-up','up'],['lift-down','down']]){
    await step('database/'+name,()=>isolated(async database=>{
      const {liftRun}=await test('integration/lift-run')
      log(name,await liftRun(database,log,route))
    }))
  }
  for(const mode of ['ACBRA_2009','ACDTS_2011','ACDTS_298SP4','ACDTS_298SP4_AR','YELLOWKNIFE']){
    await step('database/history-'+mode,()=>isolated(async database=>{
      const {historyRun}=await test('integration/history-run')
      log(mode,await historyRun(database,mode,log))
    }))
  }
  await step('database/city-run',()=>isolated(async database=>{
    const {cityRun}=await test('integration/city-run')
    log('city-run',await cityRun(database,log))
  }))
  await step('database/rainbow-run',()=>isolated(async database=>{
    const {releaseRun}=await test('integration/regular-run')
    log('rainbow-run',await releaseRun(database,log,true))
  }))
  const fixtures={
    store:'persistence',drain:'drain',replay:'replay','room-archive':'roomArchive','card-replay':'cardReplay','card-duel':'cardDuel','recipe-chain':'recipeChain',choices:'choices',talents:'talents',daily:'dailyBoard',nametags:'nametags',navigation:'navigation',hunt:'hunt',lineages:'lineages',hazards:'hazards',farewell:'farewell',commissions:'commissions',market:'market',elements:'elements',terminal:'terminal',clients:'clients',bots:'bots',office:'officeFixture',translations:'translationFixture',achievements:'achievementFixture',
    'entry-titles':'testTitleItems',armor:'testArmor',locations:'testLocations',sightings:'sightings',rooms:'roomFixture',lobby:'lobby',
    'lift-trades':'liftTrades','lift-floors':'liftFloors','lift-rescue':'liftRescue','flash-recovery':'flashRecovery','flash-endings':'flashEndings','another-run':'anotherRun',gifts:'testGifts',fishing:'testFishing',duels:'testDuels','duel-flow':'duelFlow','impact-flow':'impactFlow',dimension:'dimensionVault',pouch:'pouchSkills',sleep:'sleepAndCare','first-aid':'firstAid',idle:'idleMatch',polyhedron:'polyhedron',wagers:'wagers',buttons:'buttons',orbs:'orbs',party:'party',mods:'mods',rivals:'rivals',traits:'traits',backpack:'backpack',archery:'archery',dice:'rollDice',novelties:'novelties',loot:'loot',encounters:'encounters',wards:'wards',consumables:'consumables',gunnery:'gunnery',teammates:'teammates',minions:'testMinions',rose:'testRose',songs:'testSongs',performances:'performances',platforms:'platforms',commands:'testCommands',chat:'testChat',odds:'testOdds',courier:'testCourier',axiom:'axiom','star-price':'starPrice','kill-price':'killPrice','axiom-run':'axiomRun','regular-run':'releaseRun','union-run':'unionRun','raid-run':'raidRun','raid-seal':'raidSeal','raid-bird':'raidBird',vanity:'vanity','skill-forms':'skillForms',assistance:'assistance',golems:'golems',fireseeds:'testFireseeds',
    decoupling:'testDecoupling','decoupling-sandbox':'testDecoupling'
  }
  for(const [file,fn] of Object.entries(fixtures)){
    await step('database/'+file,()=>isolated(async database=>{
      const sandbox=file==='decoupling-sandbox'
      const entry=(await test('integration/'+(sandbox?'decoupling':file)))[fn]
      const args=file.startsWith('decoupling')?[log,sandbox]:['duels','lift-trades','lift-floors','lift-rescue'].includes(file)?[{log}]:['store','replay','room-archive','rooms','card-replay','card-duel','recipe-chain','choices','talents','daily','nametags','navigation','hunt','sightings','lineages','hazards','farewell','commissions','market','lobby','elements','terminal','clients','bots','duel-flow','impact-flow','dimension','pouch','sleep','first-aid','idle','polyhedron','wagers','buttons','orbs','party','flash-recovery','flash-endings','another-run','mods','armor','rivals','traits','backpack','archery','dice','novelties','loot','encounters','wards','consumables','gunnery','teammates','rose','songs','performances','platforms','commands','chat','odds','courier','axiom','star-price','kill-price','axiom-run','regular-run','union-run','raid-run','raid-seal','raid-bird','vanity','skill-forms','assistance','golems','fireseeds'].includes(file)?[log]:['office','translations'].includes(file)?[scratch]:[]
      const info=await entry(database,...args)
      log(file,info)
    }))
  }
}
async function browser(){
  fs.mkdirSync(shots,{recursive:true})
  const {temporaryServer}=await test('browser/server')
  const common={executablePath:process.env.DTS_BROWSER||undefined,shots,log}
  await step('browser/audio',()=>isolated(async database=>{
    const {inspectAudio}=await test('browser/audio')
    await inspectAudio({database,scratch,...common})
  }))
  const fixtures={
    welcome:['inspectWelcome'],entry:['inspectEntry'],drops:['inspectDrops'],field:['inspectField'],guide:['inspectGuide'],studio:['inspectStudio'],cards:['inspectCards','seedCards'],
    album:['inspectAlbum','seedAlbum'],build:['inspectCity','seedCity'],office:['inspectOffice']
  }
  for(const [file,[fn,seed]] of Object.entries(fixtures)){
    await step('browser/'+file,()=>isolated(async database=>{
      const module=await test('browser/'+file)
      const admin=file==='office'
      await temporaryServer({database,scratch,copyFiles:admin,bots:admin,seed:module[seed],username:admin?'Operator':'Player'},
        info=>module[fn]({...info,...common,editFixtures:admin}))
    }))
  }
  await step('browser/lobby',()=>isolated(async database=>{
    const {lobby}=await test('browser/lobby')
    await lobby({database,scratch,...common})
  }))
  await step('browser/table',()=>isolated(async database=>{
    const {liveTable}=await test('browser/table')
    await liveTable({database,scratch,...common})
  }))
  const rooms=await test('browser/rooms')
  const tests={ANOTHER:rooms.anotherUI,ELEVATOR:rooms.liftUI,FLASH:rooms.flashUI,LAIKAADVENT:rooms.storyUI,RAIDCAGEDBIRD:rooms.storyUI}
  for(const mode of ['ACBRA_2009','ACDTS_2011','ACDTS_298SP4','ACDTS_298SP4_AR','YELLOWKNIFE'])tests[mode]=rooms.storyUI
  for(const [mode,exercise] of Object.entries(tests)){
    await step('browser/'+mode,()=>isolated(database=>temporaryServer({database,scratch,copyFiles:false},
      info=>rooms.inspectRoom({...info,...common,mode,exercise}))))
  }
  for(const mode of ['LAIKAADVENT','RAIDCAGEDBIRD']){
    await step('browser/'+mode+'-events',()=>isolated(async database=>{
      const {storyState}=await test('browser/story-state')
      await storyState({database,scratch,mode,...common})
    }))
  }
  await step('browser/survivors',()=>isolated(async database=>{
    const {survivorPanel}=await test('browser/survivors')
    await survivorPanel({...common,database,scratch})
  }))
  await step('browser/mixing',()=>isolated(async database=>{
    const {mixingPanel}=await test('browser/mixing')
    await mixingPanel({database,scratch,...common})
  }))
  await step('browser/duel',()=>isolated(async database=>{
    const {duel}=await test('browser/duel')
    await duel({database,scratch,...common})
  }))
  await step('browser/encounter',()=>isolated(async database=>{
    const {fieldEncounter}=await test('browser/encounter')
    await fieldEncounter({database,scratch,...common})
  }))
  await step('browser/terminal',()=>isolated(async database=>{
    const {fieldTerminal}=await test('browser/terminal')
    await fieldTerminal({database,scratch,...common})
  }))
  await step('browser/market',()=>isolated(async database=>{
    const {marketPanel}=await test('browser/market')
    await marketPanel({database,scratch,...common})
  }))
  await step('browser/account',()=>isolated(async database=>{
    const {account}=await test('browser/account')
    await account({...common,database,scratch})
  }))
  await step('browser/community',()=>isolated(async database=>{
    const {community}=await test('browser/community')
    await community({...common,database,scratch})
  }))
  await step('browser/archive',()=>isolated(async database=>{
    const {archive}=await test('browser/archive')
    await archive({database,scratch,...common})
  }))
  await step('browser/chat',()=>isolated(async database=>{
    const {chatWindow}=await test('browser/chat')
    await chatWindow({...common,database,scratch})
  }))
  await step('browser/songs',()=>isolated(async database=>{
    const {songPanel}=await test('browser/songs')
    await songPanel({database,scratch,...common})
  }))
  await step('browser/classes',()=>isolated(async database=>{
    const {classPanels}=await test('browser/commands')
    await classPanels({database,scratch,...common})
  }))
  await step('browser/shortcuts',()=>isolated(async database=>{
    const {fieldShortcuts}=await test('browser/shortcuts')
    await fieldShortcuts({database,scratch,...common})
  }))
  for(const language of ['en','zh-Hant'])await step('browser/escape-'+language,()=>isolated(async database=>{
    const {escapeMatch}=await test('browser/escape')
    await escapeMatch({database,scratch,...common},language)
  }))
  await step('browser/backpack',()=>isolated(async database=>{
    const {packMenus}=await test('browser/backpack')
    await packMenus({database,scratch,...common})
  }))
  await step('browser/choices',()=>isolated(async database=>{
    const {choiceMenus}=await test('browser/choices')
    await choiceMenus({database,scratch,...common})
  }))
  await step('browser/traits',()=>isolated(async database=>{
    const {traitMenus}=await test('browser/traits')
    await traitMenus({database,scratch,...common})
  }))
  await step('browser/counters',()=>isolated(async database=>{
    const {counters}=await test('browser/counters')
    await counters({database,scratch,...common})
  }))
  await step('browser/hints',()=>isolated(async database=>{
    const {touchHints}=await test('browser/hints')
    await touchHints({database,scratch,...common})
  }))
  await step('browser/assists',()=>isolated(async database=>{
    const {assistPanel}=await test('browser/assists')
    await assistPanel({database,scratch,...common})
  }))
  await step('browser/play-draft',()=>isolated(async database=>{
    const {playDrafts}=await test('browser/play-draft')
    await playDrafts({database,scratch,...common})
  }))
  await step('browser/modify',()=>isolated(async database=>{
    const {modificationChoices}=await test('browser/modify')
    log('modify',await modificationChoices({database,scratch,...common}))
  }))
  await step('browser/fatal',()=>isolated(async database=>{
    const {deathAdvice}=await test('browser/fatal')
    await deathAdvice({database,scratch,...common})
  }))
  await step('browser/pouch',()=>isolated(async database=>{
    const {pouchMenus}=await test('browser/pouch')
    log('pouch',await pouchMenus({database,scratch,...common}))
  }))
  await step('browser/skills',()=>isolated(async database=>{
    const {activeSkills}=await test('browser/skills')
    await activeSkills({database,scratch,...common})
  }))
  await step('browser/teammates',()=>isolated(async database=>{
    const {transfers}=await test('browser/teammates')
    await transfers({database,scratch,...common})
  }))
  await step('browser/gunnery',()=>isolated(async database=>{
    const {gunChoice}=await test('browser/gunnery')
    await gunChoice({database,scratch,...common})
  }))
  await step('browser/fireseeds',()=>isolated(async database=>{
    const {manageFireseeds}=await test('browser/fireseeds')
    await manageFireseeds({database,scratch,...common})
  }))
  await step('browser/quest-panel',()=>isolated(async database=>{
    const {questPanel}=await test('browser/quest-panel')
    await questPanel({database,scratch,...common})
  }))
  await step('browser/ELEVATOR-vote',()=>isolated(async database=>{
    const {liftVote}=await test('browser/lift-vote')
    await liftVote({database,scratch,...common})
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
