// BUFFALO · gamedata/templates/1_skill_c3_enchant.tpl.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  c.emit("<tr>\n    <td class=\"b1\" width=\"40\">\n        <span>");
  c.emit(R.at(R.at($.cskills, "c3_enchant"), "name"));
  c.emit("</span>\n    </td>\n    <td>\n        \n");
  $.unlock_c3_enchant_flag = R.copy(c.f.check_skill_unlock("c3_enchant", $.uidata));
  c.emit("        \n");
  if (R.bool($.unlock_c3_enchant_flag)) {
    c.emit("        <div style=\"position:relative; height:100%; width:100%;\" onmouseover=\"skill_unacquired_mouseover.call(this,event)\" onmouseout=\"skill_unacquired_mouseout.call(this,event)\">\n        <div class=\"skill_unacquired\">\n        \n");
  }
  c.emit("            <table class=\"skilltable\">\n                <tr>\n                    <td class=\"skilldesc_left b3\">\n                        <span class=\"skilldesc\">\n                        \n");
  $.c3_enchant_desc = R.copy(c.f.parse_skilldesc("c3_enchant", $.uidata));
  c.emit("                        ");
  c.emit($.c3_enchant_desc);
  c.emit("                        <span style=\"height:4px; display:block;\">&nbsp;</span>\n                            <span class=\"grey\">\n                            \n");
  $.c3_counts = 0;
  $.exdmgarr = R.copy(c.f.get_skillvars("c3_enchant", "exdmgarr"));
  c.emit("                            \n");
  if (R.bool(c.f.is_array(c.f.get_skillvars("c3_enchant", "exdmgdesc")))) {
    const _loop1Source = c.f.get_skillvars("c3_enchant", "exdmgdesc");
    _loop1: for (const _loop1Key of R.keys(_loop1Source)) {
      c.tick();
      $.ex = _loop1Key;
      $.exdesc = R.copy(_loop1Source[_loop1Key]);
      c.emit("                                \n");
      $.ex_r = R.copy(c.f.get_skillpara("c3_enchant", R.at($.exdmgarr, $.ex), R.at($.uidata, "clbpara")));
      c.emit("                                    ");
      c.emit($.exdesc);
      c.emit(":+");
      c.emit($.ex_r);
      c.emit("%;\n                                    \n");
      if (R.bool(R.eq($.c3_counts, 2))) {
        c.emit("<br>\n");
      }
      c.emit("                                \n");
      R.increment(R.slot($, "c3_counts"), 1, true);
      c.emit("                            \n");
    }
  }
  c.emit("                            </span>\n                        </span>\n                    </td>\n                    <td class=\"skilldesc_right b3\">\n                    </td>\n                </tr>\n            </table>\n        \n");
  if (R.bool($.unlock_c3_enchant_flag)) {
    c.emit("            \n");
    $.unlock_desc = R.copy(c.f.parse_skilllockdesc("c3_enchant", $.unlock_c3_enchant_flag));
    c.emit("        </div>\n        <div class=\"skill_unacquired_hint\">\n            <table class=\"skilltable\">\n                <tr>\n                    <td valign=\"center\" align=\"center\">\n                        <span class=\"yellow\">\n                            ");
    c.emit($.unlock_desc);
    c.emit("                        </span>\n                    </td>\n                </tr>\n            </table>\n        </div>\n        </div>\n        \n");
  }
  c.emit("    </td>\n</tr>");
  return 1;
}
