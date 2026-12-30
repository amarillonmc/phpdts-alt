<?php
// Supply identical synthetic rows and title/tooltip seams to the two actual
// BUFFALO news parsers. Keep the fixture independent of any deployed server.
if(PHP_SAPI!=='cli')exit(1);
define('IN_GAME',true);
define('GAME_ROOT',str_replace('\\','/',dirname(__DIR__,2)).'/.work/base/');
date_default_timezone_set('UTC');
class NewsFixture {
  public $row;
  function query($sql){if(strpos($sql,'SELECT * FROM bra_newsinfo ')!==0)throw new RuntimeException($sql);return 1;}
  function fetch_array($r){$v=$this->row;$this->row=false;return $v;}
}
function parse_nameinfo_desc($x){return '<b>'.$x.'</b>';}
function titles_get_desc($x,$mode){return '<i>'.$x.'</i>';}
function ending_routes_enabled(){return $GLOBALS['routes'];}
function ruleset_format_news_hook($key,...$args){return $key==='room_test'?'<li>Room hook<br>':null;}
require GAME_ROOT.'include/news.func.php';
$input=json_decode(stream_get_contents(STDIN),true,512,JSON_THROW_ON_ERROR);
extract($input['globals']);
$db=new NewsFixture();
$report=[];$warnings=[];
set_error_handler(function($no,$message,$file,$line)use(&$warnings){
  $key=basename($file).':'.$line.' '.$message;
  $warnings[$key]=($warnings[$key]??0)+1;
  return true;
});
foreach($input['rows'] as $row){
  $db->row=$row;
  $routes=$row['routes'];
  $report[]=nparse_news();
}
echo json_encode(compact('report','warnings'),JSON_UNESCAPED_UNICODE|JSON_THROW_ON_ERROR);
