// BUFFALO · gamedata/templates/1_error.tpl.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  c.include(c.f.template("header"), $, false, false);
  c.emit("<div class=\"subtitle\" >");
  c.emit($.message);
  c.emit("</div>\n");
  if (R.bool($.errorinfo)) {
    c.emit("file=");
    c.emit($.file);
    c.emit("<br \\>line=");
    c.emit($.line);
  }
  c.emit("<br>\n<form method=\"post\" name=\"backindex\" action=\"index.php\">\n<input type=\"submit\" name=\"enter\" value=\"⟪008695⟫\">\n</form>\n");
  c.include(c.f.template("footer"), $, false, false);
  return 1;
}
