// BUFFALO · gamedata/templates/1_achievement_4.tpl.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  c.emit("<table><tr>\n<td>\n");
  if (R.bool(R.eq(R.at($.cpl, "4"), "999"))) {
    c.emit("<img src=\"img/ach/4_1.gif\">\n");
  }
  if (R.bool(R.eq(R.at($.cpl, "4"), "0"))) {
    c.emit("<img src=\"img/ach/N.gif\">\n");
  }
  if (R.bool((R.bool(!R.eq(R.at($.cpl, "4"), "999")) && R.bool(!R.eq(R.at($.cpl, "4"), "0"))))) {
    c.emit("<img src=\"img/ach/D.gif\">\n");
  }
  c.emit("</td>\n<td  class=\"ach_cont\">\n<b><span class=\"ach_title\">\n");
  if (R.bool(R.eq(R.at($.cpl, "4"), "0"))) {
    c.emit("⟪000362⟫\n");
  }
  if (R.bool(R.eq(R.at($.cpl, "4"), "1"))) {
    c.emit("⟪002790⟫\n");
  }
  if (R.bool(R.eq(R.at($.cpl, "4"), "999"))) {
    c.emit("⟪002790⟫\n");
  }
  c.emit("</b></span>\n");
  if (R.bool(R.eq(R.at($.cpl, "4"), "999"))) {
    c.emit("<span class=\"lime\">[⟪011239⟫]</span>\n");
  } else {
    if (R.bool(R.eq(R.at($.cpl, "4"), 0))) {
      c.emit("<span class=\"red\">[⟪011240⟫]</span>\n");
    } else {
      c.emit("<span class=\"clan\">[⟪011241⟫]</span>\n");
    }
  }
  c.emit("<br>\n<font color=\"yellow\">⟪011263⟫ ");
  c.emit(R.at($.prc, "4"));
  c.emit("⟪000574⟫<br></font>\n");
  if (R.bool(R.eq(R.at($.cpl, "4"), "0"))) {
    c.emit("<font color=\"olive\">⟪011369⟫<br></font> ⟪011370⟫<br>\n");
  }
  if (R.bool(R.eq(R.at($.cpl, "4"), "1"))) {
    c.emit("<font color=\"olive\">⟪011266⟫ <span class=\"evergreen\">⟪011371⟫</span><br></font> ⟪011372⟫<br>\n");
  }
  if (R.bool(R.eq(R.at($.cpl, "4"), "999"))) {
    c.emit("<font color=\"olive\">⟪011266⟫ <span class=\"evergreen\">⟪011371⟫</span><br></font> ⟪011372⟫<br>\n");
  }
  c.emit("</td>\n</tr></table>\n");
  return 1;
}
