// Pin item, role and glossary references before the server sees any wording.
// These replacements are confined to the construction of messages.
import {lineRender} from './line-render.mjs'
import {term} from '../../packages/engine/events.mjs'

const pages=['combat.func','dissociation.func','item.ending','flash_skills.func','item.ammo','battle.func','depot.func','club23.func',
  'mianhuping.func','revclubskills_extra.func','item2.func','itemplace.func','race.func','raid_skills.func']
const literal=code=>JSON.stringify(term(code))

export function outputText(file,code){
  const unit=pages.find(page=>file==='include/game/'+page+'.php')
  if(file==='include/state.func.php'){
    const {lines,patch}=lineRender(file,code)
    patch('024652',`$.lvlup_log = '<span class="yellow">'+asActor("rise",R.at($.pa,"nm"),{levels:$.lvup,hp:$.lvuphp,sp:$.lvupsp,attack:$.lvupatt,defense:$.lvupdef});`)
    patch(/\$\.sklog = /,'$.sklog = event("riseWeapon",{skill:R.str(R.at($.sklanginfo,$.skname)),amount:$.lvupskill});')
    patch('024657','R.modify(R.slot($,"lvlup_log"),".",event("riseRestore",{sp:$.lvupspref,points:$.lvup})+"</span><br>");')
    lines.unshift('import {asActor} from "../../engine/combat-text.mjs"','import {event} from "../../engine/events.mjs"')
    return lines.join('\n')
  }
  if(!unit)return code
  const {lines,patch,shade,say}=lineRender(file,code)
  const red=expr=>shade(expr,'red')
  if(unit==='dissociation.func'||unit==='item.ending'){
    const route=unit==='item.ending'?'E04':'E09'
    patch('019782',say('event("protocolRedirect",{route:'+literal(route)+'})'))
  }
  if(unit==='dissociation.func'){
    const anchor='anchor:'+literal('F18')
    patch('019798','$.extra_msg = R.cmp($.extra,0)>0 ? event("anchorWin",{'+anchor+',amount:'+shade('$.extra','lime')+
      '}) : R.cmp($.extra,0)<0 ? event("anchorLoss",{'+anchor+',amount:'+red('c.f.abs($.extra)')+
      '}) : event("anchorSame",{'+anchor+'});')
    const who='R.at($.victim,"name")'
    const stage=(first,second,tone='yellow')=>
      'R.modify(R.child(R.temp(c.globals),"log"),".",'+shade(first+'+"<br>"+'+second,tone)+'+"<br>");'
    patch('019803',stage('event("echoFade",{who:'+who+',bonus:$.extra_msg})',
      'event("echoMove",{who:$.next_name,place:$.next_pls_name})'))
    patch('019806',stage('event("echoBlade",{who:'+who+',bonus:$.extra_msg})',
      'event("echoRift",{place:$.next_pls_name,who:"⟦n00024⟧"})'))
    patch('019810',stage('event("echoStage",{who:"⟦n00094⟧",bonus:$.extra_msg})','"⟪019812⟫"','red'))
  }
  if(unit==='combat.func'){
    patch('019700',say('asActor("brutalCost",$.nm,{number:'+red('$.hp_d')+',type:'+red('"⟪019702⟫"')+'})'))
    lines.unshift('import {asActor} from "../../../engine/combat-text.mjs"')
  }
  if(unit==='flash_skills.func'){
    patch('020202',say('event("dudSpark",{damage:$.hurt,rage:40})','clan'))
    patch('020204',say('event("dudLaunch",{destination:$.dest_nm})','lime'))
  }
  if(unit==='item.ammo'){
    const weapon=red('$.wep')
    patch('021477',say('event("reloadGun",{weapon:'+weapon+',ammo:'+red('$.itm')+',again:'+weapon+',count:'+shade('$.bullet')+'})'),2)
  }
  if(unit==='battle.func'){
    const name=shade('$.w_name'),other='R.at($.edata,"name")'
    const item=shade('R.at($.edata,"itm"+R.str($.i))')
    patch('019162',say('event("teamFind",{name:'+name+'})'))
    patch('019164',say('event("bodyFind",{name:'+red('$.w_name')+'})'))
    patch('019168',say('event("teamDeparted",{name:'+shade(other)+',place:'+shade('R.at($.plsinfo,$.pls)')+'})'))
    patch('019171',say('event("teamTell",{name:'+other+',text:$.message})','lime'))
    patch('019173','$.w_log = '+shade('event("teamHear",{name:$.name,text:$.message})','lime')+'+"<br>";')
    patch('019179',say('event("teamGive",{item:'+item+',name:'+name+'})'))
    patch('019180','$.w_log = event("teamReceive",{name:'+shade('$.name')+',item:'+item+'});')
    patch('019181',say('event("teamFull",{name:'+name+'})'))
  }
  if(unit==='depot.func'){
    patch('019756',say('event("lockerTransfer",{name:$.tn})'))
    patch('019765',say('event("lockerStore",{item:'+shade('$["itm"+R.str($.i)]')+'})+"<br>"+event("lockerFee",{amount:'+shade('$.saveitem_cost')+'})'))
    patch('019771',say('event("lockerGet",{item:'+shade('$.itm0')+'})'))
  }
  if(unit==='itemplace.func'){
    const item='item:'+shade('$.itemindex','blueseed b')
    patch('022772','R.modify(R.slot($,"smhint"),".",event("craftUsing",{'+item+'})+"<br><ul>");',2)
    patch('022773','R.modify(R.slot($,"smhint"),".",event("craftMissing",{'+item+',why:'+shade('"⟪022775⟫"','grey')+'}));')
    patch('022776','R.modify(R.slot($,"mhint"),".",'+shade('event("craftNow")','blueseed b')+'+"<br>");')
    patch(/\$\.show_str = .*⟪015452⟫/,old=>{
      const bold=old.includes('class=')
      const parts=bold?shade('$.mstuff','b'):'"<span>"+$.mstuff+"</span>"'
      return '$.show_str = event("craftReady",{parts:'+parts+',kind:$.mtstr})+"<ul>"+$.mresult+"</ul>'+(bold?'':'<br>')+'";'
    },2)
  }
  if(unit==='item2.func'){
    patch('022519',say('event("noteWrite",{name:'+shade('$.dnname','yellow b')+'})'),2)
  }
  if(unit==='race.func'){
    patch('022945','c.f.logsave(R.at($.master,"pid"),$.now,'+shade('event("clusterReturn",{body:R.at($.victim,"name")})','clan')+'+"<br>","s");')
    patch('022947','R.modify(R.child(R.temp(c.globals),"log"),".",'+red('event("clusterStop",{count:$.shut_cnt})')+'+"<br>");')
    const name=shade('c.f.htmlspecialchars($.name,c.constant("ENT_QUOTES"),"UTF-8")')
    patch('022954',say('event("cashOut",{item:'+name+',amount:$.price})'))
  }
  if(unit==='raid_skills.func'){
    patch('022960',say('event("pouchIn",{item:$.nm,used:c.f.count($.pouch),cap:$.cap})','lime'))
    patch('022964',say('event("pouchOut",{item:$.nm})','lime'))
    patch('022966',say('event("pouchDrop",{who:$.who,count:$.dropped})','yellow'))
  }
  if(unit==='revclubskills_extra.func'){
    const name='name:R.at($.mdata,"name")'
    patch('023245',say('event("finderSight",{cost:$.ragecost,place:$.from_pls,item:'+shade('R.at($.mi,"itm")')+'})','lime'))
    patch('023252',say('event("reverseTraps",{rage:'+shade('$.cost_rage')+',count:'+red('$.trap_num')+
      ',mine:'+shade('"⟪023254⟫"')+',eff:$.trap_eff})','lime'))
    patch('023301',say('event("mercPay",{cash:$.paid,'+name+',number:$.mkey})','yellow'))
    patch('023303',say('event("mercDebt",{'+name+',number:$.mkey})+"<br>⟪023304⟫"','yellow'))
    patch('023309',say('event("mercCall",{cash:$.mpaid,'+name+',place:R.at($.plsinfo,$.moveto)})'))
  }
  if(unit==='mianhuping.func'){
    const actor='actor:R.at($.pa,"nm")'
    patch('022841',say('event("pancakeCook",{'+actor+',ingredients:c.f.implode(event("list"),$.spent),name:R.at($.roll,"name"),flavor:$.flavour})','lime'))
    patch('022842',say('event("pancakeShield",{'+actor+',amount:$.gain})','lime'))
    patch('022843',say('asActor("pancakeBlock",$.name,{amount:$.absorbed})','lime'))
    patch('022844',say('event("pancakeSpill",{'+actor+',name:R.at(R.at($.pa,"binglai_roll"),"name"),count:c.f.count($.players)})','yellow'))
    lines.unshift('import {asActor} from "../../../engine/combat-text.mjs"')
  }
  if(unit==='club23.func'){
    const from='R.at($.source,"nm")',who='R.at($.target,"nm")'
    patch('019341',say(shade('"⟪019340⟫"','purple')+'+"<br>"+event("memoryPack",{item:'+shade('"⟦i02631⟧"')+'})'))
    const answer=who+'==="⟦v00003⟧"?event("memoryAnswerSelf"):event("memoryAnswer",{who:'+who+',again:'+who+'})'
    patch('019354',say(shade('('+answer+')','purple')+'+"<br>"+'+red('asActor("memoryCollapse",'+who+')')))
    patch('019360',say('asActor("memoryStretch",'+from+',{item:'+shade('"⟦i02631⟧"','purple')+',target:target('+who+')})'))
    patch('019363',say('asActor("memoryStop",'+from+')','grey'))
    patch('019365',say('event("memoryScars",{target:target('+who+')})','purple'))
    lines.unshift('import {asActor,target} from "../../../engine/combat-text.mjs"')
  }
  if(!code.includes('import {event}'))lines.unshift('import {event} from "../../../engine/events.mjs"')
  return lines.join('\n')
}
