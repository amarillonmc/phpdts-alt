// BUFFALO · gamedata/templates/3_header.tpl.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  c.emit("<!DOCTYPE html>\n<html lang=\"zh-CN\">\n<head>\n<meta http-equiv=\"Content-Type\" content=\"text/html; charset=");
  c.emit($.charset);
  c.emit("\">\n<meta http-equiv=\"pragma\" content=\"no-cache\">\n<meta http-equiv=\"expires\" content=\"0\">\n<meta name=\"viewport\" content=\"width=device-width, initial-scale=1, viewport-fit=cover\">\n<title>ACFUN ⟪016168⟫ ⟪016169⟫ ⟪016170⟫ :: Mobile</title>\n<link rel=\"stylesheet\" href=\"include/fcg/titles.css?v=20261024\">\n");
  if (R.bool(($.extrahead != null))) {
    c.emit($.extrahead);
  }
  c.emit("<style type=\"text/css\" id=\"css\">\n");
  c.include(c.f.template("css"), $, false, false);
  c.emit("</style>\n<link rel=\"stylesheet\" type=\"text/css\" href=\"templates/mobile/assets/css/mobile.css?v=20261119\">\n<link rel=\"stylesheet\" type=\"text/css\" href=\"templates/mobile/assets/css/game-mobile.css?v=20261119\">\n");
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
  c.emit("<script type=\"text/javascript\" src=\"templates/mobile/assets/js/image-fallback.js?v=20261119\" defer></script>\n<script type=\"text/javascript\" src=\"templates/mobile/assets/js/mobile.js?v=20261214\" defer></script>\n</head>\n<body class=\"mobile-ui mb-page-");
  c.emit(c.constant("CURSCRIPT"));
  c.emit("\" data-mb-script=\"");
  c.emit(c.constant("CURSCRIPT"));
  c.emit("\" \n");
  if (R.bool((R.bool(R.eq(c.constant("CURSCRIPT"), "game")) && R.bool($.hotkeyon)))) {
    c.emit("onkeyup=\"hotkey(event);\"\n");
  }
  c.emit(">\n<div class=\"mb-aero-bg\" aria-hidden=\"true\"></div>\n\n<header class=\"mb-topbar\">\n    <div class=\"mb-topbar__left\">\n        <button type=\"button\" class=\"mb-topbar__btn\" id=\"mb-nav-toggle\" aria-expanded=\"false\" aria-controls=\"mb-nav-drawer\" onclick=\"if(window.MobileUI)window.MobileUI.toggleNav();\">\n            <span aria-hidden=\"true\">☰</span>\n            <span>⟪006497⟫</span>\n            \n");
  if (R.bool(!R.bool(!R.bool($.new_messages)))) {
    c.emit("<span class=\"mb-dot-badge\" title=\"⟪017648⟫\"></span>\n");
  }
  c.emit("        </button>\n    </div>\n    <div class=\"mb-topbar__brand\">\n        <a href=\"index.php\">⟪013164⟫</a>\n    </div>\n    <div class=\"mb-topbar__right\">\n        \n");
  if (R.bool(!R.eq(c.constant("CURSCRIPT"), "game"))) {
    c.emit("        <a href=\"game.php\" class=\"mb-topbar__btn mb-topbar__btn--accent\">⟪010991⟫</a>\n        \n");
  } else {
    c.emit("        <button type=\"button\" class=\"mb-topbar__btn\" onclick=\"if(window.MobileUI)window.MobileUI.toggleThemePanel();\" title=\"⟪017566⟫\">⟪013107⟫</button>\n        \n");
  }
  c.emit("        <a href=\"?ui_mode=desktop\" class=\"mb-topbar__btn mb-topbar__btn--switch\" onclick=\"return typeof dtsSwitchUiMode === 'function' ? dtsSwitchUiMode('desktop') : true;\" title=\"⟪017652⟫\">⟪017649⟫</a>\n    </div>\n</header>\n\n<div class=\"mb-drawer-backdrop\" id=\"mb-nav-backdrop\" hidden onclick=\"if(window.MobileUI)window.MobileUI.toggleNav(false);\"></div>\n<nav class=\"mb-nav-drawer\" id=\"mb-nav-drawer\" hidden aria-label=\"⟪017653⟫\">\n    <div class=\"mb-nav-drawer__head\">\n        <span class=\"mb-nav-drawer__title\">⟪017650⟫</span>\n        <button type=\"button\" class=\"mb-icon-close\" onclick=\"if(window.MobileUI)window.MobileUI.toggleNav(false);\" aria-label=\"⟪017654⟫\">×</button>\n    </div>\n    <div class=\"mb-nav-drawer__body\">\n        <div class=\"mb-nav-group\">\n            <div class=\"mb-nav-group__label\">⟪017651⟫</div>\n            <div class=\"mb-nav-grid\">\n                <a href=\"index.php\" class=\"mb-nav-link\">⟪013167⟫</a>\n                <a href=\"game.php\" class=\"mb-nav-link mb-nav-link--primary\">⟪010991⟫</a>\n                \n");
  if (R.bool((R.bool(($.cuser != null)) && R.bool(($.cpass != null))))) {
    c.emit("                <a href=\"messages.php\" class=\"mb-nav-link\">⟪013168⟫\n");
    if (R.bool(!R.bool(!R.bool($.new_messages)))) {
      c.emit(" <span class=\"L5\">NEW!</span>\n");
    }
    c.emit("</a>\n                <a href=\"user_profile.php\" class=\"mb-nav-link\">⟪013169⟫</a>\n                <a href=\"user.php\" class=\"mb-nav-link\">⟪017655⟫</a>\n                \n");
  } else {
    c.emit("                <a href=\"register.php\" class=\"mb-nav-link\">⟪013170⟫</a>\n                \n");
  }
  c.emit("                <a href=\"help.php\" class=\"mb-nav-link\">⟪013175⟫</a>\n            </div>\n        </div>\n\n        <div class=\"mb-nav-group\">\n            <div class=\"mb-nav-group__label\">⟪017656⟫</div>\n            <div class=\"mb-nav-grid\">\n                <a href=\"map.php\" class=\"mb-nav-link\">⟪013171⟫</a>\n                <a href=\"news.php\" class=\"mb-nav-link\">⟪011873⟫</a>\n                <a href=\"alive.php\" class=\"mb-nav-link\">⟪013172⟫</a>\n                <a href=\"winner.php\" class=\"mb-nav-link\">⟪013173⟫</a>\n                <a href=\"rank.php\" class=\"mb-nav-link\">⟪013174⟫</a>\n                <a href=\"record.php\" class=\"mb-nav-link\">⟪013179⟫</a>\n                \n");
  if (R.bool(R.eq(c.constant("CURSCRIPT"), "game"))) {
    c.emit("                <a href=\"javascript:void(0)\" class=\"mb-nav-link\" onclick=\"if(window.MobileUI)window.MobileUI.toggleNav(false);stopRecording();\">⟪013178⟫</a>\n                \n");
  }
  c.emit("            </div>\n        </div>\n\n        <div class=\"mb-nav-group\">\n            <div class=\"mb-nav-group__label\">⟪017657⟫</div>\n            <div class=\"mb-nav-grid\">\n                <a href=\"fireseed_shop.php\" class=\"mb-nav-link\">⟪012998⟫</a>\n                <a href=\"build.php\" class=\"mb-nav-link\">⟪000312⟫</a>\n                <a href=\"vnworld.php\" class=\"mb-nav-link\">⟪013176⟫</a>\n                <a href=\"vn_create.php?kind=npc\" class=\"mb-nav-link\">⟪003336⟫</a>\n                <a href=\"vn_create.php?kind=item\" class=\"mb-nav-link\">⟪013177⟫</a>\n            </div>\n        </div>\n\n        <div class=\"mb-nav-group\">\n            <div class=\"mb-nav-group__label\">⟪017658⟫</div>\n            <div class=\"mb-nav-grid\">\n                <a href=\"admin.php\" class=\"mb-nav-link\">⟪011475⟫</a>\n                <a href=\"https://bbs.brdts.online/\" target=\"_blank\" class=\"mb-nav-link\">⟪013180⟫</a>\n                <a href=\"https://bbs.brdts.online/?thread-2.htm\" target=\"_blank\" class=\"mb-nav-link\">⟪013181⟫</a>\n                <button type=\"button\" class=\"mb-nav-link\" onclick=\"if(window.MobileUI){window.MobileUI.toggleNav(false);window.MobileUI.toggleThemePanel(true);}\">⟪017566⟫</button>\n                <a href=\"?ui_mode=desktop\" class=\"mb-nav-link mb-nav-link--switch\" onclick=\"return typeof dtsSwitchUiMode === 'function' ? dtsSwitchUiMode('desktop') : true;\">⟪017627⟫</a>\n            </div>\n        </div>\n    </div>\n</nav>\n\n<main class=\"mb-stage\" id=\"mb-stage\">\n");
  return 1;
}
