// BUFFALO · gamedata/templates/1_battlecmd_rev.tpl.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  c.emit("⟪011831⟫<br><br>\n⟪011832⟫<br><input size=\"30\" type=\"text\" name=\"message\" maxlength=\"60\"><br><br>\n<input type=\"hidden\" name=\"mode\" value=\"revcombat\">\n<input type=\"hidden\" id=\"command\" name=\"command\" value=\"back\">\n");
  if (R.bool((R.bool(!R.bool(!R.bool($.quest_battle_mode))) && R.bool(R.eq($.quest_battle_mode, "Q7"))))) {
    c.emit("<div id=\"enemy\">\n    <table cellSpacing=0 cellPadding=0 width=300px style=\"table-layout:fixed;\">\n        <tr>\n            <td colspan=\"3\" align=\"center\" style=\"vertical-align:top\">\n                <span class=\"yellow\">⟪011833⟫</span><br>\n                <span>⟪011834⟫");
    c.emit(R.at($.quest_battle_state, "progress"));
    c.emit(" / ");
    c.emit(R.at($.quest_battle_state, "progress_max"));
    c.emit("</span><br>\n                <span>⟪011835⟫");
    c.emit(R.at($.quest_battle_state, "turns_left"));
    c.emit("</span><br>\n                <span>⟪011836⟫+");
    c.emit(R.at($.quest_battle_state, "cheer_gain"));
    c.emit("</span><br><br>\n            </td>\n        </tr>\n        <tr>\n            <td width=100px align=\"center\" style=\"vertical-align:top\">\n                <input type=\"button\" class=\"cmdbutton\" style=\"width:95\" id=\"zz\" value=\"[Z]⟪011837⟫\" onclick=\"$('command').value='quest_cheer';postCmd('gamecmd','command.php');this.disabled=true;\">\n            </td>\n            <td width=100px></td>\n            <td width=100px></td>\n        </tr>\n        <tr><td><br></td></tr>\n        <tr>\n            <td width=100px align=\"center\" style=\"vertical-align:top\">\n                <input type=\"button\" class=\"cmdbutton\" id=\"x\" name=\"back\" style=\"width:95\" value=\"[X]⟪008570⟫\" onclick=\"postCmd('gamecmd','command.php');this.disabled=true;\"> \n            </td>\n            <td></td>\n            <td></td>\n        </tr>\n    </table>\n</div>\n");
  } else {
    c.emit("<div id=\"enemy\">\n    <table cellSpacing=0 cellPadding=0 width=300px style=\"table-layout:fixed;\">\n        <!-- ⟪007132⟫1⟪011838⟫ -->\n        <tr>\n             <!-- ⟪011839⟫ -->\n            <td width=100px align=\"center\" style=\"vertical-align:top\">\n                <input type=\"button\" class=\"cmdbutton\" style=\"width:95\" id=\"zz\" name=\"w1\" value=\"[Z]");
    c.emit(R.at($.attinfo, $.w1));
    c.emit("\" onclick=\"$('command').value='");
    c.emit($.w1);
    c.emit("';postCmd('gamecmd','command.php');this.disabled=true;\">\n            </td>\n            <!-- ⟪011840⟫ -->  \n            \n");
    if (R.bool($.w2)) {
      c.emit("            <td width=100px>\n                <input type=\"button\" class=\"cmdbutton\" style=\"width:95\" id=\"aa\" name=\"w2\" value=\"[A]");
      c.emit(R.at($.attinfo, $.w2));
      c.emit("\" onclick=\"$('command').value='");
      c.emit($.w2);
      c.emit("';postCmd('gamecmd','command.php');this.disabled=true;\">\n            </td>\n            \n");
    }
    c.emit("            <td width=100px>\n                <!-- ⟪011841⟫ -->  \n                \n");
    if (R.bool(R.at($.pdata, "wep2s"))) {
      c.emit("                <input type=\"button\" class=\"cmdbutton\" style=\"width:95\" id=\"cc\" value=\"[C]⟪001415⟫\" onclick=\"$('command').value='changewep';postCmd('gamecmd','command.php');this.disabled=true;\">\n                \n");
    }
    c.emit("            </td>\n        </tr>\n        \n");
    if (R.bool(R.eq(R.at($.pdata, "club"), 25))) {
      c.emit("        \n");
      $.c25netrows = R.copy(c.f.club25_board($.pdata));
      c.emit("        <tr><td colspan=\"3\"><label>⟪011842⟫<select name=\"c25_net_item\" style=\"max-width:290px;\">\n            <option value=\"\">⟪011843⟫</option>\n            \n");
      if (R.bool(c.f.is_array($.c25netrows))) {
        const _loop1Source = $.c25netrows;
        _loop1: for (const _loop1Key of R.keys(_loop1Source)) {
          c.tick();
          $.c25netrow = R.copy(_loop1Source[_loop1Key]);
          c.emit("            \n");
          if (R.bool((R.bool(R.at($.c25netrow, "can_net")) && R.bool((R.bool(R.at($.edata, "type")) || R.bool(R.eq(R.at($.c25netrow, "source"), "trap", true))))))) {
            c.emit("            \n");
            $.c25netkey = R.copy(c.f.htmlspecialchars(R.at($.c25netrow, "key"), c.constant("ENT_QUOTES"), "UTF-8"));
            c.emit("            <option value=\"");
            c.emit($.c25netkey);
            c.emit("\">\n");
            c.emit(c.f.htmlspecialchars((R.str((R.str((R.str(R.at($.c25netrow, "name")) + R.str("（"))) + R.str(R.at($.c25netrow, "kind")))) + R.str("）")), c.constant("ENT_QUOTES"), "UTF-8"));
            c.emit("</option>\n            \n");
          }
          c.emit("            \n");
        }
      }
      c.emit("        </select></label></td></tr>\n        \n");
    }
    c.emit("        <!-- ⟪007132⟫2~n⟪011844⟫3⟪011845⟫ -->  \n        \n");
    if (R.bool(!R.bool(!R.bool($.battle_skills)))) {
      c.emit("        \n");
      if (R.bool(c.f.is_array($.battle_skills))) {
        const _loop2Source = $.battle_skills;
        _loop2: for (const _loop2Key of R.keys(_loop2Source)) {
          c.tick();
          $.key = _loop2Key;
          $.skar = R.copy(_loop2Source[_loop2Key]);
          c.emit("        \n");
          if (R.bool(R.arithmetic(!R.bool($.key), "%", 3))) {
            c.emit("<tr>\n");
          }
          c.emit("            <td width=100px align=\"center\" style=\"vertical-align:top\">\n                <input type=\"button\" class=\"cmdbutton\" name=\"back\" style=\"width:95\" value=\"「");
          c.emit(R.at(R.at($.cskills, R.at($.skar, "1")), "name"));
          c.emit("」\" \n");
          if (R.bool(R.at($.skar, "0"))) {
            c.emit("disabled\n");
          }
          c.emit(" onclick=\"$('command').value='bskill_");
          c.emit(R.at($.skar, "1"));
          c.emit("';postCmd('gamecmd','command.php');this.disabled=true;\"> \n                <br>\n                <div style=\"width:90%; text-align:center;\">\n                    <span>");
          c.emit(R.at($.skar, "2"));
          c.emit("</span>\n                </div>\n            </td>\n        \n");
          if (R.bool((R.bool(R.eq($.key, (R.num(c.f.count($.battle_skills)) - R.num(1)))) || R.bool((R.bool(!R.bool(R.arithmetic(R.add($.key, 1), "%", 3))) && R.bool(!R.eq($.key, 0))))))) {
            c.emit("</tr>\n");
          }
          c.emit("        \n");
        }
      }
      c.emit("        \n");
    }
    c.emit("        <!-- ⟪011846⟫ --> \n        <tr><td><br></td></tr>\n        <!-- ⟪011847⟫ -->  \n        <tr>\n            <td width=100px align=\"center\" style=\"vertical-align:top\">\n                <input type=\"button\" class=\"cmdbutton\" id=\"x\" name=\"back\" style=\"width:95\" value=\"[X]⟪011848⟫\" onclick=\"postCmd('gamecmd','command.php');this.disabled=true;\"> \n            </td>\n            <td>\n            </td>\n            <td>\n            </td>\n        </tr>\n    </table>\n</div>\n");
  }
  c.emit("<dialog id=\"attack_warning\" style=\"max-width: 50%;max-height: 50%;\">\n    <center>\n    <span class=\"red\">⟪011849⟫</span><br><br>\n    <input type=\"button\" class=\"cmdbutton\" style=\"width:100\" name=\"w1\" value=\"⟪011850⟫\" onclick=\"$('command').value='");
  c.emit($.w1);
  c.emit("';postCmd('gamecmd','command.php');this.disabled=true;\"><br>\n    </center>\n<img class=\"dialog-background\" src=\"img/profile.gif\" onclick=\"closeDialog($('attack_warning'));postCmd('gamecmd','command.php');this.disabled=true;\">\n</dialog>\n");
  return 1;
}
