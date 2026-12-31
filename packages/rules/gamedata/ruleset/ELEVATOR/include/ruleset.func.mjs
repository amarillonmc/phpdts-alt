// BUFFALO · gamedata/ruleset/ELEVATOR/include/ruleset.func.php · f9b507c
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
  c.declare("ruleset_round_init_hook", function rule_ruleset_round_init_hook(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["mode"]);
    try {
      R.alias(R.slot($, "gamevars"), R.slot(c.globals, "gamevars"));
      R.alias(R.slot($, "starttime"), R.slot(c.globals, "starttime"));
      R.alias(R.slot($, "now"), R.slot(c.globals, "now"));
      R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
      R.alias(R.slot($, "tablepre"), R.slot(c.globals, "tablepre"));
      R.alias(R.slot($, "arealist"), R.slot(c.globals, "arealist"));
      R.alias(R.slot($, "areanum"), R.slot(c.globals, "areanum"));
      R.alias(R.slot($, "weather"), R.slot(c.globals, "weather"));
      if (R.bool(!R.bool((R.bool(R.arithmetic($.mode, "&", 4)) || R.bool(!R.bool(R.lookup($.gamevars, "elevator"))))))) {
        return null;
      }
      c.include((R.str(c.constant("GAME_ROOT")) + R.str("include/game.func.php")), $, true, true);
      c.f.elevator_ensure_schema();
      $.db.query(("DELETE FROM " + R.str($.tablepre) + "elevator_floor"));
      R.child(R.slot($, "gamevars"), "elevator").value = R.copy(c.f.elevator_room(((_v) => R.bool(_v) ? _v : $.now)($.starttime)));
      R.alias(R.slot($, "e"), R.child(R.slot($, "gamevars"), "elevator"));
      c.f.elevator_round_skill_pool();
      const _loop1Source = c.f.array_merge(c.f.range(1, 7), c.f.range((-R.num(1)), (-R.num(8))));
      _loop1: for (const _loop1Key of R.keys(_loop1Source)) {
        c.tick();
        $.floor = R.copy(_loop1Source[_loop1Key]);
        R.child(R.child(R.slot($, "e"), "plan"), $.floor).value = R.copy(c.f.elevator_blueprint($.floor));
      }
      c.f.rr_create_recipes(c.f.elevator_config("recipe_count"));
      c.f.elevator_materialize_floor(R.slot($, "e"), 1, $.now);
      $.merchant = R.copy(c.f.rr_generate_npc(7, 0, 15, 0));
      R.child(R.slot($, "merchant"), "type").value = 98;
      R.child(R.slot($, "merchant"), "pls").value = 9000;
      R.child(R.slot($, "merchant"), "pgroup").value = 250;
      R.child(R.slot($, "merchant"), "name").value = "⟪008450⟫";
      R.child(R.slot($, "merchant"), "clbpara").value = R.dict(["elevator_merchant", true, "hostile", 0]);
      c.f.elevator_insert_npc($.merchant, $.now);
      $.arealist = R.list([0]);
      $.areanum = 0;
      $.weather = 0;
      c.f.elevator_refresh_maps();
      c.f.save_gameinfo();
      return null;
    } finally { R.release($); }
  });
  c.declare("ruleset_round_clock_hook", function rule_ruleset_round_clock_hook(..._args) {
    const $ = R.bindArgs(R.scope(), _args, []);
    try {
      R.alias(R.slot($, "gamestate"), R.slot(c.globals, "gamestate"));
      R.alias(R.slot($, "gamevars"), R.slot(c.globals, "gamevars"));
      c.include((R.str(c.constant("GAME_ROOT")) + R.str("include/game.func.php")), $, true, true);
      c.f.elevator_ensure_schema();
      if (R.bool(!R.bool(!R.bool(R.lookup($.gamevars, "elevator"))))) {
        c.f.elevator_round_skill_pool();
      }
      if (R.bool((R.cmp($.gamestate, 20) >= 0))) {
        c.f.elevator_request_tick();
      } else if (R.bool(!R.bool(!R.bool(R.lookup($.gamevars, "elevator"))))) {
        c.f.elevator_refresh_maps();
      }
      return true;
      return null;
    } finally { R.release($); }
  });
  c.declare("ruleset_command_request_begin_hook", function rule_ruleset_command_request_begin_hook(..._args) {
    const $ = R.bindArgs(R.scope(), _args, []);
    if (R.bool(!R.bool(c.f.elevator_lock()))) {
      return false;
    }
    c.f.elevator_request_tick();
    return true;
    return null;
  });
  c.declare("ruleset_game_page_hook", function rule_ruleset_game_page_hook(..._args) {
    const $ = R.bindArgs(R.scope(), _args, []);
    if (R.bool(!R.bool(c.f.elevator_lock()))) {
      c.f.gexit("⟪008794⟫", "/gamedata/ruleset/ELEVATOR/include/ruleset.func.php", 53);
    }
    c.f.elevator_request_tick();
    return false;
    return null;
  });
  c.declare("ruleset_player_init_hook", function rule_ruleset_player_init_hook(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["p"], [0]);
    try {
      const _loop2Source = R.list(["pid", "pls", "pgroup", "type"]);
      _loop2: for (const _loop2Key of R.keys(_loop2Source)) {
        c.tick();
        $.key = R.copy(_loop2Source[_loop2Key]);
        R.child(R.slot($, "p"), $.key).value = R.int(R.at($.p, $.key));
      }
      c.f.elevator_player_maps($.p);
      return null;
    } finally { R.release($); }
  });
  c.declare("ruleset_command_page_hook", function rule_ruleset_command_page_hook(..._args) {
    const $ = R.bindArgs(R.scope(), _args, []);
    try {
      if (R.bool(!R.eq((R.lookup(c.globals._POST, "command", true) ?? ""), "elevator_status", true))) {
        return false;
      }
      R.alias(R.slot($, "gamevars"), R.slot(c.globals, "gamevars"));
      R.alias(R.slot($, "now"), R.slot(c.globals, "now"));
      R.alias(R.slot($, "gamestate"), R.slot(c.globals, "gamestate"));
      try {
        c.f.elevator_authorized();
        if (R.bool(!R.bool(c.f.elevator_lock()))) {
          throw c.create("RuntimeException", ["⟪008698⟫"]);
        }
        c.f.elevator_request_tick();
        $.players = R.copy(c.f.elevator_read_players());
        $.p = null;
        const _loop3Source = $.players;
        _loop3: for (const _loop3Key of R.keys(_loop3Source)) {
          c.tick();
          $.row = R.copy(_loop3Source[_loop3Key]);
          if (R.bool(R.eq(R.at($.row, "name"), R.at(c.globals, "cuser"), true))) {
            $.p = R.copy($.row);
          }
        }
        if (R.bool(!R.bool($.p))) {
          throw c.create("RuntimeException", ["⟪008795⟫"]);
        }
        if (R.bool((R.bool(!R.bool(c.f.is_string((R.lookup(c.globals._POST, "el_csrf", true) ?? null)))) || R.bool(!R.bool(c.f.hash_equals(R.at(R.at(R.at($.p, "clbpara"), "elevator"), "csrf"), R.at(c.globals._POST, "el_csrf"))))))) {
          throw c.create("RuntimeException", ["⟪008796⟫"]);
        }
        R.child(R.child(R.child(R.slot($, "p"), "clbpara"), "elevator"), "last_seen").value = R.copy($.now);
        c.f.player_save($.p);
        $.response = R.dict(["innerHTML", R.dict(["elevator-panel", R.copy(c.f.elevator_panel($.p, R.at($.gamevars, "elevator"), $.now))])]);
        if (R.bool((R.bool((R.bool((R.lookup(c.globals._POST, "el_pls") != null)) && R.bool(c.f.is_scalar(R.at(c.globals._POST, "el_pls"))))) && R.bool(!R.eq(R.int(R.at(c.globals._POST, "el_pls")), R.int(R.at($.p, "pls")), true))))) {
          R.child(R.slot($, "response"), "url").value = "game.php";
        }
        if (R.bool((R.bool(!R.bool(c.f.elevator_active($.p))) || R.bool(!R.bool($.gamestate))))) {
          R.child(R.slot($, "response"), "url").value = "end.php";
        }
      } catch (_error) {
        if (c.catches(_error, "RuntimeException")) {
          $.ex = _error;
          $.response = R.dict(["innerHTML", R.dict(["notice", R.copy(c.f.elevator_html($.ex.getMessage()))])]);
        } else throw _error;
      }
      c.f.ob_clean();
      c.f.header("Content-Type: application/json; charset=utf-8");
      c.f.header("Cache-Control: no-store");
      c.emit(c.f.json_encode($.response, c.constant("JSON_UNESCAPED_UNICODE")));
      return true;
      return null;
    } finally { R.release($); }
  });
  c.declare("ruleset_command_prepare_hook", function rule_ruleset_command_prepare_hook(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["p","command"], [0]);
    try {
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      R.alias(R.slot($, "now"), R.slot(c.globals, "now"));
      R.alias(R.slot($, "gamevars"), R.slot(c.globals, "gamevars"));
      R.alias(R.slot($, "mode"), R.slot(c.globals, "mode"));
      R.alias(R.slot($, "moveto"), R.slot(c.globals, "moveto"));
      R.child(R.child(R.child(R.slot($, "p"), "clbpara"), "elevator"), "last_seen").value = R.copy($.now);
      try {
        c.f.elevator_validate_request(R.slot($, "p"));
        if (R.bool(!R.bool(c.f.elevator_active($.p)))) {
          throw c.create("RuntimeException", ["⟪008797⟫"]);
        }
        if (R.bool(R.eq(c.f.strpos($.command, "elevator_"), 0, true))) {
          $.raw = R.copy((R.lookup(c.globals._POST, "el_args", true) ?? "{}"));
          if (R.bool((R.bool(!R.bool(c.f.is_string($.raw))) || R.bool((R.cmp(c.f.strlen($.raw), 3000) > 0))))) {
            throw c.create("RuntimeException", ["⟪007813⟫"]);
          }
          $.a = R.copy(c.f.json_decode($.raw, true));
          if (R.bool(!R.bool(c.f.is_array($.a)))) {
            throw c.create("RuntimeException", ["⟪007813⟫"]);
          }
          const _loop4Source = $.a;
          _loop4: for (const _loop4Key of R.keys(_loop4Source)) {
            c.tick();
            $.v = R.copy(_loop4Source[_loop4Key]);
            if (R.bool(!R.bool(c.f.is_scalar($.v)))) {
              throw c.create("RuntimeException", ["⟪007813⟫"]);
            }
          }
          c.f.elevator_action(R.child(R.slot($, "gamevars"), "elevator"), R.slot($, "p"), $.command, $.a, $.now);
          return false;
        }
        if (R.bool((R.cmp((R.lookup(R.lookup(R.lookup($.p, "clbpara", true), "elevator", true), "stun_until", true) ?? 0), $.now) > 0))) {
          throw c.create("RuntimeException", ["⟪008798⟫"]);
        }
        if (R.bool(R.eq($.command, "move", true))) {
          if (R.bool((R.bool(!R.bool(c.f.is_scalar($.moveto))) || R.bool(!R.bool(c.f.elevator_check_move($.p, R.int($.moveto))))))) {
            throw c.create("RuntimeException", ["⟪008799⟫"]);
          }
        }
        if (R.bool((R.bool(R.eq($.command, "search", true)) && R.bool((R.bool((R.bool(!R.bool(!R.bool(R.lookup(R.lookup(R.lookup($.p, "clbpara", true), "elevator", true), "in")))) || R.bool(R.eq(R.at(R.at(R.at($.p, "clbpara"), "elevator"), "floor"), (-R.num(8)), true)))) || R.bool(R.eq(R.int(R.at($.p, "pls")), c.f.elevator_pls(R.at(R.at(R.at($.p, "clbpara"), "elevator"), "floor")), true))))))) {
          throw c.create("RuntimeException", ["⟪008800⟫"]);
        }
        if (R.bool((R.bool(c.f.preg_match("/^(sp_shop|shop|depot|senditem|corpse_depot|team|sp_weapon|song|hack|hackmove|club22|club23)/", $.command)) || R.bool(c.f.in_array($.mode, R.list(["senditem", "shop", "depot"]), true))))) {
          throw c.create("RuntimeException", ["⟪008801⟫"]);
        }
        if (R.bool((R.bool(!R.bool(!R.bool(R.lookup($.p, "bid")))) && R.bool(c.f.in_array($.mode, R.list(["revcombat", "combat", "corpse"]), true))))) {
          $.enemy = R.copy(c.f.fetch_playerdata_by_pid(R.int(R.at($.p, "bid"))));
          if (R.bool((R.bool((R.bool(!R.bool($.enemy)) || R.bool(!R.bool(R.at($.enemy, "type"))))) || R.bool(!R.bool(c.f.elevator_can_fight($.p, $.enemy, true)))))) {
            throw c.create("RuntimeException", ["⟪008802⟫"]);
          }
        }
        return true;
      } catch (_error) {
        if (c.catches(_error, "RuntimeException")) {
          $.ex = _error;
          R.modify(R.slot($, "log"), ".", (R.str((R.str("<span class=\"yellow\">") + R.str(c.f.elevator_html($.ex.getMessage())))) + R.str("</span><br>")));
          return false;
        } else throw _error;
      }
      return null;
    } finally { R.release($); }
  });
  c.declare("ruleset_command_end_hook", function rule_ruleset_command_end_hook(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["p","command"], [0]);
    try {
      R.alias(R.slot($, "gamevars"), R.slot(c.globals, "gamevars"));
      R.alias(R.slot($, "now"), R.slot(c.globals, "now"));
      if (R.bool(!R.bool(!R.bool(R.lookup(c.globals, "elevator_used_item"))))) {
        $.used = R.copy(R.at(c.globals, "elevator_used_item"));
        $.after = R.copy(c.f.elevator_slot($.p, R.at($.used, "slot")));
        if (R.bool((R.bool(!R.eq(R.at($.after, "itm"), R.at(R.at($.used, "item"), "itm"), true)) || R.bool((R.cmp(R.at($.after, "itms"), R.at(R.at($.used, "item"), "itms")) < 0))))) {
          c.f.elevator_quest_event(R.slot($, "p"), "use", R.at($.used, "item"));
        }
        R.remove(c.globals, "elevator_used_item");
      }
      R.alias(R.slot($, "e"), R.child(R.slot($, "gamevars"), "elevator"));
      $.players = R.copy(c.f.elevator_read_players());
      $.before = R.copy($.players);
      R.child(R.slot($, "players"), R.at($.p, "pid")).value = R.copy($.p);
      if (R.bool((R.bool(R.at($.e, "event")) && R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.e, "event", true), "npcs"))))))) {
        $.alive = false;
        const _loop5Source = R.at(R.at($.e, "event"), "npcs");
        _loop5: for (const _loop5Key of R.keys(_loop5Source)) {
          c.tick();
          $.id = R.copy(_loop5Source[_loop5Key]);
          $.npc = R.copy(c.f.fetch_playerdata_by_pid($.id));
          if (R.bool((R.bool($.npc) && R.bool((R.cmp(R.at($.npc, "hp"), 0) > 0))))) {
            $.alive = true;
          }
        }
        if (R.bool(!R.bool($.alive))) {
          c.f.elevator_intrusion_finish(R.slot($, "e"), R.slot($, "players"), $.now, true);
        }
      }
      c.f.elevator_tick(R.slot($, "e"), R.slot($, "players"), $.now);
      $.p = R.copy(R.at($.players, R.at($.p, "pid")));
      c.f.elevator_save_players($.players, $.before);
      c.f.elevator_collect_empty_floors($.e, $.players);
      c.f.elevator_refresh_maps();
      c.f.save_gameinfo();
      const _loop6Source = $.players;
      _loop6: for (const _loop6Key of R.keys(_loop6Source)) {
        c.tick();
        $.person = R.copy(_loop6Source[_loop6Key]);
        if (R.bool(!R.bool(!R.bool(R.lookup(R.lookup(R.lookup($.person, "clbpara", true), "elevator", true), "result"))))) {
          c.f.elevator_record_result($.person);
        }
      }
      return null;
    } finally { R.release($); }
  });
  c.declare("ruleset_command_post_save_hook", function rule_ruleset_command_post_save_hook(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["p","command"], [0]);
    try {
      R.alias(R.slot($, "gamedata"), R.slot(c.globals, "gamedata"));
      R.alias(R.slot($, "gamevars"), R.slot(c.globals, "gamevars"));
      R.alias(R.slot($, "now"), R.slot(c.globals, "now"));
      R.child(R.slot($, "p"), "clbpara").value = R.copy(c.f.elevator_decode(R.at($.p, "clbpara")));
      R.child(R.child(R.slot($, "gamedata"), "innerHTML"), "elevator-panel").value = R.copy(c.f.elevator_panel($.p, R.at($.gamevars, "elevator"), $.now));
      c.f.elevator_player_maps($.p);
      return null;
    } finally { R.release($); }
  });
  c.declare("elevator_player_maps", function rule_elevator_player_maps(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["p"]);
    try {
      R.alias(R.slot($, "hplsinfo"), R.slot(c.globals, "hplsinfo"));
      if (R.bool(!R.bool(R.lookup(R.lookup($.p, "clbpara", true), "elevator")))) {
        return null;
      }
      $.base = R.copy(c.f.elevator_pls(R.at(R.at(R.at($.p, "clbpara"), "elevator"), "floor")));
      const _loop7Source = (R.lookup($.hplsinfo, 251, true) ?? R.record());
      _loop7: for (const _loop7Key of R.keys(_loop7Source)) {
        c.tick();
        $.key = _loop7Key;
        $.label = R.copy(_loop7Source[_loop7Key]);
        if (R.bool((R.bool((R.cmp($.key, $.base) < 0)) || R.bool((R.cmp($.key, R.add($.base, 15)) > 0))))) {
          R.remove(R.at($.hplsinfo, 251), $.key);
        }
      }
      return null;
    } finally { R.release($); }
  });
  c.declare("ruleset_move_allowed_hook", function rule_ruleset_move_allowed_hook(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["p","dest"], [0]);
    try {
      return c.f.elevator_check_move($.p, R.int($.dest));
      return null;
    } finally { R.release($); }
  });
  c.declare("ruleset_move_search_success_hook", function rule_ruleset_move_search_success_hook(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["p","command","forced"], [0]);
    if (_args.length <= 2) $.forced = false;
    try {
      R.alias(R.slot($, "now"), R.slot(c.globals, "now"));
      R.alias(R.slot($, "gamevars"), R.slot(c.globals, "gamevars"));
      if (R.bool(!R.bool($.forced))) {
        c.f.elevator_record_exploration(R.slot($, "p"), $.now);
        R.alias(R.slot($, "s"), R.child(R.child(R.slot($, "p"), "clbpara"), "elevator"));
        $.floor = R.copy(R.at($.s, "floor"));
        R.child(R.child(R.child(R.slot($, "s"), "floors"), $.floor), "actions").value = R.add((R.lookup(R.lookup(R.lookup($.s, "floors", true), $.floor, true), "actions", true) ?? 0), 1);
        const _loop8Source = (R.lookup(R.lookup(R.lookup($.s, "floors", true), $.floor, true), "quest_skip", true) ?? R.record());
        _loop8: for (const _loop8Key of R.keys(_loop8Source)) {
          c.tick();
          $.qid = _loop8Key;
          $.left = R.copy(_loop8Source[_loop8Key]);
          R.child(R.child(R.child(R.child(R.slot($, "s"), "floors"), $.floor), "quest_skip"), $.qid).value = R.copy(c.f.max(0, (R.num($.left) - R.num(1))));
        }
        c.f.elevator_quest_event(R.slot($, "p"), "explore");
        c.f.elevator_quest_reinforcements(R.slot($, "p"), $.now);
        if (R.bool((R.bool(c.f.elevator_has_skill($.p, 535)) && R.bool((R.cmp(c.f.mt_rand(1, 100), c.f.elevator_skill_value(535, "chance")) <= 0))))) {
          R.modify(R.child(R.slot($, "p"), "money"), "+", c.f.elevator_skill_value(535, "cash"));
        }
        if (R.bool(R.eq($.command, "move", true))) {
          R.increment(R.child(R.child(R.slot($, "gamevars"), "elevator"), "attention"), 1, true);
        }
      }
      return null;
    } finally { R.release($); }
  });
  c.declare("ruleset_encounter_allowed_hook", function rule_ruleset_encounter_allowed_hook(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["p","enemy"]);
    return c.f.elevator_can_fight($.p, $.enemy, true);
    return null;
  });
  c.declare("elevator_can_fight", function rule_elevator_can_fight(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["a","b","corpse"]);
    if (_args.length <= 2) $.corpse = false;
    try {
      R.alias(R.slot($, "gamevars"), R.slot(c.globals, "gamevars"));
      R.child(R.slot($, "a"), "clbpara").value = R.copy(c.f.elevator_decode(R.at($.a, "clbpara")));
      R.child(R.slot($, "b"), "clbpara").value = R.copy(c.f.elevator_decode(R.at($.b, "clbpara")));
      if (R.bool((R.bool(!R.eq(R.int(R.at($.a, "pls")), R.int(R.at($.b, "pls")), true)) || R.bool((R.bool(!R.bool(R.at($.a, "type"))) && R.bool(!R.bool(R.at($.b, "type")))))))) {
        return false;
      }
      const _loop9Source = R.list([R.copy($.a), R.copy($.b)]);
      _loop9: for (const _loop9Key of R.keys(_loop9Source)) {
        c.tick();
        $.p = R.copy(_loop9Source[_loop9Key]);
        if (R.bool((R.bool(!R.bool(R.lookup($.p, "type"))) && R.bool(!R.bool(c.f.elevator_active($.p)))))) {
          return false;
        }
        $.npc = R.copy((R.lookup(R.lookup($.p, "clbpara", true), "elevator_npc", true) ?? R.record()));
        if (R.bool(!R.bool(!R.bool(R.lookup($.npc, "quest"))))) {
          $.data = R.copy(c.f.elevator_floor_read(R.at($.npc, "floor")));
          $.row = R.copy((R.lookup(R.lookup($.data, "quests", true), R.at($.npc, "quest"), true) ?? R.record()));
          $.opponent = R.copy((R.bool(R.eq(R.at($.p, "pid"), R.at($.a, "pid"), true)) ? $.b : $.a));
          if (R.bool((R.bool((R.bool(!R.bool(R.lookup($.row, "owner"))) || R.bool(!R.eq(R.at($.row, "owner"), R.int(R.at($.opponent, "pid")))))) || R.bool(!R.bool(!R.bool(R.lookup($.row, "voided"))))))) {
            return false;
          }
        }
        $.duel = R.copy((R.lookup($.npc, "duel", true) ?? R.record()));
        if (R.bool((R.bool((R.cmp((R.lookup($.duel, "until", true) ?? 0), (R.lookup(c.globals, "now", true) ?? 0)) > 0)) && R.bool(!R.bool(c.f.in_array(R.int(R.at($.duel, "owner")), R.list([R.int(R.at($.a, "pid")), R.int(R.at($.b, "pid"))]), true)))))) {
          return false;
        }
        if (R.bool((R.bool((R.lookup($.npc, "owner") != null)) && R.bool(!R.bool(c.f.in_array(R.int(R.at($.npc, "owner")), R.list([R.int(R.at($.a, "pid")), R.int(R.at($.b, "pid"))]), true)))))) {
          return false;
        }
      }
      if (R.bool(R.eq(R.int(R.at($.a, "pls")), c.f.elevator_pls((-R.num(8))), true))) {
        return false;
      }
      if (R.bool(R.eq(R.int(R.at($.a, "pls")), 9000, true))) {
        if (R.bool(R.eq(R.at(R.at($.gamevars, "elevator"), "floor"), (-R.num(8)), true))) {
          return false;
        }
        $.npc = R.copy((R.bool(R.at($.a, "type")) ? $.a : $.b));
        if (R.bool(R.eq(R.int(R.at($.npc, "type")), 98, true))) {
          return !R.bool(!R.bool(R.lookup(R.lookup($.npc, "clbpara", true), "hostile")));
        }
        return (R.bool((R.bool(R.eq(R.int(R.at($.npc, "type")), 97, true)) && R.bool(!R.bool(!R.bool(R.lookup(R.lookup(R.lookup($.gamevars, "elevator", true), "event", true), "npcs")))))) && R.bool(c.f.in_array(R.int(R.at($.npc, "pid")), R.at(R.at(R.at($.gamevars, "elevator"), "event"), "npcs"), true)));
      }
      return c.f.in_array(R.int(((_v) => R.bool(_v) ? _v : R.at($.b, "type"))(R.at($.a, "type"))), R.list([96, 97, 98]), true);
      return null;
    } finally { R.release($); }
  });
  c.declare("ruleset_combat_allowed_hook", function rule_ruleset_combat_allowed_hook(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["a","b"], [0,1]);
    try {
      if (R.bool(!R.bool(c.f.elevator_can_fight($.a, $.b)))) {
        return false;
      }
      const _loop10Source = R.dict([null, R.slot($, "a"), null, R.slot($, "b")]);
      _loop10: for (const _loop10Key of R.keys(_loop10Source)) {
        c.tick();
        R.alias(R.slot($, "p"), R.slot(_loop10Source, _loop10Key));
        if (R.bool(c.f.elevator_has_skill($.p, 513))) {
          R.child(R.child(R.child(R.child(R.slot($, "p"), "clbpara"), "skillpara"), "el_513"), "barrier").value = R.int(c.f.ceil((R.num(R.at($.p, "mhp")) * R.num(c.f.elevator_skill_value(513, "barrier")))));
        }
        if (R.bool((R.bool((R.bool(c.f.elevator_has_skill($.p, 455)) && R.bool(R.at($.p, "type")))) && R.bool(!R.bool(R.lookup(R.lookup(R.lookup(R.lookup($.p, "clbpara", true), "skillpara", true), "el_455", true), "used")))))) {
          R.child(R.child(R.child(R.child(R.slot($, "p"), "clbpara"), "skillpara"), "el_455"), "used").value = true;
          R.child(R.child(R.child(R.child(R.slot($, "p"), "clbpara"), "skillpara"), "el_455"), "until").value = R.add(R.at(c.globals, "now"), c.f.elevator_skill_value(455, "duration"));
        }
        if (R.bool((R.bool((R.bool((R.bool(c.f.elevator_has_skill($.p, 570)) && R.bool(R.at($.p, "type")))) && R.bool((R.cmp(R.at($.p, "rage"), c.f.elevator_skill_value(570, "cost")) >= 0)))) && R.bool(!R.bool(R.lookup(R.lookup(R.lookup(R.lookup($.p, "clbpara", true), "skillpara", true), "el_570", true), "burst")))))) {
          R.modify(R.child(R.slot($, "p"), "rage"), "-", c.f.elevator_skill_value(570, "cost"));
          R.child(R.child(R.child(R.child(R.slot($, "p"), "clbpara"), "skillpara"), "el_570"), "burst").value = true;
        }
        c.f.elevator_bone_tick(R.slot($, "p"), R.at(c.globals, "now"), R.at(c.globals, "now"), false);
      }
      R.remove($, "p");
      return true;
      return null;
    } finally { R.release($); }
  });
  c.declare("ruleset_force_player_initiative_hook", function rule_ruleset_force_player_initiative_hook(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["enemy","player"]);
    if (_args.length <= 1) $.player = R.record();
    if (R.bool(c.f.elevator_has_skill($.enemy, 803))) {
      return true;
    }
    return (R.bool(R.eq((R.lookup(R.lookup(R.lookup($.enemy, "clbpara", true), "elevator_npc", true), "rule", true) ?? ""), "swift", true)) ? null : true);
    return null;
  });
  c.declare("ruleset_damage_immunity_hook", function rule_ruleset_damage_immunity_hook(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["p","source","damage"], [0]);
    try {
      if (R.bool((R.bool((R.bool(R.eq($.source, "trap", true)) && R.bool(c.f.elevator_has_skill($.p, 455)))) && R.bool((R.cmp((R.lookup(R.lookup(R.lookup(R.lookup($.p, "clbpara", true), "skillpara", true), "el_455", true), "until", true) ?? 0), R.at(c.globals, "now")) > 0))))) {
        return 0;
      }
      if (R.bool((R.bool(!R.bool(!R.bool(R.lookup(R.lookup(R.lookup($.p, "clbpara", true), "elevator", true), "in")))) || R.bool(R.eq(R.int(R.at($.p, "pls")), c.f.elevator_pls((-R.num(8))), true))))) {
        return 0;
      }
      return null;
      return null;
    } finally { R.release($); }
  });
  c.declare("ruleset_natural_death_hook", function rule_ruleset_natural_death_hook(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["p","death","name","type","annex"], [0]);
    if (_args.length <= 2) $.name = "";
    if (_args.length <= 3) $.type = 0;
    if (_args.length <= 4) $.annex = "";
    try {
      R.alias(R.slot($, "now"), R.slot(c.globals, "now"));
      R.alias(R.slot($, "gamevars"), R.slot(c.globals, "gamevars"));
      if (R.bool((R.bool(!R.bool(R.lookup($.p, "type"))) && R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.p, "clbpara", true), "elevator"))))))) {
        c.f.elevator_death(R.slot($, "p"), $.now, R.at($.gamevars, "elevator"));
        return true;
      }
      return null;
      return null;
    } finally { R.release($); }
  });
  c.declare("ruleset_revive_process_hook", function rule_ruleset_revive_process_hook(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["a","b","active"], [0,1]);
    try {
      R.alias(R.slot($, "now"), R.slot(c.globals, "now"));
      R.alias(R.slot($, "gamevars"), R.slot(c.globals, "gamevars"));
      if (R.bool(!R.bool(!R.bool(R.lookup(R.lookup(R.lookup($.b, "clbpara", true), "elevator", true), "result"))))) {
        return 1;
      }
      if (R.bool((R.bool(!R.bool(!R.bool(R.lookup($.b, "type")))) && R.bool(c.f.elevator_skill_revive(R.slot($, "b"), $.now))))) {
        return 1;
      }
      if (R.bool((R.bool(!R.bool(R.at($.b, "type"))) && R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.b, "clbpara", true), "elevator"))))))) {
        return (R.bool(c.f.elevator_death(R.slot($, "b"), $.now, R.at($.gamevars, "elevator"))) ? 1 : 0);
      }
      return 0;
      return null;
    } finally { R.release($); }
  });
  c.declare("ruleset_final_damage_fix_hook", function rule_ruleset_final_damage_fix_hook(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["a","b","active","damage"], [0,1]);
    try {
      if (R.bool((R.bool((R.bool((R.bool(!R.bool(R.lookup(R.lookup($.a, "clbpara", true), "elevator"))) && R.bool(!R.bool(R.lookup(R.lookup($.b, "clbpara", true), "elevator"))))) && R.bool(!R.bool(R.lookup(R.lookup($.a, "clbpara", true), "elevator_npc"))))) && R.bool(!R.bool(R.lookup(R.lookup($.b, "clbpara", true), "elevator_npc")))))) {
        return null;
      }
      if (R.bool(!R.bool(c.f.elevator_can_fight($.a, $.b)))) {
        return 0;
      }
      return null;
      return null;
    } finally { R.release($); }
  });
  c.declare("ruleset_attribute_value_hook", function rule_ruleset_attribute_value_hook(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["p","kind","value"]);
    try {
      R.alias(R.slot($, "now"), R.slot(c.globals, "now"));
      if (R.bool((R.cmp((R.lookup(R.lookup(R.lookup($.p, "clbpara", true), "elevator", true), "blessing_until", true) ?? 0), $.now) > 0))) {
        R.modify(R.slot($, "value"), "*", 1.1);
      }
      if (R.bool((R.bool(R.eq($.kind, "att", true)) && R.bool((R.cmp((R.lookup(R.lookup(R.lookup($.p, "clbpara", true), "elevator", true), "buff_until", true) ?? 0), $.now) > 0))))) {
        R.modify(R.slot($, "value"), "*", 1.1);
      }
      if (R.bool((R.bool(R.eq($.kind, "hit", true)) && R.bool((R.cmp((R.lookup(R.lookup(R.lookup($.p, "clbpara", true), "elevator", true), "blind_until", true) ?? 0), $.now) > 0))))) {
        R.modify(R.slot($, "value"), "*", .8);
      }
      if (R.bool((R.bool(R.eq($.kind, "hit", true)) && R.bool((R.cmp(c.f.elevator_curse_level($.p, "903"), 3) >= 0))))) {
        R.modify(R.slot($, "value"), "*", .8);
      }
      if (R.bool((R.bool(R.eq($.kind, "hit", true)) && R.bool(R.eq((R.lookup(R.lookup(R.lookup($.p, "clbpara", true), "elevator_npc", true), "rule", true) ?? ""), "swift", true))))) {
        R.modify(R.slot($, "value"), "*", R.at(R.at(c.f.elevator_elite_rules(), "swift"), "hit"));
      }
      return $.value;
      return null;
    } finally { R.release($); }
  });
  c.declare("ruleset_combat_result_hook", function rule_ruleset_combat_result_hook(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["a","b","active"], [0,1]);
    try {
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      if (R.bool((R.bool(R.eq((R.lookup(R.lookup(R.lookup($.b, "clbpara", true), "elevator_npc", true), "object", true) ?? 0), 803, true)) && R.bool((R.cmp(R.at($.b, "hp"), R.arithmetic(R.at($.b, "mhp"), "/", 2)) <= 0))))) {
        R.child(R.slot($, "b"), "hp").value = 1;
        R.child(R.slot($, "b"), "pls").value = 0;
        R.child(R.slot($, "b"), "action").value = "";
        R.child(R.slot($, "b"), "bid").value = 0;
        R.child(R.slot($, "a"), "action").value = "";
        R.child(R.slot($, "a"), "bid").value = 0;
        R.modify(R.slot($, "log"), ".", "⟪008803⟫<br>");
        return 0;
      }
      return null;
      return null;
    } finally { R.release($); }
  });
  c.declare("ruleset_battle_finish_hook", function rule_ruleset_battle_finish_hook(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["a","b"], [0,1]);
    try {
      R.alias(R.slot($, "now"), R.slot(c.globals, "now"));
      R.alias(R.slot($, "gamevars"), R.slot(c.globals, "gamevars"));
      R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
      R.alias(R.slot($, "tablepre"), R.slot(c.globals, "tablepre"));
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      c.f.elevator_quest_battle(R.slot($, "a"), R.slot($, "b"));
      const _loop11Source = R.dict([null, R.slot($, "a"), null, R.slot($, "b")]);
      _loop11: for (const _loop11Key of R.keys(_loop11Source)) {
        c.tick();
        R.alias(R.slot($, "person"), R.slot(_loop11Source, _loop11Key));
        if (R.bool(c.f.elevator_has_skill($.person, 803))) {
          R.child(R.slot($, "person"), "inf").value = "";
        }
        if (R.bool((R.bool((R.bool((R.bool((R.cmp(R.at($.person, "hp"), 0) > 0)) && R.bool(c.f.elevator_has_skill($.person, 723)))) && R.bool(c.f.preg_match("/^W[GJ]/", R.at($.person, "wepk"))))) && R.bool(R.eq(c.f.strpos(R.at($.person, "wepsk"), "o"), false, true))))) {
          $.kind = R.copy((R.bool(!R.eq(c.f.strpos(R.at($.person, "wepk"), "WG"), 0, true)) ? "GBh" : (R.bool(!R.eq(c.f.strpbrk(R.at($.person, "wepsk"), "ew"), false, true)) ? "GBe" : (R.bool(!R.eq(c.f.strpbrk(R.at($.person, "wepsk"), "iu"), false, true)) ? "GBi" : (R.bool(!R.eq(c.f.strpos(R.at($.person, "wepsk"), "r"), false, true)) ? "GBr" : "GB")))));
          $.capacity = (R.num(R.at(R.dict(["GB", 12, "GBh", 3, "GBe", 18, "GBi", 18, "GBr", 24]), $.kind)) * R.num(c.f.elevator_skill_value(723, "capacity")));
          _loop12: for (($.slot = 1); R.bool(((R.bool((R.cmp($.slot, 6) <= 0)) && R.bool((R.bool(R.eq(R.at($.person, "weps"), R.at(c.globals, "nosta"), true)) || R.bool((R.cmp(R.at($.person, "weps"), $.capacity) < 0))))))); R.increment(R.slot($, "slot"), 1, true)) {
            c.tick();
            if (R.bool((R.bool(!R.bool(!R.bool(R.lookup($.person, (R.str("itms") + R.str($.slot)))))) && R.bool(R.eq(R.at($.person, (R.str("itmk") + R.str($.slot))), $.kind, true))))) {
              c.include((R.str(c.constant("GAME_ROOT")) + R.str("include/game/item.ammo.php")), $, true, true);
              c.f.item_ammo_bullets($.slot, R.slot($, "person"));
            }
          }
        }
      }
      R.remove($, "person");
      const _loop13Source = R.list([0, 1]);
      _loop13: for (const _loop13Key of R.keys(_loop13Source)) {
        c.tick();
        $.side = R.copy(_loop13Source[_loop13Key]);
        if (R.bool(R.eq($.side, 0, true))) {
          R.alias(R.slot($, "npc"), R.slot($, "a"));
          R.alias(R.slot($, "player"), R.slot($, "b"));
        } else {
          R.alias(R.slot($, "npc"), R.slot($, "b"));
          R.alias(R.slot($, "player"), R.slot($, "a"));
        }
        R.alias(R.slot($, "meta"), R.child(R.child(R.slot($, "npc"), "clbpara"), "elevator_npc"));
        if (R.bool((R.bool((R.bool((R.cmp(R.at($.npc, "hp"), 0) <= 0)) || R.bool(!R.eq((R.lookup($.meta, "object", true) ?? 0), 502, true)))) || R.bool(!R.bool(!R.bool(R.lookup($.meta, "child"))))))) {
          continue _loop13;
        }
        R.increment(R.child(R.slot($, "meta"), "rounds"), 1, true);
        if (R.bool((R.cmp(R.at($.meta, "rounds"), c.f.elevator_config("tap_turns")) < 0))) {
          $.child = R.copy(c.f.rr_generate_npc(1));
          R.child(R.slot($, "child"), "name").value = "⟪008804⟫";
          R.child(R.slot($, "child"), "hp").value = R.copy((R.child(R.slot($, "child"), "mhp").value = 30));
          R.child(R.slot($, "child"), "att").value = 15;
          R.child(R.slot($, "child"), "wepe").value = 10;
          R.child(R.slot($, "child"), "pls").value = R.copy(R.at($.npc, "pls"));
          R.child(R.slot($, "child"), "money").value = 0;
          R.child(R.child(R.slot($, "child"), "clbpara"), "elevator_npc").value = R.dict(["object", 502, "child", true, "floor", R.copy(R.at($.meta, "floor"))]);
          _loop14: for (($.i = 1); R.bool(((R.cmp($.i, 6) <= 0))); R.increment(R.slot($, "i"), 1, true)) {
            c.tick();
            c.f.elevator_set_slot(R.slot($, "child"), $.i);
          }
          c.f.elevator_insert_npc($.child, $.now);
          R.modify(R.slot($, "log"), ".", (R.str((R.str("⟪008805⟫") + R.str(c.f.elevator_config("tap_turns")))) + R.str("⟪008806⟫<br>")));
        } else {
          $.all = R.copy(c.f.elevator_read_players());
          const _loop15Source = $.all;
          _loop15: for (const _loop15Key of R.keys(_loop15Source)) {
            c.tick();
            R.alias(R.slot($, "row"), R.slot(_loop15Source, _loop15Key));
            if (R.bool((R.bool((R.bool(c.f.elevator_active($.row)) && R.bool(!R.bool(R.at(R.at(R.at($.row, "clbpara"), "elevator"), "in"))))) && R.bool(R.eq(R.at(R.at(R.at($.row, "clbpara"), "elevator"), "floor"), R.at($.meta, "floor"), true))))) {
              c.f.elevator_entrance(R.slot($, "row"), R.at($.meta, "floor"), $.now, false);
              c.f.player_save($.row);
            }
          }
          R.remove($, "row");
          if (R.bool(!R.bool(R.at($.player, "type")))) {
            c.f.elevator_entrance(R.slot($, "player"), R.at($.meta, "floor"), $.now, false);
          }
          R.child(R.slot($, "npc"), "hp").value = 0;
          R.child(R.slot($, "npc"), "pls").value = 0;
          R.child(R.slot($, "npc"), "action").value = "";
          R.child(R.slot($, "npc"), "bid").value = 0;
          c.f.elevator_notice(R.child(R.slot($, "gamevars"), "elevator"), (R.str((R.str("⟪008807⟫") + R.str(c.f.elevator_floor_label(R.at($.meta, "floor"))))) + R.str("⟪008808⟫")), $.now);
          R.modify(R.slot($, "log"), ".", "⟪008809⟫<br>");
        }
      }
      R.remove($, "npc");
      R.remove($, "player");
      R.remove($, "meta");
      return null;
    } finally { R.release($); }
  });
  c.declare("ruleset_player_kill_hook", function rule_ruleset_player_kill_hook(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["a","b","active"], [0,1]);
    try {
      c.f.elevator_skill_kill(R.slot($, "a"), R.slot($, "b"));
      if (R.bool((R.bool((R.bool(!R.bool(!R.bool(R.lookup($.a, "type")))) || R.bool(!R.bool(R.lookup(R.lookup($.a, "clbpara", true), "elevator"))))) || R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.b, "clbpara", true), "elevator_rewarded"))))))) {
        return null;
      }
      R.child(R.child(R.slot($, "b"), "clbpara"), "elevator_rewarded").value = true;
      $.meta = R.copy((R.lookup(R.lookup($.b, "clbpara", true), "elevator_npc", true) ?? R.record()));
      $.id = R.copy((R.lookup($.meta, "object", true) ?? 0));
      if (R.bool((R.bool(!R.bool($.id)) || R.bool(!R.bool(!R.bool(R.lookup($.meta, "child"))))))) {
        return null;
      }
      R.alias(R.slot($, "gamevars"), R.slot(c.globals, "gamevars"));
      R.child(R.child(R.child(R.child(R.child(R.child(R.child(R.slot($, "a"), "clbpara"), "elevator"), "floors"), R.at($.meta, "floor")), "objects"), $.id), "done").value = true;
      $.drops = R.dict([204, "⟦i03292⟧", 402, "⟦i03029⟧", 601, "⟦i03293⟧", 801, "⟦i03294⟧"]);
      if (R.bool(R.eq($.id, 205, true))) {
        $.pool = R.record();
        const _loop16Source = c.f.elevator_catalog();
        _loop16: for (const _loop16Key of R.keys(_loop16Source)) {
          c.tick();
          $.key = _loop16Key;
          $.spec = R.copy(_loop16Source[_loop16Key]);
          if (R.bool((R.bool(R.eq(R.at($.spec, "pool"), 2, true)) && R.bool(!R.bool(R.at($.spec, "unique")))))) {
            R.child(R.slot($, "pool")).value = R.copy($.key);
          }
        }
        c.f.elevator_set_slot(R.slot($, "b"), 1, c.f.elevator_item(c.f.rr_pick($.pool), R.at(R.at($.gamevars, "elevator"), "round")));
      } else if (R.bool((R.lookup($.drops, $.id) != null))) {
        $.itemid = R.copy(c.f.elevator_item_id(R.at($.drops, $.id)));
        if (R.bool($.itemid)) {
          c.f.elevator_set_slot(R.slot($, "b"), 1, c.f.elevator_item($.itemid, R.at(R.at($.gamevars, "elevator"), "round")));
        } else {
          c.f.elevator_set_slot(R.slot($, "b"), 1, R.dict(["itm", R.copy(R.at($.drops, $.id)), "itmk", "X", "itme", 1, "itms", 1]));
        }
      } else {
        c.f.elevator_set_slot(R.slot($, "b"), 1, c.f.elevator_relic(R.at($.meta, "floor"), R.at(R.at($.gamevars, "elevator"), "round")));
      }
      if (R.bool(R.eq($.id, 601, true))) {
        const _loop17Source = R.list(["wep", "wep2", "arb", "arh", "ara", "arf", "art"]);
        _loop17: for (const _loop17Key of R.keys(_loop17Source)) {
          c.tick();
          $.slot = R.copy(_loop17Source[_loop17Key]);
          const _loop18Source = R.list(["", "k", "e", "s", "sk", "para"]);
          _loop18: for (const _loop18Key of R.keys(_loop18Source)) {
            c.tick();
            $.suffix = R.copy(_loop18Source[_loop18Key]);
            R.child(R.slot($, "b"), (R.str($.slot) + R.str($.suffix))).value = R.copy((R.bool(c.f.in_array($.suffix, R.list(["e", "s"]))) ? 0 : ""));
          }
        }
      }
      return null;
    } finally { R.release($); }
  });
  c.declare("ruleset_itemget_hook", function rule_ruleset_itemget_hook(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["p"], [0]);
    try {
      $.item = R.copy(c.f.elevator_slot($.p, 0));
      if (R.bool((R.bool(R.eq((R.lookup(R.lookup($.item, "itmpara", true), "elevator_item", true) ?? 0), c.f.elevator_item_id("⟦i02597⟧"), true)) || R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.item, "itmpara", true), "elevator_dictionary"))))))) {
        R.child(R.child(R.child(R.slot($, "p"), "clbpara"), "elevator"), "dictionary").value = true;
      }
      return null;
    } finally { R.release($); }
  });
  c.declare("ruleset_itemuse_hook", function rule_ruleset_itemuse_hook(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["p","slot","item"], [0]);
    try {
      R.alias(R.slot($, "gamevars"), R.slot(c.globals, "gamevars"));
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      R.alias(R.slot($, "now"), R.slot(c.globals, "now"));
      R.child(R.slot($, "item"), "itmpara").value = R.copy(c.f.elevator_decode(R.at($.item, "itmpara")));
      $.e = R.copy(R.at($.gamevars, "elevator"));
      try {
        if (R.bool(c.f.preg_match("/^[HP]/", R.at($.item, "itmk")))) {
          R.child(R.temp(c.globals), "elevator_used_item").value = R.dict(["slot", R.copy($.slot), "item", R.copy($.item)]);
        }
        if (R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.item, "itmpara", true), "elevator_quest_floor"))))) {
          $.qid = R.copy((R.lookup(R.lookup($.item, "itmpara", true), "QuestID", true) ?? ""));
          if (R.bool(c.f.in_array((R.lookup(R.lookup($.item, "itmpara", true), "QuestAction", true) ?? ""), R.list(["purify", "comfort"]), true))) {
            c.f.elevator_quest_action(R.slot($, "p"), $.qid, "use", "", $.e, $.now);
          } else {
            c.f.elevator_personal(R.slot($, "p"), "⟪008813⟫");
          }
          return true;
        }
        if (R.bool((R.bool(R.eq(R.at($.item, "itmk"), "VS", true)) && R.bool(R.eq(c.f.strpos(R.at($.item, "itmsk"), "el_"), 0, true))))) {
          if (R.bool(c.f.elevator_grant_skill(R.slot($, "p"), R.at($.item, "itmsk")))) {
            c.f.elevator_consume(R.slot($, "p"), $.slot);
          }
          return true;
        }
        if (R.bool(c.f.elevator_skill_itemuse(R.slot($, "p"), $.slot, $.item))) {
          return true;
        }
        if (R.bool(R.eq(R.at($.item, "itmk"), "R", true))) {
          if (R.bool(!R.eq((R.lookup(R.lookup($.item, "itmpara", true), "elevator_round", true) ?? ""), R.at($.e, "round"), true))) {
            throw c.create("RuntimeException", ["⟪008814⟫"]);
          }
          R.child(R.child(R.child(R.slot($, "p"), "clbpara"), "elevator"), "view").value = R.dict(["kind", "recipes", "key", R.int(R.at($.item, "itmsk")), "slot", R.copy($.slot)]);
          return true;
        }
        if (R.bool(R.eq(R.at($.item, "itmk"), "ER", true))) {
          c.f.elevator_open_relic(R.slot($, "p"), $.slot, $.e);
          return true;
        }
        if (R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.item, "itmpara", true), "elevator_dictionary"))))) {
          R.child(R.child(R.child(R.slot($, "p"), "clbpara"), "elevator"), "dictionary").value = true;
          c.f.elevator_personal(R.slot($, "p"), "⟪008815⟫");
          return true;
        }
        if (R.bool((R.bool(R.eq(R.at($.item, "itmk"), "X", true)) && R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.item, "itmpara", true), "elevator_item"))))))) {
          $.id = R.copy(R.at(R.at($.item, "itmpara"), "elevator_item"));
          R.child(R.child(R.child(R.child(R.slot($, "p"), "clbpara"), "elevator"), "notes"), $.id).value = true;
          c.f.elevator_personal(R.slot($, "p"), c.f.elevator_item_text($.id));
          if (R.bool(R.eq($.id, c.f.elevator_item_id("⟦i02597⟧"), true))) {
            R.child(R.child(R.child(R.slot($, "p"), "clbpara"), "elevator"), "dictionary").value = true;
          }
          if (R.bool(R.eq($.id, c.f.elevator_item_id("⟦i03017⟧"), true))) {
            R.child(R.slot($, "p"), "sp").value = R.copy(c.f.min(R.at($.p, "msp"), R.add(R.at($.p, "sp"), 30)));
            c.f.elevator_consume(R.slot($, "p"), $.slot);
          }
          return true;
        }
        if (R.bool(!R.bool(c.f.preg_match("/^(W|D|A|H|P|G|M|V|C)/", R.at($.item, "itmk"))))) {
          throw c.create("RuntimeException", ["⟪008816⟫"]);
        }
        return null;
      } catch (_error) {
        if (c.catches(_error, "RuntimeException")) {
          $.ex = _error;
          R.modify(R.slot($, "log"), ".", (R.str(c.f.elevator_html($.ex.getMessage())) + R.str("<br>")));
          return true;
        } else throw _error;
      }
      return null;
    } finally { R.release($); }
  });
  c.declare("ruleset_death_page_copy_hook", function rule_ruleset_death_page_copy_hook(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["state"]);
    if (R.bool(R.eq(R.int($.state), 64, true))) {
      return R.dict(["time_label", "⟪008817⟫", "status", "⟪008818⟫", "button", "⟪008819⟫","controls","<a class=\"bf-lift-journal\" href=\"end.php\">⟪008819⟫</a>"]);
    }
    if (R.bool(R.eq(R.int($.state), 65, true))) {
      return R.dict(["time_label", "⟪008517⟫", "status", "⟪008820⟫", "button", "⟪008819⟫","controls","<a class=\"bf-lift-journal\" href=\"end.php\">⟪008819⟫</a>"]);
    }
    return null;
    return null;
  });
  c.declare("ruleset_format_news_hook", function rule_ruleset_format_news_hook(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["news","time","a","b","c","d","e"]);
    if (R.bool(!R.eq($.news, "end8", true))) {
      return null;
    }
    return (R.str((R.str("<li>") + R.str(c.f.date("H:i:s", $.time)))) + R.str("⟪008821⟫</li>"));
    return null;
  });
  c.declare("ruleset_valid_page_hook", function rule_ruleset_valid_page_hook(..._args) {
    const $ = R.bindArgs(R.scope(), _args, []);
    c.f.elevator_join_page();
    return true;
    return null;
  });
  c.declare("ruleset_ending_page_hook", function rule_ruleset_ending_page_hook(..._args) {
    const $ = R.bindArgs(R.scope(), _args, []);
    c.f.elevator_ending_page();
    return true;
    return null;
  });
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  c.include((R.str(c.constant("GAME_ROOT")) + R.str("include/game/elevator.func.php")), $, true, true);
  c.include((R.str("/gamedata/ruleset/ELEVATOR/include") + R.str("/elevator.content.php")), $, true, true);
  c.include((R.str("/gamedata/ruleset/ELEVATOR/include") + R.str("/elevator.loot.php")), $, true, true);
  c.include((R.str("/gamedata/ruleset/ELEVATOR/include") + R.str("/elevator.skills.php")), $, true, true);
  c.include((R.str("/gamedata/ruleset/ELEVATOR/include") + R.str("/elevator.curses.php")), $, true, true);
  c.include((R.str("/gamedata/ruleset/ELEVATOR/include") + R.str("/elevator.quests.php")), $, true, true);
  c.include((R.str("/gamedata/ruleset/ELEVATOR/include") + R.str("/randnpc.func.php")), $, true, true);
  c.include((R.str("/gamedata/ruleset/ELEVATOR/include") + R.str("/randrecipe.func.php")), $, true, true);
  c.include((R.str("/gamedata/ruleset/ELEVATOR/include") + R.str("/elevator.world.php")), $, true, true);
  c.include((R.str("/gamedata/ruleset/ELEVATOR/include") + R.str("/elevator.events.php")), $, true, true);
  c.include((R.str("/gamedata/ruleset/ELEVATOR/include") + R.str("/elevator.objects.php")), $, true, true);
  c.include((R.str("/gamedata/ruleset/ELEVATOR/include") + R.str("/elevator.trade.php")), $, true, true);
  c.include((R.str("/gamedata/ruleset/ELEVATOR/include") + R.str("/elevator.actions.php")), $, true, true);
  c.include((R.str("/gamedata/ruleset/ELEVATOR/include") + R.str("/elevator.account.php")), $, true, true);
  c.include((R.str("/gamedata/ruleset/ELEVATOR/include") + R.str("/elevator.ui.php")), $, true, true);
  return 1;
}
