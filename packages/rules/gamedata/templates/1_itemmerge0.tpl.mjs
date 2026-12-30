// BUFFALO · gamedata/templates/1_itemmerge0.tpl.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  c.emit("<input type=\"hidden\" name=\"mode\" value=\"itemmain\">\n<input type=\"hidden\" name=\"command\" value=\"itemmerge\">\n<input type=\"hidden\" name=\"merge1\" value=\"0\">\n<input type=\"hidden\" id=\"merge2\" name=\"merge2\" value=\"n\">\n<br>\n⟪015448⟫ <span class=\"yellow\">");
  c.emit($.itm0);
  c.emit("</span>⟪015449⟫\n<br><br>\n");
  if (R.bool(c.f.in_array(1, $.sameitem))) {
    c.emit("<input type=\"button\" id=\"itm1\" value=\"");
    c.emit($.itm1);
    c.emit("/");
    c.emit($.itme1);
    c.emit("/");
    c.emit($.itms1);
    c.emit("\" onclick=\"$('merge2').value='1';postCmd('gamecmd','command.php');return false;\"><br> \n");
  }
  if (R.bool(c.f.in_array(2, $.sameitem))) {
    c.emit("<input type=\"button\" id=\"itm2\" value=\"");
    c.emit($.itm2);
    c.emit("/");
    c.emit($.itme2);
    c.emit("/");
    c.emit($.itms2);
    c.emit("\" onclick=\"$('merge2').value='2';postCmd('gamecmd','command.php');return false;\"><br> \n");
  }
  if (R.bool(c.f.in_array(3, $.sameitem))) {
    c.emit("<input type=\"button\" id=\"itm3\" value=\"");
    c.emit($.itm3);
    c.emit("/");
    c.emit($.itme3);
    c.emit("/");
    c.emit($.itms3);
    c.emit("\" onclick=\"$('merge2').value='3';postCmd('gamecmd','command.php');return false;\"><br> \n");
  }
  if (R.bool(c.f.in_array(4, $.sameitem))) {
    c.emit("<input type=\"button\" id=\"itm4\" value=\"");
    c.emit($.itm4);
    c.emit("/");
    c.emit($.itme4);
    c.emit("/");
    c.emit($.itms4);
    c.emit("\" onclick=\"$('merge2').value='4';postCmd('gamecmd','command.php');return false;\"><br> \n");
  }
  if (R.bool(c.f.in_array(5, $.sameitem))) {
    c.emit("<input type=\"button\" id=\"itm5\" value=\"");
    c.emit($.itm5);
    c.emit("/");
    c.emit($.itme5);
    c.emit("/");
    c.emit($.itms5);
    c.emit("\" onclick=\"$('merge2').value='5';postCmd('gamecmd','command.php');return false;\"><br> \n");
  }
  if (R.bool(c.f.in_array(6, $.sameitem))) {
    c.emit("<input type=\"button\" id=\"itm6\" value=\"");
    c.emit($.itm6);
    c.emit("/");
    c.emit($.itme6);
    c.emit("/");
    c.emit($.itms6);
    c.emit("\" onclick=\"$('merge2').value='6';postCmd('gamecmd','command.php');return false;\"><br> \n");
  }
  c.emit("<br>\n<input type=\"button\" class=\"cmdbutton\" id=\"x\" name=\"no\" value=\"[X]⟪015450⟫\" onclick=\"postCmd('gamecmd','command.php');return false;\">");
  return 1;
}
