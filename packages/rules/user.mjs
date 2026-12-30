// BUFFALO · user.php · f9b507c
import * as R from "../engine/values.mjs"

export default function run(c, $) {
  c.f.define("CURSCRIPT", "user");
  c.include("./include/common.inc.php", $, false, true);
  c.include("./include/masterslave.func.php", $, false, true);
  c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/paperdoll.func.php")), $, true, true);
  c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/activation.func.php")), $, true, true);
  c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/talent.func.php")), $, true, true);
  if (R.bool((R.bool(R.eq(($.mode ?? ""), "paperdoll", true)) && R.bool((R.bool((R.bool((R.bool((R.bool((R.bool((R.bool(!R.bool(c.f.is_string($.cuser))) || R.bool(R.eq($.cuser, "", true)))) || R.bool(!R.bool(c.f.is_string($.cpass))))) || R.bool(R.eq($.cpass, "", true)))) || R.bool(!R.bool($.udata)))) || R.bool(!R.bool(c.f.hash_equals(R.str(R.at($.udata, "password")), $.cpass))))) || R.bool((R.cmp(R.int(R.at($.udata, "groupid")), 0) <= 0))))))) {
    c.f.ob_clean();
    c.f.header("Content-Type: application/json; charset=utf-8");
    c.f.header("Cache-Control: no-store");
    c.f.http_response_code(401);
    c.emit(c.f.paperdoll_json(R.dict(["error", "⟪017793⟫"])));
    c.exit(null);
  }
  if (R.bool((R.bool(!R.bool($.cuser)) || R.bool(!R.bool($.cpass))))) {
    c.f.gexit(R.at($._ERROR, "no_login"), "/user.php", 22);
  }
  if (R.bool(!R.bool($.udata))) {
    c.f.gexit(R.at($._ERROR, "login_check"), "/user.php", 23);
  }
  if (R.bool(!R.eq(R.at($.udata, "password"), $.cpass))) {
    c.f.gexit(R.at($._ERROR, "wrong_pw"), "/user.php", 24);
  }
  if (R.bool((R.cmp(R.at($.udata, "groupid"), 0) <= 0))) {
    c.f.gexit(R.at($._ERROR, "user_ban"), "/user.php", 25);
  }
  if (R.bool(!R.bool(($.mode != null)))) {
    $.mode = "show";
  }
  $.talent_notice = "";
  if (R.bool((R.bool(R.eq($.mode, "talent", true)) && R.bool(R.eq((R.lookup(c.globals._SERVER, "REQUEST_METHOD", true) ?? ""), "POST", true))))) {
    try {
      $.expected = R.copy(c.f.hash_hmac("sha256", (R.str("talent:") + R.str(R.at($.udata, "uid"))), R.str($.cpass)));
      if (R.bool((R.bool((R.bool(!R.bool((R.lookup(c.globals._POST, "talent_csrf") != null))) || R.bool(!R.bool(c.f.is_string(R.at(c.globals._POST, "talent_csrf")))))) || R.bool(!R.bool(c.f.hash_equals($.expected, R.at(c.globals._POST, "talent_csrf"))))))) {
        throw c.create("InvalidArgumentException", ["⟪017699⟫"]);
      }
      $.talent_notice = R.copy(c.f.talent_save_action(R.at($.udata, "uid"), R.str($.cpass), c.globals._POST));
    } catch (_error) {
      if (c.catches(_error, "Throwable")) {
        $.e = _error;
        $.talent_notice = R.copy((R.bool(c.instanceOf($.e, "InvalidArgumentException")) ? $.e.getMessage() : "⟪024796⟫"));
        if (R.bool(!R.bool(c.instanceOf($.e, "InvalidArgumentException")))) {
          c.f.error_log((R.str("Talent: ") + R.str($.e.getMessage())));
        }
      } else throw _error;
    }
    $.udata = R.copy(c.f.fetch_userdata_by_username($.cuser));
  }
  if (R.bool(R.eq($.mode, "redeem"))) {
    $.gamedata = R.dict(["innerHTML", R.dict(["activation_info", ""])]);
    try {
      c.f.account_reward_post_check("activation", c.globals._POST);
      R.child(R.child(R.slot($, "gamedata"), "innerHTML"), "activation_info").value = R.copy(c.f.account_reward_html(c.f.activation_redeem(R.at($.udata, "uid"), $.cpass, (R.lookup(c.globals._POST, "activation_code", true) ?? ""), (R.lookup(c.globals._POST, "activation_request", true) ?? ""))));
      R.child(R.child(R.slot($, "gamedata"), "value"), "activation_request").value = R.copy(c.f.bin2hex(c.f.random_bytes(16)));
      R.child(R.child(R.slot($, "gamedata"), "value"), "activation_code").value = "";
    } catch (_error) {
      if (c.catches(_error, "Throwable")) {
        $.e = _error;
        R.child(R.child(R.slot($, "gamedata"), "innerHTML"), "activation_info").value = R.copy(c.f.account_reward_html($.e.getMessage()));
        if (R.bool(!R.bool(c.instanceOf($.e, "InvalidArgumentException")))) {
          c.f.error_log((R.str("Activation: ") + R.str($.e.getMessage())));
        }
      } else throw _error;
    }
    c.f.ob_clean();
    c.f.header("Content-Type: application/json; charset=utf-8");
    c.f.header("Cache-Control: no-store");
    c.emit(c.f.compatible_json_encode($.gamedata));
    c.exit(null);
  } else if (R.bool(R.eq($.mode, "paperdoll"))) {
    c.f.header("Content-Type: application/json; charset=utf-8");
    c.f.header("Cache-Control: no-store");
    c.f.ob_clean();
    try {
      if (R.bool(!R.eq((R.lookup(c.globals._SERVER, "REQUEST_METHOD", true) ?? ""), "POST", true))) {
        throw c.create("InvalidArgumentException", ["⟪024797⟫"]);
      }
      $.raw = R.copy(c.f.file_get_contents("php://input", false, null, 0, 8193));
      if (R.bool((R.cmp(c.f.strlen($.raw), 8192) > 0))) {
        throw c.create("InvalidArgumentException", ["⟪024798⟫"]);
      }
      $.input = R.copy(c.f.json_decode($.raw, true));
      $.csrf = R.copy(c.f.hash_hmac("sha256", (R.str("paperdoll:") + R.str(R.at($.udata, "uid"))), R.str($.cpass)));
      if (R.bool((R.bool((R.bool((R.bool(!R.bool(c.f.is_array($.input))) || R.bool(!R.bool((R.lookup($.input, "csrf") != null))))) || R.bool(!R.bool(c.f.is_string(R.at($.input, "csrf")))))) || R.bool(!R.bool(c.f.hash_equals($.csrf, R.at($.input, "csrf"))))))) {
        throw c.create("InvalidArgumentException", ["⟪000159⟫"]);
      }
      c.f.paperdoll_ensure_storage();
      $.paperdoll_user = R.copy(c.f.paperdoll_current_user(R.at($.udata, "uid"), $.cpass));
      c.emit(c.f.paperdoll_json(c.f.paperdoll_save($.paperdoll_user, $.input)));
    } catch (_error) {
      if (c.catches(_error, "InvalidArgumentException")) {
        $.e = _error;
        c.f.http_response_code(409);
        c.emit(c.f.paperdoll_json(R.dict(["error", R.copy($.e.getMessage())])));
      } else if (c.catches(_error, "Throwable")) {
        $.e = _error;
        c.f.error_log((R.str("Paperdoll: ") + R.str($.e.getMessage())));
        c.f.http_response_code(503);
        c.emit(c.f.paperdoll_json(R.dict(["error", "⟪024799⟫"])));
      } else throw _error;
    }
    c.exit(null);
  } else if (R.bool(R.eq($.mode, "edit"))) {
    $.gamedata = R.record();
    R.child(R.child(R.slot($, "gamedata"), "innerHTML"), "info").value = "";
    $.has_pass_input = !!c.options.passwordChanged;
    $.passqry = "";
    if ($.has_pass_input) R.modify(R.child(R.child(R.slot($, "gamedata"), "innerHTML"), "info"), ".", R.str(R.at($._INFO,"pass_success"))+"<br>");
    $.credits = R.copy(R.at($.udata, "credits"));
    $.credits2 = R.copy(R.at($.udata, "credits2"));
    $.icon = R.int($.icon);
    if (R.bool((R.bool((R.cmp($.icon, 0) < 0)) || R.bool((R.cmp($.icon, c.f.player_icon_limit($.gender)) > 0))))) {
      $.icon = 0;
    }
    $.raw_prev_vol = R.copy((R.bool((R.lookup(c.globals._COOKIE, "volume") != null)) ? c.f.filter_var(R.at(c.globals._COOKIE, "volume"), c.constant("FILTER_VALIDATE_FLOAT")) : false));
    $.prev_volume = R.copy((R.bool(!R.eq($.raw_prev_vol, false, true)) ? c.f.round(c.f.min(1, c.f.max(0, R.num($.raw_prev_vol))), 2) : 0.2));
    $.volume = R.copy(c.f.round(R.arithmetic(R.num(($.volume ?? 20)), "/", 100), 2));
    $.volume = R.copy(c.f.round(c.f.min(1, c.f.max(0, $.volume)), 2));
    $.volume_changed = !R.eq($.prev_volume, $.volume, true);
    c.f.gsetcookie("volume", $.volume, (R.num(86400) * R.num(30)), 0);
    $.templateid = [0,1,2,3].includes(R.int($.templateid)) && $.templateid != null ? R.int($.templateid) : c.options.skinIndex;

    $.db.query(("UPDATE " + R.str($.gtablepre) + "users SET gender='" + R.str($.gender) + "', icon='" + R.str($.icon) + "'," + R.str($.passqry) + "motto='" + R.str($.motto) + "',  killmsg='" + R.str($.killmsg) + "', lastword='" + R.str($.lastword) + "', nick='" + R.str($.nick) + "', u_templateid='" + R.str($.templateid) + "' WHERE username='" + R.str($.cuser) + "'"));
    if (R.bool((R.bool($.db.affected_rows()) || R.bool($.volume_changed)))) {
      R.modify(R.child(R.child(R.slot($, "gamedata"), "innerHTML"), "info"), ".", R.at($._INFO, "data_success"));
    } else if (R.bool(!R.bool($.has_pass_input))) {
      R.modify(R.child(R.child(R.slot($, "gamedata"), "innerHTML"), "info"), ".", R.at($._INFO, "data_failure"));
    }
    R.child(R.child(R.slot($, "gamedata"), "innerHTML"), "credits").value = R.copy($.credits);
    R.child(R.child(R.slot($, "gamedata"), "innerHTML"), "credits2").value = R.copy($.credits2);
    R.child(R.child(R.slot($, "gamedata"), "innerHTML"), "us-live-nick").value = R.copy(c.f.titles_get_desc($.nick));
    R.child(R.child(R.slot($, "gamedata"), "value"), "opass").value = R.copy((R.child(R.child(R.slot($, "gamedata"), "value"), "npass").value = R.copy((R.child(R.child(R.slot($, "gamedata"), "value"), "rnpass").value = ""))));
    R.child(R.child(R.slot($, "gamedata"), "value"), "exchg12").value = R.copy((R.child(R.child(R.slot($, "gamedata"), "value"), "exchg21").value = 0));
    if (R.bool(($.error != null))) {
      R.child(R.child(R.slot($, "gamedata"), "innerHTML"), "error").value = R.copy($.error);
    }
    c.f.ob_clean();
    $.jgamedata = R.copy(c.f.compatible_json_encode($.gamedata));
    c.emit($.jgamedata);
    c.f.ob_end_flush();
  } else {
    c.f.header("Cache-Control: no-store");
    R.extract($, $.udata);
    $.talent_available = false;
    try {
      c.f.talent_ensure_storage();
      $.talent_user = R.copy(c.f.talent_current_user(R.at($.udata, "uid"), R.str($.cpass)));
      $.talent_data = R.copy(c.f.talent_load(R.at($.talent_user, "talentdata")));
      c.f.talent_sync_earned(R.slot($, "talent_data"), R.at($.talent_user, "achrev"));
      $.talent_base = R.copy(c.f.hash("sha256", R.str(R.at($.talent_user, "talentdata"))));
      $.talent_csrf = R.copy(c.f.hash_hmac("sha256", (R.str("talent:") + R.str(R.at($.udata, "uid"))), R.str($.cpass)));
      $.talent_used = R.copy(c.f.talent_cost($.talent_data));
      $.talent_limit = R.copy(c.f.talent_cap());
      $.talent_free = R.copy(c.f.max(0, (R.num(c.f.min($.talent_limit, R.add(R.at($.talent_data, "earned_points"), R.at($.talent_data, "bought_points")))) - R.num($.talent_used))));
      $.talent_buy_price = R.copy(c.f.talent_price($.talent_data));
      $.talent_reset_price = R.copy(c.f.talent_price($.talent_data, true));
      $.talent_trees = R.copy(c.f.talent_catalog());
      $.talent_available = true;
    } catch (_error) {
      if (c.catches(_error, "Throwable")) {
        $.e = _error;
        $.talent_notice = "⟪024810⟫";
        c.f.error_log((R.str("Talent: ") + R.str($.e.getMessage())));
      } else throw _error;
    }
    $.talent_notice = R.copy(c.f.htmlspecialchars($.talent_notice, c.constant("ENT_QUOTES"), "UTF-8"));
    $.nickinfo = R.copy(c.f.titles_get_desc($.nick));
    $.iconarray = R.copy(c.f.get_iconlist($.icon));
    $.select_icon = R.int($.icon);
    if (R.bool((R.bool((R.cmp($.select_icon, 0) < 0)) || R.bool((R.cmp($.select_icon, c.f.player_icon_limit($.gender)) > 0))))) {
      $.select_icon = 0;
    }
    $.avatar_preview = R.copy(c.f.htmlspecialchars(c.f.avatar_image_path($.gender, $.select_icon), c.constant("ENT_QUOTES"), "UTF-8"));
    $.validgames = R.int((R.lookup($.udata, "validgames", true) ?? 0));
    $.wingames = R.int((R.lookup($.udata, "wingames", true) ?? 0));
    $.winning_rate = R.copy((R.bool($.validgames) ? (R.str(c.f.round((R.num(R.arithmetic($.wingames, "/", $.validgames)) * R.num(100)))) + R.str("%")) : "0%"));
    $.credits = R.int((R.lookup($.udata, "credits", true) ?? 0));
    $.credits2 = R.int((R.lookup($.udata, "credits2", true) ?? 0));
    $.username_html = R.copy(c.f.htmlspecialchars(R.str(R.at($.udata, "username")), c.constant("ENT_QUOTES"), "UTF-8", false));
    $.motto_html = R.copy(c.f.htmlspecialchars(R.str((R.lookup($.udata, "motto", true) ?? "")), c.constant("ENT_QUOTES"), "UTF-8", false));
    $.killmsg_html = R.copy(c.f.htmlspecialchars(R.str((R.lookup($.udata, "killmsg", true) ?? "")), c.constant("ENT_QUOTES"), "UTF-8", false));
    $.lastword_html = R.copy(c.f.htmlspecialchars(R.str((R.lookup($.udata, "lastword", true) ?? "")), c.constant("ENT_QUOTES"), "UTF-8", false));
    $.raw_vol = R.copy((R.bool((R.lookup(c.globals._COOKIE, "volume") != null)) ? c.f.filter_var(R.at(c.globals._COOKIE, "volume"), c.constant("FILTER_VALIDATE_FLOAT")) : false));
    $.bgm_volume = R.copy((R.bool(!R.eq($.raw_vol, false, true)) ? R.int(c.f.round((R.num(c.f.min(1, c.f.max(0, R.num($.raw_vol)))) * R.num(100)))) : 20));
    $.default_nick_comment = "⟪017227⟫";
    $.cur_nick_comment = R.copy($.default_nick_comment);
    $.nick_options = R.record();
    $.owned_nicks = R.copy((R.bool((R.bool(!R.bool(!R.bool(R.lookup($.nicksrev, "nicks")))) && R.bool(c.f.is_array(R.at($.nicksrev, "nicks"))))) ? R.at($.nicksrev, "nicks") : R.list([0])));
    const _loop1Source = $.owned_nicks;
    _loop1: for (const _loop1Key of R.keys(_loop1Source)) {
      c.tick();
      $.nval = R.copy(_loop1Source[_loop1Key]);
      $.raw_cmt = R.copy((R.bool((R.lookup(R.lookup($.title_desc, $.nval, true), "title") != null)) ? c.f.trim(c.f.str_replace(R.list(["\r\n", "\r"]), "\n", R.str(R.at(R.at($.title_desc, $.nval), "title")))) : ""));
      $.cmt_html = R.copy((R.bool(!R.eq($.raw_cmt, "", true)) ? c.f.nl2br(c.f.htmlspecialchars($.raw_cmt, c.constant("ENT_QUOTES"), "UTF-8", false), false) : ""));
      $.is_sel = R.eq(R.str(R.at($.udata, "nick")), R.str($.nval), true);
      if (R.bool((R.bool($.is_sel) && R.bool(!R.eq($.cmt_html, "", true))))) {
        $.cur_nick_comment = R.copy($.cmt_html);
      }
      R.child(R.slot($, "nick_options")).value = R.dict([
        "val", R.int($.nval),
        "selected", R.copy($.is_sel),
        "label", R.copy(c.f.htmlspecialchars(R.str((R.lookup($.titles_list, $.nval, true) ?? $.nval)), c.constant("ENT_QUOTES"), "UTF-8", false)),
        "comment_attr", R.copy(c.f.htmlspecialchars($.cmt_html, c.constant("ENT_QUOTES"), "UTF-8")),
        "badge_attr", R.copy(c.f.htmlspecialchars(R.str(c.f.titles_get_desc($.nval)), c.constant("ENT_QUOTES"), "UTF-8"))
      ]);
    }
    $.activation_csrf = R.copy(c.f.hash_hmac("sha256", (R.str("activation:") + R.str(R.at($.udata, "uid"))), R.str($.cpass)));
    $.activation_request = R.copy(c.f.bin2hex(c.f.random_bytes(16)));
    $.activation_queue = R.record();
    $.boon_cards = R.record();
    $.activation_info = "";
    try {
      c.f.account_boons_ensure_storage();
      $.boon_user = R.copy($.db.fetch_array($.db.query((R.str(("SELECT boons FROM " + R.str($.gtablepre) + "users WHERE uid=")) + R.str(R.int(R.at($.udata, "uid")))))));
      const _loop2Source = c.f.account_boons_load(R.at($.boon_user, "boons"));
      _loop2: for (const _loop2Key of R.keys(_loop2Source)) {
        c.tick();
        $.boon = R.copy(_loop2Source[_loop2Key]);
        R.child(R.slot($, "activation_queue")).value = R.copy(c.f.account_reward_html(c.f.account_boon_describe($.boon)));
        $.b_parts = R.record();
        const _loop3Source = (R.lookup($.boon, "stats", true) ?? R.record());
        _loop3: for (const _loop3Key of R.keys(_loop3Source)) {
          c.tick();
          $.b_k = _loop3Key;
          $.b_v = R.copy(_loop3Source[_loop3Key]);
          R.child(R.slot($, "b_parts")).value = (R.str((R.str(R.at(c.f.account_boon_stats(), $.b_k)) + R.str(" +"))) + R.str($.b_v));
        }
        if (R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.boon, "item", true), "itm"))))) {
          R.child(R.slot($, "b_parts")).value = (R.str((R.str("⟪017730⟫") + R.str(R.at(R.at($.boon, "item"), "itm")))) + R.str("」"));
        }
        if (R.bool((R.bool(!R.bool(!R.bool(R.lookup($.boon, "perk")))) && R.bool((R.lookup(c.f.account_boon_perks(), R.at($.boon, "perk")) != null))))) {
          R.child(R.slot($, "b_parts")).value = R.copy(R.at(c.f.account_boon_perks(), R.at($.boon, "perk")));
        }
        R.child(R.slot($, "boon_cards")).value = R.dict([
          "rarity", R.copy((R.bool(!R.bool(!R.bool(R.lookup($.boon, "rarity")))) ? c.f.account_reward_html(R.at($.boon, "rarity")) : "")),
          "name", R.copy(c.f.account_reward_html(R.at($.boon, "name"))),
          "detail", R.copy(c.f.account_reward_html(c.f.implode("、", $.b_parts)))
        ]);
      }
    } catch (_error) {
      if (c.catches(_error, "Throwable")) {
        $.e = _error;
        $.activation_info = "⟪024811⟫";
        c.f.error_log((R.str("Account boons: ") + R.str($.e.getMessage())));
      } else throw _error;
    }
    $.boon_count = R.copy(c.f.count($.boon_cards));
    $.paperdoll_live_state = "";
    try {
      c.f.paperdoll_ensure_storage();
      $.paperdoll_user = R.copy(c.f.paperdoll_current_user(R.at($.udata, "uid"), $.cpass));
      $.pd_acct = R.copy(c.f.paperdoll_account_state($.paperdoll_user));
      $.paperdoll_boot = R.copy(c.f.paperdoll_json(R.add($.pd_acct, R.dict([
        "catalog", R.copy(c.f.paperdoll_catalog()),
        "csrf", R.copy(c.f.hash_hmac("sha256", (R.str("paperdoll:") + R.str(R.at($.udata, "uid"))), R.str($.cpass))),
        "endpoint", "user.php?mode=paperdoll"
      ]))));
      $.pd_disp = R.copy(R.at($.pd_acct, "state"));
      R.remove($.pd_disp, "unlocked");
      R.remove($.pd_disp, "free_used");
      R.remove($.pd_disp, "revision");
      $.paperdoll_live_state = R.copy(c.f.htmlspecialchars(c.f.json_encode($.pd_disp, R.arithmetic(c.constant("JSON_UNESCAPED_UNICODE"), "|", c.constant("JSON_UNESCAPED_SLASHES"))), c.constant("ENT_QUOTES"), "UTF-8"));
    } catch (_error) {
      if (c.catches(_error, "Throwable")) {
        $.e = _error;
        c.f.error_log((R.str("Paperdoll: ") + R.str($.e.getMessage())));
        $.paperdoll_boot = R.copy(c.f.paperdoll_json(R.dict(["error", "⟪024812⟫"])));
      } else throw _error;
    }
    $.utlist = R.copy(c.f.get_utitlelist());
    $.show_sync_button = (R.bool((R.cmp($.slave_level, 1) >= 0)) && R.bool(!R.bool(!R.bool($.master_server_name))));
    $.user_sync_status = R.copy(c.f.get_user_sync_status($.cuser));
    if (R.bool($.user_sync_status)) {
      R.child(R.slot($, "user_sync_status"), "sync_time_formatted").value = R.copy(c.f.date("Y-m-d H:i:s", R.at($.user_sync_status, "sync_time")));
    }
    $.sync_button_text = R.copy((R.bool($.user_sync_status) ? ("⟪016814⟫" + R.str($.master_server_name) + "⟪024813⟫") : ("⟪016814⟫" + R.str($.master_server_name) + "⟪024814⟫")));
    $.show_reverse_migrate_button = (R.bool(c.f.is_reverse_migration_mode()) && R.bool(!R.bool(!R.bool($.master_server_name))));
    $.user_reverse_migrate_status = R.copy(c.f.get_reverse_migration_status($.cuser));
    if (R.bool($.user_reverse_migrate_status)) {
      R.child(R.slot($, "user_reverse_migrate_status"), "sync_time_formatted").value = R.copy(c.f.date("Y-m-d H:i:s", R.at($.user_reverse_migrate_status, "sync_time")));
    }
    $.reverse_migrate_button_text = R.copy((R.bool($.user_reverse_migrate_status) ? ("⟪024815⟫" + R.str($.master_server_name)) : ("⟪024816⟫" + R.str($.master_server_name))));
    $.extrahead = R.copy((R.bool((R.bool(($.TPLDIR_OVERRIDE != null)) && R.bool(R.eq($.TPLDIR_OVERRIDE, "templates/default", true)))) ? "<meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">" : ""));
    c.include(c.f.template("user"), $, false, false);
  }
  return 1;
}
