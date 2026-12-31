// BUFFALO · gamedata/ruleset/FLASH/include/ruleset.func.php · f9b507c
import * as R from "../../../../../engine/values.mjs"

export default function run(c, $) {
  c.declare("ruleset_legacy_bot_allowed_hook", function rule_ruleset_legacy_bot_allowed_hook(..._args) {
    const $ = R.bindArgs(R.scope(), _args, []);
    return false;
    return null;
  });
  c.declare("ruleset_should_auto_gameover", function rule_ruleset_should_auto_gameover(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["alive","context"]);
    if (_args.length <= 1) $.context = "";
    return false;
    return null;
  });
  c.declare("ruleset_set_credits_hook", function rule_ruleset_set_credits_hook(..._args) {
    const $ = R.bindArgs(R.scope(), _args, []);
    return true;
    return null;
  });
  c.declare("ruleset_end_achievement_hook", function rule_ruleset_end_achievement_hook(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["owner","winmode","p"]);
    return true;
    return null;
  });
  c.declare("ruleset_format_news_hook", function rule_ruleset_format_news_hook(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["news","time","a","b","c","d","e"]);
    $.ends = R.dict(["end1", "⟪010194⟫", "end3", "⟪010195⟫", "end5", "⟪010196⟫", "end6", "⟪010197⟫", "end7", "⟪010198⟫"]);
    return (R.bool((R.lookup($.ends, $.news) != null)) ? (R.str((R.str((R.str((R.str("<li>") + R.str(c.f.date("H:i:s", R.int($.time))))) + R.str("，<span class=\"yellow\">FLASH · "))) + R.str(R.at($.ends, $.news)))) + R.str("</span></li>")) : null);
    return null;
  });
  c.declare("ruleset_round_init_hook", function rule_ruleset_round_init_hook(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["mode"]);
    try {
      R.alias(R.slot($, "gamevars"), R.slot(c.globals, "gamevars"));
      R.alias(R.slot($, "starttime"), R.slot(c.globals, "starttime"));
      R.alias(R.slot($, "now"), R.slot(c.globals, "now"));
      R.alias(R.slot($, "areanum"), R.slot(c.globals, "areanum"));
      R.alias(R.slot($, "weather"), R.slot(c.globals, "weather"));
      if (R.bool(!R.bool((R.bool(R.arithmetic($.mode, "&", 4)) || R.bool(!R.bool(R.lookup($.gamevars, "flash"))))))) {
        return null;
      }
      c.include((R.str(c.constant("GAME_ROOT")) + R.str("include/game.func.php")), $, true, true);
      c.include((R.str(c.constant("GAME_ROOT")) + R.str("include/game/quest.func.php")), $, true, true);
      R.child(R.slot($, "gamevars"), "flash").value = R.copy(c.f.flash_room(((_v) => R.bool(_v) ? _v : $.now)($.starttime)));
      $.areanum = 0;
      c.f.flash_sync_arealist();
      $.weather = 0;
      $.empty = null;
      c.f.flash_world_reset(R.slot($, "empty"), true);
      c.f.flash_shop_reset();
      c.f.save_gameinfo();
      return null;
    } finally { R.release($); }
  });
  c.declare("ruleset_round_clock_hook", function rule_ruleset_round_clock_hook(..._args) {
    const $ = R.bindArgs(R.scope(), _args, []);
    try {
      R.alias(R.slot($, "gamevars"), R.slot(c.globals, "gamevars"));
      R.alias(R.slot($, "gamestate"), R.slot(c.globals, "gamestate"));
      R.alias(R.slot($, "now"), R.slot(c.globals, "now"));
      if (R.bool((R.bool((R.bool(!R.bool(R.lookup($.gamevars, "flash"))) || R.bool((R.cmp($.gamestate, 20) < 0)))) || R.bool(!R.bool(c.f.flash_lock()))))) {
        return true;
      }
      c.include((R.str(c.constant("GAME_ROOT")) + R.str("include/game.func.php")), $, true, true);
      c.include((R.str(c.constant("GAME_ROOT")) + R.str("include/game/quest.func.php")), $, true, true);
      $.p = R.copy(c.f.flash_read_player());
      if (R.bool($.p)) {
        c.f.flash_tick(R.slot($, "p"));
        if (R.bool(!R.bool(!R.bool(R.lookup(R.lookup(R.lookup($.p, "clbpara", true), "flash", true), "result"))))) {
          c.f.flash_settle(R.slot($, "p"));
        } else {
          c.f.player_save($.p);
        }
      } else if (R.bool((R.cmp($.now, R.add(R.at(R.at($.gamevars, "flash"), "start"), c.f.flash_cfg("seconds"))) >= 0))) {
        c.f.gameover($.now, "end4");
      }
      return true;
      return null;
    } finally { R.release($); }
  });
  c.declare("ruleset_command_request_begin_hook", function rule_ruleset_command_request_begin_hook(..._args) {
    const $ = R.bindArgs(R.scope(), _args, []);
    return c.f.flash_lock();
    return null;
  });
  c.declare("ruleset_valid_page_hook", function rule_ruleset_valid_page_hook(..._args) {
    const $ = R.bindArgs(R.scope(), _args, []);
    c.f.flash_http("join");
    return true;
    return null;
  });
  c.declare("ruleset_game_page_hook", function rule_ruleset_game_page_hook(..._args) {
    const $ = R.bindArgs(R.scope(), _args, []);
    c.f.flash_http("game");
    return true;
    return null;
  });
  c.declare("ruleset_command_page_hook", function rule_ruleset_command_page_hook(..._args) {
    const $ = R.bindArgs(R.scope(), _args, []);
    c.f.flash_http("command");
    return true;
    return null;
  });
  c.declare("ruleset_ending_page_hook", function rule_ruleset_ending_page_hook(..._args) {
    const $ = R.bindArgs(R.scope(), _args, []);
    c.f.flash_http("end");
    return true;
    return null;
  });
  c.declare("flash_read_player", function rule_flash_read_player(..._args) {
    const $ = R.bindArgs(R.scope(), _args, []);
    try {
      R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
      R.alias(R.slot($, "tablepre"), R.slot(c.globals, "tablepre"));
      $.q = R.copy($.db.query(("SELECT * FROM " + R.str($.tablepre) + "players WHERE type=0")));
      $.p = R.copy($.db.fetch_array($.q));
      if (R.bool($.p)) {
        R.child(R.slot($, "p"), "clbpara").value = R.copy(c.f.get_clbpara(R.at($.p, "clbpara")));
        R.child(R.slot($, "p"), "pls").value = R.int(R.at($.p, "pls"));
        R.child(R.slot($, "p"), "type").value = R.int(R.at($.p, "type"));
        R.child(R.slot($, "p"), "pid").value = R.int(R.at($.p, "pid"));
      }
      return $.p;
      return null;
    } finally { R.release($); }
  });
  c.declare("flash_authorized", function rule_flash_authorized(..._args) {
    const $ = R.bindArgs(R.scope(), _args, []);
    try {
      R.alias(R.slot($, "udata"), R.slot(c.globals, "udata"));
      R.alias(R.slot($, "cuser"), R.slot(c.globals, "cuser"));
      R.alias(R.slot($, "cpass"), R.slot(c.globals, "cpass"));
      if (R.bool((R.bool((R.bool((R.bool((R.bool((R.bool(!R.bool($.udata)) || R.bool(!R.bool($.cuser)))) || R.bool(!R.bool($.cpass)))) || R.bool(!R.eq(R.at($.udata, "username"), $.cuser, true)))) || R.bool(!R.bool(c.f.hash_equals(R.str(R.at($.udata, "password")), R.str($.cpass)))))) || R.bool((R.cmp(R.at($.udata, "groupid"), 0) <= 0))))) {
        throw c.create("RuntimeException", ["⟪010199⟫"]);
      }
      return $.udata;
      return null;
    } finally { R.release($); }
  });
  c.declare("flash_join_token", function rule_flash_join_token(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["user"]);
    return c.f.hash_hmac("sha256", (R.str((R.str((R.str((R.str((R.str("FLASH:") + R.str(R.at(c.globals, "groomid")))) + R.str(":"))) + R.str(R.at(R.at(R.at(c.globals, "gamevars"), "flash"), "start")))) + R.str(":"))) + R.str(R.at($.user, "username"))), R.str(R.at($.user, "password")));
    return null;
  });
  c.declare("flash_join", function rule_flash_join(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["user","kind","club"]);
    if (_args.length <= 2) $.club = 0;
    try {
      R.alias(R.slot($, "gamevars"), R.slot(c.globals, "gamevars"));
      R.alias(R.slot($, "gamestate"), R.slot(c.globals, "gamestate"));
      R.alias(R.slot($, "now"), R.slot(c.globals, "now"));
      R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
      R.alias(R.slot($, "tablepre"), R.slot(c.globals, "tablepre"));
      R.alias(R.slot($, "validnum"), R.slot(c.globals, "validnum"));
      R.alias(R.slot($, "alivenum"), R.slot(c.globals, "alivenum"));
      if (R.bool((R.bool((R.cmp($.gamestate, 20) < 0)) || R.bool((R.cmp($.now, R.add(R.at(R.at($.gamevars, "flash"), "start"), c.f.flash_cfg("seconds"))) >= 0))))) {
        throw c.create("RuntimeException", ["⟪010200⟫"]);
      }
      if (R.bool(c.f.flash_read_player())) {
        throw c.create("RuntimeException", ["⟪010201⟫"]);
      }
      if (R.bool(!R.bool(c.f.in_array($.kind, R.list(["WP", "WK", "WG", "WC", "WD", "WF"]), true)))) {
        throw c.create("RuntimeException", ["⟪010202⟫"]);
      }
      c.include((R.str(c.constant("GAME_ROOT")) + R.str("include/game/clubslct.func.php")), $, true, true);
      $.allowed_clubs = R.copy(c.f.array_merge(R.list([0]), c.f.valid_getclublist_t1($.user), c.f.valid_getclublist_t2($.user)));
      $.club = R.int($.club);
      if (R.bool(!R.bool(c.f.in_array($.club, c.f.array_map("intval", $.allowed_clubs), true)))) {
        throw c.create("RuntimeException", ["⟪010203⟫"]);
      }
      $.gd = R.copy((R.bool(c.f.in_array((R.lookup($.user, "gender", true) ?? ""), R.list(["m", "f"]), true)) ? R.at($.user, "gender") : "m"));
      $.nick = R.copy((R.bool((R.bool((R.lookup($.user, "nick") != null)) && R.bool(c.f.is_numeric(R.at($.user, "nick"))))) ? R.int(R.at($.user, "nick")) : 0));
      $.p = R.copy(c.f.create_dummy_playerdata());
      $.p = R.copy(c.f.array_merge($.p, R.dict([
        "name", R.copy(R.at($.user, "username")),
        "pass", R.copy(R.at($.user, "password")),
        "type", 0,
        "gd", R.copy($.gd),
        "icon", R.copy((R.lookup($.user, "icon", true) ?? 0)),
        "nick", R.copy($.nick),
        "sNo", 1,
        "validtime", R.copy($.now),
        "endtime", R.copy($.now),
        "pls", 0,
        "pgroup", 0,
        "money", 300,
        "pose", 1,
        "tactic", 2,
        "club", 0,
        "itmnumlimit", 6
      ])));
      R.child(R.slot($, "p"), "clbpara").value = R.dict([
        "flash", R.copy(c.f.flash_state()),
        "skill", R.record(),
        "skillpara", R.record(),
        "bgmbook", R.record(),
        "valid_bgmbook", R.copy((R.lookup(c.globals, "regular_bgm", true) ?? R.record())),
        "BGMBrand", "",
        "randver1", R.copy(c.f.mt_rand(1, 128)),
        "randver2", R.copy(c.f.mt_rand(1, 256)),
        "randver3", R.copy(c.f.mt_rand(1, 1024)),
        "charge1", 0,
        "charge2", 0,
        "charge3", 0,
        "charge4", 0
      ]);
      const _loop1Source = c.f.flash_baseline($.p);
      _loop1: for (const _loop1Key of R.keys(_loop1Source)) {
        c.tick();
        $.key = _loop1Key;
        $.value = R.copy(_loop1Source[_loop1Key]);
        R.child(R.slot($, "p"), $.key).value = R.copy($.value);
      }
      R.child(R.slot($, "p"), "hp").value = R.copy(R.at($.p, "mhp"));
      R.child(R.slot($, "p"), "sp").value = R.copy(R.at($.p, "msp"));
      c.f.quest_init_state(R.child(R.slot($, "p"), "clbpara"));
      $.wep_names = R.dict(["WP", "⟦i03228⟧", "WK", "⟦i03229⟧", "WG", "⟦i03230⟧", "WC", "⟦i03231⟧", "WD", "⟦i03232⟧", "WF", "⟦i03233⟧"]);
      c.f.flash_set_equipment(R.slot($, "p"), "wep", c.f.flash_item(R.at($.wep_names, $.kind), $.kind, 80, 200));
      c.f.flash_set_equipment(R.slot($, "p"), "wep2", c.f.flash_item("⟦i00428⟧", "WN", 0, "∞"));
      c.f.flash_set_equipment(R.slot($, "p"), "arb", c.f.flash_item((R.bool(R.eq($.gd, "f", true)) ? "⟦i00009⟧" : "⟦i00007⟧"), "DB", 30, 100));
      c.f.flash_starting_supplies(R.slot($, "p"));
      c.f.flash_set_item(R.slot($, "p"), 3, c.f.flash_item("⟦i02611⟧", "Y", 1, 1));
      c.f.flash_set_item(R.slot($, "p"), 4, c.f.flash_item("⟦i02612⟧", "Ca", 1, 3));
      if (R.bool((R.cmp($.club, 0) > 0))) {
        $.old_gclub = R.copy((R.lookup(c.globals, "club", true) ?? 0));
        R.child(R.temp(c.globals), "club").value = 0;
        c.f.changeclub($.club, R.slot($, "p"));
        R.child(R.temp(c.globals), "club").value = R.copy($.old_gclub);
        c.f.updateskill(R.slot($, "p"));
      }
      c.f.flash_update_quests(R.slot($, "p"));
      $.row = R.copy(c.f.player_format_with_db_structure($.p));
      R.remove($.row, "pid");
      $.db.array_insert((R.str($.tablepre) + R.str("players")), $.row);
      R.child(R.slot($, "p"), "pid").value = R.int($.db.insert_id());
      R.child(R.child(R.slot($, "gamevars"), "flash"), "owner").value = R.copy(R.at($.p, "pid"));
      $.validnum = R.copy(($.alivenum = 1));
      c.f.save_gameinfo();
      $.scene = R.copy(R.at(R.at(R.at($.p, "clbpara"), "flash"), "scene"));
      c.f.flash_story(R.slot($, "p"), R.at($.scene, "title"), R.at($.scene, "text"));
      return $.p;
      return null;
    } finally { R.release($); }
  });
  c.declare("flash_validate_command", function rule_flash_validate_command(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["p","post"]);
    const _loop2Source = R.list(["command", "flash_csrf", "flash_rev"]);
    _loop2: for (const _loop2Key of R.keys(_loop2Source)) {
      c.tick();
      $.key = R.copy(_loop2Source[_loop2Key]);
      if (R.bool((R.bool(!R.bool((R.lookup($.post, $.key) != null))) || R.bool(!R.bool(c.f.is_string(R.at($.post, $.key))))))) {
        throw c.create("RuntimeException", ["⟪010206⟫"]);
      }
    }
    if (R.bool(!R.bool(c.f.hash_equals(R.at(R.at(R.at($.p, "clbpara"), "flash"), "csrf"), R.at($.post, "flash_csrf"))))) {
      throw c.create("RuntimeException", ["⟪010207⟫"]);
    }
    if (R.bool((R.bool(!R.bool(c.f.ctype_digit(R.at($.post, "flash_rev")))) || R.bool(!R.eq(R.int(R.at($.post, "flash_rev")), R.at(R.at(R.at($.p, "clbpara"), "flash"), "revision"), true))))) {
      throw c.create("RuntimeException", ["⟪010208⟫"]);
    }
    const _loop3Source = R.list(["arg", "extra"]);
    _loop3: for (const _loop3Key of R.keys(_loop3Source)) {
      c.tick();
      $.key = R.copy(_loop3Source[_loop3Key]);
      if (R.bool((R.bool((R.lookup($.post, $.key) != null)) && R.bool((R.bool(!R.bool(c.f.is_string(R.at($.post, $.key)))) || R.bool((R.cmp(c.f.strlen(R.at($.post, $.key)), 80) > 0))))))) {
        throw c.create("RuntimeException", ["⟪010209⟫"]);
      }
    }
    $.req_mode = R.str((R.lookup($.post, "mode", true) ?? "command"));
    if (R.bool((R.bool(R.eq(R.at($.post, "command"), "menu", true)) && R.bool(R.eq($.req_mode, "command", true))))) {
      return R.list(["status", "", ""]);
    }
    if (R.bool(R.eq(R.at($.post, "command"), "flash_status", true))) {
      return R.list(["status", "", ""]);
    }
    if (R.bool(R.eq($.req_mode, "command", true))) {
      if (R.bool(R.eq(R.at($.post, "command"), "changewep", true))) {
        return R.list(["swap", "", ""]);
      }
      if (R.bool(R.eq(R.at($.post, "command"), "move", true))) {
        return R.list(["move", R.str(c.f.flash_native_int($.post, "moveto", 0, 34)), ""]);
      }
      if (R.bool(R.eq(R.at($.post, "command"), "search", true))) {
        return R.list(["explore", "1", ""]);
      }
      if (R.bool(c.f.preg_match("/^off(wep|arb|arh|ara|arf|art)$/D", R.at($.post, "command"), R.slot($, "m")))) {
        return R.list(["unequip", R.copy(R.at($.m, 1)), ""]);
      }
      if (R.bool(c.f.preg_match("/^itm([0-6])$/D", R.at($.post, "command"), R.slot($, "m")))) {
        return R.list(["use", R.copy(R.at($.m, 1)), ""]);
      }
      if (R.bool(c.f.preg_match("/^drop(?:itm)?([0-6])$/D", R.at($.post, "command"), R.slot($, "m")))) {
        return R.list(["drop", R.copy(R.at($.m, 1)), ""]);
      }
    }
    if (R.bool(!R.eq(c.f.strpos(R.at($.post, "command"), "flash_"), 0, true))) {
      return R.list(["native", R.copy($.post), ""]);
    }
    if (R.bool(!R.bool(c.f.preg_match("/^flash_([a-z_]+)$/D", R.at($.post, "command"), R.slot($, "m"))))) {
      throw c.create("RuntimeException", ["⟪010210⟫"]);
    }
    $.action = R.copy(R.at($.m, 1));
    $.arg = R.copy((R.lookup($.post, "arg", true) ?? ""));
    if (R.bool((R.bool(c.f.in_array($.action, R.list(["move", "rush", "use", "feed", "drop", "parcel"]), true)) && R.bool(!R.bool(c.f.ctype_digit($.arg)))))) {
      throw c.create("RuntimeException", ["⟪010211⟫"]);
    }
    return R.list([R.copy($.action), R.copy($.arg), R.copy((R.lookup($.post, "extra", true) ?? ""))]);
    return null;
  });
  c.declare("flash_http", function rule_flash_http(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["kind"]);
    try {
      R.alias(R.slot($, "now"), R.slot(c.globals, "now"));
      R.alias(R.slot($, "gamevars"), R.slot(c.globals, "gamevars"));
      R.alias(R.slot($, "gamestate"), R.slot(c.globals, "gamestate"));
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      R.alias(R.slot($, "pdata"), R.slot(c.globals, "pdata"));
      R.alias(R.slot($, "mode"), R.slot(c.globals, "mode"));
      R.alias(R.slot($, "cmd"), R.slot(c.globals, "cmd"));
      R.alias(R.slot($, "main"), R.slot(c.globals, "main"));
      R.alias(R.slot($, "flash_cmd_template"), R.slot(c.globals, "flash_cmd_template"));
      R.alias(R.slot($, "flash_cmd_vars"), R.slot(c.globals, "flash_cmd_vars"));
      R.alias(R.slot($, "opendialog"), R.slot(c.globals, "opendialog"));
      c.include((R.str(c.constant("GAME_ROOT")) + R.str("include/game.func.php")), $, true, true);
      c.include((R.str(c.constant("GAME_ROOT")) + R.str("include/game/quest.func.php")), $, true, true);
      $.p = null;
      $.error = "";
      $.user = null;
      $.log = "";
      $.cmd = "";
      $.main = "";
      $.mode = "command";
      $.flash_cmd_template = "";
      $.flash_cmd_vars = R.record();
      $.opendialog = "";
      try {
        $.user = R.copy(c.f.flash_authorized());
        if (R.bool(!R.bool(c.f.flash_lock()))) {
          throw c.create("RuntimeException", ["⟪010212⟫"]);
        }
        if (R.bool(!R.bool(R.lookup($.gamevars, "flash")))) {
          throw c.create("RuntimeException", ["⟪010213⟫"]);
        }
        $.p = R.copy(c.f.flash_read_player());
        if (R.bool((R.bool($.p) && R.bool(!R.eq(R.at($.p, "name"), R.at($.user, "username"), true))))) {
          $.p = null;
          throw c.create("RuntimeException", ["⟪010214⟫"]);
        }
        if (R.bool($.p)) {
          R.alias(R.slot($, "pdata"), R.slot($, "p"));
          c.f.flash_tick(R.slot($, "p"));
        }
        if (R.bool((R.bool((R.bool(R.eq($.kind, "join", true)) && R.bool(!R.bool($.p)))) && R.bool(R.eq((R.lookup(c.globals._SERVER, "REQUEST_METHOD", true) ?? "GET"), "POST", true))))) {
          if (R.bool((R.bool(!R.bool(c.f.is_string((R.lookup(c.globals._POST, "flash_csrf", true) ?? null)))) || R.bool(!R.bool(c.f.hash_equals(c.f.flash_join_token($.user), R.at(c.globals._POST, "flash_csrf"))))))) {
            throw c.create("RuntimeException", ["⟪010215⟫"]);
          }
          $.weapon = R.copy((R.lookup(c.globals._POST, "weapon", true) ?? ""));
          $.club = R.copy((R.lookup(c.globals._POST, "club", true) ?? "0"));
          if (R.bool((R.bool(!R.bool(c.f.is_string($.weapon))) || R.bool(!R.bool(c.f.is_scalar($.club)))))) {
            throw c.create("RuntimeException", ["⟪010216⟫"]);
          }
          $.p = R.copy(c.f.flash_join($.user, $.weapon, R.int($.club)));
          R.alias(R.slot($, "pdata"), R.slot($, "p"));
        }
        if (R.bool((R.bool($.p) && R.bool(R.eq($.kind, "command", true))))) {
          if (R.bool(!R.eq((R.lookup(c.globals._SERVER, "REQUEST_METHOD", true) ?? ""), "POST", true))) {
            throw c.create("RuntimeException", ["⟪010217⟫"]);
          }
          ((_items4) => {
            $.action = R.copy(R.at(_items4, 0));
            $.arg = R.copy(R.at(_items4, 1));
            $.extra = R.copy(R.at(_items4, 2));
            return _items4;
          })(R.copy(c.f.flash_validate_command($.p, c.globals._POST)));
          if (R.bool(!R.eq($.action, "status", true))) {
            R.increment(R.child(R.child(R.child(R.slot($, "p"), "clbpara"), "flash"), "revision"), 1, true);
            R.increment(R.child(R.child(R.child(R.slot($, "p"), "clbpara"), "flash"), "clicks"), 1, true);
            R.increment(R.child(R.child(R.child(R.slot($, "p"), "clbpara"), "flash"), "stage_clicks"), 1, true);
            c.f.flash_action(R.slot($, "p"), $.action, $.arg, $.extra);
          }
        }
        if (R.bool($.p)) {
          c.f.flash_settle(R.slot($, "p"));
        }
      } catch (_error) {
        if (c.catches(_error, "RuntimeException")) {
          $.e = _error;
          $.error = R.copy($.e.getMessage());
          if (R.bool($.p)) {
            c.f.flash_settle(R.slot($, "p"));
          }
        } else throw _error;
      }
      if (R.bool((R.bool($.p) && R.bool(!R.eq($.log, "", true))))) {
        R.child(R.child(R.child(R.slot($, "p"), "clbpara"), "flash"), "last_log").value = R.copy($.log);
        c.f.player_save($.p);
      }
      if (R.bool((R.bool($.p) && R.bool(R.eq($.log, "", true))))) {
        $.log = R.copy((R.lookup(R.lookup(R.lookup($.p, "clbpara", true), "flash", true), "last_log", true) ?? ""));
        if (R.bool(R.eq($.log, "", true))) {
          $.scene = R.copy(R.at(R.at(R.at($.p, "clbpara"), "flash"), "scene"));
          c.f.flash_story(R.slot($, "p"), R.at($.scene, "title"), R.at($.scene, "text"));
        }
      }
      if (R.bool(!R.eq($.error, "", true))) {
        R.modify(R.slot($, "log"), ".", (R.str((R.str("<span class=\"yellow\" role=\"alert\">") + R.str(c.f.flash_html($.error)))) + R.str("</span><br>")));
      }
      if (R.bool(R.eq($.kind, "command", true))) {
        if (R.bool(c.f.ob_get_level())) {
          c.f.ob_clean();
        }
        c.f.header("Content-Type: application/json; charset=utf-8");
        c.f.header("Cache-Control: no-store");
        c.emit(c.f.json_encode((R.bool($.p) ? c.f.flash_game_view($.p, true) : R.dict(["url", "valid.php"])), c.constant("JSON_UNESCAPED_UNICODE")));
        return null;
      }
      if (R.bool((R.bool((R.bool(R.eq($.kind, "end", true)) && R.bool($.p))) && R.bool(!R.bool(!R.bool(R.lookup(R.lookup(R.lookup($.p, "clbpara", true), "flash", true), "result"))))))) {
        ((_items5) => {
          $.etitle = R.copy(R.at(_items5, 0));
          $.etext = R.copy(R.at(_items5, 1));
          return _items5;
        })(R.copy(c.f.flash_ending_copy($.p)));
        $.extras = "";
        if (R.bool(!R.bool(c.f.in_array(R.at(R.at(R.at($.p, "clbpara"), "flash"), "result"), R.list(["lost", "escape_bad"]), true)))) {
          const _loop6Source = c.f.flash_ending_extras($.p);
          _loop6: for (const _loop6Key of R.keys(_loop6Source)) {
            c.tick();
            $.k = _loop6Key;
            $.v = R.copy(_loop6Source[_loop6Key]);
            R.modify(R.slot($, "extras"), ".", (R.str((R.str((R.str((R.str("<p><strong class=\"yellow\">") + R.str(c.f.flash_html($.k)))) + R.str("</strong>："))) + R.str(c.f.flash_html($.v)))) + R.str("</p>")));
          }
        }
        if (R.bool(c.f.ob_get_level())) {
          c.f.ob_clean();
        }
        c.f.header("Cache-Control: no-store");
        R.extract($, c.globals, c.constant("EXTR_SKIP"));
        $.flash_body = (R.str((R.str((R.str((R.str((R.str((R.str("<h2>") + R.str(c.f.flash_html($.etitle)))) + R.str("</h2><p>"))) + R.str(c.f.flash_html($.etext)))) + R.str("</p>"))) + R.str($.extras))) + R.str("<p><a href=\"index.php\">⟪010135⟫</a></p>"));
        c.replayEnding = $.flash_body.slice(0, $.flash_body.lastIndexOf("<p><a href="));
        c.include(c.f.template("flash"), $, false, false);
        return null;
      }
      if (R.bool(c.f.ob_get_level())) {
        c.f.ob_clean();
      }
      c.f.header("Cache-Control: no-store");
      if (R.bool($.p)) {
        c.emit(c.f.flash_game_view($.p));
      } else {
        R.extract($, c.globals, c.constant("EXTR_SKIP"));
        $.flash_body = R.copy(c.f.flash_join_panel($.user, $.error));
        c.include(c.f.template("flash"), $, false, false);
      }
      return null;
    } finally { R.release($); }
  });
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  c.include((R.str("/gamedata/ruleset/FLASH/include") + R.str("/flash.content.php")), $, true, true);
  c.include((R.str("/gamedata/ruleset/FLASH/include") + R.str("/flash.world.php")), $, true, true);
  c.include((R.str("/gamedata/ruleset/FLASH/include") + R.str("/flash.state.php")), $, true, true);
  c.include((R.str("/gamedata/ruleset/FLASH/include") + R.str("/flash.combat.php")), $, true, true);
  c.include((R.str("/gamedata/ruleset/FLASH/include") + R.str("/flash.actions.php")), $, true, true);
  c.include((R.str("/gamedata/ruleset/FLASH/include") + R.str("/flash.native.php")), $, true, true);
  c.include((R.str("/gamedata/ruleset/FLASH/include") + R.str("/flash.ui.php")), $, true, true);
  return 1;
}
