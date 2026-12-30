// BUFFALO · getmix.php · f9b507c
import * as R from "../engine/values.mjs"

export default function run(c, $) {
  c.include("./include/common.inc.php", $, false, true);
  $.mixfile = R.copy(c.f.config("mixitem", $.gamecfg));
  c.include($.mixfile, $, true, false);
  $.mixitem = R.record();
  const _loop1Source = $.mixinfo;
  _loop1: for (const _loop1Key of R.keys(_loop1Source)) {
    c.tick();
    $.mix = R.copy(_loop1Source[_loop1Key]);
    if (R.bool((R.bool((R.bool((R.bool((R.bool((R.bool((R.bool(R.eq(R.at(R.at($.mix, "result"), 1), "WP")) || R.bool(R.eq(R.at(R.at($.mix, "result"), 1), "WK")))) || R.bool(R.eq(R.at(R.at($.mix, "result"), 1), "WG")))) || R.bool(R.eq(c.f.substr(R.at(R.at($.mix, "result"), 1), 0, 2), "WC")))) || R.bool(R.eq(R.at(R.at($.mix, "result"), 1), "WD")))) || R.bool(R.eq(R.at(R.at($.mix, "result"), 1), "WF")))) || R.bool(R.eq(R.at(R.at($.mix, "result"), 1), "WJ"))))) {
      c.emit((R.str(R.at(R.at($.mix, "result"), 0)) + R.str("\n")));
      c.emit((R.str(c.f.substr(R.at(R.at($.mix, "result"), 1), 0, 2)) + R.str("\n")));
      c.emit((R.str(R.at(R.at($.mix, "result"), 2)) + R.str("\n")));
      c.emit((R.str(R.at(R.at($.mix, "result"), 3)) + R.str("\n")));
      c.emit((R.str(R.at(R.at($.mix, "result"), 4)) + R.str("\n")));
    }
  }
  return 1;
}
