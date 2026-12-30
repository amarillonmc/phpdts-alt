// BUFFALO · gamedata/ruleset/ELEVATOR/include/elevator.quests.php · f9b507c
import * as R from "../../../../../engine/values.mjs"

export default function run(c, $) {
  c.declare("elevator_quest_config", function rule_elevator_quest_config(..._args) {
    const $ = R.bindArgs(R.scope(), _args, []);
    c.include((R.str("/gamedata/ruleset/ELEVATOR/include") + R.str("/../questcfg_1.php")), $, false, false);
    return $.questcfg;
    return null;
  });
  c.declare("elevator_quest_board", function rule_elevator_quest_board(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data"], [0]);
    try {
      if (R.bool((R.lookup($.data, "quests") != null))) {
        return null;
      }
      R.child(R.slot($, "data"), "quests").value = R.record();
      $.cfg = R.copy(c.f.elevator_quest_config());
      $.pools = R.record();
      const _loop1Source = R.at($.data, "tpls");
      _loop1: for (const _loop1Key of R.keys(_loop1Source)) {
        c.tick();
        $.i = _loop1Key;
        $.tpl = R.copy(_loop1Source[_loop1Key]);
        if (R.bool(!R.bool((R.lookup($.pools, R.int(c.f.floor(R.arithmetic($.tpl, "/", 100)))) != null)))) {
          R.child(R.slot($, "pools"), R.int(c.f.floor(R.arithmetic($.tpl, "/", 100)))).value = R.add($.i, 1);
        }
      }
      const _loop2Source = $.cfg;
      _loop2: for (const _loop2Key of R.keys(_loop2Source)) {
        c.tick();
        $.key = _loop2Key;
        $.spec = R.copy(_loop2Source[_loop2Key]);
        if (R.bool((R.lookup($.pools, R.at($.spec, "pool")) != null))) {
          if (R.bool((R.bool(R.eq($.key, "prospector", true)) && R.bool(R.arithmetic(R.at($.data, "bias"), "%", 2))))) {
            continue _loop2;
          }
          if (R.bool((R.bool(R.eq($.key, "ore", true)) && R.bool(!R.bool(R.arithmetic(R.at($.data, "bias"), "%", 2)))))) {
            continue _loop2;
          }
          $.need = R.add(R.at($.spec, "need"), (R.bool((R.bool((R.cmp(c.f.abs(R.at($.data, "floor")), 9) >= 0)) && R.bool((R.cmp(R.at($.spec, "need"), 1) > 0)))) ? 1 : 0));
          if (R.bool(R.eq(R.at($.spec, "kind"), "explore", true))) {
            $.need = R.copy(c.f.min($.need, c.f.count(R.at($.data, "tpls"))));
          }
          $.qid = (R.str((R.str((R.str("EL") + R.str(R.at($.data, "floor")))) + R.str("_"))) + R.str($.key));
          R.child(R.child(R.slot($, "data"), "quests"), $.qid).value = R.dict(["key", R.copy($.key), "need", R.copy($.need), "index", R.copy(R.at($.pools, R.at($.spec, "pool"))), "owner", 0, "npc", 0, "voided", false]);
        }
      }
      return null;
    } finally { R.release($); }
  });
  c.declare("elevator_quest_fail", function rule_elevator_quest_fail(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["p","qid","reason"], [0]);
    try {
      c.include((R.str(c.constant("GAME_ROOT")) + R.str("include/game/quest.func.php")), $, true, true);
      c.f.quest_fail($.qid, R.slot($, "p"), $.reason);
      c.f.elevator_personal(R.slot($, "p"), (R.str("⟪008292⟫") + R.str($.reason)));
      return null;
    } finally { R.release($); }
  });
  c.declare("elevator_quest_sync", function rule_elevator_quest_sync(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["p","e"], [0]);
    try {
      if (R.bool(!R.bool(R.lookup(R.lookup($.p, "clbpara", true), "elevator")))) {
        return null;
      }
      const _loop3Source = (R.lookup(R.lookup(R.lookup($.p, "clbpara", true), "quest", true), "active", true) ?? R.record());
      _loop3: for (const _loop3Key of R.keys(_loop3Source)) {
        c.tick();
        $.qid = _loop3Key;
        $.q = R.copy(_loop3Source[_loop3Key]);
        if (R.bool(!R.bool(R.lookup($.q, "elevator")))) {
          continue _loop3;
        }
        $.data = R.copy(c.f.elevator_floor_read(R.at($.q, "floor")));
        $.row = R.copy((R.lookup(R.lookup($.data, "quests", true), $.qid, true) ?? null));
        if (R.bool((R.bool(!R.bool($.row)) || R.bool(!R.bool(!R.bool(R.lookup($.row, "voided"))))))) {
          c.f.elevator_quest_fail(R.slot($, "p"), $.qid, (R.bool($.row) ? "⟪008293⟫" : "⟪008294⟫"));
          continue _loop3;
        }
        $.spec = R.copy(R.at(c.f.elevator_quest_config(), R.at($.row, "key")));
        if (R.bool((R.bool((R.bool(R.eq(R.at($.spec, "kind"), "escort", true)) && R.bool(!R.bool(!R.bool(R.lookup($.q, "linked_npc_id")))))) && R.bool(!R.bool(R.lookup($.q, "ready_to_claim")))))) {
          $.npc = R.copy(c.f.fetch_playerdata_by_pid(R.at($.q, "linked_npc_id")));
          if (R.bool((R.bool(!R.bool($.npc)) || R.bool((R.cmp(R.at($.npc, "hp"), 0) <= 0))))) {
            c.f.elevator_quest_fail(R.slot($, "p"), $.qid, "⟪008295⟫");
            continue _loop3;
          }
          $.progress = R.copy(c.f.min(R.at($.q, "progress_max"), c.f.max(0, (R.num(R.at($.e, "stops")) - R.num(R.at($.q, "start_stop"))))));
          R.child(R.child(R.child(R.child(R.child(R.slot($, "p"), "clbpara"), "quest"), "active"), $.qid), "progress").value = R.copy($.progress);
          if (R.bool((R.cmp($.progress, R.at($.q, "progress_max")) >= 0))) {
            c.f.elevator_quest_ready(R.slot($, "p"), $.qid);
          }
        }
      }
      const _loop4Source = R.list(["completed", "failed"]);
      _loop4: for (const _loop4Key of R.keys(_loop4Source)) {
        c.tick();
        $.kind = R.copy(_loop4Source[_loop4Key]);
        const _loop5Source = (R.lookup(R.lookup(R.lookup($.p, "clbpara", true), "quest", true), $.kind, true) ?? R.record());
        _loop5: for (const _loop5Key of R.keys(_loop5Source)) {
          c.tick();
          $.qid = _loop5Key;
          $.q = R.copy(_loop5Source[_loop5Key]);
          if (R.bool((R.bool((R.bool(c.f.preg_match("/^EL(-?\\d+)_/", $.qid, R.slot($, "m"))) && R.bool((R.cmp(c.f.abs(R.int(R.at($.m, 1))), 8) > 0)))) && R.bool(!R.bool(c.f.elevator_floor_read(R.int(R.at($.m, 1)))))))) {
            R.remove(R.at(R.at(R.at($.p, "clbpara"), "quest"), $.kind), $.qid);
          }
        }
      }
      return null;
    } finally { R.release($); }
  });
  c.declare("elevator_quest_ready", function rule_elevator_quest_ready(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["p","qid"], [0]);
    try {
      R.alias(R.slot($, "q"), R.child(R.child(R.child(R.child(R.slot($, "p"), "clbpara"), "quest"), "active"), $.qid));
      if (R.bool((R.bool(!R.bool($.q)) || R.bool(!R.bool(!R.bool(R.lookup($.q, "ready_to_claim"))))))) {
        return null;
      }
      $.data = R.copy(c.f.elevator_floor_read(R.at($.q, "floor")));
      if (R.bool((R.bool(!R.bool(R.lookup(R.lookup($.data, "quests", true), $.qid))) || R.bool(R.at(R.at(R.at($.data, "quests"), $.qid), "voided"))))) {
        c.f.elevator_quest_fail(R.slot($, "p"), $.qid, "⟪008296⟫");
        return null;
      }
      $.cfg = R.copy(c.f.elevator_quest_config());
      $.spec = R.copy(R.at($.cfg, R.at(R.at(R.at($.data, "quests"), $.qid), "key")));
      $.group = R.copy((R.lookup($.spec, "conflict_group", true) ?? ""));
      if (R.bool($.group)) {
        const _loop6Source = R.at($.data, "quests");
        _loop6: for (const _loop6Key of R.keys(_loop6Source)) {
          c.tick();
          $.other = _loop6Key;
          R.alias(R.slot($, "row"), R.slot(_loop6Source, _loop6Key));
          if (R.bool((R.bool(!R.eq($.other, $.qid, true)) && R.bool(R.eq((R.lookup(R.lookup($.cfg, R.at($.row, "key"), true), "conflict_group", true) ?? ""), $.group, true))))) {
            R.child(R.slot($, "row"), "voided").value = true;
          }
        }
      }
      R.remove($, "row");
      R.child(R.slot($, "q"), "progress").value = R.copy(R.at($.q, "progress_max"));
      R.child(R.slot($, "q"), "ready_to_claim").value = true;
      R.child(R.slot($, "q"), "step_desc").value = "⟪008297⟫";
      R.child(R.child(R.child(R.slot($, "data"), "quests"), $.qid), "owner").value = 0;
      if (R.bool(R.at(R.at(R.at($.data, "quests"), $.qid), "npc"))) {
        $.npc = R.copy(c.f.fetch_playerdata_by_pid(R.at(R.at(R.at($.data, "quests"), $.qid), "npc")));
        if (R.bool($.npc)) {
          R.child(R.child(R.slot($, "npc"), "clbpara"), "linked_player_id").value = 0;
          R.child(R.slot($, "npc"), "action").value = "";
          R.child(R.slot($, "npc"), "bid").value = 0;
          c.f.player_save($.npc);
        }
      }
      c.f.elevator_floor_save(R.at($.q, "floor"), $.data);
      c.f.elevator_personal(R.slot($, "p"), (R.str((R.str("「") + R.str(R.at($.q, "title")))) + R.str("⟪008298⟫")));
      return null;
    } finally { R.release($); }
  });
  c.declare("elevator_quest_item", function rule_elevator_quest_item(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["p","key","qid","floor"], [0]);
    try {
      c.include((R.str("/gamedata/ruleset/ELEVATOR/include") + R.str("/../questitem_1.php")), $, false, false);
      $.item = R.copy(R.at($.questiteminfo, $.key));
      R.modify(R.child(R.slot($, "item"), "itmpara"), "+", R.dict(["QuestID", R.copy($.qid), "elevator_quest_floor", R.copy($.floor), "elevator_quest_owner", R.copy(R.at($.p, "pid"))]));
      c.f.elevator_give(R.slot($, "p"), $.item);
      return null;
    } finally { R.release($); }
  });
  c.declare("elevator_quest_match", function rule_elevator_quest_match(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["item","match"]);
    if (R.bool((R.bool(!R.bool(!R.bool(R.lookup($.match, "names")))) && R.bool(!R.bool(c.objects.has(R.at($.item, "itm"), $.match.names)))))) {
      return false;
    }
    if (R.bool((R.bool(!R.bool(!R.bool(R.lookup($.match, "kinds")))) && R.bool(!R.bool(c.f.in_array(R.at($.item, "itmk"), R.at($.match, "kinds"), true)))))) {
      return false;
    }
    return !R.bool(!R.bool(R.lookup($.item, "itms")));
    return null;
  });
  c.declare("elevator_quest_action", function rule_elevator_quest_action(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["p","qid","action","answer","e","at"], [0]);
    try {
      c.include((R.str(c.constant("GAME_ROOT")) + R.str("include/game/quest.func.php")), $, true, true);
      R.alias(R.slot($, "s"), R.child(R.child(R.slot($, "p"), "clbpara"), "elevator"));
      if (R.bool(R.at($.s, "in"))) {
        throw c.create("RuntimeException", ["⟪008299⟫"]);
      }
      c.f.elevator_quest_sync(R.slot($, "p"), $.e);
      $.data = R.copy(c.f.elevator_floor_read(R.at($.s, "floor")));
      $.row = R.copy((R.lookup(R.lookup($.data, "quests", true), $.qid, true) ?? null));
      if (R.bool((R.bool(!R.bool($.row)) || R.bool(R.at($.row, "voided"))))) {
        throw c.create("RuntimeException", ["⟪008300⟫"]);
      }
      $.spec = R.copy(R.at(c.f.elevator_quest_config(), R.at($.row, "key")));
      c.f.quest_init_state(R.child(R.slot($, "p"), "clbpara"));
      if (R.bool((R.bool(!R.bool(!R.bool(R.lookup(R.lookup(R.lookup(R.lookup($.p, "clbpara", true), "quest", true), "completed", true), $.qid)))) || R.bool(!R.bool(!R.bool(R.lookup(R.lookup(R.lookup(R.lookup($.p, "clbpara", true), "quest", true), "failed", true), $.qid))))))) {
        throw c.create("RuntimeException", ["⟪008301⟫"]);
      }
      if (R.bool(R.eq($.action, "reject", true))) {
        if (R.bool(!R.bool(!R.bool(R.lookup(R.lookup(R.lookup(R.lookup($.p, "clbpara", true), "quest", true), "active", true), $.qid))))) {
          throw c.create("RuntimeException", ["⟪008302⟫"]);
        }
        R.child(R.child(R.child(R.child(R.slot($, "s"), "floors"), R.at($.s, "floor")), "quest_skip"), $.qid).value = R.copy(c.f.elevator_config("quest_reject_steps"));
        return null;
      }
      if (R.bool(R.eq($.action, "accept", true))) {
        if (R.bool(!R.bool(!R.bool(R.lookup(R.lookup(R.lookup(R.lookup($.p, "clbpara", true), "quest", true), "active", true), $.qid))))) {
          throw c.create("RuntimeException", ["⟪008303⟫"]);
        }
        if (R.bool(!R.bool(!R.bool(R.lookup(R.lookup(R.lookup(R.lookup($.s, "floors", true), R.at($.s, "floor"), true), "quest_skip", true), $.qid))))) {
          throw c.create("RuntimeException", ["⟪008304⟫"]);
        }
        R.child(R.child(R.child(R.child(R.slot($, "p"), "clbpara"), "quest"), "active"), $.qid).value = R.dict([
          "id", R.copy($.qid),
          "title", R.copy(R.at($.spec, "title")),
          "tier", "normal",
          "step", 1,
          "step_desc", R.copy(R.at($.spec, "desc")),
          "progress", 0,
          "progress_max", R.copy(R.at($.row, "need")),
          "elevator", true,
          "floor", R.copy(R.at($.s, "floor")),
          "key", R.copy(R.at($.row, "key")),
          "linked_npc_id", 0,
          "start_time", R.copy($.at),
          "start_stop", R.copy(R.at($.e, "stops"))
        ]);
        if (R.bool(!R.bool(!R.bool(R.lookup($.spec, "item"))))) {
          c.f.elevator_quest_item(R.slot($, "p"), R.at($.spec, "item"), $.qid, R.at($.s, "floor"));
        }
        c.f.elevator_personal(R.slot($, "p"), (R.str((R.str("⟪008305⟫") + R.str(R.at($.spec, "title")))) + R.str("」。")));
        return null;
      }
      if (R.bool(!R.bool(R.lookup(R.lookup(R.lookup(R.lookup($.p, "clbpara", true), "quest", true), "active", true), $.qid)))) {
        throw c.create("RuntimeException", ["⟪008306⟫"]);
      }
      R.alias(R.slot($, "q"), R.child(R.child(R.child(R.child(R.slot($, "p"), "clbpara"), "quest"), "active"), $.qid));
      if (R.bool(R.eq($.action, "claim", true))) {
        if (R.bool(!R.bool(R.lookup($.q, "ready_to_claim")))) {
          throw c.create("RuntimeException", ["⟪008307⟫"]);
        }
        $.cash = R.add(c.f.elevator_config("quest_cash"), (R.num(c.f.abs(R.at($.s, "floor"))) * R.num(c.f.elevator_config("quest_cash_depth"))));
        c.f.quest_complete($.qid, R.slot($, "p"), "elevator_claim");
        R.modify(R.child(R.slot($, "p"), "money"), "+", $.cash);
        const _loop7Source = c.f.elevator_pool_loot(R.at($.spec, "pool"), 2, R.at($.s, "floor"));
        _loop7: for (const _loop7Key of R.keys(_loop7Source)) {
          c.tick();
          $.item = R.copy(_loop7Source[_loop7Key]);
          c.f.elevator_give(R.slot($, "p"), $.item);
        }
        c.f.elevator_personal(R.slot($, "p"), (R.str((R.str("⟪008308⟫") + R.str($.cash))) + R.str("⟪008309⟫")));
        return null;
      }
      if (R.bool(!R.bool(!R.bool(R.lookup($.q, "ready_to_claim"))))) {
        throw c.create("RuntimeException", ["⟪008310⟫"]);
      }
      if (R.bool((R.bool(R.eq($.action, "submit", true)) && R.bool(R.eq(R.at($.spec, "kind"), "submit", true))))) {
        _loop8: while (R.bool((R.cmp(R.at($.q, "progress"), R.at($.q, "progress_max")) < 0))) {
          c.tick();
          $.slot = R.copy(c.f.quest_find_item_slot($.p, $.qid, "submit", R.at($.spec, "match")));
          if (R.bool(!R.bool($.slot))) {
            break _loop8;
          }
          $.item = R.copy(c.f.elevator_slot($.p, $.slot));
          if (R.bool(R.eq(R.at($.item, "itms"), "∞", true))) {
            break _loop8;
          }
          $.whole = R.copy(c.f.preg_match("/^(WP|WK|WG|D|A)/", R.at($.item, "itmk")));
          if (R.bool($.whole)) {
            c.f.elevator_set_slot(R.slot($, "p"), $.slot);
          } else {
            c.f.elevator_consume(R.slot($, "p"), $.slot);
          }
          R.increment(R.child(R.slot($, "q"), "progress"), 1, true);
        }
        if (R.bool(!R.bool(R.at($.q, "progress")))) {
          throw c.create("RuntimeException", ["⟪008311⟫"]);
        }
      } else if (R.bool((R.bool(R.eq($.action, "answer", true)) && R.bool(R.eq(R.at($.spec, "kind"), "puzzle", true))))) {
        if (R.bool(!R.eq(c.f.trim($.answer), c.f.elevator_cipher(R.at($.spec, "word")), true))) {
          throw c.create("RuntimeException", ["⟪008312⟫"]);
        }
        R.child(R.slot($, "q"), "progress").value = R.copy(R.at($.q, "progress_max"));
      } else if (R.bool((R.bool(!R.bool(!R.bool(R.lookup($.spec, "npc")))) && R.bool(c.f.in_array($.action, R.list(["contact", "fight", "use"]), true))))) {
        $.pls = R.copy(c.f.elevator_pls(R.at($.s, "floor"), R.at($.row, "index")));
        if (R.bool(!R.eq(R.int(R.at($.p, "pls")), $.pls, true))) {
          throw c.create("RuntimeException", ["⟪008313⟫"]);
        }
        $.npc = R.copy((R.bool(R.at($.row, "npc")) ? c.f.fetch_playerdata_by_pid(R.at($.row, "npc")) : null));
        if (R.bool((R.bool(R.at($.row, "owner")) && R.bool(!R.eq(R.at($.row, "owner"), R.at($.p, "pid")))))) {
          $.owner = R.copy(c.f.fetch_playerdata_by_pid(R.at($.row, "owner")));
          if (R.bool((R.bool((R.bool($.owner) && R.bool(c.f.elevator_active($.owner)))) && R.bool(!R.bool(!R.bool(R.lookup(R.lookup(R.lookup(R.lookup($.owner, "clbpara", true), "quest", true), "active", true), $.qid))))))) {
            throw c.create("RuntimeException", ["⟪008314⟫"]);
          }
          R.child(R.slot($, "row"), "owner").value = 0;
        }
        if (R.bool(!R.bool($.npc))) {
          $.npc = R.copy(c.f.elevator_floor_npc(R.at($.s, "floor"), R.at($.spec, "pool")));
          R.child(R.slot($, "npc"), "name").value = R.copy(R.at($.spec, "npc"));
          R.child(R.slot($, "npc"), "money").value = 0;
          R.child(R.child(R.slot($, "npc"), "clbpara"), "skill").value = R.record();
          _loop9: for (($.i = 1); R.bool(((R.cmp($.i, 6) <= 0))); R.increment(R.slot($, "i"), 1, true)) {
            c.tick();
            c.f.elevator_set_slot(R.slot($, "npc"), $.i);
          }
          R.child(R.child(R.child(R.slot($, "npc"), "clbpara"), "elevator_npc"), "quest").value = R.copy($.qid);
          R.child(R.child(R.slot($, "npc"), "clbpara"), "quest_id").value = R.copy($.qid);
          R.child(R.slot($, "npc"), "pls").value = R.copy($.pls);
          R.child(R.slot($, "row"), "npc").value = R.copy(c.f.elevator_insert_npc($.npc, $.at));
          $.npc = R.copy(c.f.fetch_playerdata_by_pid(R.at($.row, "npc")));
        }
        if (R.bool(!R.bool(R.at($.row, "owner")))) {
          R.child(R.slot($, "npc"), "hp").value = R.copy(R.at($.npc, "mhp"));
          R.child(R.slot($, "npc"), "state").value = 0;
          R.child(R.slot($, "npc"), "inf").value = "";
          R.remove(R.at($.npc, "clbpara"), "elevator_rewarded");
          R.remove(R.at($.npc, "clbpara"), "el_skill_death");
          R.remove(R.at($.npc, "clbpara"), "elevator_quest_dead");
          R.child(R.slot($, "row"), "owner").value = R.copy(R.at($.p, "pid"));
          R.child(R.child(R.slot($, "npc"), "clbpara"), "linked_player_id").value = R.copy(R.at($.p, "pid"));
          R.child(R.slot($, "q"), "start_stop").value = R.copy(R.at($.e, "stops"));
        }
        R.child(R.slot($, "npc"), "pls").value = R.copy($.pls);
        R.child(R.slot($, "q"), "linked_npc_id").value = R.copy(R.at($.row, "npc"));
        R.child(R.child(R.slot($, "data"), "quests"), $.qid).value = R.copy($.row);
        c.f.elevator_floor_save(R.at($.s, "floor"), $.data);
        c.f.player_save($.npc);
        if (R.bool((R.bool(R.eq(R.at($.spec, "kind"), "purify", true)) || R.bool(R.eq(R.at($.spec, "kind"), "cheer", true))))) {
          if (R.bool(R.eq($.action, "fight", true))) {
            c.f.elevator_focus(R.slot($, "p"), R.at($.row, "npc"));
            return null;
          }
          if (R.bool(R.eq(R.at($.spec, "kind"), "cheer", true))) {
            c.f.elevator_focus(R.slot($, "p"), R.at($.row, "npc"));
            return null;
          }
          if (R.bool(!R.eq($.action, "use", true))) {
            c.f.elevator_personal(R.slot($, "p"), "⟪008315⟫20%⟪008316⟫");
            return null;
          }
          if (R.bool((R.bool((R.cmp(R.at($.npc, "hp"), 0) <= 0)) || R.bool((R.cmp(R.at($.npc, "hp"), c.f.round(R.arithmetic((R.num(R.at($.npc, "mhp")) * R.num(R.at($.spec, "hp_threshold"))), "/", 100))) > 0))))) {
            throw c.create("RuntimeException", ["⟪008317⟫"]);
          }
        }
        if (R.bool((R.bool(R.eq(R.at($.spec, "kind"), "comfort", true)) || R.bool(R.eq(R.at($.spec, "kind"), "purify", true))))) {
          $.slot = R.copy(c.f.quest_find_item_slot($.p, $.qid, R.at($.spec, "item")));
          if (R.bool(!R.bool($.slot))) {
            throw c.create("RuntimeException", ["⟪008318⟫"]);
          }
          $.item = R.copy(c.f.elevator_slot($.p, $.slot));
          if (R.bool(!R.eq((R.lookup(R.lookup($.item, "itmpara", true), "elevator_quest_owner", true) ?? 0), R.at($.p, "pid")))) {
            throw c.create("RuntimeException", ["⟪008319⟫"]);
          }
          c.f.elevator_consume(R.slot($, "p"), $.slot);
          R.child(R.slot($, "q"), "progress").value = R.copy(R.at($.q, "progress_max"));
        } else if (R.bool(R.eq(R.at($.spec, "kind"), "collect", true))) {
          $.steps = R.copy((R.lookup(R.lookup(R.lookup($.s, "floors", true), R.at($.s, "floor"), true), "actions", true) ?? 0));
          if (R.bool((R.bool((R.lookup($.q, "last_collect") != null)) && R.bool(R.eq(R.at($.q, "last_collect"), $.steps, true))))) {
            throw c.create("RuntimeException", ["⟪008320⟫"]);
          }
          R.child(R.slot($, "q"), "last_collect").value = R.copy($.steps);
          R.increment(R.child(R.slot($, "q"), "progress"), 1, true);
          c.f.elevator_quest_item(R.slot($, "p"), "paper", $.qid, R.at($.s, "floor"));
        } else if (R.bool(R.eq(R.at($.spec, "kind"), "escort", true))) {
          c.f.elevator_personal(R.slot($, "p"), (R.str((R.str("⟪008321⟫") + R.str(R.at($.q, "progress_max")))) + R.str("⟪008322⟫")));
        }
      } else {
        throw c.create("RuntimeException", ["⟪008323⟫"]);
      }
      if (R.bool((R.cmp(R.at($.q, "progress"), R.at($.q, "progress_max")) >= 0))) {
        c.f.elevator_quest_ready(R.slot($, "p"), $.qid);
      }
      return null;
    } finally { R.release($); }
  });
  c.declare("elevator_quest_event", function rule_elevator_quest_event(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["p","event","value"], [0]);
    if (_args.length <= 2) $.value = R.record();
    try {
      if (R.bool((R.bool(!R.bool(R.lookup(R.lookup($.p, "clbpara", true), "elevator"))) || R.bool(R.at(R.at(R.at($.p, "clbpara"), "elevator"), "in"))))) {
        return null;
      }
      $.floor = R.copy(R.at(R.at(R.at($.p, "clbpara"), "elevator"), "floor"));
      $.cfg = R.copy(c.f.elevator_quest_config());
      const _loop10Source = (R.lookup(R.lookup(R.lookup($.p, "clbpara", true), "quest", true), "active", true) ?? R.record());
      _loop10: for (const _loop10Key of R.keys(_loop10Source)) {
        c.tick();
        $.qid = _loop10Key;
        $.q = R.copy(_loop10Source[_loop10Key]);
        if (R.bool((R.bool((R.bool(!R.bool(R.lookup($.q, "elevator"))) || R.bool(!R.eq(R.at($.q, "floor"), $.floor, true)))) || R.bool(!R.bool(!R.bool(R.lookup($.q, "ready_to_claim"))))))) {
          continue _loop10;
        }
        $.spec = R.copy(R.at($.cfg, R.at($.q, "key")));
        R.alias(R.slot($, "state"), R.child(R.child(R.child(R.child(R.slot($, "p"), "clbpara"), "quest"), "active"), $.qid));
        if (R.bool((R.bool((R.bool(R.eq($.event, "explore", true)) && R.bool(R.eq(R.at($.spec, "kind"), "explore", true)))) && R.bool((R.cmp(R.at($.p, "pls"), c.f.elevator_pls($.floor)) > 0))))) {
          R.child(R.child(R.slot($, "state"), "visited"), R.at($.p, "pls")).value = true;
          R.child(R.slot($, "state"), "progress").value = R.copy(c.f.count(R.at($.state, "visited")));
        }
        if (R.bool((R.bool((R.bool(R.eq($.event, "use", true)) && R.bool(R.eq(R.at($.spec, "kind"), "use", true)))) && R.bool(c.f.elevator_quest_match($.value, R.at($.spec, "match")))))) {
          R.increment(R.child(R.slot($, "state"), "progress"), 1, true);
        }
        if (R.bool((R.bool((R.bool(R.eq($.event, "kill", true)) && R.bool((R.lookup($.spec, "kill_count") != null)))) && R.bool(!R.bool(R.lookup(R.lookup(R.lookup($.value, "clbpara", true), "elevator_npc", true), "quest")))))) {
          $.c = R.copy(R.at($.spec, "kill_count"));
          $.meta = R.copy((R.lookup(R.lookup($.value, "clbpara", true), "elevator_npc", true) ?? R.record()));
          if (R.bool((R.bool((R.bool((R.bool(c.f.in_array(R.int(R.at($.value, "type")), R.at($.c, "type"), true)) && R.bool(R.eq((R.lookup($.meta, "floor", true) ?? 0), $.floor, true)))) && R.bool(R.eq((R.lookup($.meta, "pool", true) ?? 0), R.at($.c, "pool"), true)))) && R.bool((R.bool(!R.bool(R.lookup($.c, "wepk"))) || R.bool(c.f.in_array(R.at($.value, "wepk"), R.at($.c, "wepk"), true))))))) {
            R.increment(R.child(R.slot($, "state"), "progress"), 1, true);
          }
        }
        if (R.bool((R.cmp(R.at($.state, "progress"), R.at($.state, "progress_max")) >= 0))) {
          c.f.elevator_quest_ready(R.slot($, "p"), $.qid);
        }
      }
      R.remove($, "state");
      return null;
    } finally { R.release($); }
  });
  c.declare("elevator_quest_npc_death", function rule_elevator_quest_npc_death(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["a","b"], [0,1]);
    try {
      if (R.bool(!R.bool(R.lookup($.b, "type")))) {
        return null;
      }
      if (R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.b, "clbpara", true), "elevator_quest_dead"))))) {
        return null;
      }
      R.child(R.child(R.slot($, "b"), "clbpara"), "elevator_quest_dead").value = true;
      c.f.elevator_quest_event(R.slot($, "a"), "kill", $.b);
      $.qid = R.copy((R.lookup(R.lookup(R.lookup($.b, "clbpara", true), "elevator_npc", true), "quest", true) ?? ""));
      if (R.bool(!R.bool($.qid))) {
        return null;
      }
      $.owner = R.copy((R.lookup(R.lookup($.b, "clbpara", true), "linked_player_id", true) ?? 0));
      if (R.bool(!R.bool($.owner))) {
        return null;
      }
      if (R.bool(R.eq($.owner, R.at($.a, "pid")))) {
        R.alias(R.slot($, "p"), R.slot($, "a"));
      } else {
        $.p = R.copy(c.f.fetch_playerdata_by_pid($.owner));
      }
      $.q = R.copy((R.lookup(R.lookup(R.lookup(R.lookup($.p, "clbpara", true), "quest", true), "active", true), $.qid, true) ?? R.record()));
      if (R.bool(!R.bool($.q))) {
        return null;
      }
      if (R.bool((R.bool(R.eq(R.at($.q, "key"), "cheer", true)) && R.bool(R.eq($.owner, R.at($.a, "pid")))))) {
        c.f.elevator_quest_ready(R.slot($, "p"), $.qid);
      } else {
        c.f.elevator_quest_fail(R.slot($, "p"), $.qid, (R.bool(R.eq($.owner, R.at($.a, "pid"))) ? "⟪008324⟫" : "⟪008325⟫"));
      }
      $.data = R.copy(c.f.elevator_floor_read(R.at($.q, "floor")));
      if (R.bool((R.lookup(R.lookup($.data, "quests", true), $.qid) != null))) {
        R.child(R.child(R.child(R.slot($, "data"), "quests"), $.qid), "owner").value = 0;
        c.f.elevator_floor_save(R.at($.q, "floor"), $.data);
      }
      if (R.bool(!R.eq($.owner, R.at($.a, "pid")))) {
        c.f.player_save($.p);
      }
      return null;
    } finally { R.release($); }
  });
  c.declare("elevator_quest_reinforcements", function rule_elevator_quest_reinforcements(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["p","at"], [0]);
    try {
      $.floor = R.copy(R.at(R.at(R.at($.p, "clbpara"), "elevator"), "floor"));
      $.cfg = R.copy(c.f.elevator_quest_config());
      $.wanted = R.record();
      const _loop11Source = (R.lookup(R.lookup(R.lookup($.p, "clbpara", true), "quest", true), "active", true) ?? R.record());
      _loop11: for (const _loop11Key of R.keys(_loop11Source)) {
        c.tick();
        $.q = R.copy(_loop11Source[_loop11Key]);
        if (R.bool((R.bool((R.bool((R.bool(!R.bool(!R.bool(R.lookup($.q, "elevator")))) && R.bool(R.eq(R.at($.q, "floor"), $.floor, true)))) && R.bool(!R.bool(R.lookup($.q, "ready_to_claim"))))) && R.bool(R.eq(R.at(R.at($.cfg, R.at($.q, "key")), "kind"), "kill", true))))) {
          R.child(R.slot($, "wanted"), R.at(R.at($.cfg, R.at($.q, "key")), "pool")).value = true;
        }
      }
      if (R.bool(!R.bool($.wanted))) {
        return null;
      }
      $.data = R.copy(c.f.elevator_floor_read($.floor));
      R.child(R.slot($, "data"), "reinforce_steps").value = R.add((R.lookup($.data, "reinforce_steps", true) ?? 0), 1);
      if (R.bool((R.cmp(R.at($.data, "reinforce_steps"), c.f.max(1, c.f.elevator_config("quest_respawn_steps"))) >= 0))) {
        R.child(R.slot($, "data"), "reinforce_steps").value = 0;
        const _loop12Source = $.wanted;
        _loop12: for (const _loop12Key of R.keys(_loop12Source)) {
          c.tick();
          $.pool = _loop12Key;
          $.unused = R.copy(_loop12Source[_loop12Key]);
          $.old = R.copy(c.f.fetch_playerdata_by_pid((R.lookup(R.lookup($.data, "reinforcements", true), $.pool, true) ?? 0)));
          if (R.bool((R.bool((R.bool($.old) && R.bool((R.cmp(R.at($.old, "hp"), 0) > 0)))) && R.bool((R.cmp(R.at($.old, "pls"), 0) > 0))))) {
            continue _loop12;
          }
          $.index = 1;
          const _loop13Source = R.at($.data, "tpls");
          _loop13: for (const _loop13Key of R.keys(_loop13Source)) {
            c.tick();
            $.i = _loop13Key;
            $.tpl = R.copy(_loop13Source[_loop13Key]);
            if (R.bool(R.eq(R.int(c.f.floor(R.arithmetic($.tpl, "/", 100))), $.pool, true))) {
              $.index = R.add($.i, 1);
              break _loop13;
            }
          }
          $.npc = R.copy(c.f.elevator_floor_npc($.floor, $.pool));
          R.child(R.slot($, "npc"), "pls").value = R.copy(c.f.elevator_pls($.floor, $.index));
          R.child(R.child(R.slot($, "data"), "reinforcements"), $.pool).value = R.copy(c.f.elevator_insert_npc($.npc, $.at));
        }
      }
      c.f.elevator_floor_save($.floor, $.data);
      return null;
    } finally { R.release($); }
  });
  c.declare("elevator_quest_battle", function rule_elevator_quest_battle(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["a","b"], [0,1]);
    try {
      if (R.bool(R.at($.a, "type"))) {
        R.alias(R.slot($, "npc"), R.slot($, "a"));
        R.alias(R.slot($, "p"), R.slot($, "b"));
      } else {
        R.alias(R.slot($, "npc"), R.slot($, "b"));
        R.alias(R.slot($, "p"), R.slot($, "a"));
      }
      $.qid = R.copy((R.lookup(R.lookup(R.lookup($.npc, "clbpara", true), "elevator_npc", true), "quest", true) ?? ""));
      if (R.bool((R.bool(!R.bool($.qid)) || R.bool(!R.eq((R.lookup(R.lookup($.npc, "clbpara", true), "linked_player_id", true) ?? 0), R.at($.p, "pid")))))) {
        return null;
      }
      if (R.bool(!R.bool(R.lookup(R.lookup(R.lookup(R.lookup($.p, "clbpara", true), "quest", true), "active", true), $.qid)))) {
        return null;
      }
      R.alias(R.slot($, "q"), R.child(R.child(R.child(R.child(R.slot($, "p"), "clbpara"), "quest"), "active"), $.qid));
      if (R.bool((R.bool((R.bool((R.bool(!R.bool($.q)) || R.bool(!R.eq(R.at($.q, "key"), "cheer", true)))) || R.bool(!R.bool(!R.bool(R.lookup($.q, "ready_to_claim")))))) || R.bool(!R.bool(c.f.elevator_active($.p)))))) {
        return null;
      }
      R.increment(R.child(R.slot($, "q"), "progress"), 1, true);
      if (R.bool((R.cmp(R.at($.q, "progress"), R.at($.q, "progress_max")) >= 0))) {
        c.f.elevator_quest_ready(R.slot($, "p"), $.qid);
        R.child(R.child(R.slot($, "npc"), "clbpara"), "linked_player_id").value = 0;
        R.child(R.slot($, "npc"), "action").value = "";
        R.child(R.slot($, "p"), "action").value = "";
        R.child(R.slot($, "p"), "bid").value = 0;
      }
      return null;
    } finally { R.release($); }
  });
  c.declare("elevator_quest_panel", function rule_elevator_quest_panel(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["p"]);
    $.s = R.copy(R.at(R.at($.p, "clbpara"), "elevator"));
    $.html = "<div class=\"el-quest-board\">";
    if (R.bool(R.at($.s, "in"))) {
      return (R.str($.html) + R.str("<p>⟪008326⟫</p></div>"));
    }
    $.d = R.copy(c.f.elevator_floor_read(R.at($.s, "floor")));
    $.cfg = R.copy(c.f.elevator_quest_config());
    $.maps = R.copy(c.f.elevator_maps());
    const _loop14Source = (R.lookup($.d, "quests", true) ?? R.record());
    _loop14: for (const _loop14Key of R.keys(_loop14Source)) {
      c.tick();
      $.qid = _loop14Key;
      $.row = R.copy(_loop14Source[_loop14Key]);
      $.spec = R.copy(R.at($.cfg, R.at($.row, "key")));
      $.q = R.copy((R.lookup(R.lookup(R.lookup(R.lookup($.p, "clbpara", true), "quest", true), "active", true), $.qid, true) ?? R.record()));
      $.done = !R.bool(!R.bool(R.lookup(R.lookup(R.lookup(R.lookup($.p, "clbpara", true), "quest", true), "completed", true), $.qid)));
      $.failed = !R.bool(!R.bool(R.lookup(R.lookup(R.lookup(R.lookup($.p, "clbpara", true), "quest", true), "failed", true), $.qid)));
      R.modify(R.slot($, "html"), ".", (R.str((R.str((R.str((R.str("<div class=\"el-object\"><b>") + R.str(c.f.elevator_html(R.at($.spec, "title"))))) + R.str("</b><p>"))) + R.str(c.f.elevator_html(R.at($.spec, "desc"))))) + R.str("</p>")));
      if (R.bool(!R.bool(!R.bool(R.lookup($.spec, "conflict_group"))))) {
        R.modify(R.slot($, "html"), ".", "<p class=\"el-warning\">⟪008327⟫</p>");
      }
      if (R.bool((R.bool((R.bool(R.at($.row, "voided")) || R.bool($.done))) || R.bool($.failed)))) {
        R.modify(R.slot($, "html"), ".", (R.str((R.str("<p>") + R.str((R.bool($.done) ? "⟪008328⟫" : (R.bool($.failed) ? "⟪008329⟫" : "⟪008330⟫"))))) + R.str("</p></div>")));
        continue _loop14;
      }
      $.args = R.dict(["qid", R.copy($.qid)]);
      if (R.bool(!R.bool($.q))) {
        R.modify(R.slot($, "html"), ".", (R.str(c.f.elevator_button((R.str("⟪008331⟫") + R.str(R.at($.row, "need"))), "elevator_quest", R.add($.args, R.dict(["value", "accept"])))) + R.str(c.f.elevator_button("⟪008332⟫", "elevator_quest", R.add($.args, R.dict(["value", "reject"]))))));
      } else {
        R.modify(R.slot($, "html"), ".", (R.str((R.str((R.str((R.str("<p>⟪008333⟫ ") + R.str(R.int(R.at($.q, "progress"))))) + R.str(" / "))) + R.str(R.int(R.at($.q, "progress_max"))))) + R.str("</p>")));
        if (R.bool(!R.bool(!R.bool(R.lookup($.q, "ready_to_claim"))))) {
          R.modify(R.slot($, "html"), ".", c.f.elevator_button("⟪008334⟫", "elevator_quest", R.add($.args, R.dict(["value", "claim"]))));
        } else if (R.bool(R.eq(R.at($.spec, "kind"), "submit", true))) {
          R.modify(R.slot($, "html"), ".", c.f.elevator_button("⟪008335⟫", "elevator_quest", R.add($.args, R.dict(["value", "submit"]))));
        } else if (R.bool(R.eq(R.at($.spec, "kind"), "puzzle", true))) {
          if (R.bool(!R.bool(!R.bool(R.lookup($.s, "dictionary"))))) {
            R.modify(R.slot($, "html"), ".", (R.str((R.str("<p>abcdefghijklmnopqrstuvwxyz<br>") + R.str(c.f.elevator_html(c.f.elevator_cipher("abcdefghijklmnopqrstuvwxyz"))))) + R.str("</p>")));
          }
          R.modify(R.slot($, "html"), ".", (R.str((R.str((R.str("<input id=\"el-q-") + R.str(c.f.elevator_html($.qid)))) + R.str("\" aria-label=\"⟪008336⟫\" placeholder=\"⟪008337⟫\">"))) + R.str(c.f.elevator_button("⟪008338⟫", "elevator_quest", R.add($.args, R.dict(["value", "answer"])), R.dict(["answer", (R.str("el-q-") + R.str($.qid))])))));
        } else if (R.bool(!R.bool(!R.bool(R.lookup($.spec, "npc"))))) {
          R.modify(R.slot($, "html"), ".", (R.str((R.str((R.str((R.str("<p>⟪008339⟫") + R.str(c.f.elevator_html(R.at(R.at($.maps, R.at(R.at($.d, "tpls"), (R.num(R.at($.row, "index")) - R.num(1)))), "name"))))) + R.str("。"))) + R.str((R.bool((R.bool(R.at($.row, "owner")) && R.bool(!R.eq(R.at($.row, "owner"), R.at($.p, "pid"))))) ? "⟪008340⟫" : "")))) + R.str("</p>")));
          R.modify(R.slot($, "html"), ".", c.f.elevator_native_button("⟪008341⟫", "move", R.dict(["moveto", R.copy(c.f.elevator_pls(R.at($.s, "floor"), R.at($.row, "index")))])));
          R.modify(R.slot($, "html"), ".", c.f.elevator_button((R.bool(c.f.in_array(R.at($.spec, "kind"), R.list(["purify", "cheer"]))) ? "⟪008342⟫" : "⟪008343⟫ / ⟪008344⟫"), "elevator_quest", R.add($.args, R.dict(["value", R.copy((R.bool(c.f.in_array(R.at($.spec, "kind"), R.list(["purify", "cheer"]))) ? "fight" : "contact"))]))));
          if (R.bool(R.eq(R.at($.spec, "kind"), "purify", true))) {
            R.modify(R.slot($, "html"), ".", c.f.elevator_button("⟪001280⟫20%⟪008345⟫", "elevator_quest", R.add($.args, R.dict(["value", "use"]))));
          }
        }
      }
      R.modify(R.slot($, "html"), ".", "</div>");
    }
    return (R.str($.html) + R.str("<p>⟪008346⟫</p></div>"));
    return null;
  });
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  return 1;
}
