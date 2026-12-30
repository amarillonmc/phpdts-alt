// BUFFALO · gamedata/templates/1_achievement_53.tpl.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  c.emit("<table><tr>\n<td>\n");
  if (R.bool(R.at($.cpl, "53"))) {
    c.emit("<img src=\"img/ach/lifetime_D.png\">\n");
  } else {
    c.emit("<img src=\"img/ach/lifetime_N.png\">\n");
  }
  c.emit("</td>\n<td  class=\"ach_cont\">\n<b><span class=\"ach_title\">\n");
  if (R.bool(R.eq(R.at($.cpl, "53"), "0"))) {
    c.emit("⟪000434⟫\n");
  }
  if (R.bool(R.eq(R.at($.cpl, "53"), "1"))) {
    c.emit("⟪000435⟫\n");
  }
  if (R.bool(R.eq(R.at($.cpl, "53"), "2"))) {
    c.emit("⟪000436⟫\n");
  }
  if (R.bool(R.eq(R.at($.cpl, "53"), "999"))) {
    c.emit("⟪000436⟫\n");
  }
  c.emit("</b></span>\n");
  if (R.bool(R.eq(R.at($.cpl, "53"), "999"))) {
    c.emit("<span class=\"lime\">[⟪011239⟫]</span>\n");
  } else {
    if (R.bool(R.eq(R.at($.cpl, "53"), 0))) {
      c.emit("<span class=\"red\">[⟪011240⟫]</span>\n");
    } else {
      c.emit("<span class=\"clan\">[⟪011241⟫]</span>\n");
    }
  }
  c.emit("<br>\n<font color=\"yellow\">⟪011425⟫ ");
  c.emit(R.at($.prc, "53"));
  c.emit("<br></font>\n");
  if (R.bool(R.eq(R.at($.cpl, "53"), "0"))) {
    c.emit("<font color=\"olive\">⟪011326⟫<br></font> ⟪011426⟫<br>\n");
  }
  if (R.bool(R.eq(R.at($.cpl, "53"), "1"))) {
    c.emit("<font color=\"olive\">⟪011427⟫ <span class=\"evergreen\">⟪011428⟫</span><br></font> ⟪011426⟫<br>\n");
  }
  if (R.bool(R.eq(R.at($.cpl, "53"), "2"))) {
    c.emit("<font color=\"olive\">⟪011429⟫ <span class=\"evergreen\">⟪011430⟫</span><br></font> ⟪011431⟫<br>\n");
  }
  if (R.bool(R.eq(R.at($.cpl, "53"), "999"))) {
    c.emit("<font color=\"olive\">⟪011429⟫ <span class=\"evergreen\">⟪011430⟫</span><br></font> ⟪011432⟫<br>\n");
  }
  c.emit("</td>\n</tr></table>");
  return 1;
}
