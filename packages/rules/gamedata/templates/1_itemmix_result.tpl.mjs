// BUFFALO · gamedata/templates/1_itemmix_result.tpl.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  c.emit("<input type=\"hidden\" id=\"mode\" name=\"mode\" value=\"itemmain\">\n<input type=\"hidden\" id=\"command\" name=\"command\" value=\"itemmix\">\n<input type=\"hidden\" id=\"mixmask\" name=\"mixmask\" value=\"");
  c.emit($.mixmask);
  c.emit("\">\n<input type=\"hidden\" id=\"itemselect\" name=\"itemselect\" value=\"999\">\n");
  $.mt0 = "";
  if (R.bool(c.f.is_array($.mix_res))) {
    const _loop1Source = $.mix_res;
    _loop1: for (const _loop1Key of R.keys(_loop1Source)) {
      c.tick();
      $.mi = _loop1Key;
      $.mv = R.copy(_loop1Source[_loop1Key]);
      if (R.bool(!R.eq(R.at($.mv, "type"), $.mt0))) {
        $.mtype = R.copy(R.at($.mix_type, R.at($.mv, "type")));
        c.emit("⟪015452⟫");
        c.emit($.mtype);
        c.emit("⟪015453⟫ <br>\n");
        $.mt0 = R.copy(R.at($.mv, "type"));
      }
      $.mname = R.copy(R.at(R.at($.mv, "result"), "0"));
      c.emit("<input type=\"button\" class=\"cmdbutton\" style=\"width:200\" value=\"");
      c.emit($.mname);
      c.emit("\" onclick=\"$('itemselect').value='");
      c.emit($.mi);
      c.emit("';postCmd('gamecmd','command.php');this.disabled=true;\"><br>\n");
    }
  }
  return 1;
}
