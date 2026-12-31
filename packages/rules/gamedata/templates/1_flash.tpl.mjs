// BUFFALO · gamedata/templates/1_flash.tpl.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  c.include(c.f.template("header"), $, false, false);
  c.emit("<table align=\"center\" class=\"flash-sheet\" cellspacing=\"0\" cellpadding=\"12\">\n<tr><td class=\"b1\">⟪013093⟫</td></tr>\n<tr><td class=\"b3\">");
  c.emit($.flash_body);
  c.emit("</td></tr>\n</table>\n");
  c.include(c.f.template("footer"), $, false, false);
  return 1;
}
