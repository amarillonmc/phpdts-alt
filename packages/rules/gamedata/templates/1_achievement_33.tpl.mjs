// BUFFALO · gamedata/templates/1_achievement_33.tpl.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  c.emit("<table><tr>\n<td>\n");
  if (R.bool(R.at($.cpl, "33"))) {
    c.emit("<img src=\"img/ach/33.gif\">\n");
  } else {
    c.emit("<img src=\"img/ach/N.gif\">\n");
  }
  c.emit("</td>\n<td  class=\"ach_cont\">\n<b><span class=\"ach_title\">\n");
  if (R.bool(R.eq(R.at($.cpl, "33"), "0"))) {
    c.emit("⟪000571⟫\n");
  }
  if (R.bool(R.eq(R.at($.cpl, "33"), "999"))) {
    c.emit("⟪000571⟫\n");
  }
  c.emit("</b></span>\n");
  if (R.bool(R.eq(R.at($.cpl, "33"), "999"))) {
    c.emit("<span class=\"lime\">[⟪011239⟫]</span>\n");
  } else {
    c.emit("<span class=\"red\">[⟪011240⟫]</span>\n");
  }
  c.emit("<br>\n<font color=\"yellow\">⟪011259⟫ ");
  c.emit(R.at($.prc, "33"));
  c.emit("⟪000574⟫<br></font>\n<font color=\"olive\">⟪011339⟫ <span class=\"evergreen\">⟪011340⟫</span><br></font>⟪011341⟫<br>\n</td>\n</tr></table>\n");
  return 1;
}
