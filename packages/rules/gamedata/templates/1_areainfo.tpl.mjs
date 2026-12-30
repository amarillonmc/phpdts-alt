// BUFFALO · gamedata/templates/1_areainfo.tpl.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  c.emit("<span class=\"evergreen b\"><b>⟪011814⟫</b></span>\n");
  if (R.bool(c.f.is_array(c.f.range(0, $.areanum)))) {
    const _loop1Source = c.f.range(0, $.areanum);
    _loop1: for (const _loop1Key of R.keys(_loop1Source)) {
      c.tick();
      $.i = R.copy(_loop1Source[_loop1Key]);
      c.emit(R.at($.plsinfo, R.at($.arealist, $.i)));
      c.emit("&nbsp;\n");
    }
  }
  c.emit("<br><span class=\"evergreen b\"><b>⟪011815⟫</b></span>\n");
  $.areadata = R.copy(c.f.movehtm());
  c.emit($.areadata);
  return 1;
}
