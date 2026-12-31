import * as R from './values.mjs'
import {Resources,idOf} from './resources.mjs'
import {constants,primitives} from './primitives.mjs'
import {objects} from './objects.mjs'
import {defaults} from './library.mjs'
import {wageDescription} from './mercenaries.mjs'
import {chance} from './chance.mjs'
import {applyEffect,field,condition} from './skills.mjs'
class Finish extends Error {
  constructor(code){super('End of response');this.code=code}
}
export class RuleError extends Error {
  constructor(name,args){super(R.str(args[0]));this.name=name;this.code=args[1]??0}
  getMessage(){return this.message}
  getCode(){return this.code}
  getLine(){return 0}
}
export class RuleContext {
  constructor(options={}) {
    this.options=options
    this.objects=options.objects??objects()
    this.resources=options.resources??new Resources({modules:options.modules})
    this.globals=Object.assign(R.scope(),{
      _GET:R.from(options.get??{}),_POST:R.from(options.post??{}),_COOKIE:R.from(options.cookies??{}),
      _SERVER:R.from(options.server??{}),_FILES:R.record(),_ENV:R.record(),_SESSION:R.from(options.session??{}),
      _REQUEST:R.from({...options.get,...options.post})
    },options.globals)
    this.constants=Object.assign(R.scope(),constants,options.constants)
    this.env=options.env??{}
    this.clock=options.clock??Date.now
    this.loaded=new Set()
    this.frames=[]
    this.statics=new Map()
    this.headers=new Map()
    this.cookies=new Map()
    this.buffers=[[]]
    this.status=200
    this.exitCode=null
    this.writes=new Map()
    this.overrides=options.overrides??R.scope()
    this.budget=options.budget??5000000
    const rng=chance(options)
    this.random=rng.random
    this.reseed=rng.reseed
    this.f=Object.assign(primitives(this),this.overrides)
  }
  // A new dialogue table is assembled in each turn. Reinstalling the same
  // chapter refreshes the budget without appending another three pages.
  attachGearPages(chapter,pages){
    const offsets=this.gearOffsets??=new WeakMap()
    if(!offsets.has(chapter))offsets.set(chapter,R.keys(chapter).length)
    let i=offsets.get(chapter)
    for(const text of R.vals(pages))R.slot(chapter,i++).value=text
  }
  albumGoal(id,stage,original){
    const n=R.int(id),i=R.int(stage)
    if(n===611&&i>=0&&i<=2||n>=630&&n<=674&&i===0)return '⟪p'+n+i+'0⟫'
    return original
  }
  albumEffect(text,key){
    // Three layouts in the source: a single summary, two or three lines
    // separated by bullets, or a generated reward followed by an unlock hint.
    const rewardEnd=text.indexOf('\n⟪005962⟫')
    if(rewardEnd>=0)return text.slice(0,rewardEnd)
    const lines=text.split(/\n\s+-\s+/)
    if(lines.length===3&&key===123)return lines.slice(0,2).join('\n      - ')
    return lines.length>1?lines[1]:text
  }
  searchItem(name,query){return this.options.findItem?.(name,query)?0:false}
  hasGrant(key){return this.options.grants?.includes(key)===true}
  table(id,key){
    const data=(this.options.library??defaults()).table(id,key)
    return key==='cskills'?wageDescription(this,data):data
  }
  tick(){if(--this.budget<0)throw RangeError('Rule execution exceeded iteration budget')}
  constant(k){return Object.hasOwn(this.constants,k)?this.constants[k]:k}
  localStatic(fn,name,init){
    let vars=this.statics.get(fn)
    if(!vars){vars=R.scope();this.statics.set(fn,vars)}
    if(!Object.hasOwn(vars,name))vars[name]=init()
    return R.slot(vars,name)
  }
  asObject(a){
    // PHP's map -> object -> map casts keep insertion order, including
    // integer card IDs drawn after the starting collection.
    const out=R.scope(),keys=R.keys(a).map(String)
    for(const k of keys)out[k]=R.copy(a[k])
    const native=Object.keys(out)
    if(keys.every((k,i)=>native[i]===k))return out
    const order=new Set(keys)
    return new Proxy(out,{
      ownKeys:target=>[...keys.filter(k=>Object.hasOwn(target,k)),...Reflect.ownKeys(target).filter(k=>!order.has(k))]
    })
  }
  instanceOf(v,name){return v instanceof RuleError?v.name===name:v?.constructor?.name===name}
  catches(error,kind){
    if(error instanceof Finish)return false
    return error instanceof RuleError && (error.name===kind||['Throwable','Exception'].includes(kind))
  }
  create(name,args){
    if(this.options.create){
      const o=this.options.create(name,args,this)
      if(o!==undefined)return o
    }
    if(name==='dbstuff'&&this.options.db)return this.options.db
    if(name.endsWith('Exception')||name==='Error')return new RuleError(name,args)
    throw Error('Unknown rule object '+name)
  }
  declare(name,fn){
    if(!Object.hasOwn(this.overrides,name))this.f[name]=fn
  }
  invoke(name,args) {
    if(typeof name==='function')return name(...args)
    const key=R.str(name).toLowerCase().replace(/^\\/,'')
    const fn=this.f[key]
    if(typeof fn!=='function')throw Error('Missing rule '+key)
    return fn(...(fn.name.startsWith('rule_')?args:args.map(R.value)))
  }
  include(file,local=this.globals,once=false,required=true){
    const id=idOf(file)
    if(once&&this.loaded.has(id))return true
    const run=this.options.extensions?.get(id)??this.resources.extensions.get(id)??this.resources.modules.get(id)
    if(!run){
      this.options.onMissing?.(id)
      if(required||this.options.strict)throw Error('Missing bundled module '+id+' via '+this.frames.join(' > '))
      return false
    }
    if(this.frames.length>=72)throw RangeError('Include recursion '+id)
    this.loaded.add(id)
    this.frames.push(id)
    try{return run(this,local)}
    finally{this.frames.pop()}
  }
  emit(...parts){
    const target=this.buffers.at(-1)
    for(const v of parts)if(v!=null)target.push(R.str(v))
  }
  exit(v=null){
    if(typeof v!=='number'&&v!=null)this.emit(v)
    throw new Finish(typeof v==='number'?v:0)
  }
  get output(){return this.buffers.map(b=>b.join('')).join('')}
  run(entry) {
    try{this.include(entry)}
    catch(e){if(!(e instanceof Finish))throw e;this.exitCode=e.code}
    return this
  }
  skillValue(local,key){return field(local,key).value}
  skillCondition(local,expr){
    if(local.key==='binglai_pot'||local.key==='binglai_food'){
      const [vessel,...ingredients]=R.vals(this.f.binglai_inventory(local.data))
      return local.key==='binglai_pot'?vessel>0:ingredients.some(n=>n>0)
    }
    return condition(local,expr)
  }
  applySkillEffect(local,...args){return applyEffect(this,local,...args)}
}
