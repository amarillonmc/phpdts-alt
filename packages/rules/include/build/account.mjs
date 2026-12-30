// BUFFALO · include/build/account.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  c.declare("build_sql", function rule_build_sql(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["s"]);
    return (R.str((R.str("X'") + R.str(c.f.bin2hex(R.str($.s))))) + R.str("'"));
    return null;
  });
  c.declare("build_html", function rule_build_html(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["s"]);
    return c.f.htmlspecialchars(R.str($.s), c.constant("ENT_QUOTES"), "UTF-8");
    return null;
  });
  c.declare("build_json", function rule_build_json(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["v"]);
    return c.f.json_encode($.v, R.arithmetic(R.arithmetic(c.constant("JSON_UNESCAPED_UNICODE"), "|", c.constant("JSON_UNESCAPED_SLASHES")), "|", c.constant("JSON_THROW_ON_ERROR")));
    return null;
  });
  c.declare("build_utf8_len", function rule_build_utf8_len(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["s"]);
    if (R.bool(c.f.function_exists("mb_strlen"))) {
      return c.f.mb_strlen($.s, "UTF-8");
    }
    $.m = R.record();
    return c.f.preg_match_all("/./us", $.s, R.slot($, "m"));
    return null;
  });
  c.declare("build_ensure_storage", function rule_build_ensure_storage(..._args) {
    const $ = R.bindArgs(R.scope(), _args, []);
    try {
      R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
      R.alias(R.slot($, "gtablepre"), R.slot(c.globals, "gtablepre"));
      R.alias(R.slot($, "ready"), c.localStatic("build_ensure_storage", "ready", () => false));
      if (R.bool($.ready)) {
        return null;
      }
      c.f.account_boons_ensure_storage();
      c.f.paperdoll_ensure_storage();
      $.result = R.copy($.db.query(("SHOW COLUMNS FROM " + R.str($.gtablepre) + "users LIKE 'citydata'"), "SILENT"));
      if (R.bool(!R.bool($.result))) {
        throw c.create("RuntimeException", ["⟪018254⟫"]);
      }
      if (R.bool($.db.num_rows($.result))) {
        $.ready = true;
        return null;
      }
      $.lock = R.copy(c.f.roommng_acquire_create_lock());
      if (R.bool(R.eq($.lock, false, true))) {
        throw c.create("RuntimeException", ["⟪018255⟫"]);
      }
      try {
        $.result = R.copy($.db.query(("SHOW COLUMNS FROM " + R.str($.gtablepre) + "users LIKE 'citydata'"), "SILENT"));
        if (R.bool((R.bool(!R.bool($.result)) || R.bool((R.bool(!R.bool($.db.num_rows($.result))) && R.bool(!R.bool($.db.query(("ALTER TABLE " + R.str($.gtablepre) + "users ADD citydata MEDIUMTEXT NULL"), "SILENT")))))))) {
          throw c.create("RuntimeException", ["⟪018256⟫"]);
        }
        $.ready = true;
      } finally {
        c.f.roommng_release_create_lock($.lock);
      }
      return null;
    } finally { R.release($); }
  });
  c.declare("build_create_fireseed", function rule_build_create_fireseed(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["state","rarity","forced_color"], [0]);
    if (_args.length <= 1) $.rarity = "N";
    if (_args.length <= 2) $.forced_color = "";
    try {
      $.colors = R.copy(c.f.build_colors());
      $.color = R.copy((R.bool((R.bool(!R.eq($.forced_color, "", true)) && R.bool(c.f.in_array($.forced_color, $.colors, true)))) ? $.forced_color : R.at($.colors, c.f.random_int(0, (R.num(c.f.count($.colors)) - R.num(1))))));
      $.ranges = R.dict(["N", R.list([4, 8, 0, 1]), "R", R.list([8, 14, 1, 1]), "SR", R.list([14, 22, 2, 2]), "SSR", R.list([24, 32, 2, 2])]);
      $.rg = R.copy((R.lookup($.ranges, $.rarity, true) ?? R.at($.ranges, "N")));
      $.talents_pool = R.copy(c.f.array_keys(c.f.build_talents()));
      $.normal_talents = R.copy(c.f.array_values(c.f.array_diff($.talents_pool, R.list(["resonance"]))));
      c.f.shuffle(R.slot($, "normal_talents"));
      $.talents = R.record();
      $.name = "";
      $.flavor = "";
      if (R.bool(R.eq($.rarity, "SSR", true))) {
        $.ssr_list = R.copy(R.at(c.f.build_ssr_fireseed_catalog(), $.color));
        $.picked_ssr = R.copy(R.at($.ssr_list, c.f.random_int(0, (R.num(c.f.count($.ssr_list)) - R.num(1)))));
        $.name = R.copy(R.at($.picked_ssr, "name"));
        $.flavor = R.copy(R.at($.picked_ssr, "flavor"));
        R.child(R.slot($, "talents")).value = "resonance";
        R.child(R.slot($, "talents")).value = R.copy(R.at($.picked_ssr, "talent"));
        const _loop1Source = $.normal_talents;
        _loop1: for (const _loop1Key of R.keys(_loop1Source)) {
          c.tick();
          $.tk = R.copy(_loop1Source[_loop1Key]);
          if (R.bool((R.cmp(c.f.count($.talents), 3) >= 0))) {
            break _loop1;
          }
          if (R.bool(!R.bool(c.f.in_array($.tk, $.talents, true)))) {
            R.child(R.slot($, "talents")).value = R.copy($.tk);
          }
        }
      } else {
        $.name = R.copy(c.f.build_random_encoded_name());
        $.t_cnt = R.copy((R.bool(R.eq(R.at($.rg, 2), R.at($.rg, 3), true)) ? R.at($.rg, 2) : c.f.random_int(R.at($.rg, 2), R.at($.rg, 3))));
        _loop2: for (($.i = 0); R.bool(((R.bool((R.cmp($.i, $.t_cnt) < 0)) && R.bool((R.cmp($.i, c.f.count($.normal_talents)) < 0))))); R.increment(R.slot($, "i"), 1, true)) {
          c.tick();
          R.child(R.slot($, "talents")).value = R.copy(R.at($.normal_talents, $.i));
        }
      }
      $.fid = R.int((R.lookup($.state, "next_fid", true) ?? 1));
      R.child(R.slot($, "state"), "next_fid").value = R.add($.fid, 1);
      $.alt_colors = R.copy(c.f.array_values(c.f.array_diff($.colors, R.list([R.copy($.color)]))));
      $.fs = R.dict([
        "id", R.copy($.fid),
        "serial", R.copy(c.f.sprintf("#%03d", $.fid)),
        "name", R.copy($.name),
        "memo", "",
        "flavor", R.copy($.flavor),
        "rarity", R.copy($.rarity),
        "gen", 1,
        "color", R.copy($.color),
        "sub_color", R.copy((R.bool(R.eq($.rarity, "SSR", true)) ? R.at($.alt_colors, 0) : "")),
        "sf1", R.copy(c.f.build_selfy_random_code($.color, $.rarity)),
        "output", R.copy(c.f.random_int(R.at($.rg, 0), R.at($.rg, 1))),
        "craft", R.copy(c.f.random_int(R.at($.rg, 0), R.at($.rg, 1))),
        "order", R.copy(c.f.random_int(R.at($.rg, 0), R.at($.rg, 1))),
        "talents", R.copy($.talents),
        "building_id", null
      ]);
      R.child(R.child(R.slot($, "state"), "fireseeds"), $.fid).value = R.copy($.fs);
      return $.fs;
      return null;
    } finally { R.release($); }
  });
  c.declare("build_create_building", function rule_build_create_building(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["state","type","level","is_wonder"], [0]);
    if (_args.length <= 2) $.level = 1;
    if (_args.length <= 3) $.is_wonder = false;
    try {
      $.bid = R.int((R.lookup($.state, "next_bid", true) ?? 1));
      R.child(R.slot($, "state"), "next_bid").value = R.add($.bid, 1);
      if (R.bool($.is_wonder)) {
        $.wcat = R.copy(R.at(c.f.build_wonders_catalog(), $.type));
        $.b = R.dict([
          "id", R.copy($.bid),
          "type", R.copy($.type),
          "is_wonder", true,
          "level", 4,
          "w", R.copy(R.at($.wcat, "w")),
          "h", R.copy(R.at($.wcat, "h")),
          "slots", R.copy(R.at($.wcat, "slots")),
          "sprite", R.copy(R.at($.wcat, "sprite")),
          "row", null,
          "col", null,
          "fireseeds", R.record(),
          "boon_prog", 0.0
        ]);
      } else {
        $.fams = R.copy(c.f.build_building_families());
        $.fam = R.copy(R.at($.fams, $.type));
        $.lvl = R.copy(c.f.max(1, c.f.min(R.at($.fam, "max_level"), R.int($.level))));
        $.sp_pool = R.copy((R.lookup(R.lookup($.fam, "sprites", true), $.lvl, true) ?? R.at(R.at($.fam, "sprites"), 1)));
        $.b = R.dict([
          "id", R.copy($.bid),
          "type", R.copy($.type),
          "is_wonder", false,
          "level", R.copy($.lvl),
          "w", R.copy(R.at($.fam, "w")),
          "h", R.copy(R.at($.fam, "h")),
          "slots", R.copy(R.at($.fam, "slots")),
          "sprite", R.copy(R.at($.sp_pool, c.f.random_int(0, (R.num(c.f.count($.sp_pool)) - R.num(1))))),
          "row", null,
          "col", null,
          "fireseeds", R.record(),
          "boon_prog", 0.0
        ]);
      }
      R.child(R.child(R.slot($, "state"), "buildings"), $.bid).value = R.copy($.b);
      return $.b;
      return null;
    } finally { R.release($); }
  });
  c.declare("build_new_account", function rule_build_new_account(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["now"]);
    $.state = R.dict([
      "rev", 1,
      "layout_rev", 1,
      "tutorial", false,
      "grid_size", 3,
      "budget", 240.0,
      "pending_budget", 0.0,
      "pending_qiegao", 0.0,
      "qiegao_day", R.copy(c.f.date("Y-m-d", $.now)),
      "qiegao_claimed_today", 0,
      "paperdoll_prog", 0.0,
      "last_tick", R.int($.now),
      "next_bid", 1,
      "next_fid", 1,
      "buildings", R.record(),
      "fireseeds", R.record(),
      "ready_boons", R.record(),
      "warehouse_boons", R.record(),
      "secretary_fid", null,
      "daily_pull", R.dict(["day", R.copy(c.f.date("Y-m-d", $.now)), "free_used", 0]),
      "pending_event", null,
      "last_event_ts", R.int($.now),
      "stats", R.dict(["pulls", 0, "merges", 0, "breeds", 0, "claimed_qiegao", 0, "claimed_boons", 0])
    ]);
    $.core = R.copy(c.f.build_create_building(R.slot($, "state"), "core_council", 1, false));
    R.child(R.child(R.child(R.slot($, "state"), "buildings"), R.at($.core, "id")), "row").value = 1;
    R.child(R.child(R.child(R.slot($, "state"), "buildings"), R.at($.core, "id")), "col").value = 1;
    $.shop = R.copy(c.f.build_create_building(R.slot($, "state"), "shop", 1, false));
    R.child(R.child(R.child(R.slot($, "state"), "buildings"), R.at($.shop, "id")), "row").value = 1;
    R.child(R.child(R.child(R.slot($, "state"), "buildings"), R.at($.shop, "id")), "col").value = 0;
    $.starter_fs = R.copy(c.f.build_create_fireseed(R.slot($, "state"), "N", "Y"));
    R.child(R.child(R.child(R.slot($, "state"), "buildings"), R.at($.shop, "id")), "fireseeds").value = R.list([R.copy(R.at($.starter_fs, "id"))]);
    R.child(R.child(R.child(R.slot($, "state"), "fireseeds"), R.at($.starter_fs, "id")), "building_id").value = R.copy(R.at($.shop, "id"));
    R.child(R.slot($, "state"), "secretary_fid").value = R.copy(R.at($.starter_fs, "id"));
    return $.state;
    return null;
  });
  c.declare("build_load_account", function rule_build_load_account(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["raw","now"]);
    if (R.bool((R.bool(R.eq($.raw, null, true)) || R.bool(R.eq($.raw, "", true))))) {
      return c.f.build_new_account($.now);
    }
    $.data = R.copy(c.f.json_decode(R.str($.raw), true));
    if (R.bool((R.bool(!R.bool(c.f.is_array($.data))) || R.bool(!R.bool((R.lookup($.data, "grid_size") != null && R.lookup($.data, "buildings") != null && R.lookup($.data, "fireseeds") != null)))))) {
      throw c.create("RuntimeException", ["⟪018257⟫"]);
    }
    R.modify(R.slot($, "data"), "+", R.dict([
      "rev", 1,
      "layout_rev", 1,
      "tutorial", false,
      "budget", 0.0,
      "pending_budget", 0.0,
      "pending_qiegao", 0.0,
      "qiegao_day", R.copy(c.f.date("Y-m-d", $.now)),
      "qiegao_claimed_today", 0,
      "paperdoll_prog", 0.0,
      "last_tick", R.int($.now),
      "ready_boons", R.record(),
      "warehouse_boons", R.record(),
      "secretary_fid", null,
      "daily_pull", R.dict(["day", R.copy(c.f.date("Y-m-d", $.now)), "free_used", 0]),
      "pending_event", null,
      "last_event_ts", R.int($.now),
      "stats", R.dict(["pulls", 0, "merges", 0, "breeds", 0, "claimed_qiegao", 0, "claimed_boons", 0])
    ]));
    return $.data;
    return null;
  });
  c.declare("build_active_sf1_codes", function rule_build_active_sf1_codes(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["state"]);
    $.codes = R.record();
    const _loop3Source = (R.lookup($.state, "fireseeds", true) ?? R.record());
    _loop3: for (const _loop3Key of R.keys(_loop3Source)) {
      c.tick();
      $.fs = R.copy(_loop3Source[_loop3Key]);
      if (R.bool(!R.bool(!R.bool(R.lookup($.fs, "sf1"))))) {
        R.child(R.slot($, "codes")).value = R.copy(R.at($.fs, "sf1"));
      }
    }
    return $.codes;
    return null;
  });
  c.declare("build_warehouse_capacity", function rule_build_warehouse_capacity(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["state"]);
    $.fams = R.copy(c.f.build_building_families());
    $.cap = 0;
    const _loop4Source = (R.lookup($.state, "buildings", true) ?? R.record());
    _loop4: for (const _loop4Key of R.keys(_loop4Source)) {
      c.tick();
      $.b = R.copy(_loop4Source[_loop4Key]);
      if (R.bool((R.bool((R.bool(R.eq((R.lookup($.b, "type", true) ?? ""), "func_warehouse", true)) && R.bool(!R.eq(R.at($.b, "row"), null, true)))) && R.bool(!R.eq(R.at($.b, "col"), null, true))))) {
        $.lvl = R.int((R.lookup($.b, "level", true) ?? 1));
        R.modify(R.slot($, "cap"), "+", R.int((R.lookup(R.lookup(R.lookup($.fams, "func_warehouse", true), "boon_cap", true), $.lvl, true) ?? 4)));
        const _loop5Source = (R.lookup($.b, "fireseeds", true) ?? R.record());
        _loop5: for (const _loop5Key of R.keys(_loop5Source)) {
          c.tick();
          $.fid = R.copy(_loop5Source[_loop5Key]);
          $.fs = R.copy((R.lookup(R.lookup($.state, "fireseeds", true), $.fid, true) ?? null));
          if (R.bool((R.bool($.fs) && R.bool(c.f.in_array("quartermaster", (R.lookup($.fs, "talents", true) ?? R.record()), true))))) {
            R.modify(R.slot($, "cap"), "+", 4);
          }
        }
      }
    }
    return $.cap;
    return null;
  });
  c.declare("build_has_placed_wonder", function rule_build_has_placed_wonder(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["state","wonder_type"]);
    if (_args.length <= 1) $.wonder_type = "";
    const _loop6Source = (R.lookup($.state, "buildings", true) ?? R.record());
    _loop6: for (const _loop6Key of R.keys(_loop6Source)) {
      c.tick();
      $.b = R.copy(_loop6Source[_loop6Key]);
      if (R.bool((R.bool((R.bool(!R.bool(R.lookup($.b, "is_wonder"))) || R.bool(R.eq(R.at($.b, "row"), null, true)))) || R.bool(R.eq(R.at($.b, "col"), null, true))))) {
        continue _loop6;
      }
      if (R.bool((R.bool(R.eq($.wonder_type, "", true)) || R.bool(R.eq(R.at($.b, "type"), $.wonder_type, true))))) {
        return true;
      }
    }
    return false;
    return null;
  });
  c.declare("build_compute_rates", function rule_build_compute_rates(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["state"]);
    $.cfg = R.copy(c.f.build_config());
    $.fams = R.copy(c.f.build_building_families());
    $.wonders = R.copy(c.f.build_wonders_catalog());
    $.cell_owner = R.record();
    const _loop7Source = R.at($.state, "buildings");
    _loop7: for (const _loop7Key of R.keys(_loop7Source)) {
      c.tick();
      $.bid = _loop7Key;
      $.b = R.copy(_loop7Source[_loop7Key]);
      if (R.bool((R.bool(R.eq(R.at($.b, "row"), null, true)) || R.bool(R.eq(R.at($.b, "col"), null, true))))) {
        continue _loop7;
      }
      _loop8: for (($.dr = 0); R.bool(((R.cmp($.dr, R.int(R.at($.b, "h"))) < 0))); R.increment(R.slot($, "dr"), 1, true)) {
        c.tick();
        _loop9: for (($.dc = 0); R.bool(((R.cmp($.dc, R.int(R.at($.b, "w"))) < 0))); R.increment(R.slot($, "dc"), 1, true)) {
          c.tick();
          R.child(R.slot($, "cell_owner"), (R.str((R.str(R.add(R.at($.b, "row"), $.dr)) + R.str(","))) + R.str(R.add(R.at($.b, "col"), $.dc)))).value = R.copy($.bid);
        }
      }
    }
    $.global_speed_mult = 1.0;
    $.global_budget_mult = 1.0;
    $.global_craft_Bonus = 0.0;
    $.extra_storage_hours = 0.0;
    $.event_mult = 1.0;
    const _loop10Source = R.at($.state, "buildings");
    _loop10: for (const _loop10Key of R.keys(_loop10Source)) {
      c.tick();
      $.b = R.copy(_loop10Source[_loop10Key]);
      if (R.bool((R.bool(R.eq(R.at($.b, "row"), null, true)) || R.bool(R.eq(R.at($.b, "col"), null, true))))) {
        continue _loop10;
      }
      if (R.bool(R.eq(R.at($.b, "type"), "wonder_azure_bridge", true))) {
        R.modify(R.slot($, "global_speed_mult"), "+", 0.15);
      }
      if (R.bool(R.eq(R.at($.b, "type"), "wonder_xuanwu", true))) {
        R.modify(R.slot($, "global_budget_mult"), "+", 0.30);
      }
      if (R.bool(R.eq(R.at($.b, "type"), "wonder_jishan", true))) {
        R.modify(R.slot($, "global_craft_Bonus"), "+", 12.0);
      }
      if (R.bool(R.eq(R.at($.b, "type"), "func_warehouse", true))) {
        const _loop11Source = (R.lookup($.b, "fireseeds", true) ?? R.record());
        _loop11: for (const _loop11Key of R.keys(_loop11Source)) {
          c.tick();
          $.fid = R.copy(_loop11Source[_loop11Key]);
          $.fs = R.copy((R.lookup(R.lookup($.state, "fireseeds", true), $.fid, true) ?? null));
          if (R.bool($.fs)) {
            R.modify(R.slot($, "extra_storage_hours"), "+", (R.num(R.int(R.at($.fs, "order"))) * R.num(0.1)));
          }
        }
      }
      if (R.bool(R.eq(R.at($.b, "type"), "park", true))) {
        const _loop12Source = (R.lookup($.b, "fireseeds", true) ?? R.record());
        _loop12: for (const _loop12Key of R.keys(_loop12Source)) {
          c.tick();
          $.fid = R.copy(_loop12Source[_loop12Key]);
          $.fs = R.copy((R.lookup(R.lookup($.state, "fireseeds", true), $.fid, true) ?? null));
          if (R.bool((R.bool($.fs) && R.bool((R.bool(R.eq(R.at($.fs, "color"), "B", true)) || R.bool(R.eq((R.lookup($.fs, "sub_color", true) ?? ""), "B", true))))))) {
            R.modify(R.slot($, "global_craft_Bonus"), "+", 4.0);
          }
        }
      }
      if (R.bool(R.eq(R.at($.b, "type"), "res", true))) {
        const _loop13Source = (R.lookup($.b, "fireseeds", true) ?? R.record());
        _loop13: for (const _loop13Key of R.keys(_loop13Source)) {
          c.tick();
          $.fid = R.copy(_loop13Source[_loop13Key]);
          $.fs = R.copy((R.lookup(R.lookup($.state, "fireseeds", true), $.fid, true) ?? null));
          if (R.bool((R.bool($.fs) && R.bool((R.bool(R.eq(R.at($.fs, "color"), "G", true)) || R.bool(R.eq((R.lookup($.fs, "sub_color", true) ?? ""), "G", true))))))) {
            $.event_mult = 2.0;
          }
        }
      }
    }
    $.b_fs_stats = R.record();
    const _loop14Source = R.at($.state, "buildings");
    _loop14: for (const _loop14Key of R.keys(_loop14Source)) {
      c.tick();
      $.bid = _loop14Key;
      $.b = R.copy(_loop14Source[_loop14Key]);
      if (R.bool((R.bool(R.eq(R.at($.b, "row"), null, true)) || R.bool(R.eq(R.at($.b, "col"), null, true))))) {
        continue _loop14;
      }
      $.colors = R.record();
      $.distinct_primary = R.record();
      const _loop15Source = (R.lookup($.b, "fireseeds", true) ?? R.record());
      _loop15: for (const _loop15Key of R.keys(_loop15Source)) {
        c.tick();
        $.fid = R.copy(_loop15Source[_loop15Key]);
        if (R.bool((R.lookup(R.lookup($.state, "fireseeds", true), $.fid) != null))) {
          $.fs = R.copy(R.at(R.at($.state, "fireseeds"), $.fid));
          R.child(R.slot($, "distinct_primary"), R.at($.fs, "color")).value = true;
          R.child(R.slot($, "colors")).value = R.copy(R.at($.fs, "color"));
          if (R.bool((R.bool(c.f.in_array("resonance", (R.lookup($.fs, "talents", true) ?? R.record()), true)) && R.bool(!R.bool(!R.bool(R.lookup($.fs, "sub_color"))))))) {
            R.child(R.slot($, "colors")).value = R.copy(R.at($.fs, "sub_color"));
          }
        }
      }
      $.colors = R.copy(c.f.array_values(c.f.array_unique($.colors)));
      $.partner_cnt = R.copy(c.f.max(0, (R.num(c.f.count($.distinct_primary)) - R.num(1))));
      $.out_sum = 0.0;
      $.craft_sum = 0.0;
      $.order_sum = 0.0;
      $.nb_out = 0.0;
      $.nb_craft = 0.0;
      $.talents_union = R.record();
      const _loop16Source = (R.lookup($.b, "fireseeds", true) ?? R.record());
      _loop16: for (const _loop16Key of R.keys(_loop16Source)) {
        c.tick();
        $.fid = R.copy(_loop16Source[_loop16Key]);
        if (R.bool(!R.bool((R.lookup(R.lookup($.state, "fireseeds", true), $.fid) != null)))) {
          continue _loop16;
        }
        $.fs = R.copy(R.at(R.at($.state, "fireseeds"), $.fid));
        $.tlist = R.copy((R.lookup($.fs, "talents", true) ?? R.record()));
        const _loop17Source = $.tlist;
        _loop17: for (const _loop17Key of R.keys(_loop17Source)) {
          c.tick();
          $.tk = R.copy(_loop17Source[_loop17Key]);
          R.child(R.slot($, "talents_union"), $.tk).value = true;
        }
        $.mult = 1.0;
        if (R.bool((R.bool(c.f.in_array("multicolor", $.tlist, true)) && R.bool((R.cmp($.partner_cnt, 0) > 0))))) {
          R.modify(R.slot($, "mult"), "+", (R.num(0.20) * R.num($.partner_cnt)));
        }
        $.fo = (R.num((R.num(R.at($.fs, "output")) * R.num($.mult))) * R.num((R.bool(c.f.in_array("early_shift", $.tlist, true)) ? 1.25 : 1.0)));
        $.fc = (R.num(R.at($.fs, "craft")) * R.num($.mult));
        $.fd = (R.num(R.at($.fs, "order")) * R.num($.mult));
        R.modify(R.slot($, "out_sum"), "+", $.fo);
        R.modify(R.slot($, "craft_sum"), "+", $.fc);
        R.modify(R.slot($, "order_sum"), "+", $.fd);
        if (R.bool(c.f.in_array("neighborly", $.tlist, true))) {
          R.modify(R.slot($, "nb_out"), "+", (R.num($.fo) * R.num(0.25)));
          R.modify(R.slot($, "nb_craft"), "+", (R.num($.fc) * R.num(0.25)));
        }
      }
      R.child(R.slot($, "b_fs_stats"), $.bid).value = R.dict([
        "colors", R.copy($.colors),
        "output", R.copy($.out_sum),
        "craft", R.copy($.craft_sum),
        "order", R.copy($.order_sum),
        "nb_out", R.copy($.nb_out),
        "nb_craft", R.copy($.nb_craft),
        "talents", R.copy(c.f.array_keys($.talents_union))
      ]);
    }
    $.per_building = R.record();
    $.total_budget_ph = 0.0;
    $.raw_qiegao_ph = R.num((R.lookup($.cfg, "base_qiegao_per_hour", true) ?? 0.25));
    $.paperdoll_ph = 0.0;
    const _loop18Source = R.at($.state, "buildings");
    _loop18: for (const _loop18Key of R.keys(_loop18Source)) {
      c.tick();
      $.bid = _loop18Key;
      $.b = R.copy(_loop18Source[_loop18Key]);
      if (R.bool((R.bool(R.eq(R.at($.b, "row"), null, true)) || R.bool(R.eq(R.at($.b, "col"), null, true))))) {
        continue _loop18;
      }
      $.st = R.copy(R.at($.b_fs_stats, $.bid));
      $.adj_bids = R.record();
      _loop19: for (($.dr = 0); R.bool(((R.cmp($.dr, R.int(R.at($.b, "h"))) < 0))); R.increment(R.slot($, "dr"), 1, true)) {
        c.tick();
        _loop20: for (($.dc = 0); R.bool(((R.cmp($.dc, R.int(R.at($.b, "w"))) < 0))); R.increment(R.slot($, "dc"), 1, true)) {
          c.tick();
          $.r = R.add(R.at($.b, "row"), $.dr);
          $.c = R.add(R.at($.b, "col"), $.dc);
          const _loop21Source = R.list([R.list([(-R.num(1)), 0]), R.list([1, 0]), R.list([0, (-R.num(1))]), R.list([0, 1])]);
          _loop21: for (const _loop21Key of R.keys(_loop21Source)) {
            c.tick();
            $.d = R.copy(_loop21Source[_loop21Key]);
            $.nk = (R.str((R.str(R.add($.r, R.at($.d, 0))) + R.str(","))) + R.str(R.add($.c, R.at($.d, 1))));
            if (R.bool((R.bool((R.lookup($.cell_owner, $.nk) != null)) && R.bool(!R.eq(R.at($.cell_owner, $.nk), $.bid, true))))) {
              R.child(R.slot($, "adj_bids"), R.at($.cell_owner, $.nk)).value = true;
            }
          }
        }
      }
      $.eff_out = R.copy(R.at($.st, "output"));
      $.eff_craft = R.add(R.at($.st, "craft"), $.global_craft_Bonus);
      $.speed_mult = R.copy($.global_speed_mult);
      $.budget_mult = R.copy($.global_budget_mult);
      $.storage_mult = 1.0;
      const _loop22Source = c.f.array_keys($.adj_bids);
      _loop22: for (const _loop22Key of R.keys(_loop22Source)) {
        c.tick();
        $.abid = R.copy(_loop22Source[_loop22Key]);
        $.nb = R.copy(R.at(R.at($.state, "buildings"), $.abid));
        $.nst = R.copy(R.at($.b_fs_stats, $.abid));
        R.modify(R.slot($, "eff_out"), "+", R.at($.nst, "nb_out"));
        R.modify(R.slot($, "eff_craft"), "+", R.at($.nst, "nb_craft"));
        if (R.bool(R.eq(R.at($.nb, "type"), "park", true))) {
          R.modify(R.slot($, "eff_craft"), "+", (R.num(4.0) * R.num(R.int(R.at($.nb, "level")))));
        }
        if (R.bool((R.bool(R.eq(R.at($.nb, "type"), "res", true)) && R.bool(c.f.in_array("R", R.at($.nst, "colors"), true))))) {
          R.modify(R.slot($, "speed_mult"), "+", 0.10);
        }
        if (R.bool((R.bool((R.bool(R.eq(R.at($.nb, "type"), "office", true)) && R.bool(c.f.in_array("Y", R.at($.nst, "colors"), true)))) && R.bool(R.eq(R.at($.b, "type"), "shop", true))))) {
          R.modify(R.slot($, "budget_mult"), "+", 0.20);
        }
        if (R.bool((R.bool(R.eq(R.at($.nb, "type"), "civic", true)) && R.bool(c.f.in_array("Y", R.at($.nst, "colors"), true))))) {
          R.modify(R.slot($, "storage_mult"), "+", 0.50);
        }
      }
      if (R.bool(c.f.in_array("perfectionist", R.at($.st, "talents"), true))) {
        R.modify(R.slot($, "speed_mult"), "*", 0.85);
        R.modify(R.slot($, "eff_craft"), "+", 12.0);
      }
      if (R.bool(c.f.in_array("early_shift", R.at($.st, "talents"), true))) {
        R.modify(R.slot($, "storage_mult"), "*", 0.80);
      }
      if (R.bool(c.f.in_array("night_watch", R.at($.st, "talents"), true))) {
        R.modify(R.slot($, "storage_mult"), "*", 2.00);
      }
      $.speed_factor = R.copy(c.f.max(0.3, (R.num($.speed_mult) * R.num(R.add(1.0, (R.num($.eff_out) * R.num(0.02)))))));
      $.base_cap = R.add(R.add(R.num((R.lookup($.cfg, "base_storage_hours", true) ?? 12)), $.extra_storage_hours), (R.num(R.at($.st, "order")) * R.num(0.12)));
      $.cap_hours = R.copy(c.f.min(R.num((R.lookup($.cfg, "max_storage_hours", true) ?? 36)), c.f.max(3.0, (R.num($.base_cap) * R.num($.storage_mult)))));
      if (R.bool(!R.bool(!R.bool(R.lookup($.b, "is_wonder"))))) {
        $.wc = R.copy(R.at($.wonders, R.at($.b, "type")));
        $.b_budget = (R.num((R.num(R.at($.wc, "base_budget_ph")) * R.num($.speed_factor))) * R.num($.budget_mult));
        $.b_qg = (R.num((R.lookup($.wc, "qiegao_ph", true) ?? 0)) * R.num((R.bool((R.cmp(c.f.count(R.at($.b, "fireseeds")), 0) > 0)) ? 1.0 : 0.4)));
        $.boon_ph = R.copy((R.bool((R.cmp(c.f.count(R.at($.b, "fireseeds")), 0) > 0)) ? R.arithmetic($.speed_factor, "/", R.at($.wc, "boon_hours")) : 0.0));
        if (R.bool((R.bool(R.eq(R.at($.b, "type"), "wonder_underlink", true)) && R.bool((R.cmp(c.f.count(R.at($.b, "fireseeds")), 0) > 0))))) {
          R.modify(R.slot($, "paperdoll_ph"), "+", (R.num(6.5) * R.num($.speed_factor)));
        }
      } else {
        $.fam = R.copy(R.at($.fams, R.at($.b, "type")));
        $.lvl = R.int(R.at($.b, "level"));
        $.has_fs = (R.cmp(c.f.count(R.at($.b, "fireseeds")), 0) > 0);
        $.active_scale = R.copy((R.bool(R.eq(R.at($.b, "type"), "core_council", true)) ? 1.0 : (R.bool($.has_fs) ? 1.0 : 0.35)));
        $.b_budget = (R.num((R.num((R.num((R.lookup(R.lookup($.fam, "base_budget_ph", true), $.lvl, true) ?? 15)) * R.num($.active_scale))) * R.num($.speed_factor))) * R.num($.budget_mult));
        $.b_qg = 0.0;
        if (R.bool((R.bool(R.eq(R.at($.b, "type"), "shop", true)) && R.bool($.has_fs)))) {
          $.b_qg = (R.num((R.lookup(R.lookup($.fam, "qiegao_ph", true), $.lvl, true) ?? 0.10)) * R.num((R.bool(c.f.in_array("Y", R.at($.st, "colors"), true)) ? 1.8 : 1.0)));
          if (R.bool(c.f.in_array("abacus", R.at($.st, "talents"), true))) {
            R.modify(R.slot($, "b_qg"), "+", 0.08);
          }
          if (R.bool((R.bool(c.f.in_array("W", R.at($.st, "colors"), true)) || R.bool(c.f.in_array("B", R.at($.st, "colors"), true))))) {
            $.pd_rate = (R.num(R.add(1.2, (R.num(0.6) * R.num($.lvl)))) * R.num((R.bool(c.f.in_array("mannequin", R.at($.st, "talents"), true)) ? 2.0 : 1.0)));
            R.modify(R.slot($, "paperdoll_ph"), "+", $.pd_rate);
          }
        }
        $.boon_ph = R.copy((R.bool((R.bool(!R.bool(!R.bool(R.lookup($.fam, "boon_hours")))) && R.bool($.has_fs))) ? R.arithmetic((R.num($.speed_factor) * R.num(R.add(0.85, (R.num(0.18) * R.num($.lvl))))), "/", R.at($.fam, "boon_hours")) : 0.0));
      }
      R.modify(R.slot($, "total_budget_ph"), "+", $.b_budget);
      R.modify(R.slot($, "raw_qiegao_ph"), "+", $.b_qg);
      R.child(R.slot($, "per_building"), $.bid).value = R.dict([
        "budget_ph", R.copy(c.f.round($.b_budget, 2)),
        "boon_ph", R.copy(c.f.round($.boon_ph, 4)),
        "craft", R.copy(c.f.round($.eff_craft, 1)),
        "cap_hours", R.copy(c.f.round($.cap_hours, 1)),
        "colors", R.copy(R.at($.st, "colors")),
        "talents", R.copy(R.at($.st, "talents"))
      ]);
    }
    $.capped_qg_ph = R.copy(c.f.min(R.num((R.lookup($.cfg, "max_qiegao_per_hour", true) ?? 1.20)), $.raw_qiegao_ph));
    return R.dict([
      "budget_ph", R.copy(c.f.round($.total_budget_ph, 2)),
      "qiegao_ph", R.copy(c.f.round($.capped_qg_ph, 3)),
      "budget_per_hour", R.copy(c.f.round($.total_budget_ph, 2)),
      "qiegao_per_hour", R.copy(c.f.round($.capped_qg_ph, 3)),
      "paperdoll_ph", R.copy(c.f.round($.paperdoll_ph, 2)),
      "event_mult", R.copy($.event_mult),
      "buildings", R.copy($.per_building)
    ]);
    return null;
  });
  c.declare("build_pick_boon_rarity", function rule_build_pick_boon_rarity(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["craft","is_wonder","type","colors"]);
    $.ssr_w = R.add(c.f.max(0, R.int(c.f.floor((R.num((R.num($.craft) - R.num(18))) * R.num(0.45))))), (R.bool($.is_wonder) ? 8 : 0));
    if (R.bool((R.bool(R.eq($.type, "wonder_xuanwu", true)) && R.bool((R.cmp(c.f.count($.colors), 3) >= 0))))) {
      R.modify(R.slot($, "ssr_w"), "+", 14);
    }
    if (R.bool(R.eq($.type, "wonder_jishan", true))) {
      R.modify(R.slot($, "ssr_w"), "+", 16);
    }
    $.sr_w = R.add(c.f.max(4, R.int(c.f.floor((R.num($.craft) * R.num(0.9))))), (R.bool($.is_wonder) ? 25 : 0));
    $.r_w = R.copy(c.f.max(18, R.int(c.f.floor(R.add(24, (R.num($.craft) * R.num(0.8)))))));
    $.n_w = R.copy((R.bool($.is_wonder) ? 10 : 55));
    $.total = R.add(R.add(R.add($.ssr_w, $.sr_w), $.r_w), $.n_w);
    $.roll = R.copy(c.f.random_int(1, $.total));
    if (R.bool((R.cmp($.roll, $.ssr_w) <= 0))) {
      return "SSR";
    }
    if (R.bool((R.cmp($.roll, R.add($.ssr_w, $.sr_w)) <= 0))) {
      return "SR";
    }
    if (R.bool((R.cmp($.roll, R.add(R.add($.ssr_w, $.sr_w), $.r_w)) <= 0))) {
      return "R";
    }
    return "N";
    return null;
  });
  c.declare("build_settle_passive", function rule_build_settle_passive(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["state","now"], [0]);
    try {
      $.cfg = R.copy(c.f.build_config());
      $.today = R.copy(c.f.date("Y-m-d", $.now));
      if (R.bool(!R.eq((R.lookup($.state, "qiegao_day", true) ?? ""), $.today, true))) {
        R.child(R.slot($, "state"), "qiegao_day").value = R.copy($.today);
        R.child(R.slot($, "state"), "qiegao_claimed_today").value = 0;
      }
      if (R.bool(!R.eq((R.lookup(R.lookup($.state, "daily_pull", true), "day", true) ?? ""), $.today, true))) {
        R.child(R.slot($, "state"), "daily_pull").value = R.dict(["day", R.copy($.today), "free_used", 0]);
      }
      $.elapsed = R.copy(c.f.max(0, (R.num(R.int($.now)) - R.num(R.int((R.lookup($.state, "last_tick", true) ?? $.now))))));
      $.rates = R.copy(c.f.build_compute_rates($.state));
      if (R.bool((R.cmp($.elapsed, 5) < 0))) {
        return $.rates;
      }
      $.hours_raw = R.arithmetic($.elapsed, "/", 3600.0);
      const _loop23Source = R.at($.rates, "buildings");
      _loop23: for (const _loop23Key of R.keys(_loop23Source)) {
        c.tick();
        $.bid = _loop23Key;
        $.br = R.copy(_loop23Source[_loop23Key]);
        $.eff_h = R.copy(c.f.min($.hours_raw, R.at($.br, "cap_hours")));
        R.child(R.slot($, "state"), "pending_budget").value = R.copy(c.f.min(999999.0, R.add((R.lookup($.state, "pending_budget", true) ?? 0.0), (R.num(R.at($.br, "budget_ph")) * R.num($.eff_h)))));
        if (R.bool((R.bool((R.cmp(R.at($.br, "boon_ph"), 0) > 0)) && R.bool((R.cmp(c.f.count(R.at($.state, "ready_boons")), 12) < 0))))) {
          $.prog = R.add((R.lookup(R.lookup(R.lookup($.state, "buildings", true), $.bid, true), "boon_prog", true) ?? 0.0), (R.num(R.at($.br, "boon_ph")) * R.num($.eff_h)));
          _loop24: while (R.bool((R.bool((R.cmp($.prog, 1.0) >= 0)) && R.bool((R.cmp(c.f.count(R.at($.state, "ready_boons")), 12) < 0))))) {
            c.tick();
            R.modify(R.slot($, "prog"), "-", 1.0);
            $.b = R.copy(R.at(R.at($.state, "buildings"), $.bid));
            $.rarity = R.copy(c.f.build_pick_boon_rarity(R.at($.br, "craft"), !R.bool(!R.bool(R.lookup($.b, "is_wonder"))), R.at($.b, "type"), R.at($.br, "colors")));
            if (R.bool((R.bool((R.bool(R.eq(R.at($.b, "type"), "wonder_underlink", true)) && R.bool(c.f.in_array("Y", R.at($.br, "colors"), true)))) && R.bool(c.f.in_array("B", R.at($.br, "colors"), true))))) {
              $.r2 = R.copy(c.f.build_pick_boon_rarity(R.add(R.at($.br, "craft"), 8), true, R.at($.b, "type"), R.at($.br, "colors")));
              $.order_rank = R.dict(["N", 1, "R", 2, "SR", 3, "SSR", 4]);
              if (R.bool((R.cmp(R.at($.order_rank, $.r2), R.at($.order_rank, $.rarity)) > 0))) {
                $.rarity = R.copy($.r2);
              }
            }
            R.child(R.child(R.slot($, "state"), "ready_boons")).value = R.copy(c.f.build_roll_boon(R.at($.b, "type"), R.at($.br, "colors"), $.rarity));
          }
          R.child(R.child(R.child(R.slot($, "state"), "buildings"), $.bid), "boon_prog").value = R.copy(c.f.round(c.f.min(0.99, $.prog), 4));
        }
      }
      $.qg_cap_hours = R.num((R.lookup($.cfg, "max_qiegao_cap_hours", true) ?? 24));
      $.qg_max_pool = R.copy(c.f.round((R.num(R.at($.rates, "qiegao_ph")) * R.num($.qg_cap_hours)), 3));
      $.qg_eff_h = R.copy(c.f.min($.hours_raw, $.qg_cap_hours));
      R.child(R.slot($, "state"), "pending_qiegao").value = R.copy(c.f.min($.qg_max_pool, R.add((R.lookup($.state, "pending_qiegao", true) ?? 0.0), (R.num(R.at($.rates, "qiegao_ph")) * R.num($.qg_eff_h)))));
      if (R.bool((R.cmp(R.at($.rates, "paperdoll_ph"), 0) > 0))) {
        $.pd_h = R.copy(c.f.min($.hours_raw, 18.0));
        R.child(R.slot($, "state"), "paperdoll_prog").value = R.copy(c.f.min(300.0, R.add((R.lookup($.state, "paperdoll_prog", true) ?? 0.0), (R.num(R.at($.rates, "paperdoll_ph")) * R.num($.pd_h)))));
      }
      $.ev_cd = R.int(R.arithmetic(14400, "/", c.f.max(1.0, R.at($.rates, "event_mult"))));
      if (R.bool((R.bool(!R.bool(R.lookup($.state, "pending_event"))) && R.bool((R.cmp((R.num($.now) - R.num(R.int((R.lookup($.state, "last_event_ts", true) ?? 0)))), $.ev_cd) >= 0))))) {
        $.pool = R.copy(c.f.build_daily_events_pool());
        R.child(R.slot($, "state"), "pending_event").value = R.copy(R.at($.pool, c.f.random_int(0, (R.num(c.f.count($.pool)) - R.num(1)))));
        R.child(R.slot($, "state"), "last_event_ts").value = R.int($.now);
      }
      R.child(R.slot($, "state"), "last_tick").value = R.int($.now);
      return $.rates;
      return null;
    } finally { R.release($); }
  });
  c.declare("build_grant_achievements", function rule_build_grant_achievements(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["state","user","notices"], [0,1,2]);
    try {
      $.ach = R.copy((R.bool(c.f.is_array(R.at($.user, "achrev"))) ? R.at($.user, "achrev") : c.f.json_decode(R.str((R.lookup($.user, "achrev", true) ?? "")), true)));
      if (R.bool(!R.bool(c.f.is_array($.ach)))) {
        $.ach = R.record();
      }
      $.nicks = R.copy((R.bool(c.f.is_array(R.at($.user, "nicksrev"))) ? R.at($.user, "nicksrev") : c.f.json_decode(R.str((R.lookup($.user, "nicksrev", true) ?? "")), true)));
      if (R.bool((R.bool((R.bool(!R.bool(c.f.is_array($.nicks))) || R.bool(!R.bool((R.lookup($.nicks, "nicks") != null))))) || R.bool(!R.bool(c.f.is_array(R.at($.nicks, "nicks"))))))) {
        $.nicks = R.dict(["nicks", R.list([0])]);
      }
      $.has_2x2_wonder = false;
      $.has_3x3_wonder = false;
      const _loop25Source = R.at($.state, "buildings");
      _loop25: for (const _loop25Key of R.keys(_loop25Source)) {
        c.tick();
        $.b = R.copy(_loop25Source[_loop25Key]);
        if (R.bool((R.bool(!R.bool(!R.bool(R.lookup($.b, "is_wonder")))) && R.bool(!R.eq(R.at($.b, "row"), null, true))))) {
          if (R.bool((R.cmp(R.int(R.at($.b, "w")), 3) >= 0))) {
            $.has_3x3_wonder = true;
          } else {
            $.has_2x2_wonder = true;
          }
        }
      }
      $.has_gen3_or_ssr = false;
      const _loop26Source = R.at($.state, "fireseeds");
      _loop26: for (const _loop26Key of R.keys(_loop26Source)) {
        c.tick();
        $.fs = R.copy(_loop26Source[_loop26Key]);
        if (R.bool((R.bool((R.cmp((R.lookup($.fs, "gen", true) ?? 1), 3) >= 0)) || R.bool(R.eq((R.lookup($.fs, "rarity", true) ?? ""), "SSR", true))))) {
          $.has_gen3_or_ssr = true;
          break _loop26;
        }
      }
      $.cat = R.copy(c.f.account_reward_catalog());
      $.checks = R.dict([
        661, R.dict(["cond", (R.cmp(R.int(R.at($.state, "grid_size")), 4) >= 0), "title", 9361]),
        662, R.dict(["cond", (R.bool($.has_2x2_wonder) || R.bool($.has_3x3_wonder)), "title", 9362]),
        663, R.dict(["cond", R.copy($.has_gen3_or_ssr), "title", 9363]),
        664, R.dict(["cond", (R.bool((R.cmp(R.int(R.at($.state, "grid_size")), 7) >= 0)) && R.bool($.has_3x3_wonder)), "title", 9364])
      ]);
      const _loop27Source = $.checks;
      _loop27: for (const _loop27Key of R.keys(_loop27Source)) {
        c.tick();
        $.aid = _loop27Key;
        $.rule = R.copy(_loop27Source[_loop27Key]);
        if (R.bool((R.bool(!R.bool(R.at($.rule, "cond"))) || R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.ach, $.aid, true), "l"))))))) {
          continue _loop27;
        }
        $.adef = R.copy((R.lookup(R.lookup($.cat, "achievements", true), $.aid, true) ?? R.record()));
        $.c1 = R.int((R.lookup(R.lookup($.adef, "c1", true), 0, true) ?? 0));
        $.c2 = R.int((R.lookup(R.lookup($.adef, "c2", true), 0, true) ?? 0));
        $.aname = R.str((R.lookup(R.lookup($.adef, "name", true), 0, true) ?? (R.str("#") + R.str($.aid))));
        $.tname = R.str((R.lookup(R.lookup($.cat, "titles", true), R.at($.rule, "title"), true) ?? (R.str("#") + R.str(R.at($.rule, "title")))));
        R.child(R.slot($, "ach"), $.aid).value = R.dict(["l", 1, "v", 1]);
        R.child(R.slot($, "user"), "credits").value = R.add(R.int((R.lookup($.user, "credits", true) ?? 0)), $.c1);
        R.child(R.slot($, "user"), "credits2").value = R.add(R.int((R.lookup($.user, "credits2", true) ?? 0)), $.c2);
        if (R.bool(!R.bool(c.f.in_array(R.at($.rule, "title"), R.at($.nicks, "nicks"), false)))) {
          R.child(R.child(R.slot($, "nicks"), "nicks")).value = R.copy(R.at($.rule, "title"));
        }
        R.child(R.slot($, "notices")).value = (R.str((R.str((R.str((R.str((R.str((R.str("⟪018258⟫") + R.str($.aname))) + R.str("⟪018259⟫"))) + R.str($.tname))) + R.str("】（+"))) + R.str($.c2))) + R.str(" ⟪018260⟫"));
      }
      R.child(R.slot($, "user"), "achrev").value = R.copy(c.f.build_json($.ach));
      R.child(R.slot($, "user"), "nicksrev").value = R.copy(c.f.build_json($.nicks));
      return null;
    } finally { R.release($); }
  });
  c.declare("build_validate_placement", function rule_build_validate_placement(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["state","b_id","row","col","w","h","edge"]);
    if (_args.length <= 6) $.edge = "";
    $.n = R.int(R.at($.state, "grid_size"));
    if (R.bool((R.bool((R.bool((R.bool((R.cmp($.row, 0) < 0)) || R.bool((R.cmp($.col, 0) < 0)))) || R.bool((R.cmp(R.add($.row, $.h), $.n) > 0)))) || R.bool((R.cmp(R.add($.col, $.w), $.n) > 0))))) {
      throw c.create("InvalidArgumentException", ["⟪018261⟫"]);
    }
    if (R.bool((R.bool(R.eq($.edge, "water", true)) && R.bool((R.bool((R.cmp($.n, 5) < 0)) || R.bool(!R.eq(R.add($.col, $.w), $.n, true))))))) {
      throw c.create("InvalidArgumentException", ["⟪018262⟫"]);
    }
    if (R.bool((R.bool(R.eq($.edge, "hill", true)) && R.bool((R.bool((R.cmp($.n, 6) < 0)) || R.bool(!R.eq($.row, 0, true))))))) {
      throw c.create("InvalidArgumentException", ["⟪018263⟫"]);
    }
    const _loop28Source = R.at($.state, "buildings");
    _loop28: for (const _loop28Key of R.keys(_loop28Source)) {
      c.tick();
      $.other_id = _loop28Key;
      $.ob = R.copy(_loop28Source[_loop28Key]);
      if (R.bool((R.bool((R.bool(R.eq(R.int($.other_id), R.int($.b_id), true)) || R.bool(R.eq(R.at($.ob, "row"), null, true)))) || R.bool(R.eq(R.at($.ob, "col"), null, true))))) {
        continue _loop28;
      }
      $.overlap_r = (R.bool((R.cmp($.row, R.add(R.at($.ob, "row"), R.at($.ob, "h"))) < 0)) && R.bool((R.cmp(R.add($.row, $.h), R.at($.ob, "row")) > 0)));
      $.overlap_c = (R.bool((R.cmp($.col, R.add(R.at($.ob, "col"), R.at($.ob, "w"))) < 0)) && R.bool((R.cmp(R.add($.col, $.w), R.at($.ob, "col")) > 0)));
      if (R.bool((R.bool($.overlap_r) && R.bool($.overlap_c)))) {
        throw c.create("InvalidArgumentException", ["⟪018264⟫"]);
      }
    }
    return null;
  });
  c.declare("build_apply_action", function rule_build_apply_action(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["state","user","input","now","layout_dirty","unlinked_sf1"], [0,1,4,5]);
    try {
      $.cfg = R.copy(c.f.build_config());
      $.action = R.str((R.lookup($.input, "action", true) ?? "status"));
      $.notices = R.record();
      if (R.bool(R.eq($.action, "status", true))) {
        return R.dict(["notices", R.copy($.notices)]);
      }
      if (R.bool((R.bool(R.eq($.action, "tutorial_seen", true)) || R.bool(R.eq($.action, "tutorial_done", true))))) {
        R.child(R.slot($, "state"), "tutorial").value = true;
        return R.dict(["notices", R.list(["⟪018265⟫"])]);
      }
      if (R.bool(R.eq($.action, "claim_event", true))) {
        if (R.bool(!R.bool(R.lookup($.state, "pending_event")))) {
          throw c.create("InvalidArgumentException", ["⟪018266⟫"]);
        }
        $.ev = R.copy(R.at($.state, "pending_event"));
        $.gain = R.int((R.lookup($.ev, "budget", true) ?? 100));
        R.child(R.slot($, "state"), "budget").value = R.copy(c.f.round(R.add(R.at($.state, "budget"), $.gain), 2));
        R.child(R.slot($, "state"), "pending_event").value = null;
        R.child(R.slot($, "state"), "last_event_ts").value = R.int($.now);
        return R.dict([
          "notices", R.list([(R.str((R.str((R.str((R.str((R.str(R.at($.ev, "speaker")) + R.str("："))) + R.str(R.at($.ev, "text")))) + R.str("⟪018267⟫ "))) + R.str($.gain))) + R.str(" ⟪018268⟫"))])
        ]);
      }
      if (R.bool((R.bool(R.eq($.action, "claim_all", true)) || R.bool(R.eq($.action, "claim", true))))) {
        $.got = R.record();
        if (R.bool((R.cmp(R.at($.state, "pending_budget"), 1.0) >= 0))) {
          $.b_add = R.copy(c.f.floor(R.at($.state, "pending_budget")));
          R.child(R.slot($, "state"), "pending_budget").value = R.copy(c.f.round((R.num(R.at($.state, "pending_budget")) - R.num($.b_add)), 3));
          R.child(R.slot($, "state"), "budget").value = R.copy(c.f.round(R.add(R.at($.state, "budget"), $.b_add), 2));
          R.child(R.slot($, "got")).value = (R.str(R.int($.b_add)) + R.str(" ⟪011853⟫"));
        }
        $.daily_cap = R.int(c.f.floor((R.num((R.lookup($.cfg, "max_qiegao_per_hour", true) ?? 1.20)) * R.num(24))));
        $.qg_room = R.copy(c.f.max(0, (R.num($.daily_cap) - R.num(R.int((R.lookup($.state, "qiegao_claimed_today", true) ?? 0))))));
        $.qg_ready = R.int(c.f.floor((R.lookup($.state, "pending_qiegao", true) ?? 0.0)));
        $.qg_take = R.copy(c.f.min($.qg_room, $.qg_ready));
        if (R.bool((R.cmp($.qg_take, 0) > 0))) {
          R.child(R.slot($, "state"), "pending_qiegao").value = R.copy(c.f.round((R.num(R.at($.state, "pending_qiegao")) - R.num($.qg_take)), 3));
          R.child(R.slot($, "state"), "qiegao_claimed_today").value = R.add(R.int(R.at($.state, "qiegao_claimed_today")), $.qg_take);
          R.child(R.slot($, "user"), "credits2").value = R.add(R.int(R.at($.user, "credits2")), $.qg_take);
          R.child(R.child(R.slot($, "state"), "stats"), "claimed_qiegao").value = R.add(R.int((R.lookup(R.lookup($.state, "stats", true), "claimed_qiegao", true) ?? 0)), $.qg_take);
          R.child(R.slot($, "got")).value = (R.str($.qg_take) + R.str(" ⟪008732⟫"));
        } else if (R.bool((R.bool((R.cmp($.qg_ready, 0) > 0)) && R.bool(R.eq($.qg_room, 0, true))))) {
          R.child(R.slot($, "notices")).value = "⟪018269⟫";
        }
        if (R.bool(!R.bool(!R.bool(R.lookup($.state, "ready_boons"))))) {
          $.wh_cap = R.copy(c.f.build_warehouse_capacity($.state));
          $.account_queue = R.copy(c.f.account_boons_load((R.lookup($.user, "boons", true) ?? "")));
          $.moved = 0;
          _loop29: while (R.bool(!R.bool(!R.bool(R.lookup($.state, "ready_boons"))))) {
            c.tick();
            if (R.bool((R.cmp($.wh_cap, 0) > 0))) {
              if (R.bool((R.cmp(c.f.count(R.at($.state, "warehouse_boons")), $.wh_cap) >= 0))) {
                R.child(R.slot($, "notices")).value = (R.str((R.str("⟪018270⟫") + R.str($.wh_cap))) + R.str(" ⟪018271⟫"));
                break _loop29;
              }
              R.child(R.child(R.slot($, "state"), "warehouse_boons")).value = R.copy(c.f.array_shift(R.child(R.slot($, "state"), "ready_boons")));
              R.increment(R.slot($, "moved"), 1, true);
            } else {
              if (R.bool((R.cmp(c.f.count($.account_queue), 10) >= 0))) {
                R.child(R.slot($, "notices")).value = "⟪018272⟫";
                break _loop29;
              }
              R.child(R.slot($, "account_queue")).value = R.copy(c.f.account_boon_validate(c.f.array_shift(R.child(R.slot($, "state"), "ready_boons"))));
              R.increment(R.slot($, "moved"), 1, true);
            }
          }
          if (R.bool((R.cmp($.moved, 0) > 0))) {
            R.child(R.slot($, "user"), "boons").value = R.copy(c.f.build_json($.account_queue));
            R.child(R.child(R.slot($, "state"), "stats"), "claimed_boons").value = R.add(R.int((R.lookup(R.lookup($.state, "stats", true), "claimed_boons", true) ?? 0)), $.moved);
            R.child(R.slot($, "got")).value = (R.str((R.str($.moved) + R.str(" ⟪018273⟫"))) + R.str((R.bool((R.cmp($.wh_cap, 0) > 0)) ? "⟪018274⟫" : "⟪018275⟫")));
          }
        }
        if (R.bool((R.cmp((R.lookup($.state, "paperdoll_prog", true) ?? 0.0), 100.0) >= 0))) {
          $.pd_state = R.copy(c.f.paperdoll_load((R.lookup($.user, "paperdoll", true) ?? "")));
          $.unlocked = R.copy((R.lookup($.pd_state, "unlocked", true) ?? R.record()));
          $.pool = R.copy(c.f.build_paperdoll_pool());
          $.missing = R.copy(c.f.array_values(c.f.array_diff(c.f.array_keys($.pool), $.unlocked)));
          _loop30: while (R.bool((R.cmp(R.at($.state, "paperdoll_prog"), 100.0) >= 0))) {
            c.tick();
            R.child(R.slot($, "state"), "paperdoll_prog").value = R.copy(c.f.round((R.num(R.at($.state, "paperdoll_prog")) - R.num(100.0)), 2));
            if (R.bool(!R.bool(!R.bool($.missing)))) {
              $.pick = R.copy(R.at($.missing, c.f.random_int(0, (R.num(c.f.count($.missing)) - R.num(1)))));
              R.child(R.slot($, "unlocked")).value = R.copy($.pick);
              $.missing = R.copy(c.f.array_values(c.f.array_diff($.missing, R.list([R.copy($.pick)]))));
              R.child(R.slot($, "pd_state"), "unlocked").value = R.copy(c.f.array_values(c.f.array_unique($.unlocked)));
              R.child(R.slot($, "user"), "paperdoll").value = R.copy(c.f.paperdoll_json($.pd_state));
              R.child(R.slot($, "got")).value = (R.str((R.str("⟪018276⟫") + R.str(R.at($.pool, $.pick)))) + R.str("」"));
            } else {
              R.child(R.slot($, "state"), "budget").value = R.copy(c.f.round(R.add(R.at($.state, "budget"), 180), 2));
              R.child(R.slot($, "got")).value = "⟪018277⟫";
            }
          }
        }
        const _loop31Source = R.at($.state, "buildings");
        _loop31: for (const _loop31Key of R.keys(_loop31Source)) {
          c.tick();
          $.b = R.copy(_loop31Source[_loop31Key]);
          if (R.bool((R.bool((R.bool(!R.eq(R.at($.b, "row"), null, true)) && R.bool(R.eq(R.at($.b, "type"), "res", true)))) && R.bool((R.cmp(c.f.count(R.at($.state, "fireseeds")), 60) < 0))))) {
            const _loop32Source = (R.lookup($.b, "fireseeds", true) ?? R.record());
            _loop32: for (const _loop32Key of R.keys(_loop32Source)) {
              c.tick();
              $.fid = R.copy(_loop32Source[_loop32Key]);
              $.fs = R.copy((R.lookup(R.lookup($.state, "fireseeds", true), $.fid, true) ?? null));
              if (R.bool((R.bool((R.bool($.fs) && R.bool(R.eq(R.at($.fs, "color"), "B", true)))) && R.bool((R.cmp(c.f.random_int(1, 100), 3) <= 0))))) {
                $.wild = R.copy(c.f.build_create_fireseed(R.slot($, "state"), (R.bool((R.cmp(c.f.random_int(1, 100), 25) <= 0)) ? "R" : "N")));
                R.child(R.slot($, "got")).value = (R.str((R.str((R.str("⟪018278⟫ ") + R.str(R.at($.wild, "serial")))) + R.str(" "))) + R.str(R.at($.wild, "name")));
                break _loop31;
              }
            }
          }
        }
        if (R.bool((R.bool(!R.bool($.got)) && R.bool(!R.bool($.notices))))) {
          R.child(R.slot($, "notices")).value = "⟪018279⟫";
        } else if (R.bool($.got)) {
          c.f.array_unshift(R.slot($, "notices"), (R.str((R.str("⟪018280⟫") + R.str(c.f.implode("、", $.got)))) + R.str("。")));
        }
        return R.dict(["notices", R.copy($.notices)]);
      }
      if (R.bool((R.bool(R.eq($.action, "pull", true)) || R.bool(R.eq($.action, "gacha", true))))) {
        $.pool = R.str((R.lookup($.input, "pool", true) ?? "normal"));
        $.count = R.int((R.lookup($.input, "count", true) ?? 1));
        if (R.bool((R.bool(!R.bool(c.f.in_array($.pool, R.list(["normal", "deep"]), true))) || R.bool(!R.bool(c.f.in_array($.count, R.list([1, 5, 10]), true)))))) {
          throw c.create("InvalidArgumentException", ["⟪018281⟫/⟪018282⟫/⟪018283⟫"]);
        }
        if (R.bool((R.cmp(R.add(c.f.count(R.at($.state, "buildings")), $.count), 85) > 0))) {
          throw c.create("InvalidArgumentException", ["⟪018284⟫"]);
        }
        if (R.bool((R.cmp(R.add(c.f.count(R.at($.state, "fireseeds")), $.count), 85) > 0))) {
          throw c.create("InvalidArgumentException", ["⟪018285⟫"]);
        }
        $.free_avail = R.copy(c.f.max(0, (R.num(R.int((R.lookup($.cfg, "daily_free_pulls", true) ?? 1))) - R.num(R.int((R.lookup(R.lookup($.state, "daily_pull", true), "free_used", true) ?? 0))))));
        if (R.bool(R.eq($.pool, "normal", true))) {
          $.use_free = R.copy((R.bool((R.bool(R.eq($.count, 1, true)) && R.bool((R.cmp($.free_avail, 0) > 0)))) ? 1 : 0));
          $.cost_budget = (R.num((R.num($.count) - R.num($.use_free))) * R.num(R.int((R.lookup($.cfg, "normal_pull_budget", true) ?? 200))));
          if (R.bool((R.cmp(R.at($.state, "budget"), $.cost_budget) < 0))) {
            throw c.create("InvalidArgumentException", [(R.str((R.str("⟪018286⟫ ") + R.str($.cost_budget))) + R.str(" ⟪018287⟫"))]);
          }
          R.child(R.slot($, "state"), "budget").value = R.copy(c.f.round((R.num(R.at($.state, "budget")) - R.num($.cost_budget)), 2));
          R.modify(R.child(R.child(R.slot($, "state"), "daily_pull"), "free_used"), "+", $.use_free);
        } else {
          $.unit = R.int((R.lookup($.cfg, "deep_pull_qiegao", true) ?? 30));
          $.disc = R.copy((R.bool(R.eq($.count, 10, true)) ? 0.8 : (R.bool(R.eq($.count, 5, true)) ? 0.9 : 1.0)));
          $.cost_qg = R.int(c.f.round((R.num((R.num($.unit) * R.num($.count))) * R.num($.disc))));
          if (R.bool((R.cmp(R.int(R.at($.user, "credits2")), $.cost_qg) < 0))) {
            throw c.create("InvalidArgumentException", [(R.str((R.str("⟪018288⟫ ") + R.str($.cost_qg))) + R.str(" ⟪018289⟫"))]);
          }
          R.child(R.slot($, "user"), "credits2").value = (R.num(R.int(R.at($.user, "credits2"))) - R.num($.cost_qg));
        }
        $.prod_types = R.list(["shop", "edu", "res", "office", "civic", "park", "func_warehouse"]);
        $.normal_weights = R.dict(["shop", 20, "edu", 16, "res", 18, "office", 15, "civic", 13, "park", 12, "func_warehouse", 6]);
        $.pulled = R.record();
        $.sr_plus_hit = false;
        $.pulled_ssr_names = R.record();
        _loop33: for (($.i = 0); R.bool(((R.cmp($.i, $.count) < 0))); R.increment(R.slot($, "i"), 1, true)) {
          c.tick();
          $.roll_b = R.copy(c.f.random_int(1, 100));
          $.acc = 0;
          $.picked_type = "shop";
          const _loop34Source = $.normal_weights;
          _loop34: for (const _loop34Key of R.keys(_loop34Source)) {
            c.tick();
            $.tk = _loop34Key;
            $.w = R.copy(_loop34Source[_loop34Key]);
            R.modify(R.slot($, "acc"), "+", $.w);
            if (R.bool((R.cmp($.roll_b, $.acc) <= 0))) {
              $.picked_type = R.copy($.tk);
              break _loop34;
            }
          }
          $.b_lvl = R.copy((R.bool((R.bool(R.eq($.pool, "deep", true)) && R.bool((R.cmp(c.f.random_int(1, 100), 28) <= 0)))) ? 2 : 1));
          $.new_b = R.copy(c.f.build_create_building(R.slot($, "state"), $.picked_type, $.b_lvl, false));
          $.r_roll = R.copy(c.f.random_int(1, 100));
          if (R.bool(R.eq($.pool, "deep", true))) {
            if (R.bool((R.bool((R.bool(R.eq($.count, 10, true)) && R.bool(R.eq($.i, 9, true)))) && R.bool(!R.bool($.sr_plus_hit))))) {
              $.fs_rarity = R.copy((R.bool((R.cmp(c.f.random_int(1, 100), 15) <= 0)) ? "SSR" : "SR"));
            } else {
              $.fs_rarity = R.copy((R.bool((R.cmp($.r_roll, 6) <= 0)) ? "SSR" : (R.bool((R.cmp($.r_roll, 38) <= 0)) ? "SR" : "R")));
            }
          } else {
            $.fs_rarity = R.copy((R.bool((R.cmp($.r_roll, 4) <= 0)) ? "SR" : (R.bool((R.cmp($.r_roll, 28) <= 0)) ? "R" : "N")));
          }
          if (R.bool((R.bool(R.eq($.fs_rarity, "SR", true)) || R.bool(R.eq($.fs_rarity, "SSR", true))))) {
            $.sr_plus_hit = true;
          }
          $.new_fs = R.copy(c.f.build_create_fireseed(R.slot($, "state"), $.fs_rarity));
          if (R.bool(R.eq($.fs_rarity, "SSR", true))) {
            R.child(R.slot($, "pulled_ssr_names")).value = R.copy(R.at($.new_fs, "name"));
          }
          R.child(R.slot($, "pulled")).value = R.dict(["building_id", R.copy(R.at($.new_b, "id")), "fireseed_id", R.copy(R.at($.new_fs, "id"))]);
        }
        R.child(R.child(R.slot($, "state"), "stats"), "pulls").value = R.add(R.int((R.lookup(R.lookup($.state, "stats", true), "pulls", true) ?? 0)), $.count);
        R.child(R.slot($, "notices")).value = (R.str((R.str("⟪018290⟫ ") + R.str($.count))) + R.str(" ⟪018291⟫"));
        $.ssr_dialogue = null;
        if (R.bool($.pulled_ssr_names)) {
          $.joined_ssr = R.copy(c.f.implode("、", c.f.array_values(c.f.array_unique($.pulled_ssr_names))));
          $.ssr_dialogue = R.dict(["snow", (R.str((R.str("⟪018292⟫") + R.str($.joined_ssr))) + R.str("⟪018293⟫")), "ruby", "⟪018294⟫"]);
          R.child(R.slot($, "notices")).value = (R.str("⟪018295⟫") + R.str(R.at($.ssr_dialogue, "snow")));
          R.child(R.slot($, "notices")).value = (R.str("⟪018296⟫") + R.str(R.at($.ssr_dialogue, "ruby")));
        }
        return R.dict(["notices", R.copy($.notices), "pulled", R.copy($.pulled), "ssr_dialogue", R.copy($.ssr_dialogue)]);
      }
      if (R.bool(R.eq($.action, "expand", true))) {
        $.next_size = R.add(R.int(R.at($.state, "grid_size")), 1);
        $.costs = R.copy((R.lookup($.cfg, "expand_costs", true) ?? R.record()));
        if (R.bool((R.bool((R.cmp($.next_size, 7) > 0)) || R.bool(!R.bool((R.lookup($.costs, $.next_size) != null)))))) {
          throw c.create("InvalidArgumentException", ["⟪018297⟫"]);
        }
        $.cost = R.int(R.at($.costs, $.next_size));
        if (R.bool((R.cmp(R.at($.state, "budget"), $.cost) < 0))) {
          throw c.create("InvalidArgumentException", [(R.str((R.str((R.str((R.str((R.str((R.str("⟪018298⟫ ") + R.str($.next_size))) + R.str("×"))) + R.str($.next_size))) + R.str(" ⟪018299⟫ "))) + R.str($.cost))) + R.str(" ⟪018287⟫"))]);
        }
        R.child(R.slot($, "state"), "budget").value = R.copy(c.f.round((R.num(R.at($.state, "budget")) - R.num($.cost)), 2));
        R.child(R.slot($, "state"), "grid_size").value = R.copy($.next_size);
        const _loop35Source = R.at($.state, "buildings");
        _loop35: for (const _loop35Key of R.keys(_loop35Source)) {
          c.tick();
          $.bid = _loop35Key;
          R.alias(R.slot($, "b"), R.slot(_loop35Source, _loop35Key));
          if (R.bool(R.eq(R.at($.b, "type"), "core_council", true))) {
            $.lvl = R.copy(c.f.min(5, (R.num($.next_size) - R.num(2))));
            R.child(R.slot($, "b"), "level").value = R.copy($.lvl);
            R.child(R.slot($, "b"), "sprite").value = (R.str("core_") + R.str($.lvl));
          }
        }
        R.remove($, "b");
        $.layout_dirty = true;
        R.child(R.slot($, "notices")).value = (R.str((R.str((R.str((R.str((R.str((R.str("⟪018300⟫ ") + R.str($.next_size))) + R.str("×"))) + R.str($.next_size))) + R.str("（"))) + R.str(c.f.build_version_label($.next_size)))) + R.str("）。"));
        $.ms = R.copy(c.f.build_expand_milestone_dialogue($.next_size));
        if (R.bool($.ms)) {
          R.child(R.slot($, "notices")).value = (R.str("⟪018295⟫") + R.str(R.at($.ms, "snow")));
          R.child(R.slot($, "notices")).value = (R.str("⟪018296⟫") + R.str(R.at($.ms, "ruby")));
        }
        return R.dict(["notices", R.copy($.notices), "milestone", R.copy($.ms)]);
      }
      if (R.bool(R.eq($.action, "place_building", true))) {
        $.bid = R.int((R.lookup($.input, "building_id", true) ?? 0));
        $.row = R.copy((R.bool((R.lookup($.input, "row") != null)) ? R.int(R.at($.input, "row")) : (-R.num(1))));
        $.col = R.copy((R.bool((R.lookup($.input, "col") != null)) ? R.int(R.at($.input, "col")) : (-R.num(1))));
        if (R.bool(!R.bool((R.lookup(R.lookup($.state, "buildings", true), $.bid) != null)))) {
          throw c.create("InvalidArgumentException", ["⟪018301⟫"]);
        }
        $.b = R.copy(R.at(R.at($.state, "buildings"), $.bid));
        $.edge = R.copy((R.bool(!R.bool(!R.bool(R.lookup($.b, "is_wonder")))) ? (R.lookup(R.lookup(c.f.build_wonders_catalog(), R.at($.b, "type"), true), "edge", true) ?? "") : ""));
        c.f.build_validate_placement($.state, $.bid, $.row, $.col, R.int(R.at($.b, "w")), R.int(R.at($.b, "h")), $.edge);
        $.was_unplaced = R.eq(R.at($.b, "row"), null, true);
        R.child(R.child(R.child(R.slot($, "state"), "buildings"), $.bid), "row").value = R.copy($.row);
        R.child(R.child(R.child(R.slot($, "state"), "buildings"), $.bid), "col").value = R.copy($.col);
        $.layout_dirty = true;
        if (R.bool((R.bool(!R.bool(!R.bool(R.lookup($.b, "is_wonder")))) && R.bool($.was_unplaced)))) {
          $.wname = R.copy((R.lookup(R.lookup(c.f.build_wonders_catalog(), R.at($.b, "type"), true), "name", true) ?? R.at($.b, "type")));
          R.child(R.slot($, "notices")).value = (R.str((R.str((R.str((R.str((R.str((R.str("⟪018302⟫") + R.str($.wname))) + R.str("⟪018303⟫"))) + R.str(R.add($.row, 1)))) + R.str(", "))) + R.str(R.add($.col, 1)))) + R.str("⟪018304⟫"));
        } else {
          R.child(R.slot($, "notices")).value = (R.str((R.str((R.str((R.str("⟪018305⟫") + R.str(R.add($.row, 1)))) + R.str(", "))) + R.str(R.add($.col, 1)))) + R.str(")。"));
        }
        return R.dict(["notices", R.copy($.notices)]);
      }
      if (R.bool(R.eq($.action, "store_building", true))) {
        $.bid = R.int((R.lookup($.input, "building_id", true) ?? 0));
        if (R.bool(!R.bool((R.lookup(R.lookup($.state, "buildings", true), $.bid) != null)))) {
          throw c.create("InvalidArgumentException", ["⟪018306⟫"]);
        }
        $.b = R.copy(R.at(R.at($.state, "buildings"), $.bid));
        if (R.bool(R.eq(R.at($.b, "type"), "core_council", true))) {
          throw c.create("InvalidArgumentException", ["⟪018307⟫"]);
        }
        const _loop36Source = (R.lookup($.b, "fireseeds", true) ?? R.record());
        _loop36: for (const _loop36Key of R.keys(_loop36Source)) {
          c.tick();
          $.fid = R.copy(_loop36Source[_loop36Key]);
          if (R.bool((R.lookup(R.lookup($.state, "fireseeds", true), $.fid) != null))) {
            R.child(R.child(R.child(R.slot($, "state"), "fireseeds"), $.fid), "building_id").value = null;
          }
        }
        R.child(R.child(R.child(R.slot($, "state"), "buildings"), $.bid), "fireseeds").value = R.record();
        R.child(R.child(R.child(R.slot($, "state"), "buildings"), $.bid), "row").value = null;
        R.child(R.child(R.child(R.slot($, "state"), "buildings"), $.bid), "col").value = null;
        $.layout_dirty = true;
        R.child(R.slot($, "notices")).value = "⟪018308⟫";
        return R.dict(["notices", R.copy($.notices)]);
      }
      if (R.bool(R.eq($.action, "assign_fireseed", true))) {
        $.fid = R.int((R.lookup($.input, "fireseed_id", true) ?? 0));
        $.bid = R.int((R.lookup($.input, "building_id", true) ?? 0));
        if (R.bool((R.bool(!R.bool((R.lookup(R.lookup($.state, "fireseeds", true), $.fid) != null))) || R.bool(!R.bool((R.lookup(R.lookup($.state, "buildings", true), $.bid) != null)))))) {
          throw c.create("InvalidArgumentException", ["⟪018309⟫"]);
        }
        if (R.bool(R.eq(R.at(R.at(R.at($.state, "buildings"), $.bid), "row"), null, true))) {
          throw c.create("InvalidArgumentException", ["⟪018310⟫"]);
        }
        $.old_bid = R.copy(R.at(R.at(R.at($.state, "fireseeds"), $.fid), "building_id"));
        if (R.bool((R.bool(!R.eq($.old_bid, null, true)) && R.bool((R.lookup(R.lookup($.state, "buildings", true), $.old_bid) != null))))) {
          R.child(R.child(R.child(R.slot($, "state"), "buildings"), $.old_bid), "fireseeds").value = R.copy(c.f.array_values(c.f.array_diff(R.at(R.at(R.at($.state, "buildings"), $.old_bid), "fireseeds"), R.list([R.copy($.fid)]))));
        }
        R.alias(R.slot($, "target"), R.child(R.child(R.slot($, "state"), "buildings"), $.bid));
        if (R.bool((R.cmp(c.f.count(R.at($.target, "fireseeds")), R.int(R.at($.target, "slots"))) >= 0))) {
          $.evict = R.copy(c.f.array_shift(R.child(R.slot($, "target"), "fireseeds")));
          if (R.bool((R.bool(!R.eq($.evict, null, true)) && R.bool((R.lookup(R.lookup($.state, "fireseeds", true), $.evict) != null))))) {
            R.child(R.child(R.child(R.slot($, "state"), "fireseeds"), $.evict), "building_id").value = null;
          }
        }
        R.child(R.child(R.slot($, "target"), "fireseeds")).value = R.copy($.fid);
        R.child(R.child(R.child(R.slot($, "state"), "fireseeds"), $.fid), "building_id").value = R.copy($.bid);
        $.fs_item = R.copy(R.at(R.at($.state, "fireseeds"), $.fid));
        $.b_label = R.copy((R.bool(!R.bool(!R.bool(R.lookup($.target, "is_wonder")))) ? (R.lookup(R.lookup(c.f.build_wonders_catalog(), R.at($.target, "type"), true), "name", true) ?? R.at($.target, "type")) : (R.lookup(R.lookup(c.f.build_building_families(), R.at($.target, "type"), true), "name", true) ?? R.at($.target, "type"))));
        R.remove($, "target");
        $.whistles = R.dict(["W", "⟪018311⟫", "R", "⟪018312⟫", "Y", "⟪018313⟫", "G", "⟪018314⟫", "B", "⟪018315⟫"]);
        $.chirp = R.copy((R.lookup($.whistles, R.at($.fs_item, "color"), true) ?? R.at($.whistles, "W")));
        R.child(R.slot($, "notices")).value = (R.str((R.str((R.str((R.str((R.str((R.str((R.str($.chirp) + R.str("⟪018316⟫ "))) + R.str(R.at($.fs_item, "serial")))) + R.str(" "))) + R.str(R.at($.fs_item, "name")))) + R.str(" ⟪018317⟫"))) + R.str($.b_label))) + R.str("】。"));
        return R.dict(["notices", R.copy($.notices)]);
      }
      if (R.bool(R.eq($.action, "unassign_fireseed", true))) {
        $.fid = R.int((R.lookup($.input, "fireseed_id", true) ?? 0));
        if (R.bool(!R.bool((R.lookup(R.lookup($.state, "fireseeds", true), $.fid) != null)))) {
          throw c.create("InvalidArgumentException", ["⟪018318⟫"]);
        }
        $.old_bid = R.copy(R.at(R.at(R.at($.state, "fireseeds"), $.fid), "building_id"));
        if (R.bool((R.bool(!R.eq($.old_bid, null, true)) && R.bool((R.lookup(R.lookup($.state, "buildings", true), $.old_bid) != null))))) {
          R.child(R.child(R.child(R.slot($, "state"), "buildings"), $.old_bid), "fireseeds").value = R.copy(c.f.array_values(c.f.array_diff(R.at(R.at(R.at($.state, "buildings"), $.old_bid), "fireseeds"), R.list([R.copy($.fid)]))));
        }
        R.child(R.child(R.child(R.slot($, "state"), "fireseeds"), $.fid), "building_id").value = null;
        $.fs_item = R.copy(R.at(R.at($.state, "fireseeds"), $.fid));
        R.child(R.slot($, "notices")).value = (R.str((R.str((R.str((R.str("⟪018319⟫") + R.str(R.at($.fs_item, "serial")))) + R.str(" "))) + R.str(R.at($.fs_item, "name")))) + R.str(" ⟪018320⟫"));
        return R.dict(["notices", R.copy($.notices)]);
      }
      if (R.bool(R.eq($.action, "memo_fireseed", true))) {
        $.fid = R.int((R.lookup($.input, "fireseed_id", true) ?? 0));
        $.memo = R.copy(c.f.trim(R.str((R.lookup($.input, "memo", true) ?? ""))));
        if (R.bool(!R.bool((R.lookup(R.lookup($.state, "fireseeds", true), $.fid) != null)))) {
          throw c.create("InvalidArgumentException", ["⟪018318⟫"]);
        }
        if (R.bool((R.bool((R.cmp(c.f.build_utf8_len($.memo), 12) > 0)) || R.bool(c.f.preg_match("/[\\x00-\\x1f\\x7f]/", $.memo))))) {
          throw c.create("InvalidArgumentException", ["⟪018321⟫"]);
        }
        R.child(R.child(R.child(R.slot($, "state"), "fireseeds"), $.fid), "memo").value = R.copy($.memo);
        R.child(R.slot($, "notices")).value = "⟪018322⟫";
        return R.dict(["notices", R.copy($.notices)]);
      }
      if (R.bool(R.eq($.action, "set_secretary", true))) {
        $.fid = R.int((R.lookup($.input, "fireseed_id", true) ?? 0));
        if (R.bool(!R.bool((R.lookup(R.lookup($.state, "fireseeds", true), $.fid) != null)))) {
          throw c.create("InvalidArgumentException", ["⟪018318⟫"]);
        }
        R.child(R.slot($, "state"), "secretary_fid").value = R.copy($.fid);
        R.child(R.slot($, "notices")).value = (R.str((R.str((R.str((R.str("⟪018323⟫ ") + R.str(R.at(R.at(R.at($.state, "fireseeds"), $.fid), "serial")))) + R.str(" "))) + R.str(R.at(R.at(R.at($.state, "fireseeds"), $.fid), "name")))) + R.str(" ⟪018324⟫"));
        return R.dict(["notices", R.copy($.notices)]);
      }
      if (R.bool(R.eq($.action, "set_resonance_color", true))) {
        $.fid = R.int((R.lookup($.input, "fireseed_id", true) ?? 0));
        $.sub = R.str((R.lookup($.input, "sub_color", true) ?? ""));
        if (R.bool(!R.bool((R.lookup(R.lookup($.state, "fireseeds", true), $.fid) != null)))) {
          throw c.create("InvalidArgumentException", ["⟪018318⟫"]);
        }
        if (R.bool(!R.bool(c.f.in_array("resonance", (R.lookup(R.lookup(R.lookup($.state, "fireseeds", true), $.fid, true), "talents", true) ?? R.record()), true)))) {
          throw c.create("InvalidArgumentException", ["⟪018325⟫"]);
        }
        if (R.bool((R.bool(!R.bool(c.f.in_array($.sub, c.f.build_colors(), true))) || R.bool(R.eq($.sub, R.at(R.at(R.at($.state, "fireseeds"), $.fid), "color"), true))))) {
          throw c.create("InvalidArgumentException", ["⟪018326⟫"]);
        }
        R.child(R.child(R.child(R.slot($, "state"), "fireseeds"), $.fid), "sub_color").value = R.copy($.sub);
        R.child(R.slot($, "notices")).value = (R.str((R.str("⟪018327⟫ ") + R.str(R.at(c.f.build_color_labels(), $.sub)))) + R.str("。"));
        return R.dict(["notices", R.copy($.notices)]);
      }
      if (R.bool(R.eq($.action, "merge_buildings", true))) {
        $.b1_id = R.int((R.lookup($.input, "primary_id", true) ?? 0));
        $.b2_id = R.int((R.lookup($.input, "material_id", true) ?? 0));
        if (R.bool((R.bool(R.eq($.b1_id, $.b2_id, true)) || R.bool(!R.bool((R.lookup(R.lookup($.state, "buildings", true), $.b1_id) != null && R.lookup(R.lookup($.state, "buildings", true), $.b2_id) != null)))))) {
          throw c.create("InvalidArgumentException", ["⟪018328⟫"]);
        }
        $.b1 = R.copy(R.at(R.at($.state, "buildings"), $.b1_id));
        $.b2 = R.copy(R.at(R.at($.state, "buildings"), $.b2_id));
        if (R.bool((R.bool((R.bool((R.bool((R.bool(!R.bool(!R.bool(R.lookup($.b1, "is_wonder")))) || R.bool(!R.bool(!R.bool(R.lookup($.b2, "is_wonder")))))) || R.bool(R.eq(R.at($.b1, "type"), "core_council", true)))) || R.bool(!R.eq(R.at($.b1, "type"), R.at($.b2, "type"), true)))) || R.bool(!R.eq(R.int(R.at($.b1, "level")), R.int(R.at($.b2, "level")), true))))) {
          throw c.create("InvalidArgumentException", ["⟪018329⟫"]);
        }
        $.fams = R.copy(c.f.build_building_families());
        $.lvl = R.int(R.at($.b1, "level"));
        if (R.bool((R.cmp($.lvl, R.at(R.at($.fams, R.at($.b1, "type")), "max_level")) >= 0))) {
          throw c.create("InvalidArgumentException", [(R.str((R.str("⟪018330⟫") + R.str($.lvl))) + R.str("。"))]);
        }
        $.cost = R.int((R.lookup(R.lookup($.cfg, "merge_building_costs", true), $.lvl, true) ?? 200));
        const _loop37Source = (R.lookup($.b1, "fireseeds", true) ?? R.record());
        _loop37: for (const _loop37Key of R.keys(_loop37Source)) {
          c.tick();
          $.fid = R.copy(_loop37Source[_loop37Key]);
          if (R.bool((R.bool((R.lookup(R.lookup($.state, "fireseeds", true), $.fid) != null)) && R.bool(c.f.in_array("foreman", (R.lookup(R.lookup(R.lookup($.state, "fireseeds", true), $.fid, true), "talents", true) ?? R.record()), true))))) {
            $.cost = R.int(c.f.round((R.num($.cost) * R.num(0.8))));
            break _loop37;
          }
        }
        if (R.bool((R.cmp(R.at($.state, "budget"), $.cost) < 0))) {
          throw c.create("InvalidArgumentException", [(R.str((R.str("⟪018331⟫ ") + R.str($.cost))) + R.str(" ⟪018287⟫"))]);
        }
        const _loop38Source = (R.lookup($.b2, "fireseeds", true) ?? R.record());
        _loop38: for (const _loop38Key of R.keys(_loop38Source)) {
          c.tick();
          $.fid = R.copy(_loop38Source[_loop38Key]);
          if (R.bool((R.lookup(R.lookup($.state, "fireseeds", true), $.fid) != null))) {
            R.child(R.child(R.child(R.slot($, "state"), "fireseeds"), $.fid), "building_id").value = null;
          }
        }
        if (R.bool(!R.eq(R.at($.b2, "row"), null, true))) {
          $.layout_dirty = true;
        }
        R.remove(R.at($.state, "buildings"), $.b2_id);
        $.new_lvl = R.add($.lvl, 1);
        $.sp_pool = R.copy(R.at(R.at(R.at($.fams, R.at($.b1, "type")), "sprites"), $.new_lvl));
        R.child(R.child(R.child(R.slot($, "state"), "buildings"), $.b1_id), "level").value = R.copy($.new_lvl);
        R.child(R.child(R.child(R.slot($, "state"), "buildings"), $.b1_id), "sprite").value = R.copy(R.at($.sp_pool, c.f.random_int(0, (R.num(c.f.count($.sp_pool)) - R.num(1)))));
        if (R.bool(!R.eq(R.at($.b1, "row"), null, true))) {
          $.layout_dirty = true;
        }
        R.child(R.slot($, "state"), "budget").value = R.copy(c.f.round((R.num(R.at($.state, "budget")) - R.num($.cost)), 2));
        R.child(R.child(R.slot($, "state"), "stats"), "merges").value = R.add(R.int((R.lookup(R.lookup($.state, "stats", true), "merges", true) ?? 0)), 1);
        R.child(R.slot($, "notices")).value = (R.str((R.str((R.str(R.at(R.at($.fams, R.at($.b1, "type")), "name")) + R.str(" ⟪018332⟫"))) + R.str($.new_lvl))) + R.str("！"));
        return R.dict(["notices", R.copy($.notices)]);
      }
      if (R.bool(R.eq($.action, "fuse_wonder", true))) {
        $.wtype = R.str((R.lookup($.input, "wonder_type", true) ?? ""));
        $.wonders = R.copy(c.f.build_wonders_catalog());
        if (R.bool(!R.bool((R.lookup($.wonders, $.wtype) != null)))) {
          throw c.create("InvalidArgumentException", ["⟪018333⟫"]);
        }
        const _loop39Source = R.at($.state, "buildings");
        _loop39: for (const _loop39Key of R.keys(_loop39Source)) {
          c.tick();
          $.eb = R.copy(_loop39Source[_loop39Key]);
          if (R.bool(R.eq(R.at($.eb, "type"), $.wtype, true))) {
            throw c.create("InvalidArgumentException", [(R.str((R.str("⟪018334⟫") + R.str(R.at(R.at($.wonders, $.wtype), "name")))) + R.str("】。"))]);
          }
        }
        $.wc = R.copy(R.at($.wonders, $.wtype));
        if (R.bool((R.cmp(R.int(R.at($.state, "grid_size")), R.at($.wc, "min_grid")) < 0))) {
          throw c.create("InvalidArgumentException", [(R.str((R.str((R.str((R.str("⟪018335⟫ ") + R.str(R.at($.wc, "min_grid")))) + R.str("×"))) + R.str(R.at($.wc, "min_grid")))) + R.str(" ⟪018336⟫"))]);
        }
        if (R.bool((R.cmp(R.at($.state, "budget"), R.at($.wc, "cost_budget")) < 0))) {
          throw c.create("InvalidArgumentException", [(R.str((R.str("⟪018337⟫ ") + R.str(R.at($.wc, "cost_budget")))) + R.str(" ⟪018287⟫"))]);
        }
        $.consume_bids = R.record();
        const _loop40Source = R.at($.wc, "recipe");
        _loop40: for (const _loop40Key of R.keys(_loop40Source)) {
          c.tick();
          $.req_type = _loop40Key;
          $.req_lvl = R.copy(_loop40Source[_loop40Key]);
          $.found = null;
          const _loop41Source = R.at($.state, "buildings");
          _loop41: for (const _loop41Key of R.keys(_loop41Source)) {
            c.tick();
            $.bid = _loop41Key;
            $.b = R.copy(_loop41Source[_loop41Key]);
            if (R.bool(c.f.in_array($.bid, $.consume_bids, true))) {
              continue _loop41;
            }
            if (R.bool((R.bool((R.bool(!R.bool(R.lookup($.b, "is_wonder"))) && R.bool(R.eq(R.at($.b, "type"), $.req_type, true)))) && R.bool((R.cmp(R.int(R.at($.b, "level")), $.req_lvl) >= 0))))) {
              if (R.bool((R.bool(R.eq($.found, null, true)) || R.bool((R.bool(!R.eq(R.at(R.at(R.at($.state, "buildings"), $.found), "row"), null, true)) && R.bool(R.eq(R.at($.b, "row"), null, true))))))) {
                $.found = R.copy($.bid);
              }
            }
          }
          if (R.bool(R.eq($.found, null, true))) {
            $.fam_name = R.copy((R.lookup(R.lookup(c.f.build_building_families(), $.req_type, true), "name", true) ?? $.req_type));
            throw c.create("InvalidArgumentException", [(R.str((R.str((R.str((R.str("⟪018338⟫") + R.str($.req_lvl))) + R.str(" ⟪018339⟫"))) + R.str($.fam_name))) + R.str("】。"))]);
          }
          R.child(R.slot($, "consume_bids")).value = R.copy($.found);
        }
        const _loop42Source = $.consume_bids;
        _loop42: for (const _loop42Key of R.keys(_loop42Source)) {
          c.tick();
          $.cbid = R.copy(_loop42Source[_loop42Key]);
          const _loop43Source = (R.lookup(R.lookup(R.lookup($.state, "buildings", true), $.cbid, true), "fireseeds", true) ?? R.record());
          _loop43: for (const _loop43Key of R.keys(_loop43Source)) {
            c.tick();
            $.fid = R.copy(_loop43Source[_loop43Key]);
            if (R.bool((R.lookup(R.lookup($.state, "fireseeds", true), $.fid) != null))) {
              R.child(R.child(R.child(R.slot($, "state"), "fireseeds"), $.fid), "building_id").value = null;
            }
          }
          if (R.bool(!R.eq(R.at(R.at(R.at($.state, "buildings"), $.cbid), "row"), null, true))) {
            $.layout_dirty = true;
          }
          R.remove(R.at($.state, "buildings"), $.cbid);
        }
        R.child(R.slot($, "state"), "budget").value = R.copy(c.f.round((R.num(R.at($.state, "budget")) - R.num(R.at($.wc, "cost_budget"))), 2));
        $.wonder_b = R.copy(c.f.build_create_building(R.slot($, "state"), $.wtype, 4, true));
        if (R.bool((R.bool((R.bool((R.lookup($.input, "row") != null && R.lookup($.input, "col") != null)) && R.bool(!R.eq(R.at($.input, "row"), null, true)))) && R.bool(!R.eq(R.at($.input, "col"), null, true))))) {
          $.r = R.int(R.at($.input, "row"));
          $.c = R.int(R.at($.input, "col"));
          c.f.build_validate_placement($.state, R.at($.wonder_b, "id"), $.r, $.c, R.at($.wc, "w"), R.at($.wc, "h"), R.at($.wc, "edge"));
          R.child(R.child(R.child(R.slot($, "state"), "buildings"), R.at($.wonder_b, "id")), "row").value = R.copy($.r);
          R.child(R.child(R.child(R.slot($, "state"), "buildings"), R.at($.wonder_b, "id")), "col").value = R.copy($.c);
          $.layout_dirty = true;
          R.child(R.slot($, "notices")).value = (R.str((R.str("⟪018340⟫") + R.str(R.at($.wc, "name")))) + R.str("⟪018341⟫"));
        } else {
          R.child(R.slot($, "notices")).value = (R.str((R.str((R.str((R.str((R.str((R.str("⟪018342⟫") + R.str(R.at($.wc, "name")))) + R.str("⟪018343⟫ "))) + R.str(R.at($.wc, "w")))) + R.str("×"))) + R.str(R.at($.wc, "h")))) + R.str(" ⟪018344⟫"));
        }
        $.ms = R.copy(c.f.build_wonder_milestone_dialogue($.wtype));
        if (R.bool($.ms)) {
          R.child(R.slot($, "notices")).value = (R.str("⟪018295⟫") + R.str(R.at($.ms, "snow")));
          R.child(R.slot($, "notices")).value = (R.str("⟪018296⟫") + R.str(R.at($.ms, "ruby")));
        }
        return R.dict(["notices", R.copy($.notices), "wonder_id", R.copy(R.at($.wonder_b, "id")), "milestone", R.copy($.ms)]);
      }
      if (R.bool(R.eq($.action, "breed_fireseeds", true))) {
        $.fa_id = R.int((R.lookup($.input, "parent_a", true) ?? 0));
        $.fb_id = R.int((R.lookup($.input, "parent_b", true) ?? 0));
        $.locks = R.copy((R.lookup($.input, "locks", true) ?? R.record()));
        if (R.bool((R.bool(R.eq($.fa_id, $.fb_id, true)) || R.bool(!R.bool((R.lookup(R.lookup($.state, "fireseeds", true), $.fa_id) != null && R.lookup(R.lookup($.state, "fireseeds", true), $.fb_id) != null)))))) {
          throw c.create("InvalidArgumentException", ["⟪018345⟫"]);
        }
        if (R.bool((R.bool(!R.bool(c.f.is_array($.locks))) || R.bool((R.cmp(c.f.count($.locks), 2) > 0))))) {
          throw c.create("InvalidArgumentException", ["⟪018346⟫"]);
        }
        $.fa = R.copy(R.at(R.at($.state, "fireseeds"), $.fa_id));
        $.fb = R.copy(R.at(R.at($.state, "fireseeds"), $.fb_id));
        if (R.bool(!R.eq(R.at($.fa, "rarity"), R.at($.fb, "rarity"), true))) {
          throw c.create("InvalidArgumentException", [(R.str((R.str("⟪018347⟫") + R.str(R.at($.fa, "rarity")))) + R.str("⟪018348⟫"))]);
        }
        $.lock_cost = R.copy((R.bool(R.eq(c.f.count($.locks), 2, true)) ? R.int((R.lookup($.cfg, "breed_lock_second_cost", true) ?? 250)) : 0));
        if (R.bool((R.cmp(R.at($.state, "budget"), $.lock_cost) < 0))) {
          throw c.create("InvalidArgumentException", [(R.str((R.str("⟪018349⟫ ") + R.str($.lock_cost))) + R.str(" ⟪018350⟫"))]);
        }
        $.child_sf1 = R.copy(c.f.build_selfy_breed_codes(R.at($.fa, "sf1"), R.at($.fb, "sf1"), $.locks));
        $.new_gen = R.copy(c.f.min(5, R.add(c.f.max(R.int((R.lookup($.fa, "gen", true) ?? 1)), R.int((R.lookup($.fb, "gen", true) ?? 1))), 1)));
        $.child_color = R.copy((R.bool(R.eq(c.f.random_int(0, 1), 0, true)) ? R.at($.fa, "color") : R.at($.fb, "color")));
        $.child_rarity = R.copy(R.at($.fa, "rarity"));
        if (R.bool((R.bool((R.bool(R.eq($.child_rarity, "SR", true)) && R.bool((R.cmp($.new_gen, 3) >= 0)))) && R.bool((R.cmp(c.f.random_int(1, 100), 18) <= 0))))) {
          $.child_rarity = "SSR";
        } else if (R.bool((R.bool((R.bool(R.eq($.child_rarity, "N", true)) && R.bool((R.cmp($.new_gen, 2) >= 0)))) && R.bool((R.cmp(c.f.random_int(1, 100), 35) <= 0))))) {
          $.child_rarity = "R";
        } else if (R.bool((R.bool((R.bool(R.eq($.child_rarity, "R", true)) && R.bool((R.cmp($.new_gen, 3) >= 0)))) && R.bool((R.cmp(c.f.random_int(1, 100), 25) <= 0))))) {
          $.child_rarity = "SR";
        }
        $.has_estuary = R.copy(c.f.build_has_placed_wonder($.state, "wonder_estuary"));
        $.calc_stat = (() => {
          const _captured = R.scope();
          _captured.has_estuary = R.copy($.has_estuary);
          _captured.child_rarity = R.copy($.child_rarity);
          return function rule_closure_include_build_account_php_1076(..._args) {
            const $ = R.bindArgs(_captured, _args, ["sa","sb"]);
            $.base = R.copy((R.bool($.has_estuary) ? R.add(c.f.max($.sa, $.sb), 2) : R.int(c.f.round((R.num(R.add($.sa, $.sb)) * R.num(0.625))))));
            if (R.bool((R.bool(R.eq($.child_rarity, "SSR", true)) && R.bool((R.cmp($.base, 25) < 0))))) {
              $.base = 25;
            }
            return c.f.min(60, c.f.max($.sa, $.sb, $.base));
            return null;
          };
        })();
        $.parent_talents = R.copy(c.f.array_values(c.f.array_unique(c.f.array_merge((R.lookup($.fa, "talents", true) ?? R.record()), (R.lookup($.fb, "talents", true) ?? R.record())))));
        $.parent_talents = R.copy(c.f.array_values(c.f.array_diff($.parent_talents, R.list(["resonance"]))));
        $.keep_talent = R.str((R.lookup($.input, "keep_talent", true) ?? ""));
        $.child_talents = R.record();
        if (R.bool(R.eq($.child_rarity, "SSR", true))) {
          R.child(R.slot($, "child_talents")).value = "resonance";
        }
        if (R.bool((R.bool(!R.eq($.keep_talent, "", true)) && R.bool(c.f.in_array($.keep_talent, $.parent_talents, true))))) {
          R.child(R.slot($, "child_talents")).value = R.copy($.keep_talent);
        } else if (R.bool(!R.bool(!R.bool($.parent_talents)))) {
          R.child(R.slot($, "child_talents")).value = R.copy(R.at($.parent_talents, 0));
        }
        $.target_t_cnt = R.copy((R.bool(R.eq($.child_rarity, "SSR", true)) ? 3 : (R.bool(R.eq($.child_rarity, "SR", true)) ? 2 : 1)));
        $.all_normal = R.copy(c.f.array_values(c.f.array_diff(c.f.array_keys(c.f.build_talents()), R.list(["resonance"]))));
        c.f.shuffle(R.slot($, "all_normal"));
        const _loop44Source = c.f.array_merge($.parent_talents, $.all_normal);
        _loop44: for (const _loop44Key of R.keys(_loop44Source)) {
          c.tick();
          $.cand = R.copy(_loop44Source[_loop44Key]);
          if (R.bool((R.cmp(c.f.count($.child_talents), $.target_t_cnt) >= 0))) {
            break _loop44;
          }
          if (R.bool(!R.bool(c.f.in_array($.cand, $.child_talents, true)))) {
            R.child(R.slot($, "child_talents")).value = R.copy($.cand);
          }
        }
        $.name = R.copy(c.f.build_random_encoded_name());
        $.flavor = "";
        if (R.bool(R.eq($.child_rarity, "SSR", true))) {
          $.ssr_list = R.copy(R.at(c.f.build_ssr_fireseed_catalog(), $.child_color));
          $.picked_ssr = R.copy(R.at($.ssr_list, c.f.random_int(0, (R.num(c.f.count($.ssr_list)) - R.num(1)))));
          $.name = R.copy(R.at($.picked_ssr, "name"));
          $.flavor = R.copy(R.at($.picked_ssr, "flavor"));
        }
        const _loop45Source = R.list([R.copy($.fa_id), R.copy($.fb_id)]);
        _loop45: for (const _loop45Key of R.keys(_loop45Source)) {
          c.tick();
          $.pid = R.copy(_loop45Source[_loop45Key]);
          $.pbid = R.copy(R.at(R.at(R.at($.state, "fireseeds"), $.pid), "building_id"));
          if (R.bool((R.bool(!R.eq($.pbid, null, true)) && R.bool((R.lookup(R.lookup($.state, "buildings", true), $.pbid) != null))))) {
            R.child(R.child(R.child(R.slot($, "state"), "buildings"), $.pbid), "fireseeds").value = R.copy(c.f.array_values(c.f.array_diff(R.at(R.at(R.at($.state, "buildings"), $.pbid), "fireseeds"), R.list([R.copy($.pid)]))));
          }
          R.child(R.slot($, "unlinked_sf1")).value = R.copy(R.at(R.at(R.at($.state, "fireseeds"), $.pid), "sf1"));
          R.remove(R.at($.state, "fireseeds"), $.pid);
        }
        $.fid = R.int(R.at($.state, "next_fid"));
        R.child(R.slot($, "state"), "next_fid").value = R.add($.fid, 1);
        $.alt_colors = R.copy(c.f.array_values(c.f.array_diff(c.f.build_colors(), R.list([R.copy($.child_color)]))));
        $.child = R.dict([
          "id", R.copy($.fid),
          "serial", R.copy(c.f.sprintf("#%03d", $.fid)),
          "name", R.copy($.name),
          "memo", "",
          "flavor", R.copy($.flavor),
          "rarity", R.copy($.child_rarity),
          "gen", R.copy($.new_gen),
          "color", R.copy($.child_color),
          "sub_color", R.copy((R.bool(R.eq($.child_rarity, "SSR", true)) ? R.at($.alt_colors, 0) : "")),
          "sf1", R.copy($.child_sf1),
          "output", R.copy(c.invoke($.calc_stat, [R.child(R.slot($, "fa"), "output"), R.child(R.slot($, "fb"), "output")])),
          "craft", R.copy(c.invoke($.calc_stat, [R.child(R.slot($, "fa"), "craft"), R.child(R.slot($, "fb"), "craft")])),
          "order", R.copy(c.invoke($.calc_stat, [R.child(R.slot($, "fa"), "order"), R.child(R.slot($, "fb"), "order")])),
          "talents", R.copy($.child_talents),
          "building_id", null
        ]);
        R.child(R.child(R.slot($, "state"), "fireseeds"), $.fid).value = R.copy($.child);
        if (R.bool((R.bool((R.bool(R.eq(R.at($.state, "secretary_fid"), $.fa_id, true)) || R.bool(R.eq(R.at($.state, "secretary_fid"), $.fb_id, true)))) || R.bool(R.eq(R.at($.state, "secretary_fid"), null, true))))) {
          R.child(R.slot($, "state"), "secretary_fid").value = R.copy($.fid);
        }
        R.child(R.slot($, "state"), "budget").value = R.copy(c.f.round((R.num(R.at($.state, "budget")) - R.num($.lock_cost)), 2));
        R.child(R.child(R.slot($, "state"), "stats"), "breeds").value = R.add(R.int((R.lookup(R.lookup($.state, "stats", true), "breeds", true) ?? 0)), 1);
        if (R.bool(R.eq($.child_rarity, "SSR", true))) {
          R.child(R.slot($, "notices")).value = (R.str((R.str((R.str((R.str((R.str((R.str("⟪018351⟫ ") + R.str($.new_gen))) + R.str(" ⟪018352⟫ "))) + R.str(R.at($.child, "serial")))) + R.str(" "))) + R.str(R.at($.child, "name")))) + R.str("⟪018353⟫"));
        } else {
          R.child(R.slot($, "notices")).value = (R.str((R.str((R.str((R.str((R.str((R.str((R.str((R.str("⟪018354⟫ ") + R.str($.new_gen))) + R.str(" ⟪018355⟫ "))) + R.str(R.at($.child, "serial")))) + R.str(" "))) + R.str(R.at($.child, "name")))) + R.str("（"))) + R.str($.child_rarity))) + R.str("⟪018356⟫"));
        }
        return R.dict(["notices", R.copy($.notices), "child_id", R.copy($.fid)]);
      }
      if (R.bool(R.eq($.action, "scrap_building", true))) {
        $.bid = R.int((R.lookup($.input, "building_id", true) ?? 0));
        if (R.bool(!R.bool((R.lookup(R.lookup($.state, "buildings", true), $.bid) != null)))) {
          throw c.create("InvalidArgumentException", ["⟪018357⟫"]);
        }
        $.b = R.copy(R.at(R.at($.state, "buildings"), $.bid));
        if (R.bool((R.bool(R.eq(R.at($.b, "type"), "core_council", true)) || R.bool(!R.bool(!R.bool(R.lookup($.b, "is_wonder"))))))) {
          throw c.create("InvalidArgumentException", ["⟪018358⟫"]);
        }
        const _loop46Source = (R.lookup($.b, "fireseeds", true) ?? R.record());
        _loop46: for (const _loop46Key of R.keys(_loop46Source)) {
          c.tick();
          $.fid = R.copy(_loop46Source[_loop46Key]);
          if (R.bool((R.lookup(R.lookup($.state, "fireseeds", true), $.fid) != null))) {
            R.child(R.child(R.child(R.slot($, "state"), "fireseeds"), $.fid), "building_id").value = null;
          }
        }
        if (R.bool(!R.eq(R.at($.b, "row"), null, true))) {
          $.layout_dirty = true;
        }
        $.refund = (R.num(60) * R.num(R.int(R.at($.b, "level"))));
        R.remove(R.at($.state, "buildings"), $.bid);
        R.child(R.slot($, "state"), "budget").value = R.copy(c.f.round(R.add(R.at($.state, "budget"), $.refund), 2));
        R.child(R.slot($, "notices")).value = (R.str((R.str("⟪018359⟫ ") + R.str($.refund))) + R.str(" ⟪018350⟫"));
        return R.dict(["notices", R.copy($.notices)]);
      }
      if (R.bool(R.eq($.action, "dismiss_fireseed", true))) {
        $.fid = R.int((R.lookup($.input, "fireseed_id", true) ?? 0));
        if (R.bool(!R.bool((R.lookup(R.lookup($.state, "fireseeds", true), $.fid) != null)))) {
          throw c.create("InvalidArgumentException", ["⟪018360⟫"]);
        }
        if (R.bool((R.cmp(c.f.count(R.at($.state, "fireseeds")), 1) <= 0))) {
          throw c.create("InvalidArgumentException", ["⟪018361⟫"]);
        }
        $.fs = R.copy(R.at(R.at($.state, "fireseeds"), $.fid));
        if (R.bool((R.bool(!R.eq(R.at($.fs, "building_id"), null, true)) && R.bool((R.lookup(R.lookup($.state, "buildings", true), R.at($.fs, "building_id")) != null))))) {
          R.child(R.child(R.child(R.slot($, "state"), "buildings"), R.at($.fs, "building_id")), "fireseeds").value = R.copy(c.f.array_values(c.f.array_diff(R.at(R.at(R.at($.state, "buildings"), R.at($.fs, "building_id")), "fireseeds"), R.list([R.copy($.fid)]))));
        }
        $.refund_map = R.dict(["N", 45, "R", 100, "SR", 260, "SSR", 600]);
        $.refund = R.copy((R.lookup($.refund_map, R.at($.fs, "rarity"), true) ?? 45));
        R.child(R.slot($, "unlinked_sf1")).value = R.copy(R.at($.fs, "sf1"));
        R.remove(R.at($.state, "fireseeds"), $.fid);
        if (R.bool(R.eq(R.at($.state, "secretary_fid"), $.fid, true))) {
          $.keys = R.copy(c.f.array_keys(R.at($.state, "fireseeds")));
          R.child(R.slot($, "state"), "secretary_fid").value = R.copy((R.lookup($.keys, 0, true) ?? null));
        }
        R.child(R.slot($, "state"), "budget").value = R.copy(c.f.round(R.add(R.at($.state, "budget"), $.refund), 2));
        R.child(R.slot($, "notices")).value = (R.str((R.str("⟪018362⟫ ") + R.str($.refund))) + R.str(" ⟪018350⟫"));
        return R.dict(["notices", R.copy($.notices)]);
      }
      if (R.bool(R.eq($.action, "arm_boon", true))) {
        $.idx = R.copy((R.bool((R.lookup($.input, "index") != null)) ? R.int(R.at($.input, "index")) : (-R.num(1))));
        if (R.bool(!R.bool((R.lookup(R.lookup($.state, "warehouse_boons", true), $.idx) != null)))) {
          throw c.create("InvalidArgumentException", ["⟪018363⟫"]);
        }
        $.queue = R.copy(c.f.account_boons_load((R.lookup($.user, "boons", true) ?? "")));
        if (R.bool((R.cmp(c.f.count($.queue), 10) >= 0))) {
          throw c.create("InvalidArgumentException", ["⟪018364⟫"]);
        }
        $.boon = R.copy(c.f.account_boon_validate(R.at(R.at($.state, "warehouse_boons"), $.idx)));
        c.f.array_splice(R.child(R.slot($, "state"), "warehouse_boons"), $.idx, 1);
        c.f.array_unshift(R.slot($, "queue"), $.boon);
        R.child(R.slot($, "user"), "boons").value = R.copy(c.f.build_json($.queue));
        R.child(R.slot($, "notices")).value = (R.str((R.str("⟪018365⟫") + R.str(R.at($.boon, "name")))) + R.str("⟪018366⟫"));
        return R.dict(["notices", R.copy($.notices)]);
      }
      if (R.bool(R.eq($.action, "unarm_boon", true))) {
        $.idx = R.copy((R.bool((R.lookup($.input, "index") != null)) ? R.int(R.at($.input, "index")) : (-R.num(1))));
        $.wh_cap = R.copy(c.f.build_warehouse_capacity($.state));
        if (R.bool((R.cmp($.wh_cap, 0) <= 0))) {
          throw c.create("InvalidArgumentException", ["⟪018367⟫"]);
        }
        if (R.bool((R.cmp(c.f.count(R.at($.state, "warehouse_boons")), $.wh_cap) >= 0))) {
          throw c.create("InvalidArgumentException", [(R.str((R.str("⟪018368⟫") + R.str($.wh_cap))) + R.str(" ⟪018369⟫"))]);
        }
        $.queue = R.copy(c.f.account_boons_load((R.lookup($.user, "boons", true) ?? "")));
        if (R.bool(!R.bool((R.lookup($.queue, $.idx) != null)))) {
          throw c.create("InvalidArgumentException", ["⟪018370⟫"]);
        }
        $.boon = R.copy(R.at($.queue, $.idx));
        c.f.array_splice(R.slot($, "queue"), $.idx, 1);
        R.child(R.child(R.slot($, "state"), "warehouse_boons")).value = R.copy($.boon);
        R.child(R.slot($, "user"), "boons").value = R.copy(c.f.build_json($.queue));
        R.child(R.slot($, "notices")).value = (R.str((R.str("⟪018365⟫") + R.str(R.at($.boon, "name")))) + R.str("⟪018371⟫"));
        return R.dict(["notices", R.copy($.notices)]);
      }
      if (R.bool(R.eq($.action, "scrap_boon", true))) {
        $.idx = R.copy((R.bool((R.lookup($.input, "index") != null)) ? R.int(R.at($.input, "index")) : (-R.num(1))));
        if (R.bool(!R.bool((R.lookup(R.lookup($.state, "warehouse_boons", true), $.idx) != null)))) {
          throw c.create("InvalidArgumentException", ["⟪018363⟫"]);
        }
        $.boon = R.copy(R.at(R.at($.state, "warehouse_boons"), $.idx));
        c.f.array_splice(R.child(R.slot($, "state"), "warehouse_boons"), $.idx, 1);
        $.ref_map = R.dict(["N", 50, "R", 120, "SR", 300, "SSR", 800]);
        $.refund = R.copy((R.lookup($.ref_map, (R.lookup($.boon, "rarity", true) ?? "N"), true) ?? 50));
        R.child(R.slot($, "state"), "budget").value = R.copy(c.f.round(R.add(R.at($.state, "budget"), $.refund), 2));
        R.child(R.slot($, "notices")).value = (R.str((R.str((R.str((R.str("⟪018372⟫") + R.str(R.at($.boon, "name")))) + R.str("⟪018373⟫ "))) + R.str($.refund))) + R.str(" ⟪018350⟫"));
        return R.dict(["notices", R.copy($.notices)]);
      }
      throw c.create("InvalidArgumentException", ["⟪018374⟫"]);
      return null;
    } finally { R.release($); }
  });
  c.declare("build_export_showcase", function rule_build_export_showcase(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["state","uid"]);
    $.sec = R.copy((R.bool((R.bool(!R.bool(!R.bool(R.lookup($.state, "secretary_fid")))) && R.bool((R.lookup(R.lookup($.state, "fireseeds", true), R.at($.state, "secretary_fid")) != null)))) ? R.at(R.at($.state, "fireseeds"), R.at($.state, "secretary_fid")) : null));
    $.wonders = R.record();
    $.wcat = R.copy(c.f.build_wonders_catalog());
    const _loop47Source = (R.lookup($.state, "buildings", true) ?? R.record());
    _loop47: for (const _loop47Key of R.keys(_loop47Source)) {
      c.tick();
      $.b = R.copy(_loop47Source[_loop47Key]);
      if (R.bool((R.bool((R.bool(!R.bool(!R.bool(R.lookup($.b, "is_wonder")))) && R.bool(!R.eq(R.at($.b, "row"), null, true)))) && R.bool((R.lookup($.wcat, R.at($.b, "type")) != null))))) {
        R.child(R.slot($, "wonders")).value = R.copy(R.at(R.at($.wcat, R.at($.b, "type")), "name"));
      }
    }
    return R.dict([
      "version", R.copy(c.f.build_version_label((R.lookup($.state, "grid_size", true) ?? 3))),
      "grid_size", R.int((R.lookup($.state, "grid_size", true) ?? 3)),
      "city_image", (R.str((R.str((R.str("build.php?city_img=1&uid=") + R.str(R.int($.uid)))) + R.str("&rev="))) + R.str(R.int((R.lookup($.state, "layout_rev", true) ?? 1)))),
      "wonders", R.copy($.wonders),
      "secretary", R.copy((R.bool($.sec) ? R.dict([
        "serial", R.copy(R.at($.sec, "serial")),
        "name", R.copy(R.at($.sec, "name")),
        "memo", R.copy(R.at($.sec, "memo")),
        "rarity", R.copy(R.at($.sec, "rarity")),
        "gen", R.copy(R.at($.sec, "gen")),
        "color", R.copy(R.at($.sec, "color")),
        "sf1", R.copy(R.at($.sec, "sf1")),
        "avatar_url", (R.str("build_avatar.php?code=") + R.str(c.f.rawurlencode(R.at($.sec, "sf1")))),
        "studio_url", R.copy(c.f.build_selfy_studio_url(R.at($.sec, "sf1")))
      ]) : null))
    ]);
    return null;
  });
  c.declare("build_present_state", function rule_build_present_state(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["state","user","rates","extra"]);
    if (_args.length <= 3) $.extra = R.record();
    $.cfg = R.copy(c.f.build_config());
    $.uid = R.int(R.at($.user, "uid"));
    $.metrics = R.copy(c.f.build_city_layout_metrics(R.at($.state, "grid_size")));
    $.fs_out = R.record();
    const _loop48Source = R.at($.state, "fireseeds");
    _loop48: for (const _loop48Key of R.keys(_loop48Source)) {
      c.tick();
      $.fid = _loop48Key;
      $.fs = R.copy(_loop48Source[_loop48Key]);
      R.child(R.slot($, "fs"), "avatar_url").value = (R.str("build_avatar.php?code=") + R.str(c.f.rawurlencode(R.at($.fs, "sf1"))));
      R.child(R.slot($, "fs"), "studio_url").value = R.copy(c.f.build_selfy_studio_url(R.at($.fs, "sf1")));
      R.child(R.slot($, "fs_out"), $.fid).value = R.copy($.fs);
    }
    $.wh_out = R.record();
    const _loop49Source = (R.lookup($.state, "warehouse_boons", true) ?? R.record());
    _loop49: for (const _loop49Key of R.keys(_loop49Source)) {
      c.tick();
      $.wb = R.copy(_loop49Source[_loop49Key]);
      R.child(R.slot($, "wb"), "desc").value = R.copy(c.f.account_boon_describe($.wb));
      R.child(R.slot($, "wh_out")).value = R.copy($.wb);
    }
    $.ready_out = R.record();
    const _loop50Source = (R.lookup($.state, "ready_boons", true) ?? R.record());
    _loop50: for (const _loop50Key of R.keys(_loop50Source)) {
      c.tick();
      $.rb = R.copy(_loop50Source[_loop50Key]);
      R.child(R.slot($, "rb"), "desc").value = R.copy(c.f.account_boon_describe($.rb));
      R.child(R.slot($, "ready_out")).value = R.copy($.rb);
    }
    $.armed_out = R.record();
    const _loop51Source = c.f.account_boons_load((R.lookup($.user, "boons", true) ?? ""));
    _loop51: for (const _loop51Key of R.keys(_loop51Source)) {
      c.tick();
      $.ab = R.copy(_loop51Source[_loop51Key]);
      R.child(R.slot($, "ab"), "desc").value = R.copy(c.f.account_boon_describe($.ab));
      R.child(R.slot($, "armed_out")).value = R.copy($.ab);
    }
    $.pd_state = R.copy(c.f.paperdoll_display_state((R.lookup($.user, "paperdoll", true) ?? "")));
    $.pd_full = R.copy(c.f.paperdoll_load((R.lookup($.user, "paperdoll", true) ?? "")));
    $.unlocked_pd = R.copy((R.lookup($.pd_full, "unlocked", true) ?? R.record()));
    $.daily_cap = R.int(c.f.floor((R.num((R.lookup($.cfg, "max_qiegao_per_hour", true) ?? 1.20)) * R.num(24))));
    $.free_left = R.copy(c.f.max(0, (R.num(R.int((R.lookup($.cfg, "daily_free_pulls", true) ?? 1))) - R.num(R.int((R.lookup(R.lookup($.state, "daily_pull", true), "free_used", true) ?? 0))))));
    return R.add($.extra, R.dict([
      "uid", R.copy($.uid),
      "username", R.copy(R.at($.user, "username")),
      "credits2", R.int(R.at($.user, "credits2")),
      "version", R.copy(c.f.build_version_label(R.at($.state, "grid_size"))),
      "tutorial", !R.bool(!R.bool(R.lookup($.state, "tutorial"))),
      "grid_size", R.int(R.at($.state, "grid_size")),
      "next_expand_cost", R.copy((R.lookup(R.lookup($.cfg, "expand_costs", true), R.add(R.int(R.at($.state, "grid_size")), 1), true) ?? null)),
      "budget", R.copy(c.f.round(R.at($.state, "budget"), 1)),
      "pending_budget", R.copy(c.f.round(R.at($.state, "pending_budget"), 1)),
      "pending_qiegao", R.copy(c.f.round(R.at($.state, "pending_qiegao"), 2)),
      "qiegao_claimed_today", R.int(R.at($.state, "qiegao_claimed_today")),
      "qiegao_daily_cap", R.copy($.daily_cap),
      "paperdoll_prog", R.copy(c.f.round(R.at($.state, "paperdoll_prog"), 1)),
      "unlocked_paperdoll", R.copy($.unlocked_pd),
      "warehouse_cap", R.copy(c.f.build_warehouse_capacity($.state)),
      "warehouse_boons", R.copy($.wh_out),
      "ready_boons", R.copy($.ready_out),
      "armed_boons", R.copy($.armed_out),
      "buildings", R.copy(c.f.array_values(R.at($.state, "buildings"))),
      "fireseeds", R.copy(c.f.array_values($.fs_out)),
      "secretary_fid", R.copy(R.at($.state, "secretary_fid")),
      "pending_event", R.copy(R.at($.state, "pending_event")),
      "free_pulls_left", R.copy($.free_left),
      "rates", R.copy($.rates),
      "city_image", (R.str((R.str((R.str("build.php?city_img=1&uid=") + R.str($.uid))) + R.str("&rev="))) + R.str(R.int(R.at($.state, "layout_rev")))),
      "metrics", R.copy($.metrics),
      "selfy_enabled", !R.eq((R.lookup($.cfg, "selfy_public_url", true) ?? ""), "", true),
      "prices", R.dict([
        "hourly_cap", R.num(R.at($.cfg,"max_qiegao_per_hour") ?? 1.20), "daily_free", Math.max(0,R.int(R.at($.cfg,"daily_free_pulls") ?? 1)), "normal_pull", R.int((R.lookup($.cfg, "normal_pull_budget", true) ?? 200)),
        "deep_pull", R.int((R.lookup($.cfg, "deep_pull_qiegao", true) ?? 30)),
        "merge_costs", R.copy(R.at($.cfg, "merge_building_costs")),
        "breed_lock2", R.int((R.lookup($.cfg, "breed_lock_second_cost", true) ?? 250))
      ]),
      "showcase", R.copy(c.f.build_export_showcase($.state, $.uid))
    ]));
    return null;
  });
  c.declare("build_request", function rule_build_request(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["input","now"]);
    try {
      R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
      R.alias(R.slot($, "gtablepre"), R.slot(c.globals, "gtablepre"));
      R.alias(R.slot($, "udata"), R.slot(c.globals, "udata"));
      R.alias(R.slot($, "cpass"), R.slot(c.globals, "cpass"));
      $.uid = R.int(R.at($.udata, "uid"));
      $.res = R.copy($.db.query((R.str(("SELECT uid,username,password,groupid,credits,credits2,achrev,nicksrev,boons,paperdoll,citydata FROM " + R.str($.gtablepre) + "users WHERE uid=")) + R.str($.uid))));
      $.user = R.copy($.db.fetch_array($.res));
      if (R.bool((R.bool((R.bool(!R.bool($.user)) || R.bool((R.cmp(R.int(R.at($.user, "groupid")), 0) <= 0)))) || R.bool(!R.bool(c.f.hash_equals(R.str(R.at($.user, "password")), R.str($.cpass))))))) {
        throw c.create("InvalidArgumentException", ["⟪017793⟫"]);
      }
      $.old_city_raw = R.str((R.lookup($.user, "citydata", true) ?? ""));
      $.old_credits2 = R.int(R.at($.user, "credits2"));
      $.is_first_init = R.eq($.old_city_raw, "", true);
      $.state = R.copy(c.f.build_load_account($.old_city_raw, $.now));
      $.rates = R.copy(c.f.build_settle_passive(R.slot($, "state"), $.now));
      $.layout_dirty = (R.bool($.is_first_init) || R.bool(!R.bool(c.f.is_file(c.f.build_city_cache_file($.uid)))));
      $.unlinked_sf1 = R.record();
      $.action = R.str((R.lookup($.input, "action", true) ?? "status"));
      $.result_extra = R.copy(c.f.build_apply_action(R.slot($, "state"), R.slot($, "user"), $.input, $.now, R.slot($, "layout_dirty"), R.slot($, "unlinked_sf1")));
      $.ach_notices = R.record();
      c.f.build_grant_achievements(R.slot($, "state"), R.slot($, "user"), R.slot($, "ach_notices"));
      if (R.bool($.ach_notices)) {
        R.child(R.slot($, "result_extra"), "notices").value = R.copy(c.f.array_merge((R.lookup($.result_extra, "notices", true) ?? R.record()), $.ach_notices));
      }
      if (R.bool((R.bool((R.bool((R.bool(!R.eq($.action, "status", true)) || R.bool($.is_first_init))) || R.bool($.ach_notices))) || R.bool(R.eq((R.num($.now) - R.num(R.int(R.at($.state, "last_tick")))), 0, true))))) {
        if (R.bool($.layout_dirty)) {
          R.child(R.slot($, "state"), "layout_rev").value = R.add(R.int((R.lookup($.state, "layout_rev", true) ?? 0)), 1);
        }
        R.child(R.slot($, "state"), "rev").value = R.add(R.int((R.lookup($.state, "rev", true) ?? 0)), 1);
        $.encoded_city = R.copy(c.f.build_json($.state));
        $.spent_qg = R.copy(c.f.max(0, (R.num($.old_credits2) - R.num(R.int(R.at($.user, "credits2"))))));
        $.delta_qg = (R.num(R.int(R.at($.user, "credits2"))) - R.num($.old_credits2));
        $.qg_expr = R.copy((R.bool((R.cmp($.delta_qg, 0) >= 0)) ? (R.str("credits2+") + R.str(R.int($.delta_qg))) : (R.str("credits2-") + R.str(c.f.abs($.delta_qg)))));
        $.sql = (R.str((R.str((R.str((R.str((R.str((R.str((R.str((R.str((R.str((R.str((R.str((R.str((R.str((R.str((R.str((R.str((R.str((R.str((R.str((R.str((R.str((R.str((R.str((R.str((R.str((R.str((R.str((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET ")) + R.str("citydata="))) + R.str(c.f.build_sql($.encoded_city)))) + R.str(","))) + R.str("credits="))) + R.str(R.int(R.at($.user, "credits"))))) + R.str(","))) + R.str("credits2="))) + R.str($.qg_expr))) + R.str(","))) + R.str("achrev="))) + R.str(c.f.build_sql(R.str(R.at($.user, "achrev")))))) + R.str(","))) + R.str("nicksrev="))) + R.str(c.f.build_sql(R.str(R.at($.user, "nicksrev")))))) + R.str(","))) + R.str("boons="))) + R.str(c.f.build_sql(R.str((R.lookup($.user, "boons", true) ?? "")))))) + R.str(","))) + R.str("paperdoll="))) + R.str(c.f.build_sql(R.str((R.lookup($.user, "paperdoll", true) ?? "")))))) + R.str(" WHERE uid="))) + R.str($.uid))) + R.str(" AND password="))) + R.str(c.f.build_sql(R.str(R.at($.user, "password")))))) + R.str(" AND groupid>0"))) + R.str(" AND BINARY COALESCE(citydata,'')="))) + R.str(c.f.build_sql($.old_city_raw)))) + R.str(" AND credits2>="))) + R.str($.spent_qg));
        if (R.bool((R.bool(!R.bool($.db.query($.sql, "SILENT"))) || R.bool(!R.eq($.db.affected_rows(), 1, true))))) {
          throw c.create("InvalidArgumentException", ["⟪018375⟫"]);
        }
        if (R.bool($.layout_dirty)) {
          c.f.build_render_city_png($.state, $.uid, true);
        }
        if (R.bool($.unlinked_sf1)) {
          $.keep = R.copy(c.f.build_active_sf1_codes($.state));
          const _loop52Source = $.unlinked_sf1;
          _loop52: for (const _loop52Key of R.keys(_loop52Source)) {
            c.tick();
            $.dead_code = R.copy(_loop52Source[_loop52Key]);
            c.f.build_selfy_unlink_if_unused($.dead_code, $.keep);
          }
        }
        $.rates = R.copy(c.f.build_compute_rates($.state));
      }
      return c.f.build_present_state($.state, $.user, $.rates, $.result_extra);
      return null;
    } finally { R.release($); }
  });
  c.declare("build_bootstrap", function rule_build_bootstrap(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["present_state","csrf"]);
    return c.f.build_json(R.dict([
      "csrf", R.copy($.csrf),
      "state", R.copy($.present_state),
      "catalog", R.dict([
        "colors", R.copy(c.f.build_color_labels()),
        "talents", R.copy(c.f.build_talents()),
        "families", R.copy(c.f.build_building_families()),
        "wonders", R.copy(c.f.build_wonders_catalog()),
        "paperdoll", R.copy(c.f.build_paperdoll_pool()),
        "breed_slots", R.dict([
          "hair", "⟪018376⟫",
          "face", "⟪018377⟫",
          "top", "⟪018378⟫/⟪018379⟫",
          "bottom", "⟪018380⟫",
          "coat", "⟪018381⟫",
          "shoe", "⟪018382⟫",
          "hat", "⟪018383⟫",
          "accef", "⟪018384⟫",
          "accen", "⟪018385⟫",
          "acceh", "⟪018386⟫",
          "back", "⟪018387⟫",
          "motion", "⟪018388⟫"
        ])
      ])
    ]));
    return null;
  });
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/build/selfy.php")), $, true, true);
  c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/build/names_pool.php")), $, true, true);
  c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/build/catalog.php")), $, true, true);
  c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/build/city_render.php")), $, true, true);
  c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/account_rewards.func.php")), $, true, true);
  c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/paperdoll.func.php")), $, true, true);
  return 1;
}
