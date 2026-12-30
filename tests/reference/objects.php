<?php
// Read-only PHP 7.4 reference. No front controller, secrets or database.
if(PHP_SAPI!=='cli')exit(1);
define('IN_GAME',true);
define('GAME_ROOT',str_replace('\\','/',dirname(__DIR__,2)).'/.work/base/');
mb_internal_encoding('UTF-8');
require GAME_ROOT.'include/game/itemmix.func.php';
require GAME_ROOT.'include/game/club21.func.php';
require GAME_ROOT.'include/game/song.inc.php';
require GAME_ROOT.'gamedata/club21cfg.php';
require GAME_ROOT.'gamedata/ruleset/ELEVATOR/include/elevator.loot.php';
require GAME_ROOT.'gamedata/ruleset/ELEVATOR/include/elevator.quests.php';

$input=json_decode(stream_get_contents(STDIN),true,512,JSON_THROW_ON_ERROR);
$out=array();
foreach($input['samples'] as $name){
    $rank=preg_match('/★(\d+)/s',$name,$m) ? (int)$m[1] : 0;
    $out[]=array(
        itemmix_name_proc($name),mb_strlen($name),$rank,
        check_valid_overlay_material($name,'',$rank),
        check_valid_overlay_material($name,'',$rank+1),
        check_valid_overlay_material($name,'J',$rank+1)
    );
}
$sets=array($item_name_fragment_list,array());
foreach($item_name_fragment_list as $i=>$bank){
    $sets[1][]=array_slice(array_reverse($bank),0,$name_fragment_available_num[$i]);
}
$checks=array();
foreach($sets as $list){
    $gamevars=array('name_fragment_list'=>$list);
    $comp=array();
    foreach($input['fragments'] as $name){
        $comp[]=array(item_extract_namefrag_check($name),item_add_namefrag_check($name),namefrag_unique($name));
    }
    $checks[]=$comp;
}
$sequences=array_map('song_sis_check_order',$input['sequences']);
// Compare the pre-localization player rules, including their original
// regular expressions. A missing match must be distinguishable from false.
$liftQuests=$liftPools=array();
foreach(elevator_quest_config() as $key=>$spec){
    if(empty($spec['match']))continue;
    $liftQuests[$key]=array();
    foreach($input['samples'] as $name){
        $liftQuests[$key][]=elevator_quest_match(array('itm'=>$name,'itmk'=>'X','itms'=>1),$spec['match']);
    }
}
foreach(range(0,8) as $pool){
    $theme=elevator_loot_config($pool,0)['theme'];
    $liftPools[$pool]=array();
    foreach($input['samples'] as $name)$liftPools[$pool][]=(bool)preg_match('/'.$theme.'/u',$name);
}
echo json_encode(compact('out','checks','sequences','liftQuests','liftPools'),JSON_THROW_ON_ERROR|JSON_UNESCAPED_UNICODE);
