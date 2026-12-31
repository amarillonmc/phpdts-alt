<?php
// The same instant on a wall clock and on a clock whose zero is the
// current instant. Their difference in BUFFALO isolates a missing $now.
if (PHP_SAPI!=='cli') exit(1);
define('IN_GAME',true);
define('GAME_ROOT',str_replace('\\','/',dirname(__DIR__,2)).'/.work/base/');
date_default_timezone_set('UTC');
$errors=[];
set_error_handler(function($no,$message,$file,$line)use(&$errors){
  $key=basename($file).':'.$line.' '.$message;
  $errors[$key]=($errors[$key]??0)+1;
  return true;
});
class NewsSink {
  public $events=[];
  function query($sql){
    if (!preg_match("~INSERT INTO bra_newsinfo .* VALUES \('(\d+)','(\w+)','([^']*)','([^']*)',~",$sql,$m))
      throw new RuntimeException($sql);
    $this->events[]=[(int)$m[1],$m[2],$m[3],$m[4]];
  }
}
function diceroll($max){
  global $calls,$edge,$roll;
  $calls[]=$max;
  return $max===99?$roll:($edge?$max:0);
}
$db=new NewsSink(); $tablepre='bra_';
$nosta='∞';$now=1000;$gamecfg=1;$club_skills=1;$ending_routes_v2=1;
$gamevars=[];$weather=0;
foreach(['global.func','game/revcombat.func','game/severe_status.func','game/title_rewards.func',
  'game/revbattle.calc','game/revclubskills.func','game/raid_skills.func','state.func'] as $file)
  require_once GAME_ROOT.'include/'.$file.'.php';
foreach(['combatcfg','resources','clubskills'] as $file)require_once GAME_ROOT.'gamedata/cache/'.$file.'_1.php';
$active_obbs=51;$chase_active_obbs=49;
function initiative(&$a,&$b,$mode,$age,$date){
  global $calls,$gamevars,$now;
  $now=$date; $gamevars['wth18stime']=$now-$age;
  $calls=[];
  $r=revbattle\calc_active_rate($a,$b,$mode);
  return [$r,$calls];
}
while (($line=fgets(STDIN))!==false) {
  [$weather,$age,$owner,$edge,$roll,$active,$mode,$pa,$pd]=json_decode($line,true);
  $gamevars=['wth18pid'=>$owner];
  $log='';$db->events=[];
  $relative=initiative($pa,$pd,$mode,$age,0);
  $a=$pa;$b=$pd;
  $wall=initiative($a,$b,$mode,$age,1000);
  $calls=[];
  $revived=revive_process($pa,$pd,$active);
  echo json_encode([$wall,$relative,$revived,$calls,$pa,$pd,$db->events,$log],JSON_THROW_ON_ERROR|JSON_UNESCAPED_UNICODE),"\n";
}
if(getenv('DTS_SKY_WARNINGS'))fwrite(STDERR,json_encode($errors));
