<?php
if(PHP_SAPI!=='cli')exit(1);
define('IN_GAME',true);
define('GAME_ROOT',str_replace('\\','/',$argv[1]).'/');
require_once 'include/game/item.nachster_booster.php';
// Run the BUFFALO item routines unchanged. Record what they ask the world
// to do. Death handling and the shared die have their own integration tests.
class WorldEffects {
    function query($sql){global $effects;$effects[]=['query',$sql];return true;}
}
function addnews(...$args){global $effects;$effects[]=['news',$args];}
function death(...$args){global $effects;$effects[]=['death',$args];}
function diceroll($max){
    global $tape,$used;
    $used[]=$max;
    $value=array_shift($tape);
    if(!is_int($value)||$value<0||$value>$max)throw new RuntimeException('Invalid fixture roll');
    return $value;
}
$db=new WorldEffects();$tablepre='fixture_';$now=154400;$plsinfo=range(0,49);
list($event_bgm,$tests)=json_decode(stream_get_contents(STDIN),true,512,JSON_THROW_ON_ERROR);
foreach($tests as $test){
    list($seed,$tape,$slot,$p)=$test;
    $effects=[];$log='';$used=[];
    mt_srand($seed);
    if($slot===null)octitem_rotate($p,7);
    else item_nachster_booster($slot,$p);
    $next=mt_rand(0,999999);
    mt_srand($seed);
    echo json_encode([$p,$used,$effects,$next,strip_tags($log),mt_rand(0,999999)],JSON_UNESCAPED_UNICODE|JSON_THROW_ON_ERROR)."\n";
}
