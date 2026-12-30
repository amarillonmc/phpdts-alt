// BUFFALO · gamedata/templates/1_sp_depot_load.tpl.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  c.emit("<input type=\"hidden\" name=\"mode\" value=\"depot\">\n⟪017032⟫<br>\n⟪017033⟫<br>\n⟪017034⟫<br>\n<br>\n<input type=\"radio\" name=\"command\" id=\"sp_depot\" value=\"sp_depot\" checked><a onclick=sl('menu'); href=\"javascript:void(0);\" onmouseover=\"status=' ';return true;\">⟪000046⟫</a>\n<br><br>\n");
  if (R.bool(c.f.is_array($.saveitem_list))) {
    const _loop1Source = $.saveitem_list;
    _loop1: for (const _loop1Key of R.keys(_loop1Source)) {
      c.tick();
      $.sid = _loop1Key;
      $.siar = R.copy(_loop1Source[_loop1Key]);
      $.depot_para = R.copy(c.f.get_clbpara(R.at($.siar, "itmpara")));
      c.emit("<input type=\"radio\" name=\"command\" id=\"loaditem_");
      c.emit($.sid);
      c.emit("\" value=\"loaditem_");
      c.emit($.sid);
      c.emit("\"><a onclick=\"$('loaditem_");
      c.emit($.sid);
      c.emit("').click();\" href=\"javascript:void(0);\">");
      c.emit(R.at($.siar, "itm"));
      c.emit("/");
      c.emit(R.at($.siar, "itme"));
      c.emit("/");
      c.emit(R.at($.siar, "itms"));
      c.emit("</a>\n");
      if (R.bool(!R.bool(!R.bool(R.lookup($.depot_para, "wheelchair_free_depot"))))) {
        c.emit(" <span class=\"lime\">⟪017035⟫</span>\n");
      }
      c.emit("<br>\n");
    }
  }
  c.emit("<br><br>\n<input type=\"button\" class=\"cmdbutton\" name=\"submit\" id=\"⟪011508⟫\" value=\"⟪011508⟫\" onclick=\"postCmd('gamecmd','command.php');this.disabled=true;\">\n");
  return 1;
}
