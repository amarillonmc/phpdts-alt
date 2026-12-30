// BUFFALO · gamedata/templates/1_skill_c1_veteran.tpl.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  c.emit("<tr>\n    \n");
  $.skid = "c1_veteran";
  c.emit("    <td class=\"b1\" width=\"40\">\n        <span>⟪001329⟫</span>\n    </td>\n    <td>\n        \n");
  $.unlock_c1_veteran_flag = R.copy(c.f.check_skill_unlock("c1_veteran", $.uidata));
  c.emit("        \n");
  $.para = R.copy(c.f.get_clbpara(R.at($.uidata, "clbpara")));
  $.nchoice = R.copy(R.at(R.at(R.at($.para, "skillpara"), "c1_veteran"), "choice"));
  c.emit("        \n");
  if (R.bool($.unlock_c1_veteran_flag)) {
    c.emit("        <div style=\"position:relative; height:100%; width:100%;\" onmouseover=\"skill_unacquired_mouseover.call(this,event)\" onmouseout=\"skill_unacquired_mouseout.call(this,event)\">\n        <div class=\"skill_unacquired\">\n        \n");
  }
  c.emit("            <table class=\"skilltable\">\n                <tr>\n                    <td class=\"skilldesc_left b3\">\n                        <span class=\"skilldesc\">\n                        <span tooltip=\"⟪001173⟫\" class=\"gold\">⟪001172⟫</span>\n                        ⟪016673⟫<br>\n                        ⟪016674⟫<span class=\"yellow\">\n");
  if (R.bool(!R.bool(!R.bool($.nchoice)))) {
    c.emit(R.at($.itemspkinfo, $.nchoice));
  } else {
    c.emit("⟪011768⟫\n");
  }
  c.emit("</span>\n                        &nbsp;\n                        \n");
  if (R.bool(!R.bool($.no_skill_input))) {
    c.emit("                            ⟪016672⟫\n                            <select name=\"");
    c.emit($.skid);
    c.emit("upgpara\" id=\"");
    c.emit($.skid);
    c.emit("upgpara\" onchange=\"$('mode').value='revskpts';$('command').value='swtskill_c1_veteran';postCmd('gamecmd','command.php');this.disabled=true;\">\n                            \n");
    if (R.bool(!R.bool($.nchoice))) {
      c.emit("                            <option value=\"\" selected>⟪011768⟫<br />\n                            \n");
    }
    c.emit("                            \n");
    if (R.bool(c.f.is_array(R.at(R.at($.cskills, "c1_veteran"), "choice")))) {
      const _loop1Source = R.at(R.at($.cskills, "c1_veteran"), "choice");
      _loop1: for (const _loop1Key of R.keys(_loop1Source)) {
        c.tick();
        $.key = R.copy(_loop1Source[_loop1Key]);
        c.emit("                                \n");
        if (R.bool(!R.eq($.key, $.nchoice))) {
          c.emit("                                <option value=\"");
          c.emit($.key);
          c.emit("\">");
          c.emit(R.at($.itemspkinfo, $.key));
          c.emit("<br />\n                                \n");
        } else {
          c.emit("                                <option value=\"");
          c.emit($.key);
          c.emit("\" selected>");
          c.emit(R.at($.itemspkinfo, $.key));
          c.emit("<br />\n                                \n");
        }
        c.emit("                            \n");
      }
    }
    c.emit("                            </select>\n                            &nbsp;\n                        \n");
  }
  c.emit("                        ⟪016675⟫\n                        <br>\n                        </span>\n                    </td>\n                    <td class=\"skilldesc_right b3\">\n                    </td>\n                </tr>\n            </table>\n        \n");
  if (R.bool($.unlock_c1_veteran_flag)) {
    c.emit("            \n");
    $.unlock_desc = R.copy(c.f.parse_skilllockdesc("c1_veteran", $.unlock_c1_veteran_flag));
    c.emit("        </div>\n        <div class=\"skill_unacquired_hint\">\n            <table class=\"skilltable\">\n                <tr>\n                    <td valign=\"center\" align=\"center\">\n                        <span class=\"yellow\">\n                            ");
    c.emit($.unlock_desc);
    c.emit("                        </span>\n                    </td>\n                </tr>\n            </table>\n        </div>\n        </div>\n        \n");
  }
  c.emit("    </td>\n</tr>");
  return 1;
}
