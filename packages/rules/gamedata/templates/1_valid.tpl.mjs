// BUFFALO · gamedata/templates/1_valid.tpl.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  c.include(c.f.template("header"), $, false, false);
  c.emit("<div class=\"subtitle\" align=\"center\">⟪013271⟫</div>\n\n<p><img border=\"0\" src=\"img/story_0.gif\" style=\"align:center\"></p>\n\n<p align=\"center\">⟪017394⟫<br />\n⟪017395⟫ACFUN⟪017396⟫<br />\n⟪017397⟫<br />\n⟪017398⟫<br />\n⟪017399⟫<br /></p>\n\n<form method=\"post\"  action=\"valid.php\" name=\"valid\">\n<input type=\"hidden\" name=\"mode\" value=\"enter\"> ⟪011574⟫ : ");
  c.emit($.username);
  c.emit(" <br />\n<center>\n<table>\n<tr>\n<td align=\"center\">\n<table>\n<tr>\n<td>\n");
  c.include(c.f.template("usergdicon"), $, false, false);
  c.emit("<br /></td>\n<td>&nbsp;&nbsp;&nbsp;&nbsp;</td>\n<td>\n");
  c.include(c.f.template("userwords"), $, false, false);
  c.emit("<br /></td>\n</tr>\n</table>\n</td>\n</tr>\n</table>\n</center>\n<input type=\"submit\" name=\"enter\" value=\"⟪011508⟫\">\n");
  if (R.bool(c.f.talent_enabled())) {
    c.emit("<label>⟪017400⟫<select name=\"race\">\n");
    if (R.bool(c.f.is_array($.entry_races))) {
      const _loop1Source = $.entry_races;
      _loop1: for (const _loop1Key of R.keys(_loop1Source)) {
        c.tick();
        $.race_id = _loop1Key;
        $.race_name = R.copy(_loop1Source[_loop1Key]);
        c.emit("<option value=\"");
        c.emit($.race_id);
        c.emit("\">");
        c.emit($.race_name);
        c.emit("</option>\n");
      }
    }
    c.emit("</select></label><br><span class=\"grey\" style=\"font-size:12px;\">⟪017401⟫</span><br>\n");
  }
  c.emit("<input type=\"reset\" name=\"reset\" value=\"⟪016631⟫\">\n</form>\n<br />\n");
  c.include(c.f.template("footer"), $, false, false);
  return 1;
}
