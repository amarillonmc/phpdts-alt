<?php
// The isolated runner replaces the random_int source with fixture_draw.
// The game scripts and the Mersenne Twister are otherwise unchanged.
if(PHP_SAPI!=='cli')exit(1);
define('IN_GAME',true);
define('GAME_ROOT',str_replace('\\','/',getcwd()).'/');
require_once GAME_ROOT.'include/game/item.dice.php';
require_once GAME_ROOT.'include/game/item2.func.php';
function fixture_draw($lo,$hi){
    global $position,$policy,$bounds;
    $bounds[]=[(int)$lo,(int)$hi];
    $position++;
    if($policy===0)return $lo;
    if($policy===1)return $hi;
    return $lo+(($policy*137+59*$position+173)%($hi-$lo+1));
}
final class Stock {
    public $rows,$claimed=[],$index=0;
    function __construct($rows){$this->rows=$rows;}
    function query($sql){
        if(preg_match('/^SELECT \* FROM test_mapitem( WHERE pls = \'2\')?$/D',$sql,$m))
            return empty($m[1])?$this->rows:array_values(array_filter($this->rows,function($r){return $r['pls']==2;}));
        if(preg_match('/^DELETE FROM test_mapitem WHERE iid=\'(\d+)\'$/D',$sql,$m)){
            $this->claimed[]=(int)$m[1];return true;
        }
        throw new RuntimeException($sql);
    }
    function num_rows($rows){return count($rows);}
    function data_seek($rows,$index){$this->index=$index;}
    function fetch_array($rows){return $rows[$this->index];}
}
function trial($input){
    global $position,$policy,$bounds,$db,$log,$tablepre;
    list($seed,$policy,$idx,$p,$rows)=$input;
    $db=new Stock($rows);$tablepre='test_';$position=0;$bounds=[];$log='';
    foreach(array_keys($p) as $key)$GLOBALS[$key]=&$p[$key];
    mt_srand($seed);
    if($idx===null)divining();
    else item_dice($idx,$p);
    foreach(array_keys($p) as $key)unset($GLOBALS[$key]);
    return [$p,$db->claimed,$bounds,mt_rand(0,999999),strip_tags($log)];
}
$tests=json_decode(stream_get_contents(STDIN),true,512,JSON_THROW_ON_ERROR);
foreach($tests as $input){
    echo json_encode(trial($input),JSON_UNESCAPED_UNICODE|JSON_THROW_ON_ERROR)."\n";
}
