// BUFFALO · gamedata/ruleset/ANOTHER/include/another.actions.php · f9b507c
import * as R from "../../../../../engine/values.mjs"

export default function run(c, $) {
  c.declare("another_discover_player", function rule_another_discover_player(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["actor","target","now"], [0]);
    try {
      R.child(R.child(R.child(R.child(R.slot($, "actor"), "clbpara"), "another"), "known_players"), R.int(R.at($.target, "pid"))).value = R.dict(["pls", R.int(R.at($.target, "pls")), "time", R.copy($.now)]);
      return null;
    } finally { R.release($); }
  });
  c.declare("another_can_target", function rule_another_can_target(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["actor","target"]);
    return (R.bool((R.bool(R.eq(R.int(R.at($.actor, "pls")), R.int(R.at($.target, "pls")), true)) && R.bool(!R.eq(R.at($.actor, "pid"), R.at($.target, "pid"))))) && R.bool((R.bool(c.f.another_talent_same_team($.actor, $.target)) || R.bool((R.lookup(R.lookup(R.lookup(R.lookup($.actor, "clbpara", true), "another", true), "known_players", true), R.at($.target, "pid")) != null)))));
    return null;
  });
  c.declare("another_discovery_environment", function rule_another_discovery_environment(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["room","pls"]);
    $.config = R.copy(c.f.another_config());
    $.map = R.copy(R.at(R.at($.config, "maps"), $.pls));
    $.weather = R.copy((R.bool((R.lookup($.room, "weather") != null)) ? R.at($.room, "weather") : 0));
    $.weather_multiplier = R.copy((R.bool((R.lookup(R.lookup(R.lookup($.config, "weather_effects", true), $.weather, true), "discovery") != null)) ? R.at(R.at(R.at($.config, "weather_effects"), $.weather), "discovery") : 1));
    return (R.num(R.at($.map, "cover")) * R.num((R.bool(R.at($.map, "indoor")) ? 1 : $.weather_multiplier)));
    return null;
  });
  c.declare("another_search", function rule_another_search(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["actor","room","players","now","messages"], [0,1,2,4]);
    try {
      $.config = R.copy(c.f.another_config());
      R.alias(R.slot($, "an"), R.child(R.child(R.slot($, "actor"), "clbpara"), "another"));
      R.child(R.slot($, "an"), "ground_place").value = R.int(R.at($.actor, "pls"));
      if (R.bool((R.bool(c.f.another_talent($.actor, "L1")) && R.bool((R.cmp(c.f.mt_rand(1, 10000), (R.num(c.f.another_talent_value($.actor, "L1")) * R.num(100))) <= 0))))) {
        R.modify(R.child(R.slot($, "actor"), "money"), "+", R.at(R.at($.config, "economy"), "fortune_money"));
        R.child(R.slot($, "messages")).value = (R.str((R.str("⟪007137⟫") + R.str(R.at(R.at($.config, "economy"), "fortune_money")))) + R.str("⟪007138⟫"));
      }
      $.candidates = R.record();
      const _loop1Source = $.players;
      _loop1: for (const _loop1Key of R.keys(_loop1Source)) {
        c.tick();
        $.pid = _loop1Key;
        $.target = R.copy(_loop1Source[_loop1Key]);
        if (R.bool((R.bool(!R.eq($.pid, R.at($.actor, "pid"))) && R.bool(R.eq(R.int(R.at($.target, "pls")), R.int(R.at($.actor, "pls")), true))))) {
          R.child(R.slot($, "candidates")).value = R.copy($.pid);
        }
      }
      if (R.bool((R.bool($.candidates) && R.bool((R.cmp(c.f.mt_rand(1, 100), 55) <= 0))))) {
        $.pid = R.copy(R.at($.candidates, c.f.array_rand($.candidates)));
        R.alias(R.slot($, "target"), R.child(R.slot($, "players"), $.pid));
        $.kind = R.copy((R.bool((R.cmp(R.at($.target, "hp"), 0) <= 0)) ? "corpse" : (R.bool(R.at($.target, "type")) ? "npc" : "player")));
        $.base = (R.num(R.at(R.at($.config, "discovery"), $.kind)) * R.num(c.f.another_discovery_environment($.room, R.at($.actor, "pls"))));
        if (R.bool(!R.eq(c.f.another_item_find($.actor, "binoculars"), false, true))) {
          R.modify(R.slot($, "base"), "*", 1.1);
        }
        if (R.bool((R.cmp(c.f.mt_rand(1, 10000), (R.num(c.f.another_discovery_chance($.actor, $.base, $.kind, $.target)) * R.num(100))) <= 0))) {
          c.f.another_discover_player(R.slot($, "actor"), $.target, $.now);
          if (R.bool((R.cmp(R.at($.target, "hp"), 0) <= 0))) {
            R.child(R.slot($, "messages")).value = (R.str((R.str("⟪007139⟫") + R.str(c.f.another_name($.target)))) + R.str("⟪007140⟫"));
          } else {
            $.trole = R.copy((R.bool(!R.bool(!R.bool(R.lookup($.target, "type")))) ? (R.lookup(R.lookup(R.lookup($.target, "clbpara", true), "another", true), "npc_role", true) ?? "") : ""));
            if (R.bool(R.eq($.trole, "elite", true))) {
              R.child(R.slot($, "messages")).value = (R.str((R.str("⟪007139⟫") + R.str(c.f.another_name($.target)))) + R.str("⟪007141⟫"));
            } else if (R.bool(R.eq($.trole, "mirror", true))) {
              R.child(R.slot($, "messages")).value = (R.str((R.str("⟪007139⟫") + R.str(c.f.another_name($.target)))) + R.str("⟪007142⟫"));
            } else {
              R.child(R.slot($, "messages")).value = (R.str((R.str("⟪007139⟫") + R.str(c.f.another_name($.target)))) + R.str("。"));
            }
          }
          c.f.another_gain_exp(R.slot($, "actor"), 1, R.slot($, "messages"));
          return null;
        }
      }
      if (R.bool(!R.bool(c.f.another_items_search(R.slot($, "actor"), R.slot($, "room"), R.slot($, "players"), $.now, R.slot($, "messages"))))) {
        R.child(R.slot($, "messages")).value = "⟪007143⟫";
      }
      c.f.another_gain_exp(R.slot($, "actor"), 1, R.slot($, "messages"));
      return null;
    } finally { R.release($); }
  });
  c.declare("another_trace", function rule_another_trace(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["room","actor","kind","now","to"], [0]);
    if (_args.length <= 4) $.to = null;
    try {
      $.config = R.copy(c.f.another_config());
      R.child(R.child(R.slot($, "room"), "traces")).value = R.dict(["pid", R.int(R.at($.actor, "pid")), "pls", R.int(R.at($.actor, "pls")), "to", R.copy($.to), "kind", R.copy($.kind), "time", R.copy($.now)]);
      $.life = R.copy(c.f.max(R.at(R.at($.config, "discovery"), "noise_lifetime"), R.at(R.at($.config, "discovery"), "trail_lifetime")));
      R.child(R.slot($, "room"), "traces").value = R.copy(c.f.array_values(c.f.array_filter(R.at($.room, "traces"), (() => {
        const _captured = R.scope();
        _captured.now = R.copy($.now);
        _captured.life = R.copy($.life);
        return function rule_closure_gamedata_ruleset_ANOTHER_include_another_actions_php_58(..._args) {
          const $ = R.bindArgs(_captured, _args, ["trace"]);
          return (R.cmp(R.add(R.at($.trace, "time"), $.life), $.now) > 0);
          return null;
        };
      })())));
      R.child(R.slot($, "room"), "traces").value = R.copy(c.f.array_slice(R.at($.room, "traces"), (-R.num(40))));
      return null;
    } finally { R.release($); }
  });
  c.declare("another_action", function rule_another_action(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["room","players","pid","action","args","now","messages","now_ms"], [0,1,6]);
    if (_args.length <= 7) $.now_ms = null;
    try {
      if (R.bool((R.bool((R.bool((R.bool(!R.bool((R.lookup($.players, $.pid) != null))) || R.bool(R.at(R.at($.players, $.pid), "type")))) || R.bool((R.cmp(R.at(R.at($.players, $.pid), "hp"), 0) <= 0)))) || R.bool(!R.bool(!R.bool(R.lookup($.room, "result"))))))) {
        R.child(R.slot($, "messages")).value = "⟪007144⟫";
        return false;
      }
      R.alias(R.slot($, "actor"), R.child(R.slot($, "players"), $.pid));
      R.alias(R.slot($, "an"), R.child(R.child(R.slot($, "actor"), "clbpara"), "another"));
      $.config = R.copy(c.f.another_config());
      if (R.bool(R.eq($.now_ms, null, true))) {
        $.now_ms = (R.num($.now) * R.num(1000));
      }
      if (R.bool((R.cmp((R.lookup($.an, "ready_at", true) ?? 0), $.now_ms) > 0))) {
        R.child(R.slot($, "messages")).value = "⟪007145⟫";
        return false;
      }
      $.before = R.copy(c.f.another_action_guard($.actor));
      $.success = false;
      $.target_id = R.copy((R.bool((R.lookup($.args, "target_pid") != null)) ? R.int(R.at($.args, "target_pid")) : 0));
      $.target = R.copy((R.bool((R.lookup($.players, $.target_id) != null)) ? R.at($.players, $.target_id) : null));
      if (R.bool((R.bool(c.f.in_array($.action, R.list(["attack", "sun", "moon", "fire", "loot", "invite", "give", "give_money", "give_rep"]), true)) && R.bool((R.bool(!R.bool($.target)) || R.bool(!R.bool(c.f.another_can_target($.actor, $.target)))))))) {
        R.child(R.slot($, "messages")).value = "⟪007146⟫";
        return false;
      }
      if (R.bool(R.eq($.action, "move", true))) {
        $.to = R.copy((R.bool((R.lookup($.args, "to") != null)) ? R.int(R.at($.args, "to")) : 0));
        if (R.bool((R.bool(!R.bool(c.f.in_array($.to, R.at(R.at(R.at($.config, "maps"), R.at($.actor, "pls")), "neighbors"), true))) || R.bool(c.f.in_array($.to, R.at($.room, "closed"), true))))) {
          R.child(R.slot($, "messages")).value = "⟪007147⟫";
          return false;
        }
        if (R.bool((R.cmp(R.at($.actor, "sp"), R.at(R.at($.config, "action"), "move_sp")) < 0))) {
          R.child(R.slot($, "messages")).value = "⟪007148⟫";
          return false;
        }
        c.f.another_trace(R.slot($, "room"), $.actor, "footstep", $.now, $.to);
        R.modify(R.child(R.slot($, "actor"), "sp"), "-", R.at(R.at($.config, "action"), "move_sp"));
        R.child(R.slot($, "actor"), "pls").value = R.copy($.to);
        R.remove($.an, "ground_place");
        R.child(R.slot($, "an"), "known_players").value = R.record();
        R.child(R.slot($, "messages")).value = (R.str((R.str("⟪007149⟫") + R.str(R.at(R.at(R.at($.config, "maps"), $.to), "name")))) + R.str("。"));
        c.f.another_items_search(R.slot($, "actor"), R.slot($, "room"), R.slot($, "players"), $.now, R.slot($, "messages"));
        $.success = true;
      } else if (R.bool(R.eq($.action, "search", true))) {
        if (R.bool((R.cmp(R.at($.actor, "sp"), R.at(R.at($.config, "action"), "search_sp")) < 0))) {
          R.child(R.slot($, "messages")).value = "⟪007148⟫";
          return false;
        }
        R.modify(R.child(R.slot($, "actor"), "sp"), "-", R.at(R.at($.config, "action"), "search_sp"));
        c.f.another_search(R.slot($, "actor"), R.slot($, "room"), R.slot($, "players"), $.now, R.slot($, "messages"));
        $.success = true;
      } else if (R.bool((R.bool(R.eq($.action, "attack", true)) || R.bool(R.eq($.action, "sun", true))))) {
        if (R.bool((R.cmp(R.at($.target, "hp"), 0) <= 0))) {
          R.child(R.slot($, "messages")).value = "⟪007150⟫";
          return false;
        }
        if (R.bool((R.cmp(R.at($.actor, "sp"), R.at(R.at($.config, "action"), "attack_sp")) < 0))) {
          R.child(R.slot($, "messages")).value = "⟪007151⟫";
          return false;
        }
        $.success = R.copy(c.f.another_battle(R.slot($, "actor"), R.child(R.slot($, "players"), $.target_id), R.slot($, "players"), R.slot($, "room"), R.dict(["sun", R.eq($.action, "sun", true)]), $.now, R.slot($, "messages")));
        if (R.bool($.success)) {
          R.child(R.slot($, "actor"), "sp").value = R.copy(c.f.max(0, (R.num(R.at($.actor, "sp")) - R.num(R.at(R.at($.config, "action"), "attack_sp")))));
          c.f.another_discover_player(R.child(R.slot($, "players"), $.target_id), $.actor, $.now);
          $.messages_for_target = R.copy($.messages);
          const _loop2Source = $.messages_for_target;
          _loop2: for (const _loop2Key of R.keys(_loop2Source)) {
            c.tick();
            $.message = R.copy(_loop2Source[_loop2Key]);
            c.f.another_personal_notice(R.child(R.slot($, "players"), $.target_id), $.message, $.now);
          }
        }
      } else if (R.bool((R.bool(R.eq($.action, "moon", true)) || R.bool(R.eq($.action, "fire", true))))) {
        $.success = R.copy(c.f.another_mark_player(R.slot($, "actor"), $.target, $.action, $.now, R.slot($, "messages")));
      } else if (R.bool(R.eq($.action, "rest", true))) {
        if (R.bool(!R.bool(!R.bool(R.lookup($.an, "rest"))))) {
          R.child(R.slot($, "messages")).value = "⟪007152⟫";
          return false;
        }
        R.child(R.slot($, "an"), "rest").value = true;
        R.child(R.slot($, "an"), "rest_tick").value = R.copy($.now);
        $.success = true;
        R.child(R.slot($, "messages")).value = "⟪007153⟫";
      } else if (R.bool(R.eq($.action, "hack", true))) {
        if (R.bool((R.bool((R.bool(!R.bool(c.f.another_talent($.actor, "LU"))) || R.bool(!R.bool(!R.bool(R.lookup($.an, "hack_used")))))) || R.bool(R.eq(c.f.another_item_find($.actor, "satellite"), false, true))))) {
          R.child(R.slot($, "messages")).value = "⟪007154⟫";
          return false;
        }
        R.child(R.slot($, "an"), "hack_used").value = true;
        $.success = true;
        $.place = R.copy((R.bool((R.lookup(R.lookup(R.lookup($.config, "maps", true), R.at($.actor, "pls"), true), "name") != null)) ? R.at(R.at(R.at($.config, "maps"), R.at($.actor, "pls")), "name") : "⟪007155⟫"));
        if (R.bool((R.cmp(c.f.mt_rand(1, 100), c.f.another_talent_value($.actor, "LU")) <= 0))) {
          R.child(R.slot($, "room"), "result").value = R.dict(["kind", "escape", "winners", R.copy(c.f.another_team_members($.players, $.actor)), "time", R.copy($.now)]);
          R.child(R.slot($, "messages")).value = "⟪007156⟫";
          c.f.another_notice(R.slot($, "room"), (R.str((R.str("⟪007157⟫") + R.str($.place))) + R.str("⟪007158⟫")), $.now);
        } else {
          R.child(R.slot($, "messages")).value = "⟪007159⟫";
          c.f.another_notice(R.slot($, "room"), (R.str((R.str("⟪007160⟫") + R.str($.place))) + R.str("⟪007161⟫")), $.now);
        }
      } else if (R.bool(R.eq($.action, "loot", true))) {
        if (R.bool((R.cmp(R.at($.target, "hp"), 0) > 0))) {
          R.child(R.slot($, "messages")).value = "⟪007162⟫";
          return false;
        }
        $.slot = R.copy((R.lookup($.args, "slot", true) ?? ""));
        if (R.bool(R.eq($.slot, "money", true))) {
          if (R.bool((R.cmp(R.at(R.at($.players, $.target_id), "money"), 0) <= 0))) {
            R.child(R.slot($, "messages")).value = "⟪007163⟫";
            return false;
          }
          R.modify(R.child(R.slot($, "actor"), "money"), "+", R.at(R.at($.players, $.target_id), "money"));
          R.child(R.child(R.slot($, "players"), $.target_id), "money").value = 0;
          $.success = true;
        } else {
          $.item = R.copy(c.f.another_item_get(R.at($.players, $.target_id), $.slot));
          if (R.bool(!R.bool(c.f.another_item_present($.item)))) {
            R.child(R.slot($, "messages")).value = "⟪007164⟫";
            return false;
          }
          if (R.bool(!R.bool(c.f.another_item_add(R.slot($, "actor"), $.item)))) {
            R.child(R.slot($, "messages")).value = "⟪007165⟫";
            return false;
          }
          c.f.another_item_set(R.child(R.slot($, "players"), $.target_id), $.slot, R.record());
          $.success = true;
        }
        R.child(R.slot($, "messages")).value = "⟪007166⟫";
      } else if (R.bool(R.eq($.action, "invite", true))) {
        if (R.bool((R.bool((R.bool(R.at($.target, "type")) || R.bool((R.cmp(R.at($.target, "hp"), 0) <= 0)))) || R.bool(c.f.another_talent_same_team($.actor, $.target))))) {
          R.child(R.slot($, "messages")).value = "⟪007167⟫";
          return false;
        }
        R.child(R.child(R.child(R.child(R.child(R.slot($, "players"), $.target_id), "clbpara"), "another"), "invites"), $.pid).value = R.copy($.now);
        c.f.another_personal_notice(R.child(R.slot($, "players"), $.target_id), (R.str(c.f.another_name($.actor)) + R.str("⟪007168⟫")), $.now);
        $.success = true;
      } else if (R.bool(R.eq($.action, "accept_team", true))) {
        if (R.bool((R.bool((R.bool((R.bool(!R.bool($.target)) || R.bool(!R.bool(R.lookup(R.lookup($.an, "invites", true), $.target_id))))) || R.bool(R.at($.target, "type")))) || R.bool((R.cmp(R.at($.target, "hp"), 0) <= 0))))) {
          R.child(R.slot($, "messages")).value = "⟪007169⟫";
          return false;
        }
        $.team = R.copy(((_v) => R.bool(_v) ? _v : (R.str("ANP") + R.str($.target_id)))(R.at($.target, "teamID")));
        const _loop3Source = $.players;
        _loop3: for (const _loop3Key of R.keys(_loop3Source)) {
          c.tick();
          R.alias(R.slot($, "member"), R.slot(_loop3Source, _loop3Key));
          if (R.bool((R.bool(!R.bool(R.at($.member, "type"))) && R.bool(R.eq(c.f.another_owner($.member), c.f.another_owner($.actor), true))))) {
            R.child(R.slot($, "member"), "teamID").value = R.copy($.team);
          }
        }
        R.remove($, "member");
        R.child(R.child(R.slot($, "players"), $.target_id), "teamID").value = R.copy($.team);
        R.remove(R.at($.an, "invites"), $.target_id);
        R.child(R.slot($, "messages")).value = "⟪007170⟫";
        $.success = true;
      } else if (R.bool(R.eq($.action, "leave_team", true))) {
        $.has_other_owner = false;
        const _loop4Source = $.players;
        _loop4: for (const _loop4Key of R.keys(_loop4Source)) {
          c.tick();
          $.member = R.copy(_loop4Source[_loop4Key]);
          if (R.bool((R.bool((R.bool(!R.bool(R.at($.member, "type"))) && R.bool(c.f.another_talent_same_team($.actor, $.member)))) && R.bool(!R.eq(c.f.another_owner($.member), c.f.another_owner($.actor), true))))) {
            $.has_other_owner = true;
          }
        }
        if (R.bool(!R.bool($.has_other_owner))) {
          R.child(R.slot($, "messages")).value = "⟪007171⟫";
          return false;
        }
        $.team = (R.str((R.str((R.str("AN") + R.str(R.at($.an, "owner_uid")))) + R.str(":"))) + R.str(c.f.bin2hex(c.f.random_bytes(4))));
        const _loop5Source = $.players;
        _loop5: for (const _loop5Key of R.keys(_loop5Source)) {
          c.tick();
          R.alias(R.slot($, "member"), R.slot(_loop5Source, _loop5Key));
          if (R.bool((R.bool(!R.bool(R.at($.member, "type"))) && R.bool(R.eq(c.f.another_owner($.member), c.f.another_owner($.actor), true))))) {
            R.child(R.slot($, "member"), "teamID").value = R.copy($.team);
          }
        }
        R.remove($, "member");
        $.success = true;
        R.child(R.slot($, "messages")).value = "⟪007172⟫";
      } else if (R.bool(c.f.in_array($.action, R.list(["give", "give_money", "give_rep"]), true))) {
        if (R.bool((R.bool(R.at($.target, "type")) || R.bool((R.cmp(R.at($.target, "hp"), 0) <= 0))))) {
          R.child(R.slot($, "messages")).value = "⟪007173⟫";
          return false;
        }
        if (R.bool(R.eq($.action, "give", true))) {
          $.slot = R.copy((R.lookup($.args, "slot", true) ?? ""));
          $.item = R.copy(c.f.another_item_get($.actor, $.slot));
          if (R.bool((R.bool(!R.bool(c.f.another_item_present($.item))) || R.bool(!R.bool(c.f.another_item_add(R.child(R.slot($, "players"), $.target_id), $.item)))))) {
            R.child(R.slot($, "messages")).value = "⟪007174⟫";
            return false;
          }
          c.f.another_item_set(R.slot($, "actor"), $.slot, R.record());
          if (R.bool(R.eq($.slot, "wep", true))) {
            R.remove($.an, "moon");
          }
        } else {
          $.amount = R.copy((R.bool((R.lookup($.args, "amount") != null)) ? c.f.round(R.num(R.at($.args, "amount")), 2) : 0));
          if (R.bool(R.eq($.action, "give_money", true))) {
            $.amount = R.int($.amount);
          }
          $.balance = R.copy((R.bool(R.eq($.action, "give_money", true)) ? R.at($.actor, "money") : (R.lookup($.an, "rep", true) ?? 0)));
          if (R.bool((R.bool((R.bool(!R.bool(c.f.is_finite($.amount))) || R.bool((R.cmp($.amount, 0) <= 0)))) || R.bool((R.cmp($.amount, $.balance) > 0))))) {
            R.child(R.slot($, "messages")).value = "⟪007175⟫";
            return false;
          }
          if (R.bool(R.eq($.action, "give_money", true))) {
            R.modify(R.child(R.slot($, "actor"), "money"), "-", $.amount);
            R.modify(R.child(R.child(R.slot($, "players"), $.target_id), "money"), "+", $.amount);
          } else {
            R.child(R.slot($, "an"), "rep").value = R.copy(c.f.round((R.num(R.at($.an, "rep")) - R.num($.amount)), 2));
            R.child(R.child(R.child(R.child(R.slot($, "players"), $.target_id), "clbpara"), "another"), "rep").value = R.copy(c.f.round(R.add((R.lookup(R.lookup(R.lookup(R.lookup($.players, $.target_id, true), "clbpara", true), "another", true), "rep", true) ?? 0), $.amount), 2));
          }
        }
        c.f.another_personal_notice(R.child(R.slot($, "players"), $.target_id), (R.str(c.f.another_name($.actor)) + R.str("⟪007176⟫")), $.now);
        R.child(R.slot($, "messages")).value = "⟪007177⟫";
        $.success = true;
      } else {
        $.success = R.copy(c.f.another_items_action(R.slot($, "actor"), R.slot($, "room"), R.slot($, "players"), $.action, $.args, $.now, R.slot($, "messages")));
      }
      if (R.bool($.success)) {
        if (R.bool(!R.eq($.action, "rest", true))) {
          R.remove($.an, "rest");
        }
        $.slow = R.copy(c.f.another_status_value($.actor, "slow", $.now));
        R.child(R.slot($, "an"), "ready_at").value = R.add($.now_ms, R.int(c.f.round((R.num(R.at(R.at($.config, "action"), "cooldown_ms")) * R.num(R.add(1, R.arithmetic($.slow, "/", 100)))))));
        R.increment(R.child(R.slot($, "actor"), "cmdnum"), 1, true);
        c.f.another_finish_action(R.slot($, "actor"), $.before);
        c.f.another_settle_deaths(R.slot($, "room"), R.slot($, "players"), $.now);
        c.f.another_check_survival(R.slot($, "room"), $.players, $.now);
      }
      return $.success;
      return null;
    } finally { R.release($); }
  });
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  return 1;
}
