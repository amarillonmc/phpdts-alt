// BUFFALO · gamedata/templates/1_itemoff.tpl.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  c.emit("⟪015456⟫<br><br>\n<input type=\"hidden\" name=\"mode\" value=\"itemmain\">\n<input type=\"radio\" name=\"command\" id=\"menu\" value=\"menu\" checked><a onclick=sl('menu'); href=\"javascript:void(0);\" >⟪000046⟫</a><br><br>\n");
  if (R.bool((R.bool($.weps) && R.bool($.wepe)))) {
    c.emit("<input type=\"radio\" name=\"command\" id=\"wep\" value=\"offwep\"><a onclick=sl('wep'); href=\"javascript:void(0);\" >");
    c.emit($.wep);
    c.emit("/");
    c.emit($.wepe);
    c.emit("/");
    c.emit($.weps);
    c.emit(" </a><br>\n");
  }
  if (R.bool((R.bool($.arbs) && R.bool($.arbe)))) {
    c.emit("<input type=\"radio\" name=\"command\" id=\"arb\" value=\"offarb\"><a onclick=sl('arb'); href=\"javascript:void(0);\" >");
    c.emit($.arb);
    c.emit("/");
    c.emit($.arbe);
    c.emit("/");
    c.emit($.arbs);
    c.emit(" </a><br>\n");
  }
  if (R.bool($.arhs)) {
    c.emit("<input type=\"radio\" name=\"command\" id=\"arh\" value=\"offarh\"><a onclick=sl('arh'); href=\"javascript:void(0);\" >");
    c.emit($.arh);
    c.emit("/");
    c.emit($.arhe);
    c.emit("/");
    c.emit($.arhs);
    c.emit(" </a><br>\n");
  }
  if (R.bool($.aras)) {
    c.emit("<input type=\"radio\" name=\"command\" id=\"ara\" value=\"offara\"><a onclick=sl('ara'); href=\"javascript:void(0);\" >");
    c.emit($.ara);
    c.emit("/");
    c.emit($.arae);
    c.emit("/");
    c.emit($.aras);
    c.emit(" </a><br>\n");
  }
  if (R.bool($.arfs)) {
    c.emit("<input type=\"radio\" name=\"command\" id=\"arf\" value=\"offarf\"><a onclick=sl('arf'); href=\"javascript:void(0);\" >");
    c.emit($.arf);
    c.emit("/");
    c.emit($.arfe);
    c.emit("/");
    c.emit($.arfs);
    c.emit(" </a><br>\n");
  }
  if (R.bool($.arts)) {
    c.emit("<input type=\"radio\" name=\"command\" id=\"art\" value=\"offart\"><a onclick=sl('art'); href=\"javascript:void(0);\" >");
    c.emit($.art);
    c.emit("/");
    c.emit($.arte);
    c.emit("/");
    c.emit($.arts);
    c.emit(" </a><br>\n");
  }
  return 1;
}
