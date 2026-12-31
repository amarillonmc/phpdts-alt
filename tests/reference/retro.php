<?php
// Compare the user-supplied 298SP4 ALL RANDOM hooks. In the actual room the
// resources file can already have been loaded, so test both include orders.
if(PHP_SAPI!=='cli')exit(1);
define('IN_GAME',true);
define('GAME_ROOT',str_replace('\\','/',dirname(__DIR__,2)).'/.work/base/');
define('RETRO',GAME_ROOT.'gamedata/ruleset/ACDTS_298SP4_AR/');
require RETRO.'include/ruleset_functions.php';
require RETRO.'cache/mixitem_1.php';
function get_mixinfo(){global $mixinfo;return $mixinfo;}
function is_all_random_mode(){global $enabled;return $enabled;}
$nosta='∞';
$input=json_decode(stream_get_contents(STDIN),true,512,JSON_THROW_ON_ERROR);
if ($input['preload']) require RETRO.'cache/resources_1.php';
$result=array();
foreach($input['samples'] as $s){
  $enabled=$s['enabled'];
  mt_srand($s['seed']);
  $log='';
  $get=$s['item'];
  $mix=$get;
  $enemy=$s['enemy'];
  if($s['mixFirst']) {
    ruleset_itemmix_hook($mix);
    ruleset_itemget_hook($get);
  }else{
    ruleset_itemget_hook($get);
    ruleset_itemmix_hook($mix);
  }
  $npc=ruleset_get_random_npc_location($s['count']);
  $move=ruleset_get_random_move_destination($s['where'],range(0,$s['count']-1),$s['zones'],$s['banned'],$s['hack']);
  ruleset_randomize_npc_stats($enemy);
  $result[]=array('get'=>$get,'mix'=>$mix,'npc'=>$npc,'move'=>$move,'enemy'=>$enemy,
    'itemEnabled'=>ruleset_should_randomize_item(34,20,1),'npcEnabled'=>ruleset_should_randomize_npc(34),
    'moveEnabled'=>ruleset_should_randomize_move(),'log'=>$log,'next'=>mt_rand(0,999999));
}
echo json_encode($result,JSON_THROW_ON_ERROR|JSON_UNESCAPED_UNICODE|JSON_UNESCAPED_SLASHES);
