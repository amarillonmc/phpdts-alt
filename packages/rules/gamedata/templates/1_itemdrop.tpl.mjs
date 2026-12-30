// BUFFALO · gamedata/templates/1_itemdrop.tpl.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  c.emit("⟪014519⟫<br><br>\n<input type=\"hidden\" name=\"mode\" value=\"itemmain\">\n<input type=\"radio\" name=\"command\" id=\"menu\" value=\"menu\" checked><a onclick=sl('menu'); href=\"javascript:void(0);\" >⟪000046⟫</a>\n");
  if (R.bool((R.bool(R.eq($.club, 20)) && R.bool(!R.eq($.clbstatusa, 1))))) {
    c.emit("<input type=\"checkbox\" id=\"split\"\n    onchange=\"if($('split').checked){$('zz').value='[Z]⟪014521⟫';for (var i=1; i<=6; i++){if($('itm' + i)){$('itm' + i).value = $('itm' + i).value.replace('dropitm','split_itm');}}}else{$('zz').value='[Z]⟪014522⟫';for(var i=1; i<=6; i++){if($('itm' + i)){$('itm' + i).value = $('itm' + i).value.replace('split_itm','dropitm');}}}\"><a\n    onclick=$('split').click(); href=\"javascript:void(0);\">⟪014520⟫</a>\n");
  }
  c.emit("<br><br>\n");
  if (R.bool($.itms1)) {
    c.emit("<input type=\"radio\" name=\"command\" id=\"itm1\" value=\"dropitm1\"><a onclick=sl('itm1'); href=\"javascript:void(0);\" >");
    c.emit($.itm1);
    c.emit("/");
    c.emit($.itme1);
    c.emit("/");
    c.emit($.itms1);
    c.emit(" </a><br>\n");
  }
  if (R.bool($.itms2)) {
    c.emit("<input type=\"radio\" name=\"command\" id=\"itm2\" value=\"dropitm2\"><a onclick=sl('itm2'); href=\"javascript:void(0);\" >");
    c.emit($.itm2);
    c.emit("/");
    c.emit($.itme2);
    c.emit("/");
    c.emit($.itms2);
    c.emit(" </a><br>\n");
  }
  if (R.bool($.itms3)) {
    c.emit("<input type=\"radio\" name=\"command\" id=\"itm3\" value=\"dropitm3\"><a onclick=sl('itm3'); href=\"javascript:void(0);\" >");
    c.emit($.itm3);
    c.emit("/");
    c.emit($.itme3);
    c.emit("/");
    c.emit($.itms3);
    c.emit(" </a><br>\n");
  }
  if (R.bool($.itms4)) {
    c.emit("<input type=\"radio\" name=\"command\" id=\"itm4\" value=\"dropitm4\"><a onclick=sl('itm4'); href=\"javascript:void(0);\" >");
    c.emit($.itm4);
    c.emit("/");
    c.emit($.itme4);
    c.emit("/");
    c.emit($.itms4);
    c.emit(" </a><br>\n");
  }
  if (R.bool($.itms5)) {
    c.emit("<input type=\"radio\" name=\"command\" id=\"itm5\" value=\"dropitm5\"><a onclick=sl('itm5'); href=\"javascript:void(0);\" >");
    c.emit($.itm5);
    c.emit("/");
    c.emit($.itme5);
    c.emit("/");
    c.emit($.itms5);
    c.emit(" </a><br>\n");
  }
  if (R.bool($.itms6)) {
    c.emit("<input type=\"radio\" name=\"command\" id=\"itm6\" value=\"dropitm6\"><a onclick=sl('itm6'); href=\"javascript:void(0);\" >");
    c.emit($.itm6);
    c.emit("/");
    c.emit($.itme6);
    c.emit("/");
    c.emit($.itms6);
    c.emit(" </a><br>\n");
  }
  c.emit("<br><br>\n<input type=\"button\" class=\"cmdbutton\" id=\"zz\" name=\"submit\" value=\"[Z]⟪014522⟫\" onclick=\"postCmd('gamecmd','command.php');this.disabled=true;\">");
  return 1;
}
