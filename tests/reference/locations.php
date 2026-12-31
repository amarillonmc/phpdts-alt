<?php
// The original event file is the system under test. Other services are
// witnesses, including the damage, helmet, death and reputation callbacks.
if(PHP_SAPI!=='cli')exit(1);
define('IN_GAME',true);
define('GAME_ROOT',str_replace('\\','/',$argv[1]).'/');
$folder=$argv[2];
if(!in_array($folder,['BUFFALO','ACBRA_2009','ACDTS_2011','ACDTS_298SP4','ACDTS_298SP4_AR'],true))exit(2);
require ($folder==='BUFFALO'?'':'gamedata/ruleset/'.$folder.'/').'include/game/event.func.php';
function ending_routes_enabled(){global $ending;return $ending;}
function rpup_rev(&$data,$n){global $effects;$effects[]=['rp',$n];$data['rp']+=$n;}
function title_helmet_block(&$data){global $effects;$effects[]=['helmet'];return $data['arhs']>1;}
function death($why){global $effects,$state;$effects[]=['death',$why];$state=13;}
function addnews(...$args){global $effects;$effects[]=['news',$args];}
function save_gameinfo(){global $effects;$effects[]=['save'];}
class Signpost {
    function query($sql){
        global $alive;
        if($sql!=='SELECT pid,hp FROM bra_players WHERE type=4')throw new RuntimeException($sql);
        return $alive===null?[]:[['pid'=>19,'hp'=>$alive]];
    }
    function num_rows($result){return count($result);}
    function fetch_array($result){return $result[0];}
}
$db=new Signpost();
$tablepre='bra_';$infwords=['h'=>'head','b'=>'chest','a'=>'arm','f'=>'foot'];
$now=591010;$arealist=range(0,34);$areanum=7;
$plsinfo=array_map(function($n){return 'P'.$n;},$arealist);
foreach(json_decode(stream_get_contents(STDIN),true,512,JSON_THROW_ON_ERROR) as $case){
    list($seed,$pdata,$gamestate,$alive,$ending,$hack)=$case;
    extract($pdata,EXTR_REFS);
    $mode='command';$log='';$effects=[];$alivenum=8;$deathnum=4;
    mt_srand($seed);
    $outcome=event();
    unset($pdata['art']);
    echo json_encode([$pdata,$outcome,$mode,$alivenum,$deathnum,$effects,mt_rand(0,999999),$log],JSON_THROW_ON_ERROR),"\n";
}
