import * as R from './values.mjs'
import * as B from './bytes.mjs'
const {str, int, num, bool, list, vals, keys, isArray, record, put}=R
const bytes=x=>B.bytes(str(x))
const splitBytes=(s,n)=>{const a=[],b=bytes(s);for(let i=0;i<b.length;i+=n)a.push(B.text(b.subarray(i,i+n)));return list(a)}
const defaultSpace=' \n\r\t\v\0'
const escaped=x=>str(x).replace(/[.*+?^\${}()|[\]\\]/g,'\\$&')
function trim(s,cut=defaultSpace,onlyEnd=false){
  s=str(s)
  let i=0,j=s.length
  if(!onlyEnd)while(i<j&&cut.includes(s[i]))i++
  while(j>i&&cut.includes(s[j-1]))j--
  return s.slice(i,j)
}
const htmlChars={'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#039;'}
const htmlCodes={amp:'&',lt:'<',gt:'>',quot:'"',apos:"'",nbsp:'\u00a0',hellip:'…',times:'×',copy:'©',ndash:'–',mdash:'—',middot:'·',laquo:'«',raquo:'»'}
export function escapeHtml(s,flags=3,encoding='UTF-8',double=true) {
  return str(s).replace(/[&<>"']/g,(ch,offset,t)=>{
    if(ch==='"'&&!(flags&2)||ch==="'"&&!(flags&1))return ch
    if(ch==='&'&&!double&&/^&(?:amp|lt|gt|quot|apos|#(?:\d+|x[\da-f]+));/i.test(t.slice(offset)))return ch
    if(ch==="'"&&(flags&48))return '&apos;'
    return htmlChars[ch]
  })
}
// A battle line is stored as text ready for the original HTML templates.
// Keep apostrophes and backslashes as entities through rule queries and
// replay snapshots. Text nodes and input values decode exactly one layer.
export function battleLine(text,limit=30){
  const line=Array.from(text.normalize('NFC')).slice(0,limit).join('').replace(/[\p{C}]/gu,'')
  return escapeHtml(line).replaceAll('\\','&#92;')
}
export function htmlDecode(s,flags=3,full=true) {
  return str(s).replace(/&(#(?:\d+|[xX][\dA-Fa-f]+)|[a-zA-Z]+);/g,(all,entity)=>{
    let v=htmlCodes[entity]
    if(entity[0]==='#'){
      const id=parseInt(entity.slice(entity[1].toLowerCase()==='x'?2:1),entity[1].toLowerCase()==='x'?16:10)
      if(id>0&&id<0x110000)v=String.fromCodePoint(id)
    }
    if(!v||v==='"'&&!(flags&2)||v==="'"&&!(flags&1)||!full&&!Object.hasOwn(htmlChars,v))return all
    return v
  })
}
function substr(s,i,len=null){
  i=int(i)
  const b=bytes(s), start=i<0?Math.max(0,b.length+i):i
  if(start>b.length)return false
  return B.text(b.subarray(start,len==null?undefined:len<0?int(len):start+int(len)))
}
function position(s,t,off=0,last=false,ignoreCase=false){
  s=str(s)
  t=typeof t==='number'?String.fromCharCode(t):str(t)
  if(!t)return false
  const b=bytes(ignoreCase?s.toLowerCase():s),f=bytes(ignoreCase?t.toLowerCase():t)
  const start=int(off)
  let pos
  if(last){
    pos=b.lastIndexOf(f,start<0?start:undefined)
    if(start>0&&pos<start)pos=-1
  }else pos=b.indexOf(f,start)
  return pos===-1?false:pos
}
const comp=(a,b)=>Math.sign(Buffer.compare(bytes(a),bytes(b)))
function replace(search,replacement,target,count){
  const from=isArray(search)?vals(search).map(str):[str(search)]
  const to=isArray(replacement)?vals(replacement).map(str):[str(replacement)]
  let n=0
  const apply=x=>{
    let s=str(x)
    for(const [i,p] of from.entries()){
      if(!p)continue
      const rep=isArray(replacement)?to[i]??'':to[0]
      const parts=s.split(p)
      n+=parts.length-1
      if(parts.length>1)s=parts.join(rep)
    }
    return s
  }
  const out=mapString(target,apply)
  if(count)count.value=n
  return out
}
export function mapString(s,fn){
  if(!isArray(s))return fn(str(s))
  const out=record()
  for(const k of keys(s))put(out,k,fn(str(s[k])))
  return out
}
function tr(s,from,to){
  if(isArray(from)){
    const ks=keys(from).map(str).filter(Boolean).sort((a,b)=>b.length-a.length)
    if(!ks.length)return str(s)
    return str(s).replace(new RegExp(ks.map(escaped).join('|'),'gu'),m=>str(from[m]))
  }
  return [...str(s)].map(ch=>to[from.indexOf(ch)]??ch).join('')
}
function pad(s,n,padding=' ',side=1){
  const len=int(n)-B.length(str(s))
  if(len<=0||!padding)return str(s)
  if(len>1e6)throw RangeError('Invalid pad length')
  const fill=k=>padding.repeat(Math.ceil(k/padding.length)).slice(0,k)
  const before=side===0?len:side===1?0:Math.floor(len/2)
  return fill(before)+str(s)+fill(len-before)
}
function sprintf(f,...args){
  let j=0
  return str(f).replace(/%(?:(\d+)\$)?([-+ 0]+)?(\d+)?(?:\.(\d+))?([%bcdiuoxXefs])/g,(m,i,flags='',w=0,d,type)=>{
    if(type==='%')return '%'
    const v=args[i?i-1:j++]
    let s
    if(type==='s')s=str(v).slice(0,d==null?undefined:+d)
    else if(type==='f')s=R.round(v,d??6).toFixed(+(d??6))
    else if(type==='e')s=num(v).toExponential(+(d??6))
    else if(type==='c')s=B.code(int(v)&255)
    else if(type==='b'||type==='o'||type==='x'||type==='X'){
      s=(int(v)>>>0).toString(type==='b'?2:type==='o'?8:16)
      if(type==='X')s=s.toUpperCase()
    }else s=''+(type==='u'?int(v)>>>0:int(v))
    if(type!=='s'&&flags.includes('+')&&num(v)>=0)s='+'+s
    return pad(s,w,flags.includes('0')?'0':' ',flags.includes('-')?1:0)
  })
}
const rawurlencode=s=>encodeURIComponent(str(s).toWellFormed()).replace(/[!'()*]/g,ch=>'%'+ch.charCodeAt(0).toString(16).toUpperCase())
export function addslashes(s){return str(s).replace(/[\0\\'"]/g,ch=>'\\'+(ch==='\0'?'0':ch))}
export const upper=s=>str(s).replace(/[a-z]/g,ch=>ch.toUpperCase())
export const lower=s=>str(s).replace(/[A-Z]/g,ch=>ch.toLowerCase())
export const strings={
  strval:str,trim,rtrim:(s,c)=>trim(s,c,true),substr,str_replace:replace,strtr:tr,str_pad:pad,sprintf,
  strlen:s=>B.length(str(s)),mb_strlen:s=>[...str(s)].length,
  mb_strpos:(s,t,i=0)=>{const a=[...str(s)],x=a.slice(0,int(i)).join('').length,p=str(s).indexOf(str(t),x);return p<0?false:[...str(s).slice(0,p)].length},
  strpos:position,stripos:(s,t,i)=>position(s,t,i,false,true),strrpos:(s,t,i)=>position(s,t,i,true),
  strstr:(s,t,before=false)=>{const p=position(s,t);return p===false?false:before?substr(s,0,p):substr(s,p)},
  strpbrk:(s,t)=>{s=str(s);for(let i=0;i<s.length;i++)if(str(t).includes(s[i]))return s.slice(i);return false},
  strcmp:comp,strcasecmp:(a,b)=>comp(lower(a),lower(b)),strtolower:lower,strtoupper:upper,
  ucfirst:s=>upper(str(s).slice(0,1))+str(s).slice(1),
  str_split:(s,n=1)=>int(n)<=0?false:!str(s)?list(['']):splitBytes(s,int(n)),
  str_repeat:(s,n)=>{if(int(n)<0)return false;if(B.length(str(s))*int(n)>32e6)throw RangeError('Excessive repetition');return str(s).repeat(int(n))},
  substr_count:(s,t,i=0,n=null)=>!str(t)?false:str(substr(s,i,n)).split(str(t)).length-1,
  substr_replace:(s,v,i,n=null)=>{
    const b=bytes(s),start=int(i)<0?Math.max(0,b.length+int(i)):Math.min(b.length,int(i))
    const end=n==null?b.length:int(n)<0?Math.max(start,b.length+int(n)):start+int(n)
    return B.text(Buffer.concat([b.subarray(0,start),bytes(v),b.subarray(end)]))
  },
  explode:(sep,s,limit=null)=>{
    sep=str(sep)
    if(!sep)return false
    const a=str(s).split(sep)
    if(limit!=null){
      limit=int(limit)||1
      if(limit<0)return list(a.slice(0,limit))
      if(a.length>limit)a.splice(limit-1,a.length,a.slice(limit-1).join(sep))
    }
    return list(a)
  },
  implode:(sep,a)=>{
    if(isArray(sep)){const x=a;a=sep;sep=x??''}
    return B.normalize(vals(a).map(str).join(str(sep)))
  },
  addslashes,mysql_real_escape_string:addslashes,
  stripslashes:s=>str(s).replace(/\\([\s\S]|$)/g,(m,ch)=>ch==='0'?'\0':ch),
  htmlspecialchars:(s,f=2,enc,d)=>escapeHtml(s,f,enc,d),htmlspecialchars_decode:(s,f=2)=>htmlDecode(s,f,false),
  html_entity_decode:(s,f=2)=>htmlDecode(s,f),
  nl2br:(s,xml=true)=>str(s).replace(/\r\n|\n\r|[\n\r]/g,m=>(xml?'<br />':'<br>')+m),
  strip_tags:(s,allowed='')=>str(s).replace(/<!--[\s\S]*?-->|<\?(?:php)?[\s\S]*?\?>|<\/?([a-z][\w:.-]*)(?:\s[^<>]*)?\/?>/gi,(m,k)=>k&&lower(allowed).includes('<'+lower(k)+'>')?m:''),
  rawurlencode,urlencode:s=>rawurlencode(s).replaceAll('%20','+').replaceAll('~','%7E'),
  urldecode:s=>{s=str(s).replaceAll('+',' ');try{return decodeURIComponent(s)}catch{return s}},
  ord:s=>bytes(s)[0]??0,chr:n=>B.code(int(n)&255),
  pack:B.pack,unpack:(fmt,s)=>R.from(B.unpack(fmt,s)),
  bin2hex:s=>bytes(s).toString('hex'),
  base64_encode:s=>bytes(s).toString('base64'),
  base64_decode:(s,strict=false)=>{
    s=str(s).replace(/\s/g,'')
    if(strict&&(!/^[A-Za-z0-9+/]*={0,2}$/.test(s)||s.length%4===1))return false
    return B.text(Buffer.from(s,'base64'))
  },
  number_format:(x,precision=0,decimal='.',separator=',')=>{
    let [a,b]=R.round(x,precision).toFixed(Math.max(0,int(precision))).split('.')
    a=a.replace(/\B(?=(\d{3})+(?!\d))/g,separator)
    return b?a+decimal+b:a
  }
}
