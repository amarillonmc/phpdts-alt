// BUFFALO · gamedata/templates/1_sp_depot_save.tpl.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  c.emit("<input type=\"hidden\" name=\"mode\" value=\"depot\">\n⟪017036⟫<br>\n⟪017037⟫<br>\n⟪017038⟫<br>\n<br>\n<input type=\"radio\" name=\"command\" id=\"sp_depot\" value=\"sp_depot\" checked><a onclick=sl('menu'); href=\"javascript:void(0);\" onmouseover=\"status=' ';return true;\">⟪000046⟫</a>\n<br><br>\n");
  if (R.bool($.itms1)) {
    c.emit("<input type=\"radio\" name=\"command\" id=\"saveitem_1\" value=\"saveitem_1\"><a onclick=\"$('saveitem_1').click();\" href=\"javascript:void(0);\">");
    c.emit($.itm1);
    c.emit("/");
    c.emit($.itme1);
    c.emit("/");
    c.emit($.itms1);
    c.emit("</a><br>\n");
  }
  if (R.bool($.itms2)) {
    c.emit("<input type=\"radio\" name=\"command\" id=\"saveitem_2\" value=\"saveitem_2\"><a onclick=\"$('saveitem_2').click();\" href=\"javascript:void(0);\">");
    c.emit($.itm2);
    c.emit("/");
    c.emit($.itme2);
    c.emit("/");
    c.emit($.itms2);
    c.emit("</a><br>\n");
  }
  if (R.bool($.itms3)) {
    c.emit("<input type=\"radio\" name=\"command\" id=\"saveitem_3\" value=\"saveitem_3\"><a onclick=\"$('saveitem_3').click();\" href=\"javascript:void(0);\">");
    c.emit($.itm3);
    c.emit("/");
    c.emit($.itme3);
    c.emit("/");
    c.emit($.itms3);
    c.emit("</a><br>\n");
  }
  if (R.bool($.itms4)) {
    c.emit("<input type=\"radio\" name=\"command\" id=\"saveitem_4\" value=\"saveitem_4\"><a onclick=\"$('saveitem_4').click();\" href=\"javascript:void(0);\">");
    c.emit($.itm4);
    c.emit("/");
    c.emit($.itme4);
    c.emit("/");
    c.emit($.itms4);
    c.emit("</a><br>\n");
  }
  if (R.bool($.itms5)) {
    c.emit("<input type=\"radio\" name=\"command\" id=\"saveitem_5\" value=\"saveitem_5\"><a onclick=\"$('saveitem_5').click();\" href=\"javascript:void(0);\">");
    c.emit($.itm5);
    c.emit("/");
    c.emit($.itme5);
    c.emit("/");
    c.emit($.itms5);
    c.emit("</a><br>\n");
  }
  if (R.bool($.itms6)) {
    c.emit("<input type=\"radio\" name=\"command\" id=\"saveitem_6\" value=\"saveitem_6\"><a onclick=\"$('saveitem_6').click();\" href=\"javascript:void(0);\">");
    c.emit($.itm6);
    c.emit("/");
    c.emit($.itme6);
    c.emit("/");
    c.emit($.itms6);
    c.emit("</a><br>\n");
  }
  c.emit("<br><br>\n<input type=\"button\" class=\"cmdbutton\" name=\"submit\" id=\"⟪011508⟫\" value=\"⟪011508⟫\" onclick=\"postCmd('gamecmd','command.php');this.disabled=true;\">");
  return 1;
}
