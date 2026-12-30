// BUFFALO · gamedata/ruleset/FLASH/include/flash.actions.php · f9b507c
import * as R from "../../../../../engine/values.mjs"

export default function run(c, $) {
  c.declare("flash_require_free_hands", function rule_flash_require_free_hands(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["p"]);
    if (R.bool(!R.bool(!R.bool(R.lookup($.p, "itms0"))))) {
      throw c.create("RuntimeException", ["⟪009862⟫"]);
    }
    return null;
  });
  c.declare("flash_mines", function rule_flash_mines(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["place"]);
    if (_args.length <= 0) $.place = null;
    $.rows = R.record();
    $.q = R.copy(R.at(c.globals, "db").query((R.str((R.str((R.str("SELECT * FROM ") + R.str(R.at(c.globals, "tablepre")))) + R.str("maptrap"))) + R.str((R.bool(R.eq($.place, null, true)) ? "" : (R.str(" WHERE pls=") + R.str(R.int($.place))))))));
    _loop1: while (R.bool(($.row = R.copy(R.at(c.globals, "db").fetch_array($.q))))) {
      c.tick();
      if (R.bool(!R.eq(c.objects.position(R.str(R.at($.row, "itm")), "broadsword"), false, true))) {
        R.child(R.slot($, "rows")).value = R.copy($.row);
      }
    }
    return $.rows;
    return null;
  });
  c.declare("flash_after_action", function rule_flash_after_action(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["p","kind"], [0]);
    try {
      if (R.bool(!R.bool(c.f.flash_ready($.p)))) {
        return null;
      }
      if (R.bool(!R.eq($.kind, "battle", true))) {
        c.f.flash_erosion(R.slot($, "p"), R.eq($.kind, "explore", true));
      }
      if (R.bool(!R.bool(c.f.flash_ready($.p)))) {
        return null;
      }
      $.j = R.copy(c.f.flash_npc("jojo"));
      if (R.bool((R.bool((R.bool($.j) && R.bool((R.cmp(R.at($.j, "hp"), 0) > 0)))) && R.bool(!R.bool(R.lookup(R.lookup(R.lookup($.p, "clbpara", true), "flash", true), "jojo_missing")))))) {
        R.child(R.slot($, "j"), "pls").value = R.copy((R.bool(c.f.in_array(R.int(R.at($.p, "pls")), c.f.flash_closed(), true)) ? 0 : R.int(R.at($.p, "pls"))));
        c.f.player_save($.j);
      }
      c.include((R.str(c.constant("GAME_ROOT")) + R.str("include/game/aievent.func.php")), $, true, true);
      c.f.aievent(25, R.slot($, "p"));
      return null;
    } finally { R.release($); }
  });
  c.declare("flash_trap", function rule_flash_trap(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["p","certain","search"], [0]);
    if (_args.length <= 1) $.certain = false;
    if (_args.length <= 2) $.search = false;
    try {
      R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
      R.alias(R.slot($, "tablepre"), R.slot(c.globals, "tablepre"));
      if (R.bool((R.bool((R.bool(!R.bool($.search)) && R.bool(!R.bool(c.f.flash_first_encounter_active($.p))))) || R.bool(R.eq(R.int(R.at($.p, "pls")), 0, true))))) {
        return false;
      }
      $.mines = R.copy(c.f.flash_mines(R.at($.p, "pls")));
      if (R.bool((R.bool(!R.bool($.mines)) || R.bool((R.bool(!R.bool($.certain)) && R.bool((R.cmp(c.f.mt_rand(1, 100), 15) > 0))))))) {
        return false;
      }
      $.item = R.copy(R.at($.mines, 0));
      $.held = R.copy(c.f.flash_item_at($.p, 0));
      c.f.flash_set_item(R.slot($, "p"), 0, $.item);
      $.db.query((R.str(("DELETE FROM " + R.str($.tablepre) + "maptrap WHERE tid=")) + R.str(R.int(R.at($.item, "tid")))));
      $.jojo_here = (R.bool((R.bool(!R.bool(R.lookup(R.lookup(R.lookup($.p, "clbpara", true), "flash", true), "jojo_missing"))) && R.bool(($.j = R.copy(c.f.flash_npc("jojo")))))) && R.bool((R.cmp(R.at($.j, "hp"), 0) > 0)));
      c.f.flash_say((R.bool($.jojo_here) ? "⟪009864⟫" : "⟪009865⟫"));
      c.include((R.str(c.constant("GAME_ROOT")) + R.str("include/game/itemmain.func.php")), $, true, true);
      c.f.trap(R.slot($, "p"));
      R.child(R.child(R.child(R.child(R.slot($, "p"), "clbpara"), "flash"), "events"), "first_step").value = true;
      if (R.bool((R.bool(!R.bool(c.f.flash_ready($.p))) || R.bool((R.cmp(R.at($.p, "hp"), 0) <= 0))))) {
        c.f.flash_set_item(R.slot($, "p"), 0, $.held);
      }
      c.f.flash_update_quests(R.slot($, "p"));
      return true;
      return null;
    } finally { R.release($); }
  });
  c.declare("flash_move", function rule_flash_move(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["p","dest","mode_type"], [0]);
    if (_args.length <= 2) $.mode_type = "move";
    try {
      R.alias(R.slot($, "s"), R.child(R.child(R.slot($, "p"), "clbpara"), "flash"));
      c.f.flash_require_free_hands($.p);
      $.dest = R.int($.dest);
      if (R.bool(!R.bool(c.f.ruleset_move_allowed_hook(R.slot($, "p"), $.dest)))) {
        throw c.create("RuntimeException", [(R.bool(!R.bool(!R.bool(R.lookup($.s, "snare")))) ? "⟪009866⟫" : "⟪009867⟫")]);
      }
      if (R.bool(R.eq($.dest, R.int(R.at($.p, "pls")), true))) {
        throw c.create("RuntimeException", ["⟪009868⟫"]);
      }
      $.cost = R.copy((R.bool(R.eq($.mode_type, "return", true)) ? c.f.flash_cfg("return_sp") : (R.bool(R.eq($.mode_type, "rush", true)) ? c.f.flash_cfg("rush_sp") : 15)));
      c.f.flash_pay(R.slot($, "p"), $.cost);
      if (R.bool((R.bool(R.eq(R.int(R.at($.p, "pls")), 0, true)) || R.bool(R.eq($.dest, 0, true))))) {
        R.child(R.slot($, "s"), "origin_trips").value = R.add((R.lookup($.s, "origin_trips", true) ?? 0), 1);
        if (R.bool(!R.bool(!R.bool(R.lookup($.s, "gate_opened"))))) {
          R.child(R.slot($, "s"), "gate_trips").value = R.add((R.lookup($.s, "gate_trips", true) ?? 0), 1);
        }
      }
      R.child(R.slot($, "p"), "pls").value = R.copy($.dest);
      R.child(R.slot($, "p"), "action").value = "";
      R.child(R.slot($, "p"), "bid").value = 0;
      R.child(R.slot($, "s"), "target").value = 0;
      c.f.lost_searchmemory("all", R.slot($, "p"));
      c.f.flash_say((R.str((R.str("⟪009869⟫") + R.str(R.at(R.at(c.globals, "plsinfo"), $.dest)))) + R.str("。")));
      if (R.bool(c.f.in_array($.dest, c.f.flash_closed(), true))) {
        c.f.flash_say("⟪009870⟫");
      }
      if (R.bool((R.bool(R.eq($.dest, 34, true)) && R.bool(!R.eq((R.lookup($.p, "art", true) ?? ""), "⟦i00402⟧", true))))) {
        $.safe = R.copy(c.f.array_values(c.f.array_diff(c.f.flash_safe(), R.list([0, 34]))));
        $.bounce = R.copy((R.bool($.safe) ? R.at($.safe, c.f.array_rand($.safe)) : 0));
        R.child(R.slot($, "p"), "pls").value = R.copy($.bounce);
        if (R.bool(c.f.function_exists("daily_bingo_visit"))) {
          c.f.daily_bingo_visit(R.slot($, "p"));
        }
        c.f.flash_say((R.str((R.str("⟪009871⟫") + R.str(R.at(R.at(c.globals, "plsinfo"), $.bounce)))) + R.str("。")));
        c.f.flash_after_action(R.slot($, "p"), "move");
        return null;
      }
      if (R.bool(c.f.function_exists("daily_bingo_visit"))) {
        c.f.daily_bingo_visit(R.slot($, "p"));
      }
      if (R.bool((R.bool(c.f.flash_first_encounter_active($.p)) && R.bool(!R.eq($.dest, 0, true))))) {
        if (R.bool(!R.bool(R.lookup(R.lookup($.s, "events", true), "first_move")))) {
          R.child(R.child(R.slot($, "s"), "events"), "first_move").value = true;
          if (R.bool((R.cmp(c.f.mt_rand(1, 100), 80) <= 0))) {
            $.hazard = R.copy(c.f.mt_rand(0, 3));
            if (R.bool((R.bool(!R.eq($.hazard, 3, true)) || R.bool(!R.bool(c.f.flash_trap(R.slot($, "p"), true)))))) {
              if (R.bool(R.eq($.hazard, 3, true))) {
                $.hazard = R.copy(c.f.mt_rand(0, 2));
              }
              $.n = R.copy(c.f.flash_npc((R.str("hazard") + R.str($.hazard))));
              if (R.bool((R.bool($.n) && R.bool((R.cmp(R.at($.n, "hp"), 0) > 0))))) {
                R.child(R.slot($, "n"), "pls").value = R.copy($.dest);
                c.f.player_save($.n);
                $.jojo_here = (R.bool((R.bool(!R.bool(R.lookup($.s, "jojo_missing"))) && R.bool(($.j = R.copy(c.f.flash_npc("jojo")))))) && R.bool((R.cmp(R.at($.j, "hp"), 0) > 0)));
                c.f.flash_say((R.str((R.str("⟪009872⟫") + R.str(R.at($.n, "name")))) + R.str("⟪009873⟫")));
                if (R.bool($.jojo_here)) {
                  c.f.flash_say("⟪009874⟫");
                }
                c.f.flash_fight(R.slot($, "p"), R.int(R.at($.n, "pid")), false, 1, false, true);
                return null;
              }
            }
          }
        } else {
          c.f.flash_trap(R.slot($, "p"));
        }
      }
      c.f.flash_after_action(R.slot($, "p"), "move");
      if (R.bool(!R.bool(c.f.flash_ready($.p)))) {
        return null;
      }
      if (R.bool(R.eq($.mode_type, "rush", true))) {
        $.candidates = R.record();
        const _loop2Source = c.f.flash_npcs();
        _loop2: for (const _loop2Key of R.keys(_loop2Source)) {
          c.tick();
          $.npc = R.copy(_loop2Source[_loop2Key]);
          if (R.bool((R.bool((R.bool((R.cmp(R.at($.npc, "hp"), 0) <= 0)) || R.bool(!R.eq(R.int(R.at($.npc, "pls")), $.dest, true)))) || R.bool(!R.eq(R.int(R.at($.npc, "horizon")), R.int(R.at($.p, "horizon")), true))))) {
            continue _loop2;
          }
          if (R.bool(!R.bool(c.f.ruleset_encounter_allowed_hook($.p, $.npc)))) {
            continue _loop2;
          }
          if (R.bool(c.f.flash_is_key_scout_target($.npc, $.p))) {
            R.child(R.slot($, "candidates")).value = R.copy($.npc);
          }
        }
        if (R.bool($.candidates)) {
          $.enemy = R.copy(R.at($.candidates, c.f.array_rand($.candidates)));
          if (R.bool((R.bool((R.bool(!R.bool(R.lookup($.s, "jojo_missing"))) && R.bool(($.j = R.copy(c.f.flash_npc("jojo")))))) && R.bool((R.cmp(R.at($.j, "hp"), 0) > 0))))) {
            c.f.flash_say((R.str((R.str("⟪009875⟫") + R.str(R.at($.enemy, "name")))) + R.str("！」")));
          }
          R.child(R.slot($, "p"), "action").value = "enemy";
          R.child(R.slot($, "p"), "bid").value = R.int(R.at($.enemy, "pid"));
          R.child(R.slot($, "s"), "target").value = R.int(R.at($.enemy, "pid"));
          c.include((R.str(c.constant("GAME_ROOT")) + R.str("include/game/revbattle.func.php")), $, true, true);
          c.f["revbattle\\findenemy_rev"]($.enemy);
        }
      }
      return null;
    } finally { R.release($); }
  });
  c.declare("flash_is_key_scout_target", function rule_flash_is_key_scout_target(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["npc","p"]);
    if (_args.length <= 1) $.p = null;
    $.role = R.copy(c.f.flash_role($.npc));
    if (R.bool(c.f.in_array($.role, R.list(["crimson", "enforcer", "fragment"]), true))) {
      return true;
    }
    if (R.bool((R.bool((R.bool(R.eq($.role, "final", true)) && R.bool($.p))) && R.bool(!R.bool(!R.bool(R.lookup(R.lookup(R.lookup($.p, "clbpara", true), "flash", true), "gate_opened"))))))) {
      return true;
    }
    if (R.bool(c.f.in_array(R.int(R.at($.npc, "type")), R.list([1, 4, 7, 9, 12, 14]), true))) {
      return true;
    }
    if (R.bool((R.bool($.p) && R.bool(R.eq(R.int((R.lookup(R.lookup(R.lookup($.p, "clbpara", true), "flash", true), "target", true) ?? 0)), R.int(R.at($.npc, "pid")), true))))) {
      return true;
    }
    return false;
    return null;
  });
  c.declare("flash_scout", function rule_flash_scout(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["p"], [0]);
    try {
      R.alias(R.slot($, "s"), R.child(R.child(R.slot($, "p"), "clbpara"), "flash"));
      c.f.flash_require_free_hands($.p);
      c.f.flash_pay(R.slot($, "p"), c.f.flash_cfg("scout_sp"));
      $.found = R.record();
      $.places = R.record();
      const _loop3Source = c.f.flash_npcs();
      _loop3: for (const _loop3Key of R.keys(_loop3Source)) {
        c.tick();
        $.npc = R.copy(_loop3Source[_loop3Key]);
        if (R.bool((R.bool((R.cmp(R.at($.npc, "hp"), 0) <= 0)) || R.bool(!R.bool(c.f.ruleset_encounter_allowed_hook($.p, $.npc)))))) {
          continue _loop3;
        }
        if (R.bool(!R.bool(c.f.flash_is_key_scout_target($.npc, $.p)))) {
          continue _loop3;
        }
        $.pls = R.int(R.at($.npc, "pls"));
        $.loc = R.copy((R.lookup(R.lookup(c.globals, "plsinfo", true), $.pls, true) ?? (R.str("⟪009876⟫#") + R.str($.pls))));
        $.closed = R.copy((R.bool(c.f.in_array($.pls, c.f.flash_closed(), true)) ? "⟪009877⟫" : ""));
        R.child(R.slot($, "found")).value = (R.str((R.str((R.str(R.at($.npc, "name")) + R.str(" → "))) + R.str($.loc))) + R.str($.closed));
        if (R.bool((R.bool(!R.eq($.pls, R.int(R.at($.p, "pls")), true)) && R.bool((R.bool(!R.bool(c.f.in_array($.pls, c.f.flash_closed(), true))) || R.bool(!R.bool(!R.bool(R.lookup($.s, "path"))))))))) {
          R.child(R.slot($, "places"), $.pls).value = R.copy($.loc);
        }
      }
      R.child(R.slot($, "s"), "scouted").value = R.copy(c.f.array_slice(c.f.array_keys($.places), 0, 6));
      if (R.bool($.found)) {
        c.f.flash_say("⟪009878⟫");
        const _loop4Source = $.found;
        _loop4: for (const _loop4Key of R.keys(_loop4Source)) {
          c.tick();
          $.line = R.copy(_loop4Source[_loop4Key]);
          c.f.flash_say((R.str(" · ") + R.str($.line)));
        }
        if (R.bool(R.at($.s, "scouted"))) {
          c.f.flash_say("⟪009879⟫");
        }
      } else {
        c.f.flash_say("⟪009880⟫");
      }
      return null;
    } finally { R.release($); }
  });
  c.declare("flash_explore", function rule_flash_explore(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["p","count"], [0]);
    if (_args.length <= 1) $.count = 1;
    try {
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      R.alias(R.slot($, "hack"), R.slot(c.globals, "hack"));
      $.count = R.copy((R.bool(c.f.in_array(R.int($.count), R.list([1, 5, 10]), true)) ? R.int($.count) : 1));
      c.f.flash_require_free_hands($.p);
      if (R.bool((R.bool(!R.bool(c.f.ruleset_move_allowed_hook(R.slot($, "p"), R.int(R.at($.p, "pls"))))) && R.bool(!R.eq(R.int(R.at($.p, "pls")), 0, true))))) {
        throw c.create("RuntimeException", ["⟪009881⟫"]);
      }
      if (R.bool((R.cmp(R.at($.p, "sp"), 15) < 0))) {
        throw c.create("RuntimeException", ["⟪009882⟫"]);
      }
      R.child(R.slot($, "p"), "action").value = "";
      R.child(R.slot($, "p"), "bid").value = 0;
      R.child(R.child(R.child(R.slot($, "p"), "clbpara"), "flash"), "target").value = 0;
      R.child(R.child(R.child(R.slot($, "p"), "clbpara"), "flash"), "idle_at").value = R.copy(R.at(c.globals, "now"));
      c.include((R.str(c.constant("GAME_ROOT")) + R.str("include/game/search.func.php")), $, true, true);
      R.alias(R.child(R.temp(c.globals), "pdata"), R.slot($, "p"));
      const _loop5Source = $.p;
      _loop5: for (const _loop5Key of R.keys(_loop5Source)) {
        c.tick();
        $.k = _loop5Key;
        R.alias(R.slot($, "v"), R.slot(_loop5Source, _loop5Key));
        R.alias(R.child(R.temp(c.globals), $.k), R.slot($, "v"));
      }
      R.remove($, "v");
      $.old_hack = R.copy($.hack);
      if (R.bool(!R.bool(!R.bool(R.lookup(R.lookup(R.lookup($.p, "clbpara", true), "flash", true), "path"))))) {
        $.hack = 1;
      }
      $.steps = 0;
      $.start_pls = R.int(R.at($.p, "pls"));
      $.saved_log = R.copy($.log);
      try {
        _loop6: for (($.i = 0); R.bool(((R.bool((R.cmp($.i, $.count) < 0)) && R.bool(c.f.flash_ready($.p))))); R.increment(R.slot($, "i"), 1, true)) {
          c.tick();
          if (R.bool((R.cmp(R.at($.p, "sp"), 15) < 0))) {
            break _loop6;
          }
          $.step_before_log = R.copy($.log);
          c.f.search(R.slot($, "p"));
          R.increment(R.slot($, "steps"), 1, true);
          c.f.flash_progress_recovery(R.slot($, "p"), 1);
          if (R.bool((R.bool((R.cmp(R.at($.p, "hp"), 0) <= 0)) || R.bool(!R.bool(c.f.flash_ready($.p)))))) {
            break _loop6;
          }
          c.f.flash_after_action(R.slot($, "p"), "explore");
          if (R.bool((R.bool((R.cmp(R.at($.p, "hp"), 0) <= 0)) || R.bool(!R.bool(c.f.flash_ready($.p)))))) {
            break _loop6;
          }
          if (R.bool((R.bool((R.bool(!R.bool(!R.bool(R.lookup($.p, "itms0")))) || R.bool(!R.bool(!R.bool(R.lookup($.p, "action")))))) || R.bool(!R.eq(R.int(R.at($.p, "pls")), $.start_pls, true))))) {
            if (R.bool((R.cmp($.count, 1) > 0))) {
              $.delta = R.copy(c.f.substr($.log, c.f.strlen($.step_before_log)));
              $.jojo_here = (R.bool((R.bool((R.bool(!R.bool(R.lookup(R.lookup(R.lookup($.p, "clbpara", true), "flash", true), "jojo_missing"))) && R.bool(($.j = R.copy(c.f.flash_npc("jojo")))))) && R.bool((R.cmp(R.at($.j, "hp"), 0) > 0)))) && R.bool(!R.bool(c.f.in_array($.start_pls, c.f.flash_closed(), true))));
              $.nose = R.copy((R.bool($.jojo_here) ? (R.str(c.f.flash_html((R.bool((R.cmp($.steps, 1) > 0)) ? (R.str((R.str("⟪009883⟫ ") + R.str($.steps))) + R.str(" ⟪009884⟫")) : "⟪009885⟫"))) + R.str("<br>")) : ""));
              $.badge = R.copy((R.bool((R.cmp($.steps, 1) > 0)) ? (R.str((R.str("<span class=\"grey\">⟪009886⟫ ") + R.str($.steps))) + R.str(" ⟪009887⟫</span><br>")) : ""));
              $.log = (R.str((R.str((R.str($.saved_log) + R.str($.nose))) + R.str($.badge))) + R.str($.delta));
            }
            break _loop6;
          }
          if (R.bool((R.cmp($.count, 1) > 0))) {
            $.log = R.copy($.saved_log);
          }
        }
      } finally {
        $.hack = R.copy($.old_hack);
      }
      R.modify(R.child(R.child(R.child(R.slot($, "p"), "clbpara"), "flash"), "actions"), "+", c.f.max(1, $.steps));
      if (R.bool((R.bool((R.bool((R.bool((R.bool((R.cmp($.count, 1) > 0)) && R.bool(c.f.flash_ready($.p)))) && R.bool(!R.bool(R.lookup($.p, "itms0"))))) && R.bool(!R.bool(R.lookup($.p, "action"))))) && R.bool(R.eq(R.int(R.at($.p, "pls")), $.start_pls, true))))) {
        $.jojo_here = (R.bool((R.bool((R.bool(!R.bool(R.lookup(R.lookup(R.lookup($.p, "clbpara", true), "flash", true), "jojo_missing"))) && R.bool(($.j = R.copy(c.f.flash_npc("jojo")))))) && R.bool((R.cmp(R.at($.j, "hp"), 0) > 0)))) && R.bool(!R.bool(c.f.in_array($.start_pls, c.f.flash_closed(), true))));
        c.f.flash_say((R.bool($.jojo_here) ? (R.str((R.str("⟪009888⟫ ") + R.str($.steps))) + R.str(" ⟪009889⟫")) : (R.str((R.str("⟪009890⟫ ") + R.str($.steps))) + R.str(" ⟪009891⟫"))));
      }
      return null;
    } finally { R.release($); }
  });
  c.declare("flash_sweep", function rule_flash_sweep(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["p"], [0]);
    try {
      c.f.flash_require_free_hands($.p);
      R.alias(R.slot($, "s"), R.child(R.child(R.slot($, "p"), "clbpara"), "flash"));
      if (R.bool((R.cmp(R.at($.p, "sp"), 30) < 0))) {
        throw c.create("RuntimeException", ["⟪009892⟫"]);
      }
      R.child(R.slot($, "p"), "pose").value = 1;
      R.child(R.slot($, "p"), "tactic").value = R.copy((R.bool(R.eq((R.lookup($.s, "stance", true) ?? "attack"), "suppress", true)) ? 1 : 2));
      $.batches = R.copy(c.f.flash_cfg("sweep_batch"));
      $.cleared = 0;
      $.gold = 0;
      $.announced_lure = false;
      $.jojo_here = (R.bool((R.bool((R.bool((R.bool(!R.bool(R.lookup($.s, "jojo_missing"))) && R.bool(($.j = R.copy(c.f.flash_npc("jojo")))))) && R.bool((R.cmp(R.at($.j, "hp"), 0) > 0)))) && R.bool(R.eq(R.int(R.at($.j, "pls")), R.int(R.at($.p, "pls")), true)))) && R.bool(!R.bool(c.f.in_array(R.int(R.at($.p, "pls")), c.f.flash_closed(), true))));
      _loop7: for (($.i = 0); R.bool(((R.bool((R.cmp($.i, $.batches) < 0)) && R.bool(c.f.flash_ready($.p))))); R.increment(R.slot($, "i"), 1, true)) {
        c.tick();
        if (R.bool((R.cmp(R.at($.p, "sp"), 30) < 0))) {
          break _loop7;
        }
        if (R.bool((R.cmp(R.at($.p, "hp"), (R.num(R.at($.p, "mhp")) * R.num(c.f.flash_cfg("sweep_hp")))) <= 0))) {
          c.f.flash_say("⟪009893⟫");
          break _loop7;
        }
        $.minions = R.record();
        $.bosses = R.record();
        const _loop8Source = c.f.flash_npcs();
        _loop8: for (const _loop8Key of R.keys(_loop8Source)) {
          c.tick();
          $.n = R.copy(_loop8Source[_loop8Key]);
          if (R.bool((R.bool((R.bool((R.cmp(R.at($.n, "hp"), 0) <= 0)) || R.bool(!R.eq(R.int(R.at($.n, "pls")), R.int(R.at($.p, "pls")), true)))) || R.bool(!R.eq(R.int(R.at($.n, "horizon")), R.int(R.at($.p, "horizon")), true))))) {
            continue _loop8;
          }
          if (R.bool(!R.bool(c.f.ruleset_encounter_allowed_hook($.p, $.n)))) {
            continue _loop8;
          }
          if (R.bool((R.bool(R.eq(R.int(R.at($.n, "type")), 90, true)) && R.bool(R.eq(c.f.flash_role($.n), "minion", true))))) {
            R.child(R.slot($, "minions")).value = R.copy($.n);
          } else {
            R.child(R.slot($, "bosses")).value = R.copy($.n);
          }
        }
        if (R.bool(!R.bool($.minions))) {
          if (R.bool($.bosses)) {
            $.enemy = R.copy(R.at($.bosses, c.f.array_rand($.bosses)));
            R.child(R.slot($, "p"), "action").value = "enemy";
            R.child(R.slot($, "p"), "bid").value = R.int(R.at($.enemy, "pid"));
            R.child(R.slot($, "s"), "target").value = R.int(R.at($.enemy, "pid"));
            c.f.flash_say((R.bool($.jojo_here) ? (R.str((R.str("⟪009894⟫ ") + R.str(R.at($.enemy, "name")))) + R.str(" ⟪009895⟫")) : (R.str((R.str("⟪009896⟫ ") + R.str(R.at($.enemy, "name")))) + R.str("！"))));
            c.include((R.str(c.constant("GAME_ROOT")) + R.str("include/game/revbattle.func.php")), $, true, true);
            c.f["revbattle\\findenemy_rev"]($.enemy);
          } else {
            c.f.flash_say((R.bool($.cleared) ? "⟪009897⟫" : "⟪009898⟫"));
          }
          break _loop7;
        }
        if (R.bool((R.bool($.jojo_here) && R.bool(!R.bool($.announced_lure))))) {
          $.announced_lure = true;
          c.f.flash_say("⟪009899⟫");
        }
        $.enemy = R.copy(R.at($.minions, c.f.array_rand($.minions)));
        c.f.flash_fight(R.slot($, "p"), R.int(R.at($.enemy, "pid")), false, 2, true, false);
        $.latest = R.copy(c.f.fetch_playerdata_by_pid(R.int(R.at($.enemy, "pid"))));
        if (R.bool((R.bool($.latest) && R.bool((R.cmp(R.at($.latest, "hp"), 0) <= 0))))) {
          R.increment(R.slot($, "cleared"), 1, true);
          if (R.bool(!R.bool(!R.bool(R.lookup($.latest, "money"))))) {
            R.modify(R.slot($, "gold"), "+", R.int(R.at($.latest, "money")));
            R.modify(R.child(R.slot($, "p"), "money"), "+", R.int(R.at($.latest, "money")));
            R.child(R.slot($, "latest"), "money").value = 0;
            c.f.player_save($.latest);
          }
          R.child(R.slot($, "p"), "action").value = "";
          R.child(R.slot($, "p"), "bid").value = 0;
          R.child(R.temp(c.globals), "cmd").value = "";
        }
        c.f.flash_after_action(R.slot($, "p"), "battle");
        if (R.bool((R.bool(!R.bool(c.f.flash_ready($.p))) || R.bool(!R.bool(!R.bool(R.lookup($.p, "action"))))))) {
          break _loop7;
        }
      }
      if (R.bool((R.cmp($.cleared, 0) > 0))) {
        c.f.flash_say((R.bool($.jojo_here) ? (R.str((R.str((R.str((R.str("⟪009900⟫ ") + R.str($.cleared))) + R.str(" ⟪009901⟫"))) + R.str((R.bool($.gold) ? (R.str((R.str("⟪009902⟫ ") + R.str($.gold))) + R.str(" ⟪009903⟫")) : "")))) + R.str("）")) : (R.str((R.str((R.str((R.str("⟪009904⟫ ") + R.str($.cleared))) + R.str(" ⟪009901⟫"))) + R.str((R.bool($.gold) ? (R.str((R.str("⟪009902⟫ ") + R.str($.gold))) + R.str(" ⟪009903⟫")) : "")))) + R.str("。"))));
      }
      return null;
    } finally { R.release($); }
  });
  c.declare("flash_consume", function rule_flash_consume(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["p","slot","all"], [0]);
    if (_args.length <= 2) $.all = false;
    try {
      if (R.bool((R.bool($.all) || R.bool((R.bool(!R.eq(R.at($.p, (R.str("itms") + R.str($.slot))), "∞", true)) && R.bool((R.cmp(R.increment(R.child(R.slot($, "p"), (R.str("itms") + R.str($.slot))), -1, false), 0) <= 0))))))) {
        c.f.destory_single_item(R.slot($, "p"), $.slot);
      }
      return null;
    } finally { R.release($); }
  });
  c.declare("flash_feed", function rule_flash_feed(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["p","slot"], [0]);
    try {
      $.slot = R.int($.slot);
      R.alias(R.slot($, "s"), R.child(R.child(R.slot($, "p"), "clbpara"), "flash"));
      $.j = R.copy(c.f.flash_npc("jojo"));
      $.item = R.copy(c.f.flash_item_at($.p, $.slot));
      if (R.bool((R.bool((R.bool((R.bool(!R.bool($.j)) || R.bool((R.cmp(R.at($.j, "hp"), 0) <= 0)))) || R.bool(!R.bool(!R.bool(R.lookup($.s, "jojo_missing")))))) || R.bool(!R.eq(R.int(R.at($.j, "pls")), R.int(R.at($.p, "pls")), true))))) {
        throw c.create("RuntimeException", ["⟪009905⟫"]);
      }
      if (R.bool((R.bool(!R.bool(R.lookup($.item, "itms"))) || R.bool(!R.bool(c.f.preg_match("/^(W|D|A|H[HSB])/", R.at($.item, "itmk"))))))) {
        throw c.create("RuntimeException", ["⟪009906⟫"]);
      }
      if (R.bool(c.f.in_array(R.at($.item, "itm"), R.list(["⟦i01733⟧", "⟦i02602⟧", "⟦i00099⟧", "⟦i00405⟧"]), true))) {
        throw c.create("RuntimeException", ["⟪009907⟫"]);
      }
      $.power = R.copy(c.f.max(1, R.int(R.at($.item, "itme"))));
      if (R.bool(R.eq(c.f.strpos(R.at($.item, "itmk"), "W"), 0, true))) {
        R.modify(R.child(R.slot($, "j"), "att"), "+", R.int(c.f.ceil(R.arithmetic($.power, "/", 5))));
        R.modify(R.child(R.slot($, "j"), "wk"), "+", R.int(c.f.ceil(R.arithmetic($.power, "/", 10))));
        R.modify(R.child(R.slot($, "j"), "mhp"), "+", $.power);
      } else if (R.bool(c.f.preg_match("/^[DA]/", R.at($.item, "itmk")))) {
        R.modify(R.child(R.slot($, "j"), "def"), "+", R.int(c.f.ceil(R.arithmetic($.power, "/", 3))));
        R.modify(R.child(R.slot($, "j"), "mhp"), "+", (R.num($.power) * R.num(4)));
      } else {
        R.child(R.slot($, "j"), "hp").value = R.copy(c.f.min(R.at($.j, "mhp"), R.add(R.at($.j, "hp"), (R.num($.power) * R.num(2)))));
        R.child(R.slot($, "s"), "food_buff").value = R.copy(c.f.min(6, R.add((R.lookup($.s, "food_buff", true) ?? 0), 2)));
      }
      R.child(R.slot($, "j"), "hp").value = R.copy(c.f.min(R.at($.j, "mhp"), R.add(R.at($.j, "hp"), $.power)));
      R.child(R.slot($, "j"), "rage").value = R.copy(c.f.min(R.at(c.globals, "mrage"), R.add(R.at($.j, "rage"), 30)));
      c.f.flash_ensure_jojo_claws(R.slot($, "j"));
      R.child(R.slot($, "s"), "fed").value = R.add((R.lookup($.s, "fed", true) ?? 0), 1);
      c.f.flash_consume(R.slot($, "p"), $.slot, !R.bool(c.f.preg_match("/^H/", R.at($.item, "itmk"))));
      c.f.flash_limit_stats(R.slot($, "j"));
      c.f.player_save($.j);
      if (R.bool(R.eq(c.f.strpos(R.at($.item, "itmk"), "W"), 0, true))) {
        c.f.flash_say((R.str((R.str("⟪009908⟫") + R.str(R.at($.item, "itm")))) + R.str("⟪009909⟫")));
      } else if (R.bool(c.f.preg_match("/^[DA]/", R.at($.item, "itmk")))) {
        c.f.flash_say((R.str((R.str("⟪009910⟫") + R.str(R.at($.item, "itm")))) + R.str("⟪009911⟫")));
      } else if (R.bool(c.objects.has(R.str(R.at($.item, "itm")), "medicine"))) {
        c.f.flash_say((R.str((R.str("⟪009912⟫") + R.str(R.at($.item, "itm")))) + R.str("⟪009913⟫")));
      } else if (R.bool(c.objects.has(R.str(R.at($.item, "itm")), "snack"))) {
        c.f.flash_say((R.str((R.str("⟪009914⟫") + R.str(R.at($.item, "itm")))) + R.str("⟪009915⟫")));
      } else {
        c.f.flash_say((R.str((R.str("⟪009916⟫") + R.str(R.at($.item, "itm")))) + R.str("⟪009917⟫")));
      }
      if (R.bool(R.eq(R.at($.s, "fed"), 6, true))) {
        c.f.flash_story(R.slot($, "p"), "⟪009918⟫", "⟪009919⟫");
      }
      return null;
    } finally { R.release($); }
  });
  c.declare("flash_use", function rule_flash_use(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["p","slot"], [0]);
    try {
      $.slot = R.int($.slot);
      if (R.bool((R.bool((R.bool((R.cmp($.slot, 0) < 0)) || R.bool((R.cmp($.slot, 6) > 0)))) || R.bool(!R.bool(R.lookup($.p, (R.str("itms") + R.str($.slot)))))))) {
        throw c.create("RuntimeException", ["⟪009920⟫"]);
      }
      R.alias(R.child(R.temp(c.globals), "pdata"), R.slot($, "p"));
      const _loop9Source = $.p;
      _loop9: for (const _loop9Key of R.keys(_loop9Source)) {
        c.tick();
        $.k = _loop9Key;
        R.alias(R.slot($, "v"), R.slot(_loop9Source, _loop9Key));
        R.alias(R.child(R.temp(c.globals), $.k), R.slot($, "v"));
      }
      R.remove($, "v");
      if (R.bool(!R.bool(c.f.function_exists("itemuse")))) {
        c.include((R.str(c.constant("GAME_ROOT")) + R.str("include/game/item.main.php")), $, true, true);
      }
      c.f.itemuse($.slot, R.slot($, "p"));
      return null;
    } finally { R.release($); }
  });
  c.declare("ruleset_itemuse_hook", function rule_ruleset_itemuse_hook(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["p","slot","item"], [0]);
    try {
      R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
      R.alias(R.slot($, "tablepre"), R.slot(c.globals, "tablepre"));
      R.alias(R.slot($, "hack_obbs"), R.slot(c.globals, "hack_obbs"));
      R.alias(R.slot($, "s"), R.child(R.child(R.slot($, "p"), "clbpara"), "flash"));
      $.name = R.str((R.lookup($.item, "itm", true) ?? ""));
      if (R.bool(R.eq($.name, "⟦i01733⟧", true))) {
        c.f.flash_summon_enforcers(R.slot($, "p"), "normal");
        c.f.flash_consume(R.slot($, "p"), $.slot, true);
        c.f.flash_story(R.slot($, "p"), "⟦i01733⟧", "⟪009921⟫");
        return true;
      }
      if (R.bool(R.eq($.name, "⟦i02602⟧", true))) {
        c.f.flash_summon_enforcers(R.slot($, "p"), "hard");
        c.f.flash_consume(R.slot($, "p"), $.slot, true);
        c.f.flash_story(R.slot($, "p"), "⟪009922⟫", "⟪009923⟫");
        return true;
      }
      if (R.bool(R.eq($.name, "⟦i00405⟧", true))) {
        if (R.bool(!R.eq(R.int(R.at($.p, "pls")), 0, true))) {
          throw c.create("RuntimeException", ["⟪009924⟫"]);
        }
        $.hard = (R.bool(R.eq((R.lookup(R.lookup(R.lookup(c.globals, "gamevars", true), "flash", true), "route", true) ?? ""), "hard", true)) || R.bool(!R.eq(c.f.strpos(R.str((R.lookup($.item, "itmsk", true) ?? "")), "Z"), false, true)));
        if (R.bool((R.bool($.hard) && R.bool(!R.bool(!R.bool(R.lookup($.s, "jojo_missing"))))))) {
          throw c.create("RuntimeException", ["⟪009925⟫"]);
        }
        $.final = R.copy(c.f.flash_npc("final"));
        if (R.bool((R.bool($.final) && R.bool((R.cmp(R.at($.final, "hp"), 0) <= 0))))) {
          c.f.flash_consume(R.slot($, "p"), $.slot, true);
          c.f.flash_finish(R.slot($, "p"), (R.bool((R.bool($.hard) && R.bool(!R.bool(R.lookup($.s, "jojo_missing"))))) ? "true" : "normal"));
          return true;
        }
        $.final = R.copy(c.f.flash_awaken_final((R.bool($.hard) ? "hard" : "normal")));
        R.child(R.slot($, "s"), "gate_opened").value = true;
        R.child(R.slot($, "s"), "target").value = R.int(R.at($.final, "pid"));
        R.child(R.slot($, "p"), "action").value = "enemy";
        R.child(R.slot($, "p"), "bid").value = R.int(R.at($.final, "pid"));
        c.f.flash_stage(R.slot($, "p"));
        c.f.flash_story(R.slot($, "p"), "⟪009926⟫", (R.bool($.hard) ? "⟪009927⟫" : "⟪009928⟫"));
        c.include((R.str(c.constant("GAME_ROOT")) + R.str("include/game/revbattle.func.php")), $, true, true);
        c.f["revbattle\\findenemy_rev"]($.final);
        return true;
      }
      if (R.bool(R.eq($.name, "⟦i01714⟧", true))) {
        c.f.flash_consume(R.slot($, "p"), $.slot, true);
        c.f.flash_finish(R.slot($, "p"), "easter", "gameover");
        return true;
      }
      if (R.bool(R.eq($.name, "⟦i00710⟧", true))) {
        $.dice = R.copy(c.f.mt_rand(1, 10));
        if (R.bool((R.cmp($.dice, 5) <= 0))) {
          c.f.flash_consume(R.slot($, "p"), $.slot, true);
          c.f.flash_finish(R.slot($, "p"), "easter", "button");
        } else if (R.bool((R.cmp($.dice, 8) <= 0))) {
          c.f.flash_consume(R.slot($, "p"), $.slot, true);
          c.f.flash_say("⟪009929⟫");
          c.f.flash_die(R.slot($, "p"), "⟪009930⟫", null, 30);
        } else {
          R.child(R.slot($, "p"), "sp").value = R.copy(c.f.max(0, (R.num(R.at($.p, "sp")) - R.num(c.f.min(15, R.at($.p, "sp"))))));
          c.f.flash_say("⟪009931⟫");
        }
        return true;
      }
      if (R.bool(R.eq($.name, "⟦i01716⟧", true))) {
        c.f.flash_consume(R.slot($, "p"), $.slot, true);
        c.f.flash_finish(R.slot($, "p"), "escape_bad", "escape");
        return true;
      }
      if (R.bool(R.eq($.name, "⟦i00080⟧", true))) {
        c.f.flash_consume(R.slot($, "p"), $.slot, true);
        R.modify(R.child(R.slot($, "p"), "money"), "+", 1500);
        c.f.flash_say("⟪009932⟫");
        return true;
      }
      if (R.bool(R.eq($.name, "⟦i02049⟧", true))) {
        throw c.create("RuntimeException", ["⟪009933⟫"]);
      }
      if (R.bool((R.bool(R.eq($.name, "⟦i01152⟧", true)) || R.bool(R.eq((R.lookup($.item, "itmk", true) ?? ""), "EE", true))))) {
        if (R.bool((R.cmp(R.int(R.at($.item, "itme")), 0) <= 0))) {
          throw c.create("RuntimeException", ["⟪009934⟫"]);
        }
        R.increment(R.child(R.slot($, "p"), (R.str("itme") + R.str($.slot))), -1, true);
        if (R.bool((R.cmp(c.f.mt_rand(0, 99), $.hack_obbs) < 0))) {
          R.child(R.slot($, "s"), "path").value = true;
          c.f.flash_say("⟪009935⟫");
        } else {
          c.f.flash_say("⟪009936⟫");
        }
        $.dice = R.copy(c.f.mt_rand(0, 99));
        if (R.bool((R.bool((R.cmp($.dice, 5) < 0)) && R.bool(!R.eq(R.int(R.at($.p, "club")), 7, true))))) {
          c.f.destory_single_item(R.slot($, "p"), $.slot);
          c.f.flash_say("⟪009937⟫");
        } else if (R.bool((R.bool((R.cmp($.dice, 8) < 0)) && R.bool(!R.eq(R.int(R.at($.p, "club")), 7, true))))) {
          c.f.flash_say("⟪009938⟫");
          c.f.flash_die(R.slot($, "p"), "⟪009939⟫", null, 14);
        }
        return true;
      }
      if (R.bool(R.eq($.name, "⟦i02611⟧", true))) {
        $.count = 0;
        const _loop10Source = c.f.flash_mines(R.at($.p, "pls"));
        _loop10: for (const _loop10Key of R.keys(_loop10Source)) {
          c.tick();
          $.trap = R.copy(_loop10Source[_loop10Key]);
          $.db.query((R.str(("DELETE FROM " + R.str($.tablepre) + "maptrap WHERE tid=")) + R.str(R.int(R.at($.trap, "tid")))));
          R.increment(R.slot($, "count"), 1, true);
        }
        if (R.bool(!R.bool($.count))) {
          throw c.create("RuntimeException", ["⟪009940⟫"]);
        }
        c.f.flash_consume(R.slot($, "p"), $.slot);
        c.f.flash_say((R.str((R.str("⟪009941⟫") + R.str($.count))) + R.str(" ⟪009942⟫")));
        c.f.flash_update_quests(R.slot($, "p"));
        return true;
      }
      return false;
      return null;
    } finally { R.release($); }
  });
  c.declare("flash_update_quests", function rule_flash_update_quests(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["p"], [0]);
    try {
      c.f.quest_init_state(R.child(R.slot($, "p"), "clbpara"));
      R.alias(R.slot($, "s"), R.child(R.child(R.slot($, "p"), "clbpara"), "flash"));
      R.alias(R.slot($, "quests"), R.child(R.child(R.slot($, "p"), "clbpara"), "quest"));
      const _loop11Source = R.at($.quests, "completed");
      _loop11: for (const _loop11Key of R.keys(_loop11Source)) {
        c.tick();
        $.qid = _loop11Key;
        $.unused = R.copy(_loop11Source[_loop11Key]);
        R.remove(R.at($.quests, "active"), $.qid);
      }
      $.ready = (R.bool(c.f.flash_ready($.p)) && R.bool((R.cmp(R.at($.p, "hp"), 0) > 0)));
      if (R.bool((R.bool((R.bool(!R.bool((R.lookup(R.lookup($.quests, "completed", true), "FL_disarm") != null))) && R.bool(!R.bool((R.lookup(R.lookup($.quests, "active", true), "FL_disarm") != null))))) && R.bool((R.cmp(R.at($.s, "deaths"), 1) >= 0))))) {
        R.child(R.child(R.slot($, "quests"), "active"), "FL_disarm").value = R.dict(["need", 3, "progress", 0]);
      }
      if (R.bool(!R.bool((R.lookup(R.lookup($.quests, "active", true), "FL_disarm") != null)))) {
        return null;
      }
      $.remaining = R.copy(c.f.count(c.f.flash_mines()));
      if (R.bool(!R.bool((R.lookup(R.lookup(R.lookup(c.globals, "gamevars", true), "flash", true), "mines_total") != null)))) {
        R.child(R.child(R.child(R.temp(c.globals), "gamevars"), "flash"), "mines_total").value = R.copy($.remaining);
        c.f.save_gameinfo();
      }
      R.alias(R.slot($, "q"), R.child(R.child(R.slot($, "quests"), "active"), "FL_disarm"));
      R.child(R.slot($, "q"), "need").value = R.copy(c.f.max($.remaining, R.int(R.at(R.at(R.at(c.globals, "gamevars"), "flash"), "mines_total"))));
      R.child(R.slot($, "q"), "progress").value = (R.num(R.at($.q, "need")) - R.num($.remaining));
      if (R.bool((R.bool(!R.bool($.remaining)) && R.bool($.ready)))) {
        R.remove($, "q");
        c.f.quest_complete("FL_disarm", R.slot($, "p"));
        R.modify(R.child(R.slot($, "p"), "money"), "+", 1500);
        c.f.flash_parcel_add(R.slot($, "p"), R.list([R.copy(c.f.flash_item("⟦i01934⟧", "HB", 788, 4)), R.copy(c.f.flash_item("⟦i00792⟧", "Ca", 1, 2))]));
        c.f.flash_say("⟪009943⟫");
      }
      return null;
    } finally { R.release($); }
  });
  c.declare("flash_claim", function rule_flash_claim(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["p","qid"], [0]);
    try {
      $.q = R.copy((R.lookup(R.lookup(R.lookup(R.lookup($.p, "clbpara", true), "quest", true), "active", true), $.qid, true) ?? null));
      if (R.bool((R.bool((R.bool(!R.bool($.q)) || R.bool((R.lookup(R.lookup(R.lookup(R.lookup($.p, "clbpara", true), "quest", true), "completed", true), $.qid) != null)))) || R.bool(!R.eq(c.f.strpos($.qid, "FL_recover_"), 0, true))))) {
        throw c.create("RuntimeException", ["⟪009944⟫"]);
      }
      if (R.bool((R.cmp((R.lookup($.q, "progress", true) ?? 0), (R.lookup($.q, "need", true) ?? 1)) < 0))) {
        throw c.create("RuntimeException", ["⟪009945⟫"]);
      }
      c.f.quest_complete($.qid, R.slot($, "p"));
      const _loop12Source = (R.lookup(R.lookup($.q, "loss", true), "stats", true) ?? R.record());
      _loop12: for (const _loop12Key of R.keys(_loop12Source)) {
        c.tick();
        $.key = _loop12Key;
        $.value = R.copy(_loop12Source[_loop12Key]);
        R.modify(R.child(R.slot($, "p"), $.key), "+", R.int(c.f.floor((R.num($.value) * R.num(.75)))));
      }
      const _loop13Source = (R.lookup(R.lookup($.q, "loss", true), "skill", true) ?? R.record());
      _loop13: for (const _loop13Key of R.keys(_loop13Source)) {
        c.tick();
        $.sk = R.copy(_loop13Source[_loop13Key]);
        c.f.getclubskill($.sk, R.child(R.slot($, "p"), "clbpara"));
      }
      const _loop14Source = (R.lookup(R.lookup($.q, "loss", true), "skillpara", true) ?? R.record());
      _loop14: for (const _loop14Key of R.keys(_loop14Source)) {
        c.tick();
        $.sk = _loop14Key;
        $.params = R.copy(_loop14Source[_loop14Key]);
        const _loop15Source = $.params;
        _loop15: for (const _loop15Key of R.keys(_loop15Source)) {
          c.tick();
          $.key = _loop15Key;
          $.value = R.copy(_loop15Source[_loop15Key]);
          if (R.bool(c.f.is_numeric($.value))) {
            R.child(R.child(R.child(R.child(R.slot($, "p"), "clbpara"), "skillpara"), $.sk), $.key).value = R.copy(c.f.max((R.lookup(R.lookup(R.lookup(R.lookup($.p, "clbpara", true), "skillpara", true), $.sk, true), $.key, true) ?? 0), $.value));
          }
        }
      }
      $.items = R.copy(c.f.array_merge(c.f.array_values((R.lookup(R.lookup($.q, "loss", true), "equipment", true) ?? R.record())), (R.lookup(R.lookup($.q, "loss", true), "bag", true) ?? R.record())));
      c.f.flash_limit_stats(R.slot($, "p"));
      c.f.flash_parcel_add(R.slot($, "p"), $.items);
      c.f.flash_say("⟪009946⟫");
      return null;
    } finally { R.release($); }
  });
  c.declare("flash_take_parcel", function rule_flash_take_parcel(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["p","idx"], [0]);
    try {
      R.alias(R.slot($, "s"), R.child(R.child(R.slot($, "p"), "clbpara"), "flash"));
      $.idx = R.int($.idx);
      if (R.bool(!R.bool((R.lookup(R.lookup($.s, "parcel", true), $.idx) != null)))) {
        throw c.create("RuntimeException", ["⟪009947⟫"]);
      }
      $.item = R.copy(R.at(R.at($.s, "parcel"), $.idx));
      if (R.bool(!R.bool(c.f.flash_take(R.slot($, "p"), $.item)))) {
        throw c.create("RuntimeException", ["⟪009948⟫"]);
      }
      c.f.array_splice(R.child(R.slot($, "s"), "parcel"), $.idx, 1);
      c.f.flash_say((R.str((R.str("⟪009949⟫ ") + R.str(R.at($.item, "itm")))) + R.str("。")));
      return null;
    } finally { R.release($); }
  });
  c.declare("flash_talk", function rule_flash_talk(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["p","key"], [0]);
    try {
      $.n = R.copy(c.f.flash_npc((R.str("friend_") + R.str($.key))));
      R.alias(R.slot($, "s"), R.child(R.child(R.slot($, "p"), "clbpara"), "flash"));
      if (R.bool((R.bool((R.bool(!R.bool($.n)) || R.bool((R.cmp(R.at($.n, "hp"), 0) <= 0)))) || R.bool(!R.eq(R.int(R.at($.n, "pls")), R.int(R.at($.p, "pls")), true))))) {
        throw c.create("RuntimeException", ["⟪009950⟫"]);
      }
      if (R.bool(R.eq($.key, "porter", true))) {
        c.f.flash_story(R.slot($, "p"), "⟦n00052⟧", "⟪009951⟫");
      } else if (R.bool(R.eq($.key, "nurse", true))) {
        if (R.bool(!R.bool(R.lookup(R.lookup($.s, "events", true), "nursed")))) {
          R.child(R.slot($, "p"), "hp").value = R.copy(R.at($.p, "mhp"));
          R.child(R.slot($, "p"), "sp").value = R.copy(R.at($.p, "msp"));
          R.child(R.slot($, "p"), "inf").value = "";
          $.j = R.copy(c.f.flash_npc("jojo"));
          if (R.bool((R.bool((R.bool($.j) && R.bool((R.cmp(R.at($.j, "hp"), 0) > 0)))) && R.bool(!R.bool(R.lookup($.s, "jojo_missing")))))) {
            R.child(R.slot($, "j"), "hp").value = R.copy(R.at($.j, "mhp"));
            R.child(R.slot($, "j"), "inf").value = "";
            c.f.player_save($.j);
          }
          R.child(R.child(R.slot($, "s"), "events"), "nursed").value = true;
          c.f.flash_story(R.slot($, "p"), "⟪009952⟫", "⟪009953⟫");
        } else {
          c.f.flash_story(R.slot($, "p"), "⟪009952⟫", "⟪009954⟫");
        }
      } else if (R.bool(R.eq($.key, "cook", true))) {
        if (R.bool(!R.bool(R.lookup(R.lookup($.s, "events", true), "cooked")))) {
          R.child(R.child(R.slot($, "s"), "events"), "cooked").value = true;
          c.f.flash_parcel_add(R.slot($, "p"), R.list([R.copy(c.f.flash_item("⟦i02603⟧", "HB", c.f.max(150, R.int((R.num(R.at($.p, "mhp")) * R.num(.5)))), 6))]));
          c.f.flash_story(R.slot($, "p"), "⟪009955⟫", "⟪009956⟫");
        } else {
          c.f.flash_story(R.slot($, "p"), "⟪009955⟫", "⟪009957⟫");
        }
      }
      return null;
    } finally { R.release($); }
  });
  c.declare("flash_action", function rule_flash_action(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["p","action","arg","extra"], [0]);
    if (_args.length <= 3) $.extra = "";
    try {
      R.alias(R.slot($, "s"), R.child(R.child(R.slot($, "p"), "clbpara"), "flash"));
      if (R.bool(R.at($.s, "result"))) {
        throw c.create("RuntimeException", ["⟪009958⟫"]);
      }
      if (R.bool(R.eq($.action, "revive", true))) {
        c.f.flash_revive(R.slot($, "p"));
        return null;
      }
      if (R.bool(R.eq($.action, "keep", true))) {
        c.f.flash_keep(R.slot($, "p"), $.arg);
        return null;
      }
      if (R.bool(R.at($.s, "pending"))) {
        throw c.create("RuntimeException", ["⟪009959⟫"]);
      }
      if (R.bool(!R.bool(c.f.flash_ready($.p)))) {
        throw c.create("RuntimeException", ["⟪009960⟫"]);
      }
      c.f.flash_update_quests(R.slot($, "p"));
      if (R.bool(!R.bool(c.f.in_array($.action, R.list(["journal", "recall", "native"]), true)))) {
        R.child(R.slot($, "s"), "idle_at").value = R.copy(R.at(c.globals, "now"));
      }
      const _loop16Test = $.action;
      _loop16: switch (true) {
        case R.eq(_loop16Test, "native"): {
          c.f.flash_native_command(R.slot($, "p"), $.arg);
          break _loop16;
        }
        case R.eq(_loop16Test, "journal"): {
          R.modify(R.child(R.temp(c.globals), "log"), ".", c.f.flash_journal_panel($.p));
          break _loop16;
        }
        case R.eq(_loop16Test, "recall"): {
          c.f.flash_story(R.slot($, "p"), R.at(R.at($.s, "scene"), "title"), R.at(R.at($.s, "scene"), "text"));
          break _loop16;
        }
        case R.eq(_loop16Test, "move"): {
          c.f.flash_move(R.slot($, "p"), R.int($.arg), "move");
          break _loop16;
        }
        case R.eq(_loop16Test, "rush"): {
          c.f.flash_move(R.slot($, "p"), R.int($.arg), "rush");
          break _loop16;
        }
        case R.eq(_loop16Test, "return"): {
          c.f.flash_move(R.slot($, "p"), R.int(R.at($.s, "last_place")), "return");
          break _loop16;
        }
        case R.eq(_loop16Test, "scout"): {
          c.f.flash_scout(R.slot($, "p"));
          break _loop16;
        }
        case R.eq(_loop16Test, "explore"): {
          $.n = R.copy((R.bool(R.eq($.arg, "10", true)) ? 10 : (R.bool(R.eq($.arg, "5", true)) ? 5 : 1)));
          c.f.flash_explore(R.slot($, "p"), $.n);
          break _loop16;
        }
        case R.eq(_loop16Test, "burst"): {
          $.target_id = R.int(((_v) => R.bool(_v) ? _v : (R.lookup($.s, "target", true) ?? 0))(R.at($.p, "bid")));
          if (R.bool(!R.bool($.target_id))) {
            throw c.create("RuntimeException", ["⟪009961⟫"]);
          }
          c.f.flash_fight(R.slot($, "p"), $.target_id, false, c.f.flash_cfg("battle_batch"), true, false);
          c.f.flash_after_action(R.slot($, "p"), "battle");
          break _loop16;
        }
        case R.eq(_loop16Test, "jojo"): {
          $.target_id = R.int(((_v) => R.bool(_v) ? _v : (R.lookup($.s, "target", true) ?? 0))(R.at($.p, "bid")));
          if (R.bool(!R.bool($.target_id))) {
            const _loop17Source = c.f.flash_npcs();
            _loop17: for (const _loop17Key of R.keys(_loop17Source)) {
              c.tick();
              $.n = R.copy(_loop17Source[_loop17Key]);
              if (R.bool((R.bool((R.bool((R.bool((R.cmp(R.at($.n, "hp"), 0) > 0)) && R.bool(R.eq(R.int(R.at($.n, "pls")), R.int(R.at($.p, "pls")), true)))) && R.bool(R.eq(R.int(R.at($.n, "horizon")), R.int(R.at($.p, "horizon")), true)))) && R.bool(c.f.ruleset_encounter_allowed_hook($.p, $.n))))) {
                $.target_id = R.int(R.at($.n, "pid"));
                break _loop17;
              }
            }
          }
          if (R.bool(!R.bool($.target_id))) {
            throw c.create("RuntimeException", ["⟪009962⟫"]);
          }
          c.f.flash_fight(R.slot($, "p"), $.target_id, true, c.f.flash_cfg("battle_batch"), true, false);
          c.f.flash_after_action(R.slot($, "p"), "battle");
          break _loop16;
        }
        case R.eq(_loop16Test, "sweep"): {
          c.f.flash_sweep(R.slot($, "p"));
          break _loop16;
        }
        case R.eq(_loop16Test, "stance"): {
          if (R.bool(!R.bool(c.f.in_array($.arg, R.list(["attack", "suppress"]), true)))) {
            throw c.create("RuntimeException", ["⟪009963⟫"]);
          }
          R.child(R.slot($, "s"), "stance").value = R.copy($.arg);
          R.child(R.slot($, "p"), "pose").value = R.copy((R.bool(R.eq($.arg, "attack", true)) ? 1 : 0));
          R.child(R.slot($, "p"), "tactic").value = R.copy((R.bool(R.eq($.arg, "attack", true)) ? 2 : 1));
          c.f.flash_say((R.str((R.str("⟪009964⟫") + R.str((R.bool(R.eq($.arg, "attack", true)) ? "⟪009965⟫" : "⟪009966⟫")))) + R.str("。")));
          break _loop16;
        }
        case R.eq(_loop16Test, "use"): {
          c.f.flash_use(R.slot($, "p"), R.int($.arg));
          break _loop16;
        }
        case R.eq(_loop16Test, "feed"): {
          c.f.flash_feed(R.slot($, "p"), R.int($.arg));
          break _loop16;
        }
        case R.eq(_loop16Test, "swap"): {
          c.include((R.str(c.constant("GAME_ROOT")) + R.str("include/game/itemmain.func.php")), $, true, true);
          c.f.change_subwep(2, R.slot($, "p"));
          break _loop16;
        }
        case R.eq(_loop16Test, "unequip"): {
          if (R.bool(!R.bool(c.f.in_array($.arg, R.list(["wep", "arb", "arh", "ara", "arf", "art"]), true)))) {
            throw c.create("RuntimeException", ["⟪009967⟫"]);
          }
          c.f.flash_require_free_hands($.p);
          const _loop18Source = R.list([
            R.copy($.arg),
            (R.str($.arg) + R.str("k")),
            (R.str($.arg) + R.str("e")),
            (R.str($.arg) + R.str("s")),
            (R.str($.arg) + R.str("sk")),
            (R.str($.arg) + R.str("para")),
            "itm0",
            "itmk0",
            "itme0",
            "itms0",
            "itmsk0",
            "itmpara0"
          ]);
          _loop18: for (const _loop18Key of R.keys(_loop18Source)) {
            c.tick();
            $.field = R.copy(_loop18Source[_loop18Key]);
            R.alias(R.child(R.temp(c.globals), $.field), R.child(R.slot($, "p"), $.field));
          }
          c.include((R.str(c.constant("GAME_ROOT")) + R.str("include/game/itemmain.func.php")), $, true, true);
          c.f.itemoff($.arg);
          break _loop16;
        }
        case R.eq(_loop16Test, "drop"): {
          $.slot = R.int($.arg);
          if (R.bool((R.bool((R.bool((R.cmp($.slot, 0) < 0)) || R.bool((R.cmp($.slot, 6) > 0)))) || R.bool(!R.bool(R.lookup($.p, (R.str("itms") + R.str($.slot)))))))) {
            throw c.create("RuntimeException", ["⟪009968⟫"]);
          }
          c.include((R.str(c.constant("GAME_ROOT")) + R.str("include/game/itemmain.func.php")), $, true, true);
          c.f.itemdrop((R.str("itm") + R.str($.slot)), R.slot($, "p"));
          break _loop16;
        }
        case R.eq(_loop16Test, "claim"): {
          c.f.flash_claim(R.slot($, "p"), $.arg);
          break _loop16;
        }
        case R.eq(_loop16Test, "parcel"): {
          c.f.flash_take_parcel(R.slot($, "p"), R.int($.arg));
          break _loop16;
        }
        case R.eq(_loop16Test, "talk"): {
          c.f.flash_talk(R.slot($, "p"), $.arg);
          break _loop16;
        }
        case R.eq(_loop16Test, "attack_crimson"): {
          $.c = R.copy(c.f.flash_npc("crimson"));
          if (R.bool((R.bool((R.bool(!R.bool($.c)) || R.bool((R.cmp(R.at($.c, "hp"), 0) <= 0)))) || R.bool(!R.eq(R.int(R.at($.c, "pls")), R.int(R.at($.p, "pls")), true))))) {
            throw c.create("RuntimeException", ["⟪009969⟫"]);
          }
          c.f.flash_say("⟪009970⟫");
          if (R.bool((R.bool((R.bool((R.bool(!R.bool(R.lookup($.s, "jojo_missing"))) && R.bool(($.j = R.copy(c.f.flash_npc("jojo")))))) && R.bool((R.cmp(R.at($.j, "hp"), 0) > 0)))) && R.bool(R.eq(R.int(R.at($.j, "pls")), R.int(R.at($.p, "pls")), true))))) {
            c.f.flash_say("⟪009971⟫");
          }
          R.child(R.slot($, "p"), "action").value = "enemy";
          R.child(R.slot($, "p"), "bid").value = R.int(R.at($.c, "pid"));
          R.child(R.slot($, "s"), "target").value = R.int(R.at($.c, "pid"));
          c.include((R.str(c.constant("GAME_ROOT")) + R.str("include/game/revbattle.func.php")), $, true, true);
          c.f["revbattle\\findenemy_rev"]($.c);
          break _loop16;
        }
        case R.eq(_loop16Test, "recover_jojo"): {
          if (R.bool((R.bool(!R.bool(R.lookup($.s, "jojo_missing"))) || R.bool(!R.eq(R.int(R.at($.p, "pls")), 0, true))))) {
            throw c.create("RuntimeException", ["⟪009972⟫"]);
          }
          c.f.flash_pay(R.slot($, "p"), c.f.flash_cfg("return_sp"));
          $.j = R.copy(c.f.flash_npc("jojo"));
          c.f.flash_ensure_jojo_claws(R.slot($, "j"));
          R.child(R.slot($, "j"), "hp").value = R.copy(R.at($.j, "mhp"));
          R.child(R.slot($, "j"), "sp").value = R.copy(R.at($.j, "msp"));
          R.child(R.slot($, "j"), "pls").value = 0;
          R.child(R.slot($, "j"), "inf").value = "";
          c.f.player_save($.j);
          R.child(R.slot($, "s"), "jojo_missing").value = false;
          c.f.flash_story(R.slot($, "p"), "⟪009973⟫", "⟪009974⟫");
          break _loop16;
        }
        case R.eq(_loop16Test, "rewind"): {
          c.f.flash_die(R.slot($, "p"), "⟪009975⟫");
          break _loop16;
        }
        default: {
          throw c.create("RuntimeException", ["⟪009976⟫"]);
        }
      }
      c.f.flash_update_quests(R.slot($, "p"));
      return null;
    } finally { R.release($); }
  });
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  return 1;
}
