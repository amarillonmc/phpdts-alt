import {victoryLabel} from "../../../engine/champions.mjs"
import {event} from "../../../engine/events.mjs"
// BUFFALO · gamedata/templates/1_winnerinfo.tpl.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  c.emit("<table align=\"center\">\n<tr><td>\n<span id=\"main\">\n");
  c.include(c.f.template("profile"), $, false, false);
  c.emit("<span>\n</td>\n<td>\n<table border=\"1\" width=\"250\" height=\"300\" cellspacing=\"0\" cellpadding=\"0\" >\n<tr height=\"1\">\n<td height=\"20\" class=\"b1\"><span><span class=\"yellow\">⟪017508⟫</span></td>\n</tr>\n<tr><td valign=\"top\"class=\"b3\" style=\"text-align: left\"><div>\n");
  c.emit(event("hallMatch",{round:R.str($.gid)}));
  c.emit("<br>\n");
  c.emit(event("hallCount",{count:R.str($.vnum)}));
  c.emit("<br>\n⟪017511⟫ ");
  c.emit(victoryLabel(R.at($.gwin,$.wmode),$.wmode,$.endingMetadata));
  c.emit("<br>\n⟪017512⟫");
  c.emit($.gdate);
  c.emit("<br>\n⟪017513⟫");
  c.emit($.gsdate);
  c.emit("<br>           \n⟪017514⟫");
  c.emit($.gedate);
  c.emit("<br>\n⟪017515⟫ <u><a href=\"user_profile.php?playerID=");
  c.emit($.hdp);
  c.emit("\">");
  c.emit($.hdp);
  c.emit("</a></u> (");
  c.emit($.hdmg);
  c.emit(")<br>\n⟪017516⟫ <u><a href=\"user_profile.php?playerID=");
  c.emit($.hkp);
  c.emit("\">");
  c.emit($.hkp);
  c.emit("</a></u> (");
  c.emit($.hkill);
  c.emit(")<br>\n<br>\n<form method=\"post\" name=\"back\" action=\"winner.php\">\n<input type=\"submit\" name=\"submit\" value=\"⟪000046⟫\">\n</form>\n\n</div></td>\n</tr>\n</table>\n</td>\n</tr>\n</table>\n");
  return 1;
}
