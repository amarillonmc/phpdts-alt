// BUFFALO · gamedata/templates/1_skill_c10_inspire.tpl.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  $.skid = "c10_inspire";
  $.cskill = R.copy(R.at($.cskills, $.skid));
  if (R.bool((R.lookup($.cskill, "maxlvl") != null))) {
    c.emit("    \n");
    $.now_clvl = R.copy(c.f.get_skilllvl($.skid, $.uidata));
    $.max_lvl_flag = R.copy((R.bool((R.cmp($.now_clvl, R.at($.cskill, "maxlvl")) >= 0)) ? 1 : 0));
  }
  c.emit("<tr>\n    <td class=\"b1\" width=\"40\">\n        <span>");
  c.emit(R.at($.cskill, "name"));
  c.emit("</span>\n    </td>\n    <td>\n        \n");
  $.unlock_skid_flag = R.copy(c.f.check_skill_unlock("c10_inspire", $.uidata));
  c.emit("        \n");
  $.para = R.copy(c.f.get_clbpara(R.at($.uidata, "clbpara")));
  $.nchoice = R.copy(R.at(R.at(R.at($.para, "skillpara"), "c10_inspire"), "choice"));
  c.emit("        \n");
  if (R.bool($.unlock_skid_flag)) {
    c.emit("        <div style=\"position:relative; height:100%; width:100%;\" onmouseover=\"skill_unacquired_mouseover.call(this,event)\" onmouseout=\"skill_unacquired_mouseout.call(this,event)\">\n        <div class=\"skill_unacquired\">\n        \n");
  }
  c.emit("            <table class=\"skilltable\">\n                <tr>\n                    <td class=\"skilldesc_left b3\">\n                        <span class=\"skilldesc\">\n                            \n");
  $.cdesc = R.copy(c.f.parse_skilldesc($.skid, $.uidata));
  c.emit("                            ");
  c.emit($.cdesc);
  c.emit("                            ⟪016671⟫<span class=\"yellow\">\n");
  if (R.bool(!R.bool(!R.bool($.nchoice)))) {
    c.emit(R.at($.clubinfo, $.nchoice));
  } else {
    c.emit("⟪011768⟫\n");
  }
  c.emit("</span>\n                            &nbsp;\n                            \n");
  if (R.bool(!R.bool($.no_skill_input))) {
    c.emit("                                ⟪016672⟫\n                                <select name=\"");
    c.emit($.skid);
    c.emit("upgpara\" id=\"");
    c.emit($.skid);
    c.emit("upgpara\" onchange=\"$('mode').value='revskpts';$('command').value='swtskill_");
    c.emit($.skid);
    c.emit("';postCmd('gamecmd','command.php');this.disabled=true;\">\n                                \n");
    if (R.bool(!R.bool($.nchoice))) {
      c.emit("                                <option value=\"\" selected>⟪011768⟫<br />\n                                \n");
    }
    c.emit("                                \n");
    if (R.bool(c.f.is_array(R.at(R.at($.cskills, $.skid), "choice")))) {
      const _loop1Source = R.at(R.at($.cskills, $.skid), "choice");
      _loop1: for (const _loop1Key of R.keys(_loop1Source)) {
        c.tick();
        $.key = R.copy(_loop1Source[_loop1Key]);
        c.emit("                                    \n");
        if (R.bool(!R.eq($.key, $.nchoice))) {
          c.emit("                                        <option value=\"");
          c.emit($.key);
          c.emit("\">");
          c.emit(R.at($.clubinfo, $.key));
          c.emit("<br />\n                                    \n");
        } else {
          c.emit("                                        <option value=\"");
          c.emit($.key);
          c.emit("\" selected>");
          c.emit(R.at($.clubinfo, $.key));
          c.emit("<br />\n                                    \n");
        }
        c.emit("                                \n");
      }
    }
    c.emit("                                </select>\n                                &nbsp;\n                            \n");
  }
  c.emit("                        </span>\n                    </td>\n                    <td class=\"skilldesc_right b3\">\n                         \n");
  if (R.bool(!R.bool($.no_skill_input))) {
    c.emit("                            \n");
    if (R.bool((R.bool(!R.bool(!R.bool(R.lookup($.cskill, "input")))) && R.bool(!R.bool($.max_lvl_flag))))) {
      c.emit("                                <input type=\"button\" onclick=\"$('mode').value='revskpts';$('command').value='upgskill_");
      c.emit($.skid);
      c.emit("';postCmd('gamecmd','command.php');this.disabled=true;\" value=\"");
      c.emit(R.at($.cskill, "input"));
      c.emit("\">\n                            \n");
    }
    c.emit("                        \n");
  }
  c.emit("                    </td>\n                </tr>\n            </table>\n        \n");
  if (R.bool($.unlock_skid_flag)) {
    c.emit("            \n");
    $.unlock_desc = R.copy(c.f.parse_skilllockdesc($.skid, $.unlock_skid_flag));
    c.emit("        </div>\n        <div class=\"skill_unacquired_hint\">\n            <table class=\"skilltable\">\n                <tr>\n                    <td valign=\"center\" align=\"center\">\n                        <span class=\"yellow\">\n                            ");
    c.emit($.unlock_desc);
    c.emit("                        </span>\n                    </td>\n                </tr>\n            </table>\n        </div>\n        </div>\n        \n");
  }
  c.emit("    </td>\n</tr>");
  return 1;
}
