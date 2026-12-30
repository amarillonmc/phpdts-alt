// BUFFALO · gamedata/templates/1_useradvdata.tpl.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  c.emit("<table>\n<tr>\n<td align=\"center\">\n<table>\n<tr><td>\n");
  c.include(c.f.template("usergdicon"), $, false, false);
  c.emit("<br /></td><td>&nbsp;&nbsp;&nbsp;&nbsp;</td>\n<td>\n");
  c.include(c.f.template("userwords"), $, false, false);
  c.emit("<br /></td></tr>\n</table>\n</td>\n</tr>\n</table>");
  return 1;
}
