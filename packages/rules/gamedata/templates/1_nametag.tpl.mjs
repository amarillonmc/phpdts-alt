// BUFFALO · gamedata/templates/1_nametag.tpl.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  c.emit("⟪015908⟫<br><br>\n<input type=\"hidden\" name=\"mode\" value=\"item\">\n<input type=\"hidden\" name=\"usemode\" value=\"nametag\">\n<input type=\"hidden\" name=\"ntitm\" value=\"");
  c.emit($.itmn);
  c.emit("\">\n<input type=\"hidden\" id=\"command\" name=\"command\" value=\"menu\">\n<input type=\"radio\" name=\"command\" id=\"menu\" value=\"menu\" checked><a onclick=sl('menu'); href=\"javascript:void(0);\" >⟪000046⟫</a><br><br>\n");
  if (R.bool((R.bool($.weps) && R.bool($.wepe)))) {
    c.emit("<input type=\"radio\" name=\"command\" id=\"wep\" value=\"renwep\"><a onclick=sl('wep'); href=\"javascript:void(0);\" >");
    c.emit($.wep);
    c.emit("/");
    c.emit($.wepe);
    c.emit("/");
    c.emit($.weps);
    c.emit(" </a><br>\n");
  }
  if (R.bool((R.bool($.arbs) && R.bool($.arbe)))) {
    c.emit("<input type=\"radio\" name=\"command\" id=\"arb\" value=\"renarb\"><a onclick=sl('arb'); href=\"javascript:void(0);\" >");
    c.emit($.arb);
    c.emit("/");
    c.emit($.arbe);
    c.emit("/");
    c.emit($.arbs);
    c.emit(" </a><br>\n");
  }
  if (R.bool($.arhs)) {
    c.emit("<input type=\"radio\" name=\"command\" id=\"arh\" value=\"renarh\"><a onclick=sl('arh'); href=\"javascript:void(0);\" >");
    c.emit($.arh);
    c.emit("/");
    c.emit($.arhe);
    c.emit("/");
    c.emit($.arhs);
    c.emit(" </a><br>\n");
  }
  if (R.bool($.aras)) {
    c.emit("<input type=\"radio\" name=\"command\" id=\"ara\" value=\"renara\"><a onclick=sl('ara'); href=\"javascript:void(0);\" >");
    c.emit($.ara);
    c.emit("/");
    c.emit($.arae);
    c.emit("/");
    c.emit($.aras);
    c.emit(" </a><br>\n");
  }
  if (R.bool($.arfs)) {
    c.emit("<input type=\"radio\" name=\"command\" id=\"arf\" value=\"renarf\"><a onclick=sl('arf'); href=\"javascript:void(0);\" >");
    c.emit($.arf);
    c.emit("/");
    c.emit($.arfe);
    c.emit("/");
    c.emit($.arfs);
    c.emit(" </a><br>\n");
  }
  if (R.bool($.arts)) {
    c.emit("<input type=\"radio\" name=\"command\" id=\"art\" value=\"renart\"><a onclick=sl('art'); href=\"javascript:void(0);\" >");
    c.emit($.art);
    c.emit("/");
    c.emit($.arte);
    c.emit("/");
    c.emit($.arts);
    c.emit(" </a><br>\n");
  }
  if (R.bool((R.bool($.itms1) && R.bool((R.bool(!R.eq(c.f.strpos($.itmk1, "Y"), 0, true)) && R.bool(!R.eq(c.f.strpos($.itmk1, "Z"), 0, true))))))) {
    c.emit("<input type=\"radio\" name=\"command\" id=\"itm1\" value=\"renitm1\"><a onclick=sl('itm1'); href=\"javascript:void(0);\" >");
    c.emit($.itm1);
    c.emit("/");
    c.emit($.itme1);
    c.emit("/");
    c.emit($.itms1);
    c.emit(" </a><br>\n");
  }
  if (R.bool((R.bool($.itms2) && R.bool((R.bool(!R.eq(c.f.strpos($.itmk2, "Y"), 0, true)) && R.bool(!R.eq(c.f.strpos($.itmk2, "Z"), 0, true))))))) {
    c.emit("<input type=\"radio\" name=\"command\" id=\"itm2\" value=\"renitm2\"><a onclick=sl('itm2'); href=\"javascript:void(0);\" >");
    c.emit($.itm2);
    c.emit("/");
    c.emit($.itme2);
    c.emit("/");
    c.emit($.itms2);
    c.emit(" </a><br>\n");
  }
  if (R.bool((R.bool($.itms3) && R.bool((R.bool(!R.eq(c.f.strpos($.itmk3, "Y"), 0, true)) && R.bool(!R.eq(c.f.strpos($.itmk3, "Z"), 0, true))))))) {
    c.emit("<input type=\"radio\" name=\"command\" id=\"itm3\" value=\"renitm3\"><a onclick=sl('itm3'); href=\"javascript:void(0);\" >");
    c.emit($.itm3);
    c.emit("/");
    c.emit($.itme3);
    c.emit("/");
    c.emit($.itms3);
    c.emit(" </a><br>\n");
  }
  if (R.bool((R.bool($.itms4) && R.bool((R.bool(!R.eq(c.f.strpos($.itmk4, "Y"), 0, true)) && R.bool(!R.eq(c.f.strpos($.itmk4, "Z"), 0, true))))))) {
    c.emit("<input type=\"radio\" name=\"command\" id=\"itm4\" value=\"renitm4\"><a onclick=sl('itm4'); href=\"javascript:void(0);\" >");
    c.emit($.itm4);
    c.emit("/");
    c.emit($.itme4);
    c.emit("/");
    c.emit($.itms4);
    c.emit(" </a><br>\n");
  }
  if (R.bool((R.bool($.itms5) && R.bool((R.bool(!R.eq(c.f.strpos($.itmk5, "Y"), 0, true)) && R.bool(!R.eq(c.f.strpos($.itmk5, "Z"), 0, true))))))) {
    c.emit("<input type=\"radio\" name=\"command\" id=\"itm5\" value=\"renitm5\"><a onclick=sl('itm5'); href=\"javascript:void(0);\" >");
    c.emit($.itm5);
    c.emit("/");
    c.emit($.itme5);
    c.emit("/");
    c.emit($.itms5);
    c.emit(" </a><br>\n");
  }
  if (R.bool((R.bool($.itms6) && R.bool((R.bool(!R.eq(c.f.strpos($.itmk6, "Y"), 0, true)) && R.bool(!R.eq(c.f.strpos($.itmk6, "Z"), 0, true))))))) {
    c.emit("<input type=\"radio\" name=\"command\" id=\"itm6\" value=\"renitm6\"><a onclick=sl('itm6'); href=\"javascript:void(0);\" >");
    c.emit($.itm6);
    c.emit("/");
    c.emit($.itme6);
    c.emit("/");
    c.emit($.itms6);
    c.emit(" </a><br>\n");
  }
  c.emit("<br><br>\n<input type=\"text\" name=\"rename\" value=\"\"><br>\n<input type=\"button\" class=\"cmdbutton\" id=\"zz\" name=\"submit\" value=\"[Z]⟪015909⟫\" onclick=\"postCmd('gamecmd','command.php');this.disabled=true;\">");
  return 1;
}
