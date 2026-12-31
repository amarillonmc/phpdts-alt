// BUFFALO · fcg.php · f9b507c
import * as R from "../engine/values.mjs"

export default function run(c, $) {
  c.f.define("CURSCRIPT", "fcg");
  c.include("./include/common.inc.php", $, false, true);
  c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/fcg/account.php")), $, true, true);
  c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/fcg/presentation.php")), $, true, true);
  if (R.bool((R.bool((R.bool((R.bool(!R.bool($.cuser)) || R.bool(!R.bool($.cpass)))) || R.bool(!R.bool($.udata)))) || R.bool(!R.bool(c.f.hash_equals(R.str(R.at($.udata, "password")), R.str($.cpass))))))) {
    if (R.bool(R.eq(R.at(c.globals._SERVER, "REQUEST_METHOD"), "POST", true))) {
      c.f.ob_clean();
      c.f.http_response_code(401);
      c.f.header("Content-Type: application/json; charset=utf-8");
      c.emit(c.f.fcg_json(R.dict(["error", "⟪000158⟫"])));
      c.exit(null);
    }
    c.f.gexit(R.at($._ERROR, "no_login"), "/fcg.php", 9);
  }
  $.fcg_csrf = R.copy(c.f.hash_hmac("sha256", (R.str("fcg:") + R.str(R.at($.udata, "uid"))), R.str($.cpass)));
  if (R.bool(R.eq(R.at(c.globals._SERVER, "REQUEST_METHOD"), "POST", true))) {
    c.f.header("Content-Type: application/json; charset=utf-8");
    c.f.header("Cache-Control: no-store");
    c.f.ob_clean();
    try {
      $.raw = R.copy(c.f.file_get_contents("php://input", false, null, 0, 32769));
      if (R.bool((R.cmp(c.f.strlen($.raw), 32768) > 0))) {
        throw c.create("InvalidArgumentException", ["⟪000079⟫"]);
      }
      $.input = R.copy(c.f.json_decode($.raw, true));
      if (R.bool((R.bool((R.bool((R.bool(!R.bool(c.f.is_array($.input))) || R.bool(!R.bool((R.lookup($.input, "csrf") != null))))) || R.bool(!R.bool(c.f.is_string(R.at($.input, "csrf")))))) || R.bool(!R.bool(c.f.hash_equals($.fcg_csrf, R.at($.input, "csrf"))))))) {
        throw c.create("InvalidArgumentException", ["⟪000159⟫"]);
      }
      c.f.fcg_ensure_storage();
      c.emit(c.f.fcg_json(R.dict(["state", ($.fcg_state = R.copy(c.f.fcg_request($.input, $.now)))])));
    } catch (_error) {
      if (c.catches(_error, "InvalidArgumentException")) {
        $.e = _error;
        c.f.http_response_code(409);
        c.emit(c.f.fcg_json(R.dict(["error", R.copy($.e.getMessage())])));
      } else if (c.catches(_error, "Throwable")) {
        $.e = _error;
        c.f.error_log((R.str("FCG: ") + R.str($.e.getMessage())));
        c.f.http_response_code(503);
        c.emit(c.f.fcg_json(R.dict(["error", "⟪000160⟫"])));
      } else throw _error;
    }
    c.exit(null);
  }
  c.f.fcg_ensure_storage();
  $.fcg_state = R.copy(c.f.fcg_request(R.dict(["action", "status"]), $.now));
  $.fcg_shop_view = R.copy(c.f.defined("FCG_SHOP_VIEW"));
  $.fcg_boot = R.copy(c.f.fcg_bootstrap($.fcg_state, $.fcg_csrf, $.fcg_shop_view));
  c.include(c.f.template("fcg"), $, false, false);
  c.f.ob_end_flush();
  return 1;
}
