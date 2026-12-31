<?php
// The waiting passenger calls again at every second around the instant
// the previous passenger's door closes. Use the actual BUFFALO clock.
if (PHP_SAPI!=='cli') exit(1);
define('IN_GAME',true);
define('GAME_ROOT',getcwd().DIRECTORY_SEPARATOR);
require GAME_ROOT.'include/game/elevator.func.php';
require GAME_ROOT.'gamedata/ruleset/ELEVATOR/include/elevator.actions.php';
foreach(json_decode(stream_get_contents(STDIN),true) as list($floor,$busy,$offset)){
    $e=elevator_room(1000);
    $e['floor']=$floor;
    $players=array();
    foreach(array(1,2) as $pid)$players[$pid]=array('pid'=>$pid,'pls'=>elevator_pls($floor),'type'=>0,
        'clbpara'=>array('elevator'=>elevator_player_state($floor,1000)));
    elevator_action($e,$players[1],'elevator_call',array(),1000);
    elevator_tick($e,$players,1000);
    if($busy)elevator_request($e,$floor>0?$floor-2:$floor+2,'cabin',1,1000);
    elevator_tick($e,$players,1000+$offset);
    elevator_action($e,$players[2],'elevator_call',array(),1000+$offset);
    elevator_tick($e,$players,1000+$offset);
    $checks=array();
    foreach(array(1000+$offset,1029,1060) as $at){
        elevator_tick($e,$players,$at);
        $s=$players[2]['clbpara']['elevator'];
        $checks[]=array($e['state'],$e['floor'],count($e['route']),count($e['reqs']),
            $s['in'],!!$s['board_req'],$s['rides'],$s['protected'],$s['budget']);
    }
    echo json_encode($checks),"\n";
}
