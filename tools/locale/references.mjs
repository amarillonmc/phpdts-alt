// Check references in source and editable data, including *keys* of maps.
// A valid translation manifest alone cannot detect an obsolete ID in a table.
import fs from 'node:fs'
import path from 'node:path'
import {Catalog} from '../../apps/server/catalog.ts'
import {events} from '../../packages/engine/events.mjs'

const sources=['packages','apps/server','apps/web','public/shell','resources']
const refs=/⟦([a-z]\d{5})⟧|⟪([a-z]\d{5}|\d{6})⟫/g
const calls=/\b(event|asActor|duelOpening|duelDamage)\(\s*(['"])(\w+)\2(?=\s*[,)])/g
const suffixes={event:[''],asActor:['','Self'],duelOpening:['','Self'],duelDamage:['','Hit','Self']}
export function checkReferences(root='.'){
  const catalog=new Catalog(root)
  const codes=new Map(Object.entries(events).map(([name,[code]])=>[code,name]))
  const used=new Set(),messages=new Set(),missing=new Set()
  let files=0,occurrences=0
  for(const name of sources){
    const base=path.join(root,name)
    for(const entry of fs.readdirSync(base,{recursive:true,withFileTypes:true})){
      if(!entry.isFile()||!/\.(?:m?js|ts|vue|csv|json)$/.test(entry.name))continue
      const filename=path.join(entry.parentPath,entry.name)
      const file=path.relative(root,filename).replaceAll('\\','/')
      if(/^resources\/(?:names|messages|review\.json)|^public\/shell\/client\//.test(file))continue
      const source=fs.readFileSync(filename,'utf8')
      files++
      for(const [,object,label] of source.matchAll(refs)){
        occurrences++
        if(label?.startsWith('r')){
          const code=Number(label.slice(1))
          if(!code||code===99999)continue
          if(!codes.has(code))missing.add(file+' '+label)
          else messages.add(codes.get(code))
          continue
        }
        const id=object||label
        if(used.has(id))continue
        for(const [language,labels] of Object.entries(catalog.labels)){
          if(!Object.hasOwn(labels,id))missing.add(file+' '+language+' '+id)
        }
        used.add(id)
      }
      if(!/\.(?:m?js|ts|vue)$/.test(file))continue
      for(const [,fn,,key] of source.matchAll(calls))for(const suffix of suffixes[fn]){
        const event=key+suffix
        if(!Object.hasOwn(events,event))missing.add(file+' '+fn+' '+event)
        messages.add(event)
      }
    }
  }
  if(missing.size)throw Error('Missing resource references:\n'+[...missing].slice(0,20).join('\n'))
  return {files,occurrences,labels:used.size,events:messages.size}
}
