// BUFFALO · gamedata/templates/1_tutorial.tpl.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  c.emit("﻿\n");
  c.include(c.f.template("header"), $, false, false);
  c.emit("<div class=\"subtitle\" >⟪017199⟫</div>\n<center>\n");
  if (R.bool(!R.bool($.tmode))) {
    c.emit("<table>\n<tr>\n<td align=\"left\" style=\"width:220px;\">\n<img border=\"0\" src=\"img/story_3.jpg\" style=\"width:200;height:185;\">\n<p>\n⟪017209⟫\n</p>\n<p>\n⟪017210⟫10⟪017211⟫\n</p>\n<p>\n⟪017212⟫<span class=\"yellow\">⟪017200⟫</span>⟪017201⟫<span class=\"yellow\">⟪017202⟫</span>⟪025703⟫\n</p>\n<p>\n⟪017213⟫<span class=\"yellow\">⟪017203⟫</span>、<span class=\"yellow\">⟪017204⟫</span>、<span class=\"yellow\">⟪017205⟫</span>、<span class=\"yellow\">⟪017206⟫</span>、<span class=\"yellow\">⟪017207⟫</span>、<span class=\"yellow\">⟪017208⟫</span>⟪017214⟫\n</p>\n<p>\n⟪017215⟫\n</p>\n</td>\n<td>\n<img border=\"0\" src=\"img/tutorial/t1.jpg\">\n</td>\n</tr>\n</table>\n");
  } else if (R.bool(R.eq($.tmode, 1))) {
    c.emit("<table>\n<tr>\n<td align=\"left\" style=\"width:220px;\">\n<img border=\"0\" src=\"img/story_3.jpg\" style=\"width:200;height:185;\">\n<p>\n⟪017221⟫<span class=\"yellow\">⟪017216⟫</span>⟪025703⟫\n</p>\n<p>\n⟪017222⟫\n</p>\n<p>\n⟪017223⟫<span class=\"yellow\">⟪017217⟫</span>、<span class=\"yellow\">⟪017218⟫</span>⟪017219⟫<span class=\"yellow\">⟪017220⟫</span>⟪017224⟫\n</p>\n<p>\n⟪017225⟫\n</p>\n</td>\n<td>\n<img border=\"0\" src=\"img/tutorial/t21.jpg\"> \n<img border=\"0\" src=\"img/tutorial/t22.jpg\">\n</td>\n</tr>\n</table>\n");
  }
  c.emit("</center>\n<form method=\"post\"  action=\"valid.php\">\n<input type=\"hidden\" name=\"mode\" value=\"tutorial\">\n<input type=\"hidden\" name=\"tmode\" value=\"");
  c.emit($.nexttmode);
  c.emit("\">\n<input type=\"submit\" value=\"⟪017226⟫\">\n<input type=\"button\" value=\"⟪016207⟫\" onclick=\"window.location.href='game.php'\">\n</form>\n");
  c.include(c.f.template("footer"), $, false, false);
  return 1;
}
