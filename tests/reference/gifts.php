<?php
// Execute the pinned drawing code. Each independent game request gets a
// distinct copy of its configuration because it is loaded via include_once.
// Only the persistence and final bag placement are replaced with counters.
if (PHP_SAPI !== 'cli') exit(1);
define('IN_GAME',true);
define('BASE',str_replace('\\','/',dirname(__DIR__,2)).'/.work/base/');
$input=json_decode(stream_get_contents(STDIN),true,512,JSON_THROW_ON_ERROR);
define('GAME_ROOT',str_replace('\\','/',getcwd()).'/');
$cfg='';
function config($table,$n){
  global $folder,$serial;
  if(in_array($table,array('box','present'),true))return BASE.$folder.$table.'_1.php';
  if(!preg_match('/^random\w+$/D',$table))throw new Exception('Unknown table');
  $target=GAME_ROOT.'pool-'.$serial.'.php';
  if(!copy(BASE.$folder.$table.'_1.php',$target))throw new Exception('Cannot load pool');
  return $target;
}
function openfile($file){return file($file,FILE_IGNORE_NEW_LINES|FILE_SKIP_EMPTY_LINES);}
function diceroll($max){
  global $ticket,$bounds;
  $bounds[]=$max;
  return $ticket;
}
function itemget(&$data){global $gets;$gets++;}
function destory_single_item(&$data,$i,$n){global $discards;$discards++;}
function addnews(...$v){global $news;$news[]=array($v[1],$v[3],$v[4]);}
class TestShop {
  public $writes=0;
  function query($s){
    if(strpos($s,'INSERT INTO bra_shopitem')!==0)throw new Exception('Unexpected update');
    $this->writes++;
  }
}
function pool($name,$keys){
  if(!preg_match('~^gamedata/(?:ruleset/[A-Z_0-9]+/)?cache/random\w+_\d+\.php$~D',$name))throw new Exception('Bad table');
  require BASE.$name;
  $result=array();
  foreach($keys as $k){
    foreach(explode("\r\n",$$k) as $entry)$result[$k][]=array_slice(explode(',',$entry),0,5);
  }
  return $result;
}
require BASE.'include/game/item.giftbox.php';
require BASE.'include/game/item.other.php';
$warnings=array();
set_error_handler(function($level,$text)use(&$warnings){
  $warnings[$text]=($warnings[$text]??0)+1;
  return true;
});
$out=array('tables'=>array(),'draws'=>array());
foreach($input['tables'] as $name=>$keys)$out['tables'][$name]=pool($name,$keys);
$gamecfg=1;$now=1000;$nosta='∞';$tablepre='bra_';
$current_ruleset_config=array('title_system'=>2);
foreach($input['cases'] as $serial=>$case){
  list($folder,$ticket,$seed,$data)=$case;
  if(!preg_match('~^gamedata/(?:ruleset/[A-Z_0-9]+/)?cache/$~D',$folder))throw new Exception('Unknown ruleset');
  $db=new TestShop();
  $log='';$bounds=array();$gets=0;$discards=0;$news=array();
  mt_srand($seed);
  if(substr($data['itmk1'],0,4)==='🎆')item_fireworks(1,$data);
  else item_giftbox(1,$data);
  $fields=array();
  foreach(array('itm0','itmk0','itme0','itms0','itmsk0','itms1','clbpara','money') as $field)$fields[]=$data[$field];
  $out['draws'][]=array($fields,$bounds,$gets,$discards,$news,$db->writes,mt_rand());
}
$out['warnings']=$warnings;
echo json_encode($out,JSON_UNESCAPED_UNICODE|JSON_THROW_ON_ERROR);
