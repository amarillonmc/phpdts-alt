import {locationStill} from "../../../engine/scenes.mjs"
// BUFFALO · gamedata/templates/1_game.tpl.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  c.include(c.f.template("header"), $, false, false);
  c.include(c.f.template("elevator"), $, false, false);
  c.include(c.f.template("flash_companion"), $, false, false);
  c.emit("<div id=\"dialogue-container\">\n");
  if (R.bool(($.dialogue_id != null))) {
    c.include(c.f.template("dialogue"), $, false, false);
  }
  c.emit("</div>\n<div id=\"notice\"></div>\n<div id=\"ingamebgm\" style=\"display:none\">\n");
  $.bgm = R.copy(c.f.init_bgm(1));
  c.emit($.bgm);
  c.emit("</div>\n<script type=\"text/javascript\">\nvar CURSCRIPT = 'game';\n</script>\n");
  $.location_scene = R.copy(c.f.location_scene($.pdata));
  $.location_image = locationStill($.pls, $.location_scene);
  c.emit("<style>\nbody {background-image: url(\"img/location/");
  c.emit($.location_image);
  c.emit(".jpg\");background-position: center;\n");
  if (R.bool((R.bool($.location_scene) || R.bool(R.eq($.pls, 134))))) {
    c.emit("background-size: cover;\n");
  }
  c.emit("}\n#location-video {position:fixed; top:0; left:0; width:100%; height:100%; object-fit:cover; pointer-events:none; z-index:-1;}\n</style>\n<video id=\"location-video\" muted loop playsinline hidden aria-hidden=\"true\"></video>\n");
  c.include(c.f.template("weather_effects"), $, false, false);
  c.emit("<script type=\"text/javascript\">\nupdateBackgroundImage(\n");
  c.emit(R.int($.pls));
  c.emit(", '");
  c.emit($.location_scene);
  c.emit("');\n</script>\n");
  if (R.bool($.horizon)) {
    c.emit("<style>\n/* ⟪013154⟫ body ⟪013155⟫ */\nhtml {filter: hue-rotate(5deg);}\n.b1 {background-color:rgba(82, 64, 139, 0.6); *BACKGROUND: rgb(98,135,163); *filter:alpha(opacity=60); BORDER: #000 0px none; TEXT-ALIGN: center; COLOR: #fff; border-right: #111 1px solid; border-bottom: #111 1px solid;font:bold 10pt \"⟪012368⟫\" serif;}\n.b2 {background-color:rgba(82, 64, 139, 0.6); *BACKGROUND: rgb(98,135,163); *filter:alpha(opacity=80); BORDER: #000 0px none; TEXT-ALIGN: center; COLOR: #fff; border-right: #111 1px solid;font:10pt \"⟪012368⟫\" serif;}\n.b3 {background-color:rgba(17,17,17,0.5); *BACKGROUND:rgb(17,17,17); *filter:alpha(opacity=50); BORDER: #000 0px none; color: #fff; text-align: center; border-right: #111 1px solid;font:10pt \"⟪012368⟫\" serif;}\n</style>\n");
  }
  c.emit("<table border=\"0\" cellspacing=\"10\" cellpadding=\"0\" align=\"center\">\n<tr valign=top>\n<td>\n<div id=\"main\">\n");
  if (R.bool(R.eq($.main, "battle"))) {
    c.include(c.f.template("battle"), $, false, false);
  } else if (R.bool(R.eq($.main, "battle_rev"))) {
    c.include(c.f.template("battle_rev"), $, false, false);
  } else if (R.bool(R.eq($.main, "itemmix_tips"))) {
    c.include(c.f.template("itemmix_tips"), $, false, false);
  } else {
    c.include(c.f.template("profile"), $, false, false);
  }
  c.emit("</div>\n<div id=\"hidden-model\">\n");
  if (R.bool((R.bool(!R.bool(!R.bool(R.lookup($.clbpara, "noskip_dialogue")))) && R.bool(R.eq(R.at($.clbpara, "noskip_dialogue"), "opening"))))) {
    c.include(c.f.template("opening"), $, false, false);
  }
  c.emit("</div>\n</td>\n<td valign=\"top\" rowspan=\"2\">\n<table border=\"0\" width=\"300\" height=\"560\" cellspacing=\"0\" cellpadding=\"0\" >\n<tr>\n<td height=\"20\" class=\"b1\">\n<div>\n");
  if (R.bool((R.bool(!R.bool((R.lookup($.plsinfo, $.pls) != null))) && R.bool((R.lookup($.hplsinfo, $.pgroup) != null))))) {
    c.emit("<span class=\"yellow\" id=\"pls\">");
    c.emit(R.at(R.at($.hplsinfo, $.pgroup), $.pls));
    c.emit("</span>\n");
  } else {
    c.emit("<span class=\"yellow\" id=\"pls\">");
    c.emit(R.at($.plsinfo, $.pls));
    c.emit("</span>\n");
  }
  c.emit("【<span class=\"red\">⟪013156⟫<span id=\"anum\">");
  c.emit($.alivenum);
  c.emit("</span>⟪008716⟫</span>】\n</div>\n</td>\n</tr>\n<tr>\n<td valign=\"top\" class=\"b3\" height=\"540\" style=\"text-align: left;overflow:visible;overflow-x:visible;\">\n<div id=\"log\">");
  c.emit($.log);
  c.emit("</div>\n<div>\n<form method=\"post\" id=\"gamecmd\" name=\"gamecmd\" style=\"margin: 0px\" >\n<div id=\"cmd\">\n");
  c.emit($.wheelchair_panel);
  if (R.bool((R.cmp($.hp, 0) <= 0))) {
    c.include(c.f.template("death"), $, false, false);
  } else if (R.bool(!R.bool(!R.bool(R.lookup($.clbpara, "flash"))))) {
    c.emit($.cmd);
  } else if (R.bool((R.bool((R.cmp($.state, 1) >= 0)) && R.bool((R.cmp($.state, 3) <= 0))))) {
    c.include(c.f.template("rest"), $, false, false);
  } else if (R.bool($.itms0)) {
    c.include(c.f.template("itemfind"), $, false, false);
  } else if (R.bool($.cmd)) {
    c.emit($.cmd);
  } else {
    c.include(c.f.template("command"), $, false, false);
  }
  c.emit("</div>\n</form>\n</div>\n</td>\n</tr>\n</table>\n</td>\n</tr>\n<tr>\n<td>\n");
  c.include(c.f.template("chat"), $, false, false);
  c.emit("</td>\n</tr>\n</table>\n");
  c.include(c.f.template("slidingpanel"), $, false, false);
  c.include(c.f.template("footer"), $, false, false);
  return 1;
}
