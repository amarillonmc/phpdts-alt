// BUFFALO · stat.php · f9b507c
import * as R from "../engine/values.mjs"

export default function run(c, $) {
  c.f.define("CURSCRIPT", "stat");
  c.include("./include/common.inc.php", $, false, true);
  $.k = R.int(R.at(c.globals._GET, "lim"));
  $.result = R.copy($.db.query(("SELECT ip FROM " + R.str($.gtablepre) + "users WHERE lastgame>='" + R.str($.k) + "'")));
  $.cnt = 0;
  _loop1: while (R.bool(($.dat = R.copy($.db.fetch_array($.result))))) {
    c.tick();
    $.data = R.copy(R.at($.dat, "ip"));
    $.i = (R.num(c.f.strlen($.data)) - R.num(1));
    _loop2: while (R.bool((R.bool((R.cmp($.i, 0) >= 0)) && R.bool(!R.eq(R.at($.data, $.i), "."))))) {
      c.tick();
      R.increment(R.slot($, "i"), -1, true);
    }
    if (R.bool((R.cmp($.i, 0) < 0))) {
      c.emit("something wrong..");
    }
    $.data = R.copy(c.f.substr($.data, 0, $.i));
    if (R.bool(!R.bool((R.lookup($.hash, $.data) != null)))) {
      R.child(R.slot($, "hash"), $.data).value = 1;
      R.increment(R.slot($, "cnt"), 1, true);
    }
  }
  c.emit($.cnt);
  return 1;
}
