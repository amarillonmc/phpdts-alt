// BUFFALO · gamedata/templates/1_skill_c23_patch.tpl.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  $.skid = "c23_patch";
  $.cskill = R.copy(R.at($.cskills, $.skid));
  c.emit("<tr>\n    <td class=\"b1\" width=\"40\"><span>");
  c.emit(R.at($.cskill, "name"));
  c.emit("</span></td>\n    <td class=\"b3\">\n        \n");
  $.cdesc = R.copy(c.f.parse_skilldesc($.skid, $.uidata));
  c.emit("        <span class=\"skilldesc\">");
  c.emit($.cdesc);
  c.emit("</span>\n        \n");
  if (R.bool(!R.bool($.no_skill_input))) {
    c.emit("        <br>\n        <select name=\"c23_patch_mode\" id=\"c23_patch_mode\">\n            <option value=\"weapon\">⟪016690⟫</option>\n            <option value=\"health\">⟪016691⟫</option>\n        </select>\n        <input type=\"button\" value=\"⟪001066⟫\" onclick=\"$('mode').value='revskpts';$('command').value='upgskill_c23_patch';postCmd('gamecmd','command.php');this.disabled=true;\">\n        \n");
  }
  c.emit("    </td>\n</tr>\n");
  return 1;
}
