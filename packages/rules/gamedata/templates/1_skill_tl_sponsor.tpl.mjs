// BUFFALO · gamedata/templates/1_skill_tl_sponsor.tpl.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  $.skid = "tl_sponsor";
  $.cskill = R.copy(R.at($.cskills, $.skid));
  $.sp_slots = R.copy(c.f.vanity_sponsor_slots($.uidata));
  c.emit("<tr>\n    <td class=\"b1\" width=\"40\"><span>");
  c.emit(R.at($.cskill, "name"));
  c.emit("</span></td>\n    <td class=\"b3\">\n        <table class=\"skilltable\">\n            <tr>\n                <td class=\"skilldesc_left b3\">\n                    \n");
  $.cdesc = R.copy(c.f.parse_skilldesc($.skid, $.uidata));
  c.emit("                    <span class=\"skilldesc\">");
  c.emit($.cdesc);
  c.emit("</span>\n                    \n");
  if (R.bool(!R.bool($.no_skill_input))) {
    c.emit("                    <div style=\"margin-top:4px;\">\n                        ⟪016719⟫\n                        <select name=\"tl_sp_slot\" id=\"tl_sp_slot\">\n                            \n");
    if (R.bool(c.f.is_array($.sp_slots))) {
      const _loop1Source = $.sp_slots;
      _loop1: for (const _loop1Key of R.keys(_loop1Source)) {
        c.tick();
        $.spi = _loop1Key;
        $.sp_label = R.copy(_loop1Source[_loop1Key]);
        c.emit("                            <option value=\"");
        c.emit($.spi);
        c.emit("\">");
        c.emit($.sp_label);
        c.emit("</option>\n                            \n");
      }
    }
    c.emit("                        </select>\n                    </div>\n                    \n");
  }
  c.emit("                </td>\n                <td class=\"skilldesc_right b3\">\n                    \n");
  if (R.bool(!R.bool($.no_skill_input))) {
    c.emit("                    <input type=\"button\" value=\"");
    c.emit(R.at($.cskill, "input"));
    c.emit("\" onclick=\"if(postCmd('gamecmd','command.php',{data:{mode:'revskpts',command:'upgskill_tl_sponsor',tl_sp_slot:$('tl_sp_slot').value}}))this.disabled=true;\">\n                    \n");
  }
  c.emit("                </td>\n            </tr>\n        </table>\n    </td>\n</tr>\n");
  return 1;
}
