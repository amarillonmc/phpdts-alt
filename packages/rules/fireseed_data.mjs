// BUFFALO · fireseed_data.php · f9b507c
import * as R from "../engine/values.mjs"

export default function run(c, $) {
  c.declare("fireseed_data_error", function rule_fireseed_data_error(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["message","status_code"]);
    c.f.http_response_code($.status_code);
    c.emit(c.f.json_encode(R.dict(["error", R.copy($.message)]), c.constant("JSON_UNESCAPED_UNICODE")));
    c.exit(null);
    return null;
  });
  c.f.define("CURSCRIPT", "fireseed_data");
  c.include("./include/common.inc.php", $, false, true);
  c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game.func.php")), $, true, false);
  c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/club22.func.php")), $, true, false);
  c.f.header("Content-Type: application/json; charset=utf-8");
  if (R.bool((R.bool((R.bool((R.bool(!R.bool(c.f.is_string($.cuser))) || R.bool(!R.bool(c.f.is_string($.cpass))))) || R.bool(R.eq($.cuser, "", true)))) || R.bool(R.eq($.cpass, "", true))))) {
    c.f.fireseed_data_error("Not logged in", 401);
  }
  $.pdata = R.copy(c.f.fetch_playerdata_by_name($.cuser));
  if (R.bool(!R.bool($.pdata))) {
    c.f.fireseed_data_error("Player data not found", 404);
  }
  if (R.bool((R.bool((R.bool(!R.bool((R.lookup($.pdata, "pass") != null))) || R.bool(!R.bool(c.f.is_string(R.at($.pdata, "pass")))))) || R.bool(!R.bool(c.f.hash_equals(R.at($.pdata, "pass"), $.cpass)))))) {
    if (R.bool((R.bool((R.bool((R.bool(!R.bool($.udata)) || R.bool(!R.bool((R.lookup($.udata, "password") != null))))) || R.bool(!R.bool(c.f.is_string(R.at($.udata, "password")))))) || R.bool(!R.bool(c.f.hash_equals(R.at($.udata, "password"), $.cpass)))))) {
      c.f.fireseed_data_error("Wrong password", 403);
    }
    $.pid = R.copy(c.f.intval(R.at($.pdata, "pid")));
    $.password = R.copy(R.at($.udata, "password"));
    $.db.query(("UPDATE " + R.str($.tablepre) + "players SET pass='" + R.str($.password) + "' WHERE pid='" + R.str($.pid) + "'"));
    R.child(R.slot($, "pdata"), "pass").value = R.copy($.password);
  }
  if (R.bool(!R.eq(R.at($.pdata, "club"), 22))) {
    c.f.fireseed_data_error("Not a Fireseed Singer", 403);
  }
  $.fireseed_realtime_data = R.record();
  if (R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.pdata, "clbpara", true), "fireseed"))))) {
    const _loop1Source = R.at(R.at($.pdata, "clbpara"), "fireseed");
    _loop1: for (const _loop1Key of R.keys(_loop1Source)) {
      c.tick();
      $.fs_id = _loop1Key;
      $.fs_data = R.copy(_loop1Source[_loop1Key]);
      $.realtime_data = R.copy(c.f.getfireseedrealtimedata($.fs_id));
      if (R.bool($.realtime_data)) {
        R.child(R.slot($, "fireseed_realtime_data"), $.fs_id).value = R.dict([
          "level", R.copy(R.at($.fs_data, "level")),
          "mode", R.copy(R.at($.fs_data, "mode")),
          "horizon", R.copy((R.bool((R.lookup($.fs_data, "horizon") != null)) ? R.at($.fs_data, "horizon") : 0)),
          "items", R.copy((R.bool((R.lookup($.fs_data, "items") != null)) ? R.at($.fs_data, "items") : R.record())),
          "recruited_time", R.copy((R.bool((R.lookup($.fs_data, "recruited_time") != null)) ? R.at($.fs_data, "recruited_time") : 0)),
          "pose", R.copy((R.bool((R.lookup($.fs_data, "pose") != null)) ? R.at($.fs_data, "pose") : null)),
          "name", R.copy(R.at($.realtime_data, "name")),
          "icon", R.copy(R.at($.realtime_data, "icon")),
          "hp", R.copy(R.at($.realtime_data, "hp")),
          "mhp", R.copy(R.at($.realtime_data, "mhp")),
          "sp", R.copy(R.at($.realtime_data, "sp")),
          "msp", R.copy(R.at($.realtime_data, "msp")),
          "att", R.copy(R.at($.realtime_data, "att")),
          "def", R.copy(R.at($.realtime_data, "def")),
          "pls", R.copy(R.at($.realtime_data, "pls")),
          "wep", R.copy(R.at($.realtime_data, "wep")),
          "wepk", R.copy(R.at($.realtime_data, "wepk")),
          "wepe", R.copy(R.at($.realtime_data, "wepe")),
          "weps", R.copy(R.at($.realtime_data, "weps")),
          "wepsk", R.copy(R.at($.realtime_data, "wepsk")),
          "arb", R.copy(R.at($.realtime_data, "arb")),
          "arbk", R.copy(R.at($.realtime_data, "arbk")),
          "arbe", R.copy(R.at($.realtime_data, "arbe")),
          "arbs", R.copy(R.at($.realtime_data, "arbs")),
          "arbsk", R.copy(R.at($.realtime_data, "arbsk")),
          "skills", R.copy((R.bool((R.bool((R.lookup(R.lookup($.realtime_data, "clbpara", true), "skill") != null)) && R.bool(c.f.is_array(R.at(R.at($.realtime_data, "clbpara"), "skill"))))) ? R.at(R.at($.realtime_data, "clbpara"), "skill") : R.record())),
          "alive", true
        ]);
      } else {
        R.child(R.slot($, "fireseed_realtime_data"), $.fs_id).value = R.dict([
          "level", R.copy(R.at($.fs_data, "level")),
          "mode", R.copy(R.at($.fs_data, "mode")),
          "horizon", R.copy((R.bool((R.lookup($.fs_data, "horizon") != null)) ? R.at($.fs_data, "horizon") : 0)),
          "items", R.copy((R.bool((R.lookup($.fs_data, "items") != null)) ? R.at($.fs_data, "items") : R.record())),
          "recruited_time", R.copy((R.bool((R.lookup($.fs_data, "recruited_time") != null)) ? R.at($.fs_data, "recruited_time") : 0)),
          "pose", R.copy((R.bool((R.lookup($.fs_data, "pose") != null)) ? R.at($.fs_data, "pose") : null)),
          "name", "⟪000161⟫",
          "icon", "",
          "hp", 0,
          "mhp", 0,
          "sp", 0,
          "msp", 0,
          "att", 0,
          "def", 0,
          "pls", 254,
          "alive", false
        ]);
      }
    }
  }
  c.emit(c.f.json_encode($.fireseed_realtime_data, c.constant("JSON_UNESCAPED_UNICODE")));
  return 1;
}
