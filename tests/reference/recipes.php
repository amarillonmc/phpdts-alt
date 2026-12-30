<?php
// Reference CLI. These files are a local archive of the supplied BUFFALO
// tree. The test only reads the listed recipe tables and game functions.
if (PHP_SAPI!=='cli') exit(1);
define('IN_GAME',true);
define('GAME_ROOT',str_replace('\\','/',dirname(__DIR__,2)).'/.work/base/');
mb_internal_encoding('UTF-8');
require GAME_ROOT.'include/game/itemmix.func.php';
function get_mixinfo(){global $mixinfo;return $mixinfo;}
function get_syncmixinfo(){global $syn;return $syn;}
function get_overlaymixinfo(){global $overlay;return $overlay;}
function table_rows($file) {
    $rows=file(GAME_ROOT.'gamedata/'.$file);
    return array_map(function($line){return explode(',',str_replace("\r\n","\n",$line));},$rows);
}
$input=json_decode(stream_get_contents(STDIN),true,512,JSON_THROW_ON_ERROR);
$out=array();
foreach($input['normal'] as $id=>$list){
    if (!preg_match('#^(?:BUFFALO|ACBRA_2009|ACDTS_2011|ACDTS_298SP4(?:_AR)?|LAIKAADVENT|RAIDCAGEDBIRD|YELLOWKNIFE)/(?:base/)?mixitem_(?:1|10)$#D',$id)) exit(2);
    $keys=explode('/',$id);
    $set=array_shift($keys);
    $prefix=$set==='BUFFALO'?'':'ruleset/'.$set.'/';
    $prefix.=count($keys)===2?'':'cache/';
    $mixinfo=array();
    include GAME_ROOT.'gamedata/'.$prefix.end($keys).'.php';
    $results=array();
    foreach($list as $ingredients) {
        $items=array_map(function($text){return array('itm'=>$text);},$ingredients);
        $results[]=itemmix_recipe_check($items);
    }
    $out[$id]=array($mixinfo,$results);
}
$cards=array();
$mixinfo=array();
foreach(array('cache/','','ruleset/LAIKAADVENT/cache/','ruleset/RAIDCAGEDBIRD/cache/','ruleset/YELLOWKNIFE/cache/') as $dir){
    $syn=table_rows($dir.'synitem_1.php');
    $overlay=table_rows($dir.'overlay_1.php');
    $results=array();
    foreach($input['cards'] as $bag){
        $pdata=$bag['data'];
        $results[]=itemmix_get_result($bag['slots']);
    }
    $cards[$dir]=$results;
}
echo json_encode(compact('out','cards'),JSON_THROW_ON_ERROR|JSON_UNESCAPED_UNICODE);
