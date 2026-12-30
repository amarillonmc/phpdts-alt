// BUFFALO · gamedata/templates/1_achievement_31.tpl.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  c.emit("<table><tr>\n<td>\n");
  if (R.bool(R.at($.cpl, "31"))) {
    c.emit("<img src=\"img/ach/31.gif\">\n");
  } else {
    c.emit("<img src=\"img/ach/N.gif\">\n");
  }
  c.emit("</td>\n<td  class=\"ach_cont\">\n<b><span class=\"ach_title\">Return to Sender</b></span>\n");
  if (R.bool(R.at($.cpl, "31"))) {
    c.emit("<span class=\"lime\">[⟪011239⟫]</span>\n");
  } else {
    c.emit("<span class=\"red\">[⟪011240⟫]</span>\n");
  }
  c.emit("<br>\n<font color=\"yellow\">⟪011259⟫ ");
  c.emit(R.at($.prc, "31"));
  c.emit("⟪000574⟫<br></font>\n");
  if (R.bool(!R.bool(R.at($.cpl, "31")))) {
    c.emit("<font color=\"olive\">⟪011333⟫<br></font> \n");
  }
  if (R.bool(!R.bool(R.at($.cpl, "31")))) {
    c.emit("■■■■■■■ ■■<br>■■■■■■■■   ■■■■\n");
  }
  if (R.bool(R.at($.cpl, "31"))) {
    c.emit("<font color=\"olive\">⟪011266⟫ <span class=\"evergreen\">⟪011334⟫</span><br></font> \n");
  }
  if (R.bool(R.at($.cpl, "31"))) {
    c.emit("⟪011337⟫KEY⟪011338⟫<span class=\"evergreen\">⟪011335⟫</span>⟪011336⟫<br>\n");
  }
  c.emit("</td>\n</tr></table>\n");
  return 1;
}
