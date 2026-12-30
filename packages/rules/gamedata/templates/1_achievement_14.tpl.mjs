// BUFFALO · gamedata/templates/1_achievement_14.tpl.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  c.emit("<table><tr>\n<td>\n");
  if (R.bool(R.at($.cpl, "14"))) {
    c.emit("<img src=\"img/ach/mixitem_D.png\">\n");
  } else {
    c.emit("<img src=\"img/ach/mixitem_N.png\">\n");
  }
  c.emit("</td>\n<td  class=\"ach_cont\">\n<b><span class=\"ach_title\">\n");
  if (R.bool(R.eq(R.at($.cpl, "14"), "0"))) {
    c.emit("⟪000365⟫\n");
  }
  if (R.bool(R.eq(R.at($.cpl, "14"), "1"))) {
    c.emit("⟪000366⟫\n");
  }
  if (R.bool(R.eq(R.at($.cpl, "14"), "2"))) {
    c.emit("⟪000367⟫=⟪000368⟫\n");
  }
  if (R.bool(R.eq(R.at($.cpl, "14"), "999"))) {
    c.emit("⟪000367⟫=⟪000368⟫\n");
  }
  c.emit("</b></span>\n");
  if (R.bool(R.eq(R.at($.cpl, "14"), "999"))) {
    c.emit("<span class=\"lime\">[⟪011239⟫]</span>\n");
  } else {
    if (R.bool(R.eq(R.at($.cpl, "14"), 0))) {
      c.emit("<span class=\"red\">[⟪011240⟫]</span>\n");
    } else {
      c.emit("<span class=\"clan\">[⟪011241⟫]</span>\n");
    }
  }
  c.emit("<br>\n<font color=\"yellow\">⟪011242⟫ ");
  c.emit(R.at($.prc, "14"));
  c.emit("⟪000574⟫<br></font>\n");
  if (R.bool(R.eq(R.at($.cpl, "14"), "0"))) {
    c.emit("<font color=\"olive\">⟪011243⟫<br></font> ⟪011269⟫<br>\n");
  }
  if (R.bool(R.eq(R.at($.cpl, "14"), "1"))) {
    c.emit("<font color=\"olive\">⟪011244⟫ <span class=\"evergreen\">⟪011270⟫</span><br></font> ⟪011271⟫<br>\n");
  }
  if (R.bool(R.eq(R.at($.cpl, "14"), "2"))) {
    c.emit("<font color=\"olive\">⟪011246⟫ <span class=\"evergreen\">⟪011272⟫</span><br></font> ⟪011273⟫<br>\n");
  }
  if (R.bool(R.eq(R.at($.cpl, "14"), "999"))) {
    c.emit("<font color=\"olive\">⟪011246⟫ <span class=\"evergreen\">⟪011272⟫</span><br></font> ⟪011273⟫<br>\n");
  }
  c.emit("</td>\n</tr></table>\n");
  return 1;
}
