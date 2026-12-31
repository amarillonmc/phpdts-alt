<?php
if(PHP_SAPI!=='cli')exit(1);
define('IN_GAME',true);
// The runner points ./include/common.inc.php at an empty bootstrap. Read the
// unedited dice functions from the pinned tree without starting its server.
require dirname(__DIR__,2).'/.work/base/include/game/fortune.func.php';
$input=json_decode(stream_get_contents(STDIN),true,512,JSON_THROW_ON_ERROR);
$report=[];
foreach($input['profiles'] as $profile){
  foreach($input['suites'] as $fn=>$numbers){
    foreach($numbers as $number){
      foreach($profile as $key=>$v)$GLOBALS[$key]=$v;
      $log='';
      mt_srand($number+4096);
      $fn($number);
      $state=[];
      foreach($profile as $key=>$v)$state[$key]=$GLOBALS[$key];
      $report[]=[$state,$log,mt_rand(0,999999)];
    }
  }
}
echo json_encode($report,JSON_UNESCAPED_UNICODE|JSON_THROW_ON_ERROR);
