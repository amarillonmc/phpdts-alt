<?php
// The original rest routines read the same ordered pools as the Node
// fixture. Keep summons observable without creating an actual room.
if(PHP_SAPI!=='cli')exit(1);
define('IN_GAME',true);
define('GAME_ROOT',str_replace('\\','/',dirname(__DIR__,2)).'/.work/base/');
date_default_timezone_set('UTC');
$errors=[];
set_error_handler(function($no,$message,$file,$line)use(&$errors){
  $key=basename($file).':'.$line.' '.$message;
  $errors[$key]=($errors[$key]??0)+1;
  return true;
});
require_once GAME_ROOT.'include/global.func.php';
require_once GAME_ROOT.'include/state.func.php';
require_once GAME_ROOT.'include/game/severe_status.func.php';
require_once GAME_ROOT.'gamedata/cache/resources_1.php';
$ending_routes_v2=1;
function ending_routes_enabled(){return true;}
function addnpc($type,$id,$count){global $summoned;$summoned[]=[$type,$id,$count];return [1062];}
function fetch_playerdata_by_pid($id){return ['name'=>'Guest'.$id,'pls'=>5];}
class SleepData{
  function query($sql){
    global $pools,$fires;
    if(strpos($sql,'type=92')!==false)$rows=array_fill(0,$fires,['pid'=>4]);
    elseif(strpos($sql,'mapitem')!==false)$rows=$pools['items'];
    elseif(strpos($sql,'maptrap')!==false)$rows=$pools['traps'];
    elseif(strpos($sql,'players')!==false)$rows=$pools['people'];
    else throw new RuntimeException($sql);
    return (object)['rows'=>$rows,'i'=>0];
  }
  function num_rows($cursor){return count($cursor->rows);}
  function fetch_array($cursor){return $cursor->rows[$cursor->i++]??false;}
}
$db=new SleepData();$tablepre='bra_';$sleep_time=3;$heal_time=6;$rage_time=6;
$now=123000;$plsinfo=array_map(function($x){return 'P'.$x;},range(0,40));
$full=json_decode(fgets(STDIN),true);
$pools=$full;
while(($line=fgets(STDIN))!==false){
  [$test,$seed,$pa,$argument,$fires]=json_decode($line,true);
  mt_srand($seed);
  $mode='rest';$log='';$summoned=[];
  if($test==='pick')$out=array_rand($pa,$argument);
  else{
    if($test==='short')$pools=['items'=>array_slice($full['items'],0,2),'people'=>array_slice($full['people'],0,1),'traps'=>[]];
    if($test==='empty')$pools=['items'=>[],'people'=>[],'traps'=>[]];
    rest($argument,$pa);
    $out=[$pa,$mode,$summoned,$log];
  }
  echo json_encode([$out,mt_rand(0,999999)],JSON_UNESCAPED_UNICODE|JSON_THROW_ON_ERROR),"\n";
}
if(getenv('DTS_SLEEP_COMPARE'))fwrite(STDERR,json_encode($errors));
