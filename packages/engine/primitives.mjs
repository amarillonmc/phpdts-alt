import * as R from './values.mjs'
import {collections} from './collections.mjs'
import {strings} from './strings.mjs'
import {patterns} from './patterns.mjs'
import {time} from './time.mjs'
import {codecs} from './codecs.mjs'
import {files} from './resources.mjs'
const {str, int, num, bool, list, vals, keys, isArray, record, put}=R
export const constants=Object.freeze({
  TRUE:true,FALSE:false,NULL:null,DIRECTORY_SEPARATOR:'/',PHP_INT_MAX:Number.MAX_SAFE_INTEGER,
  PHP_VERSION:'7.4.33',PHP_SAPI:'http',E_ALL:32767,INF:Infinity,
  EXTR_REFS:256,EXTR_PREFIX_ALL:3,EXTR_OVERWRITE:0,EXTR_SKIP:1,
  JSON_ERROR_NONE:0,JSON_HEX_TAG:1,JSON_HEX_AMP:2,JSON_HEX_APOS:4,JSON_HEX_QUOT:8,
  JSON_UNESCAPED_UNICODE:256,JSON_UNESCAPED_SLASHES:64,JSON_INVALID_UTF8_SUBSTITUTE:2097152,
  JSON_PRETTY_PRINT:128,JSON_THROW_ON_ERROR:4194304,
  PREG_SPLIT_NO_EMPTY:1,PREG_SET_ORDER:2,PREG_PATTERN_ORDER:1,PREG_OFFSET_CAPTURE:256,
  ENT_QUOTES:3,ENT_COMPAT:2,ENT_SUBSTITUTE:8,ENT_HTML5:48,
  FILTER_VALIDATE_FLOAT:259,FILTER_VALIDATE_INT:257,
  LOCK_SH:1,LOCK_EX:2,LOCK_UN:3,LOCK_NB:4,FILE_APPEND:8,
  STR_PAD_LEFT:0,STR_PAD_RIGHT:1,STR_PAD_BOTH:2,
  MT_RAND_MT19937:0,SORT_NUMERIC:1,SORT_STRING:2,MYSQLI_ASSOC:1,GLOB_BRACE:1024,PHP_SESSION_ACTIVE:2
})
function compareVersion(a,b,op){
  let x=str(a).split('.'),y=str(b).split('.'),n=0
  for(let i=0;i<Math.max(x.length,y.length)&&!n;i++)n=Math.sign(int(x[i])-int(y[i]))
  return op?({'<':n<0,'>':n>0,'>=':n>=0,'<=':n<=0,'==':!n,'!=':!!n})[op]:n
}
function extreme(args,desc){
  const a=args.length===1&&isArray(args[0])?vals(args[0]):args
  if(!a.length)return false
  let v=a[0]
  for(let i=1;i<a.length;i++)if(R.cmp(a[i],v)*(desc?1:-1)>0)v=a[i]
  return v
}
const kind=v=>v==null?'NULL':isArray(v)?'array':typeof v==='number'?Number.isInteger(v)?'integer':'double':typeof v
const fixed={
  ...strings,is_array:isArray,is_numeric:R.isNum,is_bool:v=>typeof v==='boolean',
  is_int:Number.isInteger,is_string:v=>typeof v==='string',
  is_scalar:v=>['boolean','number','string'].includes(typeof v),is_finite:v=>Number.isFinite(num(v)),
  ctype_digit:v=>/^[0-9]+$/.test(typeof v==='number'&&v>=0&&v<=255?String.fromCharCode(v):str(v)),
  filter_var:(v,m)=>{
    const s=str(v).trim()
    if(m===257)return /^[+-]?(?:0|[1-9]\d*)$/.test(s)?int(v):false
    if(m===259)return R.isNum(s)?num(s):false
    return s
  },
  mb_substr:(s,start,len=null)=>{
    const a=Array.from(str(s)),i=int(start)<0?Math.max(0,a.length+int(start)):int(start)
    return a.slice(i,len==null?undefined:int(len)<0?int(len):i+int(len)).join('')
  },
  gettype:kind,intval:R.int,floatval:R.num,
  pi:()=>Math.PI,cos:x=>Math.cos(num(x)),sqrt:x=>Math.sqrt(num(x)),abs:x=>Math.abs(num(x)),
  floor:x=>Math.floor(num(x)),ceil:x=>Math.ceil(num(x)),round:R.round,pow:(x,y)=>Math.pow(num(x),num(y)),
  min:(...a)=>extreme(a,false),max:(...a)=>extreme(a,true),
  fmod:(a,b)=>num(a)%num(b),intdiv:(a,b)=>Math.trunc(int(a)/int(b)),
  log:(x,base=Math.E)=>Math.log(num(x))/Math.log(num(base)),
  getrandmax:()=>0x7fffffff,version_compare:compareVersion,
  method_exists:(o,k)=>!!o&&typeof o[str(k)]==='function',
  headers_sent:()=>false,ini_set:()=>'',set_error_handler:()=>null,error_reporting:()=>0,
  set_time_limit:()=>true,session_status:()=>2,session_start:()=>true,session_write_close:()=>true,
  getmypid:()=>process.pid,ob_implicit_flush:()=>null
}
const namer=fn=>str(fn).toLowerCase().replace(/^\\/,'')
export function primitives(c){
  const current=()=>c.buffers.at(-1)
  const clean=()=>c.buffers.length>1?c.buffers.pop().join(''):false
  const exists=fn=>typeof fn==='string'&&typeof c.f[namer(fn)]==='function'
  return Object.assign(R.scope(),fixed,collections(c),patterns(c),time(c),codecs(c),files(c),{
    rand:c.random,mt_rand:c.random,mt_srand:c.reseed,
    defined:k=>Object.hasOwn(c.constants,k),define:(k,v)=>{if(Object.hasOwn(c.constants,k))return false;c.constants[k]=v;return true},
    function_exists:exists,is_callable:fn=>typeof fn==='function'||exists(fn),
    call_user_func:(fn,...args)=>c.invoke(fn,args),call_user_func_array:(fn,args)=>c.invoke(fn,vals(args)),
    getenv:k=>Object.hasOwn(c.env,k)?c.env[k]:false,
    ob_start:()=>{c.buffers.push([]);return true},
    ob_get_level:()=>c.buffers.length-1,ob_get_clean:clean,
    ob_get_contents:()=>current().join(''),
    ob_clean:()=>{current().length=0;return true},
    ob_end_clean:()=>clean()!==false,ob_end_flush:()=>{const v=clean();if(v!==false)c.emit(v);return v!==false},
    error_log:msg=>{c.options.onLog?.(str(msg));return true},
    var_dump:(...args)=>{for(const a of args)c.emit(JSON.stringify(R.plain(a))+'\n')},
    var_export:(a,ret=false)=>{const s=JSON.stringify(R.plain(a));if(ret)return s;c.emit(s)},
    http_response_code:n=>{const code=c.status;if(n)c.status=int(n);return code},
    header:(line,replace=true,status=0)=>{
      const match=/^([A-Za-z0-9-]+):\s*([^\r\n]*)$/.exec(str(line))
      if(!match)return
      const k=match[1].toLowerCase()
      c.headers.set(k,match[2])
      if(int(status)>=100&&int(status)<=599)c.status=int(status)
      else if(k==='location'&&c.status===200)c.status=302
    },
    setcookie:(key,v='',expires=0,path='/')=>{c.cookies.set(str(key),{value:str(v),expires:int(expires),path});return true}
  })
}
