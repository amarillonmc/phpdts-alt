import {lineRender} from './line-render.mjs'

// Preserve the public/private split from the rule. In particular a set
// Ambush must never include a name or ID, even in a translated replay.
export function cardText(file,code){
  const unit=/^include\/fcg\/(engine|social|account|draft|adaptive)\.php$/.exec(file)?.[1]
  if(!unit)return code
  const {patch,lines}=lineRender(file,code)
  const log=line=>'c.f.fcg_log(R.slot($,"m"),'+line+');'
  const who=(key,values='',side='$.side')=>
    'cardLine(c,$.m,'+side+','+key+(values?',{'+values+'}':'')+')'
  const act=(key,...args)=>who(JSON.stringify(key),...args)
  if(unit==='engine'){
    patch('018891',log('event("fcgAdaptive",{label:$.label,gen:$.m.ai_gen,change:$.m.ai_change})'))
    patch('018895',log(act('fcgRebuild','card:$.card.name')))
    patch('018897',log(who('R.bool($.by_gamble)?"fcgGamble":"fcgDiscard"')))
    patch('018899',log(act('fcgReveal','card:c.f.fcg_cards()[$.f.id].name','$.defender_side')))
    patch('018900',log(who('R.bool($.jackpot)?"fcgJackpot":"fcgMiracle"')),4)
    patch('018903',log(act('fcgEcho','color:$.m_relay.color,cost:$.m_relay.cost')))
    patch('018905',log(act('fcgWish','ally:$.rel_name,name:$.target.name')))
    patch('018911',log('R.bool($.trap)?'+act('fcgSet')+':R.bool($.relayed)?'+
      act('fcgRelay','card:$.card.name,color:$.relay.color,cost:$.relay.cost')+':'+act('fcgPlay','card:$.card.name')))
    patch('018915',log('event("fcgCountdown",{card:c.f.fcg_cards()[$.f.id].name})'))
    patch('018916',log('event("fcgRecap",{turn:$.m.turn,actor:c.f.fcg_side_name($.m,0),dealt:$.damage[0],other:c.f.fcg_side_name($.m,1),taken:$.damage[1]})'))
    patch('018919',log(act('fcgHone','ally:$.cards[$.s.monster.id].name')))
  }else if(unit==='social'){
    patch('018951',log(act('fcgDismiss')))
    patch('018952',log(act('fcgSurrender')))
    patch('018955','R.child(R.child(R.child(R.slot($,"social"),"vars"),"fcg_reports")).value=R.dict(["at",$.now,"text",event("fcgStreak",{actor:$.user.username,wins:$.streak.wins})]);')
  }else if(unit==='account'){
    patch('018618',log('event(R.bool($.m.hard)?"fcgDropHard":"fcgDrop",{card:c.f.fcg_cards()[$.drop].name})'))
  }else if(unit==='draft'){
    patch('018741',log('event("fcgDraftFloor",{floor:$.r.layer,hp:$.r.hp,lore:$.layer_lore})'))
  }else{
    patch('018712','R.child(R.slot($,"lines")).value=event("fcgSwap",{old:$.cards[$.pair[0]].name,next:$.cards[$.pair[1]].name});')
    patch('018713','R.child(R.slot($,"d"),"last_change").value=R.bool($.lines)?event("fcgAdapt",{changes:c.f.implode(event("list"),$.lines)}):"⟪018714⟫";')
  }
  const header=['import {event} from "../../../engine/events.mjs"']
  if(unit==='engine'||unit==='social')header.push('import {cardLine} from "../../../engine/cards.mjs"')
  return [...header,...lines].join('\n')
}
