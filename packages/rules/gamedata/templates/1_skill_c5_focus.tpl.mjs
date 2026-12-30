// BUFFALO · gamedata/templates/1_skill_c5_focus.tpl.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  $.skid = "c5_focus";
  $.cskill = R.copy(R.at($.cskills, $.skid));
  if (R.bool((R.lookup($.cskill, "maxlvl") != null))) {
    c.emit("    \n");
    $.now_clvl = R.copy(c.f.get_skilllvl($.skid, $.uidata));
    $.max_lvl_flag = R.copy((R.bool((R.cmp($.now_clvl, R.at($.cskill, "maxlvl")) >= 0)) ? 1 : 0));
  }
  c.emit("<tr>\n    <td class=\"b1\" width=\"40\">\n        <span>");
  c.emit(R.at($.cskill, "name"));
  c.emit("</span>\n    </td>\n    <td>\n        \n");
  $.unlock_skid_flag = R.copy(c.f.check_skill_unlock("c5_focus", $.uidata));
  c.emit("        \n");
  $.para = R.copy(c.f.get_clbpara(R.at($.uidata, "clbpara")));
  $.nchoice = R.copy(R.at(R.at(R.at($.para, "skillpara"), "c5_focus"), "choice"));
  c.emit("        \n");
  if (R.bool($.unlock_skid_flag)) {
    c.emit("        <div style=\"position:relative; height:100%; width:100%;\" onmouseover=\"skill_unacquired_mouseover.call(this,event)\" onmouseout=\"skill_unacquired_mouseout.call(this,event)\">\n        <div class=\"skill_unacquired\">\n        \n");
  }
  c.emit("            <table class=\"skilltable\">\n                <tr>\n                    <td class=\"skilldesc_left b3\">\n                        <span class=\"skilldesc\">\n                            \n");
  $.cdesc = R.copy(c.f.parse_skilldesc($.skid, $.uidata));
  c.emit("                            ");
  c.emit($.cdesc);
  c.emit("                            <span style=\"text-align:left; display:inline-block;\">\n                            <table>\n                            <tr><td>\n                            &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;\n");
  if (R.bool(R.eq($.nchoice, 1))) {
    c.emit("<span >\n");
  }
  c.emit("(1) ⟪016696⟫15% \n");
  if (R.bool(R.eq($.nchoice, 1))) {
    c.emit("</span>\n");
  }
  c.emit("                            </td><td>\n                            \n");
  if (R.bool(R.eq($.nchoice, 1))) {
    c.emit("<span class=\"lime\">[⟪016697⟫]</span>\n");
  } else if (R.bool(!R.bool($.no_skill_input))) {
    c.emit("<input type=\"button\" style=\"width:46px\" onclick=\"$('mode').value='revskpts';$('command').value='swtskill_");
    c.emit($.skid);
    c.emit("';$('subcmd').name='");
    c.emit($.skid);
    c.emit("upgpara';$('subcmd').value='1';postCmd('gamecmd','command.php');this.disabled=true;\" value=\"⟪016698⟫\">\n");
  }
  c.emit("                            </td></tr>\n                            <tr><td>\n                            &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;\n");
  if (R.bool(R.eq($.nchoice, 0))) {
    c.emit("<span >\n");
  }
  c.emit("(2) ⟪016699⟫ \n");
  if (R.bool(R.eq($.nchoice, 0))) {
    c.emit("</span>\n");
  }
  c.emit("                            </td><td>\n                            \n");
  if (R.bool(R.eq($.nchoice, 0))) {
    c.emit("<span class=\"lime\">[⟪016697⟫]</span>\n");
  } else if (R.bool(!R.bool($.no_skill_input))) {
    c.emit("<input type=\"button\" style=\"width:46px\" onclick=\"$('mode').value='revskpts';$('command').value='swtskill_");
    c.emit($.skid);
    c.emit("';$('subcmd').name='");
    c.emit($.skid);
    c.emit("upgpara';$('subcmd').value='0';postCmd('gamecmd','command.php');this.disabled=true;\" value=\"⟪016698⟫\">\n");
  }
  c.emit("                            </td></tr>\n                            <tr><td>\n                            &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;\n");
  if (R.bool(R.eq($.nchoice, 2))) {
    c.emit("<span >\n");
  }
  c.emit("(3) ⟪008348⟫15%  \n");
  if (R.bool(R.eq($.nchoice, 2))) {
    c.emit("</span>\n");
  }
  c.emit("                            </td><td>\n                            \n");
  if (R.bool(R.eq($.nchoice, 2))) {
    c.emit("<span class=\"lime\">[⟪016697⟫]</span>\n");
  } else if (R.bool(!R.bool($.no_skill_input))) {
    c.emit("<input type=\"button\" style=\"width:46px\" onclick=\"$('mode').value='revskpts';$('command').value='swtskill_");
    c.emit($.skid);
    c.emit("';$('subcmd').name='");
    c.emit($.skid);
    c.emit("upgpara';$('subcmd').value='2';postCmd('gamecmd','command.php');this.disabled=true;\" value=\"⟪016698⟫\">\n");
  }
  c.emit("                            </td></tr>\n                            </table>\n                            </span>\n                        </span>\n                    </td>\n                    <td class=\"skilldesc_right b3\">\n                    </td>\n                </tr>\n            </table>\n        \n");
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
