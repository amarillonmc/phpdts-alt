<?php
if (PHP_SAPI !== 'cli') exit(1);
define('IN_GAME',true);
define('GAME_ROOT',getcwd().DIRECTORY_SEPARATOR);
require GAME_ROOT.'gamedata/ruleset/LAIKAADVENT/include/ruleset.func.php';
$nosta='∞';
$now=1770000019;
$plsinfo=[2=>'Campus'];
$hplsinfo=[1=>[2=>'Roof']];
function addnews(...$args){
    $GLOBALS['broadcasts'][]=$args;
}
while (($line=fgets(STDIN))!==false) {
    list($mode,$command,$data,$delta)=json_decode($line,true);
    $log='';
    $broadcasts=[];
    $pre=laika_capture_pre_action_snapshot($data,$command);
    $data=array_replace($data,$delta);
    laika_apply_post_action_blessing_effects($data,$pre);
    echo json_encode([$pre,$data,$broadcasts,$log],JSON_UNESCAPED_UNICODE),"\n";
}
