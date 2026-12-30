// BUFFALO · gamedata/templates/1_skillpage.tpl.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  c.emit("<dialog id=\"skillpage\" style=\"width: 568px; max-width: 90%;max-height: 80%;\">\n\n<p style=\"margin-left:0px; margin-top:0px; margin-right:0px; margin-bottom:0px;\">\n");
  $.uidata = R.copy($.pdata);
  if (R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.uidata, "clbpara", true), "skill"))))) {
    c.emit("    ⟪016725⟫<span class=\"lime b\">");
    c.emit($.skillpoint);
    c.emit("</span>⟪016726⟫<br>\n    ⟪016727⟫<br><br>\n\n    <table class=\"skilltable\" style=\"width:559px\">\n        <tr>\n            <td class=\"b1\" width=\"40\">\n                <span>⟪011680⟫</span>\n            </td>\n            <td class=\"b1\">\n                <span>⟪011826⟫</span>\n            </td>\n        </tr>\n        \n");
    if (R.bool(c.f.is_array(R.at(R.at($.uidata, "clbpara"), "skill")))) {
      const _loop1Source = R.at(R.at($.uidata, "clbpara"), "skill");
      _loop1: for (const _loop1Key of R.keys(_loop1Source)) {
        c.tick();
        $.sknm = R.copy(_loop1Source[_loop1Key]);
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
    c.emit("    </table>\n");
  } else {
    c.emit("    <br>⟪016728⟫<br>\n");
  }
  c.emit("    \n");
  c.include(c.f.template("fcg_skillpanel"), $, false, false);
  c.emit("    \n");
  if (R.bool(c.f.race_ai_is($.pdata))) {
    c.emit("    <input type=\"button\" class=\"cmdbutton\" value=\"⟪016602⟫20 ⟪011911⟫\" onclick=\"if(confirm('⟪000600⟫ 20 ⟪016729⟫') && postCmd('gamecmd','command.php',{data:{mode:'command',command:'race_ai_deploy'}})){closeDialog($('skillpage'));this.disabled=true;}\">\n    \n");
  }
  c.emit("    <br>⟪016724⟫<br>\n</p>\n<img class=\"dialog-background\" src=\"img/profile.gif\" onclick=\"closeDialog($('skillpage'));this.disabled=true;\">\n</dialog>\n");
  return 1;
}
