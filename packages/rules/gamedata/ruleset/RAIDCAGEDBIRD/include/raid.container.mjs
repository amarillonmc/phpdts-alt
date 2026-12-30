// BUFFALO · gamedata/ruleset/RAIDCAGEDBIRD/include/raid.container.php · f9b507c
import * as R from "../../../../../engine/values.mjs"

export default function run(c, $) {
  c.declare("raid_container_rand", function rule_raid_container_rand(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["min","max"]);
    $.min = R.copy(c.f.intval($.min));
    $.max = R.copy(c.f.intval($.max));
    if (R.bool((R.cmp($.max, $.min) < 0))) {
      $.max = R.copy($.min);
    }
    return (R.bool(R.eq($.min, $.max, true)) ? $.min : c.f.rand($.min, $.max));
    return null;
  });
  c.declare("raid_get_container_tier_config", function rule_raid_get_container_tier_config(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["container"]);
    if (_args.length <= 0) $.container = R.record();
    $.cfg = R.copy(c.f.raid_get_config("containers"));
    if (R.bool((R.bool(c.f.is_array($.container)) && R.bool(c.f.array_key_exists("sub", $.container))))) {
      $.sub = R.copy(c.f.intval(R.at($.container, "sub")));
      if (R.bool((R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.cfg, "tiers", true), $.sub)))) && R.bool(c.f.is_array(R.at(R.at($.cfg, "tiers"), $.sub)))))) {
        $.cfg = R.copy(c.f.array_merge($.cfg, R.at(R.at($.cfg, "tiers"), $.sub)));
      }
    }
    return $.cfg;
    return null;
  });
  c.declare("raid_generate_treasure_item", function rule_raid_generate_treasure_item(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["category","min_rarity"]);
    if (_args.length <= 0) $.category = "";
    if (_args.length <= 1) $.min_rarity = 1;
    $.cfg = R.copy(c.f.raid_get_config("treasure"));
    $.container_cfg = R.copy(c.f.raid_get_config("containers"));
    if (R.bool((R.bool(!R.eq($.category, "normal", true)) && R.bool(!R.eq($.category, "special", true))))) {
      $.roll = R.copy((R.bool(c.f.function_exists("diceroll")) ? c.f.diceroll(99) : c.f.rand(0, 99)));
      $.category = R.copy((R.bool((R.cmp($.roll, c.f.intval((R.bool((R.lookup($.container_cfg, "special_treasure_rate") != null)) ? R.at($.container_cfg, "special_treasure_rate") : 8))) < 0)) ? "special" : "normal"));
    }
    $.rarity = 1;
    $.value = 300;
    $.name = "⟪010751⟫";
    $.lore = "";
    if (R.bool((R.bool((R.bool(R.eq($.category, "special", true)) && R.bool(!R.bool(!R.bool(R.lookup($.cfg, "special")))))) && R.bool(c.f.is_array(R.at($.cfg, "special")))))) {
      $.entry = R.copy(R.at(R.at($.cfg, "special"), c.f.array_rand(R.at($.cfg, "special"))));
      $.name = R.copy((R.bool((R.lookup($.entry, "name") != null)) ? R.at($.entry, "name") : $.name));
      $.rarity = R.copy(c.f.max(1, c.f.intval((R.bool((R.lookup($.entry, "rarity") != null)) ? R.at($.entry, "rarity") : 5))));
      $.value = R.copy(c.f.max(1, c.f.intval((R.bool((R.lookup($.entry, "value") != null)) ? R.at($.entry, "value") : 9000))));
      $.lore = R.copy((R.bool((R.lookup($.entry, "lore") != null)) ? c.f.trim(R.str(R.at($.entry, "lore"))) : ""));
    } else {
      $.normal = R.copy((R.bool((R.bool(!R.bool(!R.bool(R.lookup($.cfg, "normal")))) && R.bool(c.f.is_array(R.at($.cfg, "normal"))))) ? R.at($.cfg, "normal") : R.record()));
      $.prefixes = R.copy((R.bool(!R.bool(!R.bool(R.lookup($.normal, "prefixes")))) ? R.at($.normal, "prefixes") : R.list(["⟪010669⟫"])));
      $.names = R.copy((R.bool(!R.bool(!R.bool(R.lookup($.normal, "names")))) ? R.at($.normal, "names") : R.list(["⟪010677⟫"])));
      $.suffixes = R.copy((R.bool(!R.bool(!R.bool(R.lookup($.normal, "suffixes")))) ? R.at($.normal, "suffixes") : R.list(["⟪010687⟫"])));
      $.name = (R.str((R.str(R.at($.prefixes, c.f.array_rand($.prefixes))) + R.str(R.at($.names, c.f.array_rand($.names))))) + R.str(R.at($.suffixes, c.f.array_rand($.suffixes))));
      $.rarity_range = R.copy((R.bool(!R.bool(!R.bool(R.lookup($.normal, "rarity_range")))) ? R.at($.normal, "rarity_range") : R.list([1, 4])));
      $.r_min = R.copy(c.f.max(c.f.intval(R.at($.rarity_range, 0)), c.f.intval($.min_rarity)));
      $.r_max = R.copy(c.f.max($.r_min, c.f.intval(R.at($.rarity_range, 1))));
      $.rarity = R.copy(c.f.raid_container_rand($.r_min, $.r_max));
      if (R.bool((R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.normal, "rarity_value_ranges", true), $.rarity)))) && R.bool(c.f.is_array(R.at(R.at($.normal, "rarity_value_ranges"), $.rarity)))))) {
        $.v_range = R.copy(R.at(R.at($.normal, "rarity_value_ranges"), $.rarity));
      } else {
        $.v_range = R.copy((R.bool(!R.bool(!R.bool(R.lookup($.normal, "value_range")))) ? R.at($.normal, "value_range") : R.list([300, 6000])));
      }
      $.value = R.copy(c.f.raid_container_rand(R.at($.v_range, 0), R.at($.v_range, 1)));
      $.category = "normal";
    }
    $.para = R.dict(["raid_treasure", R.dict(["category", R.copy($.category), "rarity", R.copy($.rarity), "value", R.copy($.value)])]);
    if (R.bool(!R.eq($.lore, "", true))) {
      R.child(R.slot($, "para"), "lore").value = R.copy($.lore);
    }
    return R.dict([
      "itm", R.copy($.name),
      "itmk", R.copy((R.bool((R.lookup($.cfg, "item_kind") != null)) ? R.at($.cfg, "item_kind") : "RAIDT")),
      "itme", R.copy($.value),
      "itms", 1,
      "itmsk", R.copy((R.bool((R.lookup($.cfg, "item_special") != null)) ? R.at($.cfg, "item_special") : "Z")),
      "itmpara", R.copy(c.f.raid_encode_itempara($.para))
    ]);
    return null;
  });
  c.declare("raid_generate_ordinary_container_item", function rule_raid_generate_ordinary_container_item(..._args) {
    const $ = R.bindArgs(R.scope(), _args, []);
    try {
      R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
      R.alias(R.slot($, "tablepre"), R.slot(c.globals, "tablepre"));
      $.item = R.record();
      if (R.bool((R.bool(($.db != null)) && R.bool(($.tablepre != null))))) {
        $.result = R.copy($.db.query(("SELECT itm,itmk,itme,itms,itmsk,itmpara FROM " + R.str($.tablepre) + "mapitem WHERE itmk<>'RAIDT' AND itmpara NOT LIKE '%raid_part%' ORDER BY RAND() LIMIT 1")));
        if (R.bool($.db.num_rows($.result))) {
          $.item = R.copy($.db.fetch_array($.result));
        }
      }
      $.disabled = R.copy(c.f.raid_get_config());
      if (R.bool((R.bool(!R.bool($.item)) || R.bool((R.bool(!R.bool(!R.bool(R.lookup($.disabled, "disabled_route_items")))) && R.bool(c.f.in_array(R.at($.item, "itm"), R.at($.disabled, "disabled_route_items"), true))))))) {
        $.item = R.dict(["itm", "⟦i02624⟧", "itmk", "HH", "itme", 500, "itms", 1, "itmsk", "", "itmpara", ""]);
      }
      return $.item;
      return null;
    } finally { R.release($); }
  });
  c.declare("raid_generate_container_drop", function rule_raid_generate_container_drop(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["container"]);
    if (_args.length <= 0) $.container = R.record();
    $.cfg = R.copy(c.f.raid_get_container_tier_config($.container));
    $.special = R.copy(c.f.max(0, c.f.intval((R.bool((R.lookup($.cfg, "special_treasure_rate") != null)) ? R.at($.cfg, "special_treasure_rate") : 8))));
    $.normal = R.copy(c.f.max(0, c.f.intval((R.bool((R.lookup($.cfg, "normal_treasure_rate") != null)) ? R.at($.cfg, "normal_treasure_rate") : 72))));
    $.ordinary = R.copy(c.f.max(0, c.f.intval((R.bool((R.lookup($.cfg, "ordinary_item_rate") != null)) ? R.at($.cfg, "ordinary_item_rate") : 20))));
    $.min_rarity = R.copy(c.f.max(1, c.f.intval((R.bool((R.lookup($.cfg, "min_rarity") != null)) ? R.at($.cfg, "min_rarity") : 1))));
    $.total = R.add(R.add($.special, $.normal), $.ordinary);
    if (R.bool((R.cmp($.total, 0) <= 0))) {
      return c.f.raid_generate_ordinary_container_item();
    }
    $.roll = R.copy((R.bool(c.f.function_exists("diceroll")) ? c.f.diceroll((R.num($.total) - R.num(1))) : c.f.rand(0, (R.num($.total) - R.num(1)))));
    if (R.bool((R.cmp($.roll, $.special) < 0))) {
      return c.f.raid_generate_treasure_item("special");
    }
    if (R.bool((R.cmp($.roll, R.add($.special, $.normal)) < 0))) {
      return c.f.raid_generate_treasure_item("normal", $.min_rarity);
    }
    return c.f.raid_generate_ordinary_container_item();
    return null;
  });
  c.declare("raid_handle_container_kill", function rule_raid_handle_container_kill(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["attacker","container","active"], [0,1]);
    try {
      R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
      R.alias(R.slot($, "tablepre"), R.slot(c.globals, "tablepre"));
      R.alias(R.slot($, "now"), R.slot(c.globals, "now"));
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      R.alias(R.slot($, "plsinfo"), R.slot(c.globals, "plsinfo"));
      if (R.bool(!R.bool(c.f.raid_is_container($.container)))) {
        return false;
      }
      $.clbpara = R.copy((R.bool((R.lookup($.container, "clbpara") != null)) ? R.at($.container, "clbpara") : R.record()));
      if (R.bool((R.bool(!R.bool(c.f.is_array($.clbpara))) && R.bool(c.f.function_exists("get_clbpara"))))) {
        $.clbpara = R.copy(c.f.get_clbpara($.clbpara));
      }
      if (R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.clbpara, "raid", true), "opened"))))) {
        return false;
      }
      $.cfg = R.copy(c.f.raid_get_container_tier_config($.container));
      $.range = R.copy((R.bool(!R.bool(!R.bool(R.lookup($.cfg, "drop_count_range")))) ? R.at($.cfg, "drop_count_range") : R.list([1, 3])));
      $.count = R.copy(c.f.raid_container_rand(R.at($.range, 0), R.at($.range, 1)));
      $.pls = R.copy(c.f.intval((R.bool((R.lookup($.container, "pls") != null)) ? R.at($.container, "pls") : 0)));
      R.child(R.slot($, "container"), "wep").value = "";
      R.child(R.slot($, "container"), "wepk").value = "";
      R.child(R.slot($, "container"), "wepe").value = 0;
      R.child(R.slot($, "container"), "weps").value = 0;
      R.child(R.slot($, "container"), "wepsk").value = "";
      if (R.bool(c.f.array_key_exists("weppara", $.container))) {
        R.child(R.slot($, "container"), "weppara").value = "";
      }
      R.child(R.slot($, "container"), "money").value = 0;
      _loop1: for (($.s = 0); R.bool(((R.cmp($.s, 6) <= 0))); R.increment(R.slot($, "s"), 1, true)) {
        c.tick();
        c.f.raid_clear_item_slot(R.slot($, "container"), $.s);
      }
      $.has_special = false;
      _loop2: for (($.i = 0); R.bool(((R.cmp($.i, $.count) < 0))); R.increment(R.slot($, "i"), 1, true)) {
        c.tick();
        $.drop = R.copy(c.f.raid_generate_container_drop($.container));
        if (R.bool((R.cmp(c.f.raid_get_treasure_rarity($.drop), 5) >= 0))) {
          $.has_special = true;
        }
        $.slot = R.add($.i, 1);
        if (R.bool((R.cmp($.slot, 6) <= 0))) {
          R.child(R.slot($, "container"), (R.str("itm") + R.str($.slot))).value = R.copy(R.at($.drop, "itm"));
          R.child(R.slot($, "container"), (R.str("itmk") + R.str($.slot))).value = R.copy(R.at($.drop, "itmk"));
          R.child(R.slot($, "container"), (R.str("itme") + R.str($.slot))).value = R.copy(R.at($.drop, "itme"));
          R.child(R.slot($, "container"), (R.str("itms") + R.str($.slot))).value = R.copy(R.at($.drop, "itms"));
          R.child(R.slot($, "container"), (R.str("itmsk") + R.str($.slot))).value = R.copy(R.at($.drop, "itmsk"));
          R.child(R.slot($, "container"), (R.str("itmpara") + R.str($.slot))).value = R.copy((R.bool((R.lookup($.drop, "itmpara") != null)) ? R.at($.drop, "itmpara") : ""));
        } else if (R.bool(($.db != null && $.tablepre != null))) {
          R.child(R.slot($, "drop"), "pls").value = R.copy($.pls);
          $.db.array_insert((R.str($.tablepre) + "mapitem"), $.drop);
        }
      }
      c.f.raid_event_prepare_clbpara(R.slot($, "container"));
      R.child(R.child(R.child(R.slot($, "container"), "clbpara"), "raid"), "opened").value = 1;
      R.child(R.child(R.child(R.slot($, "container"), "clbpara"), "raid"), "exclude_deathnum").value = 1;
      R.child(R.slot($, "container"), "hp").value = 0;
      R.child(R.slot($, "container"), "action").value = "";
      R.child(R.slot($, "container"), "bid").value = 0;
      R.child(R.slot($, "container"), "pls").value = R.copy($.pls);
      if (R.bool((R.bool($.active) && R.bool(R.eq(c.f.intval((R.bool((R.lookup($.attacker, "type") != null)) ? R.at($.attacker, "type") : 1)), 0, true))))) {
        $.sub = R.copy(c.f.intval((R.bool((R.lookup($.container, "sub") != null)) ? R.at($.container, "sub") : 0)));
        $.open_tpl = R.copy((R.bool(!R.bool(!R.bool(R.lookup($.cfg, "open_desc")))) ? R.str(R.at($.cfg, "open_desc")) : "⟪010752⟫ %d ⟪010664⟫"));
        $.open_cls = R.copy((R.bool((R.cmp($.sub, 3) >= 0)) ? "evergreen b" : (R.bool(R.eq($.sub, 2, true)) ? "cyan" : "lime")));
        R.modify(R.slot($, "log"), ".", (R.str((R.str((R.str((R.str("<span class=\"") + R.str($.open_cls))) + R.str("\">"))) + R.str(c.f.sprintf($.open_tpl, $.count)))) + R.str("</span><br>")));
        if (R.bool($.has_special)) {
          R.modify(R.slot($, "log"), ".", "<span class=\"yellow\">⟪010753⟫</span><br>");
        }
      }
      if (R.bool(c.f.function_exists("addnews"))) {
        $.place = R.copy((R.bool((R.lookup($.plsinfo, $.pls) != null)) ? R.at($.plsinfo, $.pls) : $.pls));
        c.f.addnews($.now, "raid_container_open", (R.bool((R.lookup($.attacker, "name") != null)) ? R.at($.attacker, "name") : ""), $.place, $.count);
      }
      return true;
      return null;
    } finally { R.release($); }
  });
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  return 1;
}
