// BUFFALO · include/build/catalog.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  c.declare("build_colors", function rule_build_colors(..._args) {
    const $ = R.bindArgs(R.scope(), _args, []);
    return R.list(["W", "R", "Y", "G", "B"]);
    return null;
  });
  c.declare("build_color_labels", function rule_build_color_labels(..._args) {
    const $ = R.bindArgs(R.scope(), _args, []);
    return R.dict(["W", "⟪013011⟫", "R", "⟪013012⟫", "Y", "⟪018389⟫", "G", "⟪013014⟫", "B", "⟪013015⟫"]);
    return null;
  });
  c.declare("build_version_label", function rule_build_version_label(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["grid_size"]);
    $.map = R.dict([3, "Build 0.09", 4, "Build 0.16", 5, "Build 0.25", 6, "Build 0.36", 7, "Build 1.04b6"]);
    return (R.lookup($.map, R.int($.grid_size), true) ?? "Build 0.09");
    return null;
  });
  c.declare("build_talents", function rule_build_talents(..._args) {
    const $ = R.bindArgs(R.scope(), _args, []);
    return R.dict([
      "early_shift", R.dict(["name", "⟪018390⟫", "desc", "⟪025866⟫"]),
      "night_watch", R.dict(["name", "⟪018393⟫", "desc", "⟪018394⟫"]),
      "perfectionist", R.dict(["name", "⟪018395⟫", "desc", "⟪025867⟫"]),
      "neighborly", R.dict(["name", "⟪018398⟫", "desc", "⟪025868⟫"]),
      "multicolor", R.dict(["name", "⟪018401⟫", "desc", "⟪025869⟫"]),
      "mannequin", R.dict(["name", "⟪018404⟫", "desc", "⟪018405⟫"]),
      "abacus", R.dict(["name", "⟪018406⟫", "desc", "⟪018407⟫"]),
      "quartermaster", R.dict(["name", "⟪018408⟫", "desc", "⟪018409⟫"]),
      "foreman", R.dict(["name", "⟪018410⟫", "desc", "⟪025870⟫"]),
      "resonance", R.dict(["name", "⟪018412⟫", "desc", "⟪018413⟫"])
    ]);
    return null;
  });
  c.declare("build_building_families", function rule_build_building_families(..._args) {
    const $ = R.bindArgs(R.scope(), _args, []);
    return R.dict([
      "core_council", R.dict([
        "name", "⟪018414⟫",
        "category", "core",
        "w", 1,
        "h", 1,
        "slots", 1,
        "max_level", 5,
        "base_budget_ph", R.dict([1, 18, 2, 30, 3, 45, 4, 65, 5, 90]),
        "sprites", R.dict([1, R.list(["core_1"]), 2, R.list(["core_2"]), 3, R.list(["core_3"]), 4, R.list(["core_4"]), 5, R.list(["core_5"])]),
        "flavor", "⟪018415⟫",
        "desc", "⟪018416⟫"
      ]),
      "func_warehouse", R.dict([
        "name", "⟪018417⟫",
        "category", "warehouse",
        "w", 1,
        "h", 1,
        "slots", 1,
        "max_level", 4,
        "base_budget_ph", R.dict([1, 8, 2, 14, 3, 24, 4, 40]),
        "boon_cap", R.dict([1, 4, 2, 8, 3, 16, 4, 30]),
        "sprites", R.dict([1, R.list(["ware_1"]), 2, R.list(["ware_2"]), 3, R.list(["ware_3"]), 4, R.list(["ware_4"])]),
        "flavor", "⟪018418⟫",
        "desc", "⟪018419⟫"
      ]),
      "shop", R.dict([
        "name", "⟪018420⟫",
        "category", "prod",
        "w", 1,
        "h", 1,
        "slots", 1,
        "max_level", 4,
        "base_budget_ph", R.dict([1, 22, 2, 40, 3, 70, 4, 115]),
        "qiegao_ph", R.dict([1, 0.12, 2, 0.20, 3, 0.30, 4, 0.45]),
        "boon_hours", 8.0,
        "sprites", R.dict([1, R.list(["shop_1a", "shop_1b"]), 2, R.list(["shop_2a", "shop_2b"]), 3, R.list(["shop_3a", "shop_3b"]), 4, R.list(["shop_4a", "shop_4b"])]),
        "flavor", "⟪018421⟫",
        "desc", "⟪018422⟫",
        "mutations", R.dict(["W", "⟪018423⟫", "R", "⟪018424⟫", "Y", "⟪018425⟫", "G", "⟪018426⟫", "B", "⟪018427⟫"])
      ]),
      "edu", R.dict([
        "name", "⟪018428⟫",
        "category", "prod",
        "w", 1,
        "h", 1,
        "slots", 1,
        "max_level", 4,
        "base_budget_ph", R.dict([1, 16, 2, 30, 3, 52, 4, 86]),
        "boon_hours", 6.5,
        "sprites", R.dict([1, R.list(["edu_1"]), 2, R.list(["edu_2"]), 3, R.list(["edu_3"]), 4, R.list(["edu_4"])]),
        "flavor", "⟪018429⟫",
        "desc", "⟪018430⟫",
        "mutations", R.dict(["W", "⟪025871⟫", "R", "⟪025872⟫", "Y", "⟪018435⟫", "G", "⟪018436⟫", "B", "⟪025873⟫"])
      ]),
      "res", R.dict([
        "name", "⟪018440⟫",
        "category", "prod",
        "w", 1,
        "h", 1,
        "slots", 1,
        "max_level", 4,
        "base_budget_ph", R.dict([1, 20, 2, 36, 3, 62, 4, 102]),
        "boon_hours", 7.5,
        "sprites", R.dict([1, R.list(["res_1"]), 2, R.list(["res_2"]), 3, R.list(["res_3"]), 4, R.list(["res_4"])]),
        "flavor", "⟪018441⟫",
        "desc", "⟪018442⟫",
        "mutations", R.dict(["W", "⟪018443⟫", "R", "⟪025874⟫", "Y", "⟪018445⟫", "G", "⟪018446⟫", "B", "⟪018447⟫"])
      ]),
      "office", R.dict([
        "name", "⟪018448⟫",
        "category", "prod",
        "w", 1,
        "h", 1,
        "slots", 1,
        "max_level", 4,
        "base_budget_ph", R.dict([1, 30, 2, 56, 3, 98, 4, 162]),
        "boon_hours", 9.0,
        "sprites", R.dict([1, R.list(["office_1"]), 2, R.list(["office_2"]), 3, R.list(["office_3"]), 4, R.list(["office_4"])]),
        "flavor", "⟪018449⟫",
        "desc", "⟪018450⟫",
        "mutations", R.dict(["W", "⟪025875⟫", "R", "⟪018453⟫", "Y", "⟪025876⟫", "G", "⟪018455⟫", "B", "⟪018456⟫"])
      ]),
      "civic", R.dict([
        "name", "⟪018457⟫",
        "category", "prod",
        "w", 1,
        "h", 1,
        "slots", 1,
        "max_level", 4,
        "base_budget_ph", R.dict([1, 18, 2, 34, 3, 58, 4, 95]),
        "boon_hours", 7.0,
        "sprites", R.dict([1, R.list(["civic_1"]), 2, R.list(["civic_2"]), 3, R.list(["civic_3"]), 4, R.list(["civic_4"])]),
        "flavor", "⟪018458⟫",
        "desc", "⟪018459⟫",
        "mutations", R.dict(["W", "⟪018460⟫", "R", "⟪018461⟫", "Y", "⟪025877⟫", "G", "⟪018463⟫", "B", "⟪018464⟫"])
      ]),
      "park", R.dict([
        "name", "⟪018465⟫",
        "category", "prod",
        "w", 1,
        "h", 1,
        "slots", 1,
        "max_level", 4,
        "base_budget_ph", R.dict([1, 15, 2, 28, 3, 48, 4, 80]),
        "boon_hours", 7.0,
        "sprites", R.dict([1, R.list(["park_1"]), 2, R.list(["park_2"]), 3, R.list(["park_3"]), 4, R.list(["park_4"])]),
        "flavor", "⟪018466⟫",
        "desc", "⟪018467⟫",
        "mutations", R.dict(["W", "⟪018468⟫", "R", "⟪018469⟫", "Y", "⟪018470⟫", "G", "⟪018471⟫", "B", "⟪025878⟫"])
      ])
    ]);
    return null;
  });
  c.declare("build_wonders_catalog", function rule_build_wonders_catalog(..._args) {
    const $ = R.bindArgs(R.scope(), _args, []);
    return R.dict([
      "wonder_underlink", R.dict([
        "name", "⟪005315⟫",
        "w", 2,
        "h", 2,
        "slots", 2,
        "min_grid", 4,
        "edge", "",
        "recipe", R.dict(["shop", 3, "civic", 3]),
        "cost_budget", 2000,
        "base_budget_ph", 210,
        "qiegao_ph", 0.55,
        "boon_hours", 5.5,
        "sprite", "wonder_underlink",
        "flavor", "⟪018474⟫",
        "desc", "⟪018475⟫"
      ]),
      "wonder_azure_bridge", R.dict([
        "name", "⟪018476⟫",
        "w", 2,
        "h", 2,
        "slots", 2,
        "min_grid", 5,
        "edge", "water",
        "recipe", R.dict(["civic", 3, "office", 3]),
        "cost_budget", 3500,
        "base_budget_ph", 240,
        "qiegao_ph", 0.25,
        "boon_hours", 5.5,
        "sprite", "wonder_azure_bridge",
        "flavor", "⟪018477⟫",
        "desc", "⟪025879⟫"
      ]),
      "wonder_estuary", R.dict([
        "name", "⟪005316⟫",
        "w", 2,
        "h", 2,
        "slots", 2,
        "min_grid", 5,
        "edge", "water",
        "recipe", R.dict(["park", 3, "res", 3]),
        "cost_budget", 3500,
        "base_budget_ph", 195,
        "qiegao_ph", 0.20,
        "boon_hours", 5.5,
        "sprite", "wonder_estuary",
        "flavor", "⟪018483⟫",
        "desc", "⟪018484⟫"
      ]),
      "wonder_xuanwu", R.dict([
        "name", "⟪005313⟫",
        "w", 3,
        "h", 3,
        "slots", 3,
        "min_grid", 6,
        "edge", "",
        "recipe", R.dict(["park", 3, "office", 3, "shop", 3]),
        "cost_budget", 10000,
        "base_budget_ph", 420,
        "qiegao_ph", 0.40,
        "boon_hours", 4.8,
        "sprite", "wonder_xuanwu",
        "flavor", "⟪018485⟫",
        "desc", "⟪025880⟫"
      ]),
      "wonder_jishan", R.dict([
        "name", "⟪018492⟫",
        "w", 3,
        "h", 3,
        "slots", 3,
        "min_grid", 7,
        "edge", "hill",
        "recipe", R.dict(["edu", 3, "park", 3, "res", 3]),
        "cost_budget", 15000,
        "base_budget_ph", 380,
        "qiegao_ph", 0.30,
        "boon_hours", 4.8,
        "sprite", "wonder_jishan",
        "flavor", "⟪018493⟫",
        "desc", "⟪018494⟫"
      ])
    ]);
    return null;
  });
  c.declare("build_expand_milestone_dialogue", function rule_build_expand_milestone_dialogue(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["grid_size"]);
    $.map = R.dict([
      4, R.dict(["title", "⟪018495⟫", "snow", "⟪018496⟫", "ruby", "⟪018497⟫"]),
      5, R.dict(["title", "⟪018498⟫", "snow", "⟪018499⟫", "ruby", "⟪018500⟫"]),
      6, R.dict(["title", "⟪018501⟫", "snow", "⟪018502⟫", "ruby", "⟪018503⟫"]),
      7, R.dict(["title", "⟪018504⟫", "snow", "⟪018505⟫", "ruby", "⟪018506⟫"])
    ]);
    return (R.lookup($.map, R.int($.grid_size), true) ?? null);
    return null;
  });
  c.declare("build_wonder_milestone_dialogue", function rule_build_wonder_milestone_dialogue(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["wonder_type"]);
    $.map = R.dict([
      "wonder_underlink", R.dict(["title", "⟪018507⟫", "snow", "⟪018508⟫", "ruby", "⟪018509⟫"]),
      "wonder_azure_bridge", R.dict(["title", "⟪018510⟫", "snow", "⟪018511⟫", "ruby", "⟪018512⟫"]),
      "wonder_estuary", R.dict(["title", "⟪018513⟫", "snow", "⟪018514⟫", "ruby", "⟪018515⟫"]),
      "wonder_xuanwu", R.dict(["title", "⟪018516⟫", "snow", "⟪018517⟫", "ruby", "⟪018518⟫"]),
      "wonder_jishan", R.dict(["title", "⟪018519⟫", "snow", "⟪018520⟫", "ruby", "⟪018521⟫"])
    ]);
    return (R.lookup($.map, R.str($.wonder_type), true) ?? null);
    return null;
  });
  c.declare("build_paperdoll_pool", function rule_build_paperdoll_pool(..._args) {
    const $ = R.bindArgs(R.scope(), _args, []);
    return R.dict([
      "hair17", "⟪018522⟫",
      "hair18", "⟪018523⟫",
      "hair19", "⟪018524⟫",
      "top17", "⟪018525⟫",
      "top18", "⟪018526⟫",
      "top19", "⟪018527⟫",
      "bottom17", "⟪018528⟫",
      "bottom18", "⟪018529⟫",
      "bottom19", "⟪018530⟫",
      "accessory17", "⟪018531⟫",
      "accessory18", "⟪018532⟫",
      "accessory19", "⟪018533⟫"
    ]);
    return null;
  });
  c.declare("build_daily_events_pool", function rule_build_daily_events_pool(..._args) {
    const $ = R.bindArgs(R.scope(), _args, []);
    return R.list([
      R.dict(["title", "⟪018534⟫", "speaker", "⟪009847⟫", "host", "snow", "text", "⟪018535⟫", "budget", 95]),
      R.dict(["title", "⟪018536⟫", "speaker", "⟪009742⟫", "host", "ruby", "text", "⟪018537⟫", "budget", 120]),
      R.dict(["title", "⟪018538⟫", "speaker", "⟪009847⟫", "host", "snow", "text", "⟪018539⟫", "budget", 140]),
      R.dict(["title", "⟪018540⟫", "speaker", "⟪009742⟫", "host", "ruby", "text", "⟪018541⟫", "budget", 110]),
      R.dict(["title", "⟪018542⟫", "speaker", "⟪009847⟫", "host", "snow", "text", "⟪018543⟫", "budget", 135]),
      R.dict(["title", "⟪018544⟫", "speaker", "⟪009742⟫", "host", "ruby", "text", "⟪018545⟫", "budget", 150])
    ]);
    return null;
  });
  c.declare("build_roll_boon", function rule_build_roll_boon(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["source_type","colors","rarity"]);
    $.primary = R.copy((R.bool(!R.bool(!R.bool(R.lookup($.colors, 0)))) ? R.at($.colors, 0) : R.at(c.f.build_colors(), c.f.random_int(0, 4))));
    if (R.bool(R.eq($.rarity, "SSR", true))) {
      $.ssr_pool = R.list([
        R.dict(["rarity", "SSR", "name", "⟪017735⟫", "stats", R.dict(["mhp", 60, "msp", 60, "def", 25]), "perk", "escape_doll_1"]),
        R.dict(["rarity", "SSR", "name", "⟪017737⟫", "stats", R.dict(["wp", 45, "wk", 45, "wg", 45, "wc", 45, "wd", 45, "wf", 45]), "perk", "skillpts_3"]),
        R.dict(["rarity", "SSR", "name", "⟪017739⟫", "stats", R.dict(["msp", 80, "att", 25, "money", 800]), "perk", "radar_3"]),
        R.dict([
          "rarity", "SSR",
          "name", "⟪017741⟫",
          "stats", R.dict(["mhp", 50, "money", 600]),
          "item", R.dict(["itm", "⟦i02629⟧", "itmk", "Y", "itme", 1, "itms", 1, "itmsk", "", "soulbound", true]),
          "perk", "mix_boost_3"
        ])
      ]);
      if (R.bool(R.eq($.source_type, "wonder_jishan", true))) {
        return R.at($.ssr_pool, 1);
      }
      if (R.bool(R.eq($.source_type, "wonder_azure_bridge", true))) {
        return R.at($.ssr_pool, 2);
      }
      if (R.bool(R.eq($.source_type, "wonder_estuary", true))) {
        return R.at($.ssr_pool, 0);
      }
      return R.at($.ssr_pool, c.f.random_int(0, (R.num(c.f.count($.ssr_pool)) - R.num(1))));
    }
    if (R.bool(R.eq($.rarity, "SR", true))) {
      $.sr_by_color = R.dict([
        "W", R.dict(["rarity", "SR", "name", "⟪017743⟫", "stats", R.dict(["wd", 30, "wc", 30, "def", 20]), "perk", "mix_boost_3"]),
        "R", R.dict([
          "rarity", "SR",
          "name", "⟪017745⟫",
          "stats", R.dict(["att", 35, "wp", 35, "wk", 35]),
          "item", R.dict(["itm", "⟦i00580⟧", "itmk", "Y", "itme", 12, "itms", 2, "itmsk", "", "soulbound", true])
        ]),
        "Y", R.dict(["rarity", "SR", "name", "⟪017747⟫", "stats", R.dict(["money", 1200, "wg", 30]), "perk", "shop_discount_85"]),
        "G", R.dict(["rarity", "SR", "name", "⟪017749⟫", "stats", R.dict(["mhp", 70, "msp", 80]), "perk", "rand_song"]),
        "B", R.dict(["rarity", "SR", "name", "⟪017751⟫", "stats", R.dict(["wf", 40, "def", 25]), "perk", "immune_inf_1"])
      ]);
      if (R.bool((R.bool(R.eq($.source_type, "civic", true)) && R.bool(R.eq($.primary, "G", true))))) {
        return R.dict(["rarity", "SR", "name", "⟪017753⟫", "stats", R.dict(["mhp", 85]), "perk", "free_bandage_2"]);
      }
      return (R.lookup($.sr_by_color, $.primary, true) ?? R.at($.sr_by_color, "W"));
    }
    if (R.bool(R.eq($.rarity, "R", true))) {
      $.r_by_color = R.dict([
        "W", R.dict(["rarity", "R", "name", "⟪017755⟫", "stats", R.dict(["def", 20, "wd", 22]), "item", R.dict(["itm", "⟦i00581⟧", "itmk", "Y", "itme", 10, "itms", 2, "itmsk", "", "soulbound", true])]),
        "R", R.dict(["rarity", "R", "name", "⟪017757⟫", "stats", R.dict(["mhp", 45, "att", 20, "wp", 22])]),
        "Y", R.dict([
          "rarity", "R",
          "name", "⟪017759⟫",
          "stats", R.dict(["wg", 25, "money", 650]),
          "item", R.dict(["itm", "⟦i00599⟧", "itmk", "ER", "itme", 5, "itms", 1, "itmsk", "", "soulbound", true])
        ]),
        "G", R.dict([
          "rarity", "R",
          "name", "⟪017761⟫",
          "stats", R.dict(["mhp", 60, "msp", 70]),
          "item", R.dict(["itm", "⟦i02630⟧", "itmk", "HH", "itme", 220, "itms", 2, "itmsk", "", "soulbound", true])
        ]),
        "B", R.dict(["rarity", "R", "name", "⟪017763⟫", "stats", R.dict(["wf", 30, "msp", 50, "def", 15])])
      ]);
      return (R.lookup($.r_by_color, $.primary, true) ?? R.at($.r_by_color, "W"));
    }
    $.n_by_color = R.dict([
      "W", R.dict(["rarity", "N", "name", "⟪017765⟫", "stats", R.dict(["def", 12, "wc", 15])]),
      "R", R.dict(["rarity", "N", "name", "⟪017767⟫", "stats", R.dict(["att", 12, "wk", 15])]),
      "Y", R.dict(["rarity", "N", "name", "⟪017769⟫", "stats", R.dict(["money", 350])]),
      "G", R.dict(["rarity", "N", "name", "⟪017771⟫", "stats", R.dict(["mhp", 35, "msp", 50])]),
      "B", R.dict(["rarity", "N", "name", "⟪017773⟫", "stats", R.dict(["wf", 18, "mhp", 20])])
    ]);
    return (R.lookup($.n_by_color, $.primary, true) ?? R.at($.n_by_color, "G"));
    return null;
  });
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  return 1;
}
