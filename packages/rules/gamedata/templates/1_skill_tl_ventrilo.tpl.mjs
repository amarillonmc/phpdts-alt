// BUFFALO · gamedata/templates/1_skill_tl_ventrilo.tpl.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  $.skid = "tl_ventrilo";
  $.cskill = R.copy(R.at($.cskills, $.skid));
  $.vsounds = R.copy(c.f.vanity_ventrilo_sounds());
  c.emit("<tr>\n    <td class=\"b1\" width=\"40\"><span>");
  c.emit(R.at($.cskill, "name"));
  c.emit("</span></td>\n    <td class=\"b3\">\n        <table class=\"skilltable\">\n            <tr>\n                <td class=\"skilldesc_left b3\">\n                    \n");
  $.cdesc = R.copy(c.f.parse_skilldesc($.skid, $.uidata));
  c.emit("                    <span class=\"skilldesc\">");
  c.emit($.cdesc);
  c.emit("</span>\n                    \n");
  if (R.bool(!R.bool($.no_skill_input))) {
    c.emit("                    <div style=\"margin-top:4px;\">\n                        ⟪016721⟫\n                        <select name=\"tl_v_sound\" id=\"tl_v_sound\">\n                            <option value=\"random\">⟪016720⟫</option>\n                            \n");
    if (R.bool(c.f.is_array($.vsounds))) {
      const _loop1Source = $.vsounds;
      _loop1: for (const _loop1Key of R.keys(_loop1Source)) {
        c.tick();
        $.vsk = _loop1Key;
        $.vsv = R.copy(_loop1Source[_loop1Key]);
        c.emit("                            <option value=\"");
        c.emit($.vsk);
        c.emit("\">");
        c.emit($.vsv);
        c.emit("</option>\n                            \n");
      }
    }
    c.emit("                        </select>\n                    </div>\n                    \n");
  }
  c.emit("                </td>\n                <td class=\"skilldesc_right b3\">\n                    \n");
  if (R.bool(!R.bool($.no_skill_input))) {
    c.emit("                    <input type=\"button\" value=\"");
    c.emit(R.at($.cskill, "input"));
    c.emit("\" onclick=\"if(postCmd('gamecmd','command.php',{data:{mode:'revskpts',command:'upgskill_tl_ventrilo',tl_v_sound:$('tl_v_sound').value}}))this.disabled=true;\">\n                    \n");
  }
  c.emit("                </td>\n            </tr>\n        </table>\n    </td>\n</tr>\n");
  return 1;
}
