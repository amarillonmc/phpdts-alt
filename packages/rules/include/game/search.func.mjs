// BUFFALO · include/game/search.func.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  c.declare("check_can_move", function rule_check_can_move(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["pls","pgroup","moveto"]);
    try {
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      R.alias(R.slot($, "plsinfo"), R.slot(c.globals, "plsinfo"));
      R.alias(R.slot($, "hplsinfo"), R.slot(c.globals, "hplsinfo"));
      R.alias(R.slot($, "arealist"), R.slot(c.globals, "arealist"));
      R.alias(R.slot($, "areanum"), R.slot(c.globals, "areanum"));
      R.alias(R.slot($, "hack"), R.slot(c.globals, "hack"));
      if (R.bool(R.eq($.pls, $.moveto))) {
        R.modify(R.slot($, "log"), ".", "⟪023446⟫<br>");
        return 0;
      }
      $.plsnum = R.copy(c.f.sizeof($.plsinfo));
      if (R.bool((R.bool(!R.bool((R.lookup($.plsinfo, $.pls) != null))) && R.bool((R.lookup($.hplsinfo, $.pgroup) != null))))) {
        if (R.bool(!R.bool(c.f.array_key_exists($.moveto, R.at($.hplsinfo, $.pgroup))))) {
          R.modify(R.slot($, "log"), ".", ("⟪023447⟫" + R.str(R.at(R.at($.hplsinfo, $.pgroup), $.moveto)) + "⟪023448⟫<br>"));
          return 0;
        }
      } else {
        if (R.bool((R.bool((R.bool((R.bool(!R.bool(c.f.array_key_exists($.moveto, $.plsinfo))) || R.bool(R.eq($.moveto, "main")))) || R.bool((R.cmp($.moveto, 0) < 0)))) || R.bool((R.cmp($.moveto, $.plsnum) >= 0))))) {
          R.modify(R.slot($, "log"), ".", "⟪023449⟫<br>");
          return 0;
        } else if (R.bool((R.bool((R.cmp(c.f.array_search($.moveto, $.arealist), $.areanum) <= 0)) && R.bool(!R.bool($.hack))))) {
          R.modify(R.slot($, "log"), ".", (R.str(R.at($.plsinfo, $.moveto)) + R.str("⟪023450⟫<br>")));
          return 0;
        }
      }
      return 1;
      return null;
    } finally { R.release($); }
  });
  c.declare("move", function rule_move(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["moveto","data"], [1]);
    if (_args.length <= 0) $.moveto = 99;
    if (_args.length <= 1) $.data = null;
    try {
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      R.alias(R.slot($, "weather"), R.slot(c.globals, "weather"));
      R.alias(R.slot($, "plsinfo"), R.slot(c.globals, "plsinfo"));
      R.alias(R.slot($, "hplsinfo"), R.slot(c.globals, "hplsinfo"));
      R.alias(R.slot($, "arealist"), R.slot(c.globals, "arealist"));
      R.alias(R.slot($, "areanum"), R.slot(c.globals, "areanum"));
      R.alias(R.slot($, "hack"), R.slot(c.globals, "hack"));
      R.alias(R.slot($, "areainfo"), R.slot(c.globals, "areainfo"));
      R.alias(R.slot($, "gamestate"), R.slot(c.globals, "gamestate"));
      R.alias(R.slot($, "gamecfg"), R.slot(c.globals, "gamecfg"));
      R.alias(R.slot($, "actlog"), R.slot(c.globals, "actlog"));
      R.alias(R.slot($, "club23_contacts"), R.slot(c.globals, "club23_contacts"));
      if (R.bool(!R.bool(($.data != null)))) {
        R.alias(R.slot($, "pdata"), R.slot(c.globals, "pdata"));
        R.alias(R.slot($, "data"), R.slot($, "pdata"));
      }
      R.extract($, $.data, c.constant("EXTR_REFS"));
      $.plsnum = R.copy(c.f.sizeof($.plsinfo));
      if (R.bool((R.bool(c.f.function_exists("ruleset_move_allowed_hook")) && R.bool(!R.bool(c.f.ruleset_move_allowed_hook(R.slot($, "data"), $.moveto)))))) {
        R.modify(R.slot($, "log"), ".", "⟪023451⟫<br>");
        return null;
      }
      if (R.bool(R.eq($.pls, $.moveto))) {
        R.modify(R.slot($, "log"), ".", "⟪023452⟫<br>");
        return null;
      }
      if (R.bool((R.bool(!R.bool((R.lookup($.plsinfo, $.pls) != null))) && R.bool((R.lookup($.hplsinfo, $.pgroup) != null))))) {
        if (R.bool(!R.bool(c.f.array_key_exists($.moveto, R.at($.hplsinfo, $.pgroup))))) {
          R.modify(R.slot($, "log"), ".", ("⟪023447⟫" + R.str(R.at(R.at($.hplsinfo, $.pgroup), $.moveto)) + "⟪023448⟫<br>"));
          return null;
        }
        $.hpls_flag = true;
      } else {
        if (R.bool((R.bool((R.bool((R.bool(!R.bool(c.f.array_key_exists($.moveto, $.plsinfo))) || R.bool(R.eq($.moveto, "main")))) || R.bool((R.cmp($.moveto, 0) < 0)))) || R.bool((R.cmp($.moveto, $.plsnum) >= 0))))) {
          R.modify(R.slot($, "log"), ".", "⟪023449⟫<br>");
          return null;
        } else if (R.bool((R.bool((R.cmp(c.f.array_search($.moveto, $.arealist), $.areanum) <= 0)) && R.bool(!R.bool($.hack))))) {
          R.modify(R.slot($, "log"), ".", (R.str(R.at($.plsinfo, $.moveto)) + R.str("⟪023450⟫<br>")));
          return null;
        }
        $.hpls_flag = false;
      }
      if (R.bool((R.bool((R.bool(!R.bool($.hpls_flag)) && R.bool(c.f.function_exists("ruleset_should_randomize_move")))) && R.bool(c.f.ruleset_should_randomize_move())))) {
        if (R.bool(c.f.function_exists("ruleset_get_random_move_destination"))) {
          $.random_moveto = R.copy(c.f.ruleset_get_random_move_destination($.pls, $.plsinfo, $.arealist, $.areanum, $.hack));
          if (R.bool(!R.eq($.random_moveto, $.pls))) {
            if (R.bool(!R.eq($.random_moveto, $.moveto))) {
              R.modify(R.slot($, "log"), ".", "<span class=\"cyan\">⟪023453⟫</span><br>");
            }
            $.moveto = R.copy($.random_moveto);
          }
        }
      }
      $.flag = R.copy(c.f.calc_move_search_sp_cost(R.slot($, "data"), "move"));
      if (R.bool(!R.bool($.flag))) {
        return null;
      }
      R.remove($.club23_contacts, R.at($.data, "pid"));
      $.from = R.copy($.pls);
      $.moved = R.copy(c.f.pre_move_search_events(R.slot($, "data"), "move"));
      if (R.bool((R.cmp($.hp, 0) <= 0))) {
        return null;
      }
      if (R.bool((R.bool(!R.bool($.type)) && R.bool(!R.bool(!R.bool(R.lookup($.clbpara, "dance_step"))))))) {
        c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/song.inc.php")), $, true, false);
        $.destination = R.copy((R.bool($.moved) ? $.pls : $.moveto));
        $.moveto = R.copy(c.f.song_dance_drift($.destination, $.data));
        $.steps = R.copy(c.f.max(0, (R.num(c.f.intval(R.at($.clbpara, "dance_step"))) - R.num(1))));
        if (R.bool($.steps)) {
          R.child(R.slot($, "clbpara"), "dance_step").value = R.copy($.steps);
        } else {
          R.remove($.clbpara, "dance_step");
        }
        $.dance_place = R.copy((R.bool($.hpls_flag) ? R.at(R.at($.hplsinfo, $.pgroup), $.moveto) : R.at($.plsinfo, $.moveto)));
        $.dance_msg = R.copy((R.bool(R.eq($.moveto, $.destination)) ? "⟪023454⟫" : (R.str("⟪023455⟫") + R.str($.dance_place))));
        R.modify(R.slot($, "log"), ".", ("<span class=\"lime\">⟪023456⟫" + R.str($.dance_msg) + "⟪023457⟫" + R.str($.steps) + "⟪010329⟫</span><br>"));
        if (R.bool($.moved)) {
          $.pls = R.copy($.moveto);
        }
      }
      if (R.bool(R.eq($.club, 24))) {
        $.destinations = R.copy(c.f.club24_places($.data, true));
        if (R.bool($.destinations)) {
          $.moveto = R.copy(R.at($.destinations, c.f.array_rand($.destinations)));
          R.modify(R.slot($, "log"), ".", "⟪023458⟫<br>");
          if (R.bool($.moved)) {
            $.pls = R.copy($.moveto);
          }
        }
      }
      if (R.bool(!R.bool($.moved))) {
        if (R.bool(!R.bool($.hpls_flag))) {
          $.pgroup = 0;
        }
        $.pls = R.copy($.moveto);
        $.moveto_info = R.copy((R.bool($.hpls_flag) ? R.at(R.at($.hplsinfo, $.pgroup), $.pls) : R.at($.plsinfo, $.pls)));
        R.modify(R.slot($, "log"), ".", (R.str($.actlog) + "⟪023459⟫<span class=\"yellow\">" + R.str($.moveto_info) + "</span>⟪025703⟫<br>"));
      }
      R.modify(R.slot($, "log"), ".", (R.str(R.at($.areainfo, $.pls)) + R.str("<br>")));
      c.f.vanity_show_graffiti($.pls, $.pgroup);
      if (R.bool(R.eq(($.nick ?? 0), 110))) {
        c.f.title_search_sync(R.slot($, "data"));
      }
      if (R.bool(!R.eq($.pls, $.from))) {
        R.remove($.clbpara, "fishing_spot");
        if (R.bool(c.f.function_exists("daily_bingo_visit"))) {
          c.f.daily_bingo_visit(R.slot($, "data"));
        }
      }
      c.f.move_search_events(R.slot($, "data"), "move");
      if (R.bool((R.cmp($.hp, 0) <= 0))) {
        return null;
      }
      c.f.process_charge_events(R.slot($, "data"));
      c.f.platform_tick(R.slot($, "data"), "move");
      c.f.quest_tick(R.slot($, "data"));
      if (R.bool(R.eq($.club, 22))) {
        c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/club22.func.php")), $, true, false);
        c.f.fireseedfollow($.pls);
        c.f.fireseedsearch($.pls);
        c.f.fireseeddrainnpc($.pls);
      }
      $.enemyrate = R.copy(c.f["revbattle\\calc_meetman_rate"](R.slot($, "data")));
      $.catstep = R.copy(c.f.club25_take_catstep(R.slot($, "data")));
      c.f.discover($.enemyrate, R.slot($, "data"), $.catstep);
      c.f.quest_try_assign(R.slot($, "data"));
      c.f.club23_move_search(R.slot($, "data"));
      if (R.bool(c.f.function_exists("ruleset_move_search_success_hook"))) {
        c.f.ruleset_move_search_success_hook(R.slot($, "data"), "move", !R.bool(!R.bool($.moved)));
      }
      return null;
      return null;
    } finally { R.release($); }
  });
  c.declare("search", function rule_search(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data"], [0]);
    if (_args.length <= 0) $.data = null;
    try {
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      R.alias(R.slot($, "weather"), R.slot(c.globals, "weather"));
      R.alias(R.slot($, "arealist"), R.slot(c.globals, "arealist"));
      R.alias(R.slot($, "areanum"), R.slot(c.globals, "areanum"));
      R.alias(R.slot($, "hack"), R.slot(c.globals, "hack"));
      R.alias(R.slot($, "plsinfo"), R.slot(c.globals, "plsinfo"));
      R.alias(R.slot($, "hplsinfo"), R.slot(c.globals, "hplsinfo"));
      R.alias(R.slot($, "gamestate"), R.slot(c.globals, "gamestate"));
      R.alias(R.slot($, "actlog"), R.slot(c.globals, "actlog"));
      R.alias(R.slot($, "club23_contacts"), R.slot(c.globals, "club23_contacts"));
      if (R.bool(!R.bool(($.data != null)))) {
        R.alias(R.slot($, "pdata"), R.slot(c.globals, "pdata"));
        R.alias(R.slot($, "data"), R.slot($, "pdata"));
      }
      R.extract($, $.data, c.constant("EXTR_REFS"));
      if (R.bool((R.bool(!R.bool((R.lookup($.plsinfo, $.pls) != null))) && R.bool((R.lookup($.hplsinfo, $.pgroup) != null))))) {
        $.hpls_flag = true;
      } else {
        if (R.bool((R.bool((R.cmp(c.f.array_search($.pls, $.arealist), $.areanum) <= 0)) && R.bool(!R.bool($.hack))))) {
          R.modify(R.slot($, "log"), ".", (R.str(R.at($.plsinfo, $.pls)) + R.str("⟪023460⟫<br>")));
          return null;
        }
        $.hpls_flag = false;
      }
      $.flag = R.copy(c.f.calc_move_search_sp_cost(R.slot($, "data"), "search", R.slot($, "burnhp")));
      if (R.bool(!R.bool($.flag))) {
        return null;
      }
      R.remove($.club23_contacts, R.at($.data, "pid"));
      $.from = R.copy($.pls);
      $.moved = R.copy(c.f.pre_move_search_events(R.slot($, "data"), "search"));
      if (R.bool((R.cmp($.hp, 0) <= 0))) {
        return null;
      }
      if (R.bool(!R.eq($.pls, $.from))) {
        R.remove($.clbpara, "fishing_spot");
        if (R.bool(c.f.function_exists("daily_bingo_visit"))) {
          c.f.daily_bingo_visit(R.slot($, "data"));
        }
      }
      R.modify(R.slot($, "log"), ".", (R.str($.actlog) + "⟪023461⟫<br>"));
      c.f.vanity_show_graffiti($.pls, $.pgroup);
      if (R.bool((R.bool(($.nick != null)) && R.bool(R.eq($.nick, 1))))) {
        R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
        R.alias(R.slot($, "tablepre"), R.slot(c.globals, "tablepre"));
        if (R.bool((R.bool(!R.bool(!R.bool(R.lookup($.clbpara, "smeo")))) && R.bool(c.f.is_array(R.at($.clbpara, "smeo")))))) {
          const _loop1Source = R.at($.clbpara, "smeo");
          _loop1: for (const _loop1Key of R.keys(_loop1Source)) {
            c.tick();
            $.sid = _loop1Key;
            $.sm = R.copy(_loop1Source[_loop1Key]);
            if (R.bool((R.bool((R.lookup($.sm, 3) != null)) && R.bool(R.eq(R.at($.sm, 3), "fantasy", true))))) {
              R.remove(R.at($.clbpara, "smeo"), $.sid);
            }
          }
          R.child(R.slot($, "clbpara"), "smeo").value = R.copy(c.f.array_values(R.at($.clbpara, "smeo")));
        }
        $.f_res = R.copy($.db.query(("SELECT iid,itm FROM " + R.str($.tablepre) + "mapitem WHERE pls = '" + R.str($.pls) + "' AND itms > 0")));
        $.f_num = R.copy($.db.num_rows($.f_res));
        if (R.bool((R.cmp($.f_num, 0) > 0))) {
          $.db.data_seek($.f_res, c.f.rand(0, (R.num($.f_num) - R.num(1))));
          $.f_mi = R.copy($.db.fetch_array($.f_res));
          c.f.check_add_searchmemory(R.at($.f_mi, "iid"), "itm", R.at($.f_mi, "itm"), R.slot($, "data"), "fantasy");
        }
      }
      c.f.move_search_events(R.slot($, "data"), "search");
      if (R.bool((R.cmp($.hp, 0) <= 0))) {
        return null;
      }
      c.f.process_charge_events(R.slot($, "data"));
      c.f.platform_tick(R.slot($, "data"), "search");
      if (R.bool(R.eq($.club, 22))) {
        c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/club22.func.php")), $, true, false);
        c.f.fireseedsearch($.pls);
        c.f.fireseeddrainnpc($.pls);
      }
      $.enemyrate = R.copy(c.f["revbattle\\calc_meetman_rate"](R.slot($, "data")));
      $.before_discover = R.copy(c.f.strlen($.log));
      $.empty_search = R.eq(c.f.discover($.enemyrate, R.slot($, "data")), false, true);
      if (R.bool((R.cmp($.hp, 0) > 0))) {
        if (R.bool((R.bool((R.bool($.empty_search) && R.bool(!R.bool(R.lookup($.clbpara, "tr_117"))))) && R.bool(c.f.title_reward_has($.data, 117))))) {
          R.child(R.slot($, "clbpara"), "tr_117").value = 1;
          R.modify(R.slot($, "log"), ".", (R.str(c.f.substr($.log, $.before_discover)) + R.str("⟪023462⟫<br>")));
        }
        if (R.bool(!R.bool($.empty_search))) {
          c.f.title_search_window(R.slot($, "data"), 89);
        }
      }
      if (R.bool((R.bool($.empty_search) && R.bool(!R.bool($.type))))) {
        R.child(R.slot($, "clbpara"), "vanity_empty_sch").value = R.add(R.int((R.lookup($.clbpara, "vanity_empty_sch", true) ?? 0)), 1);
      }
      if (R.bool((R.bool((R.bool((R.bool((R.bool($.empty_search) && R.bool(!R.bool($.moved)))) && R.bool((R.cmp($.burnhp, 0) > 0)))) && R.bool((R.cmp($.hp, 0) > 0)))) && R.bool(c.f.set_skill_equipped($.data, "set_jm"))))) {
        R.modify(R.slot($, "hp"), "+", $.burnhp);
        R.modify(R.slot($, "log"), ".", ("⟪023463⟫<span class=\"lime\">" + R.str($.burnhp) + "</span>⟪001062⟫<br>"));
      }
      c.f.quest_tick(R.slot($, "data"));
      c.f.quest_try_assign(R.slot($, "data"));
      c.f.club23_move_search(R.slot($, "data"));
      if (R.bool(c.f.function_exists("ruleset_move_search_success_hook"))) {
        c.f.ruleset_move_search_success_hook(R.slot($, "data"), "search", !R.bool(!R.bool($.moved)));
      }
      return null;
      return null;
    } finally { R.release($); }
  });
  c.declare("calc_move_search_sp_cost", function rule_calc_move_search_sp_cost(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data","act","burnhp"], [0,2]);
    if (_args.length <= 2) $.burnhp = null;
    try {
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      R.alias(R.slot($, "movesp"), R.slot(c.globals, "movesp"));
      R.alias(R.slot($, "movehp"), R.slot(c.globals, "movehp"));
      R.alias(R.slot($, "inf_move_sp"), R.slot(c.globals, "inf_move_sp"));
      R.alias(R.slot($, "actlog"), R.slot(c.globals, "actlog"));
      R.alias(R.slot($, "now"), R.slot(c.globals, "now"));
      R.alias(R.slot($, "starttime"), R.slot(c.globals, "starttime"));
      R.alias(R.slot($, "weather"), R.slot(c.globals, "weather"));
      R.extract($, $.data, c.constant("EXTR_REFS"));
      $.burnhp = 0;
      if (R.bool((R.bool(c.f.function_exists("ending_routes_enabled")) && R.bool(c.f.ending_routes_enabled())))) {
        if (R.bool((R.bool((R.bool(c.f.dissociation_timeout(R.slot($, "data"))) || R.bool(!R.bool(c.f.erc_can_action($.data, R.eq($.act, "move", true)))))) || R.bool((R.bool(R.eq($.act, "move", true)) && R.bool(!R.bool(c.f.severe_can_move($.data)))))))) {
          return false;
        }
      }
      $.flag = 0;
      $.costsp = R.copy($.movesp);
      if (R.bool((R.bool(c.f.function_exists("talent_bonus")) && R.bool(c.f.talent_bonus($.data, "action_sp"))))) {
        $.costsp = R.copy(c.f.max(1, (R.num($.costsp) - R.num(c.f.talent_bonus($.data, "action_sp")))));
      }
      $.move_base = R.copy($.costsp);
      $.costspr = R.copy($.movehp);
      if (R.bool((R.bool((R.bool((R.bool(R.eq($.act, "move")) && R.bool(!R.bool(!R.bool(R.lookup($.clbpara, "skill")))))) && R.bool(c.f.in_array("npc_flying", R.at($.clbpara, "skill"))))) && R.bool(!R.bool((R.bool(c.f.function_exists("severe_effective")) && R.bool(c.f.severe_effective($.data, "lower")))))))) {
        $.actlog = "⟪023464⟫";
        return "sp";
      }
      if (R.bool((R.bool((R.bool(!R.bool(!R.bool(R.lookup($.clbpara, "skill")))) && R.bool(c.f.in_array("npc_wrelease", R.at($.clbpara, "skill"))))) && R.bool(!R.bool(!R.bool(R.lookup(R.lookup(R.lookup($.clbpara, "skillpara", true), "npc_wrelease", true), "active"))))))) {
        $.level = R.copy((R.bool((R.lookup(R.lookup(R.lookup($.clbpara, "skillpara", true), "npc_wrelease", true), "level") != null)) ? R.at(R.at(R.at($.clbpara, "skillpara"), "npc_wrelease"), "level") : 2));
        R.modify(R.slot($, "costsp"), "*", $.level);
      }
      $.actpoint = R.copy((R.bool(R.eq($.horizon, 1)) ? "hp" : "sp"));
      $.subpoint = R.copy((R.bool(R.eq($.horizon, 1)) ? "sp" : "hp"));
      if (R.bool((R.bool((R.bool((R.bool(R.eq($.horizon, 2)) && R.bool(c.f.function_exists("ending_routes_enabled")))) && R.bool(c.f.ending_routes_enabled()))) && R.bool(c.f.erc_config("ex_reverse_cost", false))))) {
        $.actpoint = "hp";
        $.subpoint = "sp";
      }
      if (R.bool($.inf)) {
        const _loop2Source = $.inf_move_sp;
        _loop2: for (const _loop2Key of R.keys(_loop2Source)) {
          c.tick();
          $.inf_ky = _loop2Key;
          $.sp_down = R.copy(_loop2Source[_loop2Key]);
          if (R.bool(!R.eq(c.f.strpos($.inf, $.inf_ky), false, true))) {
            R.modify(R.slot($, "costsp"), "+", $.sp_down);
          }
        }
      }
      if (R.bool(R.eq($.club, 6))) {
        $.discount = R.copy((R.bool((R.cmp($.lvl, 20) >= 0)) ? 14 : R.add(10, c.f.floor(R.arithmetic($.lvl, "/", 5)))));
        R.modify(R.slot($, "costsp"), "-", $.discount);
        R.modify(R.slot($, "move_base"), "-", $.discount);
      }
      if (R.bool((R.bool((R.bool(R.eq($.act, "search")) && R.bool(($.nick != null)))) && R.bool(R.eq($.nick, 2))))) {
        $.costsp = R.copy(c.f.max(1, c.f.round((R.num($.costsp) * R.num((R.bool(R.eq($.pls, 7)) ? 0.6 : 0.8))))));
      }
      if (R.bool(c.f.function_exists("elevator_sp_cost"))) {
        $.costsp = R.copy(c.f.elevator_sp_cost($.data, $.costsp));
      }
      if (R.bool(c.f.function_exists("race_move_cost"))) {
        $.costsp = R.copy(c.f.race_move_cost($.data, $.costsp, $.act));
      }
      if (R.bool(c.f.function_exists("severe_action_cost"))) {
        $.costsp = R.copy(c.f.severe_action_cost($.data, $.costsp, R.eq($.act, "move", true)));
      }
      if (R.bool(c.f.function_exists("erc_action_cost"))) {
        $.costsp = R.copy(c.f.erc_action_cost($.data, $.costsp, R.eq($.act, "move", true)));
      }
      if (R.bool(c.f.function_exists("laika_action_sp_cost"))) {
        $.costsp = R.copy(c.f.laika_action_sp_cost(R.slot($, "data"), $.costsp, $.act));
      }
      if (R.bool(c.f.function_exists("raid_action_sp_cost"))) {
        $.costsp = R.copy(c.f.raid_action_sp_cost(R.slot($, "data"), $.costsp, $.act));
      }
      $.silver = (R.bool((R.bool((R.bool((R.bool((R.bool((R.bool(R.eq($.act, "move", true)) && R.bool(!R.bool($.horizon)))) && R.bool(!R.eq($.weather, 11)))) && R.bool((R.cmp($.now, $.starttime) >= 0)))) && R.bool((R.cmp($.now, R.add($.starttime, 1500)) < 0)))) && R.bool((R.cmp((R.lookup($.clbpara, "tr_109", true) ?? 0), 25) < 0)))) && R.bool(c.f.title_reward_has($.data, 109)));
      if (R.bool($.silver)) {
        if (R.bool(c.f.function_exists("race_move_cost"))) {
          $.move_base = R.copy(c.f.race_move_cost($.data, $.move_base, $.act));
        }
        $.costsp = R.copy(c.f.max(0, (R.num($.costsp) - R.num(c.f.max(0, $.move_base)))));
      }
      if (R.bool((R.bool((R.bool(R.eq($.act, "move", true)) && R.bool(c.f.function_exists("severe_effective")))) && R.bool(c.f.severe_effective($.data, "lower"))))) {
        $.silver = false;
        $.costsp = R.int(c.f.ceil((R.num($.msp) * R.num(.8))));
        if (R.bool((R.cmp($.sp, $.costsp) < 0))) {
          R.modify(R.slot($, "log"), ".", "⟪023465⟫<br>");
          return false;
        }
        R.modify(R.slot($, "sp"), "-", $.costsp);
        $.flag = "sp";
      } else if (R.bool((R.bool((R.cmp($[R.str($.actpoint)], $.costsp) > 0)) || R.bool((R.bool($.silver) && R.bool(!R.bool($.costsp))))))) {
        R.modify(R.slot($, R.str($.actpoint)), "-", $.costsp);
        $.flag = R.copy($.actpoint);
      } else if (R.bool((R.cmp($[R.str($.subpoint)], c.f.round((R.num($.costsp) * R.num($.costspr)))) > 0))) {
        R.modify(R.slot($, R.str($.subpoint)), "-", $.costsp);
        $.flag = R.copy($.subpoint);
        if (R.bool(R.eq($.subpoint, "hp"))) {
          $.burnhp = R.copy($.costsp);
        }
      } else {
        R.modify(R.slot($, "log"), ".", "⟪023467⟫<br>⟪023466⟫<br>");
        return $.flag;
      }
      $.actlog = R.copy((R.bool(R.eq($.flag, "hp")) ? ("⟪023468⟫<span class=\"red\">" + R.str($.costsp) + "</span>⟪010376⟫") : ("⟪001284⟫<span class=\"yellow\">" + R.str($.costsp) + "</span>⟪007017⟫")));
      if (R.bool($.silver)) {
        R.child(R.slot($, "clbpara"), "tr_109").value = R.add((R.lookup($.clbpara, "tr_109", true) ?? 0), 1);
        $.actlog = (R.str("⟪023469⟫") + R.str($.actlog));
      }
      return $.flag;
      return null;
    } finally { R.release($); }
  });
  c.declare("pre_move_search_events", function rule_pre_move_search_events(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data","act"], [0]);
    try {
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      R.alias(R.slot($, "inf_move_hp"), R.slot(c.globals, "inf_move_hp"));
      R.alias(R.slot($, "inf_move_sp"), R.slot(c.globals, "inf_move_sp"));
      R.alias(R.slot($, "infwords"), R.slot(c.globals, "infwords"));
      R.alias(R.slot($, "now"), R.slot(c.globals, "now"));
      R.alias(R.slot($, "elements_info"), R.slot(c.globals, "elements_info"));
      R.alias(R.slot($, "hpls_flag"), R.slot(c.globals, "hpls_flag"));
      R.alias(R.slot($, "moveto"), R.slot(c.globals, "moveto"));
      R.alias(R.slot($, "hack"), R.slot(c.globals, "hack"));
      R.alias(R.slot($, "areanum"), R.slot(c.globals, "areanum"));
      R.alias(R.slot($, "arealist"), R.slot(c.globals, "arealist"));
      R.alias(R.slot($, "plsinfo"), R.slot(c.globals, "plsinfo"));
      R.alias(R.slot($, "hplsinfo"), R.slot(c.globals, "hplsinfo"));
      R.alias(R.slot($, "weather"), R.slot(c.globals, "weather"));
      R.alias(R.slot($, "gamevars"), R.slot(c.globals, "gamevars"));
      if (R.bool(!R.bool(($.data != null)))) {
        R.alias(R.slot($, "pdata"), R.slot(c.globals, "pdata"));
        R.alias(R.slot($, "data"), R.slot($, "pdata"));
      }
      R.extract($, $.data, c.constant("EXTR_REFS"));
      $.moved = 0;
      $.hpls_flag = (R.bool(!R.bool((R.lookup($.plsinfo, $.pls) != null))) && R.bool((R.lookup($.hplsinfo, $.pgroup) != null)));
      if (R.bool(R.eq($.weather, 11))) {
        if (R.bool($.hpls_flag)) {
          $.pls = R.copy(c.f.array_rand(R.at($.hplsinfo, $.pgroup)));
          $.moveto_info = R.copy(R.at(R.at($.hplsinfo, $.pgroup), $.pls));
        } else {
          $.safepls = R.copy(c.f.get_safe_plslist(0));
          $.pls = R.copy(R.at($.safepls, c.f.array_rand($.safepls)));
          $.moveto_info = R.copy(R.at($.plsinfo, $.pls));
        }
        $.log = (R.str($.log) + R.str(("⟪023470⟫<span class=\"yellow\">" + R.str($.moveto_info) + "</span>⟪025704⟫<br>")));
        $.moved = true;
      } else if (R.bool(R.eq($.weather, 13))) {
        $.damage = R.add(c.f.round(R.arithmetic($.mhp, "/", 12)), c.f.rand(0, 20));
        if (R.bool(c.f.function_exists("ruleset_damage_immunity_hook"))) {
          $.ruleset_damage = R.copy(c.f.ruleset_damage_immunity_hook(R.slot($, "data"), "weather_hail", $.damage));
          if (R.bool(!R.eq($.ruleset_damage, null, true))) {
            $.damage = R.copy(c.f.max(0, c.f.intval($.ruleset_damage)));
          }
        }
        R.modify(R.slot($, "hp"), "-", $.damage);
        R.modify(R.slot($, "log"), ".", ("⟪015927⟫<span class=\"blue\">⟪003288⟫</span>⟪023471⟫<span class=\"red\">" + R.str($.damage) + "</span>⟪010352⟫<br>"));
        if (R.bool((R.cmp($.hp, 0) <= 0))) {
          c.f.death("hsmove", "", 0, "", R.slot($, "data"));
          return $.moved;
        }
      } else if (R.bool(R.eq($.weather, 14))) {
        $.dice = R.copy(c.f.rand(0, 8));
        if (R.bool((R.bool(R.eq($.dice, 0)) && R.bool(R.eq(c.f.strpos($.inf, "e"), false, true))))) {
          R.modify(R.slot($, "log"), ".", "⟪023473⟫<span class=\"linen\">⟪023472⟫</span>⟪021536⟫<span class=\"yellow\">⟪003506⟫</span>⟪007048⟫<br>");
          $.inf = R.copy(c.f.str_replace("e", "", $.inf));
          R.modify(R.slot($, "inf"), ".", "e");
        } else if (R.bool((R.bool(R.eq($.dice, 1)) && R.bool(R.eq(c.f.strpos($.inf, "w"), false, true))))) {
          R.modify(R.slot($, "log"), ".", "⟪023473⟫<span class=\"linen\">⟪023472⟫</span>⟪021536⟫<span class=\"grey\">⟪003507⟫</span>⟪007048⟫<br>");
          $.inf = R.copy(c.f.str_replace("w", "", $.inf));
          R.modify(R.slot($, "inf"), ".", "w");
        } else if (R.bool((R.bool(R.eq($.dice, 2)) && R.bool((R.bool(R.eq(c.f.strpos($.inf, "w"), false, true)) || R.bool(R.eq(c.f.strpos($.inf, "e"), false, true))))))) {
          if (R.bool(R.eq(c.f.strpos($.inf, "w"), false, true))) {
            R.modify(R.slot($, "log"), ".", "⟪023473⟫<span class=\"linen\">⟪023472⟫</span>⟪021536⟫<span class=\"grey\">⟪003507⟫</span>⟪007048⟫<br>");
            $.inf = R.copy(c.f.str_replace("w", "", $.inf));
            R.modify(R.slot($, "inf"), ".", "w");
          }
          if (R.bool(R.eq(c.f.strpos($.inf, "e"), false, true))) {
            R.modify(R.slot($, "log"), ".", "⟪023473⟫<span class=\"linen\">⟪023472⟫</span>⟪021536⟫<span class=\"yellow\">⟪003506⟫</span>⟪007048⟫<br>");
            $.inf = R.copy(c.f.str_replace("e", "", $.inf));
            R.modify(R.slot($, "inf"), ".", "e");
          }
        } else {
          R.modify(R.slot($, "log"), ".", "⟪023474⟫<br>");
        }
      } else if (R.bool(R.eq($.weather, 15))) {
        $.dice = R.copy(c.f.rand(0, 3));
        if (R.bool(R.eq($.dice, 0))) {
          $.mhpdown = R.copy(c.f.rand(4, 8));
          if (R.bool((R.cmp($.mhp, $.mhpdown) > 0))) {
            R.modify(R.slot($, "log"), ".", ("⟪023477⟫<span class=\"green\">⟪023475⟫</span>⟪023476⟫<span class=\"red\">" + R.str($.mhpdown) + "</span>⟪010352⟫<br>"));
            R.modify(R.slot($, "mhp"), "-", $.mhpdown);
            if (R.bool((R.cmp($.hp, $.mhp) > 0))) {
              $.hp = R.copy($.mhp);
            }
          }
        } else if (R.bool((R.bool(R.eq($.dice, 1)) && R.bool(R.eq(c.f.strpos($.inf, "p"), false, true))))) {
          R.modify(R.slot($, "log"), ".", "⟪023477⟫<span class=\"green\">⟪023475⟫</span>⟪021536⟫<span class=\"purple\">⟪001616⟫</span>⟪007048⟫<br>");
          $.inf = R.copy(c.f.str_replace("p", "", $.inf));
          R.modify(R.slot($, "inf"), ".", "p");
        } else {
          R.modify(R.slot($, "log"), ".", "⟪023478⟫<br>");
        }
      } else if (R.bool(R.eq($.weather, 16))) {
        $.dice = R.copy(c.f.rand(0, 7));
        if (R.bool((R.cmp($.dice, 3) <= 0))) {
          $.defdown = R.copy(c.f.rand(4, 8));
          if (R.bool((R.cmp($.def, $.defdown) > 0))) {
            R.modify(R.slot($, "log"), ".", ("⟪023481⟫<span class=\"purple\">⟪023479⟫</span>⟪023480⟫<span class=\"red\">" + R.str($.defdown) + "</span>⟪010352⟫<br>"));
            R.modify(R.slot($, "def"), "-", $.defdown);
          }
        } else if (R.bool((R.bool((R.cmp($.dice, 5) <= 0)) && R.bool(R.eq(c.f.strpos($.inf, "u"), false, true))))) {
          R.modify(R.slot($, "log"), ".", "⟪023481⟫<span class=\"purple\">⟪023479⟫</span>⟪021536⟫<span class=\"red\">⟪003504⟫</span>⟪007048⟫<br>");
          $.inf = R.copy(c.f.str_replace("u", "", $.inf));
          R.modify(R.slot($, "inf"), ".", "u");
        } else {
          R.modify(R.slot($, "log"), ".", "⟪023482⟫<br>");
        }
      }
      if (R.bool((R.bool(!R.bool($.moved)) && R.bool(!R.bool(c.f.check_skill_unlock("inf_cursed", $.data)))))) {
        $.sk_obbs = 13;
        $.sk_dice = R.copy(c.f.diceroll(99));
        if (R.bool((R.cmp($.sk_dice, $.sk_obbs) <= 0))) {
          if (R.bool($.hpls_flag)) {
            $.pls = R.copy(c.f.array_rand(R.at($.hplsinfo, $.pgroup)));
            $.moveto_info = R.copy(R.at(R.at($.hplsinfo, $.pgroup), $.pls));
          } else {
            $.safepls = R.copy(c.f.get_safe_plslist(0));
            $.pls = R.copy(R.at($.safepls, c.f.array_rand($.safepls)));
            $.moveto_info = R.copy(R.at($.plsinfo, $.pls));
          }
          $.destination_name = R.copy((R.bool($.hpls_flag) ? (R.lookup(R.lookup($.hplsinfo, $.pgroup, true), $.moveto, true) ?? $.moveto_info) : (R.lookup($.plsinfo, $.moveto, true) ?? $.moveto_info)));
          $.meta_act = R.copy((R.bool(R.eq($.act, "move")) ? ("⟪023483⟫" + R.str($.destination_name) + "⟪023484⟫") : "⟪023485⟫"));
          R.modify(R.slot($, "log"), ".", ("<span class='red'>⟪023486⟫" + R.str($.meta_act) + "⟪023488⟫<br>⟪023487⟫<span class=\"yellow\">" + R.str($.moveto_info) + "</span>⟪025704⟫</span><br>……<br>"));
          $.moved = true;
        }
      }
      return $.moved;
      return null;
    } finally { R.release($); }
  });
  c.declare("move_search_events", function rule_move_search_events(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data","act"], [0]);
    try {
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      R.alias(R.slot($, "inf_move_hp"), R.slot(c.globals, "inf_move_hp"));
      R.alias(R.slot($, "inf_move_sp"), R.slot(c.globals, "inf_move_sp"));
      R.alias(R.slot($, "infwords"), R.slot(c.globals, "infwords"));
      R.alias(R.slot($, "weather"), R.slot(c.globals, "weather"));
      R.alias(R.slot($, "gamevars"), R.slot(c.globals, "gamevars"));
      R.alias(R.slot($, "now"), R.slot(c.globals, "now"));
      R.alias(R.slot($, "elements_info"), R.slot(c.globals, "elements_info"));
      if (R.bool(!R.bool(($.data != null)))) {
        R.alias(R.slot($, "pdata"), R.slot(c.globals, "pdata"));
        R.alias(R.slot($, "data"), R.slot($, "pdata"));
      }
      if (R.bool((R.bool(c.f.function_exists("ending_routes_enabled")) && R.bool(c.f.ending_routes_enabled())))) {
        c.f.severe_action(R.slot($, "data"), R.eq($.act, "move", true));
        c.f.erc_action(R.slot($, "data"), R.eq($.act, "move", true));
        if (R.bool((R.cmp(R.at($.data, "hp"), 0) <= 0))) {
          return null;
        }
        c.f.dissociation_growth(R.slot($, "data"));
        c.f.race_action(R.slot($, "data"), $.act);
        c.f.sendo_action(R.slot($, "data"), $.act);
      }
      R.extract($, $.data, c.constant("EXTR_REFS"));
      if (R.bool((R.bool(c.f.is_array($.clbpara)) && R.bool(R.eq(c.f.strpos($.inf, "p"), false, true))))) {
        R.remove($.clbpara, "c25_poison_owner");
      }
      if (R.bool((R.bool(c.f.is_array($.clbpara)) && R.bool(R.eq(c.f.strpos($.inf, "u"), false, true))))) {
        R.remove($.clbpara, "phosphorus_burn");
      }
      if (R.bool(R.eq($.act, "move"))) {
        c.f.lost_searchmemory("all", R.slot($, "data"));
      }
      c.f.fcg_skills_on_action(R.slot($, "data"));
      if (R.bool(c.f.function_exists("build_on_action"))) {
        c.f.build_on_action(R.slot($, "data"));
      }
      if (R.bool(c.f.function_exists("laika_on_move_search"))) {
        c.f.laika_on_move_search(R.slot($, "data"), $.act);
      }
      if (R.bool((R.bool((R.bool(R.eq($.act, "move", true)) || R.bool(R.eq($.act, "search", true)))) && R.bool((R.bool((R.lookup($.gamevars, "songecho") != null)) || R.bool((R.lookup($.gamevars, "worldecho") != null))))))) {
        c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/song.inc.php")), $, true, false);
        c.f.song_echo_claim(R.slot($, "data"), $.pls);
      }
      if (R.bool(!R.bool(!R.bool(R.lookup($.clbpara, "setsuna_mute"))))) {
        R.child(R.slot($, "clbpara"), "setsuna_mute").value = R.copy(c.f.max(0, (R.num(c.f.intval(R.at($.clbpara, "setsuna_mute"))) - R.num(1))));
        if (R.bool((R.cmp(R.at($.clbpara, "setsuna_mute"), 0) <= 0))) {
          R.remove($.clbpara, "setsuna_mute");
        }
      }
      if (R.bool((R.bool(R.eq($.act, "move")) && R.bool(!R.bool(!R.bool(R.lookup($.clbpara, "song_rolling"))))))) {
        R.child(R.slot($, "clbpara"), "song_rolling").value = R.add(c.f.intval(R.at($.clbpara, "song_rolling")), 1);
        $.roll = R.copy(R.at($.clbpara, "song_rolling"));
        $.sp = R.copy(c.f.min($.msp, R.add($.sp, 5)));
        $.rg_gain = R.copy(c.f.min(15, R.add(4, $.roll)));
        R.modify(R.slot($, "att"), "+", $.rg_gain);
        R.modify(R.slot($, "def"), "+", $.rg_gain);
        $.rg_sks = R.list(["wp", "wk", "wg", "wc", "wd", "wf"]);
        $.rg_sk = R.copy(R.at($.rg_sks, c.f.array_rand($.rg_sks)));
        R.modify(R.slot($, R.str($.rg_sk)), "+", 2);
        R.modify(R.slot($, "log"), ".", ("<span class=\"lime\">⟪023489⟫<span class=\"yellow\">" + R.str($.roll) + "</span>⟪023490⟫<span class=\"yellow\">" + R.str($.rg_gain) + "</span>⟪025704⟫</span><br>"));
        if (R.bool(R.eq(R.arithmetic($.roll, "%", 7), 0))) {
          R.modify(R.slot($, "exp"), "+", 20);
          if (R.bool(!R.bool(R.lookup($.clbpara, "kimi_no_ss")))) {
            $.ss = R.copy(c.f.min($.mss, R.add($.ss, 15)));
          }
          if (R.bool((R.bool((R.cmp(c.f.rand(1, 100), 30) <= 0)) && R.bool(R.eq(c.f.strpos($.inf, "w"), false, true))))) {
            R.modify(R.slot($, "inf"), ".", "w");
            R.modify(R.slot($, "log"), ".", "<span class=\"yellow\">⟪023491⟫</span><br>");
          } else {
            R.modify(R.slot($, "log"), ".", "<span class=\"clan\">⟪023492⟫</span><br>");
          }
        }
      }
      if (R.bool((R.bool(R.eq($.act, "move")) && R.bool(!R.bool(!R.bool(R.lookup($.clbpara, "japari_line"))))))) {
        R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
        R.alias(R.slot($, "tablepre"), R.slot(c.globals, "tablepre"));
        R.child(R.slot($, "clbpara"), "japari_line").value = R.copy(c.f.max(0, (R.num(c.f.intval(R.at($.clbpara, "japari_line"))) - R.num(1))));
        if (R.bool(!R.bool(R.lookup($.clbpara, "kimi_no_hp")))) {
          $.hp = R.copy(c.f.min($.mhp, R.add($.hp, 50)));
        }
        $.sp = R.copy(c.f.min($.msp, R.add($.sp, 50)));
        $.db.query(("DELETE FROM " + R.str($.tablepre) + "maptrap WHERE pls='" + R.str($.pls) + "' LIMIT 1"));
        $.crush_msg = R.copy((R.bool((R.cmp($.db.affected_rows(), 0) > 0)) ? "⟪023493⟫" : ""));
        R.modify(R.slot($, "log"), ".", ("<span class=\"lime\">⟪023494⟫50⟪023495⟫" + R.str($.crush_msg) + "⟪019214⟫<span class=\"yellow\">" + R.str(R.at($.clbpara, "japari_line")) + "</span>⟪023496⟫</span><br>"));
        if (R.bool((R.cmp(R.at($.clbpara, "japari_line"), 0) <= 0))) {
          R.remove($.clbpara, "japari_line");
        }
      }
      if (R.bool(!R.bool(!R.bool(R.lookup($.clbpara, "kimi_no_hp"))))) {
        $.hp = 1;
        $.mhp = 1;
        $.rv_max = R.copy(c.f.max(1, c.f.intval((R.bool((R.lookup($.clbpara, "randver1") != null)) ? R.at($.clbpara, "randver1") : 32))));
        $.add_charge = R.copy(c.f.rand(0, $.rv_max));
        R.child(R.slot($, "clbpara"), "kimi_charge").value = R.add(c.f.intval((R.bool((R.lookup($.clbpara, "kimi_charge") != null)) ? R.at($.clbpara, "kimi_charge") : 0)), $.add_charge);
        $.limit_mss = R.copy(c.f.max(1, c.f.intval((R.bool((R.lookup($.clbpara, "kimi_recorded_mss") != null)) ? R.at($.clbpara, "kimi_recorded_mss") : 1))));
        R.modify(R.slot($, "log"), ".", ("<span class=\"clan\">⟪023497⟫<span class=\"yellow\">" + R.str($.add_charge) + "</span>⟪023498⟫<span class=\"yellow\">" + R.str(R.at($.clbpara, "kimi_charge")) + "</span> / <span class=\"yellow\">" + R.str($.limit_mss) + "</span>⟪026051⟫⟪025703⟫</span><br>"));
        if (R.bool((R.cmp(R.at($.clbpara, "kimi_charge"), $.limit_mss) > 0))) {
          R.child(R.slot($, "clbpara"), "kimi_overloaded").value = 1;
          R.modify(R.slot($, "log"), ".", "<span class=\"red\">⟪023499⟫</span><br>");
          c.f.death("event", "", 0, "【⟦s00019⟧】", R.slot($, "data"));
          return null;
        }
      }
      if (R.bool((R.bool((R.bool(R.eq($.act, "search")) && R.bool(!R.bool($.type)))) && R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.gamevars, "sunisshining", true), $.pls))))))) {
        $.sis_extra = R.copy(c.f.max(0, c.f.min(6, c.f.intval((R.lookup(R.lookup(R.lookup($.gamevars, "sunisshining", true), $.pls, true), "extra", true) ?? 0)))));
        $.sis_rate = R.add(0.15, (R.num(0.05) * R.num($.sis_extra)));
        $.sis_min = R.add(30, (R.num(15) * R.num($.sis_extra)));
        $.hp_gain = R.copy(c.f.max($.sis_min, R.int(c.f.round((R.num($.mhp) * R.num($.sis_rate))))));
        $.sp_gain = R.copy(c.f.max($.sis_min, R.int(c.f.round((R.num($.msp) * R.num($.sis_rate))))));
        if (R.bool(!R.bool(R.lookup($.clbpara, "kimi_no_hp")))) {
          if (R.bool((R.cmp($.sis_extra, 6) >= 0))) {
            R.modify(R.slot($, "hp"), "+", $.hp_gain);
          } else if (R.bool((R.cmp($.hp, $.mhp) < 0))) {
            $.hp = R.copy(c.f.min($.mhp, R.add($.hp, $.hp_gain)));
          }
        }
        if (R.bool((R.cmp($.sis_extra, 6) >= 0))) {
          R.modify(R.slot($, "sp"), "+", $.sp_gain);
        } else if (R.bool((R.cmp($.sp, $.msp) < 0))) {
          $.sp = R.copy(c.f.min($.msp, R.add($.sp, $.sp_gain)));
        }
        $.sis_cleanse = "";
        if (R.bool((R.cmp($.sis_extra, 4) >= 0))) {
          if (R.bool(!R.bool(!R.bool($.inf)))) {
            $.inf = "";
            R.modify(R.slot($, "sis_cleanse"), ".", "⟪023500⟫");
          }
          if (R.bool((R.cmp($.rp, 0) > 0))) {
            $.rp = R.copy(c.f.max(0, (R.num($.rp) - R.num(15))));
            R.modify(R.slot($, "sis_cleanse"), ".", "⟪023501⟫");
          }
        } else if (R.bool((R.bool((R.cmp($.sis_extra, 2) >= 0)) && R.bool(!R.bool(!R.bool($.inf)))))) {
          $.inf_len = R.copy(c.f.strlen($.inf));
          $.rm_idx = R.copy(c.f.rand(0, (R.num($.inf_len) - R.num(1))));
          $.rm_ch = R.copy(R.at($.inf, $.rm_idx));
          $.inf = R.copy(c.f.str_replace($.rm_ch, "", $.inf));
          R.modify(R.slot($, "sis_cleanse"), ".", "⟪023502⟫");
        }
        $.over_tag = R.copy((R.bool((R.cmp($.sis_extra, 6) >= 0)) ? "⟪001840⟫" : ""));
        R.modify(R.slot($, "log"), ".", ("<span class=\"lime\">【Sun Is Shining⟪023503⟫" + R.str($.over_tag) + "⟪023504⟫<span class=\"yellow\">" + R.str($.hp_gain) + "</span>⟪010348⟫<span class=\"yellow\">" + R.str($.sp_gain) + "</span>⟪007017⟫" + R.str($.sis_cleanse) + "⟪025704⟫</span><br>"));
      }
      if (R.bool($.inf)) {
        const _loop3Source = $.inf_move_hp;
        _loop3: for (const _loop3Key of R.keys(_loop3Source)) {
          c.tick();
          $.inf_ky = _loop3Key;
          $.o_dmg = R.copy(_loop3Source[_loop3Key]);
          if (R.bool(!R.eq(c.f.strpos($.inf, $.inf_ky), false, true))) {
            $.damage = R.add(c.f.round((R.num($.mhp) * R.num($.o_dmg))), c.f.rand(0, 10));
            if (R.bool((R.bool((R.bool(R.eq($.inf_ky, "u", true)) && R.bool(c.f.function_exists("severe_enabled")))) && R.bool(c.f.severe_enabled())))) {
              $.damage = R.copy(c.f.round((R.num($.damage) * R.num(R.add(1, (R.num(0.25) * R.num(c.f.min(5, R.int((R.lookup($.clbpara, "phosphorus_burn", true) ?? 0))))))))));
            }
            if (R.bool((R.bool(R.eq($.inf_ky, "p")) && R.bool(!R.bool(c.f.check_skill_unlock("c8_deadheal", $.data)))))) {
              $.sk_p = R.copy(c.f.get_skillvars("c8_deadheal", "exdmgr"));
              $.damage = R.copy(c.f.min((R.num($.mhp) - R.num($.hp)), c.f.ceil((R.num($.damage) * R.num(R.arithmetic($.sk_p, "/", 100))))));
              R.modify(R.slot($, "damage"), "*", (-R.num(1)));
            }
            if (R.bool((R.bool((R.cmp($.damage, 0) > 0)) && R.bool(c.f.function_exists("ruleset_damage_immunity_hook"))))) {
              $.ruleset_damage = R.copy(c.f.ruleset_damage_immunity_hook(R.slot($, "data"), (R.str("status_") + R.str($.inf_ky)), $.damage));
              if (R.bool(!R.eq($.ruleset_damage, null, true))) {
                $.damage = R.copy(c.f.max(0, c.f.intval($.ruleset_damage)));
              }
            }
            R.modify(R.slot($, "hp"), "-", $.damage);
            if (R.bool((R.cmp($.damage, 0) > 0))) {
              R.modify(R.slot($, "log"), ".", (R.str(R.at($.infwords, $.inf_ky)) + "⟪023505⟫<span class=\"red\">" + R.str($.damage) + "</span>⟪010345⟫<br>"));
            } else if (R.bool((R.cmp($.damage, 0) < 0))) {
              R.modify(R.slot($, "log"), ".", (R.str((R.str((R.str(R.at($.infwords, $.inf_ky)) + "⟪023504⟫<span class=\"lime\">")) + R.str(c.f.abs($.damage)))) + R.str("</span>⟪010345⟫<br>")));
            }
            if (R.bool((R.cmp($.hp, 0) <= 0))) {
              if (R.bool((R.bool(R.eq($.inf_ky, "p", true)) && R.bool(!R.bool(!R.bool(R.lookup($.clbpara, "c25_poison_owner"))))))) {
                c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/club25.items.php")), $, true, false);
                $.poison_owner = R.int(R.at($.clbpara, "c25_poison_owner"));
                $.poison_data = R.copy(c.f.fetch_playerdata_by_pid($.poison_owner));
                if (R.bool($.poison_data)) {
                  R.child(R.slot($, "poison_data"), "final_damage").value = R.copy($.damage);
                }
                c.f.club25_item_kill(R.slot($, "data"), $.poison_owner, "⟪023506⟫", "pmove", R.slot($, "poison_data"));
                if (R.bool((R.bool($.poison_data) && R.bool(!R.eq($.poison_owner, R.int($.pid), true))))) {
                  c.f.player_save($.poison_data);
                }
              } else {
                c.f.death((R.str($.inf_ky) + R.str("move")), "", 0, "", R.slot($, "data"));
              }
              return null;
            }
          }
        }
      }
      if (R.bool((R.bool(!R.bool(c.f.check_skill_unlock("c21_stormedge", $.data))) && R.bool((R.cmp(c.f.get_skillpara("c21_discovery", "count", R.at($.data, "clbpara")), 7) < 0))))) {
        $.burn_rate = R.copy(c.f.get_skillvars("c21_stormedge", "burn_rate"));
        $.consume_rate = R.copy(c.f.get_skillvars("c21_stormedge", "consume_rate"));
        $.gain_rate = R.copy(c.f.get_skillvars("c21_stormedge", "gain_rate"));
        $.sk = "c21_stormedge";
        $.ms = R.add(c.f.get_skillpara($.sk, "ms", R.at($.data, "clbpara")), 1);
        $.sp_down = R.copy(c.f.round(R.arithmetic((R.num($.msp) * R.num((R.num((R.num($.burn_rate) * R.num($.ms))) - R.num((R.num($.consume_rate) * R.num(c.f.sqrt(R.at($.clbpara, "consumpt")))))))), "/", 100)));
        if (R.bool((R.cmp($.sp, $.sp_down) <= 0))) {
          $.sp_down = R.copy(c.f.max((R.num($.sp) - R.num(1)), 0));
        } else if (R.bool((R.cmp($.sp_down, 0) < 0))) {
          $.sp_down = 0;
        }
        $.sp = (R.num($.sp) - R.num($.sp_down));
        $.msp = R.add($.msp, c.f.round((R.num($.gain_rate) * R.num($.sp_down))));
        R.modify(R.slot($, "log"), ".", ("⟪023508⟫<span class=\"glitchb\">⟪002135⟫</span>⟪023507⟫<span class=\"red\">" + R.str($.sp_down) + "</span>⟪019202⟫<br>"));
        if (R.bool(R.eq($.act, "move"))) {
          $.damage = R.copy(c.f.round(R.arithmetic((R.num($.mhp) * R.num((R.num((R.num($.burn_rate) * R.num($.ms))) - R.num((R.num($.consume_rate) * R.num(c.f.sqrt(R.at($.clbpara, "consumpt")))))))), "/", 100)));
          if (R.bool((R.cmp($.hp, $.damage) <= 0))) {
            $.damage = (R.num($.hp) - R.num(1));
          } else if (R.bool((R.cmp($.damage, 0) <= 0))) {
            $.damage = 1;
          }
          $.hp = (R.num($.hp) - R.num($.damage));
          $.mhp = R.add($.mhp, c.f.round((R.num($.gain_rate) * R.num($.damage))));
          R.modify(R.slot($, "log"), ".", ("⟪023508⟫<span class=\"glitchb\">⟪002135⟫</span>⟪023507⟫<span class=\"red\">" + R.str($.damage) + "</span>⟪010345⟫<br>"));
        }
        c.f.set_skillpara($.sk, "ms", $.ms, R.child(R.slot($, "data"), "clbpara"));
        return null;
      }
      if (R.bool(R.eq($.weather, 18))) {
        if (R.bool((R.cmp($.now, R.at($.gamevars, "wth18etime")) > 0))) {
          R.remove($.gamevars, "wth18stime");
          R.remove($.gamevars, "wth18etime");
          R.remove($.gamevars, "wth18pid");
          $.weather = 1;
          c.f.save_gameinfo();
          c.f.addnews($.now, "wth18end");
          if (R.bool(!R.bool(!R.bool(R.lookup($.clbpara, "event_bgmbook"))))) {
            R.remove($.clbpara, "event_bgmbook");
          }
        } else {
          if (R.bool(!R.bool(R.lookup($.clbpara, "event_bgmbook")))) {
            R.child(R.slot($, "clbpara"), "event_bgmbook").value = R.list(["wth18"]);
          }
          $.wthlastime = (R.num($.now) - R.num(R.at($.gamevars, "wth18stime")));
          $.wthlastime = R.copy((R.bool((R.cmp($.wthlastime, 420) <= 0)) ? $.wthlastime : (R.num(600) - R.num($.wthlastime))));
          $.wthpow = R.copy(c.f.min(7, c.f.max(1, c.f.round(R.arithmetic($.wthlastime, "/", 60)))));
          $.hp_up = (R.num(c.f.diceroll($.wthpow)) * R.num(c.f.diceroll($.wthpow)));
          $.sp_up = (R.num(c.f.diceroll($.wthpow)) * R.num(c.f.diceroll($.wthpow)));
          if (R.bool((R.bool($.hp_up) || R.bool($.sp_up)))) {
            R.modify(R.slot($, "log"), ".", "<span class='minirainbow'>⟪023509⟫</span><br>⟪023510⟫");
            if (R.bool($.hp_up)) {
              R.modify(R.slot($, "hp"), "+", $.hp_up);
              R.modify(R.slot($, "log"), ".", ("<span class='minirainbow'>" + R.str($.hp_up) + "</span>⟪010345⟫"));
            }
            if (R.bool($.sp_up)) {
              R.modify(R.slot($, "hp"), "+", $.sp_up);
              R.modify(R.slot($, "log"), ".", ("<span class='minirainbow'>" + R.str($.sp_up) + "</span>⟪019202⟫"));
            }
            R.modify(R.slot($, "log"), ".", "<br>");
          }
        }
      }
      if (R.bool(!R.bool(c.f.check_skill_unlock("c11_stock", $.data)))) {
        $.sk = "c11_stock";
        $.sk_mst = R.copy(c.f.get_skillvars($.sk, "mst"));
        $.ms = R.add(c.f.get_skillpara($.sk, "ms", R.at($.data, "clbpara")), 1);
        if (R.bool((R.cmp($.ms, $.sk_mst) >= 0))) {
          $.sk_var = R.copy(c.f.get_skillvars($.sk, "earn"));
          $.earn = R.copy(c.f.min(c.f.max(c.f.ceil(R.arithmetic((R.num($.money) * R.num($.sk_var)), "/", 100)), c.f.get_skillvars($.sk, "minmoney")), c.f.get_skillvars($.sk, "maxmoney")));
          R.modify(R.slot($, "money"), "+", $.earn);
          R.modify(R.slot($, "log"), ".", ("<span class='yellow'>⟪023511⟫" + R.str($.earn) + "⟪023512⟫</span><br>"));
          $.ms = 0;
        }
        c.f.set_skillpara($.sk, "ms", $.ms, R.child(R.slot($, "data"), "clbpara"));
      }
      if (R.bool(!R.bool(!R.bool(c.f.get_skillpara("c11_merc", "id", $.clbpara))))) {
        c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/revclubskills_extra.func.php")), $, true, false);
        $.sk = "c11_merc";
        $.mids = R.copy(c.f.get_skillpara($.sk, "id", $.clbpara));
        const _loop4Source = $.mids;
        _loop4: for (const _loop4Key of R.keys(_loop4Source)) {
          c.tick();
          $.mkey = _loop4Key;
          $.mid = R.copy(_loop4Source[_loop4Key]);
          $.mdata = R.copy(c.f.fetch_playerdata_by_pid($.mid));
          c.f.skill_merc_paid($.sk, $.mkey, R.slot($, "mdata"));
          R.child(R.child(R.child(R.child(R.slot($, "clbpara"), "skillpara"), $.sk), "cancover"), $.mkey).value = R.copy((R.bool(R.eq(R.at($.mdata, "pls"), $.pls)) ? 1 : 0));
          if (R.bool((R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.mdata, "clbpara", true), "mercchase")))) && R.bool(R.eq($.act, "move"))))) {
            R.child(R.child(R.slot($, "mdata"), "clbpara"), "mercchase").value = 0;
          }
          c.f.player_save($.mdata);
        }
      }
      if (R.bool(!R.bool(c.f.check_skill_unlock("c20_fertile", $.data)))) {
        $.sk = "c20_fertile";
        $.sk_lvl = R.copy(c.f.get_skilllvl($.sk, $.data));
        $.sk_mst = R.copy(c.f.get_skillvars($.sk, "mst", $.sk_lvl));
        $.ms = R.add(c.f.get_skillpara($.sk, "ms", R.at($.data, "clbpara")), 1);
        if (R.bool((R.cmp($.ms, $.sk_mst) >= 0))) {
          $.temp_enums = 0;
          $.temp_ekey = 0;
          const _loop5Source = $.elements_info;
          _loop5: for (const _loop5Key of R.keys(_loop5Source)) {
            c.tick();
            $.key = _loop5Key;
            $.info = R.copy(_loop5Source[_loop5Key]);
            if (R.bool(!R.bool(!R.bool(R.lookup($.data, (R.str("element") + R.str($.key))))))) {
              if (R.bool((R.bool(!R.bool($.temp_enums)) || R.bool((R.cmp(R.at($.data, (R.str("element") + R.str($.key))), $.temp_enums) < 0))))) {
                $.temp_enums = R.copy(R.at($.data, (R.str("element") + R.str($.key))));
                $.temp_ekey = R.copy($.key);
              }
            }
          }
          if (R.bool($.temp_enums)) {
            $.sk_var = R.copy(c.f.get_skillvars($.sk, "minemsgain", $.sk_lvl));
            $.add_ev = (R.num($.temp_enums) * R.num(R.add(1, R.arithmetic($.sk_var, "/", 100))));
            R.child(R.slot($, "data"), (R.str("element") + R.str($.temp_ekey))).value = R.copy($.add_ev);
            $.ms = 0;
            R.modify(R.slot($, "log"), ".", "<span class='yellow'>⟪023513⟫</span><br>");
          }
        }
        c.f.set_skillpara($.sk, "ms", $.ms, R.child(R.slot($, "data"), "clbpara"));
      }
      if (R.bool(!R.bool(c.f.check_skill_unlock("buff_duel", $.data)))) {
        $.sk_var = R.copy(c.f.get_skillvars("buff_duel", "wploss"));
        if (R.bool((R.cmp(R.at($.data, "wp"), $.sk_var) >= 0))) {
          R.modify(R.child(R.slot($, "data"), "wp"), "-", $.sk_var);
        }
      }
      return null;
      return null;
    } finally { R.release($); }
  });
  c.declare("discover", function rule_discover(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["schmode","data","catstep"], [1]);
    if (_args.length <= 0) $.schmode = 0;
    if (_args.length <= 1) $.data = null;
    if (_args.length <= 2) $.catstep = false;
    try {
      let _jump = null;
      _flow: while (true) {
        c.tick();
        if (!_jump) {
          R.alias(R.slot($, "now"), R.slot(c.globals, "now"));
          R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
          R.alias(R.slot($, "mode"), R.slot(c.globals, "mode"));
          R.alias(R.slot($, "command"), R.slot(c.globals, "command"));
          R.alias(R.slot($, "cmd"), R.slot(c.globals, "cmd"));
          R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
          R.alias(R.slot($, "tablepre"), R.slot(c.globals, "tablepre"));
          R.alias(R.slot($, "gamestate"), R.slot(c.globals, "gamestate"));
          R.alias(R.slot($, "aidata"), R.slot(c.globals, "aidata"));
          R.alias(R.slot($, "pls_bgm"), R.slot(c.globals, "pls_bgm"));
          R.alias(R.slot($, "weather"), R.slot(c.globals, "weather"));
          R.alias(R.slot($, "event_obbs"), R.slot(c.globals, "event_obbs"));
          R.alias(R.slot($, "item_obbs"), R.slot(c.globals, "item_obbs"));
          R.alias(R.slot($, "enemy_obbs"), R.slot(c.globals, "enemy_obbs"));
          R.alias(R.slot($, "trap_min_obbs"), R.slot(c.globals, "trap_min_obbs"));
          R.alias(R.slot($, "trap_max_obbs"), R.slot(c.globals, "trap_max_obbs"));
          R.alias(R.slot($, "corpse_obbs"), R.slot(c.globals, "corpse_obbs"));
          R.alias(R.slot($, "corpseprotect"), R.slot(c.globals, "corpseprotect"));
          if (R.bool(!R.bool(($.data != null)))) {
            R.alias(R.slot($, "pdata"), R.slot(c.globals, "pdata"));
            R.alias(R.slot($, "data"), R.slot($, "pdata"));
          }
          R.extract($, $.data, c.constant("EXTR_REFS"));
          if (R.bool(c.f.array_key_exists($.pls, $.pls_bgm))) {
            R.child(R.slot($, "clbpara"), "pls_bgmbook").value = R.copy(R.at($.pls_bgm, $.pls));
          } else {
            if (R.bool((R.lookup($.clbpara, "pls_bgmbook") != null))) {
              R.remove($.clbpara, "pls_bgmbook");
            }
          }
          c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/aievent.func.php")), $, true, false);
          $.aidata = false;
          if (R.bool((R.bool(!R.bool($.catstep)) && R.bool(!R.bool(R.lookup(R.lookup(R.lookup(c.globals, "gamevars", true), "sunisshining", true), $.pls)))))) {
            c.f.aievent((R.bool(c.f.ai93_enabled()) ? c.f.ai93_cfg("event_rate") : 20), R.slot($, "data"));
          }
          if (R.bool(c.f.is_array($.aidata))) {
            $.edata = R.copy($.aidata);
            _jump = "battle_flag"; continue _flow;
          }
          $.event_dice = R.copy(c.f.rand(0, 99));
          if (R.bool(R.eq(R.at($.data, "pass"), "bot"))) {
            $.event_obbs = (-R.num(1));
          }
          if (R.bool((R.bool((R.cmp($.event_dice, $.event_obbs) < 0)) || R.bool((R.bool((R.bool(!R.eq($.art, "⟦i00402⟧")) && R.bool(R.eq($.pls, 34)))) && R.bool(!R.eq($.gamestate, 50))))))) {
            c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/event.func.php")), $, true, false);
            $.event_hp_before = R.copy($.hp);
            $.event_flag = R.copy(c.f.event());
            $.event_damage = R.copy(c.f.max(0, (R.num(c.f.intval($.event_hp_before)) - R.num(c.f.intval($.hp)))));
            if (R.bool((R.bool((R.cmp($.event_damage, 0) > 0)) && R.bool(c.f.function_exists("severe_negative_damage"))))) {
              $.hp = (R.num($.event_hp_before) - R.num(c.f.severe_negative_damage(R.slot($, "data"), $.event_damage)));
            }
            if (R.bool((R.bool((R.cmp($.event_damage, 0) > 0)) && R.bool(c.f.function_exists("ruleset_damage_immunity_hook"))))) {
              $.ruleset_damage = R.copy(c.f.ruleset_damage_immunity_hook(R.slot($, "data"), "event", $.event_damage));
              if (R.bool(!R.eq($.ruleset_damage, null, true))) {
                $.hp = R.copy(c.f.max(0, c.f.min(c.f.intval($.mhp), (R.num(c.f.intval($.event_hp_before)) - R.num(c.f.max(0, c.f.intval($.ruleset_damage)))))));
              }
            }
            if (R.bool($.event_flag)) {
              $.mode = "command";
              return null;
            }
          }
          $.trap_dice = R.copy(c.f.diceroll(99));
          if (R.bool((R.bool(!R.bool($.catstep)) && R.bool((R.cmp($.trap_dice, $.trap_max_obbs) < 0))))) {
            $.trapresult = R.copy($.db.query(("SELECT * FROM " + R.str($.tablepre) + "maptrap WHERE pls = '" + R.str($.pls) + "' ORDER BY itmk DESC")));
            $.traprows = R.record();
            _loop6: while (R.bool(($.traprow = R.copy($.db.fetch_array($.trapresult))))) {
              c.tick();
              R.child(R.slot($, "traprows")).value = R.copy($.traprow);
            }
            $.fstrp = R.copy(c.f.club25_pick_trap($.data, $.traprows, $.trap_dice, $.trap_max_obbs));
            if (R.bool($.fstrp)) {
              $.tid = R.copy(R.at($.fstrp, "tid"));
              $.db.query(("DELETE FROM " + R.str($.tablepre) + "maptrap WHERE tid='" + R.str($.tid) + "'"));
              $.recover = (R.bool((R.bool((R.bool((R.bool(R.eq(R.at($.fstrp, "itmk"), "TO", true)) && R.bool((R.cmp(R.at($.fstrp, "itms"), 0) > 0)))) && R.bool(R.eq(R.str(R.at($.fstrp, "itmsk")), R.str($.pid), true)))) && R.bool((R.cmp((R.lookup($.clbpara, "tr_84", true) ?? 0), 2) < 0)))) && R.bool(c.f.title_reward_has($.data, 84)));
              if (R.bool((R.bool($.recover) && R.bool(!R.bool($.db.affected_rows()))))) {
                R.modify(R.slot($, "log"), ".", "⟪023514⟫<br>");
                $.mode = "command";
                return false;
              }
              $.itm0 = R.copy(R.at($.fstrp, "itm"));
              $.itmk0 = R.copy(R.at($.fstrp, "itmk"));
              $.itme0 = R.copy(R.at($.fstrp, "itme"));
              $.itms0 = R.copy(R.at($.fstrp, "itms"));
              $.itmsk0 = R.copy(R.at($.fstrp, "itmsk"));
              $.itmpara0 = R.copy(R.at($.fstrp, "itmpara"));
              if (R.bool($.recover)) {
                R.child(R.slot($, "clbpara"), "tr_84").value = R.add((R.lookup($.clbpara, "tr_84", true) ?? 0), 1);
                $.itmk0 = "TN";
                $.itmsk0 = "";
                $.mode = "itemfind";
                R.modify(R.slot($, "log"), ".", ("⟪023515⟫<span class=\"yellow\">" + R.str($.itm0) + "</span>⟪025703⟫<br>"));
                return null;
              }
              c.f.itemfind(R.slot($, "data"));
              return null;
            }
          }
          $.mode_dice = R.copy(c.f.rand(0, 99));
        }
        if (["battle_flag"].includes(_jump) || (!_jump && R.bool((R.cmp($.mode_dice, $.schmode) < 0)))) {
          if (!_jump) {
            R.alias(R.slot($, "fog"), R.slot(c.globals, "fog"));
            R.alias(R.slot($, "gamestate"), R.slot(c.globals, "gamestate"));
            if (R.bool(R.eq($.club, 24))) {
              $.c24_places = R.copy(c.f.implode(",", c.f.club24_places($.data)));
              $.c24_places = R.copy((R.bool(R.eq($.c24_places, "", true)) ? "-1" : $.c24_places));
              $.c24_group = R.int($.pgroup);
              $.result = R.copy($.db.query(("SELECT * FROM " + R.str($.tablepre) + "players WHERE pid!='" + R.str($.pid) + "' AND pgroup=" + R.str($.c24_group) + " AND (pls='" + R.str($.pls) + "' OR (type>0 AND hp>0 AND pls IN (" + R.str($.c24_places) + ")))")));
            } else {
              $.result = R.copy($.db.query(("SELECT * FROM " + R.str($.tablepre) + "players WHERE pls='" + R.str($.pls) + "' AND pid!='" + R.str($.pid) + "'")));
            }
            if (R.bool(!R.bool($.db.num_rows($.result)))) {
              R.modify(R.slot($, "log"), ".", "<span class=\"yellow\">⟪023516⟫</span><br>");
              if (R.bool(R.eq(c.constant("CURSCRIPT"), "botservice"))) {
                c.emit("noenemy=1\n");
              }
              $.mode = "command";
              return false;
            }
            $.enemynum = R.copy($.db.num_rows($.result));
            $.enemyarray = R.copy(c.f.range(0, (R.num($.enemynum) - R.num(1))));
            c.f.shuffle(R.slot($, "enemyarray"));
            $.meetman_flag = 0;
            const _loop7Source = $.enemyarray;
            _loop7: for (const _loop7Key of R.keys(_loop7Source)) {
              c.tick();
              $.enum = R.copy(_loop7Source[_loop7Key]);
              $.db.data_seek($.result, $.enum);
              $.edata = R.copy($.db.fetch_array($.result));
              if (R.bool((R.bool(c.f.function_exists("ruleset_encounter_allowed_hook")) && R.bool(!R.bool(c.f.ruleset_encounter_allowed_hook($.data, $.edata)))))) {
                continue _loop7;
              }
              $.eid = R.copy(R.at($.edata, "pid"));
              $.edata = R.copy(c.f.fetch_playerdata_by_pid($.eid));
              if (R.bool((R.bool(c.f.function_exists("ending_routes_encounter_allowed")) && R.bool(!R.bool(c.f.ending_routes_encounter_allowed($.data, $.edata)))))) {
                continue _loop7;
              }
              if (R.bool((R.bool((R.bool((R.bool(R.eq($.horizon, R.at($.edata, "horizon"))) && R.bool((R.bool((R.cmp($.gamestate, 50) < 0)) || R.bool(R.eq(R.int($.pgroup), 3, true)))))) || R.bool((R.bool(!R.bool(R.at($.edata, "type"))) && R.bool((R.cmp($.gamestate, 50) >= 0)))))) || R.bool(c.f.club24_remote_npc($.data, $.edata))))) {
                if (R.bool((R.cmp(R.at($.edata, "hp"), 0) <= 0))) {
                  $.ruleset_extra_loot = (R.bool(c.f.function_exists("ruleset_corpse_has_extra_loot")) && R.bool(c.f.ruleset_corpse_has_extra_loot($.edata, $.data)));
                  if (R.bool((R.bool((R.cmp($.gamestate, 40) >= 0)) && R.bool(!R.bool($.ruleset_extra_loot))))) {
                    continue _loop7;
                  }
                  $.ret = R.copy((R.bool($.ruleset_extra_loot) ? true : false));
                  const _loop8Source = R.list(["wepe", "wep2e", "money", "arhs", "arbe", "aras", "arfs", "arts", "itms1", "itms2", "itms3", "itms4", "itms5", "itms6"]);
                  _loop8: for (const _loop8Key of R.keys(_loop8Source)) {
                    c.tick();
                    $.chkval = R.copy(_loop8Source[_loop8Key]);
                    if (R.bool(R.at($.edata, $.chkval))) {
                      $.ret = true;
                      break _loop8;
                    }
                  }
                  if (R.bool(!R.bool($.ret))) {
                    continue _loop7;
                  }
                  $.corpse_dice = R.copy(c.f.rand(0, 99));
                  if (R.bool(c.f.function_exists("raid_skill_corpse_dice_bonus"))) {
                    R.modify(R.slot($, "corpse_dice"), "+", c.f.raid_skill_corpse_dice_bonus($.data));
                  }
                  if (R.bool((R.bool(R.eq(R.at($.edata, "type"), 14)) && R.bool((R.lookup(R.lookup(R.lookup($.data, "clbpara", true), "achvars", true), "kill_n14") != null))))) {
                    $.corpse_dice = 100;
                  }
                  if (R.bool((R.cmp($.corpse_dice, $.corpse_obbs) > 0))) {
                    $.meetman_flag = 1;
                    break _loop7;
                  }
                } else {
                  if (R.bool($.catstep)) {
                    continue _loop7;
                  }
                  if (R.bool((R.bool(!R.bool(!R.bool(R.lookup(R.lookup(R.lookup(c.globals, "gamevars", true), "sunisshining", true), $.pls)))) && R.bool(!R.bool(!R.bool(R.lookup($.edata, "type"))))))) {
                    if (R.bool((R.bool(c.f.function_exists("raid_is_container")) && R.bool(c.f.raid_is_container($.edata))))) {

                    } else {
                      c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/song.inc.php")), $, true, false);
                      $.sis_dest = R.copy(c.f.song_sis_non_sanctuary_places($.pls));
                      if (R.bool($.sis_dest)) {
                        R.child(R.slot($, "edata"), "pls").value = R.copy(R.at($.sis_dest, c.f.array_rand($.sis_dest)));
                        R.child(R.slot($, "edata"), "bid").value = 0;
                        R.child(R.slot($, "edata"), "action").value = "";
                        c.f.player_save($.edata);
                        if (R.bool((R.bool((R.bool(c.f.function_exists("raid_handle_boss_dispersed")) && R.bool(c.f.function_exists("raid_is_boss")))) && R.bool(c.f.raid_is_boss($.edata))))) {
                          c.f.raid_handle_boss_dispersed(R.slot($, "edata"), $.pls);
                        }
                      }
                      continue _loop7;
                    }
                  }
                  if (R.bool((R.bool((R.bool((R.bool(!R.bool(R.at($.edata, "type"))) && R.bool(R.eq($.artk, "XX")))) && R.bool((R.bool(!R.eq(R.at($.edata, "artk"), "XX")) || R.bool(!R.eq(R.at($.edata, "art"), $.name)))))) && R.bool((R.cmp($.gamestate, 50) < 0))))) {
                    continue _loop7;
                  }
                  if (R.bool((R.bool((R.bool(!R.eq($.artk, "XX")) && R.bool(R.eq(R.at($.edata, "artk"), "XX")))) && R.bool((R.cmp($.gamestate, 50) < 0))))) {
                    continue _loop7;
                  }
                  if (R.bool((R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.edata, "clbpara", true), "mate")))) && R.bool(c.f.in_array($.pid, R.at(R.at($.edata, "clbpara"), "mate")))))) {
                    continue _loop7;
                  }
                  if (R.bool((R.bool(R.eq($.club, 22)) && R.bool(R.eq(R.at($.edata, "type"), 92))))) {
                    if (R.bool(!R.bool(c.f.is_array(R.at($.edata, "clbpara"))))) {
                      R.child(R.slot($, "edata"), "clbpara").value = R.copy(c.f.get_clbpara(R.at($.edata, "clbpara")));
                    }
                    if (R.bool((R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.edata, "clbpara", true), "owner")))) && R.bool(R.eq(R.at(R.at($.edata, "clbpara"), "owner"), $.pid))))) {
                      R.modify(R.slot($, "log"), ".", ("<span class='yellow'>⟪023517⟫" + R.str(R.at($.edata, "name")) + "」⟪025703⟫</span><br>"));
                      R.modify(R.slot($, "log"), ".", ("<span class='lime'>「" + R.str(R.at($.edata, "name")) + "⟪023518⟫</span><br>"));
                      continue _loop7;
                    }
                  }
                  if (R.bool((R.bool((R.bool(!R.bool(c.f.check_skill_unlock("c19_dispel", $.data))) && R.bool(!R.bool(!R.bool(c.f.get_skillpara("c19_dispel", "active", $.clbpara)))))) && R.bool(R.eq(R.at($.edata, "hp"), 1))))) {
                    continue _loop7;
                  }
                  $.hide_r = R.copy(c.f["revbattle\\calc_hide_rate"]($.data, $.edata));
                  $.enemy_dice = R.copy(c.f.diceroll(99));
                  $.meetman_flag = R.copy((R.bool((R.cmp($.enemy_dice, (R.num($.enemy_obbs) - R.num($.hide_r))) < 0)) ? 1 : (-R.num(1))));
                  break _loop7;
                }
              }
            }
          }
          if (["battle_flag"].includes(_jump) || (!_jump && R.bool((R.cmp($.meetman_flag, 0) > 0)))) {
            if (["battle_flag"].includes(_jump) || (!_jump && R.bool((R.cmp(R.at($.edata, "hp"), 0) > 0)))) {
              if (!_jump) {
                c.f.title_search_meet(R.slot($, "data"), $.edata);
              }
              if ((!_jump && R.bool((R.bool((R.bool((R.bool($.teamID) && R.bool(!R.bool($.fog)))) && R.bool((R.cmp($.gamestate, 40) < 0)))) && R.bool(R.eq($.teamID, R.at($.edata, "teamID"))))))) {
                $.bid = R.copy(R.at($.edata, "pid"));
                $.action = "team";
                c.f.findteam(R.slot($, "edata"));
                return null;
              } else if ((!_jump && R.bool((R.bool((R.lookup(R.lookup($.edata, "clbpara", true), "post") != null)) && R.bool(R.eq(R.at(R.at($.edata, "clbpara"), "post"), $.pid)))))) {
                $.bid = R.copy(R.at($.edata, "pid"));
                $.action = "neut";
                c.f["revbattle\\findneut"](R.slot($, "edata"), 1);
                return null;
              } else {
                if (_jump === "battle_flag") _jump = null;
                if (!_jump) {
                  $.active_r = R.copy(c.f["revbattle\\calc_active_rate"](R.slot($, "data"), R.slot($, "edata")));
                  $.bid = R.copy(R.at($.edata, "pid"));
                  $.force_player_initiative = R.copy((R.bool(c.f.function_exists("ruleset_force_player_initiative_hook")) ? c.f.ruleset_force_player_initiative_hook($.edata, $.data) : null));
                  $.active_dice = R.copy((R.bool($.force_player_initiative) ? (-R.num(1)) : c.f.diceroll(99)));
                  if (R.bool((R.bool(!R.bool(R.lookup($.edata, "ai_first_strike"))) && R.bool((R.cmp($.active_dice, $.active_r) < 0))))) {
                    $.action = "enemy";
                    $.bid = R.copy(R.at($.edata, "pid"));
                    if (R.bool(!R.eq(R.at($.data, "pass"), "bot"))) {
                      c.f["revbattle\\findenemy_rev"]($.edata);
                    } else {
                      c.emit("⟪023519⟫<br>");
                      c.f["revcombat\\rev_combat_prepare"](R.slot($, "data"), R.slot($, "edata"), 1, "", 0);
                    }
                    return null;
                  } else {
                    if (R.bool(!R.eq(R.at($.data, "pass"), "bot"))) {
                      c.f["revcombat\\rev_combat_prepare"](R.slot($, "edata"), R.slot($, "data"), 0);
                    } else {
                      c.f["revcombat\\rev_combat_prepare"](R.slot($, "edata"), R.slot($, "data"), 0, "", 0);
                    }
                    return null;
                  }
                }
              }
            } else if (!_jump) {
              $.action = "corpse";
              $.bid = R.copy(R.at($.edata, "pid"));
              c.f.findcorpse(R.slot($, "edata"));
              return null;
            }
          } else if (!_jump) {
            if (R.bool((R.cmp($.meetman_flag, 0) < 0))) {
              R.modify(R.slot($, "log"), ".", "⟪023520⟫<br>");
            } else {
              if (R.bool(R.eq($.horizon, 1))) {
                R.modify(R.slot($, "log"), ".", "<span class=\"yellow\">⟪023521⟫</span><br>");
              } else {
                R.modify(R.slot($, "log"), ".", "<span class=\"yellow\">⟪023516⟫</span><br>");
              }
            }
          }
          if (!_jump) {
            $.mode = "command";
            return false;
          }
        } else if (!_jump) {
          $.find_obbs = R.copy($.item_obbs);
          if (R.bool(c.f.function_exists("elevator_find_rate"))) {
            $.find_obbs = R.copy(c.f.elevator_find_rate($.data, $.find_obbs));
          }
          if (R.bool(c.f.function_exists("build_find_rate"))) {
            $.find_obbs = R.copy(c.f.build_find_rate($.data, $.find_obbs));
          }
          if (R.bool(c.f.function_exists("raid_skill_find_rate"))) {
            $.find_obbs = R.copy(c.f.raid_skill_find_rate($.data, $.find_obbs));
          }
          $.item_dice = R.copy(c.f.rand(0, 99));
          if (R.bool((R.cmp($.item_dice, $.find_obbs) < 0))) {
            $.flag = R.copy(c.f.focus_item(R.slot($, "data")));
            if (R.bool(!R.bool($.flag))) {
              R.modify(R.slot($, "log"), ".", "<span class=\"yellow\">⟪023522⟫</span><br>");
              $.mode = "command";
              return false;
            }
          } else {
            R.modify(R.slot($, "log"), ".", "⟪023523⟫<br>");
            $.mode = "command";
            return false;
          }
        }
        if (!_jump) {
          $.mode = "command";
          return null;
        }
        if (_jump) throw Error("Missing target "+_jump);
        break;
      }
      return null;
    } finally { R.release($); }
  });
  c.declare("focus_item", function rule_focus_item(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data","id","any_pls"], [0]);
    if (_args.length <= 0) $.data = null;
    if (_args.length <= 1) $.id = null;
    if (_args.length <= 2) $.any_pls = false;
    try {
      R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
      R.alias(R.slot($, "tablepre"), R.slot(c.globals, "tablepre"));
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      if (R.bool(!R.bool(($.data != null)))) {
        R.alias(R.slot($, "pdata"), R.slot(c.globals, "pdata"));
        R.alias(R.slot($, "data"), R.slot($, "pdata"));
      }
      R.extract($, $.data, c.constant("EXTR_REFS"));
      if (R.bool(($.id != null))) {
        $.where_pls = R.copy((R.bool($.any_pls) ? "" : ("pls = '" + R.str($.pls) + "' AND ")));
        $.result = R.copy($.db.query(("SELECT * FROM " + R.str($.tablepre) + "mapitem WHERE " + R.str($.where_pls) + "iid = '" + R.str($.id) + "'")));
        if (R.bool(!R.bool($.db.num_rows($.result)))) {
          R.modify(R.slot($, "log"), ".", "⟪023524⟫<br>");
          return 0;
        }
        $.mi = R.copy($.db.fetch_array($.result));
      } else {
        if (R.bool(R.eq($.club, 24))) {
          $.c24_places = R.copy(c.f.implode(",", c.f.club24_places($.data)));
          $.c24_places = R.copy((R.bool(R.eq($.c24_places, "", true)) ? "-1" : $.c24_places));
          $.result = R.copy($.db.query(("SELECT * FROM " + R.str($.tablepre) + "mapitem WHERE pls IN (" + R.str($.c24_places) + ") AND itms <> '0'")));
        } else {
          $.result = R.copy($.db.query(("SELECT * FROM " + R.str($.tablepre) + "mapitem WHERE pls = '" + R.str($.pls) + "'")));
        }
        $.itemnum = R.copy($.db.num_rows($.result));
        if (R.bool((R.cmp($.itemnum, 0) <= 0))) {
          return 0;
        }
        $.mi = null;
        c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/song.inc.php")), $, true, false);
        if (R.bool((R.bool(c.f.song_sis_panel_visible($.data)) && R.bool((R.cmp(c.f.rand(1, 100), 35) <= 0))))) {
          $.slip_rows = R.record();
          _loop9: for (($.si = 0); R.bool(((R.cmp($.si, $.itemnum) < 0))); R.increment(R.slot($, "si"), 1, true)) {
            c.tick();
            $.db.data_seek($.result, $.si);
            $.cand = R.copy($.db.fetch_array($.result));
            if (R.bool((R.bool((R.bool(!R.bool(!R.bool(R.lookup($.cand, "itms")))) && R.bool(R.eq(c.f.strpos(R.str(R.at($.cand, "itmk")), "Y"), 0, true)))) && R.bool(c.f.song_sis_can_use_slip(R.at($.cand, "itm"), $.clbpara))))) {
              R.child(R.slot($, "slip_rows")).value = R.copy($.cand);
            }
          }
          if (R.bool($.slip_rows)) {
            $.mi = R.copy(R.at($.slip_rows, c.f.array_rand($.slip_rows)));
            R.modify(R.slot($, "log"), ".", "<span class=\"yellow\">⟪023525⟫</span><br>");
          }
        }
        if (R.bool((R.bool((R.bool(!R.bool($.mi)) && R.bool(c.f.function_exists("race_is")))) && R.bool(c.f.race_is($.data, 3))))) {
          $.mi = R.copy(c.f.race_dragon_pick_item($.result, $.itemnum));
        }
        if (R.bool(!R.bool($.mi))) {
          $.itemno = R.copy(c.f.rand(0, (R.num($.itemnum) - R.num(1))));
          $.db.data_seek($.result, $.itemno);
          $.mi = R.copy($.db.fetch_array($.result));
        }
      }
      if (R.bool((R.bool((R.bool(R.eq((R.lookup($.data, "pass", true) ?? ""), "bot", true)) && R.bool(c.f.function_exists("raid_get_part_id_from_item")))) && R.bool(!R.eq(c.f.raid_get_part_id_from_item($.mi), "", true))))) {
        return 0;
      }
      $.itm0 = R.copy(R.at($.mi, "itm"));
      R.remove($.clbpara, "c24_pickup");
      R.child(R.slot($, "clbpara"), "raid_ground_find").value = 1;
      $.itmk0 = R.copy(R.at($.mi, "itmk"));
      $.itme0 = R.copy(R.at($.mi, "itme"));
      $.itms0 = R.copy(R.at($.mi, "itms"));
      $.itmsk0 = R.copy(R.at($.mi, "itmsk"));
      $.itmpara0 = R.copy(R.at($.mi, "itmpara"));
      $.iid = R.copy(R.at($.mi, "iid"));
      $.db.query(("DELETE FROM " + R.str($.tablepre) + "mapitem WHERE iid='" + R.str($.iid) + "'"));
      if (R.bool($.itms0)) {
        if (R.bool(R.eq(R.at($.data, "pass"), "bot"))) {
          c.f.itemget(R.slot($, "data"));
          return 1;
        } else {
          c.f.itemfind(R.slot($, "data"));
          return 1;
        }
      } else {
        R.modify(R.slot($, "log"), ".", "⟪023526⟫<br>");
      }
      return null;
      return null;
    } finally { R.release($); }
  });
  let _jump = null;
  _flow: while (true) {
    c.tick();
    if (!_jump) {
      if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
        c.exit("Access Denied");
      }
      c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/state.func.php")), $, true, false);
      c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/battle.func.php")), $, true, false);
      c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/itemmain.func.php")), $, true, false);
      c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/item.platform.php")), $, true, false);
      c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/revbattle.func.php")), $, true, false);
      c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/revbattle.calc.php")), $, true, false);
      c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/revcombat.func.php")), $, true, false);
      c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/revevent.func.php")), $, true, false);
      c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/quest.func.php")), $, true, false);
      c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/title_search.func.php")), $, true, false);
    }
    if (_jump) throw Error("Missing target "+_jump);
    break;
  }
  return 1;
}
