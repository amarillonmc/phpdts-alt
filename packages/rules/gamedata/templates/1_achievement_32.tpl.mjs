// BUFFALO · gamedata/templates/1_achievement_32.tpl.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  c.emit("<table><tr>\n<td>\n<img src=\"img/ach/32.gif\">\n</td>\n<td  class=\"ach_cont\">\n<b><span class=\"ach_title\">\n");
  if (R.bool(R.at($.cpl, "32"))) {
    c.emit("kernel on chessboard\n");
  } else {
    c.emit("0xFFFFFFFFFFFFFFFF\n");
  }
  c.emit("</b></span>\n");
  if (R.bool(R.at($.cpl, "32"))) {
    c.emit("<span class=\"lime\">[⟪011239⟫]</span>\n");
  } else {
    c.emit("<span class=\"red\">[⟪011240⟫]</span>\n");
  }
  c.emit("<br>\n<span class=\"linen\">s=1;t=1;<br>for (i=1;i<=63;i++){<br>&nbsp;&nbsp;&nbsp;&nbsp;t*=2;s+=t;<br>}</span><br>\n</td>\n</tr></table>\n");
  return 1;
}
