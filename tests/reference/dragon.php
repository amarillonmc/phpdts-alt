<?php
if(PHP_SAPI!=='cli')exit(1);
define('IN_GAME',true);
define('GAME_ROOT',str_replace('\\','/',dirname(__DIR__,2)).'/.work/base/');
require GAME_ROOT.'include/game/race.func.php';
class DragonCursor {
    public $position=0;
    function data_seek($result,$i){$this->position=$i;}
    function fetch_array($result){return $result[$this->position++];}
}
$db=new DragonCursor();
$tests=json_decode(stream_get_contents(STDIN),true,512,JSON_THROW_ON_ERROR);
foreach($tests as $test) {
    list($seed,$items)=$test;
    $db->position=0;
    mt_srand($seed);
    $item=race_dragon_pick_item($items,count($items));
    echo json_encode([$item,$db->position,mt_rand(1,999999)],JSON_THROW_ON_ERROR),"\n";
}
