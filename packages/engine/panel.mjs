// Read only the active character's side-panel state. Loading a new game page
// would acknowledge incoming logs, run reconnect hooks and capture a frame.
import {prefix} from '../storage/projection.ts'
import {readJson,jsonStringify} from './codecs.mjs'
import * as R from './values.mjs'
const keys=['charge1','charge2','charge3','charge4','raid','quest','sis','fireseed','fireseed_ui_state']
const fields=['pid','name','hp','club','race','clbpara',
  ...Array.from({length:6},(_,i)=>'itm'+(i+1)+',itms'+(i+1))].join(',')
function parse(text){
  if(typeof text!=='string'||!text.trim())return R.record()
  try{return R.asArray(readJson(text))}catch{return R.record()}
}
export function sidePanel(c,view,terminal=false){
  const {principal,db,arena}=c.options
  const room=Number(principal?.roomid)
  const missing=()=>{c.status=404;c.emit('{"missing":true}')}
  if(!principal||!Number.isSafeInteger(room)||room<0)return missing()
  const game=view.read('SELECT gamestate,gamevars,gruleset FROM bra_game WHERE groomid=?',room)[0]
  if(!game||!game.gamestate)return missing()
  const table=prefix(room)
  const fetch=(clause,key)=>view.read('SELECT '+fields+' FROM '+table+'players WHERE type=0 AND '+clause,key)[0]
  let player=fetch('name=?',principal.username)
  if(!player)return missing()
  const $=c.globals
  Object.assign(c.constants,{IN_GAME:true,GAME_ROOT:'/',GAMENAME:'bra',CURSCRIPT:'panel'})
  const ordinary=!game.gruleset||game.gruleset==='BUFFALO'
  $.ending_routes_v2=ordinary&&c.table('BUFFALO/gamecfg_1','ending_routes_v2')
  let para=parse(player.clbpara)
  // Follow an existing projection without running the hook which repairs
  // a dead or stale projection on the next gameplay action.
  const bodyId=Number(para.ai_active_pid)
  if(R.bool($.ending_routes_v2)&&player.hp>0&&Number.isSafeInteger(bodyId)&&bodyId>0&&bodyId!==player.pid){
    c.include('include/global.func.php')
    c.include('include/game/ending_routes.func.php')
    c.include('include/game/race.func.php')
    const body=c.f.race_ai_is(R.from({...player,clbpara:para}))&&fetch('pid=?',bodyId)
    if(body?.hp>0){
      const other=parse(body.clbpara)
      if(other.ai_master===principal.username){
        player=body
        para=other
      }
    }
  }
  if(terminal){
    // Use the same character and config precedence as a console search.
    // These are static suggestions, never a list of the items on the map.
    if(para.console==null||parse(game.gamevars).apis==null)return missing()
    const library=c.options.library
    const list=library.option(game.gruleset+'/itmlist_1','item_namelist')??
      library.table('BUFFALO/itmlist_1','item_namelist')
    return c.emit(jsonStringify(R.list(R.keys(list).map(key=>R.str(list[key])))))
  }
  const panel=R.record()
  for(const key of keys)if(para[key]!=null)R.put(panel,key,para[key])
  const data=R.from({...player,clbpara:para})
  if(Number(player.club)===22&&R.bool(para.fireseed)){
    c.include('include/game/club22.func.php')
    R.put(panel,'fireseed_enhance_items',c.f.club22_enhance_items(data))
  }
  // The seven send-offs and the instructor challenge are BUFFALO quests.
  // Consult the same tracking functions used in the initial game document.
  R.put(panel,'sendo_tasks',R.record())
  R.put(panel,'jiaotou_targets',R.record())
  if(R.bool($.ending_routes_v2)){
    const gamevars=parse(game.gamevars)
    if(R.bool(para.sendo)||R.bool(gamevars.jiaotou_challenge)){
      Object.assign($,{gamevars,db,tablepre:table,now:c.f.time()+arena.utcOffsetMinutes*60,
        plsinfo:c.table('BUFFALO/resources_1','plsinfo'),hplsinfo:c.table('BUFFALO/resources_1','hplsinfo')})
      c.include('include/resources.func.php')
      c.include('include/game/ending_routes.func.php',$,true)
      c.include('include/game/ending_combat.func.php')
      c.include('include/game/quest_sendo.func.php')
      R.put(panel,'sendo_tasks',c.f.sendo_tracking(data))
      R.put(panel,'jiaotou_targets',c.f.ending_routes_jiaotou_tracking())
    }
  }
  c.emit(jsonStringify(panel))
}
