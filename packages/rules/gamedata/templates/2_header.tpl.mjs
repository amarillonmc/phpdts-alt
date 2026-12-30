// BUFFALO · gamedata/templates/2_header.tpl.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  c.emit("<!DOCTYPE HTML PUBLIC \"-//W3C//DTD HTML 4.0 Transitional//EN\">\n<html>\n<head>\n<meta http-equiv=\"Content-Type\" content=\"text/html; charset=");
  c.emit($.charset);
  c.emit("\">\n<meta http-equiv=\"pragma\" content=\"no-cache\">\n<meta http-equiv=\"expires\" content=\"0\">\n<meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">\n<title>ACFUN ⟪016168⟫ ⟪016169⟫ ⟪016170⟫ :: Nouveau</title>\n<link rel=\"stylesheet\" href=\"include/fcg/titles.css?v=20261024\">\n");
  if (R.bool(($.extrahead != null))) {
    c.emit($.extrahead);
  }
  c.emit("<style type=\"text/css\" id=\"css\">\n");
  c.include(c.f.template("css"), $, false, false);
  c.emit("</style>\n<link rel=\"stylesheet\" type=\"text/css\" href=\"templates/nouveau/assets/css/nouveau.css?v=20261214\">\n<link rel=\"stylesheet\" type=\"text/css\" href=\"templates/nouveau/assets/css/windows.css?v=20261106\">\n<link rel=\"stylesheet\" type=\"text/css\" href=\"templates/nouveau/assets/css/game-panels.css?v=20261215-3\">\n<link rel=\"stylesheet\" type=\"text/css\" href=\"templates/nouveau/assets/css/responsive.css?v=20261215-3\">\n");
  if (R.bool(R.eq(c.constant("CURSCRIPT"), "messages"))) {
    c.emit("<link rel=\"stylesheet\" type=\"text/css\" href=\"gamedata/cache/style_buttons.20180118.css\">\n<link rel=\"stylesheet\" type=\"text/css\" href=\"gamedata/cache/style_messages.20180221.css\">\n");
  }
  c.emit("\n\n<script type=\"text/javascript\" src=\"include/common.js?v=20261205\"></script>\n<script type=\"text/javascript\" src=\"include/game20130526.js?v=20261215-2\"></script>\n");
  if (R.bool((R.bool(R.eq(c.constant("CURSCRIPT"), "game")) || R.bool(R.eq(c.constant("CURSCRIPT"), "user"))))) {
    c.emit("<link rel=\"stylesheet\" href=\"include/paperdoll.css?v=20261106\">\n<script type=\"text/javascript\" src=\"include/paperdoll.js?v=20261106\" defer></script>\n");
  }
  c.emit("<script type=\"text/javascript\" src=\"include/json.js\"></script>\n\n");
  if (R.bool(R.eq(c.constant("CURSCRIPT"), "game"))) {
    c.emit("<script type=\"text/javascript\" src=\"include/dialogue.js?v=20261028\"></script>\n\n");
  }
  c.emit("<script type=\"text/javascript\" src=\"templates/nouveau/assets/js/window-manager.js?v=20261106\" defer></script>\n<script type=\"text/javascript\" src=\"templates/nouveau/assets/js/image-fallback.js?v=20261106\" defer></script>\n<script type=\"text/javascript\" src=\"templates/nouveau/assets/js/panel-bindings.js?v=20261215-2\" defer></script>\n<script type=\"text/javascript\" src=\"templates/nouveau/assets/js/keyboard-shortcuts.js?v=20261106\" defer></script>\n<script type=\"text/javascript\" src=\"templates/nouveau/assets/js/nouveau.js?v=20261106\" defer></script>\n</head>\n<body class=\"nouveau-ui nv-page-");
  c.emit(c.constant("CURSCRIPT"));
  c.emit("\" data-nv-script=\"");
  c.emit(c.constant("CURSCRIPT"));
  c.emit("\" \n");
  if (R.bool((R.bool(R.eq(c.constant("CURSCRIPT"), "game")) && R.bool($.hotkeyon)))) {
    c.emit("onkeyup=\"hotkey(event);\"\n");
  }
  c.emit(">\n<div class=\"nouveau-desktop-bg\" aria-hidden=\"true\"></div>\n<header class=\"nv-topbar\">\n    <div class=\"title nv-header-title\"><a href=\"index.php\">⟪013164⟫</a></div>\n    <nav class=\"nv-topbar__links\" aria-label=\"⟪017564⟫\">\n        <a href=\"index.php\">⟪013167⟫</a>\n        \n");
  if (R.bool((R.bool(($.cuser != null)) && R.bool(($.cpass != null))))) {
    c.emit("        <a href=\"messages.php\">⟪013168⟫\n");
    if (R.bool(!R.bool(!R.bool($.new_messages)))) {
      c.emit("<span class=\"L5\">NEW!</span>\n");
    }
    c.emit("</a>\n        <a href=\"user_profile.php\">⟪013169⟫</a>\n        \n");
  } else {
    c.emit("        <a href=\"register.php\">⟪013170⟫</a>\n        \n");
  }
  c.emit("        <a href=\"game.php\">⟪010991⟫</a>\n        <a href=\"map.php\">⟪013171⟫</a>\n        <a href=\"news.php\">⟪011873⟫</a>\n        <a href=\"alive.php\">⟪013172⟫</a>\n        <a href=\"winner.php\">⟪013173⟫</a>\n        <a href=\"rank.php\">⟪013174⟫</a>\n        <a href=\"help.php\">⟪013175⟫</a>\n        <a href=\"fireseed_shop.php\">⟪012998⟫</a>\n        <a href=\"build.php\">⟪000312⟫</a>\n        <details class=\"nv-vnworld-menu\"><summary>⟪004430⟫</summary><div class=\"nv-vnworld-dropdown\">\n            <a href=\"vnworld.php\">⟪013176⟫</a>\n            <a href=\"vn_create.php?kind=npc\">⟪003336⟫</a>\n            <a href=\"vn_create.php?kind=item\">⟪013177⟫</a>\n        </div></details>\n        <a href=\"admin.php\">⟪011475⟫</a>\n        <a href=\"http://bbs.dts.gay\" target=\"_blank\">⟪013180⟫</a>\n        <a href=\"https://bbs.dts.gay/?thread-2.htm\" target=\"_blank\">⟪013181⟫</a>\n        <a href=\"record.php\">⟪013179⟫</a>\n        \n");
  if (R.bool(R.eq(c.constant("CURSCRIPT"), "game"))) {
    c.emit("        <a href=\"javascript:void(0)\" onclick=\"stopRecording()\">⟪013178⟫</a>\n        <a href=\"javascript:void(0)\" class=\"nv-topbar__tool\" onclick=\"if(window.NouveauWindows)window.NouveauWindows.resetAll();\">⟪017565⟫</a>\n        \n");
  }
  c.emit("        <a href=\"javascript:void(0)\" class=\"nv-topbar__tool\" id=\"nv-theme-top-btn\" onclick=\"if(window.NouveauTheme)window.NouveauTheme.togglePanel();\">\n");
  if (R.bool(R.eq(c.constant("CURSCRIPT"), "game"))) {
    c.emit("⟪017534⟫\n");
  } else {
    c.emit("⟪017566⟫\n");
  }
  c.emit("</a>\n        <a href=\"?ui_mode=mobile\" class=\"nv-topbar__tool\" onclick=\"return typeof dtsSwitchUiMode === 'function' ? dtsSwitchUiMode('mobile') : true;\">⟪013182⟫</a>\n    </nav>\n</header>\n<main class=\"nouveau-desktop\" id=\"nouveau-desktop\">\n");
  return 1;
}
