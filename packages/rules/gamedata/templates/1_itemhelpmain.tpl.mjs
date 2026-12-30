// BUFFALO · gamedata/templates/1_itemhelpmain.tpl.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  c.include(c.f.template("header"), $, false, false);
  c.emit("<div align=\"middle\">\n<table border=\"0\" cellspacing=\"0\" cellpadding=\"0\" valign=\"middle\">\n<tr>\n<td>\n<br>\n<p><span class=\"lime\"><font size=\"3\">⟪008697⟫ ⟪015421⟫\n");
  if (R.bool(!R.bool(!R.bool($.help_ruleset_name)))) {
    c.emit("⟪015422⟫");
    c.emit($.help_ruleset_name);
    c.emit("）\n");
  } else {
    c.emit("⟪015423⟫\n");
  }
  c.emit("：</font></span></p>\n<p><span class=\"grey\">⟪015424⟫</span></p>\n<p><span>⟪015425⟫ <br>⟪015426⟫<span class=\"yellow\">⟪015427⟫</span>⟪015428⟫<a href=\"help.php#guide-19\"><u>⟪015429⟫</u></a>⟪015430⟫<span class=\"yellow\">⟪015431⟫</span>⟪015432⟫</span></p>\n<br>\n</td>\n</tr>\n</table>\n<div align=\"middle\">\n");
  c.emit($.itemhelpinfo);
  c.emit("</div>\n<form method=\"post\" name=\"backindex\" action=\"help.php\"><input\ntype=\"submit\" name=\"enter\" value=\"⟪015433⟫\"></form>\n");
  c.include(c.f.template("footer"), $, false, false);
  return 1;
}
