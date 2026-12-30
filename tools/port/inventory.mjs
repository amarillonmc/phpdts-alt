import {files,parse,walk} from './files.mjs'
import fs from 'node:fs'
const counts={},operators={},samples={},defs={},calls={},classes=[],issues=[],parsed=[],data=[],methods={}
const bump=(map,k)=>map[k]=1+(map[k]||0)
for(let {file,t,csv} of files(process.argv.includes('--tests'))){
 if(csv) {data.push(file);continue}
 try {
 let ast=parse(t,file)
 parsed.push(file)
 walk(ast,(n,p,k)=>{
 let kind=n.kind
 bump(counts,kind)
 if(['assign','bin','unary','cast','pre','post'].includes(kind))bump(operators,kind+' '+n.type+' '+(n.operator||''))
 let label=kind
 if(kind==='function') {
 let id=n.name.name.toLowerCase(),refs=n.arguments.map((x,i)=>x.byref?i:-1).filter(i=>i>=0)
 ;(defs[id]??=[]).push([file,n.loc.start.line,refs])
 }
 if(kind==='call') {
 if(n.what.kind==='name')bump(calls,n.what.name.toLowerCase())
 else{label+='_'+n.what.kind;if(n.what.kind==='propertylookup')bump(methods,n.what.offset.name)}
 }
 if(kind==='class')classes.push([file,n.name.name])
 let code=t.slice(n.loc.start.offset,n.loc.end.offset)
 if(!samples[label]&&code.length<570) samples[label]=[code,JSON.parse(JSON.stringify(n,(k,v)=>k==='loc'?undefined:v))]
 })
 }catch(e){issues.push([file,e.message])}
}
let unknown=Object.entries(calls).filter(([id])=>!defs[id.split('\\').at(-1)]).sort((a,b)=>b[1]-a[1])
fs.mkdirSync('.work/report',{recursive:true})
for(let [n,v] of Object.entries({unknown,methods,counts,operators,parsed,data,defs,samples,classes,issues}))fs.writeFileSync('.work/report/'+n+'.json',JSON.stringify(v,null,2))
console.log({counts,operators,unknown:unknown.length,parsed:parsed.length,classes:classes.slice(0,12),data:data.length,issues:issues.length},issues.slice(0,12),[...new Set(data.map(f=>f.split('/').at(-1)))])
