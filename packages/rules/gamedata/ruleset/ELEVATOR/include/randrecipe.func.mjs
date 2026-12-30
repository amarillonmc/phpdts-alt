// BUFFALO · gamedata/ruleset/ELEVATOR/include/randrecipe.func.php · f9b507c
import * as R from "../../../../../engine/values.mjs"

export default function run(c, $) {
  c.declare("rr_generate_recipe", function rule_rr_generate_recipe(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["itmk"]);
    if (_args.length <= 0) $.itmk = "";
    if (R.bool(R.eq($.itmk, "", true))) {
      $.itmk = R.copy(c.f.rr_pick(R.list(["WP", "WK", "WC", "WG", "WD", "WF", "WP", "WK", "WC", "WG", "WD", "WF", "DB", "DH", "DA", "DF", "A", "HH", "HS", "HB"])));
    }
    $.names = c.table("ELEVATOR/extra/randrecipe.func","names");
    if (R.bool(!R.bool((R.lookup($.names, $.itmk) != null)))) {
      $.itmk = "WP";
    }
    $.food = R.eq(R.at($.itmk, 0), "H", true);
    $.accessory = R.eq($.itmk, "A", true);
    $.r = R.dict([
      "result", R.dict([
        "itm", "",
        "itmk", R.copy($.itmk),
        "itme", R.copy((R.bool($.accessory) ? 1 : c.f.mt_rand((R.bool($.food) ? 90 : 160), (R.bool($.food) ? 180 : 320)))),
        "itms", R.copy((R.bool($.accessory) ? 1 : c.f.mt_rand((R.bool($.food) ? 20 : 30), (R.bool($.food) ? 40 : 60)))),
        "itmsk", R.copy((R.bool($.food) ? "" : c.f.rr_gen_itmsk(8, $.itmk))),
        "itmpara", R.record()
      ]),
      "extra", R.record()
    ]);
    if (R.bool((R.bool(R.eq($.itmk, "WD", true)) && R.bool((R.cmp(c.f.mt_rand(0, 99), 30) > 0))))) {
      R.modify(R.child(R.child(R.slot($, "r"), "result"), "itmsk"), ".", "d");
    }
    $.main = R.copy(c.f.mt_rand(1, 2));
    $.sub = R.copy((R.bool($.accessory) ? 0 : c.f.mt_rand(0, 2)));
    $.extra = R.copy((R.bool($.accessory) ? c.f.mt_rand(1, 3) : c.f.mt_rand(0, 2)));
    $.count = R.copy(c.f.max(2, c.f.min(5, R.add(R.add($.main, $.sub), $.extra))));
    $.junk = R.list(["⟦i02991⟧", "⟦i03016⟧", "⟦i03038⟧", "⟦i03027⟧", "⟦i03056⟧", "⟦i03095⟧"]);
    _loop1: for (($.i = 1); R.bool(((R.cmp($.i, $.count) <= 0))); R.increment(R.slot($, "i"), 1, true)) {
      c.tick();
      if (R.bool((R.cmp($.i, $.main) <= 0))) {
        $.s = R.dict(["kind", R.copy((R.bool($.food) ? "H" : (R.bool(R.eq(R.at($.itmk, 0), "D", true)) ? "D" : "W"))), "count", 1, "role", "main"]);
      } else {
        $.s = R.dict([
          "name", R.copy(c.f.rr_pick($.junk)),
          "count", 1,
          "role", R.copy((R.bool((R.cmp($.i, R.add($.main, $.sub)) <= 0)) ? "sub" : (R.bool($.accessory) ? "itmsk" : c.f.rr_pick((R.bool($.food) ? R.list(["itme", "itms"]) : R.list(["itme", "itms", "itmsk"]))))))
        ]);
      }
      if (R.bool(R.eq(R.at($.s, "role"), "itme", true))) {
        R.child(R.child(R.slot($, "r"), "result"), "itme").value = R.copy((R.bool(c.f.mt_rand(0, 1)) ? R.add(R.at(R.at($.r, "result"), "itme"), 30) : R.int(c.f.round((R.num(R.at(R.at($.r, "result"), "itme")) * R.num(1.2))))));
      }
      if (R.bool(R.eq(R.at($.s, "role"), "itms", true))) {
        R.child(R.child(R.slot($, "r"), "result"), "itms").value = R.copy((R.bool(c.f.mt_rand(0, 1)) ? R.add(R.at(R.at($.r, "result"), "itms"), 8) : R.int(c.f.round((R.num(R.at(R.at($.r, "result"), "itms")) * R.num(1.2))))));
        if (R.bool((R.bool(!R.bool($.food)) && R.bool((R.cmp(c.f.mt_rand(1, 100), 10) <= 0))))) {
          $.s = R.dict(["kind", "W", "upgrade", 5, "count", 1, "role", "itms"]);
          $.infinite = true;
        }
      }
      if (R.bool((R.bool(R.eq(R.at($.s, "role"), "itmsk", true)) && R.bool(!R.bool($.food))))) {
        R.modify(R.child(R.child(R.slot($, "r"), "result"), "itmsk"), ".", c.f.rr_gen_itmsk(5, $.itmk));
      }
      R.child(R.slot($, "r"), (R.str("stuff") + R.str($.i))).value = R.copy($.s);
    }
    $.bonus = R.copy((R.bool(R.eq($.count, 5, true)) ? 1.5 : (R.bool(R.eq($.count, 4, true)) ? 1.2 : 1)));
    R.child(R.child(R.slot($, "r"), "result"), "itme").value = R.int(c.f.round((R.num(R.at(R.at($.r, "result"), "itme")) * R.num($.bonus))));
    R.child(R.child(R.slot($, "r"), "result"), "itms").value = R.int(c.f.round((R.num(R.at(R.at($.r, "result"), "itms")) * R.num($.bonus))));
    if (R.bool((R.bool(R.eq(R.at($.itmk, 0), "D", true)) && R.bool((R.cmp(R.at(R.at($.r, "result"), "itme"), (R.num(10) * R.num(R.at(R.at($.r, "result"), "itms")))) > 0))))) {
      R.child(R.child(R.slot($, "r"), "result"), "itms").value = R.copy(c.f.mt_rand(R.at(R.at($.r, "result"), "itms"), R.int(c.f.ceil(R.arithmetic(R.at(R.at($.r, "result"), "itme"), "/", 10)))));
    }
    if (R.bool(!R.bool(!R.bool($.infinite)))) {
      R.child(R.child(R.slot($, "r"), "result"), "itms").value = "∞";
    }
    R.child(R.child(R.slot($, "r"), "result"), "itmsk").value = R.copy(c.f.implode("", c.f.array_unique(c.f.str_split(R.at(R.at($.r, "result"), "itmsk")))));
    R.child(R.child(R.slot($, "r"), "result"), "itm").value = (R.str((R.str((R.str("「") + R.str(c.f.rr_pick(R.list(["⟪008773⟫", "⟪008774⟫", "⟪008775⟫", "⟪008776⟫", "⟪008777⟫"]))))) + R.str(R.at($.names, $.itmk)))) + R.str("」"));
    $.traits = R.copy(c.f.elevator_equipment_skill_pool());
    if (R.bool((R.bool((R.bool(!R.bool($.food)) && R.bool($.traits))) && R.bool((R.cmp(c.f.mt_rand(1, 100), c.f.elevator_config("recipe_skill_rate")) <= 0))))) {
      $.trait = R.copy(c.f.rr_pick($.traits));
      R.child(R.child(R.child(R.slot($, "r"), "result"), "itmpara"), "elevator_skill").value = R.copy($.trait);
      R.modify(R.child(R.child(R.slot($, "r"), "result"), "itm"), ".", (R.str(" · ") + R.str(R.at(R.at(c.f.elevator_skill_definitions(), R.int(c.f.substr($.trait, 3))), 0))));
    }
    $.learn = (R.cmp(c.f.mt_rand(1, 100), 70) <= 0);
    R.child(R.slot($, "r"), "extra").value = R.dict(["materials", R.copy($.count), "learnable", R.copy($.learn), "consume_recipe", !R.bool($.learn)]);
    return $.r;
    return null;
  });
  c.declare("rr_create_recipes", function rule_rr_create_recipes(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["num"]);
    if (_args.length <= 0) $.num = 30;
    try {
      R.alias(R.slot($, "gamevars"), R.slot(c.globals, "gamevars"));
      R.child(R.slot($, "gamevars"), "rr_recipes").value = R.record();
      _loop2: for (($.i = 1); R.bool(((R.cmp($.i, c.f.max(1, c.f.min(30, R.int($.num)))) <= 0))); R.increment(R.slot($, "i"), 1, true)) {
        c.tick();
        R.child(R.child(R.slot($, "gamevars"), "rr_recipes"), R.add(300, $.i)).value = R.copy(c.f.rr_generate_recipe());
      }
      return R.at($.gamevars, "rr_recipes");
      return null;
    } finally { R.release($); }
  });
  c.declare("rr_get_recipe", function rule_rr_get_recipe(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["key"]);
    try {
      R.alias(R.slot($, "gamevars"), R.slot(c.globals, "gamevars"));
      return (R.lookup(R.lookup($.gamevars, "rr_recipes", true), R.int($.key), true) ?? null);
      return null;
    } finally { R.release($); }
  });
  c.declare("rr_blueprint_item", function rule_rr_blueprint_item(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["key","floor"]);
    if (_args.length <= 1) $.floor = 1;
    try {
      R.alias(R.slot($, "gamevars"), R.slot(c.globals, "gamevars"));
      $.r = R.copy(c.f.rr_get_recipe($.key));
      return R.dict([
        "itm", (R.str((R.bool((R.cmp($.floor, 0) < 0)) ? "⟪008778⟫" : "⟪008779⟫")) + R.str((R.bool($.r) ? R.at(R.at($.r, "result"), "itm") : "⟪008780⟫"))),
        "itmk", "R",
        "itme", 1,
        "itms", 1,
        "itmsk", R.str($.key),
        "itmpara", R.dict(["elevator_round", R.copy((R.lookup(R.lookup($.gamevars, "elevator", true), "round", true) ?? ""))])
      ]);
      return null;
    } finally { R.release($); }
  });
  c.declare("elevator_slot", function rule_elevator_slot(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["p","slot"]);
    $.r = R.record();
    const _loop3Source = R.list(["itm", "itmk", "itme", "itms", "itmsk", "itmpara"]);
    _loop3: for (const _loop3Key of R.keys(_loop3Source)) {
      c.tick();
      $.k = R.copy(_loop3Source[_loop3Key]);
      R.child(R.slot($, "r"), $.k).value = R.copy((R.lookup($.p, (R.str($.k) + R.str($.slot)), true) ?? (R.bool((R.bool(R.eq($.k, "itme", true)) || R.bool(R.eq($.k, "itms", true)))) ? 0 : "")));
    }
    R.child(R.slot($, "r"), "itmpara").value = R.copy(c.f.elevator_decode(R.at($.r, "itmpara")));
    return $.r;
    return null;
  });
  c.declare("elevator_set_slot", function rule_elevator_set_slot(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["p","slot","item"], [0]);
    if (_args.length <= 2) $.item = R.record();
    try {
      const _loop4Source = R.list(["itm", "itmk", "itme", "itms", "itmsk", "itmpara"]);
      _loop4: for (const _loop4Key of R.keys(_loop4Source)) {
        c.tick();
        $.k = R.copy(_loop4Source[_loop4Key]);
        R.child(R.slot($, "p"), (R.str($.k) + R.str($.slot))).value = R.copy((R.lookup($.item, $.k, true) ?? (R.bool((R.bool(R.eq($.k, "itme", true)) || R.bool(R.eq($.k, "itms", true)))) ? 0 : "")));
      }
      return null;
    } finally { R.release($); }
  });
  c.declare("elevator_consume", function rule_elevator_consume(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["p","slot","count"], [0]);
    if (_args.length <= 2) $.count = 1;
    try {
      if (R.bool(R.eq((R.lookup($.p, (R.str("itms") + R.str($.slot)), true) ?? 0), "∞", true))) {
        throw c.create("RuntimeException", ["⟪008781⟫"]);
      }
      if (R.bool((R.cmp((R.lookup($.p, (R.str("itms") + R.str($.slot)), true) ?? 0), $.count) < 0))) {
        throw c.create("RuntimeException", ["⟪008782⟫"]);
      }
      R.modify(R.child(R.slot($, "p"), (R.str("itms") + R.str($.slot))), "-", $.count);
      if (R.bool(!R.bool(R.at($.p, (R.str("itms") + R.str($.slot)))))) {
        c.f.elevator_set_slot(R.slot($, "p"), $.slot);
      }
      return null;
    } finally { R.release($); }
  });
  c.declare("elevator_give", function rule_elevator_give(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["p","item"], [0]);
    try {
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      if (R.bool(!R.bool(!R.bool(R.lookup($.p, "itms0"))))) {
        if (R.bool((R.cmp(c.f.count(R.at(R.at(R.at($.p, "clbpara"), "elevator"), "pending")), 6) < 0))) {
          R.child(R.child(R.child(R.child(R.slot($, "p"), "clbpara"), "elevator"), "pending")).value = R.copy($.item);
        } else {
          c.f.elevator_ground($.item, R.at($.p, "pls"));
          c.f.elevator_personal(R.slot($, "p"), "⟪008783⟫");
        }
        return null;
      }
      c.f.elevator_set_slot(R.slot($, "p"), 0, $.item);
      if (R.bool(c.f.function_exists("itemget"))) {
        c.f.itemget(R.slot($, "p"));
      } else {
        _loop5: for (($.slot = 1); R.bool(((R.cmp($.slot, 6) <= 0))); R.increment(R.slot($, "slot"), 1, true)) {
          c.tick();
          if (R.bool(!R.bool(R.lookup($.p, (R.str("itms") + R.str($.slot)))))) {
            c.f.elevator_set_slot(R.slot($, "p"), $.slot, $.item);
            c.f.elevator_set_slot(R.slot($, "p"), 0);
            break _loop5;
          }
        }
      }
      return null;
    } finally { R.release($); }
  });
  c.declare("elevator_slot_token", function rule_elevator_slot_token(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["p","slot"]);
    return c.f.hash("sha256", c.f.json_encode(c.f.elevator_slot($.p, $.slot), c.constant("JSON_UNESCAPED_UNICODE")));
    return null;
  });
  c.declare("rr_materials", function rule_rr_materials(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["p","recipe","blueprint"]);
    if (_args.length <= 2) $.blueprint = (-R.num(1));
    $.requirements = R.record();
    _loop6: for (($.i = 1); R.bool(((R.cmp($.i, 5) <= 0))); R.increment(R.slot($, "i"), 1, true)) {
      c.tick();
      if (R.bool((R.lookup($.recipe, (R.str("stuff") + R.str($.i))) != null))) {
        R.child(R.slot($, "requirements")).value = R.copy(R.at($.recipe, (R.str("stuff") + R.str($.i))));
      }
    }
    c.f.usort(R.slot($, "requirements"), function rule_closure_gamedata_ruleset_ELEVATOR_include_randrecipe_func_php_89(..._args) {
      const $ = R.bindArgs(R.scope(), _args, ["a","b"]);
      return (R.num(R.int((R.bool((R.lookup($.b, "name") != null)) || R.bool((R.lookup($.b, "upgrade") != null))))) - R.num(R.int((R.bool((R.lookup($.a, "name") != null)) || R.bool((R.lookup($.a, "upgrade") != null))))));
      return null;
    });
    $.used = R.record();
    const _loop7Source = $.requirements;
    _loop7: for (const _loop7Key of R.keys(_loop7Source)) {
      c.tick();
      $.s = R.copy(_loop7Source[_loop7Key]);
      $.left = R.copy(R.at($.s, "count"));
      _loop8: for (($.slot = 1); R.bool(((R.bool((R.cmp($.slot, 6) <= 0)) && R.bool((R.cmp($.left, 0) > 0))))); R.increment(R.slot($, "slot"), 1, true)) {
        c.tick();
        $.item = R.copy(c.f.elevator_slot($.p, $.slot));
        if (R.bool((R.bool(R.eq($.slot, $.blueprint, true)) || R.bool(!R.bool(R.at($.item, "itms")))))) {
          continue _loop8;
        }
        if (R.bool((R.bool((R.lookup($.s, "name") != null)) && R.bool(!R.eq(R.at($.item, "itm"), R.at($.s, "name"), true))))) {
          continue _loop8;
        }
        if (R.bool((R.bool((R.lookup($.s, "upgrade") != null)) && R.bool(R.eq((R.int($.item.itmpara?.el_upgrade)===R.int($.s.upgrade)?0:false), false, true))))) {
          continue _loop8;
        }
        if (R.bool((R.bool((R.lookup($.s, "kind") != null)) && R.bool(!R.eq(c.f.strpos(R.at($.item, "itmk"), R.at($.s, "kind")), 0, true))))) {
          continue _loop8;
        }
        $.equipment = (R.bool(c.f.in_array(c.f.substr(R.at($.item, "itmk"), 0, 1), R.list(["W", "D", "A"]), true)) && R.bool(!R.bool(c.f.preg_match("/^W[CDF]/", R.at($.item, "itmk")))));
        if (R.bool((R.bool(!R.bool($.equipment)) && R.bool(R.eq(R.at($.item, "itms"), "∞", true))))) {
          continue _loop8;
        }
        $.available = (R.num((R.bool($.equipment) ? 1 : R.int(R.at($.item, "itms")))) - R.num((R.lookup($.used, $.slot, true) ?? 0)));
        $.take = R.copy(c.f.min($.left, c.f.max(0, $.available)));
        R.child(R.slot($, "used"), $.slot).value = R.add((R.lookup($.used, $.slot, true) ?? 0), $.take);
        R.modify(R.slot($, "left"), "-", $.take);
      }
      if (R.bool($.left)) {
        return false;
      }
    }
    return c.f.array_filter($.used);
    return null;
  });
  c.declare("rr_craft", function rule_rr_craft(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["p","key","slot","token","e"], [0]);
    try {
      if (R.bool(!R.bool(!R.bool(R.lookup($.p, "itms0"))))) {
        throw c.create("RuntimeException", ["⟪008784⟫"]);
      }
      $.r = R.copy(c.f.rr_get_recipe($.key));
      if (R.bool(!R.bool($.r))) {
        throw c.create("RuntimeException", ["⟪008785⟫"]);
      }
      $.learned = (R.bool(!R.bool(!R.bool(R.lookup(R.lookup(R.lookup($.p, "clbpara", true), "rr_learned", true), $.key)))) && R.bool(R.eq((R.lookup(R.lookup($.p, "clbpara", true), "rr_learned_round", true) ?? ""), R.at($.e, "round"), true)));
      if (R.bool(!R.bool($.learned))) {
        if (R.bool((R.bool((R.cmp($.slot, 0) < 0)) || R.bool((R.cmp($.slot, 6) > 0))))) {
          throw c.create("RuntimeException", ["⟪008786⟫"]);
        }
        $.item = R.copy(c.f.elevator_slot($.p, $.slot));
        if (R.bool((R.bool((R.bool((R.bool(!R.eq(R.at($.item, "itmk"), "R", true)) || R.bool(!R.eq(R.str(R.at($.item, "itmsk")), R.str($.key), true)))) || R.bool(!R.eq((R.lookup(R.lookup($.item, "itmpara", true), "elevator_round", true) ?? ""), R.at($.e, "round"), true)))) || R.bool(!R.bool(c.f.hash_equals(c.f.elevator_slot_token($.p, $.slot), $.token)))))) {
          throw c.create("RuntimeException", ["⟪008787⟫"]);
        }
      }
      $.used = R.copy(c.f.rr_materials($.p, $.r, (R.bool($.learned) ? (-R.num(1)) : $.slot)));
      if (R.bool(R.eq($.used, false, true))) {
        throw c.create("RuntimeException", ["⟪008788⟫"]);
      }
      const _loop9Source = $.used;
      _loop9: for (const _loop9Key of R.keys(_loop9Source)) {
        c.tick();
        $.s = _loop9Key;
        $.n = R.copy(_loop9Source[_loop9Key]);
        if (R.bool((R.bool(c.f.in_array(c.f.substr(R.at($.p, (R.str("itmk") + R.str($.s))), 0, 1), R.list(["W", "D", "A"]), true)) && R.bool(!R.bool(c.f.preg_match("/^W[CDF]/", R.at($.p, (R.str("itmk") + R.str($.s))))))))) {
          c.f.elevator_set_slot(R.slot($, "p"), $.s);
        } else {
          c.f.elevator_consume(R.slot($, "p"), $.s, $.n);
        }
      }
      if (R.bool((R.bool(!R.bool($.learned)) && R.bool(R.at(R.at($.r, "extra"), "consume_recipe"))))) {
        c.f.elevator_consume(R.slot($, "p"), $.slot);
      }
      if (R.bool(R.at(R.at($.r, "extra"), "learnable"))) {
        R.child(R.child(R.child(R.slot($, "p"), "clbpara"), "rr_learned"), $.key).value = 1;
        R.child(R.child(R.slot($, "p"), "clbpara"), "rr_learned_round").value = R.copy(R.at($.e, "round"));
        c.f.elevator_personal(R.slot($, "p"), "⟪008789⟫");
      }
      c.f.elevator_give(R.slot($, "p"), R.at($.r, "result"));
      return null;
    } finally { R.release($); }
  });
  c.declare("elevator_relic", function rule_elevator_relic(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["floor","round"]);
    return R.dict([
      "itm", R.copy((R.bool((R.cmp($.floor, 0) > 0)) ? "⟦i03271⟧" : "⟦i03272⟧")),
      "itmk", "ER",
      "itme", 1,
      "itms", 1,
      "itmsk", "",
      "itmpara", R.dict(["elevator_round", R.copy($.round), "rr_floor", R.copy($.floor), "rr_uid", R.copy(c.f.bin2hex(c.f.random_bytes(8)))])
    ]);
    return null;
  });
  c.declare("elevator_reward_pool", function rule_elevator_reward_pool(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["floor","e"]);
    try {
      R.alias(R.slot($, "gamevars"), R.slot(c.globals, "gamevars"));
      $.pool = R.record();
      $.data = R.copy(c.f.elevator_floor_read($.floor));
      $.themes = R.record();
      const _loop10Source = (R.lookup($.data, "tpls", true) ?? (R.lookup(R.lookup(R.lookup($.e, "plan", true), $.floor, true), "tpls", true) ?? R.record()));
      _loop10: for (const _loop10Key of R.keys(_loop10Source)) {
        c.tick();
        $.tpl = R.copy(_loop10Source[_loop10Key]);
        R.child(R.slot($, "themes")).value = R.int(c.f.floor(R.arithmetic($.tpl, "/", 100)));
      }
      if (R.bool(!R.bool($.themes))) {
        $.themes = R.list([R.copy((R.bool((R.cmp($.floor, 0) < 0)) ? 8 : 7))]);
      }
      const _loop11Source = c.f.elevator_catalog();
      _loop11: for (const _loop11Key of R.keys(_loop11Source)) {
        c.tick();
        $.id = _loop11Key;
        $.s = R.copy(_loop11Source[_loop11Key]);
        if (R.bool((R.bool(!R.bool(R.at($.s, "unique"))) && R.bool((R.bool(c.f.in_array(R.at($.s, "pool"), $.themes, true)) || R.bool(c.f.in_array(R.at($.s, "kind"), R.list(["HH", "HS", "HB"]), true))))))) {
          R.child(R.slot($, "pool")).value = R.copy(c.f.elevator_item($.id, R.at($.e, "round")));
        }
      }
      const _loop12Source = c.f.elevator_round_skill_pool();
      _loop12: for (const _loop12Key of R.keys(_loop12Source)) {
        c.tick();
        $.skill = R.copy(_loop12Source[_loop12Key]);
        R.child(R.slot($, "pool")).value = R.copy(c.f.elevator_skill_book($.skill));
      }
      R.child(R.slot($, "pool")).value = R.dict(["itm", "⟦i02598⟧", "itmk", "VV", "itme", 60, "itms", 1, "itmsk", "", "itmpara", R.record()]);
      return $.pool;
      return null;
    } finally { R.release($); }
  });
  c.declare("elevator_open_relic", function rule_elevator_open_relic(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["p","slot","e"], [0]);
    try {
      $.item = R.copy(c.f.elevator_slot($.p, $.slot));
      if (R.bool((R.bool(!R.eq(R.at($.item, "itmk"), "ER", true)) || R.bool(!R.eq((R.lookup(R.lookup($.item, "itmpara", true), "elevator_round", true) ?? ""), R.at($.e, "round"), true))))) {
        throw c.create("RuntimeException", ["⟪008792⟫"]);
      }
      if (R.bool(!R.bool(R.lookup(R.lookup($.item, "itmpara", true), "rr_choices")))) {
        R.alias(R.slot($, "gamevars"), R.slot(c.globals, "gamevars"));
        $.floor = R.int(R.at(R.at($.item, "itmpara"), "rr_floor"));
        $.depth = R.copy(c.f.max(0, R.int(c.f.floor(R.arithmetic((R.num(c.f.abs($.floor)) - R.num(7)), "/", 3)))));
        $.pool = R.copy(c.f.elevator_reward_pool($.floor, $.e));
        $.choices = R.record();
        _loop13: while (R.bool((R.bool($.pool) && R.bool((R.cmp(c.f.count($.choices), 6) < 0))))) {
          c.tick();
          $.weights = R.record();
          $.total = 0;
          const _loop14Source = $.pool;
          _loop14: for (const _loop14Key of R.keys(_loop14Source)) {
            c.tick();
            $.i = _loop14Key;
            $.reward = R.copy(_loop14Source[_loop14Key]);
            $.weight = R.copy((R.bool(R.eq(R.at(R.at($.reward, "itmk"), 0), "H", true)) ? 1 : 2));
            if (R.bool((R.bool((R.cmp(R.at($.reward, "itme"), 100) >= 0)) || R.bool(R.eq(R.at($.reward, "itmk"), "VS", true))))) {
              R.modify(R.slot($, "weight"), "+", c.f.min(6, $.depth));
            }
            R.modify(R.slot($, "total"), "+", $.weight);
            R.child(R.slot($, "weights"), $.i).value = R.copy($.total);
          }
          $.roll = R.copy(c.f.mt_rand(1, $.total));
          const _loop15Source = $.weights;
          _loop15: for (const _loop15Key of R.keys(_loop15Source)) {
            c.tick();
            $.i = _loop15Key;
            $.end = R.copy(_loop15Source[_loop15Key]);
            if (R.bool((R.cmp($.roll, $.end) <= 0))) {
              R.child(R.slot($, "choices")).value = R.copy(R.at($.pool, $.i));
              R.remove($.pool, $.i);
              break _loop15;
            }
          }
        }
        if (R.bool((R.cmp(c.f.mt_rand(1, 100), c.f.min(60, R.add(10, (R.num($.depth) * R.num(5))))) <= 0))) {
          R.child(R.slot($, "choices"), 5).value = R.copy(c.f.rr_blueprint_item(c.f.array_rand(R.at($.gamevars, "rr_recipes")), $.floor));
        }
        R.child(R.child(R.slot($, "item"), "itmpara"), "rr_choices").value = R.copy($.choices);
        c.f.elevator_set_slot(R.slot($, "p"), $.slot, $.item);
      }
      R.child(R.child(R.child(R.slot($, "p"), "clbpara"), "elevator"), "view").value = R.dict(["kind", "relic", "slot", R.copy($.slot)]);
      return null;
    } finally { R.release($); }
  });
  c.declare("elevator_choose_relic", function rule_elevator_choose_relic(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["p","slot","choice","token","e"], [0]);
    try {
      $.item = R.copy(c.f.elevator_slot($.p, $.slot));
      if (R.bool((R.bool((R.bool((R.bool(!R.eq(R.at($.item, "itmk"), "ER", true)) || R.bool(!R.eq((R.lookup(R.lookup($.item, "itmpara", true), "elevator_round", true) ?? ""), R.at($.e, "round"), true)))) || R.bool(!R.bool(c.f.hash_equals(c.f.elevator_slot_token($.p, $.slot), $.token))))) || R.bool(!R.bool((R.lookup(R.lookup(R.lookup($.item, "itmpara", true), "rr_choices", true), $.choice) != null)))))) {
        throw c.create("RuntimeException", ["⟪008793⟫"]);
      }
      if (R.bool((R.bool(!R.bool(!R.bool(R.lookup($.p, "itms0")))) && R.bool(!R.eq($.slot, 0, true))))) {
        throw c.create("RuntimeException", ["⟪008484⟫"]);
      }
      $.reward = R.copy(R.at(R.at(R.at($.item, "itmpara"), "rr_choices"), $.choice));
      c.f.elevator_consume(R.slot($, "p"), $.slot);
      R.remove(R.at(R.at($.p, "clbpara"), "elevator"), "view");
      c.f.elevator_give(R.slot($, "p"), $.reward);
      return null;
    } finally { R.release($); }
  });
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  return 1;
}
