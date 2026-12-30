// Public chat is written in the speaker's language; NPC replies belong to
// the whole room. Only these stable item references can enter the map query.
import {list,vals} from './values.mjs'
const ids=['i00765','i00767','i00768','i00624','i00625','i00626','i00628','i00629','i00627','i01546','i01547']
const fold=s=>String(s??'').normalize('NFKC').toLowerCase()
  .replace(/&(?:#0*39|#x0*27|apos);|[‘’]/g,"'").replace(/&amp;/g,'&').replace(/\s+/g,' ').trim()
const letter=c=>c!==undefined&&/[a-z0-9]/.test(c)
function contains(s,part){
  let at=s.indexOf(part)
  while(at!==-1){
    if(!(letter(part[0])&&letter(s[at-1]))&&!(letter(part.at(-1))&&letter(s[at+part.length])))return true
    at=s.indexOf(part,at+1)
  }
  return false
}
function compile(key,queries,direct=[]){
  const values=queries[key]
  if(!Array.isArray(values)||values.length!==3||values.some(v=>typeof v!=='string'||v.length>512))
    throw Error('Expected three sets of location aliases for '+key)
  const options=values.flatMap(v=>v.split('|').map(option=>option.split('+').map(fold)))
  if(options.some(parts=>parts.some(v=>!v)||parts.length>8))throw Error('Empty or invalid location alias '+key)
  for(const name of direct){
    if(!name)throw Error('Unknown location reference '+key)
    options.push([fold(name)])
  }
  return text=>options.some(parts=>parts.every(part=>contains(text,part)))
}
export class LocationRequests{
  constructor(resource){
    const queries=resource('ui/location.json')
    const names=['zh-Hans','zh-Hant','en'].map(lang=>resource('names/'+lang+'/items.json'))
    this.address=compile('address',queries)
    this.where=compile('where',queries)
    this.items=ids.map(id=>[id,compile(id,queries,['@'+id,...names.map(pack=>pack[id])])])
  }
  match(rows){
    const requests=vals(rows).map(row=>fold(row.msg)).filter(text=>this.address(text)&&this.where(text))
    if(!requests.length)return list()
    // Both halves of a person's name must be in the same question. Repeated
    // requests for the same object in a batch yield a single reply.
    const found=[]
    for(const [id,test] of this.items)if(requests.some(test))found.push('⟦'+id+'⟧')
    return list(found)
  }
}
