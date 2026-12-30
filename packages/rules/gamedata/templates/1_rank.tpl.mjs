// BUFFALO · gamedata/templates/1_rank.tpl.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  c.include(c.f.template("header"), $, false, false);
  c.emit("<div id=\"notice\"></div>\n<span class=\"subtitle\">⟪016617⟫</span>\n<center>\n<form id='showrank' name=\"showrank\" method=\"post\">\n<input type=\"hidden\" name=\"checkmode\" id=\"checkmode\" value=\"credits\">\n<div>\n<input type=\"button\" id=\"credits\" value=\"⟪016618⟫\" onClick=\"document['showrank']['checkmode'].value='credits';postCmd('showrank','rank.php');return false;\">\n");
  if (R.bool($.gamblingon)) {
    c.emit("<input type=\"button\" id=\"credits2\" value=\"⟪016619⟫\" onClick=\"document['showrank']['checkmode'].value='credits2';postCmd('showrank','rank.php');return false;\">\n");
  }
  c.emit("<input type=\"button\" id=\"winrate\" value=\"⟪016620⟫\" onClick=\"document['showrank']['checkmode'].value='winrate';postCmd('showrank','rank.php');return false;\">\n</div>\n</form>\n<div id=\"rank\">\n");
  c.include(c.f.template("rankinfo"), $, false, false);
  c.emit("</div>\n</center>\n");
  c.include(c.f.template("footer"), $, false, false);
  return 1;
}
