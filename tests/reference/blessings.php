<?php
if (PHP_SAPI!=='cli') exit(1);
define('IN_GAME',true);
define('GAME_ROOT',getcwd().DIRECTORY_SEPARATOR);
require GAME_ROOT.'gamedata/ruleset/LAIKAADVENT/include/ruleset.func.php';
$nosta='∞';
function effect_view($p){
    $keys=['hp','sp','money','wepe','arbe','weps','rp','wp','wk','wg','wc','wd','wf'];
    $out=[];
    foreach($keys as $k)$out[]=$p[$k];
    $out[]=$p['clbpara']['laika']['_break_peace_pact']??null;
    return $out;
}
while (($line=fgets(STDIN))!==false) {
    list($seed,$a,$b,$damage,$attr,$act,$ok)=json_decode($line,true);
    mt_srand($seed);
    $log='';
    $attrs=[];
    foreach([$a,$b] as $side){
        foreach(['att','def','hit','other'] as $name)$attrs[]=ruleset_attribute_value_hook($side,$name,$attr);
    }
    $first=ruleset_force_player_initiative_hook($b,$a);
    $hit=ruleset_attack_damage_hook($a,$b,true,$damage);
    $reply=ruleset_attack_damage_hook($b,$a,false,$damage+3);
    $immune=ruleset_damage_immunity_hook($a,'trap',$damage);
    $other=ruleset_damage_immunity_hook($b,'event',$damage);
    ruleset_battle_finish_hook($a,$b);
    ruleset_move_search_success_hook($a,$act,$ok);
    ruleset_move_search_success_hook($b,$act,$ok);
    echo json_encode([$attrs,$first,$hit,$reply,$immune,$other,effect_view($a),effect_view($b),mt_rand(0,999999),$log],JSON_UNESCAPED_UNICODE),"\n";
}
