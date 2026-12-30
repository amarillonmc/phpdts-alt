// BUFFALO · gamedata/templates/1_achievement_24.tpl.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  c.emit("<table><tr>\n<td>\n");
  if (R.bool(R.at($.cpl, "24"))) {
    c.emit("<img src=\"img/ach/24.gif\">\n");
  } else {
    c.emit("<img src=\"img/ach/N.gif\">\n");
  }
  c.emit("</td>\n<td  class=\"ach_cont\">\n<b><span class=\"ach_title\">⟪000375⟫</b></span>\n");
  if (R.bool(R.at($.cpl, "24"))) {
    c.emit("<span class=\"lime\">[⟪011239⟫]</span>\n");
  } else {
    c.emit("<span class=\"red\">[⟪011240⟫]</span>\n");
  }
  c.emit("<br>\n<font color=\"yellow\">⟪011279⟫ ");
  c.emit(R.at($.prc, "24"));
  c.emit("⟪000574⟫<br></font>\n<font color=\"olive\">⟪011306⟫ <span class=\"evergreen\">⟪011307⟫</span><br></font> \n⟪011308⟫<br>\n</td>\n</tr></table>\n");
  return 1;
}
