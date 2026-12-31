// A layout or language change, or a return from a modal decision, is a read.
// Only the actor's saved bid can select the target. Recheck the encounter
// under the same visibility and team rules as a fresh search.
import * as R from './values.mjs'

const fights=new Set(['enemy','chase','pchase','dfight','cover'])

export function resumeContact(c,$){
  const me=$.pdata,action=me?.action
  const corpse=action==='corpse'||action==='pacorpse',team=action==='team'
  if(!corpse&&!team&&!fights.has(action))return false
  if(!R.bool(me.bid)||R.int(me.hp)<=0||R.int(me.pid)===R.int(me.bid)||R.bool(me.itms0))return false
  const stage=R.int($.gamestate)
  if(stage>=40&&(team||action==='pacorpse'))return false
  const other=c.f.fetch_playerdata_by_pid(me.bid)
  if(!other||!R.eq(other.pid,me.bid)||corpse!==(R.int(other.hp)<=0)||!R.eq(me.pgroup,other.pgroup))return false
  const together=R.eq(me.pls,other.pls)
  const sameView=R.eq(me.horizon,other.horizon)&&(stage<50||R.int(me.pgroup)===3)
  const visible=sameView||(!R.bool(other.type)&&stage>=50)
  if((!together||!visible)&&(team||R.int(me.club)!==24||!R.bool(c.f.club24_remote_npc(me,other,true))))return false
  const allied=R.bool(me.teamID)&&R.str(me.teamID)===R.str(other.teamID)&&!R.bool($.fog)&&stage<40
  if(!corpse&&team!==allied)return false
  if(c.f.function_exists('ending_routes_encounter_allowed')&&!R.bool(c.f.ending_routes_encounter_allowed(me,other)))return false
  const previous=c.revisiting
  c.revisiting=true
  try{
    if(team||corpse){
      c.include('include/game/battle.func.php',$,true)
      if(corpse)c.f.findcorpse(R.temp(other),true)
      else c.f.findteam(R.temp(other))
    }else{
      c.include('include/game/revbattle.func.php',$,true)
      c.f['revbattle\\findenemy_rev'](other)
    }
    return true
  }finally{c.revisiting=previous}
}
