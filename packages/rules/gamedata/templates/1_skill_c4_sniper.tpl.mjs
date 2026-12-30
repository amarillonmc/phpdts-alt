// BUFFALO · gamedata/templates/1_skill_c4_sniper.tpl.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  c.emit("<!-- ⟪016693⟫ -->\n<!-- ⟪016694⟫ -->\n<tr>\n    <td class=\"b1\" width=\"40\">\n        <span>");
  c.emit(R.at(R.at($.cskills, "c4_sniper"), "name"));
  c.emit("</span>\n    </td>\n    <td>\n        \n");
  $.unlock_c4_sniper_flag = R.copy(c.f.check_skill_unlock("c4_sniper", $.uidata));
  c.emit("        \n");
  if (R.bool($.unlock_c4_sniper_flag)) {
    c.emit("        <div style=\"position:relative; height:100%; width:100%;\" onmouseover=\"skill_unacquired_mouseover.call(this,event)\" onmouseout=\"skill_unacquired_mouseout.call(this,event)\">\n        <div class=\"skill_unacquired\">\n        \n");
  }
  c.emit("            <table class=\"skilltable\">\n                <tr>\n                    <td class=\"skilldesc_left b3\">\n                        <span class=\"skilldesc\">\n                        \n");
  $.c4_sniper_desc = R.copy(c.f.parse_skilldesc("c4_sniper", $.uidata));
  c.emit("                        ");
  c.emit($.c4_sniper_desc);
  c.emit("                        </span>\n                    </td>\n                    <td class=\"skilldesc_right b3\">\n                        \n");
  if (R.bool((R.bool((R.bool(!R.bool(!R.bool($.unlock_c4_sniper_flag))) && R.bool(R.eq($.unlock_c4_sniper_flag, "skillpara|c4_sniper-active")))) && R.bool(!R.bool($.no_skill_input))))) {
    c.emit("                        <input type=\"button\" style=\"width:47px;margin-right:25px;float:right;\" value=\"⟪016695⟫\">\n                        \n");
  }
  c.emit("                    </td>\n                </tr>\n            </table>\n        \n");
  if (R.bool($.unlock_c4_sniper_flag)) {
    c.emit("            \n");
    $.unlock_desc = R.copy(c.f.parse_skilllockdesc("c4_sniper", $.unlock_c4_sniper_flag));
    c.emit("        </div>\n        <div class=\"skill_unacquired_hint\">\n            <table class=\"skilltable\">\n                <tr>\n                    <td valign=\"center\" align=\"center\">\n                        <span class=\"yellow\">\n                            ");
    c.emit($.unlock_desc);
    c.emit("                        </span>\n                    </td>\n                    \n");
    if (R.bool((R.bool((R.bool(!R.bool(!R.bool($.unlock_c4_sniper_flag))) && R.bool(R.eq($.unlock_c4_sniper_flag, "skillpara|c4_sniper-active")))) && R.bool(!R.bool($.no_skill_input))))) {
      c.emit("                    <td class=\"skilldesc_right\">\n                        <input type=\"button\" style=\"width:47px;margin-right:25px;float:right;\" value=\"⟪016695⟫\" onclick=\"$('mode').value='revskpts';$('command').value='actskill_c4_sniper';postCmd('gamecmd','command.php');this.disabled=true;\">\n                    </td>\n                    \n");
    }
    c.emit("                </tr>\n            </table>\n        </div>\n        </div>\n        \n");
  }
  c.emit("    </td>\n</tr>");
  return 1;
}
