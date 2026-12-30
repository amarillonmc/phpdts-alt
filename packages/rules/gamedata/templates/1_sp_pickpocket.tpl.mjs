// BUFFALO · gamedata/templates/1_sp_pickpocket.tpl.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  c.emit("⟪017067⟫<br><br>\n<input type=\"hidden\" name=\"mode\" value=\"command\" />\n<input type=\"hidden\" name=\"command\" value=\"special\" />\n<input type=\"hidden\" name=\"sp_cmd\" value=\"sp_pickpocket_selected\" />\n<input type=\"hidden\" id=\"choice\" name=\"choice\" value=\"menu\" />\n");
  if (R.bool($.itms1)) {
    c.emit("⟪017068⟫<input type=\"button\" name=\"itm1\" value=\"");
    c.emit($.itm1);
    c.emit("/");
    c.emit($.itme1);
    c.emit("/");
    c.emit($.itms1);
    c.emit("\" onclick=\"$('choice').value='1';postCmd('gamecmd','command.php');\"><br>\n");
  }
  if (R.bool($.itms2)) {
    c.emit("⟪017068⟫<input type=\"button\" name=\"itm2\" value=\"");
    c.emit($.itm2);
    c.emit("/");
    c.emit($.itme2);
    c.emit("/");
    c.emit($.itms2);
    c.emit("\" onclick=\"$('choice').value='2';postCmd('gamecmd','command.php');\"><br>\n");
  }
  if (R.bool($.itms3)) {
    c.emit("⟪017068⟫<input type=\"button\" name=\"itm3\" value=\"");
    c.emit($.itm3);
    c.emit("/");
    c.emit($.itme3);
    c.emit("/");
    c.emit($.itms3);
    c.emit("\" onclick=\"$('choice').value='3';postCmd('gamecmd','command.php');\"><br>\n");
  }
  if (R.bool($.itms4)) {
    c.emit("⟪017068⟫<input type=\"button\" name=\"itm4\" value=\"");
    c.emit($.itm4);
    c.emit("/");
    c.emit($.itme4);
    c.emit("/");
    c.emit($.itms4);
    c.emit("\" onclick=\"$('choice').value='4';postCmd('gamecmd','command.php');\"><br>\n");
  }
  if (R.bool($.itms5)) {
    c.emit("⟪017068⟫<input type=\"button\" name=\"itm5\" value=\"");
    c.emit($.itm5);
    c.emit("/");
    c.emit($.itme5);
    c.emit("/");
    c.emit($.itms5);
    c.emit("\" onclick=\"$('choice').value='5';postCmd('gamecmd','command.php');\"><br>\n");
  }
  if (R.bool($.itms6)) {
    c.emit("⟪017068⟫<input type=\"button\" name=\"itm6\" value=\"");
    c.emit($.itm6);
    c.emit("/");
    c.emit($.itme6);
    c.emit("/");
    c.emit($.itms6);
    c.emit("\" onclick=\"$('choice').value='6';postCmd('gamecmd','command.php');\"><br>\n");
  }
  c.emit("<input type=\"button\" class=\"cmdbutton\" id=\"zz\" name=\"back\" value=\"[Z]⟪000046⟫\" onclick=\"postCmd('gamecmd','command.php');this.disabled=true;\"><br><br> ");
  return 1;
}
