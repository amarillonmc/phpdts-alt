// BUFFALO · gamedata/templates/1_sp_shop.tpl.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  c.emit("⟪016667⟫<br><br>\n<input type=\"hidden\" name=\"mode\" value=\"special\">\n<input type=\"hidden\" id=\"command\" name=\"command\" value=\"menu\">\n<input type=\"button\" class=\"cmdbutton\" value=\"⟪008570⟫\" onclick=\"$('command').value='menu';postCmd('gamecmd','command.php');this.disabled=true;\">\n<br>\n");
  $.raid_cagedbird_shop = (R.bool(c.f.function_exists("get_current_ruleset_id")) && R.bool(R.eq(c.f.get_current_ruleset_id(), "RAIDCAGEDBIRD", true)));
  if (R.bool((R.bool((R.bool(c.f.function_exists("ending_routes_enabled")) && R.bool(c.f.ending_routes_enabled()))) && R.bool(R.eq($.pgroup, 3))))) {
    c.emit("<input type=\"button\" class=\"cmdbutton\" value=\"⟪011912⟫\" onclick=\"$('command').value='shop30';postCmd('gamecmd','command.php');this.disabled=true;\">\n");
  } else {
    if (R.bool(c.f.is_array(R.dict([
      1, "⟪006464⟫",
      2, "⟦i02725⟧",
      3, R.copy(R.at($.iteminfo, "WP")),
      4, R.copy(R.at($.iteminfo, "WK")),
      5, R.copy(R.at($.iteminfo, "WG")),
      6, R.copy(R.at($.iteminfo, "WC")),
      7, R.copy(R.at($.iteminfo, "WD")),
      8, (R.str(R.at($.iteminfo, "WF")) + R.str("⟪017076⟫")),
      9, "⟦i02732⟧",
      10, "⟦i02733⟧",
      11, "⟪017077⟫",
      20, "⟪017078⟫",
      12, "⟦i02735⟧",
      17, "⟪017079⟫",
      13, "⟪017080⟫",
      14, "⟪017081⟫",
      15, "⟪017082⟫",
      16, "⟪017083⟫",
      18, "⟪017084⟫"
    ])))) {
      const _loop1Source = R.dict([
        1, "⟪006464⟫",
        2, "⟦i02725⟧",
        3, R.copy(R.at($.iteminfo, "WP")),
        4, R.copy(R.at($.iteminfo, "WK")),
        5, R.copy(R.at($.iteminfo, "WG")),
        6, R.copy(R.at($.iteminfo, "WC")),
        7, R.copy(R.at($.iteminfo, "WD")),
        8, (R.str(R.at($.iteminfo, "WF")) + R.str("⟪017076⟫")),
        9, "⟦i02732⟧",
        10, "⟦i02733⟧",
        11, "⟪017077⟫",
        20, "⟪017078⟫",
        12, "⟦i02735⟧",
        17, "⟪017079⟫",
        13, "⟪017080⟫",
        14, "⟪017081⟫",
        15, "⟪017082⟫",
        16, "⟪017083⟫",
        18, "⟪017084⟫"
      ]);
      _loop1: for (const _loop1Key of R.keys(_loop1Source)) {
        c.tick();
        $.sid = _loop1Key;
        $.scmt = R.copy(_loop1Source[_loop1Key]);
        if (R.bool(!R.bool((R.bool($.raid_cagedbird_shop) && R.bool(R.eq($.sid, 16)))))) {
          if (R.bool(R.arithmetic($.sid, "%", 2))) {
            c.emit("<br>\n");
          }
          c.emit("<input type=\"button\" class=\"cmdbutton\" name=\"");
          c.emit($.sid);
          c.emit("\" value=\"");
          c.emit($.scmt);
          c.emit("\" style=\"\n");
          if (R.bool((R.cmp(c.f.mb_strlen($.scmt), 8) > 0))) {
            c.emit("width:140px;\n");
          } else {
            c.emit("width:100px;\n");
          }
          c.emit(" \n");
          if (R.bool(R.eq($.sid, 17))) {
            c.emit("background-image:url(img/backround2.gif) repeat-x\n");
          } else if (R.bool((R.bool((R.bool((R.bool(R.eq($.sid, 13)) || R.bool(R.eq($.sid, 14)))) || R.bool(R.eq($.sid, 15)))) || R.bool(R.eq($.sid, 16))))) {
            c.emit("background-image:url(img/backround3.gif) repeat-x\n");
          } else if (R.bool(R.eq($.sid, 18))) {
            c.emit("background-image:url(img/backround9.gif) repeat-x\n");
          }
          c.emit("\" \nonclick=\"$('command').value='shop");
          c.emit($.sid);
          c.emit("';postCmd('gamecmd','command.php');this.disabled=true;\">\n");
        }
      }
    }
    if (R.bool((R.bool((R.bool(c.f.function_exists("ending_routes_enabled")) && R.bool(c.f.ending_routes_enabled()))) && R.bool(!R.eq($.pgroup, 3))))) {
      c.emit("<input type=\"button\" class=\"cmdbutton\" value=\"⟪017085⟫\" onclick=\"$('command').value='shop19';postCmd('gamecmd','command.php');\">\n");
    }
  }
  return 1;
}
