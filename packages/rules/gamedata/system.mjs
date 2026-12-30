// BUFFALO · gamedata/system.php · f9b507c
import * as R from "../../engine/values.mjs"

export default function run(c, $) {
  $.checkstr = "<? if(!defined('IN_GAME')) exit('Access Denied'); ?>\n";
  $.isLogin = 1;
  $.allowcsscache = 1;
  $.gameversion = "GE942 ～TORONTO";
  $.startmode = 3;
  $.starthour = 3;
  $.startmin = 1;
  $.gamecfg = 1;
  $.iplimit = 0;
  $.iconlimit = 20;
  $.newslimit = 50;
  $.alivelimit = 30;
  $.ranklimit = 20;
  $.winlimit = 50;
  $.noiselimit = 300;
  $.chatlimit = 50;
  $.chatrefresh = 15000;
  $.chatinnews = 50;
  c.f.define("STYLEID", "1");
  c.f.define("TEMPLATEID", 1);
  c.f.define("TPLDIR", "./templates/default");
  return 1;
}
