// Static source migration only. No PHP parser or template compiler ships in the game.
// Lower variables to explicit request-local scopes and emit real JavaScript control flow.
import {walk} from './files.mjs'
import path from 'node:path'

const q = JSON.stringify
const props=(name,key)=>/^[a-zA-Z_$][\w$]*$/.test(key)?name+'.'+key:name+'['+q(key)+']'
const globals=new Set(['_ENV','_GET','_POST','_COOKIE','_SERVER','_FILES','_SESSION','_REQUEST'])
const builtRefs = {
  preg_match:[2],preg_match_all:[2],str_replace:[3],str_ireplace:[3],preg_replace:[4],preg_replace_callback:[4],
  sort:[0],rsort:[0],asort:[0],arsort:[0],ksort:[0],krsort:[0],usort:[0],uasort:[0],
  shuffle:[0],array_pop:[0],array_push:[0],array_shift:[0],array_unshift:[0],array_splice:[0],
  array_walk:[0],parse_str:[1],exec:[1,2],fscanf:[2],strtr:[],flock:[2]
}
const normalize=name=>name.toLowerCase().replace(/^\\/,'')
const qualify=(ns,name)=>normalize(ns?ns+'\\'+name:name)
const mutable = n=>['variable','offsetlookup','propertylookup','call','retif','assign'].includes(n?.kind)
const isAddress = n=>['variable','offsetlookup','propertylookup'].includes(n?.kind)
const refArgs = n=>n.arguments.flatMap((arg,i)=>arg.byref?[i]:[])
const part = v=>v[0]==='('&&v.at(-1)===')'?v:'('+v+')'
const wrap = lines => '{\n'+lines.split('\n').map(l=>l?'  '+l:l).join('\n')+'\n}'
const basic=(x)=>x?.kind==='identifier'?x.name:x
export class Symbols {
  constructor() {
    this.byRef=new Map(Object.entries(builtRefs))
    this.returnsRef=new Set()
    this.names=new Set()
    this.calls=new Set()
    this.declarations=new Map()
  }
  collect(ast,file) {
    let ns=''
    walk(ast,n=>{
      if(n.kind==='namespace')ns=n.name
      if(n.kind!=='function')return
      const id=qualify(ns,n.name.name)
      this.names.add(id)
      if(n.byref)this.returnsRef.add(id)
      const args=refArgs(n)
      if(args.length)this.byRef.set(id,[...new Set([...(this.byRef.get(id)||[]),...args])])
      if(!this.declarations.has(id))this.declarations.set(id,[])
      this.declarations.get(id).push([file,n.loc.start.line])
    })
  }
}

// Explicit control-flow labels are needed for battle settlement, exit checks and cooldowns.
// Every target in BUFFALO lies in a block or conditional, outside loops and try/finally.
function markTargets(ast){
  const targets=new WeakMap()
  function descend(obj){
    if(!obj||typeof obj!=='object')return []
    if(obj.kind==='label')return [obj.name.name]
    let list=[]
    for(const k in obj)if(!['loc','attrGroups'].includes(k))list.push(...descend(obj[k]))
    if(list.length)targets.set(obj,list)
    return obj.kind==='function'||obj.kind==='closure'?[]:list
  }
  descend(ast)
  return targets
}
export class Emitter {
  constructor(file,source,ast,symbols,options={}) {
    this.file=file
    this.source=source
    this.ast=ast
    this.symbols=symbols
    this.ns=''
    this.name=''
    this.returnsRef=false
    this.loops=[]
    this.depth=0
    this.counter=0
    this.options=options
    this.targets=source.includes('goto')?markTargets(ast):new WeakMap()
  }
  fail(n,reason){
    throw Error(this.file+':'+n?.loc?.start?.line+' '+reason+' '+this.source.slice(n?.loc?.start?.offset,n?.loc?.end?.offset).slice(0,164))
  }
  uid(prefix='tmp'){return '_'+prefix+(++this.counter)}
  module() {
    const body = this.group(this.ast.children,true)
    const imp=this.options.importPath || path.posix.relative(path.posix.dirname('rules/'+this.file),'engine/values.mjs')
    return '// BUFFALO · '+this.file+' · f9b507c\nimport * as R from '+q(imp)+'\n\nexport default function run(c, $) '+wrap(body+'\nreturn 1;')+'\n'
  }
  resolve(name){
    if(name.startsWith('\\')||!this.ns)return normalize(name)
    let id=qualify(this.ns,name)
    return this.symbols.names.has(id)||name.includes('\\')?id:normalize(name)
  }
  variable(n) {
    if(typeof n.name!=='string')return '$[R.str('+this.expr(n.name)+')]'
    if(n.name==='GLOBALS')return 'c.globals'
    return props(globals.has(n.name)?'c.globals':'$',n.name)
  }
  variableKey(n){
    return typeof n.name==='string'?q(n.name):'R.str('+this.expr(n.name)+')'
  }
  slot(n) {
    if(n.kind==='variable') {
      if(n.name==='GLOBALS')return 'R.temp(c.globals)'
      return 'R.slot('+(globals.has(n.name)?'c.globals':'$')+', '+this.variableKey(n)+')'
    }
    if(n.kind==='offsetlookup')return 'R.child('+this.slot(n.what)+(n.offset?', '+this.expr(n.offset):'')+')'
    if(n.kind==='propertylookup')return 'R.slot('+this.expr(n.what)+', '+this.expr(n.offset)+')'
    if(n.kind==='call' && this.symbols.returnsRef.has(this.resolve(n.what.name)))return this.call(n,true)
    return 'R.temp('+this.expr(n)+')'
  }
  asValue(n){
    let x=this.expr(n)
    return (mutable(n)||n?.kind==='silent'||n?.kind==='bin'&&n.type==='??')?'R.copy('+x+')':x
  }
  assign(n,v){
    if(n.kind==='variable')return this.variable(n)+' = '+v
    if(n.kind==='list'){
      const id=this.uid('items')
      return '(('+id+') => '+wrap(n.items.flatMap((x,i)=>x?.kind==='entry'?[this.assign(x.value,'R.copy(R.at('+id+', '+(x.key?this.expr(x.key):i)+'))')+';']:[]).join('\n')+'\nreturn '+id+';')+')('+v+')'
    }
    if(!isAddress(n))this.fail(n,'unhandled assignment '+n.kind)
    return this.slot(n)+'.value = '+v
  }
  seq(arr){return arr.map(a=>this.expr(a)).join(', ')}
  call(n,ref=false) {
    const args=n.arguments
    if(n.what.kind==='propertylookup'){
      let obj=this.expr(n.what.what),method=n.what.offset
      const id=method.kind==='identifier'?props(obj,method.name):obj+'['+this.expr(method)+']'
      return id+'('+this.seq(args)+')'
    }
    if(n.what.kind!=='name') {
      let fn=this.expr(n.what)
      return 'c.invoke('+fn+', ['+args.map(a=>isAddress(a)?this.slot(a):this.expr(a)).join(', ')+'])'
    }
    const id=this.resolve(n.what.name)
    this.symbols.calls.add(id)
    if(id==='extract')return 'R.extract($, '+this.seq(args)+')'
    if(id==='compact')return 'R.compact($, ['+this.seq(args)+'])'
    if(id==='get_defined_vars')return 'R.compact($, Object.keys($))'
    if(id==='func_get_args')return 'R.list(_args.map(R.value))'
    if(id==='func_num_args')return '_args.length'
    const refs=this.symbols.byRef.get(id)
    let expr=props('c.f',id)+'('+args.map((a,i)=>refs?.includes(i)&&isAddress(a)?this.slot(a):this.expr(a)).join(', ')+')'
    if(!ref&&this.symbols.returnsRef.has(id))expr='R.value('+expr+')'
    return expr
  }
  binary(n) {
    const a=this.expr(n.left,n.type==='??'?2:0),b=this.expr(n.right)
    switch(n.type){
      case '.':return '(R.str('+a+') + R.str('+b+'))'
      case '+':return 'R.add('+a+', '+b+')'
      case '-':case '*':return '(R.num('+a+') '+n.type+' R.num('+b+'))'
      case '&&':case 'and':return '(R.bool('+a+') && R.bool('+b+'))'
      case '||':case 'or':return '(R.bool('+a+') || R.bool('+b+'))'
      case 'xor':return '(R.bool('+a+') !== R.bool('+b+'))'
      case '??':return '('+a+' ?? '+b+')'
      case '==':case '!=':case '===':case '!==':case '<>':
        return (n.type[0]==='!'||n.type==='<>'?'!':'')+'R.eq('+a+', '+b+(n.type.length===3?', true':'')+')'
      case 'instanceof':return 'c.instanceOf('+a+', '+q(n.right.name)+')'
      case '>':case '>=':case '<':case '<=':return '(R.cmp('+a+', '+b+') '+n.type+' 0)'
      case '<=>':return 'R.cmp('+a+', '+b+')'
      case '/':case '%':case '|':case '&':case '^':case '<<':case '>>':return 'R.arithmetic('+a+', '+q(n.type)+', '+b+')'
      default:this.fail(n,'binary '+n.type)
    }
  }
  arr(n) {
    if(n.items.length===0)return 'R.record()'
    const kv=n.items.some(x=>x.key||x.byRef)
    let items=n.items.map(x=>{
      if(x.unpack)this.fail(x,'array unpack')
      let v=x.byRef?this.slot(x.value):this.asValue(x.value)
      if(!kv)return v
      return (x.key?this.expr(x.key):'null')+', '+v
    })
    let str=items.join(', ')
    if(str.length>180)str='\n'+items.map(s=>'  '+s.replaceAll('\n','\n  ')).join(',\n')+'\n'
    return (kv?'R.dict([':'R.list([')+str+'])'
  }
  expr(n,probe=0){
    if(!n)return 'null'
    if(n.port)return n.port(this)
    if(this.options.tables?.has(n))return this.options.tables.get(n)
    switch(n.kind) {
      case 'string':{
        // Escaped high bytes in binary signatures are not literal Unicode.
        if(/\\x[89abcdef][\da-f]/i.test(n.raw??''))return q(n.value.replace(/[\x80-\xff]/g,ch=>String.fromCharCode(0xdc00+ch.charCodeAt(0))))
        return q(n.value)
      }
      case 'inline':case 'nowdoc':return q(n.value)
      case 'number':return /^0[0-7]+$/.test(n.value)?''+parseInt(n.value,8):n.value.replaceAll('_','')
      case 'boolean':return n.value?'true':'false'
      case 'nullkeyword':return 'null'
      case 'identifier':return q(n.name)
      case 'magic':{
        const m={__LINE__:n.loc.start.line,__FILE__:'/'+this.file,__DIR__:'/'+path.posix.dirname(this.file),__FUNCTION__:this.name,__NAMESPACE__:this.ns}
        if(!(n.value in m))this.fail(n,'magic')
        return q(m[n.value])
      }
      case 'name':return 'c.constant('+q(n.name.replace(/^\\/,''))+')'
      case 'variable':return this.variable(n)
      case 'silent':return this.expr(n.expr)
      case 'array':return this.arr(n)
      case 'encapsedpart':return this.expr(n.expression)
      case 'encapsed':
        return '('+(n.value.map(x=>x.expression?.kind==='string'?this.expr(x):'R.str('+this.expr(x)+')').join(' + ')||'""')+')'
      case 'offsetlookup':case 'propertylookup':
        if(probe)return 'R.lookup('+this.expr(n.what,2)+', '+this.expr(n.offset)+(probe===2?', true':'')+')'
        return 'R.at('+this.expr(n.what)+', '+this.expr(n.offset)+')'
      case 'assignref':return 'R.alias('+this.slot(n.left)+', '+this.slot(n.right)+')'
      case 'assign':
        if(n.operator==='=')return part(this.assign(n.left,this.asValue(n.right)))
        return 'R.modify('+this.slot(n.left)+', '+q(n.operator.slice(0,-1))+', '+this.expr(n.right)+')'
      case 'pre':case 'post':return 'R.increment('+this.slot(n.what)+', '+(n.type==='-'?'-1':'1')+', '+(n.kind==='post')+')'
      case 'unary':
        if(n.type==='!')return '!R.bool('+this.expr(n.what)+')'
        if(n.type==='-')return '(-R.num('+this.expr(n.what)+'))'
        this.fail(n,'unary')
        break
      case 'bin':return this.binary(n)
      case 'empty':return '!R.bool('+this.expr(n.expression,1)+')'
      case 'isset':return '('+n.variables.map(x=>this.expr(x,1)+' != null').join(' && ')+')'
      case 'cast':return ({int:'R.int',string:'R.str',bool:'R.bool',float:'R.num',array:'R.asArray',object:'c.asObject'})[n.type]+'('+this.expr(n.expr)+')'
      case 'retif':{
        const test=this.expr(n.test),alt=this.expr(n.falseExpr)
        if(!n.trueExpr)return '((_v) => R.bool(_v) ? _v : '+alt+')('+test+')'
        return '(R.bool('+test+') ? '+this.expr(n.trueExpr)+' : '+alt+')'
      }
      case 'call':return this.call(n)
      case 'closure':return this.functionBody(n,true)
      case 'include':return 'c.include('+this.expr(n.target)+', $, '+!!n.once+', '+!!n.require+')'
      case 'exit':return 'c.exit('+this.expr(n.expression)+')'
      case 'new':return 'c.create('+q(n.what.name)+', ['+this.seq(n.arguments)+'])'
      case 'variadic':return '...R.vals('+this.expr(n.what)+')'
      case 'eval':{
        // Three arithmetic / field formulas in the native club skill path.
        if(this.file!=='include/game/revclubskills.func.php')this.fail(n,'unexpected eval')
        switch(n.loc.start.line){
          case 174:return 'c.applySkillEffect($, $.snm_key, $.so, $.svars, $.nums)'
          case 340:return 'c.skillCondition($, $.lock)'
          case 652:return 'c.skillValue($, $.skey_value)'
        }
        this.fail(n,'unknown skill expression')
      }
      default:this.fail(n,'expression '+n.kind)
    }
  }
  functionBody(n,closure=false) {
    const id=closure?'closure@'+this.file+':'+n.loc.start.line:qualify(this.ns,n.name.name)
    const previous={loops:this.loops,name:this.name,returnsRef:this.returnsRef,flow:this.flow}
    this.loops=[]
    this.name=id
    this.returnsRef=!!n.byref
    const params=n.arguments.map(p=>p.name.name)
    const refs=refArgs(n)
    const use=(n.uses||[])
    const local=use.length?'_captured':'R.scope()'
    const head=['const $ = R.bindArgs('+local+', _args, '+q(params)+(refs.length?', '+q(refs):'')+');']
    for(let i=0;i<params.length;i++){
      const arg=n.arguments[i]
      if(arg.value)head.push('if (_args.length <= '+i+') '+props('$',params[i])+' = '+this.expr(arg.value)+';')
      if(arg.variadic)head.push(props('$',params[i])+' = R.list(_args.slice('+i+').map(R.value));')
    }
    const content=n.nativeBody??this.group(n.body.children)
    const pureName='rule_'+id.replace(/[^A-Za-z0-9_]/g,'_')
    const needsRelease=!use.length && (refs.length||/R\.(?:alias|extract)\(/.test(content))
    const statements=content+'\nreturn null;'
    const body='function '+pureName+'(..._args) '+wrap(head.join('\n')+'\n'+(needsRelease?'try '+wrap(statements)+' finally { R.release($); }':statements))
    Object.assign(this,previous)
    if(closure){
      if(!use.length)return body
      const captures=use.map(v=>v.byref?'R.alias(R.slot(_captured, '+q(v.name)+'), '+this.slot(v)+');':props('_captured',v.name)+' = R.copy('+this.expr(v)+');')
      return '(() => '+wrap('const _captured = R.scope();\n'+captures.join('\n')+'\nreturn '+body+';')+')()'
    }
    return 'c.declare('+q(id)+', '+body+');'
  }
  group(children,hoist=false){
    const labels=children.some(x=>x.kind==='label'||this.targets.has(x))
    const defs=[],statements=[]
    for(const n of children){
      if(hoist&&n.kind==='function'){
        if(!this.options.skip?.(this.file,qualify(this.ns,n.name.name)))defs.push(this.functionBody(n))
      } else statements.push(n)
    }
    const prev=this.flow
    this.flow=labels
    let body=this.sequence(statements)
    if(labels)body='let _jump = null;\n_flow: while (true) '+wrap('c.tick();\n'+body+'\nif (_jump) throw Error("Missing target "+_jump);\nbreak;')
    this.flow=prev
    return [...defs,body].join('\n')
  }
  sequence(nodes){
    if(!this.flow)return nodes.map(n=>this.stmt(n)).filter(Boolean).join('\n')
    let chunk=[],output=[]
    const flush=()=>{if(chunk.length)output.push('if (!_jump) '+wrap(chunk.join('\n')));chunk=[]}
    for(const n of nodes){
      if(n.kind==='label'||this.targets.has(n)){
        flush()
        output.push(this.stmt(n))
      } else {
        const saved=this.flow
        this.flow=false
        chunk.push(this.stmt(n))
        this.flow=saved
      }
    }
    flush()
    return output.join('\n')
  }
  block(n,head='') {
    if(!n)return '{}'
    const previous=this.flow
    this.flow=previous && this.targets.has(n)
    let code=n.kind==='block'?this.sequence(n.children):this.stmt(n)
    this.flow=previous
    return wrap(head+code)
  }
  loop(n,cb) {
    const id=this.uid('loop')
    this.loops.push({id,mode:n.kind})
    let code=cb(id)
    this.loops.pop()
    return code
  }
  stmt(n) {
    const src=this.options.includeLines?'// L'+n.loc.start.line+'\n':''
    switch(n.kind){
      case 'noop':return ''
      case 'function':return this.functionBody(n)
      case 'block':return this.block(n)
      case 'namespace':{
        let ns=this.ns
        this.ns=n.name
        let code=this.group(n.children,true)
        this.ns=ns
        return wrap(code)
      }
      case 'constantstatement':
        return n.constants.map(x=>'c.f.define('+q(basic(x.name))+', '+this.expr(x.value)+');').join('\n')
      case 'expressionstatement':{
        let expr=this.expr(n.expression)
        if(n.expression.kind==='assign'&&n.expression.operator==='='&&n.expression.left.kind!=='list'&&expr.startsWith('('))expr=expr.slice(1,-1)
        return src+expr+';'
      }
      case 'global':
        return n.items.map(v=>'R.alias(R.slot($, '+this.variableKey(v)+'), R.slot(c.globals, '+this.variableKey(v)+'));').join('\n')
      case 'static':
        return n.variables.map(s=>{
          const name=this.variableKey(s.variable||s)
          return 'R.alias(R.slot($, '+name+'), c.localStatic('+q(this.name||this.file)+', '+name+', () => '+this.expr(s.defaultValue)+'));'
        }).join('\n')
      case 'unset':
        return n.variables.map(x=>{
          if(x.kind==='variable')return 'R.remove('+(globals.has(x.name)?'c.globals':'$')+', '+this.variableKey(x)+');'
          return 'R.remove('+this.expr(x.what)+', '+this.expr(x.offset)+');'
        }).join('\n')
      case 'echo':return 'c.emit('+this.seq(n.expressions)+');'
      case 'inline':return n.value?'c.emit('+q(n.value)+');':''
      case 'return':
        return 'return '+(n.expr&&this.returnsRef?this.slot(n.expr):this.expr(n.expr))+';'
      case 'if':{
        let test='R.bool('+this.expr(n.test)+')'
        if(this.flow){
          const targets=this.targets.get(n.body)||[]
          test=(targets.length?q(targets)+'.includes(_jump) || ':'')+'(!_jump && '+test+')'
        }
        let code='if ('+test+') '+this.block(n.body)
        if(n.alternate) {
          const alt=n.alternate
          if(this.flow&&!this.targets.has(alt)){
            this.flow=false
            code+=' else if (!_jump) '+this.block(alt)
            this.flow=true
          }else code+=' else '+(alt.kind==='if'?this.stmt(alt):this.block(alt))
        }
        return src+code
      }
      case 'for':return this.loop(n,id=>id+': for ('+this.seq(n.init)+'; '+(n.test.length?'R.bool(('+this.seq(n.test)+'))':'true')+'; '+this.seq(n.increment)+') '+this.block(n.body,'c.tick();\n'))
      case 'while':return this.loop(n,id=>id+': while (R.bool('+this.expr(n.test)+')) '+this.block(n.body,'c.tick();\n'))
      case 'do':return this.loop(n,id=>id+': do '+this.block(n.body,'c.tick();\n')+' while (R.bool('+this.expr(n.test)+'));')
      case 'foreach':return this.loop(n,id=>{
        const src=id+'Source',k=id+'Key'
        const binds=['c.tick();']
        if(n.key)binds.push(this.assign(n.key,k)+';')
        if(n.value.byref)binds.push('R.alias('+this.slot(n.value)+', R.slot('+src+', '+k+'));')
        else binds.push(this.assign(n.value,'R.copy('+src+'['+k+'])')+';')
        return 'const '+src+' = '+this.expr(n.source)+';\n'+id+': for (const '+k+' of R.keys('+src+')) '+this.block(n.body,binds.join('\n')+'\n')
      })
      case 'switch':return this.loop(n,id=>{
        const test=id+'Test'
        let cases=n.body.children.map(s=>{
          const title=s.test?'case R.eq('+test+', '+this.expr(s.test)+'):':'default:'
          return title+' '+this.block(s.body)
        })
        return 'const '+test+' = '+this.expr(n.test)+';\n'+id+': switch (true) '+wrap(cases.join('\n'))
      })
      case 'break':case 'continue':{
        const target=this.loops.at(-Number(n.level?.value||1))
        if(!target)this.fail(n,'no loop')
        return (n.kind==='continue'&&target.mode!=='switch'?'continue':'break')+' '+target.id+';'
      }
      case 'goto':return '_jump = '+q(n.label.name)+'; continue _flow;'
      case 'label':return 'if (_jump === '+q(n.name.name)+') _jump = null;'
      case 'throw':return 'throw '+this.expr(n.what)+';'
      case 'try':{
        let txt='try '+this.block(n.body)
        if(n.catches.length)txt+=' catch (_error) '+wrap(n.catches.map(k=>{
          const when=k.what.map(x=>'c.catches(_error, '+q(x.name)+')').join(' || ')
          return 'if ('+when+') '+this.block(k.body,k.variable?this.assign(k.variable,'_error')+';\n':'')
        }).join(' else ')+' else throw _error;')
        if(n.always)txt+=' finally '+this.block(n.always)
        return txt
      }
      default:this.fail(n,'statement '+n.kind)
    }
  }
}