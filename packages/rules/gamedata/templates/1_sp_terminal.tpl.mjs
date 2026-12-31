// BUFFALO · gamedata/templates/1_sp_terminal.tpl.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  c.emit("<dialog id=\"terminal\" style=\"max-width: 90%;max-height: 80%;\">\n<style>\n    #terminal button[data-bgm] { background: transparent; padding: 2px; min-width: 0; border: 0; box-shadow: none; cursor: pointer; }\n    #terminal button[data-bgm]:disabled { opacity: .4; cursor: default; }\n</style>\n<!-- ⟪017162⟫476+2px ⟪017163⟫118+2px ⟪017164⟫10px-->\n<div class=\"terminal-layout\">\n    <!-- ⟪017165⟫ -->\n    <div>\n        \n");
  if (R.bool(!R.bool(($.bgmname != null)))) {
    c.emit("            \n");
    $.nowbgmid = R.copy((R.bool((R.lookup(c.globals._COOKIE, "nowbgmid") != null)) ? c.f.filter_var(R.at(c.globals._COOKIE, "nowbgmid"), c.constant("FILTER_VALIDATE_INT")) : 0));
    $.bgmname = R.copy((R.lookup(R.lookup($.bgmlist, $.nowbgmid, true), "name", true) ?? ""));
    c.emit("        \n");
  }
  c.emit("        <span class=\"grey\">⟪017166⟫ <span id=\"bgmname\">");
  c.emit($.bgmname);
  c.emit("</span> ～</span>\n    </div>\n    <!-- ⟪013171⟫ -->\n    <!-- ⟪017167⟫? -->\n    \n");
  if (R.bool(!R.bool($.horizon))) {
    c.emit("    <div class=\"terminal-chart\" tabindex=\"0\" style=\"border-radius: 3px; border:2px solid rgba(225, 124, 226, 0.2);\">\n    \n");
  } else {
    c.emit("    <div class=\"terminal-chart\" tabindex=\"0\" style=\"border-radius: 3px; border:2px solid rgba(82, 64, 139, 0.2);\">\n    \n");
  }
  c.emit("        \n");
  $.mapdata = R.copy(c.f.init_mapdata());
  c.emit("        ");
  c.emit($.mapdata);
  c.emit(" \n    </div>\n    <!-- ⟪017163⟫ -->\n    <div class=\"terminal-options\">\n        <!-- ⟪017168⟫ -->\n        \n");
  if (R.bool(!R.bool($.horizon))) {
    c.emit("        <table cellspacing=\"0\" cellpadding=\"0\" style=\"position:relative;border-radius: 3px; border:2px solid rgba(225, 124, 226, 0.2);\">\n        \n");
  } else {
    c.emit("    \n        <table cellspacing=\"0\" cellpadding=\"0\" style=\"position:relative;border-radius: 3px; border:2px solid rgba(82, 64, 139, 0.2);\">\n        \n");
  }
  c.emit("            <tr>\n                <TD colspan=\"2\" class=\"b1\" style=\"width: 120px; height: 24px;\">⟪017169⟫</TD>\n            </tr>\n            <tr class=\"map\" height=\"32\">\n                <td td colspan=\"2\">\n                    <button type=\"button\" class=\"eicon\" data-bgm disabled title=\"⟪017171⟫\" onclick=\"changeBGM(-1);\">⏮️</button>\n                    <button type=\"button\" class=\"eicon\" data-bgm disabled title=\"⟪017172⟫\" onclick=\"$('gamebgm').play();\">▶️</button>\n                    <button type=\"button\" class=\"eicon\" data-bgm disabled title=\"⟪017173⟫\" onclick=\"$('gamebgm').pause();\">⏸️</button>\n                    <button type=\"button\" class=\"eicon\" data-bgm disabled title=\"⟪017174⟫\" onclick=\"changeBGM();\">⏭️</button>\n                </td>\n            </tr>\n            <tr height=\"24\">\n                <TD colspan=\"2\" class=b1>⟪017170⟫</TD>\n            </tr>\n            <tr class=\"map\" height=\"32\">\n                <td colspan=\"2\">\n                    <button type=\"button\" class=\"eicon\" data-bgm disabled title=\"⟪017175⟫\" onclick=\"changeVolume(-0.05);\">⏬</button>\n                    <span id=\"volume_num\">\n");
  $.volume = R.copy((R.bool((R.lookup(c.globals._COOKIE, "volume") != null)) ? (R.num(c.f.filter_var(R.at(c.globals._COOKIE, "volume"), c.constant("FILTER_VALIDATE_FLOAT"))) * R.num(100)) : 20));
  $.v = R.copy((R.bool(($.volume != null)) ? (R.str($.volume) + R.str("%")) : "20%"));
  c.emit($.v);
  c.emit("</span>\n                    <button type=\"button\" class=\"eicon\" data-bgm disabled title=\"⟪017176⟫\" onclick=\"changeVolume(0.05);\">⏫</button>\n                </td>\n            </tr>\n        </table>\n        <!-- ⟪017177⟫ -->\n        \n");
  if (R.bool(!R.bool((R.lookup($.clbpara, "console") != null)))) {
    c.emit("        <!--<div style=\"position:relative; height:100%; width:100%;\">\n        <div class=\"blurtext\">-->\n        <table cellspacing=\"0\" cellpadding=\"0\" style=\"position:relative;\">\n            <tr width=\"120\" height=\"328\" rowspan=\"7\" class=\"map\">\n                <td colspan=\"2\" width=\"120\" height=\"328\" class=\"lockmap\"></td>\n            </tr>\n        </table>\n        \n");
  } else {
    c.emit("        <table cellspacing=\"0\" cellpadding=\"0\" style=\"position:relative;border-radius: 3px; border:2px solid rgba(225, 124, 226, 0.2);\">\n            <tr>\n                <TD colspan=\"2\" class=b1 style=\"width: 120px; height: 24px;\">⟪017178⟫</TD>\n            </tr>\n            <tr class=\"map\" height=\"32\">\n                <td colspan=\"2\">\n                    <span class=\"\n");
    if (R.bool(R.eq(R.at($.gamevars, "api"), 0))) {
      c.emit("red\n");
    } else {
      c.emit("lime\n");
    }
    c.emit("\">");
    c.emit(R.at($.gamevars, "api"));
    c.emit("/");
    c.emit(R.at($.gamevars, "apis"));
    c.emit("</span>\n                </td>\n            </tr>\n            <tr height=\"24\">\n                <TD colspan=\"2\" class=b1>⟪004318⟫</TD>\n            </tr>\n            <tr class=\"map\" height=\"32\">\n                <td colspan=\"2\">\n                    <select id=\"cwth\" name=\"cwth\" style=\"width:72px\" onchange=\"closeDialog($('terminal'));$('mode').value='command';$('command').value='consle_wthchange';postCmd('gamecmd','command.php');\">\n                        \n");
    if (R.bool(c.f.is_array($.wthinfo))) {
      const _loop1Source = $.wthinfo;
      _loop1: for (const _loop1Key of R.keys(_loop1Source)) {
        c.tick();
        $.n = _loop1Key;
        $.wth = R.copy(_loop1Source[_loop1Key]);
        c.emit("                        \n");
        if (R.bool(!R.eq($.n, 18))) {
          c.emit("                        <option value=\"");
          c.emit($.n);
          c.emit("\"\n");
          if (R.bool(R.eq($.weather, $.n))) {
            c.emit(" selected\n");
          }
          c.emit("> ");
          c.emit($.wth);
          c.emit(" </option>\n                        \n");
        }
        c.emit("                        \n");
      }
    }
    c.emit("                    </select>\n                </td>\n            </tr>\n            <tr height=\"24\">\n                <TD colspan=\"2\" class=b1>⟪017179⟫</TD>\n            </tr>\n            <tr class=\"map\" height=\"32\">\n                <td width=\"42\">\n                    <input type=\"button\" value=\"⟪017181⟫\" onclick=\"closeDialog($('terminal'));showModalDialog($('consle_search'));\">\n                </td>\n                <td width=\"42\">\n                    <input type=\"button\" value=\"⟪017182⟫\" onclick=\"closeDialog($('terminal'));$('command').value='consle_radar';postCmd('gamecmd','command.php');this.disabled=true;\">\n                </td>\n            </tr>\n            <tr height=\"24\">\n                <TD colspan=\"2\" class=b1>⟪017180⟫</TD>\n            </tr>\n            <tr class=\"map\" height=\"32\">\n                <td width=\"42\">\n                    <input type=\"button\" value=\"⟪017183⟫\" onclick=\"closeDialog($('terminal'));$('command').value='consle_areactrl1';postCmd('gamecmd','command.php');this.disabled=true;\">\n                </td>\n                <td width=\"42\">\n                    <input type=\"button\" value=\"⟪003357⟫\" onclick=\"closeDialog($('terminal'));$('command').value='consle_areactrl0';postCmd('gamecmd','command.php');this.disabled=true;\">\n                </td>\n            </tr>\n            <tr class=\"map\">\n                <td colspan=\"2\">\n                    \n");
    if (R.bool(!R.bool((R.lookup($.clbpara, "nobutton") != null)))) {
      c.emit("                    <div class=\"dangerbutton\" onclick=\"closeDialog($('terminal'));$('command').value='consle_dbutton';postCmd('gamecmd','command.php');this.disabled=true;\">DON'T PUSH<br>⟪017184⟫</div>\n                    \n");
    } else {
      c.emit("                    <div class=\"lockmap\"><img src=\"img/lock.png\" ></div>\n                    \n");
    }
    c.emit("                </td>\n            </tr>\n        </table>\n        <!--</div>\n        <div class=\"skill_unacquired_hint\">\n            <table class=\"skilltable\">\n                <tr width=\"84\" height=\"318\" rowspan=\"7\" class=\"lockmap\">\n                    <td colspan=\"2\" width=\"72\" height=\"300\" class=\"blurtext\"></td>\n                </tr>\n            </table>\n        </div>\n        </div>-->\n        \n");
  }
  c.emit("    </div>\n</div>\n<button type=\"button\" class=\"terminal-close\" onclick=\"closeDialog(this.closest('dialog'))\">⟪011868⟫</button><img class=\"dialog-background\" src=\"img/profile.gif\" onclick=\"closeDialog($('terminal'))\">\n</dialog>\n\n");
  return 1;
}
