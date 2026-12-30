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
        c.emit("<div class=\"shoprow\">\n<div class=\"leftbox\">\n<input type=\"button\" class=\"cmdbutton\" value=\"⟪007735⟫\" onclick=\"$('command').value='");
        c.emit($.idsid);
        c.emit("';\n");
        if (R.bool($.buynumflag)) {
          c.emit("$('buynum').value=$('buynum");
          c.emit($.idsid);
          c.emit("').value;\n");
        }
        c.emit("postCmd('gamecmd','command.php');this.disabled=true;\">\n</div>\n<div \n");
        if (R.bool($.buynumflag)) {
          c.emit("style=\"width:185px;\"\n");
        }
        c.emit(">\n");
        c.emit(R.at($.idata, "item_words"));
        c.emit("/");
        c.emit(R.at($.idata, "itmk_words"));
        c.emit("/");
        c.emit(R.at($.idata, "itme"));
        c.emit("/");
        c.emit(R.at($.idata, "itms"));
        if (R.bool(R.at($.idata, "itmsk_words"))) {
          c.emit("/");
          c.emit(R.at($.idata, "itmsk_words"));
        }
        c.emit("/⟪016670⟫:");
        c.emit(R.at($.idata, "price"));
        c.emit("/⟪013147⟫:");
        c.emit(R.at($.idata, "num"));
        c.emit("</div>\n<div class=\"rightbox\">\n");
        if (R.bool($.buynumflag)) {
          c.emit("<input type=\"number\" id=\"buynum");
          c.emit($.idsid);
          c.emit("\" style=\"width:60px\" value=\"1\" min=\"1\" max=\"1000\"><span class=\"inputunit\">⟪007061⟫</span>\n");
        }
        c.emit("</div>\n</div>\t\n");
      }
    }
  }
  return 1;
}
