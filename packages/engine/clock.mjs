import {RuleContext} from './context.mjs'
import {keys} from './values.mjs'

// All timestamps in a round use the configured game timezone. No timer is
// authoritative. Re-read the current round inside the transaction that runs it.
function anotherBoundaries(arena){
  const c=new RuleContext({resources:arena.resources,objects:arena.objects,library:arena.library,constants:{IN_GAME:true}})
  c.include('gamedata/ruleset/ANOTHER/include/another.config.php')
  const cfg=c.f.another_config()
  const zones=keys(cfg.zones).map(Number)
  return [...new Set([cfg.entry_close,cfg.deadline,cfg.mirrors.spawn_at,...zones,
    ...zones.map(t=>t-cfg.zone_warning),...keys(cfg.weather_schedule),...keys(cfg.npc_reinforcements)]
    .map(Number).filter(x=>x>0))].sort((a,b)=>a-b)
}
function decode(row){
  return row.gamevars?JSON.parse(row.gamevars)??{}:{}
}
export class RoundClock{
  #profiles=new Map()
  #another
  constructor(arena){
    this.arena=arena
    this.flash=Number(arena.library.table('FLASH/gamecfg_1','flash_config').seconds)
    this.#another=anotherBoundaries(arena)
  }
  profile(rules){
    if(!this.#profiles.has(rules)){
      const opt=k=>this.arena.library.option((rules||'BUFFALO')+'/gamecfg_1',k)
      this.#profiles.set(rules,{
        warn:Number(opt('areawarntime')??0),
        idle:Number(opt('antiAFKertime')??0)*60,
        limit:Number(opt('validlimit')??0),
        combo:Number(opt('combolimit')??0)
      })
    }
    return this.#profiles.get(rules)
  }
  due(row,ms,bots){
    const settings=this.arena.settings
    const now=Math.floor(ms/1000)+settings.utcOffsetMinutes*60
    const mode=row.gruleset,start=row.starttime,state=row.gamestate
    if(state<20){
      if(!start)return null
      return (state===10?now>=start:now>start-settings.startmin*60)?'clock':null
    }
    if(mode==='BUILD'||mode==='FCG')return null
    if(mode==='ELEVATOR')return 'clock'
    if(mode==='FLASH'){
      const at=Number(decode(row).flash?.start??start)
      return now>=at+this.flash?'clock':null
    }
    if(mode==='ANOTHER'){
      const last=Number(decode(row).another?.last_tick??start)
      return this.#another.some(t=>start+t>last&&now>=start+t)?'clock':null
    }
    if(row.groomid===0&&bots&&row.gamevars?.includes('bot')){
      const data=decode(row)
      // The bot entry point starts by running the same clock, including
      // any closing zones, before choosing an action.
      if(!data.botsPaused&&(Number(data.botplayer)>0||Object.keys(data.botid??{}).length))return 'bot/revbotservice'
    }
    const p=this.profile(mode)
    if(row.areatime>0&&now>row.areatime-(row.areawarn?0:p.warn))return 'clock'
    if(state===20&&p.limit>0&&row.validnum>=p.limit)return 'clock'
    if(state<40&&(row.combonum&&row.deathnum>=row.combonum||state>20&&row.alivenum<=p.combo))return 'clock'
    if(state>=40&&now>row.afktime+p.idle)return 'clock'
    return null
  }
}
