<?php
// Execute the unmodified BUFFALO modules in a separate process. Supply only
// the database-free environment, the event sink and a repeatable die.
if(PHP_SAPI!=='cli')exit(1);
define('IN_GAME',true);
define('GAME_ROOT',str_replace('\\','/',dirname(__DIR__,2)).'/.work/base/');
date_default_timezone_set('UTC');
function diceroll($max){return rand(0,$max);}
function config($target,$n){
  if($target!=='dissociation'||(int)$n!==1)throw new RuntimeException($target);
  return GAME_ROOT.'gamedata/cache/dissociation_1.php';
}
function get_clbpara($arr){return $arr;}
function addnews(...$row){$GLOBALS['events'][]=$row;}
require_once GAME_ROOT.'include/game/combat.func.php';
require_once GAME_ROOT.'include/game/revcombat.func.php';
require_once GAME_ROOT.'include/game/severe_status.func.php';
require_once GAME_ROOT.'include/game/title_rewards.func.php';
require_once GAME_ROOT.'gamedata/cache/combatcfg_1.php';
require_once GAME_ROOT.'gamedata/cache/resources_1.php';
$nosta='∞';$now=1000;$gamecfg=1;$club_skills=1;$ending_routes_v2=1;
$input=json_decode(stream_get_contents(STDIN),true,512,JSON_THROW_ON_ERROR);
$result=[];$warnings=[];
set_error_handler(function($no,$message,$file,$line)use(&$warnings){
  $key=basename($file).':'.$line.' '.$message;
  $warnings[$key]=($warnings[$key]??0)+1;
  return true;
});
foreach($input['ranges'] as $d){
  $events=[];
  checkdmg('Alpha','Bravo',$d);
  $first=$events;
  $events=[];
  revcombat\checkdmg('Alpha','Bravo',$d);
  if($first!==$events)throw new Exception('Original branches differ at '.$d);
  $result['bulletins'][]=$events;
}
foreach($input['battles'] as $row){
  [$seed,$weather,$active,$pa,$pd]=$row;
  $events=[];$log='';
  mt_srand($seed);
  $range=revcombat\calc_counter_range($pa,$pd,$active);
  $rate=revcombat\calc_counter_rate($pa,$pd,$active);
  $hit=$pa['hitrate']=revattr\get_hitrate_rev($pa,$pd,$active);
  revattr\get_hit_time_rev($pa,$pd,$active);
  $normal=revattr\get_original_dmg_rev($pa,$pd,$active);
  $extra=revattr\get_original_fix_dmg_rev($pa,$pd,$active);
  $elements=revattr\get_original_ex_dmg($pa,$pd,$active);
  $result['battles'][]=[
    $range,$rate,!empty($pd['clbpara']['fcg_counter_debuff']),
    $hit,$pa['hitrate_times'],$pa['hitrate_max_times'],$pa['inf_times'],$pa['wep_imp_times'],
    $normal,$extra,$pa['original_dmg'],$elements,$pd['inf'],$pd['hp'],$pd['sp'],$pd['rage'],
    $pd['clbpara']['tr_72']??0,$pa['sp'],$pa['bskill_c8_catalyst']??0,
    revattr\calc_enmity_losshpr($pa,$pd),revattr\calc_garrison_losshpr($pa,$pd),$events,rand()
  ];
}
$result['warnings']=$warnings;
echo json_encode($result,JSON_THROW_ON_ERROR|JSON_UNESCAPED_UNICODE);
