// Read the subset of fields that the mode actually presents. Never put the
// player object, private room state or a form token into a replay frame.
import {int,num,round,str,bool} from './values.mjs'

export function anotherView(c,{actor,an,cfg,maxhp,maxsp,weather,stats}){
  c.replayView={
    pid:int(actor.pid),subject:str(an.display_name),
    place:str(cfg.maps[actor.pls]?.name),
    weather:str(cfg.weather_effects[weather]?.name??'⟪003275⟫'),
    stats:{
      mhp:int(maxhp),msp:int(maxsp),rep:round(an.rep??0,2),
      att:round(stats.attack,1),
      def:round((num(stats.base_defense)+num(stats.armor))*num(stats.defense_multiplier),1)
    }
  }
}

export function elevatorView(c,{p,s,e,floor,state,at}){
  const stats={
    revive:int(s.revive),
    remaining:Math.max(0,int(e.start_time)+int(e.limit)-int(at))
  }
  if(c.f.elevator_active(p)){
    stats.exposure=int(s.budget)
    // In-memory cursor, never serialized. Omit ticking countdowns, budget,
    // credentials and other passengers' votes.
    c.liftCursor=[p.pid,p.pls,e.phase,e.state,e.floor,e.travel_end,e.event?.type,e.event?.stage,
      e.event?.actions,e.endless_vote?.deadline,s.endless_step?.depth,s.riddle_step].join('/')
  }
  c.replayView={
    pid:int(p.pid),
    place:str(c.f.elevator_floor_label(floor)),
    weather:(bool(s.in)?'⟪008524⟫':'⟪008525⟫')+' · '+str(state),
    stats
  }
}

export function flashView(c,{p,s,tier,rem}){
  const stats={deaths:Math.min(11,int(s.deaths)),tier:int(tier)}
  if(!bool(s.result))stats.remaining=int(rem)
  c.replayView={pid:int(p.pid),stats}
}
