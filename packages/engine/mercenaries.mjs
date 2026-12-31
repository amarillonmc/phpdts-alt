// A single roster serves desktop and touch layouts. All decisions about
// where a mercenary may move, wages and coverage are made by the rules.
import * as R from './values.mjs'
import {event} from './events.mjs'

const key='c11_merc'
const caption=(code,fields)=>event('merc'+code,fields)
const amount=n=>'<strong class="yellow">'+R.int(n)+'</strong>'
const html=s=>R.str(s).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;')
const payroll='[:mercenaryPayRule:]'
export function wageDescription(c,table){
  const skill=table?.[key]
  if(!skill?.desc?.includes(payroll))return table
  const {mst,movep,atkp}=skill.vars
  const name=c.options.arena?.countMercenaryActions===true?'CountRule':'LegacyRule'
  const text=caption(name,{limit:amount(mst),move:amount(movep),attack:amount(atkp)})
  skill.desc=skill.desc.replace(payroll,()=>text)
  return table
}
// Both the roster and the combat screen can go stale between commands.
export function canAssist(owner,ally){
  return !!owner&&!!ally&&R.num(ally.hp)>0&&R.eq(ally.pls,owner.pls)&&R.eq(ally.pgroup,owner.pgroup)&&
    (R.int(owner.pgroup)!==3||R.int(ally.horizon)===R.int(owner.horizon))
}
export function mercenaryPanel(c,$){
  const parameters=c.f.get_skillpara(key,'id',$.clbpara)
  const members=R.keys(parameters)
  const counted=c.options.arena?.countMercenaryActions===true
  const field=(k,i)=>R.at(c.f.get_skillpara(key,k,$.clbpara),i)
  const value=k=>R.int(c.f.get_skillvars(key,k))
  const allowed=[]
  for(let id=0;id<R.size($.arealist);id++){
    if(R.bool($.hack)||R.cmp(c.f.array_search(id,$.arealist),$.areanum)>0)allowed.push(id)
  }
  let out='<dialog id="mercpage"><div class="bf-merc-head">'
  out+=members.length?caption('Roster',{n:amount(members.length)}):caption('Empty')
  out+='</div><div class="bf-roster">'
  for(const i of members){
    const who=c.f.fetch_playerdata_by_pid(R.at(parameters,i))
    if(!who||!/^\d+$/.test(i))continue
    const name=R.str(who.name),alive=R.num(who.hp)>0
    const wage=R.int(field('paid',i)),used=R.int(field('mms',i)),limit=value('mst')
    const relation=c.f.init_friedship_states($.pdata,key,i)
    const health=c.f.init_single_hp_states(who)
    const local=R.at($.plsinfo,who.pls)
    const location=R.bool(who.pgroup)?R.at(R.at($.hplsinfo,who.pgroup),who.pls)??local:local
    const covered=canAssist($.pdata,who)
    const cover=covered?'<small class="lime">'+caption('Assist')+'</small>':''
    const pay=counted?caption('PayIn',{n:Math.max(0,limit-used)}):caption('PayCheck',{n:used,total:limit})
    const dest='c11_merc'+i+'moveto'
    const button=(label,extra,enabled=alive)=>{
      const args="mode:'revskpts',command:'actskill_c11_merc',c11_mercmkey:'"+i+"'"+extra
      const submit="if(postCmd('gamecmd','command.php',{data:{"+args+"}}))this.disabled=true;"
      return '<input type="button" value="'+caption(label)+'" onclick="'+submit+'"'+(enabled?'':' disabled')+'>'
    }
    const stat=(label,info)=>'<dt>'+caption(label)+'</dt><dd>'+info+'</dd>'
    const icon=R.int(who.icon)
    out+='<section class="bf-soldier'+(alive?'':' inactive')+'"><header class="b1">'+caption('Profile',{n:i})+'</header>'
    out+='<div class="bf-contract"><img width="96" src="img/n_'+icon+'.gif" alt="">'
    out+='<div><strong>'+name+'</strong> '+R.str(relation)+'<dl>'+stat('Status',health)+
      stat('Wages',caption('WageSum',{amount:wage})+'<small>'+pay+'</small>')+
      stat('Where',R.str(location)+cover)+'</dl></div></div>'
    out+='<div class="bf-order"><span>'+caption('FeeAttack',{cost:amount(wage*value('atkp'))})+'</span>'
    if(R.bool(R.at(who.clbpara,'mercchase')))out+=button('Chase',",c11_mercchase:'"+i+"'")
    out+='</div><div class="bf-order"><span>'+caption('FeeMove',{cost:amount(wage*value('movep'))})+'</span>'+
      '<div class="bf-relocate"><select name="'+dest+'" id="'+dest+'" aria-label="'+caption('Destination',{name:html(name)})+'">'
    for(const id of allowed)out+='<option value="'+id+'"'+(R.eq(who.pls,id)?' selected':'')+'>'+R.str(R.at($.plsinfo,id))+'</option>'
    out+='</select>'+button('Move',','+dest+":$('"+dest+"').value",alive&&allowed.length>0)+'</div></div>'
    out+='<div class="bf-order"><small>'+caption(R.bool(field('leave',i))?'WillGo':'WillStay')+'</small>'+
      button('Fire',",c11_mercfire:'"+i+"'",true)+'</div></section>'
  }
  return out+'</div><img class="dialog-background" src="img/profile.gif" alt="" onclick="closeDialog($(\'mercpage\'));this.disabled=true;"></dialog>'
}
