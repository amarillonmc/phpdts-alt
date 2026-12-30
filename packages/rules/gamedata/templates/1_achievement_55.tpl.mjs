// BUFFALO · gamedata/templates/1_achievement_55.tpl.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  c.emit("<table><tr>\n<td>\n");
  if (R.bool(R.at($.cpl, "55"))) {
    c.emit("<img src=\"img/ach/lifetime_D.png\">\n");
  } else {
    c.emit("<img src=\"img/ach/lifetime_N.png\">\n");
  }
  c.emit("</td>\n<td  class=\"ach_cont\">\n<b><span class=\"ach_title\">\n");
  if (R.bool(R.eq(R.at($.cpl, "55"), "0"))) {
    c.emit("⟪000440⟫\n");
  }
  if (R.bool(R.eq(R.at($.cpl, "55"), "1"))) {
    c.emit("⟪000441⟫\n");
  }
  if (R.bool(R.eq(R.at($.cpl, "55"), "2"))) {
    c.emit("⟪000442⟫\n");
  }
  if (R.bool(R.eq(R.at($.cpl, "55"), "999"))) {
    c.emit("⟪000442⟫\n");
  }
  c.emit("</b></span>\n");
  if (R.bool(R.eq(R.at($.cpl, "55"), "999"))) {
    c.emit("<span class=\"lime\">[⟪011239⟫]</span>\n");
  } else {
    if (R.bool(R.eq(R.at($.cpl, "55"), 0))) {
      c.emit("<span class=\"red\">[⟪011240⟫]</span>\n");
    } else {
      c.emit("<span class=\"clan\">[⟪011241⟫]</span>\n");
    }
  }
  c.emit("<br>\n<font color=\"yellow\">⟪011425⟫ ");
  c.emit(R.at($.prc, "55"));
  c.emit("<br></font>\n");
  if (R.bool(R.eq(R.at($.cpl, "55"), "0"))) {
    c.emit("<font color=\"olive\">⟪011326⟫<br></font> ⟪011438⟫<br>\n");
  }
  if (R.bool(R.eq(R.at($.cpl, "55"), "1"))) {
    c.emit("<font color=\"olive\">⟪011427⟫ <span class=\"evergreen\">⟪011439⟫</span><br></font> ⟪011438⟫<br>\n");
  }
  if (R.bool(R.eq(R.at($.cpl, "55"), "2"))) {
    c.emit("<font color=\"olive\">⟪011429⟫ <span class=\"evergreen\">⟪011440⟫</span><br></font> ⟪011441⟫<br>\n");
  }
  if (R.bool(R.eq(R.at($.cpl, "55"), "999"))) {
    c.emit("<font color=\"olive\">⟪011429⟫ <span class=\"evergreen\">⟪011440⟫</span><br></font> ⟪011442⟫<br>\n");
  }
  c.emit("</td>\n</tr></table>");
  return 1;
}
