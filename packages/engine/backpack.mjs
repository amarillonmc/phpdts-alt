import {bool,str} from './values.mjs'

// A character has a shared set of contents, not a separate list per bag.
// Dropping a stowed or pending bag must never count that bag as a spare.
export function wearingPack(p){
  return bool(p.arbs)&&bool(p.arbe)&&str(p.arbsk).includes('^')
}
export function anotherPack(p,dropping){
  if(wearingPack(p))return true
  for(let i=1;i<=6;i++){
    if(i===Number(dropping))continue
    if(bool(p['itms'+i])&&bool(p['itme'+i])&&str(p['itmsk'+i]).includes('^'))return true
  }
  return false
}
