import {RuleContext} from '../../packages/engine/context.mjs'
import {modules} from '../../packages/rules/modules.mjs'

// Mirror the caller, clock and runtime includes in impact.php.
export function impactContext(db,globals={}){
  const c=new RuleContext({modules,db,strict:true,seed:1,budget:32000000,
    constants:{IN_GAME:true,GAME_ROOT:'/',CURSCRIPT:'game'},
    globals:{log:'',now:1000,gamecfg:1,ending_routes_v2:1,club_skills:1,nosta:'∞',gamevars:{},weather:0,...globals},
    overrides:{diceroll:max=>c.random(0,max)}})
  for(const name of ['global.func','game/revcombat.func','game/severe_status.func','game/title_rewards.func',
    'game/revbattle.calc','game/revclubskills.func','game/raid_skills.func'])c.include('include/'+name+'.php',c.globals,true)
  for(const cfg of ['combatcfg','resources','clubskills'])c.run('gamedata/cache/'+cfg+'_1.php')
  return c
}
