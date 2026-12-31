// BUFFALO · include/common.inc.php · f9b507c
import * as R from "../../engine/values.mjs"

export default function run(c, $) {
  c.options.bootstrap(c,$);
  $.gamecfg = 1;
  c.include((R.str(c.constant("GAME_ROOT")) + R.str("./gamedata/system.php")), $, false, true);
  c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/init.func.php")), $, false, true);
  c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/news.func.php")), $, false, true);
  c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/resources.func.php")), $, false, true);
  c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/roommng.func.php")), $, false, true);
  c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/revclubskills.func.php")), $, false, true);
  c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/dice.func.php")), $, false, true);
  c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/titles.func.php")), $, false, true);
  c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/title_rewards.func.php")), $, true, true);
  c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/title_search.func.php")), $, true, true);
  c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/daily_bingo.func.php")), $, true, true);
  c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/fcg_skills.func.php")), $, true, true);
  c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/flash_skills.func.php")), $, true, true);
  c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/build_skills.func.php")), $, true, true);
  c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/laika_skills.func.php")), $, true, true);
  if (R.bool(!R.bool(($.gtablepre != null)))) {
    $.gtablepre = R.copy($.tablepre);
  }
  c.f.roommng_ensure_ruleset_game_structure();
  c.f.ob_start();
  R.alias(R.slot($, "cuser"), R.slot($, R.str((R.str($.gtablepre) + R.str("user")))));
  R.alias(R.slot($, "cpass"), R.slot($, R.str((R.str($.gtablepre) + R.str("pass")))));
  if (R.bool((R.bool(($.cuser != null)) && R.bool(!R.bool(c.f.is_string($.cuser)))))) {
    $.cuser = null;
  }
  if (R.bool((R.bool(($.cpass != null)) && R.bool(!R.bool(c.f.is_string($.cpass)))))) {
    $.cpass = null;
  }
  $.roomlist = R.record();
  if (c.constants.CURSCRIPT==="index" && c.options.systemRoom==null) {
    $.result = R.copy($.db.query(("SELECT groomid,groomownid,groomnums,gamestate,gamenum,gruleset,roominstance FROM " + R.str($.gtablepre) + "game WHERE groomid>0")));
    _loop2: while (R.bool(($.roominfo = R.copy($.db.fetch_array($.result))))) {
      c.tick();
      R.child(R.slot($, "roomlist"), R.at($.roominfo, "groomid")).value = R.copy($.roominfo);
    }
  }
  $.udata = null;
  if (R.bool(!R.bool(!R.bool($.cuser)))) {
    $.udata = R.copy(c.f.fetch_userdata_by_username($.cuser));
  }
  R.alias(R.slot($, "TEMPLATEID_OVERRIDE"), R.slot(c.globals, "TEMPLATEID_OVERRIDE"));
  R.alias(R.slot($, "TPLDIR_OVERRIDE"), R.slot(c.globals, "TPLDIR_OVERRIDE"));
  ((_items3) => {
    $.TEMPLATEID_OVERRIDE = R.copy(R.at(_items3, 0));
    $.TPLDIR_OVERRIDE = R.copy(R.at(_items3, 1));
    return _items3;
  })(R.copy(c.f.dts_resolve_ui_template((R.bool(($.udata != null)) ? $.udata : null))));
  $.groomid = c.options.systemRoom ?? R.copy((R.bool((R.lookup($.udata, "roomid") != null)) ? R.at($.udata, "roomid") : 0));
  if (R.bool((R.bool(R.eq(c.constant("PHP_SAPI"), "cli", true)) && R.bool(R.eq(c.constant("CURSCRIPT"), "elevator_tick", true))))) {
    $.groomid = c.constant("ELEVATOR_TICK_ROOM");
    $.elevator_tick_room = R.copy($.db.query((R.str(("SELECT gruleset FROM " + R.str($.gtablepre) + "game WHERE groomid=")) + R.str(R.int($.groomid)))));
    $.elevator_tick_room = R.copy($.db.fetch_array($.elevator_tick_room));
    if (R.bool((R.bool(!R.bool($.elevator_tick_room)) || R.bool(!R.eq(R.at($.elevator_tick_room, "gruleset"), "ELEVATOR", true))))) {
      c.exit("Not an ELEVATOR room.\n");
    }
  }
  if (R.bool(!R.bool(!R.bool($.groomid)))) {
    $.result = R.copy($.db.query(("SELECT groomid FROM " + R.str($.gtablepre) + "game WHERE groomid='" + R.str($.groomid) + "'")));
    if (R.bool(!R.bool($.db.num_rows($.result)))) {
      c.f.roommng_create_new_room(R.slot($, "udata"));
    }
  }
  $.tablepre = R.copy((R.bool(!R.bool(!R.bool($.groomid))) ? (R.str((R.str((R.str($.tablepre) + R.str("s"))) + R.str($.groomid))) + R.str("_")) : $.tablepre));
  c.include(c.f.config("gamecfg", $.gamecfg), $, false, true);
  c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/ruleset_override.func.php")), $, true, false);
  c.f.init_ruleset_override();
  c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/ending_routes.func.php")), $, true, true);
  c.include(c.f.config("resources", $.gamecfg), $, false, true);
  if (R.bool(R.eq(R.int($.groomid), 0, true))) {
    R.child(R.slot($, "typeinfo"), 95).value = "⟪003336⟫";
    R.child(R.slot($, "killmsginfo"), 95).value = "⟪018581⟫";
    R.child(R.slot($, "lwinfo"), 95).value = "⟪018582⟫";
  }
  c.include(c.f.config("combatcfg", $.gamecfg), $, false, true);
  c.include(c.f.config("clubskills", $.gamecfg), $, false, true);
  c.include(c.f.config("dialogue", $.gamecfg), $, false, true);
  c.include(c.f.config("audio", $.gamecfg), $, false, true);
  c.include(c.f.config("tooltip", $.gamecfg), $, false, true);
  c.include(c.f.config("titles", $.gamecfg), $, false, true);
  if (R.bool(!R.bool((R.lookup($.titles_list, 9101) != null)))) {
    c.include((R.str(c.constant("GAME_ROOT")) + R.str("./gamedata/cache/fcg_titles.php")), $, false, true);
  }
  if (R.bool(!R.bool((R.lookup($.cskills, "tl_fcg_attune") != null)))) {
    c.include((R.str(c.constant("GAME_ROOT")) + R.str("./gamedata/cache/fcgskills_1.php")), $, false, true);
  }
  c.include((R.str(c.constant("GAME_ROOT")) + R.str("./gamedata/cache/wheelchair.php")), $, false, true);
  if (R.bool(!R.bool((R.lookup($.titles_list, 9302) != null)))) {
    c.include((R.str(c.constant("GAME_ROOT")) + R.str("./gamedata/cache/mianhuping.php")), $, false, true);
  }
  if (R.bool(!R.bool((R.lookup($.titles_list, 9341) != null)))) {
    c.include((R.str(c.constant("GAME_ROOT")) + R.str("./gamedata/cache/flash_titles.php")), $, false, true);
  }
  if (R.bool(!R.bool((R.lookup($.titles_list, 9361) != null)))) {
    c.include((R.str(c.constant("GAME_ROOT")) + R.str("./gamedata/cache/build_titles.php")), $, false, true);
  }
  if (R.bool(!R.bool((R.lookup($.titles_list, 9381) != null)))) {
    c.include((R.str(c.constant("GAME_ROOT")) + R.str("./gamedata/cache/laika_titles.php")), $, false, true);
  }
  if (R.bool(!R.bool((R.lookup($.titles_list, 9401) != null)))) {
    c.include((R.str(c.constant("GAME_ROOT")) + R.str("./gamedata/cache/raid_titles.php")), $, false, true);
  }
  c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/wheelchair.func.php")), $, true, true);
  if (R.bool((R.bool($.current_ruleset_config) && R.bool((R.cmp((R.lookup($.current_ruleset_config, "title_system", true) ?? 2), 2) < 0))))) {
    const _loop4Source = R.list([9101, 9102, 9103, 9104, 9105, 9106, 9341, 9342, 9343, 9344, 9361, 9362, 9363, 9364, 9381, 9382, 9383, 9384, 9385, 9401, 9402, 9403, 9404, 9405, 9406, 9407, 9408]);
    _loop4: for (const _loop4Key of R.keys(_loop4Source)) {
      c.tick();
      $.fcg_disabled_title = R.copy(_loop4Source[_loop4Key]);
      R.remove($.title_valid, $.fcg_disabled_title);
    }
    const _loop5Source = R.list(["attune", "thorns", "evade", "chain", "imprint", "mimic"]);
    _loop5: for (const _loop5Key of R.keys(_loop5Source)) {
      c.tick();
      $.fcg_disabled_skill = R.copy(_loop5Source[_loop5Key]);
      R.remove($.cskills, (R.str("tl_fcg_") + R.str($.fcg_disabled_skill)));
    }
    const _loop6Source = R.list(["jojo", "bookmark", "jojo_swim", "glitch"]);
    _loop6: for (const _loop6Key of R.keys(_loop6Source)) {
      c.tick();
      $.fl_disabled_skill = R.copy(_loop6Source[_loop6Key]);
      R.remove($.cskills, (R.str("tl_flash_") + R.str($.fl_disabled_skill)));
    }
    const _loop7Source = R.list(["turf", "kiosk", "companion", "anchor"]);
    _loop7: for (const _loop7Key of R.keys(_loop7Source)) {
      c.tick();
      $.bd_disabled_skill = R.copy(_loop7Source[_loop7Key]);
      R.remove($.cskills, (R.str("tl_build_") + R.str($.bd_disabled_skill)));
    }
    const _loop8Source = R.list(["scale", "watch", "orbit", "axiom", "wafuu"]);
    _loop8: for (const _loop8Key of R.keys(_loop8Source)) {
      c.tick();
      $.lk_disabled_skill = R.copy(_loop8Source[_loop8Key]);
      R.remove($.cskills, (R.str("tl_laika_") + R.str($.lk_disabled_skill)));
    }
    const _loop9Source = R.list(["pouch_1", "pouch_2", "pouch_3", "appraise", "ledger", "evade", "seal", "shackle"]);
    _loop9: for (const _loop9Key of R.keys(_loop9Source)) {
      c.tick();
      $.rd_disabled_skill = R.copy(_loop9Source[_loop9Key]);
      R.remove($.cskills, (R.str("tl_raid_") + R.str($.rd_disabled_skill)));
    }
    R.remove($, "fcg_disabled_title");
    R.remove($, "fcg_disabled_skill");
    R.remove($, "fl_disabled_skill");
    R.remove($, "bd_disabled_skill");
    R.remove($, "lk_disabled_skill");
    R.remove($, "rd_disabled_skill");
  }
  c.f.load_ruleset_override_functions();
  c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/ending_combat.func.php")), $, true, true);
  c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/dissociation.func.php")), $, true, true);
  c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/quest_sendo.func.php")), $, true, true);
  c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/talent.func.php")), $, true, true);
  c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/race.func.php")), $, true, true);
  c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/system.func.php")), $, false, true);
  if (R.bool((R.bool(($.need_update_db_structrue != null)) && R.bool($.need_update_db_structrue)))) {
    c.f.roommng_verify_db_game_structure();
  }
  if (R.bool(!R.eq(c.constant("CURSCRIPT"), "chat", true))) {
    $.plock = R.copy(c.f.fopen((R.str(c.constant("GAME_ROOT")) + R.str("./gamedata/process.lock")), "ab"));
    c.f.flock($.plock, c.constant("LOCK_EX"));
    c.f.load_gameinfo();
    $.lostfocus = false;
    $.ginfochange = false;
    if (R.bool(!R.bool($.gamestate))) {
      if (R.bool((R.bool($.starttime) && R.bool((R.cmp($.now, (R.num($.starttime) - R.num((R.num($.startmin) * R.num(60))))) > 0))))) {
        R.increment(R.slot($, "gamenum"), 1, true);
        $.gamestate = 10;
        $.hdamage = 0;
        $.hplayer = "";
        $.noisemode = "";
        c.f.rs_game(R.add(R.add(R.add(R.add(R.add(1, 2), 4), 8), 16), 32));
        $.ginfochange = true;
      }
    }
    if (R.bool(R.eq($.gamestate, 10))) {
      if (R.bool((R.cmp($.now, $.starttime) >= 0))) {
        $.gamestate = 20;
        if (R.bool(!R.bool(!R.bool($.groomid)))) {
          c.f.addnews($.starttime, "newroomgame", $.gamenum, $.groomid);
        } else {
          c.f.addnews($.starttime, "newgame", $.gamenum);
          R.child(R.slot($, "gamevars"), "botplayer").value = R.copy($.rsgame_bots);
        }
        c.f.systemputchat($.starttime, "newgame");
        $.ginfochange = true;
      }
    }
    $.ruleset_owns_round_clock = (R.bool(c.f.function_exists("ruleset_round_clock_hook")) && R.bool(R.eq(c.f.ruleset_round_clock_hook(), true, true)));
    if (R.bool(!R.bool($.ruleset_owns_round_clock))) {
      if (R.bool((R.bool((R.cmp($.gamestate, 10) > 0)) && R.bool((R.cmp($.now, $.areatime) > 0))))) {
        _loop10: while (R.bool((R.cmp($.now, $.areatime) > 0))) {
          c.tick();
          $.o_areatime = R.copy($.areatime);
          R.modify(R.slot($, "areatime"), "+", (R.num($.areahour) * R.num(60)));
          c.f.add_once_area($.o_areatime);
          $.areawarn = 0;
          $.ginfochange = true;
        }
      } else if (R.bool((R.bool((R.bool((R.cmp($.gamestate, 10) > 0)) && R.bool((R.cmp($.now, (R.num($.areatime) - R.num($.areawarntime))) > 0)))) && R.bool(!R.bool($.areawarn))))) {
        c.f.areawarn();
        $.ginfochange = true;
      }
      if (R.bool(R.eq($.gamestate, 20))) {
        $.arealimit = R.copy((R.bool((R.cmp($.arealimit, 0) > 0)) ? $.arealimit : 1));
        if (R.bool((R.bool((R.cmp($.validnum, 0) <= 0)) && R.bool((R.cmp($.areanum, (R.num($.arealimit) * R.num($.areaadd))) >= 0))))) {
          c.f.gameover((R.num($.areatime) - R.num(3599)), "end4");
        } else if (R.bool((R.bool((R.cmp($.areanum, (R.num($.arealimit) * R.num($.areaadd))) >= 0)) || R.bool((R.cmp($.validnum, $.validlimit) >= 0))))) {
          $.gamestate = 30;
          $.ginfochange = true;
        }
      }
      if (R.bool((R.bool((R.bool((R.cmp($.gamestate, 40) < 0)) && R.bool((R.cmp($.gamestate, 20) > 0)))) && R.bool((R.cmp($.alivenum, $.combolimit) <= 0))))) {
        $.gamestate = 40;
        c.f.addnews($.now, "combo");
        c.f.systemputchat($.now, "combo");
        $.ginfochange = true;
      } else if (R.bool((R.bool((R.bool((R.bool((R.cmp($.gamestate, 40) < 0)) && R.bool((R.cmp($.gamestate, 20) >= 0)))) && R.bool($.combonum))) && R.bool((R.cmp($.deathnum, $.combonum) >= 0))))) {
        $.real_combonum = R.add($.deathlimit, (R.num(c.f.ceil(R.arithmetic($.validnum, "/", $.deathdeno))) * R.num($.deathnume)));
        if (R.bool((R.cmp($.deathnum, $.real_combonum) >= 0))) {
          $.gamestate = 40;
          c.f.addnews($.now, "combo");
          c.f.systemputchat($.now, "combo");
        } else {
          $.combonum = R.copy($.real_combonum);
          c.f.addnews($.now, "comboupdate", $.combonum, $.deathnum);
          c.f.systemputchat($.now, "comboupdate", $.combonum);
        }
        $.ginfochange = true;
      }
      if (R.bool((R.bool((R.cmp($.gamestate, 40) >= 0)) && R.bool((R.cmp($.now, R.add($.afktime, (R.num($.antiAFKertime) * R.num(60)))) > 0))))) {
        c.f.antiafk();
        $.afktime = R.copy($.now);
        $.ginfochange = true;
      }
      if (R.bool((R.cmp($.gamestate, 40) >= 0))) {
        $.alivenum = R.copy(c.f.race_alive_accounts());
        c.f.save_gameinfo();
        $.should_auto_gameover = (R.cmp($.alivenum, 1) <= 0);
        if (R.bool(c.f.function_exists("ruleset_should_auto_gameover"))) {
          $.ruleset_auto_gameover = R.copy(c.f.ruleset_should_auto_gameover($.alivenum, "common_combo"));
          if (R.bool(!R.eq($.ruleset_auto_gameover, null, true))) {
            $.should_auto_gameover = R.bool($.ruleset_auto_gameover);
          }
        }
        if (R.bool((R.cmp($.alivenum, 0) <= 0))) {
          $.should_auto_gameover = true;
        }
        if (R.bool($.should_auto_gameover)) {
          c.f.gameover();
        }
      }
    }
    if (R.bool((R.bool($.ginfochange) || R.bool($.lostfocus)))) {
      c.f.save_gameinfo();
    }
    c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/messages.func.php")), $, true, false);
    $.new_messages = R.copy(c.f.message_check_new($.cuser));
    $.spending_credits2 = (R.bool((R.bool((R.bool(R.eq(c.constant("CURSCRIPT"), "user_profile", true)) && R.bool(R.eq((R.lookup(c.globals._POST, "action", true) ?? ""), "showcase_buy", true)))) || R.bool((R.bool(R.eq(c.constant("CURSCRIPT"), "alive", true)) && R.bool(c.f.in_array(($.gbmode ?? ""), R.list(["gsponsor", "gamble"]), true)))))) || R.bool((R.bool(R.eq(c.constant("CURSCRIPT"), "vn_postitem", true)) && R.bool(R.eq(($.vnmode ?? ""), "postmode", true)))));
    if (R.bool((R.bool((R.bool(!R.bool($.spending_credits2)) && R.bool((R.bool(!R.eq(c.constant("CURSCRIPT"), "game", true)) || R.bool(c.f.function_exists("ruleset_command_request_begin_hook")))))) && R.bool(!R.bool((R.bool((R.bool(R.eq(c.constant("CURSCRIPT"), "valid", true)) && R.bool(R.eq(($.mode ?? ""), "enter", true)))) && R.bool(!R.bool(c.f.function_exists("ruleset_valid_page_hook"))))))))) {
      c.f.fclose($.plock);
    }
  }
  return 1;
}
