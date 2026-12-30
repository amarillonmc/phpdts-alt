// BUFFALO · gamedata/templates/1_map.tpl.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  c.include(c.f.template("header"), $, false, false);
  c.emit("<div class=\"subtitle\" >⟪015478⟫</div>\n<div id=\"notice\"></div>\n<center>\n<div>");
  c.emit($.mapcontent);
  c.emit("</div>\n<p><span class=\"red\">⟪015479⟫=⟪013419⟫</span>；<span class=\"yellow\">⟪015480⟫=⟪015481⟫</span>；<span class=\"lime\">⟪015482⟫=⟪015483⟫</span></p>\n</center>\n");
  c.include(c.f.template("footer"), $, false, false);
  return 1;
}
