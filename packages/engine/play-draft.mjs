import {createHmac,randomBytes} from 'node:crypto'
import {wearingPack} from './backpack.mjs'
import {reopenMixChoice} from './mix-choice.mjs'
import {at,bool,int,plain,put,str} from './values.mjs'

// A layout switch causes a GET. Re-open only a read-only menu previously
// rendered for the same actor and state. No command, user text or slot number
// may be replayed via a URL. These tags confer no rights and die at restart.
const key=randomBytes(32)
const mark=parts=>createHmac('sha256',key).update(JSON.stringify(parts)).digest('base64url').slice(0,20)
export function entryTag(c,$){
  const u=c.options.principal
  if(!u||c.constants.CURSCRIPT!=='valid')return ''
  return mark(['entry',int(u.uid),int(u.roomid),c.roomInstance,int($.gamenum)])
}
const items=new Set(['itemmix','itemmerge','itemmove','itemdrop','itemoff'])
const teams=new Set(['teammake','teamjoin'])
const fragments=new Set(['sp_extract_trait','sp_add_trait','sp_consume_trait'])
const stock=Array.from({length:6},(_,i)=>'element'+i)
const slots=Array.from({length:7},(_,i)=>['itm','itmk','itme','itms','itmsk','itmpara'].map(k=>k+i)).flat()
function state(c,$){
  const u=c.options.principal
  if(!u||!int($.pid))return
  const actor=mark([int(u.uid),int(u.roomid),c.roomInstance,int($.gamenum),int($.starttime),int($.pid)])
  const team=mark([actor,str($.teamID)])
  const stage=mark([team,int($.hp)>0,int($.state),int($.club),int($.pgroup),int($.pls),
    wearingPack($)?[str($.arb),str($.arbsk),str($.arbe),str($.arbs),str($.itembag)]:null,
    int($.club)===20?[int($.lvl),bool($.clbstatusa),...stock.map(k=>int($[k]))]:null,
    str($.action),int($.bid),str(at($.clbpara,'dialogue')),str(at($.clbpara,'noskip_dialogue')),
    // After saving, the same instance metadata may be a serialized
    // string, while a full page has already expanded it into a record.
    ...slots.map(k=>k.startsWith('itmpara')?
      (!bool($[k])?[]:plain(typeof $[k]==='object'?$[k]:c.f.get_itmpara($[k]))):str($[k]))])
  return {actor,team,stage}
}
const menuTag=(menu,s)=>menu+'.'+mark([menu,s.stage])
function available($,menu){
  if(int($.hp)<=0||bool($.action)||bool($.itms0)||bool(at($.clbpara,'flash'))||
    bool(at($.clbpara,'dialogue'))||bool(at($.clbpara,'noskip_dialogue'))||
    [1,2,3].includes(int($.state)))return false
  if(teams.has(menu))return !bool($.teamID)&&int($.sp)>int(menu==='teammake'?$.team_sp:$.teamj_sp)
  if(fragments.has(menu)){
    const type=menu==='sp_extract_trait'?/^[DW]/:/^🥚/u
    return int($.club)===21&&[1,2,3,4,5,6].some(i=>bool($['itms'+i])&&type.test(str($['itmk'+i])))
  }
  if(menu==='itemout'||menu==='itemencase')return wearingPack($)
  if(menu==='elementmix')return int($.club)===20&&!bool($.clbstatusa)
  if(menu==='songlist')return bool(at($.clbpara,'songbook'))
  return items.has(menu)&&(int($.club)!==20||(!bool($.clbstatusa)&&menu!=='itemmix'))
}

export function preparePlayDraft(c,$){
  const s=state(c,$)
  if(!s)return
  c.playDraft=s
  const tag=c.options.get?.reopen
  if(typeof tag!=='string'||tag.length>44||bool($.cmd)||bool($.main)||bool($.opendialog))return
  const menu=tag.split('.')[0]
  if(tag!==menuTag(menu,s))return
  const selection=/^mixpick([1-9]\d?)$/.exec(menu)
  if(selection){
    if(available($,'itemmix')&&reopenMixChoice(c,$,Number(selection[1])))s.menu=tag
    return
  }
  if(!available($,menu))return
  let view=menu
  if(teams.has(menu)){
    $.teamcmd=menu
    view='team'
  }else if(fragments.has(menu)){
    $.sp_cmd=menu
  }else if(menu==='songlist'){
    c.include('include/game/song.inc.php',$,true)
    $.songlist=c.f.song_list($.pdata)
  }else{
    $.itemcmd=menu
    if(menu==='itemout'){
      c.include('include/game/itembag.func.php',$,true)
      $.itemlist=c.f.item_arr()
    }
    if(menu==='elementmix'){
      c.include('include/game/elementmix.calc.php',$,true)
      $.emax=c.f.emix_calc_maxenum()
    }
    if(menu==='itemmix'||menu==='elementmix')$.main='itemmix_tips'
  }
  $.mode=view
  c.buffers.push([])
  try{
    c.include(c.f.template(view),$)
    $.cmd=c.buffers.at(-1).join('')
  }finally{c.buffers.pop()}
  s.menu=tag
}
export function playDraftField(c){
  const s=c.playDraft
  return s?`<input type="hidden" id="bf-draft" value="${s.actor}:${s.team}:${s.stage}:${s.menu??''}">`:''
}
export function updatePlayDraft(c,$){
  if(c.options.get?.is_new!=null)return
  const values=at($.gamedata,'value')
  if(!values||typeof values!=='object')return
  const s=state(c,$)
  if(!s)return
  const menu=str($.mode==='team'?$.teamcmd:$.mode)
  const tag=c.mixOffer&&available($,'itemmix')?menuTag('mixpick'+c.mixOffer.mask,s):
    !bool($.cmd)&&available($,menu)?menuTag(menu,s):''
  put(values,'bf-draft',[s.actor,s.team,s.stage,tag].join(':'))
}
