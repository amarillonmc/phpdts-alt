// Event scripts can apply an injury, ordinary damage, or an explicit cause
// of death. A death callback may restore HP, spend a shield or teleport the
// player. None of those changes may be run through damage modifiers again.
import * as R from './values.mjs'
import {event} from './events.mjs'

export function resolveMapEvent(c,scope){
  const before=R.int(scope.hp),outer=c.mapEvent
  const visit=c.mapEvent={instant:false}
  let handled
  try{handled=R.bool(c.f.event())}finally{c.mapEvent=outer}
  if(visit.instant||R.int(scope.state)>=10&&R.int(scope.hp)<=0)return true
  const base=Math.max(0,before-R.int(scope.hp))
  if(!base)return handled
  const actor=R.slot(scope,'data')
  let damage=base,cap=Infinity
  if(c.f.function_exists('severe_negative_damage'))damage=c.f.severe_negative_damage(actor,damage)
  if(c.f.function_exists('ruleset_damage_immunity_hook')){
    const adjusted=c.f.ruleset_damage_immunity_hook(actor,'event',base)
    if(adjusted!=null){
      damage=Math.max(0,R.int(adjusted))
      cap=R.int(scope.mhp)
    }
  }
  if(damage!==base)R.modify(R.slot(c.globals,'log'),'.',event('tileChange',{raw:base,amount:damage})+'<br>')
  scope.hp=Math.max(0,Math.min(cap,before-damage))
  if(scope.hp>0)return handled
  if(R.int(scope.state)<10){
    c.include('include/state.func.php',scope,true)
    c.f.death('event','',0,'',actor)
  }
  return true
}
