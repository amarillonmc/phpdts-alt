// Convert the pinned source's implicit item rules into explicit, editable data.
// This is the only place that infers traits from a translated/display caption.
import fs from 'node:fs'
import {ingredientBase} from './object-data.mjs'
import path from 'node:path'
import {read} from './files.mjs'
import {originals,banks,traits,patterns,selectors,csvData,elevatorItems,ref,item,token,songCard} from './object-data.mjs'
function save(rel,content){
  const filename=path.join('resources',rel)
  fs.mkdirSync(path.dirname(filename),{recursive:true})
  textCheck(content)
  if(process.argv.includes('--append')){
    // A follow-up extraction must never revert the operator's edited names,
    // rule traits, loot tables or recipe rows.
    if(!/^(?:traits|names\/zh-Hans)\/[\w-]+\.json$/.test(rel))return
    const base=fs.readFileSync(filename,'utf8').trimEnd()
    const previous=JSON.parse(base)
    const additions=Object.entries(JSON.parse(content)).filter(([key])=>!Object.hasOwn(previous,key))
    if(additions.length){
      const extra=additions.map(([k,v])=>'  '+JSON.stringify(k)+': '+JSON.stringify(v)).join(',\n')
      fs.writeFileSync(filename,base.slice(0,-1).trimEnd()+(Object.keys(previous).length?',':'')+'\n'+extra+'\n}\n')
      console.log('Appended',rel,additions.length)
    }
  }else if(!fs.existsSync(filename)||process.argv.includes('--replace'))fs.writeFileSync(filename,content)
}
function textCheck(s){if(s.includes('\0'))throw Error('Binary input');return true}
const database={},content={}
const groups={i:'items',n:'actors',s:'songs',f:'fragments',k:'effects',m:'affixes',v:'roles',e:'elements',t:'titles'}
const tags=[...traits].map(([s,name])=>[name,s]).concat([...patterns,...selectors].map(([s,name])=>[name,new RegExp(s,'u')]))
const attackTable={}
for(const [id,caption] of Object.entries(originals)){
  const group=groups[id[0]],width=Array.from(caption).length
  const obj={width}
  const attrs=[],start=[]
  for(const [name,match] of tags){
    const hits=typeof match==='string'?caption.indexOf(match):caption.search(match)
    if(hits>=0)(hits===0?start:attrs).push(name)
  }
  if(attrs.length)obj.traits=attrs
  if(start.length)obj.starts=start
  if(id[0]==='e'&&width>2){
    const short=banks.e.get(Array.from(caption).slice(0,2).join(''))
    if(short)obj.dualStem=short
  }
  if(id[0]==='i'){
    const slip=/^提示纸条([A-D])$/.exec(caption)
    if(slip)obj.shopSlip=slip[1]
    const stars=/★(\d+)/.exec(caption)
    if(stars)obj.stars=Number(stars[1])
    if(caption.includes('棍棒')&&!caption.includes('钉'))obj.spiked=banks.i.get(caption.replaceAll('棍棒','钉棍棒'))
    const clean=ingredientBase(caption)
    if(clean!==caption&&caption.startsWith('★幻影·'))obj.phantomOnly=true
    if(clean!==caption&&banks.i.has(clean))obj.ingredient=banks.i.get(clean)
    const rods=[...banks.i].filter(([key])=>/钓竿|钓鱼竿|直钩|拖网/.test(key)&&key!==caption&&caption.includes(key)).map(x=>x[1])
    if(rods.length)obj.includes=rods
    const base=item(caption)
    if(base!==token(id))obj.canonical=base
  }
  if('iefms'.includes(id[0])){
    const matches={}
    for(const [k,f] of banks.f){
      let at=-1
      while((at=caption.indexOf(k,at+1))>=0){
        const position=Array.from(caption.slice(0,at)).length
        ;(matches[position]??=[]).push(f)
      }
    }
    if(Object.keys(matches).length)obj.fragments=matches
  }
  ;(database[group]??={})[id]=obj
  ;(content[group]??={})[id]=caption
}
for(const [group,values] of Object.entries(database)){
  save('traits/'+group+'.json','{\n'+Object.entries(values).map(([k,v])=>'  "'+k+'": '+JSON.stringify(v)).join(',\n')+'\n}\n')
  save('names/zh-Hans/'+group+'.json',JSON.stringify(content[group],null,2)+'\n')
}
const codes={sharpened:'锋利的',electric:'电气',toxic:'毒性',modified:'-改',voracious:'贪食的',phantom:'★幻影·',renameBoundary:'■',emptyFragment:'暂无',grief:'悲叹之种'}
for(let i=1;i<=10;i++)codes['upgrade'+i]='[+'+i+']'
save('traits.json',JSON.stringify({groups:Object.keys(database),refs:Object.fromEntries(Object.entries(codes).map(([name,s])=>[name,ref('m',s)||ref('v',s)||ref('i',s)||ref('f',s)]))},null,2)+'\n')
let count=0
for(const [source,d] of Object.entries(JSON.parse(fs.readFileSync('resources/index.json','utf8')))){
  if(d.file.endsWith('.csv')){
    const t=read(source)
    const body=t.includes('?>')?t.slice(t.indexOf('?>')+2).replace(/^\s*\n/,''):t
    save(d.file,csvData(source,body));count++
  }else if(d.file.endsWith('ELEVATOR/cache/items.json'))save(d.file,elevatorItems(read(source)))
}
console.log('Reference data',Object.keys(originals).length,'objects',count,'tables',selectors.size,'themed selectors',Object.fromEntries(Object.entries(database).map(([k,v])=>[k,Object.keys(v).length])))
