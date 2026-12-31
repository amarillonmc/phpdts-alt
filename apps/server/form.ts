import {Notice, type Fields,type Request,value} from './contracts.ts'

const keyName=/^[\p{L}\d_.:\-]{1,128}$/u
const reserved=new Set(['constructor','prototype','__proto__','GLOBALS','_SERVER','_GET','_POST','_COOKIE','_ENV','_SESSION','_REQUEST','_FILES'])
function checkKey(name:string){
  if(!keyName.test(name)||reserved.has(name))throw new Notice('field_name')
}
// Browser forms use bracketed names for decks, talents and item projections.
// Leave every value a string, including a literal 0 and decimal identifiers.
export function parseFields(data:string):Fields{
  const result:Fields=Object.create(null)
  const next=new Map<Fields,number>()
  let count=0
  for(const [key,text] of new URLSearchParams(data)){
    if(!key)continue
    if(++count>2500||key.length>312||text.length>262144||text.includes('\0'))throw new Notice('body_size',413)
    const parts=key.split('[')
    if(parts.length>9)throw new Notice('nesting')
    let target:Fields=result
    for(let i=0;i<parts.length;i++){
      let k=parts[i]!
      if(i){
        if(!k.endsWith(']'))throw new Notice('field_name')
        k=k.slice(0,-1)
        if(!k)k=String(next.get(target)??0)
        if(/^\d{1,9}$/.test(k))next.set(target,Math.max(next.get(target)??0,Number(k)+1))
      }
      checkKey(k)
      if(i===parts.length-1)target[k]=text
      else{
        if(!target[k]||typeof target[k]!=='object')target[k]=Object.create(null)
        target=target[k] as Fields
      }
    }
  }
  return result
}
const roomPattern=/^(?:create|create_ruleset|join[1-9]\d{0,6}|exit|close)$/
export function validate(req:Request){
  const {post,get,page,method}=req
  if(req.nonce&&!/^[a-zA-Z0-9._-]{12,96}$/.test(req.nonce))throw new Notice('operation_id')
  if(['user','valid','index','game','command','chat','messages','gambling','vn_postitem'].includes(page)){
    const changing=['roomact','sendmode','gbmode','vnmode','cmd','action','mode']
    if(page!=='user')changing.push('command')
    for(const k of changing){
      if(get[k]&&!(k==='mode'&&page==='user'&&['paperdoll','talent'].includes(value(get,k))))throw new Notice('method',405)
      if(post[k]!=null&&(typeof post[k]!=='string'||value(post,k).length>256))throw new Notice('field_value')
    }
  }
  if(page==='index'&&post.roomact){
    if(!roomPattern.test(value(post,'roomact'))||post.ruleset&&!/^[A-Z\d_]{1,40}$/.test(value(post,'ruleset')))throw new Notice('room')
  }
  if(page==='user'&&['sync_master','reverse_migrate'].includes(value(post,'mode')))throw new Notice('method',405)
  if(page==='command'&&method!=='POST'&&!get.another_poll)throw new Notice('method',405)
  if(page==='valid'&&post.mode==='enter'||page==='user'&&post.mode==='edit'){
    if(!['m','f'].includes(value(post,'gender')))throw new Notice('profile')
    for(const key of ['icon','nick','club','race','templateid']){
      if(post[key]&&!/^\d{1,9}$/.test(value(post,key)))throw new Notice('profile')
    }
    for(const key of ['motto','killmsg','lastword'])if(post[key]&&(typeof post[key]!=='string'||[...value(post,key)].length>120))throw new Notice('profile')
  }
  if(page==='command'){
    if(['rename','ntitm','usemode'].some(k=>get[k]!=null))throw new Notice('method',405)
    if(post.mode==='item'&&['nametag','supernametag'].includes(value(post,'usemode'))&&post.command!=='menu'){
      if(!/^ren(?:wep|arb|arh|ara|arf|art|itm[1-6])$/.test(value(post,'command'))||
        !/^[0-6]$/.test(value(post,'ntitm'))||
        (post.rename!=null&&(typeof post.rename!=='string'||[...post.rename].length>256||/[\u0000-\u001f\u007f]/u.test(post.rename))))
        throw new Notice('field_value')
    }
  }
  if(page==='chat'){
    if(post.chatmsg!=null&&typeof post.chatmsg!=='string')throw new Notice('field_value')
    if(post.chattype!=null&&(typeof post.chattype!=='string'||!['0','1'].includes(post.chattype)))throw new Notice('field_value')
    if(value(post,'chatmsg').length>1000)throw new Notice('message_size')
    if(post.lastcid&&!/^\d{1,12}$/.test(value(post,'lastcid')))throw new Notice('field_value')
  }
  if(['valid','user','user_profile','index','game','chat','messages','command'].includes(page)){
    for(const key of ['username','uid','pid','password','icon','nick','gender','club','target','motto','killmsg','lastword','playerID','volume']){
      if(get[key]!=null&&typeof get[key]!=='string'||post[key]!=null&&typeof post[key]!=='string')throw new Notice('field_value')
    }
  }
}
