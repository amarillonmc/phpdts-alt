// Value semantics shared by the migrated equipment, combat and room rules.
// Records have no prototype. Member order matters even for numeric IDs (loot pools).
import {append as appendBytes,byteAt,normalize} from './bytes.mjs'
const fields=Symbol('fields'), bindings=Symbol('bindings')
const order = Symbol('order'), cursor = Symbol('cursor'), nextIndex = Symbol('next')
const integerKey = /^(?:0|-?[1-9]\d*)$/
const numeric = /^\s*[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?\s*$/
const prefix = /^\s*[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?/
export const scope = () => Object.create(null)
export function record() {
  const a = scope()
  a[order]=[]
  a[nextIndex]=0
  return a
}
export const isRecord = a => typeof a==='object' && a!==null && a[order]!==undefined
export const isArray = a => isRecord(a) || Array.isArray(a)
export const isNum = v => typeof v==='number' || typeof v==='string' && numeric.test(v)
export function trimFloat(n) {
  if(!Number.isFinite(n)) return n===Infinity?'INF': n===-Infinity?'-INF':'NAN'
  if(Number.isSafeInteger(n))return ''+n
  if(n===0)return '0'
  const f = +n.toPrecision(14)
  if(Math.abs(f)<1e-4 || Math.abs(f)>=1e14) {
    const [m,e]=f.toExponential().split('e')
    return m+(m.includes('.')?'':'.0')+'E'+e
  }
  return ''+f
}
export function str(v) {
  if(v==null || v===false)return ''
  if(v===true)return '1'
  if(typeof v==='number')return trimFloat(v)
  return typeof v==='string'?v:(isArray(v)?'Array':String(v))
}
export function num(v){
  if(v==null || v===false)return 0
  if(typeof v==='number')return v
  if(typeof v==='string')return Number(v)||Number(prefix.exec(v)?.[0]||0)
  return isArray(v)?+!!size(v):1
}
export function int(v,base=10) {
  if(base!==10&&typeof v==='string')return parseInt(v,base)||0
  const n=num(v)
  return Number.isFinite(n)?Math.trunc(n):0
}
export const bool = v => !!v && v!=='0' && (!isArray(v) || !!size(v))
export function key(v) {
  if(typeof v==='number')return Math.trunc(v)
  if(v==null)return ''
  if(typeof v==='boolean')return +v
  if(typeof v==='string' && integerKey.test(v) && Number.isSafeInteger(+v))return +v
  return v
}
export function keys(a) {
  if(!a || typeof a!=='object')return []
  if(a[order])return a[order].slice()
  return Object.keys(a).map(key)
}
export function size(a){
  return a==null?0:isRecord(a)?a[order].length:Array.isArray(a)?a.length:1
}
export function vals(a){
  if(isRecord(a))return a[order].map(k=>a[k])
  return a&&typeof a==='object'?Object.values(a):[]
}
export function at(a,k){
  if(a==null)return null
  if(typeof a==='string') {
    const i=int(k)
    return byteAt(a,i)
  }
  if(typeof a!=='object')return null
  if(k===null||typeof k==='boolean'||typeof k==='number')k=key(k)
  return Object.hasOwn(a,k)?a[k]:null
}
// isset/empty and the left side of ?? use a non-throwing read. In
// particular, testing a named property of *serialized* class data must
// never see byte zero (often the opening brace) as a truthy flag.
const stringIndex=/^[\t-\r ]*[+-]?\d+$/
const leadingIndex=/^[\t-\r ]*[+-]?\d+/
export function lookup(a,k,coalesce=false){
  if(typeof a!=='string')return at(a,k)
  if(typeof k==='string'&&!stringIndex.test(k)){
    if(!coalesce)return null
    const part=leadingIndex.exec(k)?.[0]
    if(!part||/^(?:\.|[eE][+-]?\d)/.test(k.slice(part.length)))return null
    return byteAt(a,Number(part))
  }
  if(k!==null&&typeof k==='object'&&!coalesce)return null
  return byteAt(a,int(k))
}
const APPEND = Symbol('append')
function index(a,k) {
  return k===APPEND?(a[nextIndex]??a.length??keys(a).length):key(k)
}
function note(a,k) {
  if(isRecord(a) && !Object.hasOwn(a,k)){
    a[order].push(k)
    if(typeof k==='number' && k>=a[nextIndex])a[nextIndex]=k+1
  }
}
export function put(a,k,v) {
  k=index(a,k)
  note(a,k)
  if(k==='__proto__'&&!Object.hasOwn(a,k))Object.defineProperty(a,k,{value:v,writable:true,configurable:true,enumerable:true})
  else a[k]=v
  return v
}
export function remove(a,k) {
  if(!a || typeof a!=='object')return
  k=key(k)
  if(isRecord(a)&&Object.hasOwn(a,k)){
    const pos=a[order].indexOf(k)
    if(pos>=0)a[order].splice(pos,1)
  }
  releaseKey(a,k)
  a[fields]?.delete(k)
  delete a[k]
}
export function list(items=[]) {
  const a=record()
  for(let v of items) {
    const k=a[nextIndex]++
    a[order].push(k)
    a[k]=v
  }
  return a
}
export function dict(pairs) {
  const a=record()
  for(let i=0;i<pairs.length;i+=2){
    let k=pairs[i]===null?APPEND:pairs[i]
    const v=pairs[i+1]
    if(v instanceof Slot)alias(slot(a,k),v)
    else put(a,k,v)
  }
  return a
}
export function from(v){
  if(v==null||typeof v!=='object'||isRecord(v))return v
  if(Array.isArray(v))return list(v.map(from))
  const a=record()
  for(const k of Object.keys(v))put(a,k,from(v[k]))
  return a
}
export function asArray(v){
  return isRecord(v)?v:v==null?record():typeof v==='object'?from(v):list([v])
}
export function plain(v,forceObject=false) {
  if(v==null)return null
  if(!isArray(v))return v
  const ks=isRecord(v)?v[order]:keys(v)
  const out=!forceObject && ks.every((k,i)=>i===k)?[]:scope()
  for(const k of ks)out[k]=plain(v[k],forceObject)
  return out
}
export function copy(v) {
  if(!isRecord(v))return v
  const a=record()
  a[order]=v[order].slice()
  a[nextIndex]=v[nextIndex]
  if(!v[fields])for(const k of v[order])a[k]=copy(v[k])
  else for(const k of v[order]){
    const cell=v[fields].get(k)
    if(cell?.live)share(a,k,cell)
    else a[k]=copy(v[k])
  }
  return a
}
export function relist(source,values,keepKeys=false){
  if(!isRecord(source))return
  for(const k of source[order]){releaseKey(source,k);delete source[k]}
  source[fields]?.clear()
  source[order]=[]
  source[nextIndex]=0
  source[cursor]=0
  if(keepKeys)for(const [k,v] of values)put(source,k,v)
  else for(const v of values)put(source,APPEND,v)
}
export function point(a,position){
  if(!isRecord(a))return false
  if(position==='key')return a[order][a[cursor]||0]??null
  if(position==='pull'){
    const k=a[order].at(-1)
    if(k==null)return null
    const v=a[k]
    remove(a,k)
    if(a[nextIndex]===k+1)a[nextIndex]--
    return v
  }
  if(position!==undefined)a[cursor]=position
  const k=a[order][a[cursor]||0]
  return k==null?false:a[k]
}
export function eq(a,b,strict=false) {
  if(a===b || (a==null && b==null))return true
  if(a instanceof Slot || b instanceof Slot)return eq(value(a),value(b),strict)
  if(strict && typeof a!==typeof b)return false
  if(typeof a==='string' && typeof b==='string' && (!a.isWellFormed()||!b.isWellFormed()))return normalize(a)===normalize(b)
  if(!strict){
    if(typeof a==='boolean'||typeof b==='boolean')return bool(a)===bool(b)
    if(a==null||b==null){
      let v=a==null?b:a
      return typeof v==='string'?v==='':!bool(v)
    }
  }
  if(isArray(a)||isArray(b)){
    if(!isArray(a)||!isArray(b)||size(a)!==size(b))return false
    const ka=keys(a),kb=keys(b)
    return ka.every((k,i)=>(strict?kb[i]===k:Object.hasOwn(b,k))&&eq(a[k],b[k],strict))
  }
  if(strict)return false
  if(typeof a==='object'&&typeof b==='object'&&a&&b&&Object.getPrototypeOf(a)===null&&Object.getPrototypeOf(b)===null){
    const members=Object.keys(a)
    return members.length===Object.keys(b).length&&members.every(k=>Object.hasOwn(b,k)&&eq(a[k],b[k]))
  }
  return (typeof a==='number'||typeof b==='number'||(isNum(a)&&isNum(b))) && num(a)===num(b)
}
export function cmp(a,b) {
  if(eq(a,b))return 0
  if(typeof a==='boolean'||typeof b==='boolean')return bool(a)?1:-1
  if(isArray(a)||isArray(b)){
    if(!isArray(a))return -1
    if(!isArray(b))return 1
    if(size(a)!==size(b))return Math.sign(size(a)-size(b))
    for(const k of keys(a)){
      if(!Object.hasOwn(b,k))return 1
      let v=cmp(a[k],b[k]); if(v)return v
    }
    return 0
  }
  if(typeof a==='string'&&typeof b==='string'&&(!isNum(a)||!isNum(b)))return a<b?-1:1
  return num(a)<num(b)?-1:1
}
export function add(a,b){
  if(isArray(a)&&isArray(b)){
    const x=copy(a)
    for(const k of keys(b))if(!Object.hasOwn(x,k))put(x,k,copy(b[k]))
    return x
  }
  return num(a)+num(b)
}
export function arithmetic(a,op,b){
  switch(op){
  case '+':return add(a,b)
  case '-':return num(a)-num(b)
  case '*':return num(a)*num(b)
  case '/':return num(b)===0?false:num(a)/num(b)
  case '%':return int(a)%int(b)
  case '.':return appendBytes(str(a),str(b))
  case '^':return int(a)^int(b)
  case '|':return int(a)|int(b)
  case '&':return int(a)&int(b)
  case '<<':return int(a)*Math.pow(2,int(b))
  case '>>':return Math.floor(int(a)/Math.pow(2,int(b)))
  default:throw Error('Unknown operator '+op)
  }
}
export function round(v,precision=0,mode=1){
  const n=num(v), p=10**int(precision)
  const scaled=+(Math.abs(n)*p).toPrecision(14),whole=Math.floor(scaled)
  if(scaled-whole===0.5){
    const up=mode===1||mode===3&&whole%2===1||mode===4&&whole%2===0
    return (whole+Number(up))*Math.sign(n)/p
  }
  return Math.round(scaled)*Math.sign(n)/p
}
class Slot {
  constructor(target,k){this.target=target;this.k=k}
  get value(){return this.target?.[this.k]??null}
  set value(v){put(this.target,this.k,v)}
}
export const slot=(a,k=APPEND)=>new Slot(a,index(a,k))
export const temp=v=>slot({v},'v')
export function child(parent,k=APPEND){
  let a=parent.value
  if(!a||typeof a!=='object'){
    if(typeof a==='string' && a.length && k!==APPEND){
      const offset=int(k)
      const proxy=scope()
      Object.defineProperty(proxy,offset,{get(){return at(parent.value,offset)},set(v){
        const s=str(parent.value)
        parent.value=s.padEnd(offset,' ').slice(0,offset)+str(v).slice(0,1)+s.slice(offset+1)
      }})
      return slot(proxy,offset)
    }
    parent.value=a=record()
  }
  return slot(a,k)
}
// Aliasing a nested field keeps it shared across an actor snapshot as long
// as its owner still holds a reference (e.g. AN:OTHER's buy and FLASH's death).
// Other fields retain independent by-value semantics.
function releaseKey(a,k) {
  const links=a[bindings],cell=links?.get(k)
  if(cell){cell.live--;links.delete(k)}
}
export function release(local){
  const refs=local[bindings]
  if(refs){for(const cell of refs.values())cell.live--;refs.clear()}
}
function share(a,k,cell){
  if(isRecord(a))(a[fields]??=new Map()).set(k,cell)
  const get=()=>cell.value
  get.cell=cell
  Object.defineProperty(a,k,{enumerable:true,configurable:true,get,set(v){cell.value=v}})
}
export function alias(left,right) {
  if(!(right instanceof Slot))right=temp(right)
  const a=left.target,k=left.k
  if(a===right.target&&right.k===k)return right.value
  let getter=Object.getOwnPropertyDescriptor(right.target,right.k)?.get
  if(getter?.original){
    right=getter.original
    getter=Object.getOwnPropertyDescriptor(right.target,right.k)?.get
  }
  if(a===right.target&&right.k===k)return right.value
  if(!Object.hasOwn(right.target,right.k))right.value=null
  releaseKey(a,k)
  note(a,k)
  let cell=getter?.cell
  if(!cell&&(isRecord(right.target)||isRecord(a))){
    cell={value:right.value,live:0}
    share(right.target,right.k,cell)
  }
  if(cell){
    cell.live++
    ;(a[bindings]??=new Map()).set(k,cell)
    share(a,k,cell)
    return cell.value
  }
  const get=()=>right.value
  get.original=right
  Object.defineProperty(a,k,{enumerable:true,configurable:true,get,set(v){right.value=v}})
  return right.value
}
export const value=v=>v instanceof Slot?v.value:v
export function modify(addr,op,v){
  return addr.value=arithmetic(addr.value,op,v)
}
export function increment(addr,by,post){
  const old=addr.value
  let v=old
  if(typeof old==='string' && !isNum(old)) {
    if(by>0) {
      let a=old.split(''),i=a.length-1,carry=true,first='1'
      for(;i>=0 && carry;i--){
        const ch=a[i]
        if(ch==='z'||ch==='Z'||ch==='9'){
          first=ch==='9'?'1':ch==='z'?'a':'A'
          a[i]=ch==='9'?'0':first
        }else{
          if(/[a-yA-Y0-8]/.test(ch))a[i]=String.fromCharCode(ch.charCodeAt(0)+1)
          carry=false
        }
      }
      v=(carry?first:'')+a.join('')
    }
  } else if(typeof old!=='boolean' && !(old==null&&by<0))v=num(old)+by
  addr.value=v
  return post?old:v
}
export function bindArgs(local,args,names,byref){
  for(let i=0;i<names.length && i<args.length;i++){
    const arg=args[i]
    if(byref?.includes(i))alias(slot(local,names[i]),arg)
    else local[names[i]]=copy(value(arg))
  }
  return local
}
export function extract(local,items,flags=0,prefix=''){
  items=value(items)
  let n=0
  for(let k of keys(items)){
    if(typeof k!=='string'||!/^[a-zA-Z_\x80-\uffff][\w\x80-\uffff]*$/u.test(k))continue
    if(k==='GLOBALS'||k==='this'||k==='__proto__'||k==='constructor'||k==='prototype')continue
    let dest=k
    if((flags&255)===1&&Object.hasOwn(local,k))continue
    if((flags&255)===3||((flags&255)===2&&Object.hasOwn(local,k)))dest=prefix+'_'+k
    if(flags&256)alias(slot(local,dest),slot(items,k))
    else local[dest]=copy(items[k])
    n++
  }
  return n
}
export function compact(local,names) {
  const out=record()
  for(const k of names.flatMap(k=>isArray(k)?vals(k):k))if(Object.hasOwn(local,k))put(out,k,copy(local[k]))
  return out
}
