// BUFFALO · gamedata/templates/1_poison.tpl.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  c.emit("<input type=\"hidden\" name=\"mode\" value=\"item\">\n<input type=\"hidden\" name=\"usemode\" value=\"poison\">\n<input type=\"hidden\" name=\"itmp\" value=\"");
  c.emit($.itmn);
  c.emit("\">\n<input type=\"hidden\" id=\"command\" name=\"command\" value=\"menu\">\n⟪016544⟫<br>\n<br>\n");
  if (R.bool((R.bool(R.eq(c.f.strpos($.itmk1, "H"), 0, true)) || R.bool(R.eq(c.f.strpos($.itmk1, "P"), 0, true))))) {
    c.emit("<input type=\"button\" onclick=\"$('command').value='itm1';postCmd('gamecmd','command.php');this.disabled=true;\" value=\"");
    c.emit($.itm1);
    c.emit("/");
    c.emit($.itme1);
    c.emit("/");
    c.emit($.itms1);
    c.emit("\"><br>\n");
  }
  if (R.bool((R.bool(R.eq(c.f.strpos($.itmk2, "H"), 0, true)) || R.bool(R.eq(c.f.strpos($.itmk2, "P"), 0, true))))) {
    c.emit("<input type=\"button\" onclick=\"$('command').value='itm2';postCmd('gamecmd','command.php');this.disabled=true;\" value=\"");
    c.emit($.itm2);
    c.emit("/");
    c.emit($.itme2);
    c.emit("/");
    c.emit($.itms2);
    c.emit("\"><br>\n");
  }
  if (R.bool((R.bool(R.eq(c.f.strpos($.itmk3, "H"), 0, true)) || R.bool(R.eq(c.f.strpos($.itmk3, "P"), 0, true))))) {
    c.emit("<input type=\"button\" onclick=\"$('command').value='itm3';postCmd('gamecmd','command.php');this.disabled=true;\" value=\"");
    c.emit($.itm3);
    c.emit("/");
    c.emit($.itme3);
    c.emit("/");
    c.emit($.itms3);
    c.emit("\"><br>\n");
  }
  if (R.bool((R.bool(R.eq(c.f.strpos($.itmk4, "H"), 0, true)) || R.bool(R.eq(c.f.strpos($.itmk4, "P"), 0, true))))) {
    c.emit("<input type=\"button\" onclick=\"$('command').value='itm4';postCmd('gamecmd','command.php');this.disabled=true;\" value=\"");
    c.emit($.itm4);
    c.emit("/");
    c.emit($.itme4);
    c.emit("/");
    c.emit($.itms4);
    c.emit("\"><br>\n");
  }
  if (R.bool((R.bool(R.eq(c.f.strpos($.itmk5, "H"), 0, true)) || R.bool(R.eq(c.f.strpos($.itmk5, "P"), 0, true))))) {
    c.emit("<input type=\"button\" onclick=\"$('command').value='itm5';postCmd('gamecmd','command.php');this.disabled=true;\" value=\"");
    c.emit($.itm5);
    c.emit("/");
    c.emit($.itme5);
    c.emit("/");
    c.emit($.itms5);
    c.emit("\"><br>\n");
  }
  if (R.bool((R.bool(R.eq(c.f.strpos($.itmk6, "H"), 0, true)) || R.bool(R.eq(c.f.strpos($.itmk6, "P"), 0, true))))) {
    c.emit("<input type=\"button\" onclick=\"$('command').value='itm6';postCmd('gamecmd','command.php');this.disabled=true;\" value=\"");
    c.emit($.itm6);
    c.emit("/");
    c.emit($.itme6);
    c.emit("/");
    c.emit($.itms6);
    c.emit("\"><br>\n");
  }
  c.emit("<br>\n<input type=\"button\" class=\"cmdbutton\" onclick=\"postCmd('gamecmd','command.php');this.disabled=true;\" value=\"⟪012068⟫\">");
  return 1;
}
