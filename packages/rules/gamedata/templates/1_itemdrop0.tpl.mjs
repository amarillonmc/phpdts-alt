// BUFFALO · gamedata/templates/1_itemdrop0.tpl.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  c.emit("⟪014523⟫<br><br>\n<input type=\"hidden\" name=\"mode\" value=\"itemmain\">\n<input type=\"radio\" name=\"command\" id=\"dropitm0\" value=\"dropitm0\" checked><a onclick=sl(\"dropitm0\"); href=\"javascript:void(0);\" >");
  c.emit($.itm0);
  c.emit("/");
  c.emit($.itme0);
  c.emit("/");
  c.emit($.itms0);
  c.emit("</a><br><br>\n<input type=\"radio\" name=\"command\" id=\"itm1\" value=\"swapitm1\"><a onclick=sl('itm1'); href=\"javascript:void(0);\" >");
  c.emit($.itm1);
  c.emit("/");
  c.emit($.itme1);
  c.emit("/");
  c.emit($.itms1);
  c.emit(" </a><br>\n<input type=\"radio\" name=\"command\" id=\"itm2\" value=\"swapitm2\"><a onclick=sl('itm2'); href=\"javascript:void(0);\" >");
  c.emit($.itm2);
  c.emit("/");
  c.emit($.itme2);
  c.emit("/");
  c.emit($.itms2);
  c.emit(" </a><br>\n<input type=\"radio\" name=\"command\" id=\"itm3\" value=\"swapitm3\"><a onclick=sl('itm3'); href=\"javascript:void(0);\" >");
  c.emit($.itm3);
  c.emit("/");
  c.emit($.itme3);
  c.emit("/");
  c.emit($.itms3);
  c.emit(" </a><br>\n<input type=\"radio\" name=\"command\" id=\"itm4\" value=\"swapitm4\"><a onclick=sl('itm4'); href=\"javascript:void(0);\" >");
  c.emit($.itm4);
  c.emit("/");
  c.emit($.itme4);
  c.emit("/");
  c.emit($.itms4);
  c.emit(" </a><br>\n<input type=\"radio\" name=\"command\" id=\"itm5\" value=\"swapitm5\"><a onclick=sl('itm5'); href=\"javascript:void(0);\" >");
  c.emit($.itm5);
  c.emit("/");
  c.emit($.itme5);
  c.emit("/");
  c.emit($.itms5);
  c.emit(" </a><br>\n<input type=\"radio\" name=\"command\" id=\"itm6\" value=\"swapitm6\"><a onclick=sl('itm6'); href=\"javascript:void(0);\" >");
  c.emit($.itm6);
  c.emit("/");
  c.emit($.itme6);
  c.emit("/");
  c.emit($.itms6);
  c.emit(" </a><br>\n<br><br>\n<input type=\"button\" class=\"cmdbutton\" id=\"zz\" name=\"submit\" value=\"[Z]⟪011851⟫\" onclick=\"postCmd('gamecmd','command.php');this.disabled=true;\">");
  return 1;
}
