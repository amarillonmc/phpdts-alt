// BUFFALO · gamedata/templates/1_achievement_15.tpl.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  c.emit("<table><tr>\n<td>\n");
  if (R.bool(R.at($.cpl, "15"))) {
    c.emit("<img src=\"img/ach/mixitem_D.png\">\n");
  } else {
    c.emit("<img src=\"img/ach/mixitem_N.png\">\n");
  }
  c.emit("</td>\n<td  class=\"ach_cont\">\n<b><span class=\"ach_title\">\n");
  if (R.bool(R.eq(R.at($.cpl, "15"), "0"))) {
    c.emit("⟪000369⟫\n");
  }
  if (R.bool(R.eq(R.at($.cpl, "15"), "1"))) {
    c.emit("⟪000370⟫\n");
  }
  if (R.bool(R.eq(R.at($.cpl, "15"), "2"))) {
    c.emit("⟪000371⟫\n");
  }
  if (R.bool(R.eq(R.at($.cpl, "15"), "999"))) {
    c.emit("⟪000371⟫\n");
  }
  c.emit("</b></span>\n");
  if (R.bool(R.eq(R.at($.cpl, "15"), "999"))) {
    c.emit("<span class=\"lime\">[⟪011239⟫]</span>\n");
  } else {
    if (R.bool(R.eq(R.at($.cpl, "15"), 0))) {
      c.emit("<span class=\"red\">[⟪011240⟫]</span>\n");
    } else {
      c.emit("<span class=\"clan\">[⟪011241⟫]</span>\n");
    }
  }
  c.emit("<br>\n<font color=\"yellow\">⟪011242⟫ ");
  c.emit(R.at($.prc, "15"));
  c.emit("⟪000574⟫<br></font>\n");
  if (R.bool(R.eq(R.at($.cpl, "15"), "0"))) {
    c.emit("<font color=\"olive\">⟪011243⟫<br></font> ⟪011274⟫<br>\n");
  }
  if (R.bool(R.eq(R.at($.cpl, "15"), "1"))) {
    c.emit("<font color=\"olive\">⟪011244⟫ <span class=\"evergreen\">⟪011275⟫</span><br></font> ⟪011276⟫<br>\n");
  }
  if (R.bool(R.eq(R.at($.cpl, "15"), "2"))) {
    c.emit("<font color=\"olive\">⟪011246⟫ <span class=\"evergreen\">⟪011277⟫</span><br></font> ⟪011278⟫<br>\n");
  }
  if (R.bool(R.eq(R.at($.cpl, "15"), "999"))) {
    c.emit("<font color=\"olive\">⟪011246⟫ <span class=\"evergreen\">⟪011277⟫</span><br></font> ⟪011278⟫<br>\n");
  }
  c.emit("</td>\n</tr></table>\n");
  return 1;
}
