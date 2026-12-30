// BUFFALO · gamedata/templates/1_item.tpl.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  c.emit("<input type=\"hidden\" name=\"mode\" value=\"item\">\n&nbsp;<input type=\"radio\" name=\"command\" id=\"menu\" value=\"menu\"><a onclick=sl('menu'); href=\"javascript:void(0);\" >⟪000046⟫</a><br />\n");
  if (R.bool(R.eq($.command, ""))) {
    c.emit("⟪014518⟫<br>\n");
  }
  c.emit("<br><br>\n<input type=\"submit\" name=\"enter\" value=\"⟪011508⟫\">\n");
  return 1;
}
