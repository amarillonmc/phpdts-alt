// BUFFALO · gamedata/templates/1_register.tpl.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  c.include(c.f.template("header"), $, false, false);
  c.emit("<div class=\"subtitle\" align=\"center\">⟪013170⟫</div>\n\n<p align=\"center\">\n<span id=\"notice\"></span>\n<span id=\"info\" class=\"yellow\"></span>\n</p>\n<center>\n<form method=\"post\" id=\"reg\" name=\"reg\">\n<input type=\"hidden\" name=\"cmd\" value=\"post_register\">\n<span class =\"yellow\">⟪016629⟫</span>\n");
  c.include(c.f.template("userbasicdata"), $, false, false);
  c.emit("<br />\n<span class =\"yellow\">⟪016630⟫</span>\n");
  c.include(c.f.template("usergdicon"), $, false, false);
  c.emit("<br />\n");
  c.include(c.f.template("userwords"), $, false, false);
  c.emit("<br />\n<div id=\"postreg\">\n<input type=\"submit\" id=\"post\" onClick=\"postCmd('reg','register.php');return false;\" value=\"⟪011508⟫\">\n<input type=\"reset\" id=\"reset\" name=\"reset\" value=\"⟪016631⟫\">\n</div>\n</form>\n</center>\n<br />\n");
  c.include(c.f.template("footer"), $, false, false);
  return 1;
}
