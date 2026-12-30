// BUFFALO · gamedata/templates/1_skill_temp.tpl.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  $.cskill = R.copy(R.at($.cskills, $.skid));
  if (R.bool((R.lookup($.cskill, "maxlvl") != null))) {
    c.emit("    \n");
    $.now_clvl = R.copy(c.f.get_skilllvl($.skid, $.uidata));
    $.max_lvl_flag = R.copy((R.bool((R.cmp($.now_clvl, R.at($.cskill, "maxlvl")) >= 0)) ? 1 : 0));
  } else {
    c.emit("    \n");
    $.max_lvl_flag = 0;
  }
  c.emit("<tr>\n    <td class=\"b1\" width=\"40\">\n        <span>");
  c.emit(R.at($.cskill, "name"));
  c.emit("</span>\n    </td>\n    <td>\n        \n");
  $.unlock_flag = R.copy(c.f.check_skill_unlock($.skid, $.uidata));
  if (R.bool(R.eq($.unlock_flag, "c24_unlearned", true))) {
    $.unlock_flag = 0;
  }
  c.emit("        \n");
  if (R.bool($.unlock_flag)) {
    c.emit("        <div style=\"position:relative; height:100%; width:100%;\" onmouseover=\"skill_unacquired_mouseover.call(this,event)\" onmouseout=\"skill_unacquired_mouseout.call(this,event)\">\n        <div class=\"skill_unacquired\">\n        \n");
  }
  c.emit("            <table class=\"skilltable\">\n                <tr>\n                    <td class=\"skilldesc_left b3\">\n                        <span class=\"skilldesc\">\n                            \n");
  $.cdesc = R.copy(c.f.parse_skilldesc($.skid, $.uidata));
  c.emit("                            ");
  c.emit($.cdesc);
  c.emit("                            \n");
  if (R.bool((R.bool(!R.bool($.no_skill_input)) && R.bool(c.f.in_array($.skid, R.list(["tl_reward_46", "tl_reward_85", "tl_reward_112"]), true))))) {
    c.emit("                                \n");
    if (R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.uidata, "clbpara", true), (R.str("tr_") + R.str(R.at($.uidata, "nick")))))))) {
      c.emit("                                    <span class=\"grey\">⟪016715⟫</span>\n                                \n");
    } else {
      c.emit("                                    \n");
      c.include(c.f.template("title_actions"), $, false, false);
      c.emit("                                \n");
    }
    c.emit("                            \n");
  }
  c.emit("                        </span>\n                    </td>\n                    <td class=\"skilldesc_right b3\">\n                        \n");
  if (R.bool(!R.bool($.no_skill_input))) {
    if (R.bool((R.bool(R.eq($.skid, "c24_reforge")) && R.bool((R.cmp(c.f.get_skilllvl($.skid, $.uidata), 0) > 0))))) {
      c.emit("<input type=\"text\" name=\"c24_reforge_target\" size=\"3\" maxlength=\"4\" value=\"1\" aria-label=\"⟪016716⟫\">\n<input type=\"button\" value=\"⟪001104⟫\" onclick=\"postCmd('gamecmd','command.php',{data:{mode:'revskpts',command:'actskill_c24_reforge'}});this.disabled=true;\">\n");
    } else if (R.bool((R.bool(R.eq($.skid, "c24_allin")) && R.bool((R.cmp(c.f.get_skilllvl($.skid, $.uidata), 0) > 0))))) {
      c.emit("<input type=\"button\" value=\"⟪016717⟫／⟪016718⟫\" onclick=\"postCmd('gamecmd','command.php',{data:{mode:'revskpts',command:'actskill_c24_allin'}});this.disabled=true;\">\n");
    }
    c.emit("                            \n");
    if (R.bool((R.bool(!R.bool(!R.bool(R.lookup($.cskill, "num_input")))) && R.bool(!R.bool($.max_lvl_flag))))) {
      c.emit("                                <input type=\"number\" name=\"upgskill_");
      c.emit($.skid);
      c.emit("_nums\" style=\"width:40px\" value=\"1\">\t\t\n                            \n");
    }
    c.emit("                            \n");
    if (R.bool((R.bool(!R.bool(!R.bool(R.lookup($.cskill, "input")))) && R.bool(!R.bool($.max_lvl_flag))))) {
      c.emit("                                \n");
      if (R.bool((R.bool(R.eq(R.at($.uidata, "club"), 24)) || R.bool(c.f.in_array($.skid, R.list(["set_nurse", "set_season", "tl_confess", "tl_fakedeath"]), true))))) {
        c.emit("                                <input type=\"button\" onclick=\"if(postCmd('gamecmd','command.php',{data:{mode:'revskpts',command:'upgskill_");
        c.emit($.skid);
        c.emit("'}}))this.disabled=true;\" value=\"");
        c.emit(R.at($.cskill, "input"));
        c.emit("\">\n                                \n");
      } else {
        c.emit("                                <input type=\"button\" onclick=\"$('mode').value='revskpts';$('command').value='upgskill_");
        c.emit($.skid);
        c.emit("';postCmd('gamecmd','command.php');this.disabled=true;\" value=\"");
        c.emit(R.at($.cskill, "input"));
        c.emit("\">\n                                \n");
      }
      c.emit("                            \n");
    }
    c.emit("                        \n");
  }
  c.emit("                    </td>\n                </tr>\n            </table>\n        \n");
  if (R.bool($.unlock_flag)) {
    c.emit("            \n");
    $.unlock_desc = R.copy(c.f.parse_skilllockdesc($.skid, $.unlock_flag));
    c.emit("        </div>\n        <div class=\"skill_unacquired_hint\">\n            <table class=\"skilltable\">\n                <tr>\n                    <td valign=\"center\" align=\"center\">\n                        <span class=\"yellow\">\n                            ");
    c.emit($.unlock_desc);
    c.emit("                        </span>\n                    </td>\n                </tr>\n            </table>\n        </div>\n        </div>\n        \n");
  }
  c.emit("    </td>\n</tr>\n");
  return 1;
}
