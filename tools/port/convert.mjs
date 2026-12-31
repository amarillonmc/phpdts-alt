// Static migration tool for developers. The deployed service imports the emitted modules directly.
import {files,parse,walk} from './files.mjs'
import {localize,saveMessages} from './messages.mjs'
import {identify} from './identity.mjs'
import {adapt} from './adapt.mjs'
import {Symbols,Emitter} from './emitter.mjs'
import {dataTables,writeTables} from './gamedata.mjs'
import fs from 'node:fs'
import path from 'node:path'
import vm from 'node:vm'
const out='packages/rules'
const opts=process.argv.slice(2)
const filter=opts.find(s=>!s.startsWith('--'))
const symbols=new Symbols(),log=[],inputs=[],manifest={},resources={},seen=new Set()
function write(name,txt){
  if(opts.includes('--check'))return
  const dirname=path.dirname(name)
  if(!seen.has(dirname)){fs.mkdirSync(dirname,{recursive:true});seen.add(dirname)}
  if(fs.existsSync(name)&&fs.readFileSync(name,'utf8')===txt)return
  fs.writeFileSync(name,txt)
}
function collection(file,t){
  let ast=localize(identify(parse(t,file),file,t),file,t)
  symbols.collect(ast,file)
  inputs.push({ast,file,t})
}
for(let {file,t,csv} of files()){
 try{
   if(csv) {resources[file]=t;continue}
   collection(file,t)
 }catch(e){ log.push([file,e.message]) }
}
let count=0
const library=new Map()
for(let {ast,file,t} of inputs){
  let rel=file.replace(/\.php$/,'.mjs')
  manifest[file]=rel
  if(filter&&!file.includes(filter))continue
  try{
    const tables=dataTables(file,ast,library)
    let code=new Emitter(file,t,ast,symbols,{includeLines:opts.includes('--lines'),tables}).module()
    code=adapt(file,code)
    if(/\b(?:R|c)\.undefined\(/.test(code))throw Error('Missing function name')
    try {
      new vm.Script(code.replace(/^import (?:\* as R|\{[\w ,]+\}) from "[^"\n]+"\r?\n/gm,'').replace('export default',''),{filename:file})
    }catch(e){
      fs.mkdirSync('.work/report/errors',{recursive:true})
      fs.writeFileSync('.work/report/errors/'+file.replaceAll('/','__')+'.mjs',code)
      throw Error(e.stack.split('\n').slice(0,5).map(s=>s.slice(0,200)).join('\n'))
    }
    write(path.join(out,rel),code)
    count++
  }catch(e){log.push([file,e.message.slice(0,480)])}
}
const unknown=[...symbols.calls].filter(name=>!symbols.names.has(name)).sort()
fs.mkdirSync('.work/report',{recursive:true})
fs.writeFileSync('.work/report/conversion.json',JSON.stringify({count,resources:Object.keys(resources),log,unknown,defined:[...symbols.declarations]},null,2))
console.log({modules:count,csv:Object.keys(resources).length,issues:log.length,builtins:unknown.length,functions:symbols.names.size})
if(log.length){console.log(log.slice(0,12));process.exitCode=1}
else if(!filter) {
 if(opts.includes('--check'))writeTables(library,false,true)
 else {writeTables(library,opts.includes('--refresh-resources')||opts.find(o=>o.startsWith('--refresh-table='))?.split('=')[1]);saveMessages()}
 const entries=Object.entries(manifest)
 let index=entries.map(([,rel],i)=>'import page'+i+' from '+JSON.stringify('./'+rel)).join('\n')
 index+='\nexport const modules = new Map([\n'+entries.map(([key],i)=>'  ['+JSON.stringify(key)+', page'+i+']').join(',\n')+'\n])\n'
 write(out+'/modules.mjs',index)
}
