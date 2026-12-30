<?php
// The original PHP file is used unchanged, isolated from storage. The test
// controls the clock, the number of nearby seeds and available corpses.
if(PHP_SAPI!=='cli')exit(1);
define('IN_GAME',true);
define('GAME_ROOT',str_replace('\\','/',dirname(__DIR__,2)).'/.work/base/');
date_default_timezone_set('UTC');
require GAME_ROOT.'include/game/fishing.func.php';
$input=json_decode(stream_get_contents(STDIN),true,512,JSON_THROW_ON_ERROR);
function race_is($data,$n){return (int)$data['race']===$n;}
function ending_routes_enabled(){global $ending;return $ending;}
function get_clbpara($x){return $x;}
function severe_rest(&$p,$sec){global $rest;$rest+=$sec;}
class AnglingDB {
  public $writes=array();
  public $seeds=0;
  public $bodies=0;
  public $index=0;
  function query($s){
    if(strpos($s,'SELECT pid,name FROM')===0){$this->index=0;return 1;}
    if(strpos($s,'SELECT pid FROM')===0)return 2;
    if(strpos($s,'UPDATE bra_players SET pls=')===0){$this->writes[]=$s;return true;}
    throw new Exception('Unknown fishing request');
  }
  function num_rows($id){return $this->seeds;}
  function fetch_array($id){
    if($id!==1||$this->index>=$this->bodies)return false;
    $this->index++;
    return array('pid'=>10+$this->index,'name'=>'Body'.$this->index);
  }
  function array_insert($name,$data){$this->writes[]=array($name,$data);}
}
$out=array();$warnings=array();$log='';$tablepre='bra_';$weather=0;$ending=true;
$hospitals=array(7);$db=new AnglingDB();
set_error_handler(function($level,$text)use(&$warnings){$warnings[$text]=($warnings[$text]??0)+1;return true;});
$cfg=fishing_cfg(true);
foreach($input['items'] as $name){
  $p=array('race'=>4,'ara'=>$name,'aras'=>1,'arask'=>'Zz');
  $rod=fishing_rod_info($p);
  $out['items'][]=array(fishing_is_cookable_fish($name),fishing_is_fish_food($name),fishing_fishfolk_food_mult($p,$name),$rod);
}
foreach($input['spots'] as $args){
  list($ending,$fishing_dryland_mode,$p)=$args;
  $out['spots'][]=array(fishing_is_water_spot($p['pls'],$p['pgroup']),can_fishing($p['pls'],$p),fishing_rod_info($p));
}
$ending=true;
foreach($input['draws'] as $args){
  list($seed,$weather,$p,$time,$seeds,$said)=$args;
  $log='';mt_srand($seed);
  $catch=fishing_draw_item($p,$cfg,fishing_is_water_spot($p['pls'],$p['pgroup']),fishing_rod_info($p),
    race_is($p,4),$time,$seeds,$said);
  $out['draws'][]=array($catch,$said,mt_rand());
}
foreach($input['trips'] as $args){
  list($seed,$now,$weather,$duration,$fishing_dryland_mode,$fishing_max_checks,$seeds,$bodies,$p)=$args;
  $mode='command';$log='';$rest=0;
  $db=new AnglingDB();$db->seeds=$seeds;$db->bodies=$bodies;
  mt_srand($seed);
  start_fishing($p);
  $start=$mode;
  $now+=$duration;
  check_fishing($p);
  $active=$p['clbpara'];
  end_fishing($p);
  $out['trips'][]=array($start,$active,$p,$mode,$rest,$db->writes,mt_rand());
}
foreach($input['baskets'] as $args){
  list($p,$catch)=$args;
  $db=new AnglingDB();$log='';
  create_fish_basket($p,$catch);
  $out['baskets'][]=array($p,$db->writes);
}
$out['warnings']=$warnings;
echo json_encode($out,JSON_THROW_ON_ERROR|JSON_UNESCAPED_UNICODE|JSON_UNESCAPED_SLASHES);
