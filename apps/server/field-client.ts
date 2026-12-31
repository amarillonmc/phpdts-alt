import {Notice,value,type Request,type Fields} from './contracts.ts'

// The bot endpoint is a second notation for the player's own forms. It
// never accepts a separate identity, reads the world or settles an action.
// Use the normal controller for authorization, replay and receipt handling.
function legacy(post:Fields):Fields{
  const get=(k:string)=>value(post,k)
  const integer=(s:string,max=2147483647,min=0)=>{
    if(!/^(?:0|[1-9]\d{0,9})$/.test(s)||Number(s)<min||Number(s)>max)throw new Notice('field_value')
    return s
  }
  const command=get('command'),arg=get('var1')
  if(command==='move')return {mode:'command',command,moveto:integer(arg)}
  if(command==='search'||command==='end_dialogue'||/^itm[0-6]$/.test(command))
    return {mode:'command',command}
  if(command==='selectclub')return {mode:'special',command:'clubsel'+integer(arg,99)}
  if(command==='itemget'||command==='itemadd'||/^(drop|swap)[0-6]$|^off(?:wep2?|ar[bhaft])$/.test(command))
    return {mode:'itemmain',command}
  if(command==='getcorpse'&&/^[a-zA-Z0-9_]{1,48}$/.test(arg))return {mode:'corpse',command:arg}
  if(command==='attack'){
    if(arg&&!/^(?:back|[A-Z])$/.test(arg))throw new Notice('field_value')
    return {mode:'revcombat',command:arg,message:get('message')}
  }
  if(command==='itemmerge'){
    const second=get('merge2')
    return {mode:'itemmain',command,merge1:integer(get('merge1'),6),merge2:second==='n'?'n':integer(second,6)}
  }
  if(command==='itemmix'){
    const mixmask=integer(get('mask'),63,1)
    if(!('itemselect' in post)&&!('mixstamp' in post))return {mode:'itemmain',command,mixmask}
    const itemselect=integer(get('itemselect'),999),mixstamp=get('mixstamp')
    if(!/^[a-zA-Z0-9_-]{24}$/.test(mixstamp))throw new Notice('field_value')
    return {mode:'itemmain',command,mixmask,itemselect,mixstamp}
  }
  if(command==='shopquery')return {mode:'special',command:'shop'+integer(get('shoptype')||arg,99)}
  if(command==='shopbuy')return {mode:'shop',command:integer(get('sid')||get('item'),2147483647,1),
    shoptype:integer(get('shoptype'),99),buynum:integer(get('bnum')||'1',2147483647,1)}
  throw new Notice('field_value')
}

export function fieldRequest(req:Request):Request{
  if(!['v1/bot','botservice','api'].includes(req.page))return req
  if(Object.keys(req.get).length)throw new Notice('method',405)
  for(const key of ['username','password','pass','passwd','uid','bra_pass','bra_user'])
    if(Object.hasOwn(req.post,key))throw new Notice('field_value')
  const get={is_new:'1'}
  if(req.method==='GET')return {...req,page:'game',get,post:{}}
  const post=value(req.post,'mode')?req.post:legacy(req.post)
  return {...req,page:'command',post,get}
}
