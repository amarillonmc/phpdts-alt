// IDs are part of the save format. Display captions belong exclusively to
// the language packs. A compound object can carry affix or fragment IDs.
import fs from 'node:fs'
import path from 'node:path'
import * as R from './values.mjs'
const read=file=>JSON.parse(fs.readFileSync(file,'utf8').replace(/^\uFEFF/,''))
const parts=/⟦([a-z]\d{5})⟧/g
const single=/^⟦([a-z]\d{5})⟧$/
const ref=id=>'⟦'+id+'⟧'
const keyOf=s=>single.exec(s)?.[1]
const segments=[0,1,2,3,4,5,2,3,8,8,8,8,8,8]
export class ObjectIndex{
  constructor(root=process.cwd(),override=null){
    const here=path.join(root,'resources')
    const cfg=read(path.join(here,'traits.json'))
    this.refs=cfg.refs
    this.groups=cfg.groups
    this.data=new Map()
    for(const group of cfg.groups){
      if(!/^[a-zA-Z]+$/.test(group))throw Error('Invalid object group')
      const table=override?.file==='traits/'+group+'.json'?JSON.parse(override.body):read(path.join(here,'traits',group+'.json'))
      for(const [id,obj] of Object.entries(table)){
        if(!/^[a-z]\d{5}$/.test(id)||this.data.has(id)||!Number.isInteger(obj.width)||obj.width<=0)throw Error('Invalid object '+id)
        this.data.set(id,obj)
      }
    }
    for(const id of Object.values(this.refs))if(!this.data.has(keyOf(id)))throw Error('Invalid special object '+id)
    for(const [key,def] of this.data){
      for(const id of [def.spiked,def.ingredient,def.dualStem,...(def.includes??[]),...Object.values(def.fragments??{}).flat()]){
        if(id&& !this.data.has(id))throw Error('Unknown reference '+id+' on '+key)
      }
    }
  }
  dualStem(value){
    const short=this.data.get(keyOf(value))?.dualStem
    return short?ref(short):value
  }
  position(value,trait){
    if(!trait||typeof trait!=='string')return false
    const s=R.str(value)
    for(const m of s.matchAll(parts)){
      const d=this.data.get(m[1])
      if(d?.starts?.includes(trait))return m.index
      if(d?.traits?.includes(trait))return m.index+1
    }
    return false
  }
  has(value,trait){return this.position(value,trait)!==false}
  find(value,part){
    const s=R.str(value),id=keyOf(part)
    if(!id)return false
    for(const m of s.matchAll(parts)){
      if(m[1]===id)return m.index
      if(this.data.get(m[1])?.includes?.includes(id))return m.index+1
    }
    return false
  }
  width(name){
    let out=0,from=0
    const s=R.str(name).replace(/⟬r\d{1,15}⟭/gu,'')
    for(const m of s.matchAll(parts)){
      out+=Array.from(s.slice(from,m.index)).length+(this.data.get(m[1])?.width??0)
      from=m.index+m[0].length
    }
    return out+Array.from(s.slice(from)).length
  }
  truncate(value,length){
    // Only whole fragments survive the subsequent uniqueness pass.
    let left=length<0?this.width(value)+length:length,out=''
    for(const m of R.str(value).matchAll(parts)){
      left-=this.data.get(m[1])?.width??0
      if(left<0)break
      out+=m[0]
    }
    return out
  }
  spike(name){return R.str(name).replace(parts,(s,id)=>this.data.get(id)?.spiked?ref(this.data.get(id).spiked):s)}
  slip(name,capture){
    const letter=this.data.get(keyOf(R.str(name)))?.shopSlip
    if(capture)capture.value=R.list(letter?[name,letter]:[])
    return letter?1:0
  }
  overlay(name,flags,rank){
    if(R.str(flags).includes('J'))return true
    if(this.has(name,'replica'))return false
    for(const m of R.str(name).matchAll(parts)){
      const r=this.data.get(m[1])?.stars
      if(r!=null)return Number(rank)===r
    }
    return false
  }
  tooltip(name,extra=false){
    const r=this.refs
    let s=R.str(name).replace(/\[\+.*\]/g,'').replaceAll(r.sharpened,'').replaceAll(r.electric,'').replaceAll(r.toxic,'').replaceAll(r.modified,'')
    return extra?s.replaceAll(r.voracious,''):s
  }
  legacyMaterial(name){
    const r=this.refs
    const base=R.str(name).replaceAll(r.sharpened,'').replaceAll(r.electric,'').replaceAll(r.toxic,'')
    return base.endsWith(r.modified)?base.slice(0,-r.modified.length):base
  }
  material(name){
    const r=this.refs
    const input=R.str(name).trim()
    let s=input
    if(s.startsWith(r.phantom))s=s.slice(r.phantom.length)
    for(const affix of [r.voracious,r.sharpened,r.electric,r.toxic,r.modified])s=s.replaceAll(affix,'')
    if(this.has(s,'yellowSet'))s=s.replace(/\[\+\d+\]/g,'')
    // Only the first phantom prefix of the original request is removed.
    // An existing phantom replica under another modifier keeps its identity.
    return s.replace(parts,(p,id,pos)=>{
      const def=this.data.get(id)
      return def?.ingredient&&(!def.phantomOnly||pos===0&&input.startsWith(p))?ref(def.ingredient):p
    })
  }
  *locations(name){
    const s=R.str(name)
    let offset=0,last=0
    for(const m of s.matchAll(/⟦([a-z]\d{5})⟧|\[\+(\d+)\]/g)){
      const id=m[1]??this.refs['upgrade'+m[2]]?.slice(1,-1)
      const def=this.data.get(id)
      offset+=Array.from(s.slice(last,m.index)).length
      for(const [i,ids] of Object.entries(def?.fragments??{}))yield [offset+Number(i),ids]
      offset+=def?.width??m[0].length
      last=m.index+m[0].length
    }
  }
  findFragment(value,part){
    const id=keyOf(part)
    if(!id?.startsWith('f'))return false
    for(const [position,parts] of this.locations(value))if(parts.includes(id))return position
    return false
  }
  fragments(c,name,action){
    const g=c.globals.gamevars??(c.globals.gamevars=R.record())
    if(action==='extract'&&!R.size(g.name_fragment_list))R.put(g,'name_fragment_list',c.f.generate_name_fragment_list())
    const active=new Map()
    const rates=c.table('BUFFALO/base/club21cfg','name_fragment_rate')
    for(let i=0;i<4;i++)for(const raw of R.vals(g.name_fragment_list?.[i])){
      const id=keyOf(raw)
      if(id&&!active.has(id))active.set(id,{order:active.size,rate:Number(rates[i])})
    }
    const selected=[]
    let cursor=0,factor=1
    for(const [at,possible] of this.locations(name)){
      if(at<cursor)continue
      let best
      for(const id of possible)if(active.has(id)&&(!best||active.get(id).order<active.get(best).order))best=id
      if(!best)continue
      factor*=active.get(best).rate
      cursor=at+this.data.get(best).width
      selected.push(ref(best))
    }
    return action==='factor'?factor:action==='unique'?[...new Set(selected)].join(''):selected.join('')
  }
  songOrder(order){
    if(!R.isArray(order))return false
    const ids=R.vals(order)
    if(ids.length<8||ids.length>segments.length)return false
    return ids.every((id,i)=>(Number.isInteger(id)||typeof id==='string'&&/^\d+$/.test(id))&&segments[Number(id)]===segments[i])
  }
}
let cached
export function objects(){return cached??=new ObjectIndex()}
