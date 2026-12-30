// BUFFALO · gamedata/templates/1_special.tpl.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  c.emit("<input type=\"hidden\" name=\"mode\" value=\"special\">\n⟪011831⟫<br /><br />\n");
  if (R.bool(R.eq($.command, "back"))) {
    c.emit("<input type=\"radio\" name=\"command\" id=\"menu\" value=\"menu\"><a onclick=sl('menu'); href=\"javascript:void(0);\" >⟪000046⟫</a><br />\n");
  }
  return 1;
}
