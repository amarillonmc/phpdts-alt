<?php
// Compare automatic nocking to BUFFALO. The two calls deliberately exercise
// different PHP scopes. Collect counts instead of sending notices to stdout.
if(PHP_SAPI!=='cli')exit(1);
define('IN_GAME',true);
define('GAME_ROOT',str_replace('\\','/',dirname(__DIR__,2)).'/.work/base/');
require_once GAME_ROOT.'include/global.func.php';
foreach(['item2.func','itemmain.func','item.ammo'] as $name){
    require_once GAME_ROOT.'include/game/'.$name.'.php';
}
require_once GAME_ROOT.'gamedata/cache/resources_1.php';
$nosta='∞';
$batch=json_decode(stream_get_contents(STDIN),true,512,JSON_THROW_ON_ERROR);
foreach($batch as $line){
    list($idx,$p)=$line;
    $manual=$p;$mode='command';$log='';
    $notes=[];
    set_error_handler(function($errno,$message)use(&$notes){
        if($errno!==E_NOTICE&&$errno!==E_WARNING)return false;
        if(strpos($message,'skillinfo')!==false)$notes['skillinfo']=true;
        return true;
    });
    item_ammo_arrows($idx,$manual);
    $mode='command';$log='';
    itemuse_ugb($p,$idx);
    restore_error_handler();
    echo json_encode([$p,$manual,isset($notes['skillinfo']),strip_tags($log)],JSON_UNESCAPED_UNICODE|JSON_THROW_ON_ERROR)."\n";
}
