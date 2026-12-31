import {createHash} from 'node:crypto'
import {at,bool,int,keys,str} from './values.mjs'
import {event} from './events.mjs'

const special=new Set(['FCG','BUILD','LAIKAADVENT','RAIDCAGEDBIRD','ANOTHER','ELEVATOR','FLASH'])
export const roomGroup=key=>special.has(key)?'special':'history'
const escape=value=>str(value).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const button=(attributes,text)=>'<button type="button" '+attributes+'>'+text+'</button>'

// An observation of a room at the time the list was requested. This is
// not an authorization credential. The original access checks still run.
function observed(id,room){
  // BUFFALO increments gamenum during initial setup. A waiting room
  // with state zero is already advertising that next game.
  const round=int(room.gamenum)+(int(room.gamestate)===0?1:0)
  const values=[int(id),str(room.roominstance),str(room.gruleset),str(room.groomownid),round]
  return createHash('sha256').update(JSON.stringify(values)).digest('base64url').slice(0,20)
}
export function staleSelection(c,$){
  const act=str($.roomact),seen=c.options.post?.roomstamp
  if(!seen||!(/^(?:exit|close|join\d+)$/.test(act)))return false
  const id=act.startsWith('join')?int(act.slice(4)):int($.groomid)
  const room=at($.roomlist,id)
  if(room&&seen===observed(id,room))return false
  c.f.ob_clean()
  c.emit(JSON.stringify({innerHTML:{roomerror:event('roomVanished')}}))
  return true
}

export function roomDialog(){
  return `<dialog id="roomlist" class="room-dialog" aria-labelledby="room-heading">
    <div class="room-header mb-dialog-head">
      <h2 id="room-heading">${event('roomList')}</h2>
      <button type="button" data-refresh>${event('roomRefresh')}</button>
      <button type="button" data-dismiss aria-label="${event('roomClose')}">×</button>
    </div>
    <div id="roomerror" role="alert"></div>
    <div class="room-state" role="status" data-loading="${event('roomLoading')}" data-error="${event('roomError')}" data-busy="${event('roomBusy')}"></div>
    <div class="room-content"></div>
  </dialog><script defer src="/shell/rooms.js"></script>`
}

function row($,list,id,rooms,logged){
  const item=list[id],mine=int(id)===int($.groomid)
  const cfg=at(rooms,item.gruleset)
  const name=bool(item.gruleset)?escape(cfg?.name??item.gruleset):'⟪016431⟫'
  const state=escape(at($.gstate,item.gamestate)??item.gamestate)
  const action=[]
  if(logged&&mine){
    action.push(button('data-room-action="exit" tooltip2="⟪016643⟫"','⟪016559⟫'))
    if(item.groomownid&&str(item.groomownid)===str($.cuser))
      action.push(button('data-room-action="close" tooltip2="⟪016644⟫"','⟪016645⟫'))
  }else if(logged&&!int($.groomid)){
    const label=event('roomJoinLabel',{id:int(id)})
    action.push(button('data-room-action="join'+int(id)+'" aria-label="'+label+'"','⟪016646⟫'))
  }
  return `<li data-room="${int(id)}" data-stamp="${observed(id,item)}"${mine?' aria-current="true"':''}>
    <div class="room-no">${event('roomNumber',{id:int(id)})}${mine?'<strong>'+event('roomCurrent')+'</strong>':''}</div>
    <div class="room-rule"><strong${cfg?' tooltip2="'+escape(cfg.description)+'"':''}>${name}</strong><span>${state}</span></div>
    <div class="room-members"><span>${event('roomOwner',{name:escape(item.groomownid)||'—'})}</span>
      <span>${event('roomPeople',{count:int(item.groomnums)})}</span></div>
    <div class="room-tools">${action.join('')}</div>
  </li>`
}

function mode(c,$,key,config,balance){
  const free=bool(config.admin_free)&&int($.udata.groupid)>=2
  const cost=free?0:Math.max(0,int(config.credits_cost))
  const allowed=c.f.can_create_ruleset_room(key,$.udata)
  const name=escape(config.name)
  const label=free&&int(config.credits_cost)>0?'⟪016651⟫':cost?event('roomCost',{amount:cost}):event('roomFree')
  return `<article data-ruleset="${escape(key)}" data-ruleset-group="${roomGroup(key)}">
    <h4 id="room-name-${escape(key)}">${name}</h4>
    <p>${escape(config.description)}</p>
    <div><div class="room-cost">${label}${!allowed&&balance<cost?'<strong>'+event('roomShort',{amount:cost-balance})+'</strong>':''}</div>
    <button type="button" data-room-action="create_ruleset" aria-describedby="room-name-${escape(key)}"${allowed?'':' disabled'}>${allowed?event('roomPick'):'⟪016654⟫'}</button>
    </div></article>`
}

// Requested only on open or refresh. Use the same rule definitions and
// eligibility function as the subsequent transaction, in the same locale.
export function roomPanel(c,$){
  c.include('gamedata/ruleset/ruleset_config.php',$,true)
  const rules=c.f.get_ruleset_config(),ids=keys($.roomlist)
  const limit=int($.max_rooms),logged=bool($.cuser)&&bool($.cpass)&&bool($.udata)
  const balance=int($.udata?.credits2)
  const canCreate=logged&&!int($.groomid)&&ids.length<limit
  const modes=canCreate?keys(rules):[]
  const tools=canCreate?button('data-room-action="create"','⟪016635⟫')+(modes.length?
    button('data-group="special"','⟪016636⟫')+button('data-group="history"','⟪016637⟫'):''):''
  return `<div class="room-body" data-room-panel>
    <div class="room-summary">
      <span>${event('roomCounts',{used:ids.length,limit})}</span>
      ${logged?'<span>'+event('roomBalance',{amount:balance})+'</span>':''}
    </div>
    <section class="room-directory">
      ${tools?'<div class="room-opener">'+tools+'</div>':''}
      ${!logged?'<p>'+event('roomGuest')+'</p>':ids.length>=limit?'<p>'+event('roomLimit')+'</p>':''}
      ${ids.length?'<ol>'+ids.sort((a,b)=>a-b).map(id=>row($,$.roomlist,id,rules,logged)).join('')+'</ol>':
        '<p class="room-empty">'+event('roomNone')+'</p>'}
    </section>
    ${modes.length?`<section id="rulesetDialog" hidden>
      <button type="button" data-back>← ${event('roomBack')}</button>
      <div data-intro="special"><h3>⟪016657⟫</h3><p>⟪016659⟫</p></div>
      <div data-intro="history"><h3>⟪016658⟫</h3><p>⟪016660⟫</p></div>
      <div class="room-modes">${modes.map(key=>mode(c,$,key,rules[key],balance)).join('')}</div>
      <button type="button" data-back>${event('roomReturn')}</button>
    </section>`:''}
  </div>`
}
