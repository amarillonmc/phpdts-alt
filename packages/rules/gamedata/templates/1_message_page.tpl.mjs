// BUFFALO · gamedata/templates/1_message_page.tpl.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  c.include(c.f.template("header"), $, false, false);
  c.emit("<div class=\"subtitle\" align=\"center\">⟪013168⟫</div>\n<center>\n<div class=\"yellow b\" id=\"info\" role=\"status\"></div>\n<div>\n<form method=\"post\" name=\"message_cmd\" onsubmit=\"return false\">\n<input type=\"hidden\" id=\"mode\" name=\"mode\" value=\"show\">\n<input type=\"hidden\" id=\"extracmd\" name=\"extracmd\" value=\"\">\n<input type=\"hidden\" name=\"reward_csrf\" value=\"");
  c.emit($.message_csrf);
  c.emit("\">\n<div id=\"messages\">\n");
  c.include(c.f.template("messages"), $, false, false);
  c.emit("</div> \n</form>\n</div>\n</center>\n");
  c.include(c.f.template("footer"), $, false, false);
  return 1;
}
