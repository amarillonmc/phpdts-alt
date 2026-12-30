// BUFFALO · gambling.php · f9b507c
import * as R from "../engine/values.mjs"

export default function run(c, $) {
  c.f.define("CURSCRIPT", "gambling");
  c.include("./include/common.inc.php", $, false, true);
  $.gbinfo = "";
  if (R.bool((R.bool(!R.bool($.cuser)) || R.bool(!R.bool($.cpass))))) {
    R.modify(R.slot($, "gbinfo"), ".", R.at($._ERROR, "no_login"));
  } else if (R.bool((R.cmp($.gamestate, 20) < 0))) {
    R.modify(R.slot($, "gbinfo"), ".", R.at($._ERROR, "no_start"));
  } else if (R.bool((R.cmp($.gamestate, 30) < 0))) {
    R.modify(R.slot($, "gbinfo"), ".", "⟪000162⟫");
  } else {
    $.result = R.copy($.db.query(("SELECT * FROM " + R.str($.gtablepre) + "users WHERE username='" + R.str($.cuser) + "'")));
    if (R.bool(!R.bool($.db.num_rows($.result)))) {
      R.modify(R.slot($, "gbinfo"), ".", R.at($._ERROR, "login_check"));
    }
    $.udata = R.copy($.db.fetch_array($.result));
    if (R.bool(!R.eq(R.at($.udata, "password"), $.cpass))) {
      R.modify(R.slot($, "gbinfo"), ".", R.at($._ERROR, "wrong_pw"));
    }
    if (R.bool((R.cmp(R.at($.udata, "groupid"), 0) <= 0))) {
      R.modify(R.slot($, "gbinfo"), ".", R.at($._ERROR, "user_ban"));
    }
  }
  c.include(c.f.template("alivelist"), $, false, false);
  R.child(R.child(R.slot($, "alivedata"), "innerHTML"), "alivelist").value = R.copy(c.f.ob_get_contents());
  if (R.bool(($.error != null))) {
    R.child(R.child(R.slot($, "alivedata"), "innerHTML"), "error").value = R.copy($.error);
  }
  c.f.ob_clean();
  $.jgamedata = R.copy(c.f.compatible_json_encode($.alivedata));
  c.emit($.jgamedata);
  c.f.ob_end_flush();
  return 1;
}
