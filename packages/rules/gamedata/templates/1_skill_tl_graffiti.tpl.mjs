// BUFFALO · gamedata/templates/1_skill_tl_graffiti.tpl.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  $.skid = "tl_graffiti";
  $.cskill = R.copy(R.at($.cskills, $.skid));
  $.gwords = R.copy(c.f.vanity_graffiti_words());
  c.emit("<tr>\n    <td class=\"b1\" width=\"40\"><span>");
  c.emit(R.at($.cskill, "name"));
  c.emit("</span></td>\n    <td class=\"b3\">\n        <table class=\"skilltable\">\n            <tr>\n                <td class=\"skilldesc_left b3\">\n                    \n");
  $.cdesc = R.copy(c.f.parse_skilldesc($.skid, $.uidata));
  c.emit("                    <span class=\"skilldesc\">");
  c.emit($.cdesc);
  c.emit("</span>\n                    \n");
  if (R.bool(!R.bool($.no_skill_input))) {
    c.emit("                    <div style=\"margin-top:4px;\">\n                        <select name=\"tl_g_head\" id=\"tl_g_head\">\n                            \n");
    if (R.bool(c.f.is_array(R.at($.gwords, "heads")))) {
      const _loop1Source = R.at($.gwords, "heads");
      _loop1: for (const _loop1Key of R.keys(_loop1Source)) {
        c.tick();
        $.ghk = _loop1Key;
        $.ghv = R.copy(_loop1Source[_loop1Key]);
        c.emit("                            <option value=\"");
        c.emit($.ghk);
        c.emit("\">");
        c.emit($.ghv);
        c.emit("</option>\n                            \n");
      }
    }
    c.emit("                        </select>\n                        <select name=\"tl_g_tail\" id=\"tl_g_tail\">\n                            \n");
    if (R.bool(c.f.is_array(R.at($.gwords, "tails")))) {
      const _loop2Source = R.at($.gwords, "tails");
      _loop2: for (const _loop2Key of R.keys(_loop2Source)) {
        c.tick();
        $.gtk = _loop2Key;
        $.gtv = R.copy(_loop2Source[_loop2Key]);
        c.emit("                            <option value=\"");
        c.emit($.gtk);
        c.emit("\">");
        c.emit($.gtv);
        c.emit("</option>\n                            \n");
      }
    }
    c.emit("                        </select>\n                    </div>\n                    \n");
  }
  c.emit("                </td>\n                <td class=\"skilldesc_right b3\">\n                    \n");
  if (R.bool(!R.bool($.no_skill_input))) {
    c.emit("                    <input type=\"button\" value=\"");
    c.emit(R.at($.cskill, "input"));
    c.emit("\" onclick=\"if(postCmd('gamecmd','command.php',{data:{mode:'revskpts',command:'upgskill_tl_graffiti',tl_g_head:$('tl_g_head').value,tl_g_tail:$('tl_g_tail').value}}))this.disabled=true;\">\n                    \n");
  }
  c.emit("                </td>\n            </tr>\n        </table>\n    </td>\n</tr>\n");
  return 1;
}
