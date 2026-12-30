// BUFFALO · gamedata/templates/1_sp_poison.tpl.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  c.emit("⟪017069⟫<br>\n\n<input type=\"hidden\" name=\"mode\" value=\"special\">\n<input type=\"radio\" name=\"command\" id=\"menu\" value=\"menu\" checked><a onclick=sl('menu'); href=\"javascript:void(0);\" >⟪000046⟫</a><br><br>\n");
  if (R.bool((R.bool($.itms1) && R.bool((R.bool(R.eq(c.f.strpos($.itmk1, "P"), 0, true)) || R.bool(R.eq(c.f.strpos($.itmk1, "H"), 0, true))))))) {
    c.emit("<input type=\"radio\" name=\"command\" id=\"chkp1\" value=\"chkp1\"><a onclick=sl('chkp1'); href=\"javascript:void(0);\" >");
    c.emit($.itm1);
    c.emit(" </a><br>\n");
  }
  if (R.bool((R.bool($.itms2) && R.bool((R.bool(R.eq(c.f.strpos($.itmk2, "P"), 0, true)) || R.bool(R.eq(c.f.strpos($.itmk2, "H"), 0, true))))))) {
    c.emit("<input type=\"radio\" name=\"command\" id=\"chkp2\" value=\"chkp2\"><a onclick=sl('chkp2'); href=\"javascript:void(0);\" >");
    c.emit($.itm2);
    c.emit(" </a><br>\n");
  }
  if (R.bool((R.bool($.itms3) && R.bool((R.bool(R.eq(c.f.strpos($.itmk3, "P"), 0, true)) || R.bool(R.eq(c.f.strpos($.itmk3, "H"), 0, true))))))) {
    c.emit("<input type=\"radio\" name=\"command\" id=\"chkp3\" value=\"chkp3\"><a onclick=sl('chkp3'); href=\"javascript:void(0);\" >");
    c.emit($.itm3);
    c.emit(" </a><br>\n");
  }
  if (R.bool((R.bool($.itms4) && R.bool((R.bool(R.eq(c.f.strpos($.itmk4, "P"), 0, true)) || R.bool(R.eq(c.f.strpos($.itmk4, "H"), 0, true))))))) {
    c.emit("<input type=\"radio\" name=\"command\" id=\"chkp4\" value=\"chkp4\"><a onclick=sl('chkp4'); href=\"javascript:void(0);\" >");
    c.emit($.itm4);
    c.emit(" </a><br>\n");
  }
  if (R.bool((R.bool($.itms5) && R.bool((R.bool(R.eq(c.f.strpos($.itmk5, "P"), 0, true)) || R.bool(R.eq(c.f.strpos($.itmk5, "H"), 0, true))))))) {
    c.emit("<input type=\"radio\" name=\"command\" id=\"chkp5\" value=\"chkp5\"><a onclick=sl('chkp5'); href=\"javascript:void(0);\" >");
    c.emit($.itm5);
    c.emit(" </a><br>\n");
  }
  if (R.bool((R.bool($.itms6) && R.bool((R.bool(R.eq(c.f.strpos($.itmk6, "P"), 0, true)) || R.bool(R.eq(c.f.strpos($.itmk6, "H"), 0, true))))))) {
    c.emit("<input type=\"radio\" name=\"command\" id=\"chkp6\" value=\"chkp6\"><a onclick=sl('chkp6'); href=\"javascript:void(0);\" >");
    c.emit($.itm6);
    c.emit(" </a><br>\n");
  }
  c.emit("<br><br>\n\n<input type=\"button\" class=\"cmdbutton\" name=\"submit\" value=\"⟪011508⟫\" onclick=\"postCmd('gamecmd','command.php');this.disabled=true;\">");
  return 1;
}
