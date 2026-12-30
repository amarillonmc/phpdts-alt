// BUFFALO · gamedata/templates/1_fcg.tpl.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  c.include(c.f.template("header"), $, false, false);
  c.emit("<link rel=\"stylesheet\" href=\"include/fcg/fcg.css?v=20261103chat\">\n<div id=\"fcg-app\" class=\"fcg-app\">\n<audio id=\"fcg-bgm\" preload=\"none\" hidden></audio>\n<header class=\"fcg-masthead\">\n<div><div class=\"fcg-eyebrow\">FIRESEED COLLECTION GAME</div><h1>\n");
  if (R.bool($.fcg_shop_view)) {
    c.emit("⟪012998⟫\n");
  } else {
    c.emit("⟪012999⟫\n");
  }
  c.emit("</h1><p>⟪013000⟫</p></div>\n<div class=\"fcg-wallet\"><small>⟪013001⟫</small><strong id=\"fcg-balance\">—</strong><span id=\"fcg-collection-count\"></span></div>\n</header>\n<nav class=\"fcg-nav\" aria-label=\"⟪013008⟫\">\n<button type=\"button\" data-tab=\"lobby\">⟪013002⟫</button><button type=\"button\" data-tab=\"battle\">⟪013003⟫</button>\n<button type=\"button\" data-tab=\"draft\">⟪013004⟫</button>\n<button type=\"button\" data-tab=\"deck\">⟪013005⟫</button><button type=\"button\" data-tab=\"shop\">⟪012998⟫</button>\n<button type=\"button\" data-action=\"tutorial\">⟪008862⟫</button><button type=\"button\" data-action=\"settings\" aria-haspopup=\"dialog\" aria-controls=\"fcg-settings\" aria-expanded=\"false\">⟪013006⟫</button><a href=\"index.php\">⟪010105⟫</a>\n</nav>\n<div id=\"fcg-bookmark\" class=\"fcg-bookmark\" hidden><button type=\"button\" data-action=\"bookmark\" aria-expanded=\"false\" aria-label=\"⟪013009⟫\">⟪013007⟫</button><button type=\"button\" data-action=\"settings\" aria-haspopup=\"dialog\" aria-controls=\"fcg-settings\" aria-expanded=\"false\" class=\"fcg-bookmark-gear\" aria-label=\"⟪013010⟫\">⟪013006⟫</button></div>\n<div id=\"fcg-notice\" role=\"status\" aria-live=\"polite\"></div>\n<section id=\"fcg-content\" aria-live=\"off\"></section>\n<dialog id=\"fcg-dialog\"><button type=\"button\" class=\"fcg-dialog-close\" aria-label=\"⟪011868⟫\">×</button><div id=\"fcg-dialog-content\"></div></dialog>\n</div>\n<script id=\"fcg-bootstrap\" type=\"application/json\">");
  c.emit($.fcg_boot);
  c.emit("</script>\n<script src=\"include/fcg/fcg.js?v=20261103chat\" defer></script>\n");
  c.include(c.f.template("footer"), $, false, false);
  return 1;
}
