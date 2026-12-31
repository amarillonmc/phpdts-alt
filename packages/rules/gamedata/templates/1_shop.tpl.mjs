import {stockRow} from "../../../engine/market.mjs"
// BUFFALO · gamedata/templates/1_shop.tpl.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  c.emit("⟪016667⟫<br><br>\n<input type=\"hidden\" name=\"mode\" value=\"shop\">\n<input type=\"hidden\" name=\"shoptype\" value=\"");
  c.emit($.shop);
  c.emit("\">\n<input type=\"hidden\" id=\"command\" name=\"command\" value=\"menu\">\n<input type=\"hidden\" id=\"buynum\" name=\"buynum\" value=\"1\">\n<input type=\"button\" class=\"cmdbutton\" value=\"⟪016668⟫\" onclick=\"$('command').value='menu';postCmd('gamecmd','command.php');this.disabled=true;\">\n&nbsp;\n<input type=\"button\" class=\"cmdbutton\" value=\"⟪016669⟫\" onclick=\"$('command').value='shop';postCmd('gamecmd','command.php');this.disabled=true;\">\n<br><br>\n");
  if (R.bool(c.f.is_array($.itemdata))) {
    const _loop1Source = $.itemdata;
    _loop1: for (const _loop1Key of R.keys(_loop1Source)) {
      c.tick();
      $.idata = R.copy(_loop1Source[_loop1Key]);
      if (R.bool(R.at($.idata, "sid"))) {
        $.idsid = R.copy(R.at($.idata, "sid"));
        $.buynumflag = R.copy((R.bool((R.bool((R.bool((R.bool((R.bool((R.bool((R.bool((R.bool((R.bool(R.eq($.shop, 1)) || R.bool(R.eq($.shop, 2)))) || R.bool(R.eq($.shop, 6)))) || R.bool(R.eq($.shop, 7)))) || R.bool(R.eq($.shop, 8)))) || R.bool(R.eq($.shop, 10)))) || R.bool(R.eq($.shop, 11)))) || R.bool(R.eq($.shop, 12)))) || R.bool(R.eq($.shop, 20)))) ? 1 : 0));
        c.emit(stockRow($.idata,$.buynumflag,"⟪007735⟫"));
      }
    }
  }
  return 1;
}
