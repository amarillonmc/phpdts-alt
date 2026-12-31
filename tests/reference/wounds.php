<?php
// Compare with the exact source each room loads. PHP 7.4 emits notices
// for the old missing infatt_rev map. Keep them out of the JSON channel.
if(PHP_SAPI!=='cli')exit(1);
define('IN_GAME',true);
define('GAME_ROOT',str_replace('\\','/',dirname(__DIR__,2)).'/.work/base/');
require_once GAME_ROOT.'include/game/revattr.func.php';
require_once GAME_ROOT.'include/game/severe_status.func.php';
function get_clbpara($arr){return $arr;}
function diceroll($max){return rand(0,$max);}
$nosta='∞';$now=1000;$gamecfg=1;$club_skills=1;$ending_routes_v2=1;
$input=json_decode(stream_get_contents(STDIN),true,512,JSON_THROW_ON_ERROR);
$out=array();
foreach($input['modes'] as $mode) {
  $root=GAME_ROOT.'gamedata/'.($mode==='BUFFALO'?'':('ruleset/'.$mode.'/')).'cache/';
  unset($infatt_rev);
  require $root.'combatcfg_1.php';
  require $root.'resources_1.php';
  $warnings=array();
  set_error_handler(function($no,$message,$file,$line)use(&$warnings){
    $id=basename($file).':'.$line;
    $warnings[$id]=($warnings[$id]??0)+1;
    return true;
  });
  $results=array();
  foreach($input['cases'] as $case) {
    list($seed,$pa,$pd)=$case;
    $log=''; mt_srand($seed);
    revattr\get_hurt_prepare_events($pa,$pd,1);
    revattr\get_hurt_events($pa,$pd,1);
    $results[]=array($pd['inf'],$pd['arbs'],$pd['arhs'],$pd['aras'],$pd['arfs'],
      array_keys($pd['inf_hurt']??array()),array_values($pd['armor_hurt']??array()),mt_rand());
  }
  restore_error_handler();
  $out[$mode]=array('cases'=>$results,'warnings'=>$warnings,'mapped'=>isset($infatt_rev));
}
echo json_encode($out,JSON_THROW_ON_ERROR|JSON_UNESCAPED_UNICODE);
