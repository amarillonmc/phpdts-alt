// An unpaid kill is reversible. The pre-death snapshot includes bound
// equipment that vanishes on death. Another player may legally take or
// change other items between death and the killer's eventual refusal.
import * as R from './values.mjs'
import {ident} from '../storage/projection.ts'

const slots=['wep','wep2','arb','arh','ara','arf','art',1,2,3,4,5,6].map(slot=>
  ['','k','e','s','sk','para'].map(key=>typeof slot==='number'?'itm'+key+slot:slot+key))
const columns=['pls','state','deathtime','hp',...slots.flat()].map(ident).join(',')
function row(c,undo){
  const {db,tablepre}=c.globals
  return db.view.read('SELECT '+columns+' FROM '+ident(tablepre+'players')+' WHERE pid=? AND type=? AND type>0',
    R.int(undo.npc_pid),R.int(undo.npc_type))[0]
}

// Sample just once, after the death hooks and before committing the turn.
// Store material changes only. JSON parameter fields remain opaque strings.
export function recordDeathChanges(c,state){
  const undo=state?.pending?.rollback
  if(undo?.kind!=='npc'||undo.after_death||!c.globals.db?.view)return
  const body=row(c,undo)
  if(!body||body.hp>0)return
  const before=undo.npc_inventory
  const changes={pls:body.pls,deathtime:body.deathtime}
  for(const keys of slots){
    if(keys.every(key=>String(body[key])===(R.isArray(before[key])?JSON.stringify(R.plain(before[key])):R.str(before[key]))))continue
    for(const key of keys)changes[key]=body[key]
  }
  R.put(undo,'after_death',R.from(changes))
}

export function restoreDeathChanges(c,undo,update){
  const after=undo.after_death
  // Direct use of the original hooks can resolve in a single call, before
  // a body was saved or made available to anyone else.
  if(!after)return c.f.array_merge(update,undo.npc_inventory)
  const body=row(c,undo)
  if(!body||body.hp>0||body.deathtime!==after.deathtime)return null
  for(const fields of slots){
    if(!fields.every(key=>Object.hasOwn(after,key)&&body[key]===after[key]))continue
    for(const key of fields)if(Object.hasOwn(undo.npc_inventory,key))R.put(update,key,undo.npc_inventory[key])
  }
  // Destroyed bodies are moved to the graveyard. Return to the place of
  // defeat without reclaiming loot already consumed in that operation.
  if(body.state===16&&body.pls===254)R.put(update,'pls',after.pls)
  return update
}

// The toll is measured in uses. Matching the catalog ID alone can drain
// an old Portable PC instead of removing the newly acquired one.
export function priorStacks(player,id){
  const found=R.record()
  for(let i=1;i<=6;i++){
    const n=player['itms'+i]
    if(player['itm'+i]!==id||!R.bool(n))continue
    const params=player['itmpara'+i]
    const version=JSON.stringify([R.str(player['itmk'+i]),R.int(player['itme'+i]),R.str(player['itmsk'+i]),
      !R.bool(params)?null:R.plain(params)])
    R.put(found,i,R.from({uses:R.isNum(n)?R.int(n):1,version}))
  }
  return found
}

export function recordStacks(player,counts){
  const packs=R.record()
  for(const id of R.keys(counts))R.put(packs,id,priorStacks(player,id))
  if(R.bool(packs))R.put(counts,'_stacks',packs)
}

export function undoPickup(c,player,undo){
  const id=undo.item_name
  let left=Math.max(1,R.int(undo.amount))
  if(!R.bool(undo.prior)){
    c.f.laika_remove_inventory_item(player,id,left)
    return
  }
  const now=priorStacks(player.value,id),before=R.copy(undo.prior)
  // Reserve existing uses first, even if a pack was sorted between turns.
  // The slot pass matters when two otherwise identical units coexist.
  for(const sameSlot of [true,false]){
    for(const i of R.keys(before))for(const j of R.keys(now)){
      if((i===j)!==sameSlot||before[i].version!==now[j].version)continue
      const keep=Math.min(before[i].uses,now[j].uses)
      before[i].uses-=keep
      now[j].uses-=keep
    }
  }
  for(const i of R.keys(now)){
    const take=Math.min(now[i].uses,left)
    if(take<=0)continue
    const remaining=R.int(player.value['itms'+i])-take
    if(remaining>0)R.put(player.value,'itms'+i,remaining)
    else c.f.laika_destroy_slot(player,'itm'+i)
    left-=take
  }
}
