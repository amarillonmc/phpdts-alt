import {files,parse,walk} from './files.mjs'
import fs from 'node:fs'
const uses=[],contents=[],loc={},by={}
const han=/\p{Script=Han}/u
for(const {file,t,csv} of files()){
  if(csv)continue
  const ast=parse(t,file)
  const text=n=>!n?.loc?'':t.slice(n.loc.start.offset,n.loc.end.offset)
  const tags=new Map()
  walk(ast,(n,p,k)=>{
    tags.set(n,p)
    let id=''
    if(n.kind==='assign'&&n.right?.kind==='array'&&n.left.kind==='variable'&&typeof n.left.name==='string'){
      const other=new Set(),size=n.right.items.length
      walk(n.right,child=>{if(!['array','entry','string','number','boolean','nullkeyword','unary','identifier','name'].includes(child.kind))other.add(child.kind)})
      if(size>=2)contents.push([file,n.left.name,n.loc.start.line,size,text(n.right).length,[...other]])
    }
    const compare=n.kind==='bin'&&['==','===','!=','!==','<>','<','>','<=','>='].includes(n.type)
    if(compare&&han.test(text(n)))id='compare'
    if(n.kind==='switch'&&n.body?.children?.some(a=>han.test(text(a.test))))id='switch'
    if(n.kind==='call'&&/^(?:mb_|preg_|array_|str_)?(?:in_array|match|match_all|replace|str_contains|substr|count|search|has|key_exists|strpos|stripos|strstr|stristr|substr_count|strcmp|substr_compare|starts_with|ends_with|intersect|diff|filter)$/i.test(n.what?.name)&&han.test(text(n)))id=n.what.name
    if(n.kind==='offsetlookup'&&n.offset?.kind==='string'&&han.test(n.offset.value))id='key'
    if(id){
      let s=text(n)
      if(id==='switch')s=text(n.test)+':'+n.body.children.map(c=>text(c.test)).join(',')
      s=s.replace(/\s+/g,' ')
      const group=file.includes('/templates/')?'ui':file.startsWith('gamedata/cache/')?'data':'rule'
      uses.push({id,file,line:n.loc.start.line,source:s.slice(0,488),group})
      const f=by[group]??={}
      f[id]=(f[id]??0)+1
      if(group==='rule')loc[file]=(loc[file]??0)+1
    }
  })
}
fs.writeFileSync('.work/report/names.json',JSON.stringify({by,loc,uses,contents},null,1))
console.log(by,contents.length,Object.entries(loc).sort((a,b)=>b[1]-a[1]).slice(0,12))
