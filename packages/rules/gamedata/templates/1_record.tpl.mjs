// BUFFALO · gamedata/templates/1_record.tpl.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  c.include(c.f.template("header"), $, false, false);
  c.emit("<div class=\"subtitle\">⟪013179⟫</div>\n<div id=\"notice\"></div>\n<center>\n  <button onclick=\"selectRecordedFile()\">⟪016628⟫</button>\n</center>\n\n<div id=\"recordedData\"></div>\n");
  c.include(c.f.template("footer"), $, false, false);
  return 1;
}
