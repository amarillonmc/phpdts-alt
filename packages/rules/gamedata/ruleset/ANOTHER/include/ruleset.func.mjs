// BUFFALO · gamedata/ruleset/ANOTHER/include/ruleset.func.php · f9b507c
import * as R from "../../../../../engine/values.mjs"

export default function run(c, $) {
  c.declare("ruleset_round_init_hook", function rule_ruleset_round_init_hook(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["mode"]);
    try {
      R.alias(R.slot($, "now"), R.slot(c.globals, "now"));
      if (R.bool(R.arithmetic($.mode, "&", R.arithmetic(R.arithmetic(4, "|", 8), "|", 16)))) {
        c.f.another_seed_world($.now, $.mode);
      }
      return null;
    } finally { R.release($); }
  });
  c.declare("ruleset_round_clock_hook", function rule_ruleset_round_clock_hook(..._args) {
    const $ = R.bindArgs(R.scope(), _args, []);
    try {
      R.alias(R.slot($, "gamestate"), R.slot(c.globals, "gamestate"));
      R.alias(R.slot($, "now"), R.slot(c.globals, "now"));
      R.alias(R.slot($, "starttime"), R.slot(c.globals, "starttime"));
      R.alias(R.slot($, "areanum"), R.slot(c.globals, "areanum"));
      R.alias(R.slot($, "arealist"), R.slot(c.globals, "arealist"));
      R.alias(R.slot($, "areatime"), R.slot(c.globals, "areatime"));
      R.alias(R.slot($, "weather"), R.slot(c.globals, "weather"));
      if (R.bool((R.cmp($.gamestate, 20) < 0))) {
        return true;
      }
      if (R.bool(!R.bool(c.f.function_exists("create_dummy_playerdata")))) {
        c.include((R.str(c.constant("GAME_ROOT")) + R.str("include/game.func.php")), $, true, true);
      }
      $.room = R.copy(c.f.another_read_room());
      $.players = R.copy(c.f.another_read_players());
      $.old_room = R.copy($.room);
      $.old_players = R.copy($.players);
      c.f.another_tick(R.slot($, "room"), R.slot($, "players"), $.now, $.starttime);
      if (R.bool(!R.bool(R.lookup($.room, "result")))) {
        c.f.another_spawn_mirrors(R.slot($, "room"), R.slot($, "players"), $.now, $.starttime);
      }
      $.arealist = R.copy(c.f.array_merge(R.list([0]), R.at($.room, "closed")));
      $.areanum = R.copy(c.f.count(R.at($.room, "closed")));
      $.areatime = R.add($.starttime, R.at(c.f.another_config(), "deadline"));
      const _loop1Source = R.at(c.f.another_config(), "zones");
      _loop1: for (const _loop1Key of R.keys(_loop1Source)) {
        c.tick();
        $.seconds = _loop1Key;
        $.maps = R.copy(_loop1Source[_loop1Key]);
        if (R.bool((R.cmp(R.add($.starttime, $.seconds), $.now) > 0))) {
          $.areatime = R.add($.starttime, $.seconds);
          break _loop1;
        }
      }
      if (R.bool(!R.bool(!R.bool(R.lookup($.room, "entry_closed"))))) {
        $.gamestate = 30;
      }
      if (R.bool((R.lookup($.room, "weather") != null))) {
        $.weather = R.copy(R.at($.room, "weather"));
      }
      c.f.another_save_world($.room, $.players, $.old_room, $.old_players);
      c.f.another_record_result(R.slot($, "room"), R.slot($, "players"));
      return true;
      return null;
    } finally { R.release($); }
  });
  c.declare("ruleset_get_team_winners_hook", function rule_ruleset_get_team_winners_hook(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["winmode","winner_data"]);
    try {
      R.alias(R.slot($, "gamevars"), R.slot(c.globals, "gamevars"));
      $.names = R.record();
      $.players = R.copy(c.f.another_read_players());
      const _loop2Source = (R.lookup(R.lookup(R.lookup($.gamevars, "another", true), "result", true), "winners", true) ?? R.record());
      _loop2: for (const _loop2Key of R.keys(_loop2Source)) {
        c.tick();
        $.id = R.copy(_loop2Source[_loop2Key]);
        if (R.bool((R.lookup($.players, $.id) != null))) {
          $.name = R.copy(c.f.another_owner(R.at($.players, $.id)));
          if (R.bool((R.bool(!R.eq($.name, "", true)) && R.bool(!R.bool(c.f.in_array($.name, $.names, true)))))) {
            R.child(R.slot($, "names")).value = R.copy($.name);
          }
        }
      }
      return $.names;
      return null;
    } finally { R.release($); }
  });
  c.declare("ruleset_should_auto_gameover", function rule_ruleset_should_auto_gameover(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["alive","context"]);
    if (_args.length <= 1) $.context = "";
    return false;
    return null;
  });
  c.declare("ruleset_valid_page_hook", function rule_ruleset_valid_page_hook(..._args) {
    const $ = R.bindArgs(R.scope(), _args, []);
    c.f.another_http_page("join");
    return true;
    return null;
  });
  c.declare("ruleset_game_page_hook", function rule_ruleset_game_page_hook(..._args) {
    const $ = R.bindArgs(R.scope(), _args, []);
    c.f.another_http_page("game");
    return true;
    return null;
  });
  c.declare("ruleset_command_page_hook", function rule_ruleset_command_page_hook(..._args) {
    const $ = R.bindArgs(R.scope(), _args, []);
    c.f.another_http_page("command");
    return true;
    return null;
  });
  c.declare("ruleset_ending_page_hook", function rule_ruleset_ending_page_hook(..._args) {
    const $ = R.bindArgs(R.scope(), _args, []);
    c.f.another_http_page("game");
    return true;
    return null;
  });
  c.declare("another_http_page", function rule_another_http_page(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["surface"]);
    try {
      R.alias(R.slot($, "now"), R.slot(c.globals, "now"));
      R.alias(R.slot($, "starttime"), R.slot(c.globals, "starttime"));
      R.alias(R.slot($, "gamestate"), R.slot(c.globals, "gamestate"));
      if (R.bool(!R.bool(c.f.function_exists("create_dummy_playerdata")))) {
        c.include((R.str(c.constant("GAME_ROOT")) + R.str("include/game.func.php")), $, true, true);
      }
      c.include((R.str("/gamedata/ruleset/ANOTHER/include") + R.str("/another.ui.php")), $, true, true);
      try {
        $.user = R.copy(c.f.another_authorized_user());
        c.f.another_lock();
      } catch (_error) {
        if (c.catches(_error, "RuntimeException")) {
          $.e = _error;
          c.f.http_response_code(403);
          c.emit(c.f.another_html($.e.getMessage()));
          return null;
        } else throw _error;
      }
      $.room = R.copy(c.f.another_read_room());
      $.players = R.copy(c.f.another_read_players());
      $.old_room = R.copy($.room);
      $.old_players = R.copy($.players);
      $.error = "";
      if (R.bool((R.cmp($.gamestate, 20) >= 0))) {
        c.f.another_tick(R.slot($, "room"), R.slot($, "players"), $.now, $.starttime);
      }
      $.ids = R.copy(c.f.another_current_player_ids($.players, R.at($.user, "username")));
      $.input = R.copy(c.globals._POST);
      $.is_post = (R.bool((R.lookup(c.globals._SERVER, "REQUEST_METHOD") != null)) && R.bool(R.eq(R.at(c.globals._SERVER, "REQUEST_METHOD"), "POST", true)));
      $.csrf = R.copy(c.f.another_csrf($.user));
      $.primary = R.copy((R.bool($.ids) ? R.at($.ids, 0) : 0));
      $.seq = R.copy((R.bool($.primary) ? R.int((R.lookup(R.lookup(R.lookup(R.lookup($.players, $.primary, true), "clbpara", true), "another", true), "request_seq", true) ?? 0)) : 0));
      $.active = R.copy((R.bool($.primary) ? R.int((R.lookup(R.lookup(R.lookup(R.lookup($.players, $.primary, true), "clbpara", true), "another", true), "active_pid", true) ?? $.primary)) : 0));
      if (R.bool(!R.bool(c.f.in_array($.active, $.ids, true)))) {
        $.active = R.copy($.primary);
      }
      if (R.bool((R.bool($.active) && R.bool((R.cmp(R.at(R.at($.players, $.active), "hp"), 0) <= 0))))) {
        const _loop3Source = $.ids;
        _loop3: for (const _loop3Key of R.keys(_loop3Source)) {
          c.tick();
          $.id = R.copy(_loop3Source[_loop3Key]);
          if (R.bool((R.cmp(R.at(R.at($.players, $.id), "hp"), 0) > 0))) {
            $.active = R.copy($.id);
            break _loop3;
          }
        }
      }
      if (R.bool($.is_post)) {
        try {
          if (R.bool((R.bool((R.bool(!R.bool((R.lookup($.input, "csrf") != null))) || R.bool(!R.bool(c.f.is_string(R.at($.input, "csrf")))))) || R.bool(!R.bool(c.f.hash_equals($.csrf, R.at($.input, "csrf"))))))) {
            throw c.create("RuntimeException", ["⟪007809⟫"]);
          }
          if (R.bool((R.bool(!R.bool($.primary)) && R.bool(R.eq($.surface, "join", true))))) {
            if (R.bool((R.cmp($.gamestate, 20) < 0))) {
              throw c.create("RuntimeException", ["⟪007810⟫"]);
            }
            c.f.another_join($.user, $.input, R.slot($, "room"), R.slot($, "players"), $.now);
            $.ids = R.copy(c.f.another_current_player_ids($.players, R.at($.user, "username")));
            $.primary = R.copy(($.active = R.copy(R.at($.ids, 0))));
          } else if (R.bool((R.bool($.primary) && R.bool(R.eq($.surface, "command", true))))) {
            if (R.bool((R.bool((R.bool(!R.bool((R.lookup($.input, "seq") != null))) || R.bool(!R.bool(c.f.is_scalar(R.at($.input, "seq")))))) || R.bool(!R.eq(R.str($.seq), R.str(R.at($.input, "seq")), true))))) {
              throw c.create("RuntimeException", ["⟪007811⟫"]);
            }
            R.child(R.child(R.child(R.child(R.slot($, "players"), $.primary), "clbpara"), "another"), "request_seq").value = R.increment(R.slot($, "seq"), 1, false);
            $.action = R.copy((R.bool((R.bool((R.lookup($.input, "action") != null)) && R.bool(c.f.is_string(R.at($.input, "action"))))) ? R.at($.input, "action") : ""));
            if (R.bool(R.eq($.action, "switch", true))) {
              $.to = R.copy((R.bool((R.bool((R.lookup($.input, "target_pid") != null)) && R.bool(c.f.is_scalar(R.at($.input, "target_pid"))))) ? R.int(R.at($.input, "target_pid")) : 0));
              if (R.bool(!R.bool(c.f.in_array($.to, $.ids, true)))) {
                throw c.create("RuntimeException", ["⟪007812⟫"]);
              }
              if (R.bool(!R.eq($.active, $.to, true))) {
                c.f.another_switch_notice(R.slot($, "players"), $.to, $.now);
              }
              $.active = R.copy($.to);
            } else {
              const _loop4Source = $.input;
              _loop4: for (const _loop4Key of R.keys(_loop4Source)) {
                c.tick();
                $.value = R.copy(_loop4Source[_loop4Key]);
                if (R.bool(!R.bool(c.f.is_scalar($.value)))) {
                  throw c.create("RuntimeException", ["⟪007813⟫"]);
                }
              }
              $.messages = R.record();
              $.now_ms = R.add((R.num($.now) * R.num(1000)), R.int(c.f.floor((R.num((R.num(c.f.microtime(true)) - R.num(c.f.floor(c.f.microtime(true))))) * R.num(1000)))));
              c.f.another_action(R.slot($, "room"), R.slot($, "players"), $.active, $.action, $.input, $.now, R.slot($, "messages"), $.now_ms);
              const _loop5Source = $.messages;
              _loop5: for (const _loop5Key of R.keys(_loop5Source)) {
                c.tick();
                $.message = R.copy(_loop5Source[_loop5Key]);
                c.f.another_personal_notice(R.child(R.slot($, "players"), $.active), $.message, $.now);
              }
            }
          }
        } catch (_error) {
          if (c.catches(_error, "RuntimeException")) {
            $.e = _error;
            $.error = R.copy($.e.getMessage());
          } else throw _error;
        }
      }
      if (R.bool($.primary)) {
        R.child(R.child(R.child(R.child(R.slot($, "players"), $.primary), "clbpara"), "another"), "active_pid").value = R.copy($.active);
      }
      c.f.another_save_world($.room, $.players, $.old_room, $.old_players);
      c.f.another_record_result(R.slot($, "room"), R.slot($, "players"));
      $.csrf = R.copy(c.f.another_csrf($.user));
      $.body = R.copy(c.f.another_render_body($.room, $.players, R.at($.user, "username"), $.active, $.seq, $.csrf, $.now, !R.bool($.primary), $.error));
      if (R.bool(R.eq($.surface, "command", true))) {
        if (R.bool(c.f.ob_get_level())) {
          c.f.ob_clean();
        }
        c.f.header("Content-Type: application/json; charset=utf-8");
        c.f.header("Cache-Control: no-store");
        c.emit(c.f.json_encode(R.dict(["html", R.copy($.body), "seq", R.copy($.seq), "csrf", R.copy($.csrf), "ended", !R.bool(!R.bool(R.lookup($.room, "result")))]), c.constant("JSON_UNESCAPED_UNICODE")));
      } else if (R.bool((R.bool((R.bool((R.bool(R.eq($.surface, "join", true)) && R.bool($.primary))) && R.bool($.is_post))) && R.bool(!R.bool($.error))))) {
        c.f.header("Location: game.php");
      } else {
        c.f.another_render_page($.body);
      }
      return null;
    } finally { R.release($); }
  });
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  c.include((R.str("/gamedata/ruleset/ANOTHER/include") + R.str("/another.config.php")), $, true, true);
  c.include((R.str("/gamedata/ruleset/ANOTHER/include") + R.str("/another.talents.php")), $, true, true);
  c.include((R.str("/gamedata/ruleset/ANOTHER/include") + R.str("/another.items.php")), $, true, true);
  c.include((R.str("/gamedata/ruleset/ANOTHER/include") + R.str("/another.combat.php")), $, true, true);
  c.include((R.str("/gamedata/ruleset/ANOTHER/include") + R.str("/another.core.php")), $, true, true);
  c.include((R.str("/gamedata/ruleset/ANOTHER/include") + R.str("/another.actions.php")), $, true, true);
  c.include((R.str("/gamedata/ruleset/ANOTHER/include") + R.str("/another.account.php")), $, true, true);
  return 1;
}
