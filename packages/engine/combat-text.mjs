// Relative to the observer, an attacker's nm is either a player-supplied
// name, an actor ID, or the second-person role. The display word "You" is
// never used to detect this role, even for an account whose name is You.
import {event} from './events.mjs'
import {at,str} from './values.mjs'
const self='⟦v00003⟧'

// Some legacy modes ship a four-song sound table. The other songs still
// have canonical IDs. Preserve a mode's custom description where supplied.
export function heard({noisemode,noiseinfo,noisepls,plsinfo},unit,time){
  const key=str(noisemode)
  const music=/^⟦s\d{5}⟧$/.test(key)
  const sound=str(at(noiseinfo,key))||(music?key:key==='birdsong'?'⟪003491⟫':event('signalUnknown'))
  return event((music?'music':'signal')+unit,{time,place:str(at(plsinfo,noisepls)),sound})
}

export function npcCaption(person){
  const name=at(person,'name')
  return name===''&&Number(at(person,'type'))>0?event('namelessNpc'):name
}

export function target(name){
  return name===self?event('youObject'):str(name)
}

export function possessive(name,head=false){
  return name===self?event(head?'duelMine':'duelMineLower'):event('duelPossessive',{actor:str(name)})
}
export function duelDamage(key,attacker,defender,number){
  const suffix=defender===self?'Hit':attacker===self?'Self':''
  return event(key+suffix,{number})
}
export function asActor(key,actor,fields={}){
  return actor===self?event(key+'Self',fields):event(key,{actor:str(actor),...fields})
}
export function duelOpening(key,a,d,side,fields={}){
  const red=value=>'<span class="red">'+value+'</span>'
  const attacker=side==='attack'&&a!==self?red(str(a)):a
  const defender=target(d)
  return asActor(key,attacker,{target:side==='defend'?red(defender):defender,...fields})
}
export function defeated(dead,killer){
  if(killer===self)return event('combatKill',{enemy:str(dead)})
  return asActor('duelSlain',dead,{target:target(killer)})
}
