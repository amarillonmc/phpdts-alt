// BUFFALO · gamedata/ruleset/ELEVATOR/include/elevator.loot.php · f9b507c
import * as R from "../../../../../engine/values.mjs"

export default function run(c, $) {
  c.declare("elevator_loot_config", function rule_elevator_loot_config(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["pool","tier"]);
    $.themes = R.dict([1, "elevatorPool1", 2, "elevatorPool2", 3, "elevatorPool3", 4, "elevatorPool4", 5, "elevatorPool5", 6, "elevatorPool6", 7, "elevatorPool7", 8, "elevatorPool8"]);
    $.cfg = R.dict([
      "count", R.copy(R.at(R.list([R.list([1, 2]), R.list([2, 3]), R.list([2, 4])]), $.tier)),
      "weights", R.dict([
        "supply", 35,
        "theme", 45,
        "equipment", 12,
        "weapon", R.copy((R.bool($.tier) ? 18 : 6)),
        "blueprint", R.copy((R.bool($.tier) ? 3 : 1)),
        "relic", R.copy((R.bool(R.eq($.tier, 2, true)) ? 5 : 1)),
        "skill", R.copy((R.bool(R.eq($.tier, 2, true)) ? 5 : 1))
      ]),
      "theme", R.copy((R.lookup($.themes, $.pool, true) ?? "elevatorPool9"))
    ]);
    return c.f.array_replace_recursive($.cfg, (R.lookup(R.lookup(R.lookup(c.globals, "elevator_loot_config", true), $.pool, true), $.tier, true) ?? R.record()));
    return null;
  });
  c.declare("elevator_pool_loot", function rule_elevator_pool_loot(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["pool","tier","floor","enemy"]);
    if (_args.length <= 2) $.floor = 1;
    if (_args.length <= 3) $.enemy = false;
    try {
      R.alias(R.slot($, "gamevars"), R.slot(c.globals, "gamevars"));
      $.tier = R.copy(c.f.max(0, c.f.min(2, R.int($.tier))));
      $.cfg = R.copy(c.f.elevator_loot_config($.pool, $.tier));
      $.round = R.copy((R.lookup(R.lookup($.gamevars, "elevator", true), "round", true) ?? ""));
      $.buckets = R.record();
      const _loop1Source = c.f.elevator_catalog();
      _loop1: for (const _loop1Key of R.keys(_loop1Source)) {
        c.tick();
        $.id = _loop1Key;
        $.s = R.copy(_loop1Source[_loop1Key]);
        if (R.bool(R.at($.s, "unique"))) {
          continue _loop1;
        }
        if (R.bool(c.f.in_array(R.at($.s, "kind"), R.list(["HH", "HB", "HS"]), true))) {
          R.child(R.child(R.slot($, "buckets"), "supply")).value = R.copy($.id);
        }
        if (R.bool(R.eq(R.at($.s, "pool"), $.pool, true))) {
          R.child(R.child(R.slot($, "buckets"), "theme")).value = R.copy($.id);
          if (R.bool(c.objects.has(R.at($.s, "name"), $.cfg.theme))) {
            R.child(R.child(R.slot($, "buckets"), "theme")).value = R.copy($.id);
            R.child(R.child(R.slot($, "buckets"), "theme")).value = R.copy($.id);
          }
        }
        if (R.bool(c.f.preg_match("/^[DA]/", R.at($.s, "kind")))) {
          R.child(R.child(R.slot($, "buckets"), "equipment")).value = R.copy($.id);
        }
        if (R.bool(R.eq(c.f.strpos(R.at($.s, "kind"), "W"), 0, true))) {
          R.child(R.child(R.slot($, "buckets"), "weapon")).value = R.copy($.id);
        }
      }
      $.weights = R.copy(R.at($.cfg, "weights"));
      const _loop2Source = $.weights;
      _loop2: for (const _loop2Key of R.keys(_loop2Source)) {
        c.tick();
        $.cat = _loop2Key;
        $.weight = R.copy(_loop2Source[_loop2Key]);
        if (R.bool((R.bool(c.f.in_array($.cat, R.list(["supply", "theme", "equipment", "weapon"]), true)) && R.bool(!R.bool(R.lookup($.buckets, $.cat)))))) {
          R.remove($.weights, $.cat);
        }
      }
      if (R.bool(!R.bool(R.lookup($.gamevars, "rr_recipes")))) {
        R.remove($.weights, "blueprint");
      }
      if (R.bool((R.bool(!R.bool(c.f.function_exists("elevator_round_skill_pool"))) || R.bool(!R.bool(c.f.elevator_round_skill_pool()))))) {
        R.remove($.weights, "skill");
      }
      $.out = R.record();
      _loop3: for (($.i = 0), ($.n = R.copy(c.f.mt_rand(R.at(R.at($.cfg, "count"), 0), R.at(R.at($.cfg, "count"), 1)))); R.bool(((R.cmp($.i, $.n) < 0))); R.increment(R.slot($, "i"), 1, true)) {
        c.tick();
        $.roll = R.copy(c.f.mt_rand(1, c.f.array_sum($.weights)));
        $.cat = "supply";
        const _loop4Source = $.weights;
        _loop4: for (const _loop4Key of R.keys(_loop4Source)) {
          c.tick();
          $.key = _loop4Key;
          $.weight = R.copy(_loop4Source[_loop4Key]);
          R.modify(R.slot($, "roll"), "-", $.weight);
          if (R.bool((R.cmp($.roll, 0) <= 0))) {
            $.cat = R.copy($.key);
            break _loop4;
          }
        }
        if (R.bool(R.eq($.cat, "blueprint", true))) {
          R.child(R.slot($, "out")).value = R.copy(c.f.rr_blueprint_item(c.f.array_rand(R.at($.gamevars, "rr_recipes")), $.floor));
        } else if (R.bool(R.eq($.cat, "relic", true))) {
          R.child(R.slot($, "out")).value = R.copy(c.f.elevator_relic($.floor, $.round));
        } else if (R.bool(R.eq($.cat, "skill", true))) {
          R.child(R.slot($, "out")).value = R.copy(c.f.elevator_skill_book(c.f.rr_pick(c.f.elevator_round_skill_pool())));
        } else {
          $.item = R.copy(c.f.elevator_item(c.f.rr_pick(R.at($.buckets, $.cat)), $.round));
          if (R.bool(c.f.preg_match("/^[WDH]/", R.at($.item, "itmk")))) {
            R.child(R.slot($, "item"), "itme").value = R.int(c.f.round((R.num(R.at($.item, "itme")) * R.num(R.add(1, (R.num(.1) * R.num(c.f.floor(R.arithmetic(c.f.max(0, (R.num(c.f.abs($.floor)) - R.num(8))), "/", 3)))))))));
          }
          R.child(R.slot($, "out")).value = R.copy($.item);
        }
      }
      if (R.bool((R.bool($.enemy) && R.bool((R.bool((R.cmp(c.f.mt_rand(1, 100), c.f.elevator_config("armory_key_rate")) <= 0)) || R.bool((R.bool(R.eq($.pool, 4, true)) && R.bool((R.cmp(c.f.mt_rand(1, 100), c.f.elevator_config("armory_elite_key_bonus")) <= 0))))))))) {
        R.child(R.slot($, "out"), 0).value = R.copy(c.f.elevator_keycard());
      }
      return $.out;
      return null;
    } finally { R.release($); }
  });
  c.declare("elevator_npc_presets", function rule_elevator_npc_presets(..._args) {
    const $ = R.bindArgs(R.scope(), _args, []);
    $.normal = R.dict([1, "⟪008211⟫", 2, "⟪008212⟫", 3, "⟪008213⟫", 4, "⟪008006⟫", 5, "⟪008214⟫", 6, "⟪008215⟫", 7, "⟪008216⟫", 8, "⟪008217⟫"]);
    $.elite = R.dict([1, "⟪008218⟫", 2, "⟪008219⟫", 3, "⟪008220⟫", 4, "⟪008221⟫", 5, "⟪008222⟫", 6, "⟪008223⟫", 7, "⟪008224⟫", 8, "⟪008225⟫"]);
    $.result = R.record();
    const _loop5Source = $.normal;
    _loop5: for (const _loop5Key of R.keys(_loop5Source)) {
      c.tick();
      $.pool = _loop5Key;
      $.name = R.copy(_loop5Source[_loop5Key]);
      R.child(R.slot($, "result"), $.pool).value = R.dict(["normal", R.dict(["name", R.copy($.name), "icon", 0]), "elite", R.dict(["name", R.copy(R.at($.elite, $.pool)), "icon", R.copy($.pool)])]);
    }
    return c.f.array_replace_recursive($.result, (R.lookup(c.globals, "elevator_npc_presets", true) ?? R.record()));
    return null;
  });
  c.declare("elevator_elite_rules", function rule_elevator_elite_rules(..._args) {
    const $ = R.bindArgs(R.scope(), _args, []);
    return (R.lookup(c.globals, "elevator_elite_rules", true) ?? R.dict([
      "assault", R.dict(["name", "⟪008226⟫", "att", 1.3, "mhp", 1.2]),
      "guard", R.dict(["name", "⟪008227⟫", "def", 1.3, "mhp", 1.3]),
      "swift", R.dict(["name", "⟪008228⟫", "wepe", 1.2, "mhp", 1.2, "hit", 1.2]),
      "loot", R.dict(["name", "⟪008229⟫", "att", 1.1, "def", 1.1, "mhp", 1.1, "wepe", 1.1])
    ]));
    return null;
  });
  c.declare("elevator_floor_npc", function rule_elevator_floor_npc(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["floor","pool","elite","rule"]);
    if (_args.length <= 2) $.elite = false;
    if (_args.length <= 3) $.rule = "";
    $.rank = R.add(c.f.elevator_rank($.floor), (R.bool($.elite) ? 2 : 0));
    $.presets = R.copy(c.f.elevator_npc_presets());
    $.rules = R.copy(c.f.elevator_elite_rules());
    if (R.bool((R.bool($.elite) && R.bool(!R.bool((R.lookup($.rules, $.rule) != null)))))) {
      $.rule = R.copy(c.f.rr_pick(c.f.array_keys($.rules)));
    }
    $.tier = R.copy((R.bool($.elite) ? (R.bool(R.eq($.rule, "loot", true)) ? 2 : 1) : 0));
    $.npc = R.copy(c.f.rr_generate_npc($.rank, (R.bool((R.cmp($.floor, 0) < 0)) ? 25 : 0), (R.bool((R.cmp($.floor, 0) > 0)) ? 15 : 0), c.f.min(20, (R.num($.rank) * R.num(2))), $.pool, $.tier, $.floor));
    $.skin = R.copy(R.at(R.at($.presets, $.pool), (R.bool($.elite) ? "elite" : "normal")));
    R.child(R.slot($, "npc"), "name").value = R.copy(R.at($.skin, "name"));
    R.child(R.slot($, "npc"), "icon").value = R.copy(R.at($.skin, "icon"));
    R.modify(R.child(R.child(R.slot($, "npc"), "clbpara"), "elevator_npc"), "+", R.dict(["floor", R.copy($.floor), "pool", R.copy($.pool), "elite", R.copy($.elite), "rule", R.copy($.rule)]));
    if (R.bool($.elite)) {
      const _loop6Source = R.list(["att", "def", "mhp", "wepe"]);
      _loop6: for (const _loop6Key of R.keys(_loop6Source)) {
        c.tick();
        $.key = R.copy(_loop6Source[_loop6Key]);
        if (R.bool((R.lookup(R.lookup($.rules, $.rule, true), $.key) != null))) {
          R.child(R.slot($, "npc"), $.key).value = R.int(c.f.round((R.num(R.at($.npc, $.key)) * R.num(R.at(R.at($.rules, $.rule), $.key)))));
        }
      }
      R.child(R.slot($, "npc"), "mhp").value = R.copy(c.f.min(R.at($.npc, "mhp"), R.int(c.f.round((R.num(8000) * R.num(R.add(1, (R.num(c.f.max(0, (R.num($.rank) - R.num(20)))) * R.num(.12)))))))));
      R.child(R.slot($, "npc"), "hp").value = R.copy(R.at($.npc, "mhp"));
      R.modify(R.child(R.slot($, "npc"), "name"), ".", (R.str(" · ") + R.str(R.at(R.at($.rules, $.rule), "name"))));
      R.child(R.child(R.child(R.slot($, "npc"), "clbpara"), "elevator_npc"), "curses").value = R.copy((R.lookup(c.globals, "elevator_npc_curses", true) ?? R.record()));
    }
    return $.npc;
    return null;
  });
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  return 1;
}
