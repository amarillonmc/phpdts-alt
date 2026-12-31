// Compare pre-authenticated, loopback-only fixtures. Never print the input
// config or copy credentials to reports. See docs/performance.md.
import fs from 'node:fs'
import path from 'node:path'
import {compare} from './browser.mjs'

const [inputFile,outputFile]=process.argv.slice(2)
if(!inputFile||!outputFile||path.resolve(inputFile)===path.resolve(outputFile)){
  throw Error('Usage: node tools/bench/measure.mjs private/local.json .work/report/performance.json')
}
if(fs.existsSync(outputFile))throw Error('Choose a new report filename.')
const {pages,rounds,sites,viewport}=JSON.parse(fs.readFileSync(inputFile,'utf8').replace(/^\uFEFF/,''))
const reads=new Set('index game map help itemhelp valid alive user_profile user news winner rank messages'.split(' '))
if(!Number.isInteger(rounds)||rounds<1||rounds>100)throw Error('Specify 1 to 100 rounds')
if(!Array.isArray(pages)||!pages.length||new Set(pages).size!==pages.length||!pages.every(p=>reads.has(p)))throw Error('Invalid page selection')
if(!Array.isArray(sites)||!sites.length||new Set(sites.map(s=>s.site)).size!==sites.length)throw Error('Name each target once')
for(const {site,origin,cookies} of sites){
  if(!/^[A-Za-z][A-Za-z0-9_-]{0,40}$/.test(site)||!/^http:\/\/127\.0\.0\.1:\d+$/.test(origin))throw Error('Use named local fixtures only')
  if(!cookies||typeof cookies!=='object'||!Object.values(cookies).every(value=>typeof value==='string'))throw Error('Supply a cookie map per local target')
}
if(viewport!=null&&(!Number.isInteger(viewport.width)||!Number.isInteger(viewport.height)||
  viewport.width<280||viewport.height<300||viewport.width>4000||viewport.height>4000))throw Error('Invalid viewport')
fs.mkdirSync(path.dirname(outputFile),{recursive:true})
const result=await compare({sites,rounds,pages,viewport:viewport&&{width:viewport.width,height:viewport.height},
  out:outputFile,executablePath:process.env.DTS_BROWSER||undefined})
const failures=result.samples.filter(s=>s.failed.length||s.problems.length).length
console.log(result.samples.length,'visits,',failures,'with browser problems')
if(failures)process.exitCode=1
