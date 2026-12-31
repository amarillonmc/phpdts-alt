import {event} from "../../../engine/events.mjs"
// BUFFALO · gamedata/templates/1_itemmix_tips.tpl.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  if (R.bool(R.eq($.itemcmd, "itemmix"))) {
    c.emit("<div class=\"mix-notebook\" data-mb-main-kind=\"notebook\">\n<div class=\"b1\" style=\"height:20px\"><span>⟪015454⟫</span></div>\n<div class=\"b3\" style=\"min-height:380px;display: flex;position:relative;justify-content: center;\">\n<div class=\"mix-pages\" style=\"max-width:700px;max-height:400px;text-align:left;word-break:break-all;overflow:auto;\">\n");
    c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/itemplace.func.php")), $, true, false);
    $.mixhint = R.copy(c.f.init_itemmix_tips());
    c.emit("<form method=\"post\" id=\"maincmd\" name=\"maincmd\">\n<input type=\"hidden\" name=\"itemindex\" id=\"itemindex\" value=\"\">\n");
    c.emit($.mixhint);
    c.emit("</form>\n</div>\n</div>\n</div>\n");
    if (R.bool(!R.bool(!R.bool($.itemindex)))) {
      c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/itemplace.func.php")), $, true, false);
      $.mixhint2 = R.copy(c.f.init_itemmix_tips($.itemindex));
      c.emit("<dialog id=\"itemmix_tips\" style=\"min-width: fit-content; min-height: fit-content;max-width: 400px;max-height: 600px;\">\n<button autofocus type=\"button\" class=\"notebook-close\" onclick=\"closeDialog(this.closest('dialog'))\">⟪011868⟫</button><div id=\"tipsinfo\">\n<div class=\"b3\" style=\"mdisplay: flex;position:relative;justify-content: center;\">\n<div style=\"text-align:left;word-break:break-all;overflow:auto;\">\n");
      c.emit($.mixhint2);
      c.emit("</div>\n</div>\n</div>\n<img class=\"dialog-background\" src=\"img/profile.gif\" onclick=\"closeDialog($('itemmix_tips'));this.disabled=true;\">\n</dialog>\n");
    }
  } else if (R.bool(R.eq($.itemcmd, "elementmix"))) {
    c.emit("<style>\ntable.infotable {\nfloat: left;\nmargin-top: 10px;\nposition:relative;\ntext-align: center;\nborder-radius: 3px; \nborder:2px solid rgba(225, 124, 226, 0.25);\n}\ntable.infotable th {\nwidth: 55px;\ntext-align: center;\nborder:1px solid rgba(225, 124, 226, 0.4);\n}\n</style>\n<div class=\"mix-notebook element-notes\" data-mb-main-kind=\"notebook\">\n<div class=\"b1\" style=\"height:20px\"><span>⟪015455⟫</span></div>\n<div class=\"b3\" style=\"min-height:380px;display: flex;position:relative;justify-content: center;\">\n<div class=\"mix-pages\" style=\"max-width:720px;max-height:400px;text-align:left;word-break:break-all;overflow:auto;\">\n");
    c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/elementmix.func.php")), $, true, false);
    $.smhint = R.copy(c.f.emix_init_elements_info($.pdata));
    if (R.bool(c.f.is_array(R.list(["element0", "element1", "element2", "element3", "element4", "element5"])))) {
      const _loop1Source = R.list(["element0", "element1", "element2", "element3", "element4", "element5"]);
      _loop1: for (const _loop1Key of R.keys(_loop1Source)) {
        c.tick();
        $.ekey = _loop1Key;
        $.enum = R.copy(_loop1Source[_loop1Key]);
        c.emit("<table cellspacing=\"0\" cellpadding=\"0\" class=\"infotable\">\n<tr>\n<TD colspan=\"2\" class=\"b1\" style=\"width: 110px; height: 24px;\">");
        c.emit(R.at($.elements_info, $.ekey));
        c.emit("</TD>\n</tr>\n<tr class=\"map\" height=\"28\">\n<td colspan=\"2\">\n<span class=\"\">");
        c.emit(event("elementStored",{amount:R.int(R.at($.pdata,$.enum))}));
        c.emit("</span>\n</td>\n</tr>\n<tr class=\"map\" height=\"24\">\n<td colspan=\"2\">\n");
        $.domdesc_0 = R.copy(c.f.emix_init_elements_tags($.ekey, "dom", 0, $.pdata));
        c.emit($.domdesc_0);
        c.emit("</td>\n</tr>\n<tr class=\"map\" height=\"24\">\n<td colspan=\"2\">\n");
        $.domdesc_1 = R.copy(c.f.emix_init_elements_tags($.ekey, "dom", 1, $.pdata));
        c.emit($.domdesc_1);
        c.emit("</td>\n</tr>\n<tr class=\"map\" height=\"24\">\n<td>\n");
        $.subdesc_0 = R.copy(c.f.emix_init_elements_tags($.ekey, "sub", 0, $.pdata));
        c.emit($.subdesc_0);
        c.emit("</td>\n<td>\n");
        $.subdesc_1 = R.copy(c.f.emix_init_elements_tags($.ekey, "sub", 1, $.pdata));
        c.emit($.subdesc_1);
        c.emit("</td>\n</tr>\n<tr class=\"map\" height=\"24\">\n<td>\n");
        $.subdesc_2 = R.copy(c.f.emix_init_elements_tags($.ekey, "sub", 2, $.pdata));
        c.emit($.subdesc_2);
        c.emit("</td>\n<td>\n");
        $.subdesc_3 = R.copy(c.f.emix_init_elements_tags($.ekey, "sub", 3, $.pdata));
        c.emit($.subdesc_3);
        c.emit("</td>\n</tr>\n</table>\n");
      }
    }
    c.emit("<div style=\"clear:both; display: block;word-break:break-all;overflow:auto;\">\n<br>\n");
    c.emit($.smhint);
    c.emit("</div>\n</div>\n</div>\n</div>\n");
  }
  return 1;
}
