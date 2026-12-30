// BUFFALO · gamedata/templates/1_usercrdtsdata.tpl.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  c.emit("<table align=\"center\">\n<tr>\n<td>\n⟪016622⟫\n</td>\n<td>\n<span class=\"yellow\" id=\"credits\">");
  c.emit($.credits);
  c.emit("</span>\n</td>\n<td>\n⟪017385⟫10⟪017386⟫<input type=\"hidden\" id=\"exchg12\" name=\"exchg12\" value=\"0\">\n</td>\n</tr>\n<tr>\n<td>\n⟪008732⟫\n</td>\n<td>\n<span class=\"yellow\" id=\"credits2\">");
  c.emit($.credits2);
  c.emit("</span>\n</td>\n<td>\n⟪017387⟫<input type=\"hidden\" id=\"exchg21\" name=\"exchg21\" value=\"0\">\n</td>\n</tr>\n</table> ");
  return 1;
}
