// BUFFALO · gamedata/templates/1_sp_trapadtsk.tpl.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  c.emit("<input type=\"hidden\" name=\"mode\" value=\"command\">\n<input type=\"hidden\" name=\"command\" value=\"special\">\n<input type=\"hidden\" name=\"sp_cmd\" value=\"sp_trapadtskselected\">\n<input type=\"hidden\" id=\"choice\" name=\"choice\" value=\"menu\">\n⟪017185⟫<br>\n<br>\n");
  if (R.bool(R.eq(c.f.strpos($.itmk1, "T"), 0, true))) {
    c.emit("<input type=\"button\" onclick=\"$('choice').value='1';postCmd('gamecmd','command.php');this.disabled=true;\" value=\"");
    c.emit($.itm1);
    c.emit("/");
    c.emit($.itme1);
    c.emit("/");
    c.emit($.itms1);
    c.emit("\"><br>\n");
  }
  if (R.bool(R.eq(c.f.strpos($.itmk2, "T"), 0, true))) {
    c.emit("<input type=\"button\" onclick=\"$('choice').value='2';postCmd('gamecmd','command.php');this.disabled=true;\" value=\"");
    c.emit($.itm2);
    c.emit("/");
    c.emit($.itme2);
    c.emit("/");
    c.emit($.itms2);
    c.emit("\"><br>\n");
  }
  if (R.bool(R.eq(c.f.strpos($.itmk3, "T"), 0, true))) {
    c.emit("<input type=\"button\" onclick=\"$('choice').value='3';postCmd('gamecmd','command.php');this.disabled=true;\" value=\"");
    c.emit($.itm3);
    c.emit("/");
    c.emit($.itme3);
    c.emit("/");
    c.emit($.itms3);
    c.emit("\"><br>\n");
  }
  if (R.bool(R.eq(c.f.strpos($.itmk4, "T"), 0, true))) {
    c.emit("<input type=\"button\" onclick=\"$('choice').value='4';postCmd('gamecmd','command.php');this.disabled=true;\" value=\"");
    c.emit($.itm4);
    c.emit("/");
    c.emit($.itme4);
    c.emit("/");
    c.emit($.itms4);
    c.emit("\"><br>\n");
  }
  if (R.bool(R.eq(c.f.strpos($.itmk5, "T"), 0, true))) {
    c.emit("<input type=\"button\" onclick=\"$('choice').value='5';postCmd('gamecmd','command.php');this.disabled=true;\" value=\"");
    c.emit($.itm5);
    c.emit("/");
    c.emit($.itme5);
    c.emit("/");
    c.emit($.itms5);
    c.emit("\"><br>\n");
  }
  if (R.bool(R.eq(c.f.strpos($.itmk6, "T"), 0, true))) {
    c.emit("<input type=\"button\" onclick=\"$('choice').value='6';postCmd('gamecmd','command.php');this.disabled=true;\" value=\"");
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
