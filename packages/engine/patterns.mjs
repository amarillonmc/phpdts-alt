// Convert the bounded set of BUFFALO regular expressions at first use.
import {str,int,isArray,vals,keys,list,record,put} from './values.mjs'
import {mapString} from './strings.mjs'
import {bytes,text,length} from './bytes.mjs'
const cache=new Map()
function source(pattern) {
  const cached=cache.get(pattern)
  if(cached)return cached
  const stop=pattern.lastIndexOf(pattern[0])
  if(stop<1 || pattern.length>65536)throw SyntaxError('Invalid expression')
  const mods=pattern.slice(stop+1)
  let src=pattern.slice(1,stop).replaceAll('\\A','^').replaceAll('\\z','(?![\\s\\S])')
  if(mods.includes('x'))src=src.replace(/#[^\n]*/g,'').replace(/\s/g,'')
  src=src.replace(/\\x\{([a-fA-F0-9]+)\}/g,(_,n)=>String.fromCodePoint(parseInt(n,16)))
    .replaceAll('[[:digit:]]','[0-9]').replaceAll('[[:space:]]','\\s')
  let flags=mods.replace(/[^uims]/g,'')
  if(flags.includes('u'))src=src.replaceAll('\\p{Han}','\\p{Script=Han}').replace(/(?<!\\)\\([!%:#=<>&@~'";, ])/g,'$1').replace(/\\-(?=[^\]]*(?:\[|$))/g,'-')
  const result={src,flags}
  if(cache.size<2048)cache.set(pattern,result)
  return result
}
export function pattern(p,all=false,indices=false){
  const {src,flags}=source(str(p))
  return new RegExp(src,flags+(all?'g':'')+(indices?'d':''))
}
function row(m,s,flags,offset,all){
  const indexed=flags&256,fill=flags&512
  const items=[]
  let n=m.length
  if(!all&&!fill)while(n>1&&m[n-1]===undefined)n--
  for(let i=0;i<n;i++){
    const v=m[i]??(fill?null:'')
    items.push(indexed?list([v,m.indices[i]?offset+length(s.slice(0,m.indices[i][0])):-1]):v)
  }
  return items
}
function match(all,p,s,ref=null,flags=0,offset=0){
  s=str(s)
  if(offset)s=text(bytes(s).subarray(int(offset)))
  const re=pattern(p,all,flags&256)
  if(!all){
    const m=re.exec(s)
    if(ref)ref.value=list(m?row(m,s,flags,offset,false):[])
    return +!!m
  }
  const results=[...s.matchAll(re)]
  if(ref){
    const rows=results.map(m=>row(m,s,flags,offset,true))
    ref.value=list(flags&2?rows.map(list):Array.from({length:rows[0]?.length??1},(_,i)=>list(rows.map(r=>r[i]))))
  }
  return results.length
}
function replacement(template,match){
  return str(template).replace(/(?:\\|\$)(?:\{(\d+)\}|(\d{1,2}))/g,(_,a,b)=>match[+(a||b)]??'')
}
function substitute(p,v,s,limit=-1,count=null,callback=null){
  const re=(isArray(p)?vals(p):[p]).map(x=>pattern(x,true))
  const options=isArray(v)?vals(v):null
  let total=0
  const result=mapString(s,t=>{
    for(const [j,rx] of re.entries()){
      let n=0
      t=t.replace(rx,(...args)=>{
        if(limit>=0&&n>=limit)return args[0]
        n++
        const fields=args.slice(0,-2)
        return callback?str(callback(list(fields.map(x=>x??'')))):replacement(options?options[j]??'':v,fields)
      })
      total+=n
    }
    return t
  })
  if(count)count.value=total
  return result
}
export function patterns(c){
  return {
    preg_match:(...args)=>match(false,...args),
    preg_match_all:(...args)=>match(true,...args),
    preg_replace:substitute,
    preg_replace_callback:(p,fn,s,limit,count)=>substitute(p,'',s,limit,count,x=>c.invoke(fn,[x])),
    preg_quote:(s,delimiter='')=>[...str(s)].map(ch=>'\\.+*?[^]$(){}=!<>|:-#'.includes(ch)||ch===delimiter?'\\'+ch:ch).join(''),
    preg_grep:(p,a,flags=0)=>{
      const re=pattern(p),out=record()
      for(const k of keys(a))if(re.test(str(a[k]))!==!!(flags&1))put(out,k,a[k])
      return out
    },
    preg_split:(p,s,limit=-1,flags=0)=>{
      const rx=pattern(p,true)
      s=str(s)
      let parts
      if(!(flags&2)&&source(p).src) {
        let start=0
        parts=[]
        for(const m of s.matchAll(rx)){
          if(limit>0&&parts.length>=limit-1)break
          const v=s.slice(start,m.index)
          if(v||!(flags&1))parts.push(v)
          start=m.index+m[0].length
        }
        parts.push(s.slice(start))
      }else parts=s.split(rx)
      return list(flags&1?parts.filter(Boolean):parts)
    }
  }
}
