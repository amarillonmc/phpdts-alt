// Placing an item is a two-command action. The last entry in search memory
// may refer to a different object or be absent. Keep just a fingerprint of
// the offered selection with this player's in-progress interaction.
import {createHash} from 'node:crypto'
import * as R from './values.mjs'

const key='pendingPlacement'
export function itemStamp(c,p,i){
  if(!R.bool(p['itms'+i]))return ''
  const item=['itm','itmk','itme','itms','itmsk'].map(k=>R.str(p[k+i]))
  const info=p['itmpara'+i]
  item.push(R.bool(info)?R.plain(typeof info==='object'?info:c.f.get_itmpara(info)):[])
  return createHash('sha256').update(JSON.stringify(item)).digest('base64url').slice(0,20)
}
export function offerPlacement(c,p,body){
  const items=Array.from({length:6},(_,n)=>itemStamp(c,p,n+1))
  R.put(p.clbpara,key,R.from({pid:R.int(body.pid),items}))
}
// Capture the subject before the regular command dispatcher clears bid.
// Only the very next command can use this choice. GETs do not consume it.
export function takePlacement(c,p){
  const offer=R.at(p.clbpara,key)
  if(!offer)return
  R.remove(p.clbpara,key)
  if((p.action==='corpse'||p.action==='pacorpse')&&R.int(p.bid)===R.int(offer.pid))c.placement=offer
}
export function placementBody(c,p,slot){
  const choice=c.placement
  if(!choice||slot<1||slot>6)return
  if(!choice.items?.[slot-1]||choice.items[slot-1]!==itemStamp(c,p,slot)){
    c.placementChanged=true
    return
  }
  const body=c.f.fetch_playerdata_by_pid(choice.pid)
  if(!body||R.int(body.hp)>0||R.int(body.pls)===254||!R.eq(body.pgroup,p.pgroup))return
  if(!R.eq(body.pls,p.pls)&&!R.bool(c.f.club24_remote_npc(p,body,true)))return
  return body
}
