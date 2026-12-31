<?php
// Development oracle only. Read the pinned copy without loading site config,
// opening a database, accessing Selfy or writing to the original project.
define('IN_GAME',true);
define('GAME_ROOT',dirname(__DIR__,2).'/.work/base/');
$BUILD_TEST_OFFLINE=true;
require GAME_ROOT.'include/build/city_render.php';
require GAME_ROOT.'include/build/selfy.php';
$input=json_decode(stream_get_contents(STDIN),true,512,JSON_THROW_ON_ERROR);
$out=['cities'=>[],'avatars'=>[]];
foreach($input['cities'] as $state){
  $png=build_render_city_png($state,0,false);
  $out['cities'][]=base64_encode($png);
}
foreach($input['avatars'] as $items){
  $code=build_selfy_encode($items);
  $out['avatars'][]=['code'=>$code,'svg'=>build_selfy_fallback_svg($items,$code)];
}
foreach($input['sharing'] as $fixture){
  $rejected=false;
  try { build_selfy_decode($fixture['broken']); }
  catch(InvalidArgumentException $expected) { $rejected=true; }
  $out['sharing'][]=[
    'code'=>build_selfy_encode($fixture['items']),
    'items'=>build_selfy_decode($fixture['code']),
    'rejected'=>$rejected
  ];
}
echo json_encode($out,JSON_THROW_ON_ERROR);
