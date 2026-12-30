// BUFFALO · gamedata/templates/1_achievement_23.tpl.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  c.emit("<table><tr>\n<td>\n");
  if (R.bool(R.at($.cpl, "23"))) {
    c.emit("<img src=\"img/ach/23.gif\">\n");
  } else {
    c.emit("<img src=\"img/ach/N.gif\">\n");
  }
  c.emit("</td>\n<td  class=\"ach_cont\">\n<b><span class=\"ach_title\">⟪000374⟫</b></span>\n");
  if (R.bool(R.at($.cpl, "23"))) {
    c.emit("<span class=\"lime\">[⟪011239⟫]</span>\n");
  } else {
    c.emit("<span class=\"red\">[⟪011240⟫]</span>\n");
  }
  c.emit("<br>\n<font color=\"yellow\">⟪011279⟫ ");
  c.emit(R.at($.prc, "23"));
  c.emit("⟪000574⟫<br></font>\n<font color=\"olive\">⟪011303⟫ <span class=\"evergreen\">⟪011304⟫</span><br></font> \n⟪011305⟫<br>\n</td>\n</tr></table>\n");
  return 1;
}
