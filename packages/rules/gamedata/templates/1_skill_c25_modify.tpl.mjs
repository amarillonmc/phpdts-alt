// BUFFALO · gamedata/templates/1_skill_c25_modify.tpl.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  $.skid = "c25_modify";
  $.cskill = R.copy(R.at($.cskills, $.skid));
  c.emit("<tr>\n    <td class=\"b1\" width=\"40\"><span>");
  c.emit(R.at($.cskill, "name"));
  c.emit("</span></td>\n    <td class=\"b3\">\n        \n");
  $.cdesc = R.copy(c.f.parse_skilldesc($.skid, $.uidata));
  c.emit("        <span class=\"skilldesc\">");
  c.emit($.cdesc);
  c.emit("</span>\n        \n");
  if (R.bool(!R.bool($.no_skill_input))) {
    c.emit("        <br><input type=\"button\" value=\"⟪016692⟫\" data-c25-panel-open onclick=\"club25Open();\">\n        \n");
  }
  c.emit("    </td>\n</tr>\n");
  return 1;
}
