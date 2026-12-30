// BUFFALO · gamedata/templates/1_vnworld.tpl.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  c.include(c.f.template("header"), $, false, false);
  c.emit("<div id=\"notice\"></div>\n<div class=\"subtitle\">⟪013176⟫</div>\n<center>\n<div class=\"ach_box\" style=\"min-height: min-content; width: max-content; max-width: 560px;\">\n<table>\n<tr>\n<td>\n<IMG width=140px src=\"");
  c.emit($.vnworld_img);
  c.emit("\" valign=\"middle\"/>\n</td>\n<td class=\"ach-cont\">\n<span class=\"evergreen\">");
  c.emit($.vnworld_notice);
  c.emit("</span>\n</td>\n</tr>\n</table>\n</div>\n<div id=\"vnlogs\">\n");
  c.include(c.f.template("vn_records"), $, false, false);
  c.emit("</div>\n</center>\n");
  c.include(c.f.template("footer"), $, false, false);
  return 1;
}
