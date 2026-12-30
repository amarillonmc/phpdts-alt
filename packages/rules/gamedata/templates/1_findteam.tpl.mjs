// BUFFALO · gamedata/templates/1_findteam.tpl.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  c.emit("⟪011831⟫<br><br>\n<input type=\"hidden\" name=\"mode\" value=\"senditem\">\n<input type=\"hidden\" id=\"command\" name=\"command\" value=\"back\">\n⟪013078⟫<br><input size=\"30\" type=\"text\" name=\"message\" maxlength=\"60\"><br><br>\n<input type=\"button\" class=\"cmdbutton\" id=\"zz\" name=\"back\" value=\"[Z]⟪000046⟫\" onclick=\"postCmd('gamecmd','command.php');\"><br><br>\n");
  if (R.bool($.itms1)) {
    c.emit("⟪013079⟫<input type=\"button\" name=\"itm1\" value=\"");
    c.emit($.itm1);
    c.emit("/");
    c.emit($.itme1);
    c.emit("/");
    c.emit($.itms1);
    c.emit("\" onclick=\"$('command').value='itm1';postCmd('gamecmd','command.php');\"><br>\n");
  }
  if (R.bool($.itms2)) {
    c.emit("⟪013079⟫<input type=\"button\" name=\"itm2\" value=\"");
    c.emit($.itm2);
    c.emit("/");
    c.emit($.itme2);
    c.emit("/");
    c.emit($.itms2);
    c.emit("\" onclick=\"$('command').value='itm2';postCmd('gamecmd','command.php');\"><br>\n");
  }
  if (R.bool($.itms3)) {
    c.emit("⟪013079⟫<input type=\"button\" name=\"itm3\" value=\"");
    c.emit($.itm3);
    c.emit("/");
    c.emit($.itme3);
    c.emit("/");
    c.emit($.itms3);
    c.emit("\" onclick=\"$('command').value='itm3';postCmd('gamecmd','command.php');\"><br>\n");
  }
  if (R.bool($.itms4)) {
    c.emit("⟪013079⟫<input type=\"button\" name=\"itm4\" value=\"");
    c.emit($.itm4);
    c.emit("/");
    c.emit($.itme4);
    c.emit("/");
    c.emit($.itms4);
    c.emit("\" onclick=\"$('command').value='itm4';postCmd('gamecmd','command.php');\"><br>\n");
  }
  if (R.bool($.itms5)) {
    c.emit("⟪013079⟫<input type=\"button\" name=\"itm5\" value=\"");
    c.emit($.itm5);
    c.emit("/");
    c.emit($.itme5);
    c.emit("/");
    c.emit($.itms5);
    c.emit("\" onclick=\"$('command').value='itm5';postCmd('gamecmd','command.php');\"><br>\n");
  }
  if (R.bool($.itms6)) {
    c.emit("⟪013079⟫<input type=\"button\" name=\"itm6\" value=\"");
    c.emit($.itm6);
    c.emit("/");
    c.emit($.itme6);
    c.emit("/");
    c.emit($.itms6);
    c.emit("\" onclick=\"$('command').value='itm6';postCmd('gamecmd','command.php');\"><br>\n");
  }
  return 1;
}
