// Club configuration supports field reads, comparisons and arithmetic only.
// There is no code evaluation, dynamic property invocation or access to globals
// outside the named stat being upgraded.
import * as R from './values.mjs'
const pathRE=/^\$?([A-Za-z_]\w*)((?:\['[\w-]+'\])*)$/
function parts(key) {
  const match=pathRE.exec(key)
  if(!match)throw Error('Invalid stat path '+key)
  const names=[match[1],...[...match[2].matchAll(/\['([\w-]+)'\]/g)].map(m=>m[1])]
  if(names.some(k=>['constructor','prototype','__proto__','GLOBALS'].includes(k)))throw Error('Invalid stat')
  return names
}
export function field(local,key,write=false) {
  const [base,...names]=parts(key)
  if(!write){
    let v=R.at(local,base)
    for(const k of names)v=R.at(v,k)
    return {value:v}
  }
  let ref=R.slot(local,base)
  for(const name of names)ref=R.child(ref,name)
  return ref
}
export function applyEffect(c,local,path,op,value,amount){
  if(typeof op==='string'&&op.endsWith('='))op=op.slice(0,-1)
  if(!['+','-','*','/',''].includes(op)||!R.isNum(value))throw Error('Invalid stat modifier '+JSON.stringify([path,op,value,amount]).slice(0,200))
  const target=field(c.globals,path,true)
  const delta=R.num(value)*R.num(amount)
  return target.value=op?R.arithmetic(target.value,op,delta):delta
}
const precedence={'||':1,'&&':2,'==':3,'!=':3,'===':3,'!==':3,'>':4,'>=':4,'<':4,'<=':4,'+':5,'-':5,'*':6,'/':6,'%':6}
const token=/\s*(\$[A-Za-z_]\w*(?:\['[\w-]+'\])*|strpos|is_numeric|isset|empty|true|false|null|'[^']*'|"[^"]*"|\d+(?:\.\d+)?|===|!==|&&|\|\||==|!=|>=|<=|[,<>!()+*/%-])/iy
function compare(a,op,b){
  switch(op){
    case '||':return R.bool(a)||R.bool(b)
    case '&&':return R.bool(a)&&R.bool(b)
    case '==':case '===':return R.eq(a,b,op==='===')
    case '!=':case '!==':return !R.eq(a,b,op==='!==')
    case '>':return R.cmp(a,b)>0
    case '<':return R.cmp(a,b)<0
    case '>=':return R.cmp(a,b)>=0
    case '<=':return R.cmp(a,b)<=0
    default:return R.arithmetic(a,op,b)
  }
}
export function condition(local,expr){
  const input=R.str(expr).trim(),tokens=[]
  for(let i=0;i<input.length;){
    token.lastIndex=i
    const m=token.exec(input)
    if(!m||tokens.length>200)throw Error('Invalid unlock condition: '+input.slice(0,128))
    tokens.push(m[1])
    i=token.lastIndex
  }
  let i=0
  function atom(){
    const t=tokens[i++]
    if(!t)throw Error('Incomplete unlock condition')
    if(t==='('){
      const v=read()
      if(tokens[i++]!==')')throw Error('Unclosed unlock condition')
      return v
    }
    if(t==='!')return !R.bool(atom())
    if(t==='-')return -R.num(atom())
    if(t[0]==='$')return field(local,t).value
    if(t[0]==="'"||t[0]==='"')return t.slice(1,-1)
    if(t==='strpos'){
      if(tokens[i++]!=='(')throw Error('Missing opening parenthesis')
      const a=read()
      if(tokens[i++]!==',')throw Error('Missing second argument')
      const b=read()
      if(tokens[i++]!==')')throw Error('Missing closing parenthesis')
      const index=R.str(a).indexOf(R.str(b))
      return index<0?false:index
    }
    if(t==='is_numeric')return R.isNum(atom())
    if(t==='isset')return atom()!=null
    if(t==='empty')return !R.bool(atom())
    if(t.toLowerCase()==='true')return true
    if(t.toLowerCase()==='false')return false
    if(t.toLowerCase()==='null')return null
    if(R.isNum(t))return +t
    throw Error('Unknown unlock operand')
  }
  function read(min=1){
    let left=atom()
    while(precedence[tokens[i]]>=min){
      const op=tokens[i++]
      left=compare(left,op,read(precedence[op]+1))
    }
    return left
  }
  const answer=read()
  if(i<tokens.length)throw Error('Invalid unlock expression')
  return R.bool(answer)
}
