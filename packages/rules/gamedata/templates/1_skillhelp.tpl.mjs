// BUFFALO · gamedata/templates/1_skillhelp.tpl.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  $.no_skill_input = 1;
  if (R.bool(c.f.is_array($.club_skillslist))) {
    const _loop1Source = $.club_skillslist;
    _loop1: for (const _loop1Key of R.keys(_loop1Source)) {
      c.tick();
      $.clb = _loop1Key;
      $.vars = R.copy(_loop1Source[_loop1Key]);
      if (R.bool((R.lookup($.clubinfo, $.clb) != null))) {
        c.emit("<dialog id=\"skillhelp-c");
        c.emit($.clb);
        c.emit("\" style=\"width: 568px; max-width: 90%;max-height: 80%;\">\n\n<p style=\"margin-left:0px; margin-top:0px; margin-right:0px; margin-bottom:0px;\">\n");
        $.uidata = R.copy(c.f.create_dummy_playerdata($.clb));
        c.emit("    ⟪016722⟫");
        c.emit(R.at($.clubinfo, $.clb));
        c.emit("⟪016723⟫<br><br>\n    <table class=\"skilltable\" style=\"width:559px\">\n        <tr>\n            <td class=\"b1\" width=\"40\">\n                <span>⟪011680⟫</span>\n            </td>\n            <td class=\"b1\">\n                <span>⟪011826⟫</span>\n            </td>\n        </tr>\n        \n");
        if (R.bool(c.f.is_array(R.at(R.at($.uidata, "clbpara"), "skill")))) {
          const _loop2Source = R.at(R.at($.uidata, "clbpara"), "skill");
          _loop2: for (const _loop2Key of R.keys(_loop2Source)) {
            c.tick();
            $.sknm = R.copy(_loop2Source[_loop2Key]);
            c.emit("        \n");
            $.skdata = R.copy(c.f.init_clubskillsdata($.sknm, $.uidata));
            c.emit("            \n");
            if (R.bool(c.f.is_array($.skdata))) {
              c.emit("                \n");
              c.include(c.f.template(R.at($.skdata, "0")), $, false, false);
              c.emit("            \n");
            } else if (R.bool(!R.bool(!R.bool($.skdata)))) {
              c.emit("                \n");
              $.skid = R.copy($.skdata);
              c.include(c.f.template("skill_temp"), $, false, false);
              c.emit("            \n");
            }
            c.emit("        \n");
          }
        }
        c.emit("    </table>\n    <br>⟪016724⟫<br>\n</p>\n<img class=\"dialog-background\" src=\"img/profile.gif\" onclick=\"closeDialog($('skillhelp-c");
        c.emit($.clb);
        c.emit("'));this.disabled=true;\">\n</dialog>\n");
      }
    }
  }
  return 1;
}
