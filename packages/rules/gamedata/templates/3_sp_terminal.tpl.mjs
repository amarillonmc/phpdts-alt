// BUFFALO · gamedata/templates/3_sp_terminal.tpl.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  c.emit("<dialog id=\"terminal\">\n    <div class=\"mb-dialog-head\">\n        <span class=\"yellow\">⟪017690⟫</span>\n        <button type=\"button\" class=\"mb-icon-close\" onclick=\"closeDialog($('terminal'));\" aria-label=\"⟪011868⟫\">×</button>\n    </div>\n\n    <div class=\"mb-terminal-bgm\">\n        <div class=\"mb-terminal-bgm__now\">\n            \n");
  if (R.bool(!R.bool(($.bgmname != null)))) {
    c.emit("                \n");
    $.nowbgmid = R.copy((R.bool((R.lookup(c.globals._COOKIE, "nowbgmid") != null)) ? c.f.filter_var(R.at(c.globals._COOKIE, "nowbgmid"), c.constant("FILTER_VALIDATE_INT")) : 0));
    $.bgmname = R.copy((R.lookup(R.lookup($.bgmlist, $.nowbgmid, true), "name", true) ?? ""));
    c.emit("            \n");
  }
  c.emit("            <span class=\"grey\">BGM：～ <span id=\"bgmname\">");
  c.emit($.bgmname);
  c.emit("</span> ～</span>\n        </div>\n        <div class=\"mb-terminal-bgm__controls\">\n            <button type=\"button\" class=\"eicon\" data-bgm disabled onclick=\"changeBGM(-1);\" title=\"⟪017171⟫\">⏮️</button>\n            <button type=\"button\" class=\"eicon\" data-bgm disabled onclick=\"$('gamebgm').play();\" title=\"⟪017172⟫\">▶️</button>\n            <button type=\"button\" class=\"eicon\" data-bgm disabled onclick=\"$('gamebgm').pause();\" title=\"⟪017173⟫\">⏸️</button>\n            <button type=\"button\" class=\"eicon\" data-bgm disabled onclick=\"changeBGM(1);\" title=\"⟪017174⟫\">⏭️</button>\n            <button type=\"button\" class=\"eicon\" data-bgm disabled onclick=\"changeVolume(-0.05);\" title=\"⟪017175⟫\">⏬</button>\n            <span id=\"volume_num\" class=\"mb-vol-readout\">\n");
  $.volume = R.copy((R.bool((R.lookup(c.globals._COOKIE, "volume") != null)) ? (R.num(c.f.filter_var(R.at(c.globals._COOKIE, "volume"), c.constant("FILTER_VALIDATE_FLOAT"))) * R.num(100)) : 20));
  $.v = R.copy((R.bool(($.volume != null)) ? (R.str(c.f.round($.volume)) + R.str("%")) : "20%"));
  c.emit($.v);
  c.emit("</span>\n            <button type=\"button\" class=\"eicon\" data-bgm disabled onclick=\"changeVolume(0.05);\" title=\"⟪017176⟫\">⏫</button>\n        </div>\n    </div>\n\n    \n");
  if (R.bool((R.lookup($.clbpara, "console") != null))) {
    c.emit("    <div class=\"mb-terminal-console\">\n        <div class=\"mb-terminal-console__head\">\n            <span>⟪017691⟫</span>\n            <span>⟪017692⟫<strong class=\"\n");
    if (R.bool(R.eq(R.at($.gamevars, "api"), 0))) {
      c.emit("red\n");
    } else {
      c.emit("lime\n");
    }
    c.emit("\">");
    c.emit(R.at($.gamevars, "api"));
    c.emit("/");
    c.emit(R.at($.gamevars, "apis"));
    c.emit("</strong></span>\n        </div>\n        <div class=\"mb-terminal-console__grid\">\n            <label class=\"mb-console-field\">\n                <span>⟪004318⟫</span>\n                <select id=\"cwth\" name=\"cwth\" onchange=\"closeDialog($('terminal'));$('mode').value='command';$('command').value='consle_wthchange';postCmd('gamecmd','command.php');\">\n                    \n");
    if (R.bool(c.f.is_array($.wthinfo))) {
      const _loop1Source = $.wthinfo;
      _loop1: for (const _loop1Key of R.keys(_loop1Source)) {
        c.tick();
        $.n = _loop1Key;
        $.wth = R.copy(_loop1Source[_loop1Key]);
        c.emit("                    \n");
        if (R.bool(!R.eq($.n, 18))) {
          c.emit("                    <option value=\"");
          c.emit($.n);
          c.emit("\" \n");
          if (R.bool(R.eq($.weather, $.n))) {
            c.emit("selected\n");
          }
          c.emit(">");
          c.emit($.wth);
          c.emit("</option>\n                    \n");
        }
        c.emit("                    \n");
      }
    }
    c.emit("                </select>\n            </label>\n            <div class=\"mb-console-btns\">\n                <input type=\"button\" class=\"cmdbutton\" value=\"⟪017181⟫\" onclick=\"closeDialog($('terminal'));showModalDialog($('consle_search'));\">\n                <input type=\"button\" class=\"cmdbutton\" value=\"⟪017182⟫\" onclick=\"closeDialog($('terminal'));$('command').value='consle_radar';postCmd('gamecmd','command.php');this.disabled=true;\">\n                <input type=\"button\" class=\"cmdbutton\" value=\"⟪017183⟫\" onclick=\"closeDialog($('terminal'));$('command').value='consle_areactrl1';postCmd('gamecmd','command.php');this.disabled=true;\">\n                <input type=\"button\" class=\"cmdbutton\" value=\"⟪003357⟫\" onclick=\"closeDialog($('terminal'));$('command').value='consle_areactrl0';postCmd('gamecmd','command.php');this.disabled=true;\">\n            </div>\n        </div>\n        <div class=\"mb-console-danger\">\n            \n");
    if (R.bool(!R.bool((R.lookup($.clbpara, "nobutton") != null)))) {
      c.emit("            <div class=\"dangerbutton\" onclick=\"closeDialog($('terminal'));$('command').value='consle_dbutton';postCmd('gamecmd','command.php');this.disabled=true;\">DON'T PUSH<br>⟪017184⟫</div>\n            \n");
    } else {
      c.emit("            <div class=\"lockmap\" style=\"padding:10px;\"><img src=\"img/lock.png\" alt=\"locked\"></div>\n            \n");
    }
    c.emit("        </div>\n    </div>\n    \n");
  }
  c.emit("    <div class=\"mb-terminal-map-wrap\">\n        \n");
  $.mapdata = R.copy(c.f.init_mapdata());
  c.emit("        ");
  c.emit($.mapdata);
  c.emit("    </div>\n</dialog>\n");
  return 1;
}
