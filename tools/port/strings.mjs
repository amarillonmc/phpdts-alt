import {dir, files, parse, walk, read} from './files.mjs'
import fs from 'node:fs'
import path from 'node:path'
const han=/[\p{Script=Han}]/u
const seen=new Map()
function add(zh,type,file,line){
  if(!han.test(zh))return
  const p=seen.get(zh)
  if(p){
    p.count++
    if(!p.types.includes(type))p.types.push(type)
    return
  }
  seen.set(zh,{zh,count:1,types:[type],file,line})
}
function phrase(s,type,file,line){
  if(typeof s!=='string'||!han.test(s))return
  s=s.replace(/<!--[^]*?-->/g,'').replace(/\/\*[^]*?\*\//g,'')
  if(s.length<160 && !/[<>\\\n]/.test(s)) add(s.trim(),type,file,line)
  for(const [a] of s.matchAll(/[\p{Script=Han}々ー・「」『』，。？！：、；“”《》【】（）…～—￥×％]+/gu)){
    if(a.length<280)add(a,type,file,line)
    for(const [b] of a.matchAll(/\p{Script=Han}+/gu))add(b,type,file,line)
  }
}
for(const {file,t,csv} of files()){
  if(csv){
    t.split('\n').forEach((row,i)=>{
      row=row.trim()
      if(!row||row.startsWith('//')||row.startsWith('#'))return
      for(const field of row.split(/[,\t]/g))phrase(field,'table',file,i+1)
    })
  }else if(han.test(t)){
    walk(parse(t,file),n=>{
      const line=n.loc.start.line
      if(n.kind==='string'||n.kind==='inline'||n.kind==='nowdoc'){
        const type=file.includes('templates/')?'ui':file.startsWith('gamedata/')?'data':'rule'
        phrase(n.value,type,file,line)
      }
    })
  }
}
for(const f of fs.readdirSync(dir,{recursive:true})){
  const file=f.replaceAll('\\','/')
  if(!/\.(js|css)$/.test(file)||/\.min\.|^install\/|^devtools\//.test(file))continue
  const t=read(file)
  if(!han.test(t))continue
  for(const [i,l] of t.split('\n').entries()){
    if(/^\s*(\/\/|\*|\/\*)/.test(l))continue
    for(const a of l.matchAll(/(["'`])((?:\\.|(?!\1).)+)\1/g))phrase(a[2],'client',file,i+1)
  }
}
const result=[...seen.values()].sort((a,b)=>b.count-a.count)
console.log(result.length,result.reduce((s,x)=>s+x.zh.length,0),result.slice(0,20).map(x=>x.zh))
fs.mkdirSync('.work/report',{recursive:true})
fs.writeFileSync('.work/report/strings.json',JSON.stringify(result))
