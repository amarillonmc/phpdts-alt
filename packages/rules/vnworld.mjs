// BUFFALO · vnworld.php · f9b507c
import * as R from "../engine/values.mjs"

export default function run(c, $) {
  c.f.define("CURSCRIPT", "vnworld");
  c.include("./include/common.inc.php", $, false, true);
  c.include("./include/game/itemplace.func.php", $, false, true);
  c.include(c.f.config("vnworld", $.gamecfg), $, false, true);
  if (R.bool((R.bool(!R.bool($.cuser)) || R.bool(!R.bool($.cpass))))) {
    c.f.gexit(R.at($._ERROR, "no_login"), "/vnworld.php", 10);
  }
  $.result = R.copy($.db.query(("SELECT * FROM " + R.str($.gtablepre) + "users WHERE username='" + R.str($.cuser) + "'")));
  if (R.bool(!R.bool($.db.num_rows($.result)))) {
    c.f.gexit(R.at($._ERROR, "login_check"), "/vnworld.php", 13);
  }
  $.udata = R.copy($.db.fetch_array($.result));
  if (R.bool(!R.eq(R.at($.udata, "password"), $.cpass))) {
    c.f.gexit(R.at($._ERROR, "wrong_pw"), "/vnworld.php", 15);
  }
  if (R.bool((R.cmp(R.at($.udata, "groupid"), 0) <= 0))) {
    c.f.gexit(R.at($._ERROR, "user_ban"), "/vnworld.php", 16);
  }
  $.vtips = R.copy((R.bool((R.lookup(c.globals._GET, "vtips") != null)) ? R.at($.check_infos, R.at(c.globals._GET, "vtips")) : ""));
  if (R.bool(!R.bool(($.vnmode != null)))) {
    $.vnmode = "none";
  }
  R.alias(R.slot($, "gamefounder"), R.slot(c.globals, "gamefounder"));
  if (R.bool(R.eq($.vnmode, "none"))) {
    c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/vnworld/vnmix.func.php")), $, true, false);
    $.carr = R.copy(c.f.get_queue_vnmix_list());
    if (R.bool(!R.bool(!R.bool($.carr)))) {
      const _loop1Source = $.carr;
      _loop1: for (const _loop1Key of R.keys(_loop1Source)) {
        c.tick();
        $.cid = _loop1Key;
        $.cinfo = R.copy(_loop1Source[_loop1Key]);
        R.child(R.slot($, "carr"), $.cid).value = R.copy(c.f.parse_queue_vnmix_info($.cinfo));
        _loop2: for (($.i = 0); R.bool(((R.cmp($.i, 5) < 0))); R.increment(R.slot($, "i"), 1, true)) {
          c.tick();
          if (R.bool(!R.bool(R.lookup(R.lookup($.carr, $.cid, true), (R.str("stf") + R.str($.i)))))) {
            R.child(R.child(R.slot($, "carr"), $.cid), (R.str("stf") + R.str($.i))).value = "<span class='grey'>-</span>";
          }
        }
      }
    }
    c.include(c.f.template("vnworld"), $, false, false);
  }
  return 1;
}
