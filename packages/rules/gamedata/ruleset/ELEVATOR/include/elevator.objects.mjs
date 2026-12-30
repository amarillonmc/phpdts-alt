import {event} from "../../../../../engine/events.mjs"
// BUFFALO · gamedata/ruleset/ELEVATOR/include/elevator.objects.php · f9b507c
import * as R from "../../../../../engine/values.mjs"

export default function run(c, $) {
  c.declare("elevator_find_named", function rule_elevator_find_named(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["p","name"]);
    _loop1: for (($.i = 0); R.bool(((R.cmp($.i, 6) <= 0))); R.increment(R.slot($, "i"), 1, true)) {
      c.tick();
      if (R.bool((R.bool(!R.bool(!R.bool(R.lookup($.p, (R.str("itms") + R.str($.i)))))) && R.bool(R.eq(R.at($.p, (R.str("itm") + R.str($.i))), $.name, true))))) {
        return $.i;
      }
    }
    return (-R.num(1));
    return null;
  });
  c.declare("elevator_object_spawn", function rule_elevator_object_spawn(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["id","p","floor","at"]);
    $.objects = R.copy(c.f.elevator_objects());
    $.role = R.copy(R.at(R.at($.objects, $.id), 3));
    $.rank = R.copy(c.f.elevator_rank($.floor));
    $.npc = R.copy(c.f.rr_generate_npc($.rank, (R.bool((R.cmp($.floor, 0) < 0)) ? 25 : 0), (R.bool((R.cmp($.floor, 0) > 0)) ? 15 : 0), 10, R.at(R.at($.objects, $.id), 1), 0, $.floor));
    R.child(R.slot($, "npc"), "name").value = R.copy(R.at(R.at($.objects, $.id), 0));
    R.child(R.slot($, "npc"), "pls").value = R.copy(R.at($.p, "pls"));
    R.child(R.child(R.slot($, "npc"), "clbpara"), "elevator_npc").value = R.dict(["object", R.copy($.id), "floor", R.copy($.floor), "pool", R.copy(R.at(R.at($.objects, $.id), 1)), "rounds", 0]);
    if (R.bool(R.eq($.role, "mirror", true))) {
      R.child(R.slot($, "npc"), "name").value = R.copy(R.at($.p, "name"));
      const _loop2Source = R.list(["mhp", "msp", "att", "def", "lvl", "wp", "wk", "wg", "wc", "wd", "wf", "pose", "tactic"]);
      _loop2: for (const _loop2Key of R.keys(_loop2Source)) {
        c.tick();
        $.key = R.copy(_loop2Source[_loop2Key]);
        R.child(R.slot($, "npc"), $.key).value = R.copy(R.at($.p, $.key));
      }
      const _loop3Source = R.list(["wep", "wep2", "arb", "arh", "ara", "arf", "art"]);
      _loop3: for (const _loop3Key of R.keys(_loop3Source)) {
        c.tick();
        $.slot = R.copy(_loop3Source[_loop3Key]);
        const _loop4Source = R.list(["", "k", "e", "s", "sk", "para"]);
        _loop4: for (const _loop4Key of R.keys(_loop4Source)) {
          c.tick();
          $.suffix = R.copy(_loop4Source[_loop4Key]);
          R.child(R.slot($, "npc"), (R.str($.slot) + R.str($.suffix))).value = R.copy((R.lookup($.p, (R.str($.slot) + R.str($.suffix)), true) ?? ""));
        }
      }
      R.child(R.slot($, "npc"), "hp").value = R.copy(R.at($.npc, "mhp"));
      R.child(R.slot($, "npc"), "sp").value = R.copy(R.at($.npc, "msp"));
      R.child(R.slot($, "npc"), "club").value = 0;
      R.child(R.child(R.slot($, "npc"), "clbpara"), "skill").value = R.list(["c10_insight"]);
      R.child(R.slot($, "npc"), "money").value = 0;
      R.child(R.child(R.child(R.slot($, "npc"), "clbpara"), "elevator_npc"), "owner").value = R.copy(R.at($.p, "pid"));
    }
    if (R.bool(R.eq($.role, "turret", true))) {
      R.child(R.slot($, "npc"), "wep").value = "⟦i02583⟧";
      R.child(R.slot($, "npc"), "wepk").value = "WG";
      R.child(R.slot($, "npc"), "tactic").value = 2;
    }
    if (R.bool(R.eq($.role, "error", true))) {
      R.child(R.slot($, "npc"), "wep").value = "⟦i02584⟧";
    }
    if (R.bool(R.eq($.role, "tap", true))) {
      R.child(R.slot($, "npc"), "name").value = "⟪008230⟫";
      R.child(R.slot($, "npc"), "hp").value = R.copy((R.child(R.slot($, "npc"), "mhp").value = R.copy(c.f.max(120, R.int(c.f.round((R.num(R.at($.npc, "mhp")) * R.num(.6))))))));
    }
    _loop5: for (($.slot = 1); R.bool(((R.cmp($.slot, 6) <= 0))); R.increment(R.slot($, "slot"), 1, true)) {
      c.tick();
      c.f.elevator_set_slot(R.slot($, "npc"), $.slot);
    }
    return c.f.elevator_insert_npc($.npc, $.at);
    return null;
  });
  c.declare("elevator_focus", function rule_elevator_focus(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["p","pid"], [0]);
    try {
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      $.enemy = R.copy(c.f.fetch_playerdata_by_pid(R.int($.pid)));
      if (R.bool((R.bool((R.bool(!R.bool($.enemy)) || R.bool((R.cmp(R.at($.enemy, "hp"), 0) <= 0)))) || R.bool(!R.eq(R.at($.enemy, "pls"), R.at($.p, "pls")))))) {
        throw c.create("RuntimeException", ["⟪008231⟫"]);
      }
      if (R.bool(!R.bool(c.f.elevator_can_fight($.p, $.enemy)))) {
        throw c.create("RuntimeException", ["⟪008232⟫"]);
      }
      R.child(R.slot($, "p"), "action").value = "enemy";
      R.child(R.slot($, "p"), "bid").value = R.int($.pid);
      c.include((R.str(c.constant("GAME_ROOT")) + R.str("include/game/revbattle.func.php")), $, true, true);
      c.f["revbattle\\findenemy_rev"]($.enemy);
      return null;
    } finally { R.release($); }
  });
  c.declare("elevator_interact", function rule_elevator_interact(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["e","p","id","choice","answer","at"], [0,1]);
    try {
      R.alias(R.slot($, "s"), R.child(R.child(R.slot($, "p"), "clbpara"), "elevator"));
      if (R.bool(R.at($.s, "in"))) {
        throw c.create("RuntimeException", ["⟪008233⟫"]);
      }
      $.floor = R.copy(R.at($.s, "floor"));
      $.data = R.copy(c.f.elevator_floor_read($.floor));
      $.index = (R.num(R.at($.p, "pls")) - R.num(c.f.elevator_pls($.floor)));
      $.present = false;
      const _loop6Source = (R.lookup($.data, "objects", true) ?? R.record());
      _loop6: for (const _loop6Key of R.keys(_loop6Source)) {
        c.tick();
        $.o = R.copy(_loop6Source[_loop6Key]);
        if (R.bool((R.bool(R.eq(R.at($.o, "id"), $.id, true)) && R.bool(R.eq(R.at($.o, "index"), $.index, true))))) {
          $.present = true;
        }
      }
      $.objects = R.copy(c.f.elevator_objects());
      if (R.bool((R.bool(!R.bool($.present)) || R.bool(!R.bool((R.lookup($.objects, $.id) != null)))))) {
        throw c.create("RuntimeException", ["⟪008234⟫"]);
      }
      $.key = R.str($.id);
      R.alias(R.slot($, "progress"), R.child(R.child(R.child(R.child(R.slot($, "s"), "floors"), $.floor), "objects"), $.key));
      if (R.bool(!R.bool(c.f.is_array($.progress)))) {
        $.progress = R.record();
      }
      if (R.bool(!R.bool(!R.bool(R.lookup($.progress, "done"))))) {
        c.f.elevator_personal(R.slot($, "p"), "⟪008235⟫");
        return null;
      }
      if (R.bool(R.eq($.choice, "leave", true))) {
        c.f.elevator_personal(R.slot($, "p"), "⟪008236⟫");
        return null;
      }
      $.role = R.copy(R.at(R.at($.objects, $.id), 3));
      if (R.bool(R.eq($.role, "armory", true))) {
        c.f.elevator_armory_open($.e, R.slot($, "p"), $.data, $.id, $.choice, $.answer);
        return null;
      }
      if (R.bool(c.f.in_array($.role, R.list(["turret", "burnt", "soldier", "tap", "mirror", "error", "half"]), true))) {
        if (R.bool(!R.eq($.choice, "fight", true))) {
          throw c.create("RuntimeException", ["⟪008237⟫"]);
        }
        $.battlekey = R.copy((R.bool(R.eq($.role, "mirror", true)) ? (R.str((R.str($.key) + R.str("_"))) + R.str(R.at($.p, "pid"))) : $.key));
        if (R.bool(!R.bool(R.lookup(R.lookup(R.lookup($.data, "objects_state", true), $.battlekey, true), "pid")))) {
          R.child(R.child(R.child(R.slot($, "data"), "objects_state"), $.battlekey), "pid").value = R.copy(c.f.elevator_object_spawn($.id, $.p, $.floor, $.at));
          c.f.elevator_floor_save($.floor, $.data);
        }
        c.f.elevator_focus(R.slot($, "p"), R.int(R.at(R.at(R.at($.data, "objects_state"), $.battlekey), "pid")));
        return null;
      }
      if (R.bool((R.bool(R.eq($.role, "cat", true)) || R.bool(R.eq($.role, "catloot", true))))) {
        $.slot = R.copy(c.f.elevator_find_named($.p, "⟦i02585⟧"));
        if (R.bool((R.cmp($.slot, 0) < 0))) {
          throw c.create("RuntimeException", ["⟪008238⟫"]);
        }
        c.f.elevator_consume(R.slot($, "p"), $.slot);
        R.increment(R.child(R.slot($, "s"), "cats"), 1, true);
        c.f.elevator_quest_event(R.slot($, "p"), "use", R.dict(["itm", "⟦i02585⟧", "itmk", "HH", "itms", 1]));
        if (R.bool(R.eq($.role, "cat", true))) {
          c.f.elevator_personal(R.slot($, "p"), (R.bool(c.f.mt_rand(0, 1)) ? c.f.elevator_next_hint($.e) : "⟪008239⟫"));
        } else {
          c.f.elevator_intrusion_reward(R.slot($, "p"), $.e, R.list([5]));
        }
      } else if (R.bool(R.eq($.role, "student", true))) {
        R.child(R.slot($, "progress"), "talks").value = R.add((R.lookup($.progress, "talks", true) ?? 0), 1);
        $.lines = R.list(["⟪008240⟫", "⟪008241⟫", "⟪008242⟫"]);
        c.f.elevator_personal(R.slot($, "p"), R.at($.lines, c.f.min(2, (R.num(R.at($.progress, "talks")) - R.num(1)))));
        if (R.bool((R.cmp(R.at($.progress, "talks"), 3) < 0))) {
          return null;
        }
        c.f.elevator_give(R.slot($, "p"), c.f.elevator_item(c.f.elevator_item_id("⟦i02992⟧"), R.at($.e, "round")));
      } else if (R.bool(R.eq($.role, "guard", true))) {
        if (R.bool((R.bool((R.cmp(c.f.elevator_find_named($.p, "⟦i02586⟧"), 0) >= 0)) || R.bool((R.cmp(c.f.elevator_find_named($.p, "⟦i02587⟧"), 0) >= 0))))) {
          c.f.elevator_personal(R.slot($, "p"), "⟪008243⟫");
        } else {
          R.child(R.slot($, "s"), "budget").value = R.copy(c.f.max(0, (R.num(R.at($.s, "budget")) - R.num(10))));
          c.f.elevator_entrance(R.slot($, "p"), $.floor, $.at, false);
          c.f.elevator_personal(R.slot($, "p"), "⟪008244⟫");
        }
      } else if (R.bool(R.eq($.role, "projection", true))) {
        if (R.bool(!R.eq($.choice, "touch", true))) {
          throw c.create("RuntimeException", ["⟪008245⟫"]);
        }
        if (R.bool(c.f.mt_rand(0, 1))) {
          R.child(R.slot($, "s"), "blessing_until").value = R.add($.at, 60);
          c.f.elevator_personal(R.slot($, "p"), "⟪008246⟫60⟪008247⟫10%。");
        } else {
          R.child(R.slot($, "s"), "budget").value = R.copy(c.f.max(0, (R.num(R.at($.s, "budget")) - R.num(20))));
          c.f.elevator_personal(R.slot($, "p"), "⟪008248⟫");
        }
      } else if (R.bool(R.eq($.role, "scavenger", true))) {
        if (R.bool(R.eq($.choice, "info", true))) {
          c.f.elevator_personal(R.slot($, "p"), c.f.elevator_next_hint($.e));
        } else if (R.bool(R.eq($.choice, "trade", true))) {
          $.fake = R.dict(["stuff1", R.dict(["kind", "HH", "count", 2])]);
          $.used = R.copy(c.f.rr_materials($.p, $.fake));
          if (R.bool(R.eq($.used, false, true))) {
            throw c.create("RuntimeException", ["⟪008249⟫"]);
          }
          const _loop7Source = $.used;
          _loop7: for (const _loop7Key of R.keys(_loop7Source)) {
            c.tick();
            $.slot = _loop7Key;
            $.n = R.copy(_loop7Source[_loop7Key]);
            c.f.elevator_consume(R.slot($, "p"), $.slot, $.n);
          }
          $.r = R.copy(c.f.rr_generate_recipe("WP"));
          c.f.elevator_give(R.slot($, "p"), R.at($.r, "result"));
        } else {
          throw c.create("RuntimeException", ["⟪008250⟫"]);
        }
      } else if (R.bool(R.eq($.role, "forest", true))) {
        $.answer = R.copy(c.f.trim(c.f.preg_replace("/\\s+/u", " ", $.answer)));
        if (R.bool(!R.eq($.answer, c.f.elevator_cipher("life game"), true))) {
          R.child(R.slot($, "progress"), "done").value = true;
          c.f.elevator_personal(R.slot($, "p"), "⟪008251⟫");
          return null;
        }
        $.r = R.copy(c.f.rr_generate_recipe("DB"));
        c.f.elevator_give(R.slot($, "p"), R.at($.r, "result"));
        c.f.elevator_personal(R.slot($, "p"), "⟪008252⟫");
      } else if (R.bool(R.eq($.role, "data", true))) {
        if (R.bool(!R.bool(c.f.in_array($.choice, R.list(["yes", "unsure"]), true)))) {
          throw c.create("RuntimeException", ["⟪008253⟫"]);
        }
        if (R.bool(R.eq($.choice, "unsure", true))) {
          R.child(R.slot($, "s"), "buff_until").value = R.add($.at, 30);
          c.f.elevator_personal(R.slot($, "p"), "⟪008254⟫");
        } else {
          R.child(R.slot($, "s"), "blind_until").value = R.add($.at, 30);
          c.f.elevator_personal(R.slot($, "p"), "⟪008255⟫");
        }
      } else if (R.bool(R.eq($.role, "fragment", true))) {
        $.fragment = R.add(1, R.arithmetic(R.add(c.f.abs($.floor), $.index), "%", 3));
        R.child(R.child(R.slot($, "s"), "fragments"), $.fragment).value = true;
        c.f.elevator_personal(R.slot($, "p"), c.f.elevator_cipher(R.at(R.dict([1, "words left behind", 2, "open the box", 3, "the gentlest part"]), $.fragment)));
        if (R.bool((R.bool((R.cmp(c.f.count(R.at($.s, "fragments")), 3) >= 0)) && R.bool(!R.bool(R.lookup($.s, "fragment_reward")))))) {
          R.child(R.slot($, "s"), "fragment_reward").value = true;
          R.child(R.slot($, "s"), "dictionary").value = true;
          c.f.elevator_give(R.slot($, "p"), R.dict(["itm", "⟦i02588⟧", "itmk", "X", "itme", 1, "itms", 1, "itmsk", "", "itmpara", R.dict(["elevator_dictionary", true])]));
          c.f.elevator_personal(R.slot($, "p"), "⟪008256⟫");
        }
      } else if (R.bool(R.eq($.role, "maple", true))) {
        if (R.bool((R.cmp(c.f.elevator_find_named($.p, "⟦i02589⟧"), 0) < 0))) {
          c.f.elevator_personal(R.slot($, "p"), "⟪008257⟫");
          return null;
        }
        R.child(R.slot($, "s"), "dictionary").value = true;
        c.f.elevator_personal(R.slot($, "p"), "⟪008258⟫");
      } else if (R.bool(R.eq($.role, "farshadow", true))) {
        c.f.elevator_personal(R.slot($, "p"), "⟪008259⟫");
      } else if (R.bool(R.eq($.role, "watch", true))) {
        if (R.bool((R.bool(!R.bool(R.lookup($.s, "watching"))) || R.bool(!R.eq(R.at(R.at($.s, "watching"), "pls"), R.at($.p, "pls"), true))))) {
          R.child(R.slot($, "s"), "watching").value = R.dict(["pls", R.copy(R.at($.p, "pls")), "since", R.copy($.at)]);
          c.f.elevator_personal(R.slot($, "p"), "⟪008260⟫");
          return null;
        }
        if (R.bool((R.cmp((R.num($.at) - R.num(R.at(R.at($.s, "watching"), "since"))), 30) < 0))) {
          throw c.create("RuntimeException", ["⟪008261⟫"]);
        }
        c.f.elevator_personal(R.slot($, "p"), (R.str(c.f.elevator_cipher("thank you for staying")) + R.str(" ⟪008262⟫")));
        c.f.elevator_give(R.slot($, "p"), c.f.elevator_item(c.f.elevator_item_id("⟦i03084⟧"), R.at($.e, "round")));
      } else if (R.bool(R.eq($.role, "remnant", true))) {
        R.child(R.slot($, "progress"), "talks").value = R.add((R.lookup($.progress, "talks", true) ?? 0), 1);
        c.f.elevator_personal(R.slot($, "p"), R.at(R.list(["⟪008263⟫", "⟪008264⟫", "⟪008265⟫"]), c.f.min(2, (R.num(R.at($.progress, "talks")) - R.num(1)))));
        if (R.bool((R.cmp(R.at($.progress, "talks"), 3) < 0))) {
          return null;
        }
        c.f.elevator_intrusion_reward(R.slot($, "p"), $.e, R.list([8]));
      } else if (R.bool(R.eq($.role, "relic", true))) {
        c.f.elevator_personal(R.slot($, "p"), "⟪008266⟫");
        c.f.elevator_give(R.slot($, "p"), c.f.elevator_relic($.floor, R.at($.e, "round")));
      } else if (R.bool(R.eq($.role, "bead", true))) {
        c.f.elevator_give(R.slot($, "p"), c.f.elevator_item(c.f.elevator_item_id("⟦i03081⟧"), R.at($.e, "round")));
        c.f.elevator_personal(R.slot($, "p"), "⟪008267⟫");
      } else {
        c.f.elevator_intrusion_reward(R.slot($, "p"), $.e);
        c.f.elevator_personal(R.slot($, "p"), "⟪008268⟫");
      }
      R.child(R.slot($, "progress"), "done").value = true;
      return null;
    } finally { R.release($); }
  });
  c.declare("elevator_keycard", function rule_elevator_keycard(..._args) {
    const $ = R.bindArgs(R.scope(), _args, []);
    return R.dict(["itm", "⟦i02590⟧", "itmk", "X", "itme", 1, "itms", 1, "itmsk", "", "itmpara", R.dict(["elevator_keycard", true])]);
    return null;
  });
  c.declare("elevator_armory_open", function rule_elevator_armory_open(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["e","p","data","id","choice","answer"], [1]);
    try {
      $.floor = R.copy(R.at(R.at(R.at($.p, "clbpara"), "elevator"), "floor"));
      R.alias(R.slot($, "state"), R.child(R.child(R.slot($, "data"), "objects_state"), R.str($.id)));
      if (R.bool(!R.bool(!R.bool(R.lookup($.state, "open"))))) {
        throw c.create("RuntimeException", ["⟪008269⟫"]);
      }
      if (R.bool(!R.bool(!R.bool(R.lookup($.state, "locked"))))) {
        throw c.create("RuntimeException", ["⟪008270⟫"]);
      }
      if (R.bool(R.eq($.choice, "puzzle", true))) {
        $.word = R.copy((R.lookup($.data, "armory_word", true) ?? R.at(c.f.elevator_armory_codes(), 0)));
        if (R.bool(!R.eq(c.f.trim($.answer), c.f.elevator_cipher($.word), true))) {
          R.child(R.slot($, "state"), "fails").value = R.add((R.lookup($.state, "fails", true) ?? 0), 1);
          R.child(R.slot($, "state"), "locked").value = (R.cmp(R.at($.state, "fails"), c.f.elevator_config("armory_fails")) >= 0);
          c.f.elevator_floor_save($.floor, $.data);
          throw c.create("RuntimeException", [(R.bool(R.at($.state, "locked")) ? "⟪008271⟫" : (R.str((R.str("⟪008272⟫") + R.str((R.num(c.f.elevator_config("armory_fails")) - R.num(R.at($.state, "fails")))))) + R.str("⟪008273⟫")))]);
        }
      } else if (R.bool(R.eq($.choice, "pay", true))) {
        $.slot = R.copy(c.f.elevator_find_named($.p, "⟦i02591⟧"));
        if (R.bool((R.cmp($.slot, 0) >= 0))) {
          c.f.elevator_consume(R.slot($, "p"), $.slot);
        } else if (R.bool((R.cmp(R.at($.p, "money"), c.f.elevator_config("armory_price")) >= 0))) {
          R.modify(R.child(R.slot($, "p"), "money"), "-", c.f.elevator_config("armory_price"));
        } else {
          throw c.create("RuntimeException", [(R.str((R.str("⟪008274⟫") + R.str(c.f.elevator_config("armory_price")))) + R.str("⟪008275⟫"))]);
        }
      } else if (R.bool(R.eq($.choice, "key", true))) {
        $.slot = (-R.num(1));
        _loop8: for (($.i = 0); R.bool(((R.cmp($.i, 6) <= 0))); R.increment(R.slot($, "i"), 1, true)) {
          c.tick();
          if (R.bool((R.bool(!R.bool(!R.bool(R.lookup($.p, (R.str("itms") + R.str($.i)))))) && R.bool(!R.bool(!R.bool(R.lookup(R.lookup(c.f.elevator_slot($.p, $.i), "itmpara", true), "elevator_keycard"))))))) {
            $.slot = R.copy($.i);
            break _loop8;
          }
        }
        if (R.bool((R.cmp($.slot, 0) < 0))) {
          throw c.create("RuntimeException", ["⟪008276⟫"]);
        }
        c.f.elevator_consume(R.slot($, "p"), $.slot);
      } else {
        throw c.create("RuntimeException", ["⟪008277⟫"]);
      }
      R.child(R.slot($, "state"), "open").value = true;
      c.f.elevator_floor_save($.floor, $.data);
      const _loop9Source = c.f.elevator_armory_loot($.floor);
      _loop9: for (const _loop9Key of R.keys(_loop9Source)) {
        c.tick();
        $.item = R.copy(_loop9Source[_loop9Key]);
        c.f.elevator_give(R.slot($, "p"), $.item);
      }
      c.f.elevator_personal(R.slot($, "p"), "⟪008278⟫");
      return null;
    } finally { R.release($); }
  });
  c.declare("elevator_armory_loot", function rule_elevator_armory_loot(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["floor"]);
    try {
      R.alias(R.slot($, "gamevars"), R.slot(c.globals, "gamevars"));
      $.round = R.copy(R.at(R.at($.gamevars, "elevator"), "round"));
      $.items = R.record();
      $.ammo = R.copy(c.f.elevator_item(9001, $.round));
      R.child(R.slot($, "ammo"), "itms").value = R.copy(c.f.mt_rand(c.f.elevator_config("armory_ammo_min"), c.f.max(c.f.elevator_config("armory_ammo_min"), c.f.elevator_config("armory_ammo_max"))));
      R.child(R.slot($, "items")).value = R.copy($.ammo);
      $.pool = R.record();
      const _loop10Source = c.f.elevator_catalog();
      _loop10: for (const _loop10Key of R.keys(_loop10Source)) {
        c.tick();
        $.id = _loop10Key;
        $.item = R.copy(_loop10Source[_loop10Key]);
        if (R.bool((R.bool((R.bool((R.bool(!R.bool(R.at($.item, "unique"))) && R.bool(c.f.in_array(R.at($.item, "kind"), R.list(["WP", "WC", "WK"]), true)))) && R.bool((R.cmp(R.at($.item, "effect"), 30) >= 0)))) && R.bool((R.cmp(R.at($.item, "effect"), 80) <= 0))))) {
          R.child(R.slot($, "pool")).value = R.copy($.id);
        }
      }
      $.weapon = R.copy(c.f.elevator_item(c.f.rr_pick($.pool), $.round));
      R.child(R.slot($, "weapon"), "itme").value = R.int(c.f.round((R.num(R.at($.weapon, "itme")) * R.num(R.add(1, (R.num(.1) * R.num(c.f.floor(R.arithmetic(c.f.max(0, (R.num(c.f.abs($.floor)) - R.num(1))), "/", 3)))))))));
      R.child(R.slot($, "items")).value = R.copy($.weapon);
      if (R.bool((R.cmp(c.f.mt_rand(1, 100), c.f.elevator_config("armory_extra_rate")) <= 0))) {
        $.pool = R.record();
        const _loop11Source = c.f.elevator_catalog();
        _loop11: for (const _loop11Key of R.keys(_loop11Source)) {
          c.tick();
          $.id = _loop11Key;
          $.item = R.copy(_loop11Source[_loop11Key]);
          if (R.bool((R.bool(!R.bool(R.at($.item, "unique"))) && R.bool(c.f.in_array(R.at($.item, "kind"), R.list(["HH", "HS", "X"]), true))))) {
            R.child(R.slot($, "pool")).value = R.copy($.id);
          }
        }
        R.child(R.slot($, "items")).value = R.copy(c.f.elevator_item(c.f.rr_pick($.pool), $.round));
      }
      return $.items;
      return null;
    } finally { R.release($); }
  });
  c.declare("elevator_environment", function rule_elevator_environment(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["e","p","choice","at"], [0,1]);
    try {
      R.alias(R.slot($, "s"), R.child(R.child(R.slot($, "p"), "clbpara"), "elevator"));
      $.floor = R.copy(R.at($.s, "floor"));
      $.data = R.copy(c.f.elevator_floor_read($.floor));
      $.index = (R.num(R.at($.p, "pls")) - R.num(c.f.elevator_pls($.floor)));
      $.tpl = R.copy((R.lookup(R.lookup($.data, "tpls", true), (R.num($.index) - R.num(1)), true) ?? 0));
      if (R.bool((R.bool(!R.bool($.tpl)) || R.bool(R.at($.s, "in"))))) {
        throw c.create("RuntimeException", ["⟪008279⟫"]);
      }
      R.alias(R.slot($, "progress"), R.child(R.child(R.child(R.child(R.slot($, "s"), "floors"), $.floor), "environment"), $.index));
      if (R.bool(!R.bool(!R.bool(R.lookup($.progress, "done"))))) {
        throw c.create("RuntimeException", ["⟪008280⟫"]);
      }
      if (R.bool(R.eq($.tpl, 507, true))) {
        $.step = R.int((R.lookup($.progress, "step", true) ?? 0));
        if (R.bool(!R.eq($.choice, R.at(R.list(["left", "right", "left"]), $.step), true))) {
          R.child(R.slot($, "progress"), "step").value = 0;
          c.f.elevator_personal(R.slot($, "p"), "⟪008281⟫");
          return null;
        }
        R.child(R.slot($, "progress"), "step").value = R.add($.step, 1);
        if (R.bool((R.cmp($.step, 2) < 0))) {
          c.f.elevator_personal(R.slot($, "p"), "⟪008282⟫");
          return null;
        }
      } else if (R.bool(R.eq($.tpl, 604, true))) {
        $.slot = R.copy(c.f.elevator_find_named($.p, "⟦i02592⟧"));
        if (R.bool((R.bool(R.eq($.choice, "unlock", true)) && R.bool((R.cmp($.slot, 0) >= 0))))) {
          c.f.elevator_consume(R.slot($, "p"), $.slot);
        } else if (R.bool(R.eq($.choice, "knock", true))) {
          R.child(R.slot($, "s"), "budget").value = R.copy(c.f.max(0, (R.num(R.at($.s, "budget")) - R.num(10))));
          c.f.elevator_personal(R.slot($, "p"), "⟪008283⟫");
        } else {
          throw c.create("RuntimeException", ["⟪008284⟫"]);
        }
      } else if (R.bool((R.cmp($.floor, 7) > 0))) {
        $.words = R.list(["light", "home", "listen", "remember", "yesterday", "a gentle promise", "the light you left behind"]);
        $.level = R.copy(c.f.min(4, R.int(c.f.floor(R.arithmetic((R.num($.floor) - R.num(8)), "/", 3)))));
        $.word = R.copy(c.f.rr_pick(c.f.array_slice($.words, $.level, 3)));
        if (R.bool(!R.bool(R.lookup($.progress, "word")))) {
          R.child(R.slot($, "progress"), "word").value = R.copy($.word);
          c.f.elevator_personal(R.slot($, "p"), (R.str((R.str("⟪008285⟫") + R.str(c.f.elevator_cipher($.word)))) + R.str("⟪008286⟫")));
          return null;
        }
        if (R.bool(!R.eq(c.f.strtolower(c.f.trim($.choice)), R.at($.progress, "word"), true))) {
          R.child(R.slot($, "s"), "budget").value = R.copy(c.f.max(0, (R.num(R.at($.s, "budget")) - R.num(5))));
          throw c.create("RuntimeException", ["⟪008287⟫"]);
        }
      } else if (R.bool(!R.eq($.choice, "inspect", true))) {
        throw c.create("RuntimeException", ["⟪008288⟫"]);
      }
      R.child(R.slot($, "progress"), "done").value = true;
      if (R.bool(R.eq($.tpl, 504, true))) {
        c.f.elevator_personal(R.slot($, "p"), "⟪008289⟫");
      } else if (R.bool((R.bool((R.bool(R.eq($.tpl, 507, true)) || R.bool(R.eq($.tpl, 604, true)))) || R.bool((R.cmp($.floor, 7) > 0))))) {
        c.f.elevator_give(R.slot($, "p"), c.f.elevator_relic($.floor, R.at($.e, "round")));
      } else {
        c.f.elevator_personal(R.slot($, "p"), R.at(R.at(c.f.elevator_maps(), $.tpl), "text"));
      }
      return null;
    } finally { R.release($); }
  });
  c.declare("elevator_fireseed", function rule_elevator_fireseed(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["e","p","choice","at"], [0,1]);
    try {
      R.alias(R.slot($, "s"), R.child(R.child(R.slot($, "p"), "clbpara"), "elevator"));
      if (R.bool((R.bool((R.bool(R.at($.s, "in")) || R.bool(!R.eq(R.at($.s, "floor"), (-R.num(8)), true)))) || R.bool(!R.eq(R.at($.p, "pls"), c.f.elevator_pls((-R.num(8))), true))))) {
        throw c.create("RuntimeException", ["⟪008290⟫"]);
      }
      $.questions = R.copy(c.f.elevator_questions());
      $.step = R.int((R.lookup($.s, "riddle_step", true) ?? 0));
      if (R.bool((R.cmp($.step, 3) >= 0))) {
        throw c.create("RuntimeException", ["⟪008291⟫"]);
      }
      if (R.bool(!R.bool(c.f.preg_match("/^[0-3]$/", R.str($.choice))))) {
        throw c.create("RuntimeException", ["⟪008253⟫"]);
      }
      if (R.bool(R.eq(R.int($.choice), R.at(R.at($.questions, $.step), 2), true))) {
        R.child(R.slot($, "s"), "riddle_correct").value = R.add((R.lookup($.s, "riddle_correct", true) ?? 0), 1);
        c.f.elevator_personal(R.slot($, "p"), event("dreamReply"+$.step));
      } else {
        c.f.elevator_personal(R.slot($, "p"), event("dreamMiss"));
      }
      R.child(R.slot($, "s"), "riddle_step").value = R.add($.step, 1);
      if (R.bool(R.eq(R.at($.s, "riddle_step"), 3, true))) {
        c.f.elevator_personal(R.slot($, "p"), event("dreamFinish"));
        if (R.bool(R.eq((R.lookup($.s, "riddle_correct", true) ?? 0), 3, true))) {
          R.child(R.slot($, "s"), "dictionary").value = true;
          R.child(R.slot($, "s"), "perfect_riddle").value = true;
          c.f.elevator_give(R.slot($, "p"), R.dict(["itm", "⟦i02588⟧", "itmk", "X", "itme", 1, "itms", 1, "itmsk", "", "itmpara", R.dict(["elevator_dictionary", true])]));
        }
      }
      return null;
    } finally { R.release($); }
  });
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  return 1;
}
