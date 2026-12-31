<?php
// Run the supplied BUFFALO settlement and credit modifiers unmodified.
// Only the database is a fixture. All inputs are synthetic accounts.
if(PHP_SAPI!=='cli')exit(1);
define('IN_GAME',true);
define('GAME_ROOT',str_replace('\\','/',dirname(__DIR__,2)).'/.work/base/');
require GAME_ROOT.'include/global.func.php';
require GAME_ROOT.'include/system.func.php';

class PoolFixture {
  public $bets,$users,$players;
  function query($sql){
    $rows=array();
    if(strpos($sql,'FROM bra_gambling')!==false)$rows=$this->bets;
    elseif(strpos($sql,'FROM bra_users')!==false) {
      foreach($this->users as $u)if(strpos($sql,"'".$u['username']."'")!==false)$rows[]=$u;
    }elseif(preg_match("/FROM bra_players WHERE name=X'([a-f0-9]+)'/",$sql,$m)){
      $key=hex2bin($m[1]);
      if(isset($this->players[$key]))$rows[]=$this->players[$key];
    }else throw new Exception('Unexpected settlement query');
    return (object)array('rows'=>$rows,'next'=>0);
  }
  function array_update($name,$data,$where){
    if($name!=='bra_game'||$data['validnum']!==0||$data['gamestate']!==0)throw new Exception('Unexpected saved game');
  }
  function num_rows($result){return count($result->rows);}
  function fetch_array($result){return $result->rows[$result->next++] ?? false;}
}
$db=new PoolFixture();
$tablepre=$gtablepre='bra_';
$now=5000;
$areaadd=4;
$out=array();
foreach(json_decode(stream_get_contents(STDIN),true,512,JSON_THROW_ON_ERROR) as $s){
  $db->users=$s['users'];
  $db->players=$s['players'];
  $db->bets=$s['bets'];
  $gamevars=array();
  $validnum=count($db->players);
  $areanum=$areaadd*$s['area'];
  if(!empty($s['closed'])){
    $groomid=$gamestate=$areawarn=$weather=$hack=$combonum=0;
    $gamenum=1;$winmode=$s['mode'];$winner=$s['winner'];
    $starttime=$areatime=5600;$arealist=array(0,1,2);
    save_gameinfo();
    if($validnum!==0)throw new Exception('Participant counter was not reset');
  }
  $update=get_gambling_result($db->players,$s['winner'],$s['mode']);
  $notes=array();
  foreach($gamevars['bwlist'] as $value)$notes[]=array($value['uname'],(int)$value['crup'],(int)$value['crrst']);
  $out[]=array($update,$gamevars['gblog'],$notes);
}
echo json_encode($out,JSON_UNESCAPED_UNICODE|JSON_THROW_ON_ERROR);
