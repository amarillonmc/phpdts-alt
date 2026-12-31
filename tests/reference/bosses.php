<?php
// Run the baseline battle hooks themselves. Only supply the caller's
// environment, the results of diceroll(), and a sink for map trap writes.
if(PHP_SAPI!=='cli')exit(1);
define('IN_GAME',true);
define('GAME_ROOT',str_replace('\\','/',dirname(__DIR__,2)).'/.work/base/');
date_default_timezone_set('UTC');
function diceroll($max){
    global $rolls,$calls;
    $calls[]=$max;
    if(!$rolls)throw new RuntimeException('Unexpected die '.$max);
    $x=array_shift($rolls);
    if($x<0||$x>$max)throw new RuntimeException('Out of range');
    return $x;
}
function config($target,$n){
    if($target!=='dissociation'||(int)$n!==1)throw new RuntimeException($target);
    return GAME_ROOT.'gamedata/cache/dissociation_1.php';
}
function get_clbpara($arr){return $arr;}
function get_itmpara($value){return [];}
function check_skill_unlock($sk,$data){return 1;}
final class Traps {
    function query($sql){$GLOBALS['queries'][]=$sql;}
}
require_once GAME_ROOT.'include/game/revcombat.func.php';
require_once GAME_ROOT.'include/game/mianhuping.func.php';
require_once GAME_ROOT.'gamedata/cache/combatcfg_1.php';
require_once GAME_ROOT.'gamedata/cache/resources_1.php';
$db=new Traps();$tablepre='test_';
$nosta='∞';$now=1000;$gamecfg=1;$club_skills=1;$ending_routes_v2=1;
$input=json_decode(stream_get_contents(STDIN),true,512,JSON_THROW_ON_ERROR);
$warnings=[];
set_error_handler(function($no,$message,$file,$line)use(&$warnings){
    $key=basename($file).':'.$line.' '.$message;
    $warnings[$key]=($warnings[$key]??0)+1;
    return true;
});
$results=[];
foreach($input as [$fn,$seed,$pa,$pd,$phase,$rolls]){
    $calls=[];$queries=[];$log='';
    mt_srand($seed);
    if(!preg_match('/^attr_(?:extra_\d+_\w+|ach53_check)$/D',$fn))throw new RuntimeException($fn);
    $hook='revattr\\'.$fn;
    $value=$hook($pa,$pd,$seed%2,$phase);
    $results[]=[$value,$pa,$pd,$calls,$queries,rand(),$log];
}
echo json_encode([$results,$warnings],JSON_THROW_ON_ERROR|JSON_UNESCAPED_UNICODE);
