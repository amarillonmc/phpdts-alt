// BUFFALO · end.php · f9b507c
import * as R from "../engine/values.mjs"

export default function run(c, $) {
  c.f.define("CURSCRIPT", "end");
  c.include("./include/common.inc.php", $, false, true);
  c.include("./include/game.func.php", $, true, true);
  if (R.bool((R.bool(!R.bool($.cuser)) || R.bool(!R.bool($.cpass))))) {
    c.f.gexit(R.at($._ERROR, "no_login"), "/end.php", 7);
  }
  if (R.bool((R.bool(c.f.function_exists("ruleset_ending_page_hook")) && R.bool(c.f.ruleset_ending_page_hook())))) {
    c.exit(null);
  }
  $.result = R.copy($.db.query(("SELECT * FROM " + R.str($.tablepre) + "players WHERE name = '" + R.str($.cuser) + "' AND type = 0")));
  if (R.bool(!R.bool($.db.num_rows($.result)))) {
    c.f.header("Location: index.php");
    c.exit(null);
  }
  $.pdata = R.copy($.db.fetch_array($.result));
  if (R.bool(!R.eq(R.at($.pdata, "pass"), $.cpass))) {
    $.tr = R.copy($.db.query(("SELECT `password` FROM " + R.str($.gtablepre) + "users WHERE username='" + R.str($.cuser) + "'")));
    $.tp = R.copy($.db.fetch_array($.tr));
    $.password = R.copy(R.at($.tp, "password"));
    if (R.bool(R.eq($.password, $.cpass))) {
      $.db.query(("UPDATE " + R.str($.tablepre) + "players SET pass='" + R.str($.password) + "' WHERE name='" + R.str($.cuser) + "'"));
    } else {
      c.f.gexit(R.at($._ERROR, "wrong_pw"), "/end.php", 20);
    }
  }
  if (R.bool((R.bool((R.bool(c.f.race_ai_is($.pdata)) && R.bool(!R.bool(!R.bool($.winner))))) && R.bool(R.eq(c.f.race_account_name($.winner), $.cuser, true))))) {
    $.ai_winner = R.copy($.db.fetch_array($.db.query((R.str((R.str(("SELECT * FROM " + R.str($.tablepre) + "players WHERE name=X'")) + R.str(c.f.bin2hex($.winner)))) + R.str("' AND type=0 LIMIT 1")))));
    if (R.bool((R.bool($.ai_winner) && R.bool(R.eq(c.f.race_account_name($.ai_winner), $.cuser, true))))) {
      $.pdata = R.copy(c.f.fetch_playerdata_by_pid(R.at($.ai_winner, "pid")));
    }
  }
  R.extract($, $.pdata);
  c.f.init_playerdata();
  if (R.bool((R.bool((R.cmp($.hp, 0) <= 0)) || R.bool((R.cmp($.state, 10) >= 0))))) {
    $.result = R.copy($.db.query(("SELECT lastword FROM " + R.str($.gtablepre) + "users WHERE username='" + R.str($.name) + "'")));
    $.motto = R.copy($.db.result($.result, 0));
    $.dtime = R.copy(c.f.date("⟪000154⟫", $.endtime));
    if (R.bool($.bid)) {
      $.result = R.copy($.db.query(("SELECT name FROM " + R.str($.tablepre) + "players WHERE pid='" + R.str($.bid) + "'")));
      if (R.bool($.db.num_rows($.result))) {
        $.kname = R.copy($.db.result($.result, 0));
      }
    }
  }
  if (R.bool((R.bool((R.bool(R.eq(R.at($.udata, "u_templateid"), 1)) && R.bool(!R.bool(c.f.strstr(R.at(c.globals._SERVER, "HTTP_REFERER"), "php"))))) && R.bool(!R.eq(R.at(c.globals._SERVER, "HTTP_REFERER"), ""))))) {
    c.emit(c.f.json_encode(R.dict([
      "page", "end",
      "title", R.copy((R.bool((R.cmp($.hp, 0) <= 0)) ? R.at($.stateinfo, $.state) : R.at($.gwin, $.winmode))),
      "deadInfo", R.copy((R.bool((R.cmp($.hp, 0) <= 0)) ? R.dict([
        "avatar", R.copy($.iconImg),
        "motto", R.copy($.motto),
        "info", R.copy(R.at($.dinfo, $.state)),
        "time", R.copy($.dtime),
        "killer", R.copy((R.bool((R.bool(!R.bool(!R.bool($.kname))) && R.bool((R.cmp($.state, 10) >= 0)))) ? $.kname : null))
      ]) : null)),
      "flag", R.dict(["number", R.copy($.sNo), "killNum", R.copy($.killnum), "winner", R.copy($.winner), "state", R.copy($.state)])
    ])));
  } else {
    c.include(c.f.template("ending"), $, false, false);
  }
  return 1;
}
