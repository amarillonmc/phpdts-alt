// Relative to the observer, an attacker's nm is either a player-supplied
// name, an actor ID, or the second-person role. The display word "You" is
// never used to detect this role, even for an account whose name is You.
import {event} from './events.mjs'
import {str} from './values.mjs'
const self='⟦v00003⟧'

export function target(name){
  return name===self?event('youObject'):str(name)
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
