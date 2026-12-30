// BUFFALO · build.php · f9b507c
import * as R from "../engine/values.mjs"

export default function run(c, $) {
  c.f.define("CURSCRIPT", "build");
  c.include("./include/common.inc.php", $, false, true);
  c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/build/account.php")), $, true, true);
  if (R.bool((R.lookup(c.globals._GET, "city_img") != null))) {
    c.f.ob_clean();
    $.target_uid = R.copy((R.bool((R.lookup(c.globals._GET, "uid") != null)) ? R.int(R.at(c.globals._GET, "uid")) : R.int((R.lookup($.udata, "uid", true) ?? 0))));
    if (R.bool((R.cmp($.target_uid, 0) <= 0))) {
      c.f.http_response_code(404);
      c.exit(null);
    }
    c.f.build_ensure_storage();
    $.file = R.copy(c.f.build_city_cache_file($.target_uid));
    if (R.bool(!R.bool(c.f.is_file($.file)))) {
      $.row = R.copy($.db.fetch_array($.db.query((R.str(("SELECT uid,citydata FROM " + R.str($.gtablepre) + "users WHERE uid=")) + R.str($.target_uid)))));
      if (R.bool(!R.bool($.row))) {
        c.f.http_response_code(404);
        c.exit(null);
      }
      $.st = R.copy(c.f.build_load_account((R.lookup($.row, "citydata", true) ?? ""), $.now));
      $.png = R.copy(c.f.build_render_city_png($.st, $.target_uid, true));
      c.f.header("Content-Type: image/png");
      c.f.header("Cache-Control: public, max-age=3600");
      c.emit($.png);
      c.exit(null);
    }
    c.f.header("Content-Type: image/png");
    c.f.header("Cache-Control: public, max-age=86400");
    c.f.readfile($.file);
    c.exit(null);
  }
  if (R.bool((R.bool((R.bool((R.bool(!R.bool($.cuser)) || R.bool(!R.bool($.cpass)))) || R.bool(!R.bool($.udata)))) || R.bool(!R.bool(c.f.hash_equals(R.str(R.at($.udata, "password")), R.str($.cpass))))))) {
    if (R.bool(R.eq((R.lookup(c.globals._SERVER, "REQUEST_METHOD", true) ?? ""), "POST", true))) {
      c.f.ob_clean();
      c.f.http_response_code(401);
      c.f.header("Content-Type: application/json; charset=utf-8");
      c.emit(c.f.build_json(R.dict(["error", "⟪000078⟫"])));
      c.exit(null);
    }
    c.f.gexit(R.at($._ERROR, "no_login"), "/build.php", 40);
  }
  $.build_csrf = R.copy(c.f.hash_hmac("sha256", (R.str("build:") + R.str(R.at($.udata, "uid"))), R.str($.cpass)));
  if (R.bool(R.eq((R.lookup(c.globals._SERVER, "REQUEST_METHOD", true) ?? ""), "POST", true))) {
    c.f.header("Content-Type: application/json; charset=utf-8");
    c.f.header("Cache-Control: no-store");
    c.f.ob_clean();
    try {
      $.raw = R.copy(c.f.file_get_contents("php://input", false, null, 0, 32769));
      if (R.bool((R.cmp(c.f.strlen($.raw), 32768) > 0))) {
        throw c.create("InvalidArgumentException", ["⟪000079⟫"]);
      }
      $.input = R.copy(c.f.json_decode($.raw, true));
      if (R.bool((R.bool((R.bool((R.bool(!R.bool(c.f.is_array($.input))) || R.bool(!R.bool((R.lookup($.input, "csrf") != null))))) || R.bool(!R.bool(c.f.is_string(R.at($.input, "csrf")))))) || R.bool(!R.bool(c.f.hash_equals($.build_csrf, R.at($.input, "csrf"))))))) {
        throw c.create("InvalidArgumentException", ["⟪000080⟫"]);
      }
      c.f.build_ensure_storage();
      c.emit(c.f.build_json(R.dict(["state", R.copy(c.f.build_request($.input, $.now))])));
    } catch (_error) {
      if (c.catches(_error, "InvalidArgumentException")) {
        $.e = _error;
        c.f.http_response_code(409);
        c.emit(c.f.build_json(R.dict(["error", R.copy($.e.getMessage())])));
      } else if (c.catches(_error, "Throwable")) {
        $.e = _error;
        c.f.error_log((R.str("BUILD: ") + R.str($.e.getMessage())));
        c.f.http_response_code(503);
        c.emit(c.f.build_json(R.dict(["error", "⟪000081⟫"])));
      } else throw _error;
    }
    c.exit(null);
  }
  c.f.build_ensure_storage();
  $.build_state = R.copy(c.f.build_request(R.dict(["action", "status"]), $.now));
  $.build_boot = R.copy(c.f.build_bootstrap($.build_state, $.build_csrf));
  c.include(c.f.template("build"), $, false, false);
  c.f.ob_end_flush();
  return 1;
}
