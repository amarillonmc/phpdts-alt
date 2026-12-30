// BUFFALO · gamedata/templates/1_header.tpl.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  c.emit("<!DOCTYPE HTML PUBLIC \"-//W3C//DTD HTML 4.0 Transitional//EN\">\n<html>\n<head>\n<meta http-equiv=\"Content-Type\" content=\"text/html; charset=");
  c.emit($.charset);
  c.emit("\">\n<meta http-equiv=\"pragma\" content=\"no-cache\">\n<meta http-equiv='expires' content='0'>\n<title> ⟪013164⟫ </title>\n<link rel=\"stylesheet\" href=\"include/fcg/titles.css?v=20261024\">\n");
  if (R.bool(($.extrahead != null))) {
    c.emit($.extrahead);
  }
  c.emit("\n");
  if (R.bool($.allowcsscache)) {
    c.emit("<link rel=\"stylesheet\" type=\"text/css\" id=\"css\" href=\"gamedata/cache/style_20240120.css\">\n");
  } else {
    c.emit("<style type=\"text/css\" id=\"css\">\n");
    c.include(c.f.template("css"), $, false, false);
    c.emit("</style>\n");
  }
  if (R.bool(R.eq(c.constant("CURSCRIPT"), "messages"))) {
    c.emit("<link rel=\"stylesheet\" type=\"text/css\" href=\"gamedata/cache/style_buttons.20180118.css\">\n<link rel=\"stylesheet\" type=\"text/css\" href=\"gamedata/cache/style_messages.20180221.css\">\n");
  }
  c.emit("<link rel=\"stylesheet\" type=\"text/css\" href=\"templates/default/assets/classic.css?v=20261106-2\">\n<script type=\"text/javascript\" src=\"templates/default/assets/classic.js?v=20261106-2\"></script>\n\n<!-- ⟪013165⟫jQuery⟪013166⟫ -->\n\n\n\n<script type=\"text/javascript\" src=\"include/common.js?v=20261205\"></script>\n<script type=\"text/javascript\" src=\"include/game20130526.js?v=20261215-2\"></script>\n");
  if (R.bool((R.bool(R.eq(c.constant("CURSCRIPT"), "game")) || R.bool(R.eq(c.constant("CURSCRIPT"), "user"))))) {
    c.emit("<link rel=\"stylesheet\" href=\"include/paperdoll.css?v=20261106\">\n<script type=\"text/javascript\" src=\"include/paperdoll.js?v=20261106\" defer></script>\n");
  }
  c.emit("<script type=\"text/javascript\" src=\"include/json.js\"></script>\n\n");
  if (R.bool(R.eq(c.constant("CURSCRIPT"), "game"))) {
    c.emit("<script type=\"text/javascript\" src=\"include/dialogue.js?v=20261028\"></script>\n\n");
  }
  c.emit("</head>\n<BODY \n");
  if (R.bool((R.bool(R.eq(c.constant("CURSCRIPT"), "game")) && R.bool($.hotkeyon)))) {
    c.emit("onkeyup=\"hotkey(event);\"\n");
  }
  c.emit(">\n<div class=\"title\" >⟪013164⟫</div>\n<div class=\"headerlink\" >\n<a href=\"index.php\">>>⟪013167⟫</a>\n");
  if (R.bool((R.bool(($.cuser != null)) && R.bool(($.cpass != null))))) {
    c.emit("<a href=\"messages.php\">>>⟪013168⟫\n");
    if (R.bool(!R.bool(!R.bool($.new_messages)))) {
      c.emit("<span class=\"L5 b\">NEW!</span>\n");
    }
    c.emit("</a>\n<a href=\"user_profile.php\">>>⟪013169⟫</a>\n");
  } else {
    c.emit("<a href=\"register.php\">>>⟪013170⟫</a>\n");
  }
  c.emit("<a href=\"game.php\">>>⟪010991⟫</a>\n<a href=\"map.php\">>>⟪013171⟫</a>\n<a href=\"news.php\">>>⟪011873⟫</a>\n<a href=\"alive.php\">>>⟪013172⟫</a>\n<a href=\"winner.php\">>>⟪013173⟫</a>\n<a href=\"rank.php\">>>⟪013174⟫</a>\n<a href=\"help.php\">>>⟪013175⟫</a>\n<a href=\"fireseed_shop.php\">>>⟪012998⟫</a>\n<a href=\"build.php\">>>⟪000312⟫</a>\n<span class=\"drop\"><a>>>⟪004430⟫\n<div class=\"dropdown-menu\">\n  <ul>\n    <li><a href=\"vnworld.php\">>>⟪013176⟫</a></li>\n    <li><a href=\"vn_create.php?kind=npc\">>>⟪003336⟫</a></li>\n    <li><a href=\"vn_create.php?kind=item\">>>⟪013177⟫</a></li>\n  </ul>\n</div>\n</a>\n</span>\n");
  if (R.bool(R.eq(c.constant("CURSCRIPT"), "game"))) {
    c.emit("<a href=\"javascript:void(0)\" onclick=\"stopRecording()\">>>⟪013178⟫</a>\n");
  }
  c.emit("<a href=\"record.php\">>>⟪013179⟫</a>\n<a href=\"admin.php\">>>⟪011475⟫</a>\n<a href=\"https://bbs.brdts.online/\" target=\"_blank\">>>⟪013180⟫</a>\n<a href=\"https://bbs.brdts.online/?thread-2.htm\" target=\"_blank\">>>⟪013181⟫</a>\n<a href=\"?ui_mode=mobile\" onclick=\"return typeof dtsSwitchUiMode === 'function' ? dtsSwitchUiMode('mobile') : true;\" class=\"yellow\">>>⟪013182⟫</a>\n</div>\n<!-- <a href=\"");
  c.emit($.homepage);
  c.emit("\" target=\"_blank\">>>⟪013183⟫</a> -->\n<!--[if lt IE 7]> <div style=' clear: both; height: 59px; padding:0 0 0 15px; position: relative;'> <a href=\"http://windows.microsoft.com/en-US/internet-explorer/products/ie/home?ocid=ie6_countdown_bannercode\"><img src=\"http://storage.ie6countdown.com/assets/100/images/banners/warning_bar_0027_Simplified Chinese.jpg\" border=\"0\" height=\"42\" width=\"820\" alt=\"You are using an outdated browser. For a faster, safer browsing experience, upgrade for free today.\" /></a></div> <![endif]-->\n<div>\n");
  return 1;
}
