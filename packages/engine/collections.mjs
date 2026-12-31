// Ordered collections. A numeric key need not be the position of an entry.
// Merge and splice renumber numeric keys, replace and associative sorts preserve them.
import * as R from './values.mjs'
const {str, int, num, bool, at, put, value, copy, list, vals, keys, size, record, isArray, eq, cmp}=R
const pairs=a=>keys(a).map(k=>[k,a[k]])
function pack(entries,preserve=false) {
  const a=record()
  let j=0
  for(const [k,v] of entries)put(a,!preserve && typeof k==='number'?j++:k,copy(v))
  return a
}
function comparison(flags) {
  if(typeof flags==='function')return flags
  if(flags===1)return (a,b)=>num(a)-num(b)
  if((flags&7)===2 || (flags&7)===6){
    const normalize=flags&8?a=>str(a).toLowerCase():str
    if((flags&7)===6)return (a,b)=>normalize(a).localeCompare(normalize(b),'en',{numeric:true})
    return (a,b)=>Buffer.compare(Buffer.from(normalize(a)),Buffer.from(normalize(b)))
  }
  return cmp
}
function order(ref,flags=0,preserve=false,desc=false,byKey=false){
  const a=value(ref)
  if(!isArray(a))return false
  const compare=comparison(flags),idx=byKey?0:1
  const entries=pairs(a).sort((a,b)=>(desc?-1:1)*compare(a[idx],b[idx]))
  R.relist(a,preserve?entries:entries.map(x=>x[1]),preserve)
  return true
}
function combine(seq,replace,recursive){
  // PHP 7.4 returns null if *any* argument is not an array. Skipping
  // a missing override would turn the base NPC into a new combatant.
  if(!seq.every(isArray))return null
  const a=record()
  for(const b of seq){
    for(const k of keys(b)){
      let v=b[k]
      if(!replace && typeof k==='number'){R.slot(a).value=copy(v);continue}
      if(recursive&&Object.hasOwn(a,k)&&(!replace||isArray(v)&&isArray(a[k])))v=combine([R.asArray(a[k]),R.asArray(v)],replace,true)
      put(a,k,copy(v))
    }
  }
  return a
}
function subset(a,others,include,byKey=false){
  const items=others.map(b=>new Set(byKey?keys(b):vals(b).map(str)))
  return pack(pairs(a).filter(([k,v])=>items.every(b=>b.has(byKey?k:str(v))===include)),true)
}
const count=(a,rec=0)=>size(a)+(rec?vals(a).reduce((s,v)=>s+(isArray(v)?count(v,1):0),0):0)
function search(v,a,strict=false){
  for(const k of keys(a))if(eq(v,a[k],bool(strict)))return k
  return false
}
function startIndex(i,len){return i<0?Math.max(0,len+int(i)):Math.min(int(i),len)}
function shuffle(values,random){
  for(let i=values.length-1;i>0;i--){
    const j=random(0,i)
    ;[values[i],values[j]]=[values[j],values[i]]
  }
  return values
}
function range(from,to,step=1){
  const chars=!R.isNum(from)&&!R.isNum(to)&&typeof from==='string'&&typeof to==='string'
  const first=chars?from.charCodeAt(0):num(from),last=chars?to.charCodeAt(0):num(to)
  const stride=Math.abs(num(step))*(first<=last?1:-1)
  if(!stride)return false
  const n=Math.floor((last-first)/stride)+1
  if(n>1e6)throw RangeError('Range too large')
  return list(Array.from({length:n},(_,i)=>chars?String.fromCharCode(first+stride*i):first+stride*i))
}
export function collections(c) {
  const random=(min,max)=>c.random(min,max)
  return {
    count,sizeof:count,range,
    array_values:a=>list(vals(a).map(copy)),
    array_keys:(a,...args)=>list(keys(a).filter(k=>!args.length||eq(a[k],args[0],args[1]))),
    array_key_first:a=>keys(a)[0]??null,
    array_key_last:a=>keys(a).at(-1)??null,
    array_key_exists:(k,a)=>a!=null&&typeof a==='object'&&Object.hasOwn(a,R.key(k)),
    array_search:search,in_array:(v,a,strict)=>search(v,a,strict)!==false,
    array_flip:a=>pack(pairs(a).filter(([,v])=>typeof v==='string'||Number.isInteger(v)).map(([k,v])=>[v,k]),true),
    array_filter:(a,fn=null,mode=0)=>pack(pairs(a).filter(([k,v])=>fn?bool(c.invoke(fn,mode===2?[k]:mode===1?[v,k]:[v])):bool(v)),true),
    array_map:(fn,a,...others)=>{
      if(!others.length)return pack(pairs(a).map(([k,v])=>[k,fn?c.invoke(fn,[v]):v]),true)
      const cols=[a,...others].map(vals)
      return list(Array.from({length:Math.max(...cols.map(x=>x.length))},(_,j)=>{
        const args=cols.map(x=>x[j]??null)
        return fn?c.invoke(fn,args):list(args)
      }))
    },
    array_sum:a=>vals(a).reduce((s,v)=>s+(isArray(v)?0:num(v)),0),
    array_reverse:(a,keep)=>pack(pairs(a).reverse(),bool(keep)),
    array_merge:(...args)=>combine(args,false,false),
    array_merge_recursive:(...args)=>combine(args,false,true),
    array_replace:(...args)=>combine(args,true,false),
    array_replace_recursive:(...args)=>combine(args,true,true),
    array_column:(a,col,key=null)=>{
      const out=record()
      for(const row of vals(a)){
        if(col!=null&&(row==null||!Object.hasOwn(row,col)))continue
        const v=copy(col==null?row:at(row,col))
        if(key!=null&&row!=null&&Object.hasOwn(row,key))put(out,row[key],v)
        else R.slot(out).value=v
      }
      return out
    },
    array_fill:(start,n,v)=>{
      const out=record()
      if(int(n)<0||int(n)>1e6)throw RangeError('Invalid array size')
      for(let j=0;j<int(n);j++)put(out,j?Math.max(0,int(start)+1)+j-1:int(start),copy(v))
      return out
    },
    array_fill_keys:(a,v)=>pack(vals(a).map(k=>[k,v]),true),
    array_count_values:a=>{
      const out=record()
      for(const v of vals(a))if(typeof v==='string'||Number.isInteger(v))put(out,v,(at(out,v)||0)+1)
      return out
    },
    array_pad:(a,n,v)=>{
      const input=pairs(a),len=Math.abs(int(n))
      if(len>1e6)throw RangeError('Invalid array size')
      if(input.length>=len)return copy(a)
      const fill=Array(len-input.length).fill([0,v])
      return pack(n<0?fill.concat(input):input.concat(fill))
    },
    array_chunk:(a,n,preserve=false)=>{
      if(int(n)<1)return false
      const input=pairs(a),out=[]
      for(let j=0;j<input.length;j+=int(n))out.push(pack(input.slice(j,j+int(n)),bool(preserve)))
      return list(out)
    },
    array_slice:(a,i,len=null,preserve=false)=>{
      const input=pairs(a),start=startIndex(i,input.length)
      return pack(input.slice(start,len==null?undefined:len<0?int(len):start+int(len)),bool(preserve))
    },
    array_unique:(a,mode=2)=>{
      const seen=new Set()
      return pack(pairs(a).filter(([,v])=>{
        const key=mode===1?num(v):mode===0&&isArray(v)?JSON.stringify(R.plain(v)):str(v)
        if(seen.has(key))return false
        seen.add(key)
        return true
      }),true)
    },
    array_diff:(a,...args)=>subset(a,args,false),
    array_intersect:(a,...args)=>subset(a,args,true),
    array_intersect_key:(a,...args)=>subset(a,args,true,true),
    array_combine:(a,b)=>size(a)===size(b)?pack(vals(a).map((k,i)=>[k,vals(b)[i]]),true):false,
    array_pop:ref=>R.point(value(ref),'pull'),
    array_push:(ref,...vs)=>{
      const a=value(ref)
      for(const v of vs)R.slot(a).value=copy(v)
      return size(a)
    },
    array_shift:ref=>{
      const a=value(ref),input=pairs(a)
      const first=input.shift()
      R.relist(a,pairs(pack(input)),true)
      return first?.[1]??null
    },
    array_unshift:(ref,...vs)=>{
      const a=value(ref)
      R.relist(a,pairs(pack(vs.map(v=>[0,v]).concat(pairs(a)))),true)
      return size(a)
    },
    array_splice:(ref,i,len=null,replacement=[])=>{
      const a=value(ref),input=pairs(a),start=startIndex(i,input.length)
      const n=len==null?input.length-start:len<0?Math.max(0,input.length+int(len)-start):int(len)
      const removed=input.splice(start,n,...vals(R.asArray(replacement)).map(v=>[0,v]))
      R.relist(a,pairs(pack(input)),true)
      return pack(removed)
    },
    array_rand:(a,n=1)=>{
      n=int(n)
      const ks=keys(a)
      if(n<1||n>ks.length)return null
      if(n===1)return ks[random(0,ks.length-1)]
      // BUFFALO's PHP array_rand samples positions without replacement,
      // collecting the smaller of the two sets. The result preserves input
      // order. Choosing all keys consumes no dice (except a single key).
      const omit=n>ks.length/2
      const count=omit?ks.length-n:n
      const selected=new Set()
      while(selected.size<count)selected.add(random(0,ks.length-1))
      return list(ks.filter((_,index)=>selected.has(index)!==omit))
    },
    key:a=>R.point(a,'key'), reset:a=>R.point(a,0),end:a=>R.point(a,size(a)-1),
    sort:order, rsort:(a,flags)=>order(a,flags,false,true),
    asort:(a,flags)=>order(a,flags,true),arsort:(a,flags)=>order(a,flags,true,true),
    ksort:(a,flags)=>order(a,flags,true,false,true),
    usort:(a,fn)=>order(a,(x,y)=>int(c.invoke(fn,[x,y]))),
    shuffle:ref=>{const a=value(ref);R.relist(a,shuffle(vals(a),random));return true}
  }
}
