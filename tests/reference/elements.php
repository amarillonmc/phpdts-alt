<?php
// Read-only PHP 7.4 oracle. There is no live match, registered identity or
// network here. save_gameinfo returns immediately without a match number.
if(PHP_SAPI!=='cli')exit(1);
define('IN_GAME',true);
define('GAME_ROOT',str_replace('\\','/',dirname(__DIR__,2)).'/.work/base/');
mb_internal_encoding('UTF-8');
$gamecfg=1;
$log='';
$gamevars=array();
function ending_routes_enabled(){return true;}
require GAME_ROOT.'include/global.func.php';
require GAME_ROOT.'include/game/elementmix.func.php';
require GAME_ROOT.'gamedata/cache/resources_1.php';
require GAME_ROOT.'gamedata/cache/combatcfg_1.php';
require GAME_ROOT.'gamedata/cache/elementmix_1.php';
$input=json_decode(stream_get_contents(STDIN),true,512,JSON_THROW_ON_ERROR);
$out=array();
$warnings=array();
set_error_handler(function($level,$message)use(&$warnings){
    // PHP historically truncates dual names by reading a third, missing
    // element. Compare the resulting text and RNG draw, not the notice.
    $key=substr($message,0,66);
    $warnings[$key]=($warnings[$key]??0)+1;
    return true;
});
function player_fixture($level){
    return array('lvl'=>$level,'clbpara'=>array('elements'=>array('tags'=>array(),'info'=>array())));
}
foreach($input['seeds'] as $seed){
    mt_srand($seed);
    $gamevars=array();
    $a=esp_spawn_rand_emixfixres();
    $b=esp_spawn_rand_emixsubres();
    $out['draws'][]=array($a,$b,mt_rand(1,1000000));
}
foreach($input['items'] as $case){
    list($seed,$name,$kind,$effect,$uses,$special)=$case;
    mt_srand($seed);
    $p=player_fixture(15);
    $t=array('itm'=>$name,'itmk'=>$kind,'itme'=>$effect,'itms'=>$uses,'itmsk'=>$special);
    $blocked=split_to_elements_filter($t);
    $gain=esplit_get_values_by_iarr(array($t),array(),$p);
    $out['split'][]=array($blocked,$gain,$p['clbpara']['elements']['info'],mt_rand(1,1000000));
}
foreach($input['levels'] as $level){
    $p=player_fixture($level);
    $out['caps'][]=emix_calc_maxenum($p);
}
foreach($input['types'] as $case){
    list($seed,$tags,$luck)=$case;
    mt_srand($seed);
    $out['types'][]=array(emix_spawn_itmk($tags,$luck),mt_rand(1,1000000));
}
foreach($input['mix'] as $case){
    list($seed,$level,$ids,$nums,$main,$limit,$ratio,$kind,$luck)=$case;
    $p=player_fixture($level);
    $total=array_sum($nums);
    mt_srand($seed);
    $dom=emix_get_domtags($ids,$nums,$main,$p);
    $parts=emix_spawn_itmes($ids,$nums,$main,$limit,$ratio,$total,$kind,$p,$luck);
    $tags=emix_get_subtags($ids,$nums,$parts?$parts[0]:0,$kind,$p,$luck);
    $attr=emix_spawn_itmsk($tags,$kind,$p,$luck);
    $out['mix'][]=array($dom,$parts,$nums,$total,$tags,array_values($attr),$p['clbpara']['elements'],mt_rand(1,1000000));
}
foreach($input['names'] as $case){
    list($seed,$kind,$effect,$luck)=$case;
    mt_srand($seed);
    $p=player_fixture(25);
    $out['names'][]=array(emix_spawn_itmname(range(0,5),array(20,25,11,14,30,7),array(1,4),$kind,$effect,50,'',$p,$luck),mt_rand(1,1000000));
}
$out['warnings']=$warnings;
echo json_encode($out,JSON_THROW_ON_ERROR|JSON_UNESCAPED_UNICODE);
