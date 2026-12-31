// BUFFALO · gamedata/templates/1_itemout.tpl.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  c.emit("⟪015457⟫<br>\n\n<input type=\"hidden\" name=\"mode\" value=\"itemmain\">\n<input type=\"hidden\" name=\"command\" id=\"command\" value=\"menu\">\n<br>\n");
  if (R.bool(c.f.is_array(c.f.array_keys($.itemlist)))) {
    const _loop1Source = c.f.array_keys($.itemlist);
    _loop1: for (const _loop1Key of R.keys(_loop1Source)) {
      c.tick();
      $.iid = R.copy(_loop1Source[_loop1Key]);
      c.emit("<input type=\"button\" class=\"cmdbutton\" name=\"submit\" value=\"⟪010115⟫\" onclick=\"$('command').value='usebagitm_");
      c.emit($.iid);
      c.emit("';postCmd('gamecmd','command.php');this.disabled=true;\"><span class=\"yellow\">");
      c.emit(R.at(R.at($.itemlist, $.iid), "itm"));
      c.emit("</span>/");
      c.emit(R.at(R.at($.itemlist, $.iid), "itme"));
      c.emit("/");
      c.emit(R.at(R.at($.itemlist, $.iid), "itms"));
      const stored=R.at($.itemlist,$.iid);
      c.emit(" · "+c.f.parse_skinfo_desc(stored.itmsk,stored.itmk));
      c.emit("<br>\n");
    }
  }
  c.emit("<br>\n<input type=\"button\" class=\"cmdbutton\" name=\"submit\" value=\"⟪012068⟫\" onclick=\"postCmd('gamecmd','command.php');this.disabled=true;\">");
  return 1;
}
