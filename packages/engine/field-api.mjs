// Field-client views are derived from the same turn as a normal game or
// command screen. Expose identifiers for owned items, never an entity row.
import * as R from './values.mjs'
const parts={weapon:'wep',armor:'arb',helmet:'arh',arm:'ara',boot:'arf',accessory:'art'}
function tag(item,label){
  if(!item||!label)return
  const match=String(label).match(/⟦(i\d{5})⟧|⟬(r\d+)⟭/)
  if(match)R.put(item,'itemId',match[1]??match[2])
}
function publishedAreas(area){
  if(!area||!R.isArray(area.areaList))return
  // map.php discloses the current closures and one warning wave. Preserve
  // the remainder for map lookup without disclosing the future order.
  const places=R.vals(area.areaList)
  const n=R.bool(area.isHack)?0:Math.min(places.length,Math.max(0,
    1+R.int(area.areaNum)+R.int(area.areaAdd)))
  const open=places.slice(n).sort((a,b)=>R.int(a)-R.int(b))
  R.put(area,'areaList',R.list([...places.slice(0,n),...open]))
  R.put(area,'publishedCount',n)
}
export function clientView(c,$,out){
  const me=out.playerState,find=out.searchState
  if(!me||!find)return out
  publishedAreas(me.area)
  for(const [key,field] of Object.entries(parts))if(R.bool($[field+'s']))tag(me.equipment[key],$[field])
  for(let n=1;n<=6;n++)if(R.bool($['itms'+n]))tag(me.bag['item'+n],$['itm'+n])
  if(R.bool($.itms0))tag(find.findItem,$.itm0)
  if(c.mixOffer){
    const choices=R.from(c.mixOffer)
    for(const entry of R.vals(choices.options))tag(entry,entry.name)
    R.put(find,'mixChoices',choices)
  }
  if(R.isArray(me.shop))for(const item of R.vals(me.shop))tag(item,item.item)
  if(R.isArray(me.depotItems)){
    const entries=R.vals(me.depotItems).map(item=>{
      const entry=R.from({itm:item.itm,itmk:item.itmk,itme:item.itme,itms:item.itms,itmsk:item.itmsk})
      tag(entry,item.itm)
      return entry
    })
    R.put(me,'depotItems',R.list(entries))
  }
  if(!R.bool(me.canAction.control))R.put(me,'controlPanel',null)
  const enemy=find.findEnemy
  if(enemy&&$.tdata){
    const t=$.tdata
    // init_icon_states and init_inf_states already take fog, True Sight
    // and encounter context into account. Use the same values as battle_rev.
    if(!R.bool(t.sNoinfo)){
      R.put(enemy,'name',t.nameinfo??null)
      R.put(enemy,'level',t.lvlinfo??null)
      R.put(enemy,'title','')
    }
    R.put(enemy,'pose',t.poseinfo??null)
    R.put(enemy,'tactic',t.tacinfo??null)
    if(R.isArray(enemy.skill)&&c.f.function_exists('get_skilltags')){
      const shown=R.vals(enemy.skill).filter(item=>!R.bool(c.f.get_skilltags(item.id,'player')))
      R.put(enemy,'skill',R.list(shown))
    }
  }
  if(find.findTeam){
    // init_battle_rev has already built the visible portrait. The original
    // w_* variables are local to findteam and not available in the API.
    const shared=['level','name','type','title','avatar','rage','mp','hp','attack','weaponType','weapon','pose','tactic','hurt']
    const mate=enemy?R.from(Object.fromEntries(shared.map(k=>[k,enemy[k]??null]))):null
    if(mate&&!R.bool(mate.hurt))R.put(mate,'hurt','⟦v00005⟧')
    R.put(find,'findTeam',mate)
    R.put(find,'findEnemy',null)
  }
  const hearing=R.num($.now)<=R.num($.noisetime)+R.num($.noiselimit)&&R.bool($.noisemode)&&
    !R.eq($.noiseid,$.pid)&&!R.eq($.noiseid2,$.pid)
  R.put(out,'match',R.from({
    room:R.int($.groomid),round:R.int($.gamenum),start:R.int($.starttime),now:R.int($.now),
    nextArea:R.int($.areatime),action:R.str($.action),phase:R.int($.gamestate),
    noise:hearing?{at:R.int($.noisetime),place:R.int($.noisepls),kind:R.str($.noisemode)}:null
  }))
  return out
}

// Called only in the branches that made an option visible to the player.
// These are the rendered labels, not raw records (which hold private state).
export function recordOption(menu,$,key,title){
  if(key==='money'){
    menu.items.push(R.from({key,name:R.str($.w_money)+' '+title,amount:R.int($.w_money)}))
    return
  }
  if(title){
    menu.actions.push(R.from({key,title}))
    return
  }
  const field=suffix=>'w_'+(key.startsWith('itm')?'itm'+suffix+key.slice(3):key+suffix)
  menu.items.push(R.from({key,name:$[field('')+'_words'],type:$[field('k')+'_words'],
    props:$[field('sk')+'_words']||'',quality:$[field('e')],durability:$[field('s')]}))
}
