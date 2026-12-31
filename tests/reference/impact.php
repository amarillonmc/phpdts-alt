<?php
// Compare complete before/after records, not just HP. Deliberately keep
// the two random streams in step by checking one draw after each action.
if(PHP_SAPI!=='cli')exit(1);
define('IN_GAME',true);
define('GAME_ROOT',str_replace('\\','/',dirname(__DIR__,2)).'/.work/base/');
date_default_timezone_set('UTC');
function diceroll($max){return rand(0,$max);}
$nosta='∞';$now=1000;$gamecfg=1;$club_skills=1;$ending_routes_v2=1;
$gamevars=[];$weather=0;
$errors=[];
set_error_handler(function($no,$message,$file,$line)use(&$errors){
  $key=basename($file).':'.$line.' '.$message;
  $errors[$key]=($errors[$key]??0)+1;
  return true;
});
foreach(['global.func','game/revcombat.func','game/severe_status.func','game/title_rewards.func',
  'game/revbattle.calc','game/revclubskills.func','game/raid_skills.func'] as $file)require_once GAME_ROOT.'include/'.$file.'.php';
foreach(['combatcfg','resources','clubskills'] as $file)require_once GAME_ROOT.'gamedata/cache/'.$file.'_1.php';
$active_obbs=51;$chase_active_obbs=49;$chase_obbs=37;$dfight_obbs=53;
while(($line=fgets(STDIN))!==false){
  [$test,$seed,$pa,$pd,$active,$order]=json_decode($line,true);
  mt_srand($seed);
  $log='';
  if($test==='support'){
    // Reproduce the shuffle order separately from BUFFALO's actual
    // post-hit handler so the caller can follow each contract number.
    $keys=array_keys($pa['clbpara']['skillpara']['c11_merc']['cancover']);
    shuffle($keys); $roll=diceroll(99);
    mt_srand($seed);
    revcombat\attack_result_events($pa,$pd,$active);
    echo json_encode([$keys,$roll,($pa['coveratk_flag']??0),rand(0,999999)],JSON_THROW_ON_ERROR),"\n";
    continue;
  }
  if($test==='chaos'){
    $x=revattr\get_fix_damage($pa,$pd,$active);
  }elseif($test==='attack'){
    $x=revcombat\attack_result_events($pa,$pd,$active);
  }elseif($test==='curse'){
    $x=check_item_edit_event($pa,$pd,'tl_cursetouch');
  }elseif($test==='wear'){
    $x=revattr\attr_extra_89_walksheep($pa,$pd,$active);
  }elseif($test==='vault'){
    for($turn=0;$turn<$order;$turn++)erc_steal($pa,$pd);
    $x=[$pa,$pd];
    erc_return_stolen($pa,$pd);
  }elseif($test==='pressure'){
    $x=[];
    for($turn=0;$turn<$order;$turn++){
      $damage=erc_damage($pa,$pd,$active);
      erc_hit($pa,$pd,$damage);
      $x[]=$damage;
    }
  }elseif($test==='warning'){
    $arealist=['7',9,'3',2,'5',4,'1',6];
    $areanum=$order;$areaadd=$pa['step'];
    $d=$pa['sample'];
    $x=[raid_is_in_warn_area($pa),raid_is_in_warn_area($pd),raid_active_rate_override($pa,$pd),
      revbattle\calc_active_rate($pa,$pd,$order),raid_skill_att_bonus($pa,$d),
      raid_skill_adjust_hitrate($pa,$pd,$d),raid_action_sp_cost($pa,$d,'move'),raid_action_sp_cost($pa,$d,'search')];
    $x[]=raid_skill_adjust_damage($pa,$pd,$d);
    $x[]=raid_skill_adjust_damage($pd,$pa,$d);
    $x[]=isset($pd['_raid_seal_suppressed']);
    raid_skills_battle_end($pd);raid_skills_battle_end($pa);
    $x[]=raid_skill_adjust_damage($pd,$pa,$d);
  }elseif($test==='chase'){
    $rate=revbattle\calc_active_rate($pa,$pd,$order);
    $range=revattr\get_battle_range($pa,$pd,$active);
    revcombat\check_can_chase($pa,$pd,$active);
    $x=[$rate,$range];
  }else throw new RuntimeException($test);
  echo json_encode([$x,$pa,$pd,rand(0,999999),$log],JSON_UNESCAPED_UNICODE|JSON_THROW_ON_ERROR),"\n";
}
if(getenv('DTS_IMPACT_WARNINGS'))fwrite(STDERR,json_encode($errors));
