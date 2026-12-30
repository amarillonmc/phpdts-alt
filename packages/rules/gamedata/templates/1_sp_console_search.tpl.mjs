// BUFFALO · gamedata/templates/1_sp_console_search.tpl.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  c.emit("<dialog id=\"consle_search\" style=\"max-width: 90%;max-height: 80%;\">\n    <center>      \n    <span class=\"grey\">⟪016995⟫<br>\n    ⟪017003⟫<br>\n    ⟪017004⟫</span><br><br>\n    <input type=\"radio\" name=\"csc\" id=\"csearch2\" value=\"csearch2\" checked><a onclick=\"sl('csearch2'); $('cstype').style.display='';\">⟪016996⟫/NPC⟪016997⟫</a><br>\n    <input type=\"radio\" name=\"csc\" id=\"csearch0\" value=\"csearch0\"><a onclick=\"sl('csearch0'); $('cstype').style.display='none';\">⟪016998⟫</a><br>\n    <input type=\"radio\" name=\"csc\" id=\"csearch1\" value=\"csearch1\"><a onclick=\"sl('csearch1'); $('cstype').style.display='none';\">⟪016999⟫</a><br>\n    <br><span class=\"grey\">※ ⟪017000⟫/⟪000673⟫/⟪017001⟫/NPC⟪017002⟫<br>\n    ⟪017005⟫</span><br>\n    <select id=\"cstype\" name=\"cstype\" style=\"display;\">\n        \n");
  if (R.bool(c.f.is_array($.typeinfo))) {
    const _loop1Source = $.typeinfo;
    _loop1: for (const _loop1Key of R.keys(_loop1Source)) {
      c.tick();
      $.nt = _loop1Key;
      $.ntnm = R.copy(_loop1Source[_loop1Key]);
      c.emit("            \n");
      if (R.bool(!R.bool(!R.bool($.ntnm)))) {
        c.emit("<option value=\"");
        c.emit($.nt);
        c.emit("\">");
        c.emit($.ntnm);
      }
      c.emit("        \n");
    }
  }
  c.emit("    </select>\n    <input size=\"20\" type=\"text\" name=\"csnm\" list=\"vsnamelist\" maxlength=\"256\"><br>\n    \n");
  c.include(c.f.config("itmlist", $.gamecfg), $, true, false);
  c.emit("    <datalist id=\"vsnamelist\">\n        \n");
  if (R.bool(c.f.is_array($.item_namelist))) {
    const _loop2Source = $.item_namelist;
    _loop2: for (const _loop2Key of R.keys(_loop2Source)) {
      c.tick();
      $.in = R.copy(_loop2Source[_loop2Key]);
      c.emit("            <option value=\"");
      c.emit($.in);
      c.emit("\"></option>\n        \n");
    }
  }
  c.emit("    </datalist>\n    <br><br>\n    <input type=\"button\" class=\"cmdbutton\" name=\"submit\" value=\"⟪017006⟫\" onclick=\"$('command').value='consle_search';postCmd('gamecmd','command.php');this.disabled=true;\">\n    </center>\n<img class=\"dialog-background\" src=\"img/profile.gif\" onclick=\"closeDialog($('consle_search'))\">\n</dialog>");
  return 1;
}
