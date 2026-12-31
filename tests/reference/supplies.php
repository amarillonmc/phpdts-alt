<?php
// Reference fixtures for portable inventory actions. Keep the two callbacks
// observable, without connecting to a running game or its daily board.
if(PHP_SAPI!=='cli')exit(1);
define('IN_GAME',true);
define('GAME_ROOT',str_replace('\\','/',dirname(__DIR__,2)).'/.work/base/');
function get_clbpara($raw){return $raw;}
function daily_bingo_event(&$p,$code){$GLOBALS['daily'][]=$code;}
function elevator_has_skill($p,$id){return $id==723 && !empty($p['boost']);}
function elevator_skill_value($id,$key){return 2;}
foreach(['item.ammo','item.enhance','item.cure','severe_status.func'] as $name){
    require_once GAME_ROOT.'include/game/'.$name.'.php';
}
require_once GAME_ROOT.'gamedata/cache/combatcfg_1.php';
require_once GAME_ROOT.'gamedata/cache/resources_1.php';
$nosta='∞';$upexp=999999;$club_skills=1;$ending_routes_v2=1;
$batch=json_decode(stream_get_contents(STDIN),true,512,JSON_THROW_ON_ERROR);
foreach($batch as $line){
    list($seed,$fn,$idx,$p)=$line;
    $daily=[];$mode='item';$log='';
    mt_srand($seed);
    switch($fn){
    case 'ammo_bullets':item_ammo_bullets($idx,$p);break;
    case 'cure':item_cure($idx,$p);break;
    case 'enhance':item_enhance($idx,$p);break;
    default:throw new RuntimeException($fn);
    }
    echo json_encode([$p,$mode,$daily,mt_rand(0,999999),strip_tags($log)],JSON_UNESCAPED_UNICODE|JSON_THROW_ON_ERROR)."\n";
}
