// BUFFALO · gamedata/templates/1_achievement_56.tpl.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  c.emit("<table><tr>\n<td>\n");
  if (R.bool(R.at($.cpl, "56"))) {
    c.emit("<img src=\"img/ach/battle_D.png\">\n");
  } else {
    c.emit("<img src=\"img/ach/battle_N.png\">\n");
  }
  c.emit("</td>\n<td  class=\"ach_cont\">\n<b><span class=\"ach_title\">\n");
  if (R.bool(R.eq(R.at($.cpl, "56"), "0"))) {
    c.emit("⟪000443⟫\n");
  }
  if (R.bool(R.eq(R.at($.cpl, "56"), "1"))) {
    c.emit("⟪000444⟫\n");
  }
  if (R.bool(R.eq(R.at($.cpl, "56"), "2"))) {
    c.emit("⟪000445⟫\n");
  }
  if (R.bool(R.eq(R.at($.cpl, "56"), "999"))) {
    c.emit("⟪000445⟫\n");
  }
  c.emit("</b></span>\n");
  if (R.bool(R.eq(R.at($.cpl, "56"), "999"))) {
    c.emit("<span class=\"lime\">[⟪011239⟫]</span>\n");
  } else {
    if (R.bool(R.eq(R.at($.cpl, "56"), 0))) {
      c.emit("<span class=\"red\">[⟪011240⟫]</span>\n");
    } else {
      c.emit("<span class=\"clan\">[⟪011241⟫]</span>\n");
    }
  }
  c.emit("<br>\n<font color=\"yellow\">⟪011319⟫ ");
  c.emit(R.at($.prc, "56"));
  c.emit("⟪000509⟫<br></font>\n");
  if (R.bool(R.eq(R.at($.cpl, "56"), "0"))) {
    c.emit("<font color=\"olive\">⟪011243⟫<br></font> ⟪011443⟫<br>\n");
  }
  if (R.bool(R.eq(R.at($.cpl, "56"), "1"))) {
    c.emit("<font color=\"olive\">⟪011343⟫ <span class=\"evergreen\">⟪011444⟫</span><br></font> ⟪011445⟫<br>\n");
  }
  if (R.bool(R.eq(R.at($.cpl, "56"), "2"))) {
    c.emit("<font color=\"olive\">⟪011446⟫ <span class=\"evergreen\">⟪011447⟫</span><br></font> ⟪011448⟫<br>\n");
  }
  if (R.bool(R.eq(R.at($.cpl, "56"), "999"))) {
    c.emit("<font color=\"olive\">⟪011446⟫ <span class=\"evergreen\">⟪011447⟫</span><br></font> ⟪011448⟫<br>\n");
  }
  c.emit("</td>\n</tr></table>\n");
  return 1;
}
