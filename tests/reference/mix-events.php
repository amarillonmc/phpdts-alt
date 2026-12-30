<?php
if(PHP_SAPI!=='cli')exit(1);
define('IN_GAME',true);
define('GAME_ROOT',str_replace('\\','/',dirname(__DIR__,2)).'/.work/base/');
function save_gameinfo(){$GLOBALS['saved']++;}
require GAME_ROOT.'include/game/itemmix.func.php';
$nosta='∞';
$input=json_decode(stream_get_contents(STDIN),true,512,JSON_THROW_ON_ERROR);
$report=[];$warnings=[];
set_error_handler(function($no,$message,$file,$line)use(&$warnings){
  $key=basename($file).':'.$line.' '.$message;
  $warnings[$key]=($warnings[$key]??0)+1;
  return true;
});
foreach($input as $r){
  mt_srand($r['seed']);
  $log='';$gamevars=[];$saved=0;
  $row=$r['player'];
  itemmix_events($row);
  $draw=$gamevars['random_mixlist']['royal_rose']['stuff'][2]??'';
  if($draw!=='')itemmix_events($row);
  $report[]=['player'=>$row,'saves'=>$saved,'draw'=>$draw,'log'=>$log,'next'=>mt_rand(0,999999)];
}
echo json_encode(compact('report','warnings'),JSON_UNESCAPED_UNICODE|JSON_THROW_ON_ERROR);
