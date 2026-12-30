// BUFFALO · gamedata/templates/1_achievement_255.tpl.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  c.emit("<table>\n    <tr>\n        <td>\n            <img src=\"img/ach/daily_N.png\">\n        </td>\n        <td class=\"ach_cont\">\n            <span class=\"ach_title\"><b>⟪011311⟫</b></span>\n            <span class=\"red\">[⟪011315⟫]</span><br>\n            <font color=\"yellow\">⟪011312⟫<br></font>\n            <font color=\"olive\">⟪011313⟫<br></font> \n            <font color=\"evergreen\"></font>⟪011314⟫<br>YELLOWKNIFE</font>\n        </td>\n    </tr>\n</table>\n");
  return 1;
}
