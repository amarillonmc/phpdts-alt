// Bootstrap any missing captions in an imported baseline. Existing translations
// are authoritative. Rebuilding the service does not touch the language packs.
import fs from 'node:fs'
import path from 'node:path'
import {Converter} from 'opencc-js'
const traditional=Converter({from:'cn',to:'tw'})
const read=(f,def)=>fs.existsSync(f)?JSON.parse(fs.readFileSync(f,'utf8').replace(/^\uFEFF/,'')):def
const write=(file,obj)=>{
  fs.mkdirSync(path.dirname(file),{recursive:true})
  const src=JSON.stringify(obj,null,2)+'\n'
  if(!fs.existsSync(file)||fs.readFileSync(file,'utf8')!==src)fs.writeFileSync(file,src)
}
const glossary=new Map(fs.readFileSync('docs/glossary.md','utf8').split('\n').filter(l=>/^\| [A-Z]\d\d /.test(l)).map(line=>{
  const [id,zh,hant,en,state,description]=line.split('|').slice(1,-1).map(s=>s.trim())
  return [zh,{id,hant,en,state,description}]
}))
const model=new Map()
if(fs.existsSync('.work/report/en-draft.jsonl'))for(const s of fs.readFileSync('.work/report/en-draft.jsonl','utf8').trim().split(/\r?\n/)){
  if(!s.endsWith(']'))continue
  const [k,v]=JSON.parse(s);model.set(k,v)
}
const human=read('tools/locale/core.json',{})
const re=/\p{Script=Han}/u
const punctuation={'『':'“','』':'”','（':' (','）':')','。':'.','，':', ','：':': ','！':'! ','？':'? ','、':', ','；':'. ','“':'“','”':'”','【':'[','】':']','《':'“','》':'”','「':'“','」':'”','…':'…','～':'~','—':'—'}
const strip=s=>s.trim().replace(/[\u0000-\u001f\x60\\<>{}⟪⟫⟦⟧]/g,'').replace(/['’]/g,'’').replace(/["]/g,'”').replace(/\s+/g,' ')
function fallback(s){
  if(human[s])return human[s]
  if(glossary.has(s))return glossary.get(s).en
  if(!re.test(s))return punctuation[s]?.trim()||s
  const translated=model.get(s)
  if(translated&&!re.test(translated)&&!/♪|http:|\bwww\.|^[-=:.!? ]+$|(\S{2,})\1\1\1/.test(translated)){
    let v=strip(translated)
    if(!/[。！!？?…]$/.test(s))v=v.replace(/\.$/,'')
    if(v)return v
  }
  if(/^[^\p{Script=Han}]|\P{Script=Han}$/u.test(s)){
    const parts=s.match(/^([^\p{Script=Han}]*)(.*?)([^\p{Script=Han}]*)$/u)
    if(parts&&parts[2]!==s){
      const convert=v=>v.replace(/[『』（）。，：！？、；“”【】《》「」…～—]/g,c=>punctuation[c]||c)
      const sub=fallback(parts[2])
      if(sub)return convert(parts[1])+sub+convert(parts[3])
    }
  }
  return ''
}
const groups=read('resources/traits.json').groups.map(name=>'names/'+name)
const entries=read('.work/report/messages.json')
const chunks=new Map(),origins=new Map()
for(const x of entries){
  const [type,section]=x.group.split('/')
  const long=section==='resources_1'||section==='fortune'||/^(?:help|itemhelp|mixhelp|clubskills_1|achievement_1|tooltip_1)$/.test(section)
  const name='messages/'+type+'/'+(type==='rooms'||long?section:'general')
  if(!chunks.has(name))chunks.set(name,{})
  chunks.get(name)[x.id]=x.zh
  origins.set(x.id,x)
}
const seen=new Set()
for(const name of groups)chunks.set(name,read('resources/'+name.replace('/','/zh-Hans/')+'.json'))
const pending=[],flags=read('resources/review.json',{})
const locales=['zh-Hans','zh-Hant','en']
const sources=[]
// Sections can change when a static script is separated from a template.
// Existing captions remain attached to their stable IDs across that move.
const known=read('resources/languages.json',{groups:[]}).groups
const previous=locales.map(lang=>Object.assign(Object.create(null),...known.map(group=>
  read('resources/'+group.replace('/','/'+lang+'/')+'.json',{}))))
for(const [group,values] of chunks){
  const files=locales.map(lang=>'resources/'+group.replace('/','/'+lang+'/')+'.json')
  const [cn,hk,en]=previous
  const out=[{},{},{}]
  for(const [id,s] of Object.entries(values)){
    if(seen.has(id))throw Error('Repeated language key '+id)
    seen.add(id)
    const zh=cn[id]??s,term=glossary.get(s)
    const trans=hk[id]??term?.hant??traditional(zh)
    let english=en[id]===zh&&re.test(zh)?fallback(zh):en[id]??fallback(zh)
    if(!english||re.test(english)){
      pending.push({id,group,zh})
      english=zh
    }
    out[0][id]=zh;out[1][id]=trans;out[2][id]=english
    if(term&&!flags[id])flags[id]={code:term.id,state:term.state,description:term.description}
    if(human[s]&&!flags[id])flags[id]={state:'初稿'}
    if(!re.test(s)&&!flags[id])flags[id]={state:'沿用'}
    const source=origins.get(id)
    if(source)sources.push([id,source.file,source.line,source.uses])
  }
  for(const [i,file] of files.entries())write(file,out[i])
}
write('resources/languages.json',{locales,groups:[...chunks.keys()]})
// A dedicated row keeps a glossary concept editable when the last standalone
// caption becomes part of a complete sentence or a retired admin template.
const visible=Object.fromEntries(Object.entries(flags).filter(([id])=>seen.has(id)||id.startsWith('ui/')))
const references=read('resources/ui/terms.json',{})
const assigned=new Set(Object.values(visible).map(v=>v.code))
for(const [zh,{id:code,hant,en,state,description}] of glossary)if(!assigned.has(code)){
  references[code]??=[zh,hant,en]
  visible['ui/terms/'+code]={code,state,description}
}
write('resources/ui/terms.json',references)
write('resources/review.json',visible)
write('.work/report/gaps.json',pending)
write('.work/report/label-sources.json',sources)
fs.writeFileSync('tools/port/label-sources.json','[\n'+sources.map(row=>'  '+JSON.stringify(row)).join(',\n')+'\n]\n')
console.log('Language pack',seen.size,'entries',chunks.size,'files/locale','needs English',pending.length)
