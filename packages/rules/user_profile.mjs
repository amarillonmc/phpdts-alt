// BUFFALO · user_profile.php · f9b507c
import * as R from "../engine/values.mjs"

export default function run(c, $) {
  c.f.define("CURSCRIPT", "user_profile");
  c.include("./include/common.inc.php", $, false, true);
  c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/achievement.func.php")), $, true, true);
  c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/achievement_album.func.php")), $, true, true);
  c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/showcase.func.php")), $, true, true);
  $.self = !R.bool(R.lookup(c.globals._REQUEST, "playerID"));
  if (R.bool((R.bool($.self) && R.bool((R.bool(!R.bool($.cuser)) || R.bool(!R.bool($.cpass))))))) {
    c.f.gexit(R.at($._ERROR, "no_login"), "/user_profile.php", 10);
  }
  $.n = R.copy((R.bool($.self) ? $.cuser : R.at(c.globals._REQUEST, "playerID")));
  if (R.bool(!R.bool(c.f.is_string($.n)))) {
    c.f.gexit(R.at($._ERROR, "user_not_exists"), "/user_profile.php", 12);
  }
  $.result = R.copy($.db.query((R.str((R.str(("SELECT * FROM " + R.str($.gtablepre) + "users WHERE username=X'")) + R.str(c.f.bin2hex($.n)))) + R.str("'"))));
  if (R.bool(!R.bool($.db.num_rows($.result)))) {
    c.f.gexit(R.at($._ERROR, (R.bool($.self) ? "login_check" : "user_not_exists")), "/user_profile.php", 14);
  }
  $.udata = R.copy($.db.fetch_array($.result));
  $.n = R.copy(R.at($.udata, "username"));
  $.curuser = (R.bool((R.bool((R.bool(R.eq($.n, $.cuser, true)) && R.bool(c.f.is_string($.cpass)))) && R.bool(!R.eq($.cpass, "", true)))) && R.bool(c.f.hash_equals(R.at($.udata, "password"), $.cpass)));
  if (R.bool((R.bool($.self) && R.bool(!R.bool($.curuser))))) {
    c.f.gexit(R.at($._ERROR, "wrong_pw"), "/user_profile.php", 18);
  }
  if (R.bool((R.cmp(R.at($.udata, "groupid"), 0) <= 0))) {
    if (R.bool($.self)) {
      c.f.gexit(R.at($._ERROR, "user_ban"), "/user_profile.php", 20);
    }
    $.curuser = false;
  }
  $.raw_ach = R.str(R.at($.udata, "achrev"));
  R.child(R.slot($, "udata"), "achrev").value = R.copy(((_v) => R.bool(_v) ? _v : R.record())(c.f.json_decode($.raw_ach, true)));
  if (R.bool((R.bool(!R.bool(!R.bool(R.lookup($.udata, "achievement")))) && R.bool(!R.bool(R.lookup($.udata, "achrev")))))) {
    $.parts = R.copy(c.f.explode("/", R.at($.udata, "achievement")));
    const _loop1Source = c.f.get_achlist();
    _loop1: for (const _loop1Key of R.keys(_loop1Source)) {
      c.tick();
      $.id = _loop1Key;
      $.a = R.copy(_loop1Source[_loop1Key]);
      if (R.bool((R.cmp($.id, 57) > 0))) {
        continue _loop1;
      }
      $.level = R.int((R.lookup($.parts, (R.num(2) * R.num($.id)), true) ?? 0));
      $.value = R.int((R.lookup($.parts, R.add((R.num(2) * R.num($.id)), 1), true) ?? 0));
      if (R.bool((R.bool(!R.bool($.level)) && R.bool(!R.bool($.value))))) {
        continue _loop1;
      }
      if (R.bool(R.eq($.level, 999))) {
        $.level = R.copy((R.bool(c.f.in_array($.id, R.list([16, 17, 18, 19]))) ? 1 : (R.lookup($.a, "lvl", true) ?? 999)));
      }
      R.child(R.child(R.slot($, "udata"), "achrev"), $.id).value = R.dict(["l", R.copy($.level), "v", R.copy($.value)]);
    }
    if (R.bool((R.bool($.curuser) && R.bool(R.at($.udata, "achrev"))))) {
      $.db.query((R.str((R.str((R.str((R.str((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET achrev=X'")) + R.str(c.f.bin2hex(c.f.json_encode(R.at($.udata, "achrev")))))) + R.str("' WHERE uid="))) + R.str(R.int(R.at($.udata, "uid"))))) + R.str(" AND BINARY COALESCE(achrev,'')=X'"))) + R.str(c.f.bin2hex($.raw_ach)))) + R.str("'")));
    }
  }
  $.showcase_state = R.copy(c.f.showcase_state((R.lookup($.udata, "showcase", true) ?? null)));
  $.showcase_error = "";
  $.showcase_json = "";
  if (R.bool(R.eq($.showcase_state, false, true))) {
    if (R.bool($.curuser)) {
      $.showcase_error = "⟪024817⟫";
    }
  } else if (R.bool((R.bool($.curuser) || R.bool(c.f.array_filter(R.at($.showcase_state, "slots")))))) {
    $.showcase = R.copy(c.f.showcase_inventory($.udata, $.showcase_state, $.curuser));
    if (R.bool($.curuser)) {
      if (R.bool(c.f.in_array((R.lookup(c.globals._POST, "action", true) ?? ""), R.list(["showcase_buy", "showcase_save"]), true))) {
        $.showcase_error = R.copy(c.f.showcase_edit($.udata, $.showcase_state, $.showcase, c.globals._POST));
        if (R.bool(R.eq($.showcase_error, "", true))) {
          c.f.header((R.str("Location: user_profile.php#") + R.str((R.bool(R.eq(R.at(c.globals._POST, "action"), "showcase_buy", true)) ? "arrange" : "showcase"))), true, 303);
          c.exit(null);
        }
      }
      R.child(R.slot($, "showcase"), "owner").value = R.dict([
        "uid", R.int(R.at($.udata, "uid")),
        "token", R.copy(c.f.showcase_token($.udata)),
        "price", R.int(c.constant("SHOWCASE_SLOT_PRICE")),
        "balance", R.int(R.at($.udata, "credits2")),
        "max", R.add(c.f.count(c.f.showcase_catalog()), 1)
      ]);
    }
    if (R.bool((R.bool($.curuser) || R.bool(R.at($.showcase, "slots"))))) {
      $.showcase_json = R.copy(c.f.json_encode($.showcase, R.arithmetic(R.arithmetic(R.arithmetic(c.constant("JSON_UNESCAPED_UNICODE"), "|", c.constant("JSON_HEX_TAG")), "|", c.constant("JSON_HEX_AMP")), "|", c.constant("JSON_INVALID_UTF8_SUBSTITUTE"))));
    }
  }
  $.bingo = R.copy(c.f.daily_bingo_view($.udata));
  $.daily_token = R.copy((R.bool($.curuser) ? c.f.hash_hmac("sha256", (R.str((R.str((R.str("daily:") + R.str(R.at($.udata, "uid")))) + R.str(":"))) + R.str(R.at($.bingo, "st"))), $.cpass) : ""));
  $.daily_error = false;
  if (R.bool(R.eq((R.lookup(c.globals._POST, "action", true) ?? ""), "refdaily", true))) {
    if (R.bool((R.bool((R.bool((R.bool($.curuser) && R.bool(c.f.is_string((R.lookup(c.globals._POST, "token", true) ?? null))))) && R.bool(c.f.hash_equals($.daily_token, R.at(c.globals._POST, "token"))))) && R.bool(c.f.reset_daily_achievement($.n))))) {
      c.f.header("Location: user_profile.php", true, 303);
      c.exit(null);
    }
    $.daily_error = true;
  }
  $.username = R.copy(c.f.htmlspecialchars($.n, c.constant("ENT_QUOTES"), "UTF-8", false));
  $.avatar = (R.str((R.str((R.str((R.bool(R.eq(R.at($.udata, "gender"), "f", true)) ? "f" : "m")) + R.str("_"))) + R.str(R.int(R.at($.udata, "icon"))))) + R.str(".gif"));
  $.nickinfo = R.copy(c.f.titles_get_desc(R.at($.udata, "nick")));
  $.validgames = R.int(R.at($.udata, "validgames"));
  $.wingames = R.int(R.at($.udata, "wingames"));
  $.winning_rate = R.copy((R.bool($.validgames) ? (R.str(c.f.round((R.num(R.arithmetic($.wingames, "/", $.validgames)) * R.num(100)))) + R.str("%")) : "0%"));
  $.credits = R.int(R.at($.udata, "credits"));
  $.credits2 = R.int(R.at($.udata, "credits2"));
  $.reset_at = R.copy((R.bool(R.at($.bingo, "reset_time")) ? c.f.date("⟪025785⟫", R.at($.bingo, "reset_time")) : ""));
  $.lit = R.copy(c.f.count(c.f.array_filter(c.f.array_column(R.at($.bingo, "cells"), "done"))));
  $.line_names = R.list(["⟪024818⟫", "⟪024819⟫", "⟪024820⟫", "⟪024821⟫", "⟪024822⟫", "⟪024823⟫", "⟪024824⟫", "⟪024825⟫"]);
  $.album = R.copy(c.f.achievement_album(R.at($.udata, "achrev")));
  $.daily_flavor = R.copy(R.at($.album, "flavor"));
  $.extrahead = R.copy((R.bool(R.eq($.TPLDIR_OVERRIDE, "templates/default", true)) ? "<meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">" : ""));
  c.include(c.f.template("user_profile"), $, false, false);
  return 1;
}
