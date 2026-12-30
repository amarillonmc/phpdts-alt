// BUFFALO · gamedata/templates/1_winner.tpl.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  c.include(c.f.template("header"), $, false, false);
  c.emit("<span class=\"subtitle\">⟪017506⟫</span>\n");
  if (R.bool(R.eq($.command, "info"))) {
    c.include(c.f.template("winnerinfo"), $, false, false);
  } else if (R.bool(R.eq($.command, "news"))) {
    c.emit("<form method=\"post\" name=\"info\" action=\"winner.php\">\n<input type=\"submit\" value=\"⟪017507⟫\">\n<div align=\"left\">\n");
    c.emit($.hnewsinfo);
    c.emit("</div>\n<input type=\"submit\" value=\"⟪017507⟫\">\n</form>\n");
  } else {
    c.include(c.f.template("winnerlist"), $, false, false);
  }
  c.include(c.f.template("footer"), $, false, false);
  return 1;
}
