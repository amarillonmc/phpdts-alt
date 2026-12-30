// BUFFALO · gamedata/templates/1_achievement_37.tpl.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  c.emit("<table><tr>\n<td>\n");
  if (R.bool(R.at($.cpl, "37"))) {
    c.emit("<img src=\"img/ach/mixitem_D.png\">\n");
  } else {
    c.emit("<img src=\"img/ach/mixitem_N.png\">\n");
  }
  c.emit("</td>\n<td  class=\"ach_cont\">\n<b><span class=\"ach_title\">\n");
  if (R.bool(R.eq(R.at($.cpl, "37"), "0"))) {
    c.emit("⟪000399⟫\n");
  }
  if (R.bool(R.eq(R.at($.cpl, "37"), "1"))) {
    c.emit("⟪000400⟫\n");
  }
  if (R.bool(R.eq(R.at($.cpl, "37"), "2"))) {
    c.emit("⟪000401⟫\n");
  }
  if (R.bool(R.eq(R.at($.cpl, "37"), "999"))) {
    c.emit("⟪000401⟫\n");
  }
  c.emit("</b></span>\n");
  if (R.bool(R.eq(R.at($.cpl, "37"), "999"))) {
    c.emit("<span class=\"lime\">[⟪011239⟫]</span>\n");
  } else {
    if (R.bool(R.eq(R.at($.cpl, "37"), 0))) {
      c.emit("<span class=\"red\">[⟪011240⟫]</span>\n");
    } else {
      c.emit("<span class=\"clan\">[⟪011241⟫]</span>\n");
    }
  }
  c.emit("<br>\n<font color=\"yellow\">⟪011242⟫ ");
  c.emit(R.at($.prc, "37"));
  c.emit("⟪000574⟫<br></font>\n");
  if (R.bool(R.eq(R.at($.cpl, "37"), "0"))) {
    c.emit("<font color=\"olive\">⟪011243⟫<br></font> ⟪011354⟫<br>\n");
  }
  if (R.bool(R.eq(R.at($.cpl, "37"), "1"))) {
    c.emit("<font color=\"olive\">⟪011343⟫ <span class=\"evergreen\">⟪011355⟫</span><br></font> ⟪011356⟫<br>\n");
  }
  if (R.bool(R.eq(R.at($.cpl, "37"), "2"))) {
    c.emit("<font color=\"olive\">⟪011346⟫ <span class=\"evergreen\">⟪011357⟫</span><br></font> ⟪011358⟫<br>\n");
  }
  if (R.bool(R.eq(R.at($.cpl, "37"), "999"))) {
    c.emit("<font color=\"olive\">⟪011346⟫ <span class=\"evergreen\">⟪011357⟫</span><br></font> ⟪011358⟫<br>\n");
  }
  c.emit("</td>\n</tr></table>");
  return 1;
}
