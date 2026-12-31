import * as R from './values.mjs'
import {event} from './events.mjs'

const bird='⟦n00200⟧'
export function raidNews(f,news,time,a,b,c){
  const place=f.raid_html(a),dest=f.raid_html(b)
  let tone='red',message
  switch(news){
    case 'raid_boss_spawn':message=event(a!==''?'spawn':'arrive',{bird,place});break
    case 'raid_boss_move':
      tone='yellow'
      message=event(c!==''?'move':'moveTo',{bird,from:f.raid_html(c),to:place})
      break
    case 'raid_boss_charge':
      message=event(R.int(b)===1?'oneTurn':'charge',{bird,place,turns:R.int(b)})
      break
    case 'raid_boss_wipe':message=event('wipe',{bird,place});break
    case 'raid_boss_dispersed':
      tone='cyan'
      message=event(R.bool(c)?'interrupt':'retreat',{bird,from:place,to:dest})
      break
    case 'raid_extract':
      tone='lime'
      message=event('extract',{player:place,score:R.int(b)})
      break
    case 'raid_container_open':
      tone='yellow'
      message=event('open',{player:place,place:dest,count:R.int(c)})
      break
    case 'raid_pve_ready':tone='lime';message=event('ready');break
    case 'end8':tone='lime';message=event('seal',{player:place,bird});break
    case 'death61':message=event('contact',{player:place,bird});break
    case 'death62':message=event('flood',{player:place,bird});break
    default:return null
  }
  const clock=event('raidTime',{time:f.date('⟪007136⟫',R.int(time))})
  return '<li>'+clock+'<span class="'+tone+'">'+message+'</span><br>\n'
}

// The original caller sometimes supplies an internal cause instead of
// visible text. Keep this translation in the event saved for each viewer.
export function raidReturn(part,reason,place){
  if(reason==='wipe_no_corpse')reason=event('raidNoBody')
  if(reason==='old_corpse_wipe')reason=event('raidRemainsLost')
  if(reason==='bird_direct_hit')reason=event('raidBirdLost',{bird})
  return event('raidPartReturned',{reason,part,place})
}

export function raidPart(f,row,destination){
  const part=R.str(row.name)
  if(R.bool(row.deployed))return event('deployed',{part,destination})
  if(row.status==='held'||row.status==='corpse'){
    const place=f.raid_routes_location_name(row.map,row.pgroup??0)
    return event(row.status==='held'?'carried':'corpse',{part,holder:R.str(row.holder_name),place,destination})
  }
  const place=f.raid_routes_location_name(row.map??row.pickup)
  return event('waiting',{part,place,destination})
}
