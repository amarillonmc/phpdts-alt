import {event} from "../../../engine/events.mjs"
// BUFFALO · include/game/fishing.func.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  c.declare("fishing_cfg", function rule_fishing_cfg(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["reload"]);
    if (_args.length <= 0) $.reload = false;
    try {
      R.alias(R.slot($, "base"), c.localStatic("fishing_cfg", "base", () => null));
      if (R.bool((R.bool(R.eq($.base, null, true)) || R.bool($.reload)))) {
        c.include((R.str(c.constant("GAME_ROOT")) + R.str("./gamedata/cache/fishing.php")), $, false, false);
        $.base = R.copy(R.compact($, Object.keys($)));
        R.remove($.base, "reload");
        R.remove($.base, "base");
      }
      $.cfg = R.copy($.base);
      $.knobs = c.table("BUFFALO/game/fishing.func","knobs");
      const _loop1Source = $.knobs;
      _loop1: for (const _loop1Key of R.keys(_loop1Source)) {
        c.tick();
        $.k = R.copy(_loop1Source[_loop1Key]);
        if (R.bool((R.lookup(c.globals, $.k) != null))) {
          R.child(R.slot($, "cfg"), $.k).value = R.copy(R.at(c.globals, $.k));
        }
      }
      return $.cfg;
      return null;
    } finally { R.release($); }
  });
  c.declare("fishing_is_cookable_fish", function rule_fishing_is_cookable_fish(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["itm"]);
    $.cfg = R.copy(c.f.fishing_cfg());
    return c.f.in_array(R.str($.itm), R.at($.cfg, "fishing_cookable_fish"), true);
    return null;
  });
  c.declare("fishing_is_fish_food", function rule_fishing_is_fish_food(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["itm"]);
    $.cfg = R.copy(c.f.fishing_cfg());
    return c.f.in_array(R.str($.itm), R.at($.cfg, "fishing_edible_fish_foods"), true);
    return null;
  });
  c.declare("fishing_fishfolk_food_mult", function rule_fishing_fishfolk_food_mult(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data","itm"]);
    if (R.bool((R.bool(!R.bool(c.f.function_exists("race_is"))) || R.bool(!R.bool(c.f.race_is($.data, 4)))))) {
      return 1.0;
    }
    if (R.bool(!R.bool(c.f.fishing_is_fish_food($.itm)))) {
      return 1.0;
    }
    $.cfg = R.copy(c.f.fishing_cfg());
    return R.add(1.0, c.f.max(0.0, R.num(R.at($.cfg, "fishing_fishfolk_eat_bonus"))));
    return null;
  });
  c.declare("fishing_is_water_spot", function rule_fishing_is_water_spot(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["pls","pgroup"]);
    if (_args.length <= 1) $.pgroup = 0;
    $.cfg = R.copy(c.f.fishing_cfg());
    $.pls = R.int($.pls);
    $.pgroup = R.int($.pgroup);
    if (R.bool(R.eq($.pgroup, 3, true))) {
      return (R.lookup(R.lookup($.cfg, "fishing_bay_places", true), $.pls) != null);
    }
    if (R.bool(R.eq($.pgroup, 0, true))) {
      if (R.bool(R.eq($.pls, 34, true))) {
        return (R.bool(c.f.function_exists("ending_routes_enabled")) && R.bool(c.f.ending_routes_enabled()));
      }
      return (R.lookup(R.lookup($.cfg, "fishing_places", true), $.pls) != null);
    }
    return false;
    return null;
  });
  c.declare("fishing_rod_info", function rule_fishing_rod_info(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data"]);
    $.cfg = R.copy(c.f.fishing_cfg());
    $.default = R.dict([
      "has_rod", false,
      "name", "",
      "anywhere", false,
      "catch_add", 0,
      "rare_mult", 1.0,
      "double_rate", 0,
      "stat_rate", R.int(R.at($.cfg, "fishing_stat_chance")),
      "chaos_mult", 1.0,
      "straight_hook", 0
    ]);
    $.ara = R.copy((R.bool((R.lookup($.data, "ara") != null)) ? R.str(R.at($.data, "ara")) : ""));
    $.aras = R.copy((R.bool((R.lookup($.data, "aras") != null)) ? R.at($.data, "aras") : 0));
    $.arask = R.copy((R.bool((R.lookup($.data, "arask") != null)) ? R.str(R.at($.data, "arask")) : ""));
    if (R.bool((R.bool((R.bool(R.eq($.ara, "", true)) || R.bool(!R.bool($.aras)))) || R.bool(R.eq($.aras, "0", true))))) {
      return $.default;
    }
    $.anywhere = R.copy(c.f.in_array($.ara, R.at($.cfg, "fishing_anywhere_items"), true));
    if (R.bool(!R.bool($.anywhere))) {
      const _loop2Source = R.at($.cfg, "fishing_anywhere_items");
      _loop2: for (const _loop2Key of R.keys(_loop2Source)) {
        c.tick();
        $.aw_item = R.copy(_loop2Source[_loop2Key]);
        if (R.bool((R.bool(!R.eq($.aw_item, "", true)) && R.bool(!R.eq(c.objects.find($.ara,$.aw_item), false, true))))) {
          $.anywhere = true;
          break _loop2;
        }
      }
      if (R.bool((R.bool(!R.bool($.anywhere)) && R.bool(!R.eq(c.objects.position($.ara, "sageHook"), false, true))))) {
        $.anywhere = true;
      }
    }
    $.matched = null;
    if (R.bool((R.lookup(R.lookup($.cfg, "fishing_rods", true), $.ara) != null))) {
      $.matched = R.copy(R.at(R.at($.cfg, "fishing_rods"), $.ara));
    } else {
      const _loop3Source = R.at($.cfg, "fishing_rods");
      _loop3: for (const _loop3Key of R.keys(_loop3Source)) {
        c.tick();
        $.rod_key = _loop3Key;
        $.rod_val = R.copy(_loop3Source[_loop3Key]);
        if (R.bool(!R.eq(c.objects.find($.ara,$.rod_key), false, true))) {
          $.matched = R.copy($.rod_val);
          break _loop3;
        }
      }
    }
    if (R.bool(R.eq($.matched, null, true))) {
      if (R.bool(!R.eq(c.objects.position($.ara, "straightHook"), false, true))) {
        $.matched = R.copy(R.at(R.at($.cfg, "fishing_rods"), "⟦i02722⟧"));
      } else if (R.bool(!R.eq(c.objects.position($.ara, "trawl"), false, true))) {
        $.matched = R.copy(R.at(R.at($.cfg, "fishing_rods"), "⟦i02644⟧"));
      } else if (R.bool((R.bool(!R.eq(c.objects.position($.ara, "rod"), false, true)) || R.bool(!R.eq(c.objects.position($.ara, "fishingRod"), false, true))))) {
        $.matched = R.copy(R.at(R.at($.cfg, "fishing_rods"), "⟦i02719⟧"));
        if (R.bool(!R.eq(c.f.strpos($.arask, "z"), false, true))) {
          R.modify(R.child(R.slot($, "matched"), "rare_mult"), "+", 0.3);
        }
        if (R.bool(!R.eq(c.f.strpos($.arask, "Z"), false, true))) {
          R.modify(R.child(R.slot($, "matched"), "rare_mult"), "+", 0.5);
        }
      } else if (R.bool($.anywhere)) {
        $.matched = R.copy(R.at(R.at($.cfg, "fishing_rods"), "⟦i02719⟧"));
      }
    }
    if (R.bool(R.eq($.matched, null, true))) {
      return $.default;
    }
    return R.dict([
      "has_rod", true,
      "name", R.copy($.ara),
      "anywhere", R.copy($.anywhere),
      "catch_add", R.int(R.at($.matched, "catch_add")),
      "rare_mult", R.num(R.at($.matched, "rare_mult")),
      "double_rate", R.int(R.at($.matched, "double_rate")),
      "stat_rate", R.int(R.at($.matched, "stat_rate")),
      "chaos_mult", R.num(R.at($.matched, "chaos_mult")),
      "straight_hook", R.int(R.at($.matched, "straight_hook"))
    ]);
    return null;
  });
  c.declare("can_fishing", function rule_can_fishing(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["pls","data"]);
    if (_args.length <= 1) $.data = null;
    try {
      if (R.bool(R.eq($.data, null, true))) {
        R.alias(R.slot($, "pdata"), R.slot(c.globals, "pdata"));
        $.data = R.copy((R.bool((R.bool(($.pdata != null)) && R.bool(c.f.is_array($.pdata)))) ? $.pdata : R.dict(["pls", R.copy($.pls), "pgroup", 0])));
      }
      $.pgroup = R.copy((R.bool((R.lookup($.data, "pgroup") != null)) ? R.int(R.at($.data, "pgroup")) : 0));
      if (R.bool(c.f.fishing_is_water_spot($.pls, $.pgroup))) {
        return true;
      }
      $.rod = R.copy(c.f.fishing_rod_info($.data));
      if (R.bool(R.at($.rod, "anywhere"))) {
        return true;
      }
      $.cfg = R.copy(c.f.fishing_cfg());
      $.dry_mode = R.int(R.at($.cfg, "fishing_dryland_mode"));
      if (R.bool((R.cmp($.dry_mode, 2) >= 0))) {
        return true;
      }
      if (R.bool((R.bool(R.eq($.dry_mode, 1, true)) && R.bool(R.at($.rod, "has_rod"))))) {
        return true;
      }
      return false;
      return null;
    } finally { R.release($); }
  });
  c.declare("fishing_ensure_spot", function rule_fishing_ensure_spot(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["clbpara","pls","pgroup"], [0]);
    try {
      $.pls = R.int($.pls);
      $.pgroup = R.int($.pgroup);
      if (R.bool((R.bool((R.bool((R.bool(!R.bool(R.lookup($.clbpara, "fishing_spot"))) || R.bool(!R.bool(c.f.is_array(R.at($.clbpara, "fishing_spot")))))) || R.bool(!R.eq(R.int((R.lookup(R.lookup($.clbpara, "fishing_spot", true), "pls", true) ?? (-R.num(1)))), $.pls, true)))) || R.bool(!R.eq(R.int((R.lookup(R.lookup($.clbpara, "fishing_spot", true), "pgroup", true) ?? (-R.num(1)))), $.pgroup, true))))) {
        R.child(R.slot($, "clbpara"), "fishing_spot").value = R.dict(["pgroup", R.copy($.pgroup), "pls", R.copy($.pls), "count", 0, "warn_half", 0, "warn_empty", 0]);
      }
      return null;
    } finally { R.release($); }
  });
  c.declare("start_fishing", function rule_start_fishing(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data"], [0]);
    try {
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      R.alias(R.slot($, "mode"), R.slot(c.globals, "mode"));
      R.alias(R.slot($, "now"), R.slot(c.globals, "now"));
      R.alias(R.slot($, "hospitals"), R.slot(c.globals, "hospitals"));
      R.extract($, $.data, c.constant("EXTR_REFS"));
      $.clbpara = R.copy(c.f.get_clbpara($.clbpara));
      $.pgroup_i = R.copy((R.bool(($.pgroup != null)) ? R.int($.pgroup) : 0));
      if (R.bool(!R.bool(c.f.can_fishing($.pls, $.data)))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"yellow\">⟪020098⟫</span><br>");
        if (R.bool(!R.bool(c.f.in_array(R.int($.state), R.list([1, 2, 3]), true)))) {
          $.mode = "command";
        } else {
          $.mode = "rest";
        }
        return null;
      }
      if (R.bool(!R.bool(c.f.in_array(R.int($.state), R.list([1, 2, 3]), true)))) {
        $.state = R.copy((R.bool((R.bool((R.bool((R.bool(($.hospitals != null)) && R.bool(c.f.is_array($.hospitals)))) && R.bool(R.eq($.pgroup_i, 0, true)))) && R.bool(c.f.in_array(R.int($.pls), $.hospitals)))) ? 3 : 1));
        $.endtime = R.copy($.now);
      }
      c.f.fishing_ensure_spot(R.slot($, "clbpara"), $.pls, $.pgroup_i);
      R.child(R.slot($, "clbpara"), "fishing").value = R.dict(["start_time", R.copy($.now), "last_check_time", R.copy($.now), "caught_items", R.record()]);
      $.cfg = R.copy(c.f.fishing_cfg());
      $.rod = R.copy(c.f.fishing_rod_info($.data));
      $.is_water = R.copy(c.f.fishing_is_water_spot($.pls, $.pgroup_i));
      if (R.bool(!R.bool($.is_water))) {
        $.intro_key = R.copy((R.bool(R.at($.rod, "straight_hook")) ? "straight_dry" : "dryland"));
        R.modify(R.slot($, "log"), ".", (R.str(R.at(R.at($.cfg, "fishing_place_intro"), $.intro_key)) + R.str("<br>")));
      } else if (R.bool((R.lookup(R.lookup($.cfg, "fishing_place_intro", true), R.int($.pls)) != null))) {
        R.modify(R.slot($, "log"), ".", (R.str(R.at(R.at($.cfg, "fishing_place_intro"), R.int($.pls))) + R.str("<br>")));
      } else {
        R.modify(R.slot($, "log"), ".", "⟪020099⟫<br>");
      }
      $.rest_word = R.copy((R.bool(R.eq($.state, 1)) ? "⟪003482⟫" : (R.bool(R.eq($.state, 2)) ? "⟪001220⟫" : "⟪003483⟫")));
      R.modify(R.slot($,"log"),".",'<span class="clan">'+R.str(event("fishRest",{rest:$.rest_word,basket:"⟦i02645⟧"}))+'</span>'+"<br>");
      $.mode = "fishing";
      return null;
    } finally { R.release($); }
  });
  c.declare("end_fishing", function rule_end_fishing(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data"], [0]);
    try {
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      R.alias(R.slot($, "mode"), R.slot(c.globals, "mode"));
      R.extract($, $.data, c.constant("EXTR_REFS"));
      $.clbpara = R.copy(c.f.get_clbpara($.clbpara));
      if (R.bool(!R.bool(R.lookup($.clbpara, "fishing")))) {
        R.modify(R.slot($, "log"), ".", "⟪020102⟫<br>");
        $.mode = "command";
        return null;
      }
      c.f.check_fishing(R.slot($, "data"));
      $.caught_items = R.copy((R.bool((R.bool((R.lookup(R.lookup($.clbpara, "fishing", true), "caught_items") != null)) && R.bool(c.f.is_array(R.at(R.at($.clbpara, "fishing"), "caught_items"))))) ? R.at(R.at($.clbpara, "fishing"), "caught_items") : R.record()));
      $.count = R.copy(c.f.count($.caught_items));
      if (R.bool((R.cmp($.count, 0) > 0))) {
        $.summary_counts = R.record();
        const _loop4Source = $.caught_items;
        _loop4: for (const _loop4Key of R.keys(_loop4Source)) {
          c.tick();
          $.item = R.copy(_loop4Source[_loop4Key]);
          $.nm = R.copy(R.at($.item, "name"));
          $.qty = R.copy((R.bool(c.f.is_numeric(R.at($.item, "quantity"))) ? c.f.max(1, R.int(R.at($.item, "quantity"))) : 1));
          R.child(R.slot($, "summary_counts"), $.nm).value = R.add((R.bool((R.lookup($.summary_counts, $.nm) != null)) ? R.at($.summary_counts, $.nm) : 0), (R.bool(R.eq(R.at($.item, "quantity"), "∞", true)) ? 1 : $.qty));
        }
        R.modify(R.slot($,"log"),".",event("fishCount",{count:'<span class="yellow">'+R.str($.count)+'</span>'})+"<br>");
        const _loop5Source = $.summary_counts;
        _loop5: for (const _loop5Key of R.keys(_loop5Source)) {
          c.tick();
          $.nm = _loop5Key;
          $.cnt = R.copy(_loop5Source[_loop5Key]);
          R.modify(R.slot($, "log"), ".", (R.str((R.str((R.str((R.str("- <span class=\"yellow\">") + R.str($.nm))) + R.str("</span>"))) + R.str((R.bool((R.cmp($.cnt, 1) > 0)) ? (R.str(" ×") + R.str($.cnt)) : "")))) + R.str("<br>")));
        }
        c.f.create_fish_basket(R.slot($, "data"), $.caught_items);
      } else {
        R.modify(R.slot($, "log"), ".", "⟪020105⟫<br>");
      }
      if (R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.clbpara, "fishing", true), "stat_increases"))))) {
        $.stat_summary = R.record();
        const _loop6Source = R.at(R.at($.clbpara, "fishing"), "stat_increases");
        _loop6: for (const _loop6Key of R.keys(_loop6Source)) {
          c.tick();
          $.increase = R.copy(_loop6Source[_loop6Key]);
          $.t = R.copy(R.at($.increase, "type"));
          R.child(R.slot($, "stat_summary"), $.t).value = R.add((R.bool((R.lookup($.stat_summary, $.t) != null)) ? R.at($.stat_summary, $.t) : 0), R.int(R.at($.increase, "amount")));
        }
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020106⟫");
        $.parts = R.record();
        const _loop7Source = $.stat_summary;
        _loop7: for (const _loop7Key of R.keys(_loop7Source)) {
          c.tick();
          $.type = _loop7Key;
          $.amount = R.copy(_loop7Source[_loop7Key]);
          if (R.bool((R.cmp($.amount, 0) > 0))) {
            R.child(R.slot($, "parts")).value = (R.str((R.str($.type) + R.str(" +"))) + R.str($.amount));
          }
        }
        R.modify(R.slot($, "log"), ".", (R.str(c.f.implode(event("list"), $.parts)) + R.str("⟪025704⟫</span><br>")));
      }
      R.remove($.clbpara, "fishing");
      $.mode = "command";
      return null;
    } finally { R.release($); }
  });
  c.declare("fishing_player_has_equip_sk", function rule_fishing_player_has_equip_sk(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data","target_sk"]);
    $.slots = R.list([R.list(["weps", "wepsk"]), R.list(["arbs", "arbsk"]), R.list(["arhs", "arhsk"]), R.list(["aras", "arask"]), R.list(["arfs", "arfsk"]), R.list(["arts", "artsk"])]);
    const _loop8Source = $.slots;
    _loop8: for (const _loop8Key of R.keys(_loop8Source)) {
      c.tick();
      $.pair = R.copy(_loop8Source[_loop8Key]);
      $.s_key = R.copy(R.at($.pair, 0));
      $.sk_key = R.copy(R.at($.pair, 1));
      if (R.bool((R.bool((R.bool(!R.bool(!R.bool(R.lookup($.data, $.s_key)))) && R.bool(!R.eq(R.at($.data, $.s_key), "0", true)))) && R.bool(!R.bool(!R.bool(R.lookup($.data, $.sk_key))))))) {
        if (R.bool(c.f.function_exists("get_itmsk_array"))) {
          if (R.bool(c.f.in_array($.target_sk, c.f.get_itmsk_array(R.at($.data, $.sk_key)), true))) {
            return true;
          }
        } else if (R.bool(!R.eq(c.f.strpos(R.str(R.at($.data, $.sk_key)), $.target_sk), false, true))) {
          return true;
        }
      }
    }
    return false;
    return null;
  });
  c.declare("fishing_weighted_pick", function rule_fishing_weighted_pick(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["weights"]);
    $.total = 0;
    $.scaled = R.record();
    const _loop9Source = $.weights;
    _loop9: for (const _loop9Key of R.keys(_loop9Source)) {
      c.tick();
      $.key = _loop9Key;
      $.w = R.copy(_loop9Source[_loop9Key]);
      $.iw = R.copy(c.f.max(1, R.int(c.f.round((R.num($.w) * R.num(100))))));
      R.modify(R.slot($, "total"), "+", $.iw);
      R.child(R.slot($, "scaled")).value = R.list([R.copy($.total), R.copy($.key)]);
    }
    if (R.bool((R.cmp($.total, 0) <= 0))) {
      return null;
    }
    $.roll = R.copy(c.f.mt_rand(1, $.total));
    const _loop10Source = $.scaled;
    _loop10: for (const _loop10Key of R.keys(_loop10Source)) {
      c.tick();
      $.entry = R.copy(_loop10Source[_loop10Key]);
      if (R.bool((R.cmp($.roll, R.at($.entry, 0)) <= 0))) {
        return R.at($.entry, 1);
      }
    }
    return null;
    return null;
  });
  c.declare("fishing_draw_item", function rule_fishing_draw_item(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data","cfg","is_water","rod","is_fishfolk","time_period","seed_nums","fireseed_chirped"], [0,7]);
    try {
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      R.alias(R.slot($, "weather"), R.slot(c.globals, "weather"));
      $.pls = R.int(R.at($.data, "pls"));
      $.pgroup = R.copy((R.bool((R.lookup($.data, "pgroup") != null)) ? R.int(R.at($.data, "pgroup")) : 0));
      $.horizon = R.copy((R.bool((R.lookup($.data, "horizon") != null)) ? R.int(R.at($.data, "horizon")) : 0));
      $.pose = R.copy((R.bool((R.lookup($.data, "pose") != null)) ? R.int(R.at($.data, "pose")) : 0));
      $.wth = R.copy((R.bool(($.weather != null)) ? R.int($.weather) : 0));
      if (R.bool((R.bool((R.bool(R.eq($.horizon, 2, true)) && R.bool(R.eq($.pgroup, 3, true)))) && R.bool(!R.bool(!R.bool(R.lookup($.cfg, "fishing_ex_items"))))))) {
        $.picked_name = R.copy(c.f.fishing_weighted_pick(R.at($.cfg, "fishing_ex_items")));
        if (R.bool((R.bool($.picked_name) && R.bool((R.lookup(R.lookup($.cfg, "fishing_items", true), $.picked_name) != null))))) {
          $.info = R.copy(R.at(R.at($.cfg, "fishing_items"), $.picked_name));
          return R.dict([
            "name", R.copy($.picked_name),
            "type", R.copy(R.at($.info, 0)),
            "effect", R.copy(R.at($.info, 1)),
            "quantity", R.copy(R.at($.info, 2)),
            "attribute", R.copy(R.at($.info, 3)),
            "is_spirit", false
          ]);
        }
      }
      $.rare_mult = R.num(R.at($.rod, "rare_mult"));
      if (R.bool($.is_fishfolk)) {
        R.modify(R.slot($, "rare_mult"), "+", (R.bool(R.at($.rod, "has_rod")) ? 0.25 : 0.35));
      }
      if (R.bool(R.eq($.pose, 5, true))) {
        R.modify(R.slot($, "rare_mult"), "*", 1.25);
      }
      if (R.bool(R.eq($.horizon, 1, true))) {
        $.spirit_gate = R.copy((R.bool((R.cmp($.seed_nums, 0) > 0)) ? 75 : 60));
        if (R.bool((R.cmp(c.f.mt_rand(1, 100), $.spirit_gate) <= 0))) {
          $.seed_mult = R.add(1.0, (R.num(0.25) * R.num(c.f.min(4, c.f.max(0, R.int($.seed_nums))))));
          $.s_weights = R.record();
          const _loop11Source = R.at($.cfg, "fishing_spirit_items");
          _loop11: for (const _loop11Key of R.keys(_loop11Source)) {
            c.tick();
            $.s_name = _loop11Key;
            $.s_info = R.copy(_loop11Source[_loop11Key]);
            $.w = R.num(R.at($.s_info, 4));
            if (R.bool((R.cmp($.w, 30) < 0))) {
              R.modify(R.slot($, "w"), "*", (R.num($.rare_mult) * R.num($.seed_mult)));
            }
            R.child(R.slot($, "s_weights"), $.s_name).value = R.copy($.w);
          }
          $.picked = R.copy(c.f.fishing_weighted_pick($.s_weights));
          if (R.bool(!R.eq($.picked, null, true))) {
            if (R.bool((R.bool((R.bool((R.cmp($.seed_nums, 0) > 0)) && R.bool(!R.bool($.fireseed_chirped)))) && R.bool(!R.bool(!R.bool(R.lookup($.cfg, "fishing_fireseed_lines"))))))) {
              $.line = R.copy(R.at(R.at($.cfg, "fishing_fireseed_lines"), c.f.array_rand(R.at($.cfg, "fishing_fireseed_lines"))));
              R.modify(R.slot($, "log"), ".", (R.str($.line) + R.str("<br>")));
              $.fireseed_chirped = true;
            }
            if (R.bool(R.eq($.picked, "__RANDOM_SONGCARD__", true))) {
              $.card = R.copy(R.at(R.at($.cfg, "fishing_song_cards"), c.f.array_rand(R.at($.cfg, "fishing_song_cards"))));
              return R.dict(["name", R.copy(R.at($.card, 0)), "type", "ss", "effect", R.copy(R.at($.card, 1)), "quantity", 1, "attribute", "", "is_spirit", true]);
            }
            $.s_info = R.copy(R.at(R.at($.cfg, "fishing_spirit_items"), $.picked));
            return R.dict([
              "name", R.copy($.picked),
              "type", R.copy(R.at($.s_info, 0)),
              "effect", R.copy(R.at($.s_info, 1)),
              "quantity", R.copy(R.at($.s_info, 2)),
              "attribute", R.copy(R.at($.s_info, 3)),
              "is_spirit", true
            ]);
          }
        }
      }
      if (R.bool((R.bool(R.eq($.pgroup, 3, true)) && R.bool((R.lookup(R.lookup($.cfg, "fishing_bay_places", true), $.pls) != null))))) {
        $.pool_names = R.copy(R.at(R.at($.cfg, "fishing_bay_places"), $.pls));
      } else if (R.bool((R.bool($.is_water) && R.bool((R.lookup(R.lookup($.cfg, "fishing_places", true), $.pls) != null))))) {
        $.pool_names = R.copy(R.at(R.at($.cfg, "fishing_places"), $.pls));
      } else {
        $.pool_names = R.copy(R.at(R.at($.cfg, "fishing_places"), "default"));
      }
      $.filtered = R.record();
      const _loop12Source = $.pool_names;
      _loop12: for (const _loop12Key of R.keys(_loop12Source)) {
        c.tick();
        $.nm = R.copy(_loop12Source[_loop12Key]);
        if (R.bool(!R.bool((R.lookup(R.lookup($.cfg, "fishing_items", true), $.nm) != null)))) {
          continue _loop12;
        }
        $.base_w = R.num(R.at(R.at(R.at($.cfg, "fishing_items"), $.nm), 4));
        if (R.bool(!R.bool(!R.bool(R.lookup($.rod, "straight_hook"))))) {
          if (R.bool(c.f.in_array($.nm, R.at($.cfg, "fishing_cookable_fish"), true))) {
            continue _loop12;
          }
          if (R.bool((R.bool(R.eq($.nm, "⟦i03101⟧", true)) || R.bool(R.eq($.nm, "⟦i03102⟧", true))))) {
            continue _loop12;
          }
        } else if (R.bool(R.eq($.horizon, 1, true))) {
          if (R.bool((R.bool(R.eq($.nm, "⟦i03101⟧", true)) || R.bool(R.eq($.nm, "⟦i03102⟧", true))))) {
            continue _loop12;
          }
          if (R.bool((R.bool(c.f.in_array($.nm, R.at($.cfg, "fishing_cookable_fish"), true)) && R.bool((R.cmp($.base_w, 35) >= 0))))) {
            continue _loop12;
          }
        }
        R.child(R.slot($, "filtered")).value = R.copy($.nm);
      }
      if (R.bool(!R.bool($.filtered))) {
        const _loop13Source = R.at(R.at($.cfg, "fishing_places"), "default");
        _loop13: for (const _loop13Key of R.keys(_loop13Source)) {
          c.tick();
          $.nm = R.copy(_loop13Source[_loop13Key]);
          if (R.bool((R.bool(!R.bool(!R.bool(R.lookup($.rod, "straight_hook")))) && R.bool((R.bool(R.eq($.nm, "⟦i03101⟧", true)) || R.bool(R.eq($.nm, "⟦i03102⟧", true))))))) {
            continue _loop13;
          }
          if (R.bool((R.lookup(R.lookup($.cfg, "fishing_items", true), $.nm) != null))) {
            R.child(R.slot($, "filtered")).value = R.copy($.nm);
          }
        }
      }
      $.weights = R.record();
      const _loop14Source = $.filtered;
      _loop14: for (const _loop14Key of R.keys(_loop14Source)) {
        c.tick();
        $.nm = R.copy(_loop14Source[_loop14Key]);
        $.info = R.copy(R.at(R.at($.cfg, "fishing_items"), $.nm));
        $.w = R.num(R.at($.info, 4));
        if (R.bool((R.cmp($.w, 25) < 0))) {
          R.modify(R.slot($, "w"), "*", $.rare_mult);
        }
        if (R.bool((R.lookup(R.lookup(R.lookup($.cfg, "fishing_time_bonus", true), $.time_period, true), $.nm) != null))) {
          R.modify(R.slot($, "w"), "*", R.num(R.at(R.at(R.at($.cfg, "fishing_time_bonus"), $.time_period), $.nm)));
        }
        if (R.bool((R.lookup(R.lookup(R.lookup($.cfg, "fishing_weather_bonus", true), $.wth, true), $.nm) != null))) {
          R.modify(R.slot($, "w"), "*", R.num(R.at(R.at(R.at($.cfg, "fishing_weather_bonus"), $.wth), $.nm)));
        }
        if (R.bool((R.bool((R.bool(R.eq($.pgroup, 0, true)) && R.bool(R.eq($.pls, 29, true)))) && R.bool(R.eq($.nm, "⟦i02964⟧", true))))) {
          R.modify(R.slot($, "w"), "*", 2.0);
        }
        R.child(R.slot($, "weights"), $.nm).value = R.copy($.w);
      }
      $.picked_name = R.copy(c.f.fishing_weighted_pick($.weights));
      if (R.bool((R.bool(R.eq($.picked_name, null, true)) || R.bool(!R.bool((R.lookup(R.lookup($.cfg, "fishing_items", true), $.picked_name) != null)))))) {
        $.picked_name = "⟦i03137⟧";
      }
      $.info = R.copy(R.at(R.at($.cfg, "fishing_items"), $.picked_name));
      return R.dict([
        "name", R.copy($.picked_name),
        "type", R.copy(R.at($.info, 0)),
        "effect", R.copy(R.at($.info, 1)),
        "quantity", R.copy(R.at($.info, 2)),
        "attribute", R.copy(R.at($.info, 3)),
        "is_spirit", R.eq($.horizon, 1, true)
      ]);
      return null;
    } finally { R.release($); }
  });
  c.declare("fishing_trigger_chaos_event", function rule_fishing_trigger_chaos_event(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data","cfg","is_fishfolk"], [0]);
    try {
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
      R.alias(R.slot($, "tablepre"), R.slot(c.globals, "tablepre"));
      R.alias(R.slot($, "now"), R.slot(c.globals, "now"));
      R.alias(R.slot($, "corpseprotect"), R.slot(c.globals, "corpseprotect"));
      R.extract($, $.data, c.constant("EXTR_REFS"));
      $.pgroup_i = R.copy((R.bool(($.pgroup != null)) ? R.int($.pgroup) : 0));
      $.pls_i = R.int($.pls);
      $.event_weights = R.dict(["corpse", 30, "mine", 25, "bite", 20, "visitor", 15, "randver", 10]);
      $.ev = R.copy(c.f.fishing_weighted_pick($.event_weights));
      if (R.bool(R.eq($.ev, "corpse", true))) {
        $.tm = (R.num($.now) - R.num((R.bool(($.corpseprotect != null)) ? R.int($.corpseprotect) : 10)));
        $.corpses = R.record();
        if (R.bool(($.db != null))) {
          $.res = R.copy($.db.query((R.str((R.str(("SELECT pid,name FROM " + R.str($.tablepre) + "players WHERE hp<=0 AND pgroup=" + R.str($.pgroup_i) + " AND pls<>" + R.str($.pls_i) + " AND pls<>254 AND endtime<=" + R.str($.tm) + " ")) + R.str("AND (money>0 OR weps!='0' OR arbs!='0' OR arhs!='0' OR aras!='0' OR arfs!='0' OR arts!='0' "))) + R.str("OR itms1!='0' OR itms2!='0' OR itms3!='0' OR itms4!='0' OR itms5!='0' OR itms6!='0') LIMIT 20"))));
          _loop15: while (R.bool(($.row = R.copy($.db.fetch_array($.res))))) {
            c.tick();
            R.child(R.slot($, "corpses")).value = R.copy($.row);
          }
        }
        if (R.bool(!R.bool(!R.bool($.corpses)))) {
          $.picked = R.copy(R.at($.corpses, c.f.array_rand($.corpses)));
          $.cpid = R.int(R.at($.picked, "pid"));
          $.db.query(("UPDATE " + R.str($.tablepre) + "players SET pls=" + R.str($.pls_i) + " WHERE pid=" + R.str($.cpid)));
          R.modify(R.slot($, "rp"), "+", 15);
          R.modify(R.slot($, "log"), ".", "⟪020107⟫<br>");
          R.modify(R.slot($, "log"), ".", "⟪020108⟫<br>");
          R.modify(R.slot($, "log"), ".", "<span class=\"grey\">⟪020109⟫</span><br>");
        } else {
          R.child(R.child(R.child(R.slot($, "clbpara"), "fishing"), "caught_items")).value = R.dict(["name", "⟦i02963⟧", "type", "Y", "effect", 1, "quantity", 1, "attribute", ""]);
          R.modify(R.slot($, "log"), ".", "⟪020111⟫ <span class=\"yellow\">⟦i02963⟧</span>⟪025704⟫<br>");
        }
        return null;
      }
      if (R.bool(R.eq($.ev, "mine", true))) {
        $.has_detect = (R.bool((R.bool($.is_fishfolk) || R.bool(c.f.fishing_player_has_equip_sk($.data, "M")))) || R.bool(c.f.fishing_player_has_equip_sk($.data, "m")));
        if (R.bool($.has_detect)) {
          R.child(R.child(R.child(R.slot($, "clbpara"), "fishing"), "caught_items")).value = R.dict(["name", "⟦i03266⟧", "type", "TN", "effect", 900, "quantity", 1, "attribute", ""]);
          if (R.bool($.is_fishfolk)) {
            R.modify(R.slot($, "log"), ".", "⟪020114⟫ <span class=\"yellow\">⟦i03266⟧</span> ⟪020113⟫<br>");
          } else {
            R.modify(R.slot($, "log"), ".", "⟪020117⟫<br>⟪020115⟫ <span class=\"yellow\">⟦i03266⟧</span> ⟪020116⟫<br>");
          }
        } else {
          $.raw_dmg = R.copy(c.f.mt_rand(120, 260));
          if (R.bool(c.f.fishing_player_has_equip_sk($.data, "D"))) {
            $.raw_dmg = R.int(c.f.ceil((R.num($.raw_dmg) * R.num(0.5))));
          }
          $.dmg = R.copy(c.f.max(0, c.f.min(c.f.max(0, (R.num(R.int($.hp)) - R.num(1))), $.raw_dmg)));
          $.hp = R.copy(c.f.max(1, (R.num(R.int($.hp)) - R.num($.raw_dmg))));
          R.modify(R.slot($, "log"), ".", "⟪020118⟫<br>");
          R.modify(R.slot($, "log"), ".", (R.str((R.str("⟪020119⟫ <span class=\"red\">") + R.str($.dmg))) + R.str("</span> ⟪020120⟫<br>")));
        }
        return null;
      }
      if (R.bool(R.eq($.ev, "bite", true))) {
        $.raw_dmg = R.copy(c.f.mt_rand(30, 70));
        $.dmg = R.copy(c.f.max(0, c.f.min(c.f.max(0, (R.num(R.int($.hp)) - R.num(1))), $.raw_dmg)));
        $.hp = R.copy(c.f.max(1, (R.num(R.int($.hp)) - R.num($.raw_dmg))));
        $.wound_msg = "";
        if (R.bool((R.bool((R.cmp(c.f.mt_rand(1, 100), 15) <= 0)) && R.bool(R.eq(c.f.strpos(R.str($.inf), "a"), false, true))))) {
          R.modify(R.slot($, "inf"), ".", "a");
          $.wound_msg = "⟪020121⟫";
        }
        $.prizes = R.list([R.list(["⟦i02020⟧", "Y", 1, 1, "Z"]), R.list(["⟦i02021⟧", "Y", 1, 1, "Z"]), R.list(["⟦i02017⟧", "Y", 60, 1, ""]), R.list(["⟦i00792⟧", "Ca", 1, 1, ""])]);
        $.p = R.copy(R.at($.prizes, c.f.array_rand($.prizes)));
        R.child(R.child(R.child(R.slot($, "clbpara"), "fishing"), "caught_items")).value = R.dict(["name", R.copy(R.at($.p, 0)), "type", R.copy(R.at($.p, 1)), "effect", R.copy(R.at($.p, 2)), "quantity", R.copy(R.at($.p, 3)), "attribute", R.copy(R.at($.p, 4))]);
        R.modify(R.slot($, "log"), ".", (R.str((R.str("⟪020122⟫ <span class=\"red\">") + R.str($.dmg))) + R.str("</span> ⟪020123⟫<br>")));
        R.modify(R.slot($, "log"), ".", (R.str((R.str((R.str((R.str("⟪020124⟫") + R.str($.wound_msg))) + R.str("⟪020125⟫ <span class=\"yellow\">"))) + R.str(R.at($.p, 0)))) + R.str("</span>⟪025704⟫<br>")));
        return null;
      }
      if (R.bool(R.eq($.ev, "visitor", true))) {
        if (R.bool((R.bool(R.eq($.pgroup_i, 0, true)) && R.bool((R.bool(R.eq($.pls_i, 4, true)) || R.bool(R.eq($.pls_i, 32, true))))))) {
          $.rage = R.copy(c.f.min(255, R.add(R.int($.rage), 50)));
          if (R.bool((R.bool(($.mss != null)) && R.bool((R.cmp(R.int($.mss), 0) > 0))))) {
            $.ss = R.int($.mss);
          }
          R.modify(R.slot($, "wp"), "+", 4);
          R.modify(R.slot($, "wk"), "+", 4);
          R.modify(R.slot($, "wg"), "+", 4);
          R.modify(R.slot($, "wc"), "+", 4);
          R.modify(R.slot($, "wd"), "+", 4);
          R.modify(R.slot($, "wf"), "+", 4);
          R.modify(R.slot($, "log"), ".", "<span class=\"clan\">⟪020126⟫</span><br>");
        } else {
          if (R.bool(R.eq(c.f.mt_rand(0, 1), 0, true))) {
            $.gain = R.copy(c.f.mt_rand(180, 450));
            R.modify(R.slot($, "money"), "+", $.gain);
            R.modify(R.slot($, "log"), ".", (R.str((R.str("⟪020127⟫ <span class=\"yellow\">") + R.str($.gain))) + R.str("</span> ⟪020128⟫<br>")));
          } else {
            $.drops = R.list([R.list(["⟦i00600⟧", "BE", 2, 1, ""]), R.list(["⟦i00580⟧", "Y", 5, 5, ""]), R.list(["⟦i02016⟧", "Y", 60, 1, ""])]);
            $.d = R.copy(R.at($.drops, c.f.array_rand($.drops)));
            R.child(R.child(R.child(R.slot($, "clbpara"), "fishing"), "caught_items")).value = R.dict(["name", R.copy(R.at($.d, 0)), "type", R.copy(R.at($.d, 1)), "effect", R.copy(R.at($.d, 2)), "quantity", R.copy(R.at($.d, 3)), "attribute", R.copy(R.at($.d, 4))]);
            R.modify(R.slot($, "log"), ".", (R.str((R.str("⟪020129⟫ <span class=\"yellow\">") + R.str(R.at($.d, 0)))) + R.str("</span>⟪020130⟫<br>")));
          }
        }
        return null;
      }
      $.rv1 = R.copy((R.bool((R.lookup($.clbpara, "randver1") != null)) ? R.int(R.at($.clbpara, "randver1")) : 64));
      $.rv3 = R.copy((R.bool((R.lookup($.clbpara, "randver3") != null)) ? R.int(R.at($.clbpara, "randver3")) : 512));
      $.roll = R.copy(c.f.mt_rand(1, 128));
      if (R.bool((R.bool((R.cmp(c.f.abs((R.num($.roll) - R.num($.rv1))), 24) <= 0)) || R.bool((R.cmp($.rv3, 800) > 0))))) {
        $.jackpots = R.list([R.list(["⟦i02642⟧", "WKP", 580, 60, "nc"]), R.list(["⟦i02643⟧", "WDG", 720, 25, "du"]), R.list(["⟦i02644⟧", "DA", 320, 120, "ZN"]), R.list(["⟦i02074⟧", "🎲", 1, 1, ""])]);
        $.jp = R.copy(R.at($.jackpots, c.f.array_rand($.jackpots)));
        R.child(R.child(R.child(R.slot($, "clbpara"), "fishing"), "caught_items")).value = R.dict(["name", R.copy(R.at($.jp, 0)), "type", R.copy(R.at($.jp, 1)), "effect", R.copy(R.at($.jp, 2)), "quantity", R.copy(R.at($.jp, 3)), "attribute", R.copy(R.at($.jp, 4))]);
        R.modify(R.slot($, "log"), ".", "⟪020131⟫<br>");
        R.modify(R.slot($, "log"), ".", (R.str((R.str("⟪020132⟫ <span class=\"yellow b\">") + R.str(R.at($.jp, 0)))) + R.str("</span> ⟪020133⟫<br>")));
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020134⟫</span><br>");
      } else {
        R.child(R.child(R.child(R.slot($, "clbpara"), "fishing"), "caught_items")).value = R.dict(["name", "⟦i02018⟧", "type", "p", "effect", 1, "quantity", 1, "attribute", ""]);
        R.modify(R.slot($, "log"), ".", "⟪020137⟫ <span class=\"yellow\">⟦i02018⟧</span> ⟪020136⟫<br>");
      }
      return null;
    } finally { R.release($); }
  });
  c.declare("check_fishing", function rule_check_fishing(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data"], [0]);
    try {
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      R.alias(R.slot($, "now"), R.slot(c.globals, "now"));
      R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
      R.alias(R.slot($, "tablepre"), R.slot(c.globals, "tablepre"));
      R.extract($, $.data, c.constant("EXTR_REFS"));
      $.clbpara = R.copy(c.f.get_clbpara($.clbpara));
      if (R.bool(!R.bool(R.lookup($.clbpara, "fishing")))) {
        return null;
      }
      $.cfg = R.copy(c.f.fishing_cfg());
      $.check_interval = R.copy(c.f.max(1, R.int(R.at($.cfg, "fishing_check_interval"))));
      $.last_check_time = R.int(R.at(R.at($.clbpara, "fishing"), "last_check_time"));
      $.elapsed_time = (R.num($.now) - R.num($.last_check_time));
      if (R.bool((R.cmp($.elapsed_time, $.check_interval) < 0))) {
        return null;
      }
      $.pgroup_i = R.copy((R.bool(($.pgroup != null)) ? R.int($.pgroup) : 0));
      $.pls_i = R.int($.pls);
      c.f.fishing_ensure_spot(R.slot($, "clbpara"), $.pls_i, $.pgroup_i);
      $.raw_ticks = R.int(c.f.floor(R.arithmetic($.elapsed_time, "/", $.check_interval)));
      R.child(R.child(R.slot($, "clbpara"), "fishing"), "last_check_time").value = R.add($.last_check_time, (R.num($.raw_ticks) * R.num($.check_interval)));
      $.max_cfg = R.int(R.at($.cfg, "fishing_max_checks"));
      $.check_times = R.copy((R.bool((R.cmp($.max_cfg, 0) > 0)) ? c.f.min($.raw_ticks, $.max_cfg, 120) : c.f.min($.raw_ticks, 120)));
      $.is_water = R.copy(c.f.fishing_is_water_spot($.pls_i, $.pgroup_i));
      $.is_fishfolk = (R.bool(c.f.function_exists("race_is")) && R.bool(c.f.race_is($.data, 4)));
      $.rod = R.copy(c.f.fishing_rod_info($.data));
      if (R.bool(!R.bool(R.lookup(R.lookup($.clbpara, "fishing", true), "rod_message_shown")))) {
        if (R.bool(R.at($.rod, "has_rod"))) {
          R.modify(R.slot($,"log"),".",'<span class="lime">'+R.str(event("fishRod",{rod:$.rod.name}))+'</span>'+"<br>");
        } else if (R.bool($.is_fishfolk)) {
          R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020140⟫</span><br>");
        }
        R.child(R.child(R.slot($, "clbpara"), "fishing"), "rod_message_shown").value = true;
      }
      $.hour = R.int(c.f.date("H", $.now));
      if (R.bool((R.bool((R.cmp($.hour, 5) >= 0)) && R.bool((R.cmp($.hour, 11) < 0))))) {
        $.time_period = "morning";
      } else if (R.bool((R.bool((R.cmp($.hour, 11) >= 0)) && R.bool((R.cmp($.hour, 17) < 0))))) {
        $.time_period = "noon";
      } else if (R.bool((R.bool((R.cmp($.hour, 17) >= 0)) && R.bool((R.cmp($.hour, 22) < 0))))) {
        $.time_period = "evening";
      } else {
        $.time_period = "night";
      }
      $.horizon_i = R.copy((R.bool(($.horizon != null)) ? R.int($.horizon) : 0));
      $.seed_nums = 0;
      if (R.bool((R.bool(R.eq($.horizon_i, 1, true)) && R.bool(($.db != null))))) {
        $.res = R.copy($.db.query(("SELECT pid FROM " + R.str($.tablepre) + "players WHERE type=92 AND pgroup=" + R.str($.pgroup_i) + " AND pls=" + R.str($.pls_i) + " AND hp>0")));
        $.seed_nums = R.int($.db.num_rows($.res));
      }
      $.tier1 = R.int(R.at($.cfg, "fishing_spot_tier1"));
      $.tier2 = R.int(R.at($.cfg, "fishing_spot_tier2"));
      $.tier2_mult = R.num(R.at($.cfg, "fishing_spot_tier2_mult"));
      $.depleted_mult = R.num(R.at($.cfg, "fishing_spot_depleted_mult"));
      $.severe_bonus_sec = R.int(R.at($.cfg, "fishing_rest3_severe_bonus"));
      $.severe_soothed_logged = false;
      $.fireseed_chirped = false;
      R.alias(R.slot($, "weather"), R.slot(c.globals, "weather"));
      $.wth_i = R.copy((R.bool(($.weather != null)) ? R.int($.weather) : 0));
      $.eerie_wth = R.copy(c.f.in_array($.wth_i, R.list([4, 5, 6, 8, 9, 12, 13]), true));
      _loop16: for (($.i = 0); R.bool(((R.cmp($.i, $.check_times) < 0))); R.increment(R.slot($, "i"), 1, true)) {
        c.tick();
        $.spot_count = R.int(R.at(R.at($.clbpara, "fishing_spot"), "count"));
        $.is_depleted = false;
        if (R.bool((R.cmp($.spot_count, $.tier1) <= 0))) {
          $.spot_mult = 1.0;
        } else if (R.bool((R.cmp($.spot_count, $.tier2) <= 0))) {
          $.spot_mult = R.copy($.tier2_mult);
          if (R.bool(!R.bool(R.lookup(R.lookup($.clbpara, "fishing_spot", true), "warn_half")))) {
            R.modify(R.slot($, "log"), ".", "<span class=\"grey\">⟪020141⟫</span><br>");
            R.child(R.child(R.slot($, "clbpara"), "fishing_spot"), "warn_half").value = 1;
          }
        } else {
          $.spot_mult = R.copy($.depleted_mult);
          $.is_depleted = true;
          if (R.bool(!R.bool(R.lookup(R.lookup($.clbpara, "fishing_spot", true), "warn_empty")))) {
            R.modify(R.slot($, "log"), ".", "<span class=\"yellow\">⟪020142⟫</span><br>");
            R.child(R.child(R.slot($, "clbpara"), "fishing_spot"), "warn_empty").value = 1;
          }
        }
        if (R.bool(!R.bool($.is_depleted))) {
          $.chaos_base = R.add(R.int(R.at($.cfg, "fishing_chaos_chance")), (R.bool((R.bool(R.eq($.time_period, "night", true)) || R.bool($.eerie_wth))) ? 4 : 0));
          $.chaos_chance = R.copy(c.f.min(60, R.int(c.f.round((R.num((R.num($.chaos_base) * R.num(R.at($.rod, "chaos_mult")))) * R.num($.spot_mult))))));
          if (R.bool((R.bool((R.cmp($.chaos_chance, 0) > 0)) && R.bool((R.cmp(c.f.mt_rand(1, 100), $.chaos_chance) <= 0))))) {
            c.f.fishing_trigger_chaos_event(R.slot($, "data"), $.cfg, $.is_fishfolk);
            R.increment(R.child(R.child(R.slot($, "clbpara"), "fishing_spot"), "count"), 1, true);
            if (R.bool((R.bool((R.bool(R.eq(R.int($.state), 3, true)) && R.bool((R.cmp($.severe_bonus_sec, 0) > 0)))) && R.bool(c.f.function_exists("severe_rest"))))) {
              c.f.severe_rest(R.slot($, "data"), $.severe_bonus_sec);
              if (R.bool(!R.bool($.severe_soothed_logged))) {
                R.modify(R.slot($, "log"), ".", "<span class=\"clan\">⟪020143⟫</span><br>");
                $.severe_soothed_logged = true;
              }
            }
            continue _loop16;
          }
        }
        if (R.bool(!R.bool($.is_water))) {
          $.empty_rate = R.copy((R.bool(R.at($.rod, "straight_hook")) ? R.int(R.at($.cfg, "fishing_straight_hook_empty_rate")) : R.int(R.at($.cfg, "fishing_dryland_empty_rate"))));
          $.catch_chance = R.copy(c.f.max(1, R.int(c.f.round((R.num(c.f.max(0, (R.num(100) - R.num($.empty_rate)))) * R.num($.spot_mult))))));
        } else if (R.bool(R.at($.rod, "straight_hook"))) {
          $.empty_rate = R.int(R.at($.cfg, "fishing_straight_hook_empty_rate"));
          $.catch_chance = R.copy(c.f.max(1, R.int(c.f.round((R.num(c.f.max(0, (R.num(100) - R.num($.empty_rate)))) * R.num($.spot_mult))))));
        } else {
          $.base_rate = R.add(R.add(R.add(R.int(R.at($.cfg, "fishing_base_catch_rate")), R.at($.rod, "catch_add")), (R.bool($.is_fishfolk) ? 10 : 0)), (R.bool(R.eq($.spot_count, 0, true)) ? R.int(R.at($.cfg, "fishing_first_catch_bonus")) : 0));
          $.catch_chance = R.copy(c.f.max(1, c.f.min(98, R.int(c.f.round((R.num(c.f.min(100, $.base_rate)) * R.num($.spot_mult)))))));
        }
        if (R.bool((R.cmp(c.f.mt_rand(1, 100), $.catch_chance) <= 0))) {
          $.hooks = 1;
          if (R.bool((R.bool((R.cmp(R.at($.rod, "double_rate"), 0) > 0)) && R.bool((R.cmp(c.f.mt_rand(1, 100), R.at($.rod, "double_rate")) <= 0))))) {
            $.hooks = 2;
          }
          _loop17: for (($.h = 0); R.bool(((R.cmp($.h, $.hooks) < 0))); R.increment(R.slot($, "h"), 1, true)) {
            c.tick();
            $.caught = R.copy(c.f.fishing_draw_item(R.slot($, "data"), $.cfg, $.is_water, $.rod, $.is_fishfolk, $.time_period, $.seed_nums, R.slot($, "fireseed_chirped")));
            R.child(R.child(R.child(R.slot($, "clbpara"), "fishing"), "caught_items")).value = R.dict([
              "name", R.copy(R.at($.caught, "name")),
              "type", R.copy(R.at($.caught, "type")),
              "effect", R.copy(R.at($.caught, "effect")),
              "quantity", R.copy(R.at($.caught, "quantity")),
              "attribute", R.copy(R.at($.caught, "attribute"))
            ]);
            if (R.bool(!R.bool(!R.bool(R.lookup($.caught, "is_spirit"))))) {
              R.modify(R.slot($, "log"), ".", (R.str((R.str("⟪020144⟫ <span class=\"lime\">") + R.str(R.at($.caught, "name")))) + R.str("</span>⟪025704⟫<br>")));
            } else if (R.bool(R.at($.rod, "has_rod"))) {
              R.modify(R.slot($,"log"),".",event("fishCaught",{rod:$.rod.name,item:'<span class="yellow">'+R.str($.caught.name)+'</span>'})+"<br>");
            } else {
              R.modify(R.slot($,"log"),".",event("fishHand",{item:'<span class="yellow">'+R.str($.caught.name)+'</span>'})+"<br>");
            }
          }
          R.increment(R.child(R.child(R.slot($, "clbpara"), "fishing_spot"), "count"), 1, true);
          if (R.bool((R.bool((R.bool(R.eq(R.int($.state), 3, true)) && R.bool((R.cmp($.severe_bonus_sec, 0) > 0)))) && R.bool(c.f.function_exists("severe_rest"))))) {
            c.f.severe_rest(R.slot($, "data"), $.severe_bonus_sec);
            if (R.bool(!R.bool($.severe_soothed_logged))) {
              R.modify(R.slot($, "log"), ".", "<span class=\"clan\">⟪020148⟫</span><br>");
              $.severe_soothed_logged = true;
            }
          }
        }
        if (R.bool(!R.bool($.is_depleted))) {
          $.stat_chance = R.copy((R.bool(R.at($.rod, "has_rod")) ? R.at($.rod, "stat_rate") : R.int(R.at($.cfg, "fishing_stat_chance"))));
          if (R.bool((R.bool((R.bool(R.at($.rod, "has_rod")) && R.bool(!R.eq(c.objects.position(R.at($.rod, "name"), "yellowRod"), false, true)))) && R.bool((R.bool((R.bool(!R.bool(!R.bool($.arhs))) && R.bool(!R.eq(c.objects.position(R.str($.arh), "yellowHat"), false, true)))) || R.bool((R.bool(!R.bool(!R.bool($.arfs))) && R.bool(!R.eq(c.objects.position(R.str($.arf), "yellowBoots"), false, true))))))))) {
            $.stat_chance = R.copy(c.f.max($.stat_chance, 45));
          }
          if (R.bool((R.cmp(c.f.mt_rand(1, 100), $.stat_chance) <= 0))) {
            $.stat_type = R.copy(c.f.mt_rand(1, 5));
            $.stat_increase = 0;
            $.stat_name = "";
            const _loop18Test = $.stat_type;
            _loop18: switch (true) {
              case R.eq(_loop18Test, 1): {
                $.stat_increase = R.copy(c.f.mt_rand(2, 5));
                R.modify(R.slot($, "att"), "+", $.stat_increase);
                $.stat_name = "⟪010456⟫";
                break _loop18;
              }
              case R.eq(_loop18Test, 2): {
                $.stat_increase = R.copy(c.f.mt_rand(2, 5));
                R.modify(R.slot($, "def"), "+", $.stat_increase);
                $.stat_name = "⟪010457⟫";
                break _loop18;
              }
              case R.eq(_loop18Test, 3): {
                $.stat_increase = R.copy(c.f.mt_rand(12, 25));
                R.modify(R.slot($, "mhp"), "+", $.stat_increase);
                $.hp = R.copy(c.f.min($.mhp, R.add($.hp, $.stat_increase)));
                $.stat_name = "⟪005539⟫";
                break _loop18;
              }
              case R.eq(_loop18Test, 4): {
                $.stat_increase = R.copy(c.f.mt_rand(12, 25));
                R.modify(R.slot($, "msp"), "+", $.stat_increase);
                $.sp = R.copy(c.f.min($.msp, R.add($.sp, $.stat_increase)));
                $.stat_name = "⟪005540⟫";
                break _loop18;
              }
              case R.eq(_loop18Test, 5): {
                $.stat_increase = R.copy(c.f.mt_rand(1, 2));
                R.modify(R.slot($, "wp"), "+", $.stat_increase);
                R.modify(R.slot($, "wk"), "+", $.stat_increase);
                R.modify(R.slot($, "wg"), "+", $.stat_increase);
                R.modify(R.slot($, "wc"), "+", $.stat_increase);
                R.modify(R.slot($, "wd"), "+", $.stat_increase);
                R.modify(R.slot($, "wf"), "+", $.stat_increase);
                $.stat_name = "⟪019322⟫";
                break _loop18;
              }
            }
            if (R.bool(!R.bool((R.lookup(R.lookup($.clbpara, "fishing", true), "stat_increases") != null)))) {
              R.child(R.child(R.slot($, "clbpara"), "fishing"), "stat_increases").value = R.record();
            }
            R.child(R.child(R.child(R.slot($, "clbpara"), "fishing"), "stat_increases")).value = R.dict(["type", R.copy($.stat_name), "amount", R.copy($.stat_increase)]);
            if (R.bool(R.at($.rod, "has_rod"))) {
              R.modify(R.slot($,"log"),".",'<span class="lime">'+R.str(event("fishTraining",{rod:$.rod.name,stat:$.stat_name,amount:$.stat_increase}))+'</span>'+"<br>");
            } else {
              R.modify(R.slot($,"log"),".",'<span class="lime">'+R.str(event("fishQuiet",{stat:$.stat_name,amount:$.stat_increase}))+'</span>'+"<br>");
            }
          }
        }
      }
      return null;
    } finally { R.release($); }
  });
  c.declare("fishing_can_stack_basket_item", function rule_fishing_can_stack_basket_item(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["itmk","itms"]);
    if (R.bool((R.bool(!R.bool(c.f.is_numeric($.itms))) || R.bool((R.cmp(R.int($.itms), 0) <= 0))))) {
      return false;
    }
    return R.bool(c.f.preg_match("/^(HH|HS|HB|HR|HM|HT|PB|PH|PS|GB|GA|TN|X|BE|BR|B|C|M|V|p|ygo|Y)$/", R.str($.itmk)));
    return null;
  });
  c.declare("fishing_merge_basket_entries", function rule_fishing_merge_basket_entries(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["existing","caught_items"]);
    if (R.bool(!R.bool(c.f.is_array($.existing)))) {
      $.existing = R.record();
    }
    const _loop19Source = $.caught_items;
    _loop19: for (const _loop19Key of R.keys(_loop19Source)) {
      c.tick();
      $.item = R.copy(_loop19Source[_loop19Key]);
      $.entry = R.dict([
        "itm", R.str(R.at($.item, "name")),
        "itmk", R.str(R.at($.item, "type")),
        "itme", R.copy(R.at($.item, "effect")),
        "itms", R.copy(R.at($.item, "quantity")),
        "itmsk", R.str(R.at($.item, "attribute")),
        "itmpara", R.copy((R.bool((R.lookup($.item, "itmpara") != null)) ? R.at($.item, "itmpara") : ""))
      ]);
      $.merged = false;
      if (R.bool(c.f.fishing_can_stack_basket_item(R.at($.entry, "itmk"), R.at($.entry, "itms")))) {
        const _loop20Source = $.existing;
        _loop20: for (const _loop20Key of R.keys(_loop20Source)) {
          c.tick();
          $.idx = _loop20Key;
          $.ex = R.copy(_loop20Source[_loop20Key]);
          if (R.bool((R.bool((R.bool((R.bool((R.bool((R.bool(R.eq(R.at($.ex, "itm"), R.at($.entry, "itm"), true)) && R.bool(R.eq(R.at($.ex, "itmk"), R.at($.entry, "itmk"), true)))) && R.bool(R.eq(R.str(R.at($.ex, "itme")), R.str(R.at($.entry, "itme")), true)))) && R.bool(R.eq(R.str(R.at($.ex, "itmsk")), R.str(R.at($.entry, "itmsk")), true)))) && R.bool(R.eq(R.str((R.lookup($.ex, "itmpara", true) ?? "")), R.str(R.at($.entry, "itmpara")), true)))) && R.bool(c.f.fishing_can_stack_basket_item(R.at($.ex, "itmk"), R.at($.ex, "itms")))))) {
            R.child(R.child(R.slot($, "existing"), $.idx), "itms").value = R.add(R.int(R.at($.ex, "itms")), R.int(R.at($.entry, "itms")));
            $.merged = true;
            break _loop20;
          }
        }
      }
      if (R.bool(!R.bool($.merged))) {
        R.child(R.slot($, "existing")).value = R.copy($.entry);
      }
    }
    return c.f.array_values($.existing);
    return null;
  });
  c.declare("create_fish_basket", function rule_create_fish_basket(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data","caught_items"], [0]);
    try {
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
      R.alias(R.slot($, "tablepre"), R.slot(c.globals, "tablepre"));
      R.extract($, $.data, c.constant("EXTR_REFS"));
      $.basket_index = (-R.num(1));
      _loop21: for (($.i = 1); R.bool(((R.cmp($.i, 6) <= 0))); R.increment(R.slot($, "i"), 1, true)) {
        c.tick();
        if (R.bool((R.bool((R.bool(!R.bool(!R.bool($[R.str((R.str("itms") + R.str($.i)))]))) && R.bool(R.eq($[R.str((R.str("itm") + R.str($.i)))], "⟦i02645⟧", true)))) && R.bool(c.f.in_array($[R.str((R.str("itmk") + R.str($.i)))], R.list(["Z", "DA"]), true))))) {
          $.basket_index = R.copy($.i);
          break _loop21;
        }
      }
      if (R.bool((R.cmp($.basket_index, 0) > 0))) {
        $.basket_items = R.copy(c.f.json_decode($[R.str((R.str("itmpara") + R.str($.basket_index)))], true));
        if (R.bool(!R.bool(c.f.is_array($.basket_items)))) {
          $.basket_items = R.record();
        }
        $.basket_items = R.copy(c.f.fishing_merge_basket_entries($.basket_items, $.caught_items));
        $[R.str((R.str("itmk") + R.str($.basket_index)))] = "Z";
        $[R.str((R.str("itmsk") + R.str($.basket_index)))] = "Z";
        $[R.str((R.str("itme") + R.str($.basket_index)))] = R.copy(c.f.count($.basket_items));
        $[R.str((R.str("itms") + R.str($.basket_index)))] = R.copy(c.f.count($.basket_items));
        $[R.str((R.str("itmpara") + R.str($.basket_index)))] = R.copy(c.f.json_encode($.basket_items, c.constant("JSON_UNESCAPED_UNICODE")));
        R.modify(R.slot($,"log"),".",event("fishStore",{basket:'<span class="yellow">'+R.str("⟦i02645⟧")+'</span>',count:c.f.count($.basket_items)})+"<br>");
        return null;
      }
      $.basket_items = R.copy(c.f.fishing_merge_basket_entries(R.record(), $.caught_items));
      $.encoded = R.copy(c.f.json_encode($.basket_items, c.constant("JSON_UNESCAPED_UNICODE")));
      $.cnt = R.copy(c.f.count($.basket_items));
      _loop22: for (($.i = 1); R.bool(((R.cmp($.i, 6) <= 0))); R.increment(R.slot($, "i"), 1, true)) {
        c.tick();
        if (R.bool(!R.bool($[R.str((R.str("itms") + R.str($.i)))]))) {
          $[R.str((R.str("itm") + R.str($.i)))] = "⟦i02645⟧";
          $[R.str((R.str("itmk") + R.str($.i)))] = "Z";
          $[R.str((R.str("itme") + R.str($.i)))] = R.copy($.cnt);
          $[R.str((R.str("itms") + R.str($.i)))] = R.copy($.cnt);
          $[R.str((R.str("itmsk") + R.str($.i)))] = "Z";
          $[R.str((R.str("itmpara") + R.str($.i)))] = R.copy($.encoded);
          R.modify(R.slot($,"log"),".",event("fishPack",{basket:'<span class="yellow">'+R.str("⟦i02645⟧")+'</span>'})+"<br>");
          return null;
        }
      }
      if (R.bool(!R.bool($.itms0))) {
        $.itm0 = "⟦i02645⟧";
        $.itmk0 = "Z";
        $.itme0 = R.copy($.cnt);
        $.itms0 = R.copy($.cnt);
        $.itmsk0 = "Z";
        $.itmpara0 = R.copy($.encoded);
        R.modify(R.slot($,"log"),".",event("fishHold",{basket:'<span class="yellow">'+R.str("⟦i02645⟧")+'</span>'})+"<br>");
        return null;
      }
      if (R.bool(($.db != null))) {
        $.db.array_insert((R.str($.tablepre) + R.str("mapitem")), R.dict(["itm", "⟦i02645⟧", "itmk", "Z", "itme", R.copy($.cnt), "itms", R.copy($.cnt), "itmsk", "Z", "itmpara", R.copy($.encoded), "pls", R.int($.pls)]));
      }
      R.modify(R.slot($,"log"),".",event("fishDrop",{basket:'<span class="yellow">'+R.str("⟦i02645⟧")+'</span>'})+"<br>");
      return null;
    } finally { R.release($); }
  });
  c.declare("fish_basket_format_entry", function rule_fish_basket_format_entry(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["item","horizon"]);
    if (_args.length <= 1) $.horizon = 0;
    try {
      R.alias(R.slot($, "iteminfo"), R.slot(c.globals, "iteminfo"));
      $.itm = R.copy((R.bool((R.lookup($.item, "itm") != null)) ? R.str(R.at($.item, "itm")) : ""));
      $.itmk = R.copy((R.bool((R.lookup($.item, "itmk") != null)) ? R.str(R.at($.item, "itmk")) : ""));
      $.itme = R.copy((R.bool((R.lookup($.item, "itme") != null)) ? R.at($.item, "itme") : 0));
      $.itms = R.copy((R.bool((R.lookup($.item, "itms") != null)) ? R.at($.item, "itms") : 0));
      $.itmsk = R.copy((R.bool((R.lookup($.item, "itmsk") != null)) ? R.str(R.at($.item, "itmsk")) : ""));
      $.itmpara = R.copy((R.bool((R.lookup($.item, "itmpara") != null)) ? R.at($.item, "itmpara") : ""));
      $.name_html = R.copy((R.bool(c.f.function_exists("parse_nameinfo_desc")) ? c.f.parse_nameinfo_desc($.itm, $.horizon, "", "", $.itmpara, $.itmk) : c.f.htmlspecialchars($.itm, c.constant("ENT_QUOTES"), "UTF-8")));
      if (R.bool(c.f.function_exists("parse_kinfo_desc"))) {
        $.kind_html = R.copy(c.f.parse_kinfo_desc($.itmk, $.itmsk));
      } else {
        $.kind_html = R.copy((R.bool((R.lookup($.iteminfo, $.itmk) != null)) ? R.at($.iteminfo, $.itmk) : c.f.htmlspecialchars($.itmk, c.constant("ENT_QUOTES"), "UTF-8")));
      }
      $.sk_html = R.copy((R.bool((R.bool((R.bool(!R.bool(!R.bool($.itmsk))) && R.bool(!R.bool(c.f.is_numeric($.itmsk))))) && R.bool(c.f.function_exists("parse_skinfo_desc")))) ? c.f.parse_skinfo_desc($.itmsk, $.itmk, 1) : ""));
      $.out = (R.str((R.str((R.str((R.str((R.str((R.str((R.str("<span class=\"yellow\">") + R.str($.name_html))) + R.str("</span> / "))) + R.str($.kind_html))) + R.str(" / ⟪005841⟫:"))) + R.str($.itme))) + R.str(" / ⟪013076⟫:"))) + R.str($.itms));
      if (R.bool(!R.eq($.sk_html, "", true))) {
        R.modify(R.slot($, "out"), ".", (R.str(" / ") + R.str($.sk_html)));
      }
      return $.out;
      return null;
    } finally { R.release($); }
  });
  c.declare("fishing_command", function rule_fishing_command(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["command","data"], [1]);
    try {
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      if (R.bool(R.eq($.command, "back"))) {
        c.f.end_fishing(R.slot($, "data"));
      } else if (R.bool(R.eq($.command, "rest"))) {
        R.modify(R.slot($, "log"), ".", "⟪020164⟫<br>");
        c.f.check_fishing(R.slot($, "data"));
      } else {
        R.modify(R.slot($, "log"), ".", "⟪020165⟫<br>");
      }
      return null;
    } finally { R.release($); }
  });
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  return 1;
}
