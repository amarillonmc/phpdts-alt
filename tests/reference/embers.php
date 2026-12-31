<?php
// Only the four stat-bearing Code Fragment branches. The B and C boxes
// have separate draw tests with the original weighted lists.
if(PHP_SAPI!=='cli')exit(1);
define('IN_GAME',true);
require dirname(__DIR__,2).'/.work/base/include/game/item.other.php';
$nosta='∞';
while(($line=fgets(STDIN))!==false){
    list($slot,$profile)=json_decode($line,true,512,JSON_THROW_ON_ERROR);
    $log='';
    item_fireworks($slot,$profile);
    echo json_encode(array($profile,$log),JSON_THROW_ON_ERROR|JSON_UNESCAPED_UNICODE),"\n";
}
