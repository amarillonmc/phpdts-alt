import {event} from "../../../../../engine/events.mjs"
// BUFFALO · gamedata/ruleset/ANOTHER/include/another.items.php · f9b507c
import * as R from "../../../../../engine/values.mjs"

export default function run(c, $) {
  c.declare("another_items_config", function rule_another_items_config(..._args) {
    const $ = R.bindArgs(R.scope(), _args, []);
    try {
      R.alias(R.slot($, "cfg"), c.localStatic("another_items_config", "cfg", () => null));
      if (R.bool(R.eq($.cfg, null, true))) {
        $.cfg = c.include((R.str("/gamedata/ruleset/ANOTHER/include") + R.str("/another.items.config.php")), $, false, false);
      }
      return $.cfg;
      return null;
    } finally { R.release($); }
  });
  c.declare("another_item_catalog", function rule_another_item_catalog(..._args) {
    const $ = R.bindArgs(R.scope(), _args, []);
    $.cfg = R.copy(c.f.another_items_config());
    return R.at($.cfg, "catalog");
    return null;
  });
  c.declare("another_items_state", function rule_another_items_state(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["player"], [0]);
    try {
      if (R.bool((R.bool(!R.bool((R.lookup($.player, "clbpara") != null))) || R.bool(!R.bool(c.f.is_array(R.at($.player, "clbpara"))))))) {
        $.decoded = R.copy((R.bool((R.lookup($.player, "clbpara") != null)) ? c.f.json_decode(R.at($.player, "clbpara"), true) : R.record()));
        R.child(R.slot($, "player"), "clbpara").value = R.copy((R.bool(c.f.is_array($.decoded)) ? $.decoded : R.record()));
      }
      if (R.bool((R.bool(!R.bool((R.lookup(R.lookup($.player, "clbpara", true), "another") != null))) || R.bool(!R.bool(c.f.is_array(R.at(R.at($.player, "clbpara"), "another"))))))) {
        R.child(R.child(R.slot($, "player"), "clbpara"), "another").value = R.record();
      }
      return R.child(R.child(R.slot($, "player"), "clbpara"), "another");
      return null;
    } finally { R.release($); }
  });
  c.declare("another_next_id", function rule_another_next_id(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["room"], [0]);
    try {
      R.child(R.slot($, "room"), "next_id").value = R.copy((R.bool((R.lookup($.room, "next_id") != null)) ? R.add(c.f.max(1, c.f.intval(R.at($.room, "next_id"))), 1) : 1));
      return R.at($.room, "next_id");
      return null;
    } finally { R.release($); }
  });
  c.declare("another_item_make", function rule_another_item_make(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["id","count"]);
    if (_args.length <= 1) $.count = null;
    $.catalog = R.copy(c.f.another_item_catalog());
    if (R.bool(!R.bool((R.lookup($.catalog, $.id) != null)))) {
      return R.record();
    }
    $.def = R.copy(R.at($.catalog, $.id));
    $.meta = R.dict(["id", R.copy($.id)]);
    const _loop1Source = R.list(["tier", "effects", "nullify", "poisoned"]);
    _loop1: for (const _loop1Key of R.keys(_loop1Source)) {
      c.tick();
      $.key = R.copy(_loop1Source[_loop1Key]);
      if (R.bool((R.lookup($.def, $.key) != null))) {
        R.child(R.slot($, "meta"), $.key).value = R.copy(R.at($.def, $.key));
      }
    }
    if (R.bool(R.eq(c.f.substr(R.at($.def, "kind"), 0, 1), "W", true))) {
      R.child(R.slot($, "meta"), "uid").value = R.copy(c.f.bin2hex(c.f.random_bytes(8)));
      R.child(R.slot($, "meta"), "wear").value = 0;
      if (R.bool(R.eq(R.at($.def, "kind"), "WG", true))) {
        R.child(R.slot($, "meta"), "ammo").value = R.copy((R.bool((R.lookup($.def, "ammo") != null)) ? R.at($.def, "ammo") : 0));
      }
    }
    return R.dict([
      "name", R.copy(R.at($.def, "name")),
      "kind", R.copy(R.at($.def, "kind")),
      "effect", R.copy(R.at($.def, "effect")),
      "count", R.copy((R.bool(R.eq($.count, null, true)) ? R.at($.def, "count") : c.f.max(0, c.f.intval($.count)))),
      "attrs", "",
      "para", R.dict(["another", R.copy($.meta)])
    ]);
    return null;
  });
  c.declare("another_item_fields", function rule_another_item_fields(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["slot"]);
    if (R.bool(c.f.preg_match("/^(?:itm)?([0-6])$/", R.str($.slot), R.slot($, "match")))) {
      $.n = R.copy(R.at($.match, 1));
      return R.dict([
        "name", (R.str("itm") + R.str($.n)),
        "kind", (R.str("itmk") + R.str($.n)),
        "effect", (R.str("itme") + R.str($.n)),
        "count", (R.str("itms") + R.str($.n)),
        "attrs", (R.str("itmsk") + R.str($.n)),
        "para", (R.str("itmpara") + R.str($.n))
      ]);
    }
    if (R.bool(!R.bool(c.f.in_array($.slot, R.list(["wep", "arb", "arh", "ara", "arf", "art"]), true)))) {
      return R.record();
    }
    return R.dict([
      "name", R.copy($.slot),
      "kind", (R.str($.slot) + R.str("k")),
      "effect", (R.str($.slot) + R.str("e")),
      "count", (R.str($.slot) + R.str("s")),
      "attrs", (R.str($.slot) + R.str("sk")),
      "para", (R.str($.slot) + R.str("para"))
    ]);
    return null;
  });
  c.declare("another_item_get", function rule_another_item_get(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["player","slot"]);
    $.fields = R.copy(c.f.another_item_fields($.slot));
    if (R.bool(!R.bool($.fields))) {
      return R.record();
    }
    $.item = R.record();
    const _loop2Source = $.fields;
    _loop2: for (const _loop2Key of R.keys(_loop2Source)) {
      c.tick();
      $.key = _loop2Key;
      $.field = R.copy(_loop2Source[_loop2Key]);
      R.child(R.slot($, "item"), $.key).value = R.copy((R.bool((R.lookup($.player, $.field) != null)) ? R.at($.player, $.field) : ""));
    }
    if (R.bool(!R.bool(c.f.is_array(R.at($.item, "para"))))) {
      $.decoded = R.copy(c.f.json_decode(R.str(R.at($.item, "para")), true));
      R.child(R.slot($, "item"), "para").value = R.copy((R.bool(c.f.is_array($.decoded)) ? $.decoded : R.record()));
    }
    R.child(R.slot($, "item"), "count").value = R.copy(c.f.intval(R.at($.item, "count")));
    R.child(R.slot($, "item"), "effect").value = R.copy(c.f.intval(R.at($.item, "effect")));
    return $.item;
    return null;
  });
  c.declare("another_item_set", function rule_another_item_set(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["player","slot","item"], [0]);
    try {
      $.fields = R.copy(c.f.another_item_fields($.slot));
      if (R.bool(!R.bool($.fields))) {
        return false;
      }
      const _loop3Source = $.fields;
      _loop3: for (const _loop3Key of R.keys(_loop3Source)) {
        c.tick();
        $.key = _loop3Key;
        $.field = R.copy(_loop3Source[_loop3Key]);
        R.child(R.slot($, "player"), $.field).value = R.copy((R.bool((R.lookup($.item, $.key) != null)) ? R.at($.item, $.key) : (R.bool(c.f.in_array($.key, R.list(["count", "effect"]), true)) ? 0 : (R.bool(R.eq($.key, "para", true)) ? R.record() : ""))));
      }
      return true;
      return null;
    } finally { R.release($); }
  });
  c.declare("another_item_present", function rule_another_item_present(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["item"]);
    return (R.bool((R.bool((R.bool(!R.bool(!R.bool(R.lookup($.item, "name")))) && R.bool(!R.bool(!R.bool(R.lookup($.item, "kind")))))) && R.bool((R.lookup($.item, "count") != null)))) && R.bool((R.cmp(R.at($.item, "count"), 0) > 0)));
    return null;
  });
  c.declare("another_item_id", function rule_another_item_id(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["item"]);
    return (R.bool((R.lookup(R.lookup(R.lookup($.item, "para", true), "another", true), "id") != null)) ? R.at(R.at(R.at($.item, "para"), "another"), "id") : "");
    return null;
  });
  c.declare("another_item_description", function rule_another_item_description(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["item"]);
    $.catalog = R.copy(c.f.another_item_catalog());
    $.id = R.copy(c.f.another_item_id($.item));
    $.cfg = R.copy(c.f.another_items_config());
    if (R.bool(!R.bool((R.lookup($.catalog, $.id) != null)))) {
      return "";
    }
    $.def = R.copy(R.at($.catalog, $.id));
    $.text = R.record();
    $.meta = R.copy((R.bool((R.lookup(R.lookup($.item, "para", true), "another") != null)) ? R.at(R.at($.item, "para"), "another") : R.record()));
    if (R.bool(R.eq(c.f.substr(R.at($.item, "kind"), 0, 1), "W", true))) {
      R.child(R.slot($, "text")).value = (R.str("⟪007408⟫") + R.str(R.at($.item, "effect")));
      if (R.bool(!R.eq(R.at($.item, "kind"), "WC", true))) {
        R.child(R.slot($, "text")).value = (R.str((R.str("⟪007409⟫") + R.str(c.f.round((R.bool((R.lookup($.meta, "wear") != null)) ? R.at($.meta, "wear") : 0), 1)))) + R.str("%"));
      }
      if (R.bool(R.eq(R.at($.item, "kind"), "WG", true))) {
        R.child(R.slot($,"text")).value = event("anLoaded",{rounds:R.int($.meta.ammo??0)});
      }
      $.names = R.dict(["poison", "⟪007412⟫", "burn", "⟪007413⟫", "slow", "⟪007414⟫", "pierce", "⟪007415⟫", "bonus", "⟪007416⟫"]);
      if (R.bool(!R.bool(!R.bool(R.lookup($.meta, "effects"))))) {
        const _loop4Source = R.at($.meta, "effects");
        _loop4: for (const _loop4Key of R.keys(_loop4Source)) {
          c.tick();
          $.kind = _loop4Key;
          $.power = R.copy(_loop4Source[_loop4Key]);
          if (R.bool((R.lookup($.names, $.kind) != null))) {
            R.child(R.slot($, "text")).value = (R.str((R.str(R.at($.names, $.kind)) + R.str($.power))) + R.str((R.bool(R.eq($.kind, "bonus", true)) ? "" : "%")));
          }
        }
      }
    }
    if (R.bool(R.eq(c.f.substr(R.at($.item, "kind"), 0, 1), "D", true))) {
      R.child(R.slot($, "text")).value = (R.str("⟪007417⟫") + R.str(R.at($.item, "effect")));
    }
    if (R.bool(!R.bool(!R.bool(R.lookup($.meta, "nullify"))))) {
      R.child(R.slot($, "text")).value = "⟪007418⟫";
    }
    if (R.bool((R.lookup($.def, "hp") != null))) {
      R.child(R.slot($, "text")).value = (R.str((R.str("⟪007419⟫") + R.str(R.at($.def, "hp")))) + R.str("%"));
    }
    if (R.bool((R.lookup($.def, "sp") != null))) {
      R.child(R.slot($, "text")).value = (R.str((R.str("⟪007420⟫") + R.str(R.at($.def, "sp")))) + R.str("%"));
    }
    if (R.bool((R.bool((R.lookup($.def, "hp") != null)) || R.bool((R.lookup($.def, "sp") != null))))) {
      R.child(R.slot($, "text")).value = (R.str((R.str("⟪007421⟫") + R.str(R.at($.cfg, "digestion")))) + R.str("⟪000091⟫"));
      if (R.bool(R.eq($.id, "poison_food", true))) {
        R.child(R.slot($, "text")).value = "⟪007422⟫";
      } else if (R.bool(!R.bool(!R.bool(R.lookup($.meta, "tested"))))) {
        R.child(R.slot($, "text")).value = R.copy((R.bool(!R.bool(!R.bool(R.lookup($.meta, "poisoned")))) ? "⟪007423⟫" : "⟪007424⟫"));
      } else {
        R.child(R.slot($, "text")).value = "⟪007425⟫";
      }
    }
    $.uses = R.dict([
      "ammo", "⟪007426⟫",
      "gun_part", "⟪007427⟫",
      "whetstone", "⟪007428⟫",
      "gem", "⟪007429⟫",
      "armor_patch", "⟪007430⟫",
      "high_part", "⟪007431⟫",
      "repair", (R.str((R.str("⟪007432⟫") + R.str(R.at($.cfg, "repair_wear")))) + R.str("⟪007433⟫")),
      "radio", "⟪007434⟫",
      "satellite", "⟪007435⟫",
      "poison", "⟪007436⟫",
      "poison_test", "⟪007437⟫",
      "food_antidote", "⟪007438⟫",
      "antidote", "⟪007439⟫",
      "scrap", "⟪007440⟫"
    ]);
    if (R.bool((R.lookup($.uses, $.id) != null))) {
      R.child(R.slot($, "text")).value = R.copy(R.at($.uses, $.id));
    }
    if (R.bool((R.lookup($.def, "text") != null))) {
      R.child(R.slot($, "text")).value = R.copy(R.at($.def, "text"));
    }
    if (R.bool((R.lookup($.def, "trap") != null))) {
      R.child(R.slot($, "text")).value = (R.str((R.str((R.str("⟪007441⟫") + R.str((R.bool((R.cmp(R.at($.item, "effect"), 0) > 0)) ? (R.str((R.str("⟪007442⟫") + R.str(R.at($.item, "effect")))) + R.str("%"+event("anSplit"))) : "")))) + R.str("⟪007443⟫"))) + R.str((R.bool(R.eq(R.at($.def, "trap"), "alarm", true)) ? "" : "⟪007444⟫")));
    }
    if (R.bool((R.lookup($.def, "bundle") != null))) {
      $.parts = R.record();
      const _loop5Source = R.at($.def, "bundle");
      _loop5: for (const _loop5Key of R.keys(_loop5Source)) {
        c.tick();
        $.part = _loop5Key;
        $.count = R.copy(_loop5Source[_loop5Key]);
        R.child(R.slot($, "parts")).value = (R.str((R.str(R.at(R.at($.catalog, $.part), "name")) + R.str("×"))) + R.str($.count));
      }
      R.child(R.slot($, "text")).value = (R.str("⟪007445⟫") + R.str(c.f.implode(event("list"), $.parts)));
    }
    return c.f.implode(event("anSplit"), $.text);
    return null;
  });
  c.declare("another_item_stackable", function rule_another_item_stackable(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["a","b"]);
    if (R.bool((R.bool(!R.bool(c.f.another_item_present($.a))) || R.bool(!R.bool(c.f.another_item_present($.b)))))) {
      return false;
    }
    if (R.bool((R.bool((R.bool(R.eq(R.at($.a, "kind"), "WK", true)) || R.bool(R.eq(R.at($.a, "kind"), "WG", true)))) || R.bool(R.eq(c.f.substr(R.at($.a, "kind"), 0, 1), "D", true))))) {
      return false;
    }
    $.pa = R.copy(R.at($.a, "para"));
    $.pb = R.copy(R.at($.b, "para"));
    R.remove(R.at($.pa, "another"), "uid");
    R.remove(R.at($.pb, "another"), "uid");
    return (R.bool((R.bool((R.bool((R.bool((R.bool(c.f.another_item_id($.a)!=="") && R.bool(R.eq(R.at($.a, "kind"), R.at($.b, "kind"), true)))) && R.bool(R.eq(R.at($.a, "effect"), R.at($.b, "effect"))))) && R.bool(R.eq(R.at($.a, "attrs"), R.at($.b, "attrs"), true)))) && R.bool(R.eq($.pa, $.pb)))) && R.bool((R.cmp(R.add(R.at($.a, "count"), R.at($.b, "count")), 99999) <= 0)));
    return null;
  });
  c.declare("another_item_add", function rule_another_item_add(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["player","item"], [0]);
    try {
      if (R.bool(!R.bool(c.f.another_item_present($.item)))) {
        return false;
      }
      _loop6: for (($.slot = 1); R.bool(((R.cmp($.slot, 6) <= 0))); R.increment(R.slot($, "slot"), 1, true)) {
        c.tick();
        $.old = R.copy(c.f.another_item_get($.player, $.slot));
        if (R.bool(c.f.another_item_stackable($.old, $.item))) {
          R.modify(R.child(R.slot($, "old"), "count"), "+", R.at($.item, "count"));
          return c.f.another_item_set(R.slot($, "player"), $.slot, $.old);
        }
      }
      _loop7: for (($.slot = 1); R.bool(((R.cmp($.slot, 6) <= 0))); R.increment(R.slot($, "slot"), 1, true)) {
        c.tick();
        if (R.bool(!R.bool(c.f.another_item_present(c.f.another_item_get($.player, $.slot))))) {
          return c.f.another_item_set(R.slot($, "player"), $.slot, $.item);
        }
      }
      return false;
      return null;
    } finally { R.release($); }
  });
  c.declare("another_item_consume", function rule_another_item_consume(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["player","slot","count"], [0]);
    if (_args.length <= 2) $.count = 1;
    try {
      $.item = R.copy(c.f.another_item_get($.player, $.slot));
      $.count = R.copy(c.f.intval($.count));
      if (R.bool((R.bool((R.bool((R.cmp($.count, 1) < 0)) || R.bool(!R.bool(c.f.another_item_present($.item))))) || R.bool((R.cmp(R.at($.item, "count"), $.count) < 0))))) {
        return false;
      }
      R.modify(R.child(R.slot($, "item"), "count"), "-", $.count);
      c.f.another_item_set(R.slot($, "player"), $.slot, (R.bool((R.cmp(R.at($.item, "count"), 0) > 0)) ? $.item : R.record()));
      return true;
      return null;
    } finally { R.release($); }
  });
  c.declare("another_item_find", function rule_another_item_find(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["player","id"]);
    _loop8: for (($.slot = 1); R.bool(((R.cmp($.slot, 6) <= 0))); R.increment(R.slot($, "slot"), 1, true)) {
      c.tick();
      $.item = R.copy(c.f.another_item_get($.player, $.slot));
      if (R.bool((R.bool(c.f.another_item_present($.item)) && R.bool(R.eq(c.f.another_item_id($.item), $.id, true))))) {
        return $.slot;
      }
    }
    return false;
    return null;
  });
  c.declare("another_items_notice", function rule_another_items_notice(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["player","text","now"], [0]);
    try {
      if (R.bool(c.f.function_exists("another_personal_notice"))) {
        c.f.another_personal_notice(R.slot($, "player"), $.text, $.now);
        return null;
      }
      R.alias(R.slot($, "state"), c.f.another_items_state(R.slot($, "player")));
      if (R.bool(!R.bool((R.lookup($.state, "messages") != null)))) {
        R.child(R.slot($, "state"), "messages").value = R.record();
      }
      R.child(R.child(R.slot($, "state"), "messages")).value = R.dict(["time", R.copy($.now), "text", R.copy($.text)]);
      R.child(R.slot($, "state"), "messages").value = R.copy(c.f.array_slice(R.at($.state, "messages"), (-R.num(25))));
      return null;
    } finally { R.release($); }
  });
  c.declare("another_items_ground", function rule_another_items_ground(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["room","item","pls"], [0]);
    try {
      $.id = R.copy(c.f.another_next_id(R.slot($, "room")));
      R.child(R.child(R.slot($, "room"), "ground"), $.id).value = R.dict(["id", R.copy($.id), "pls", R.copy(c.f.intval($.pls)), "item", R.copy($.item)]);
      return $.id;
      return null;
    } finally { R.release($); }
  });
  c.declare("another_items_use", function rule_another_items_use(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["actor","players","slot","now","messages"], [0,1,4]);
    try {
      $.item = R.copy(c.f.another_item_get($.actor, $.slot));
      $.catalog = R.copy(c.f.another_item_catalog());
      $.id = R.copy(c.f.another_item_id($.item));
      $.cfg = R.copy(c.f.another_items_config());
      if (R.bool((R.bool(!R.bool(c.f.another_item_present($.item))) || R.bool(!R.bool((R.lookup($.catalog, $.id) != null)))))) {
        R.child(R.slot($, "messages")).value = "⟪007446⟫";
        return false;
      }
      $.def = R.copy(R.at($.catalog, $.id));
      R.alias(R.slot($, "state"), c.f.another_items_state(R.slot($, "actor")));
      if (R.bool((R.bool((R.lookup($.def, "hp") != null)) || R.bool((R.lookup($.def, "sp") != null))))) {
        if (R.bool((R.bool(!R.bool(!R.bool(R.lookup($.state, "digestion_until")))) && R.bool((R.cmp(R.at($.state, "digestion_until"), $.now) > 0))))) {
          R.child(R.slot($, "messages")).value = (R.str((R.str("⟪007447⟫") + R.str((R.num(R.at($.state, "digestion_until")) - R.num($.now))))) + R.str("⟪001359⟫"));
          return false;
        }
        $.quick = (R.cmp(c.f.another_talent($.actor, "S5"), 0) > 0);
        $.ratio = R.copy((R.bool($.quick) ? R.at($.cfg, "quick_recovery") : 1));
        $.hp = R.copy((R.bool((R.lookup($.def, "hp") != null)) ? c.f.intval(c.f.floor((R.num(R.arithmetic((R.num(c.f.another_max_hp($.actor)) * R.num(R.at($.def, "hp"))), "/", 100)) * R.num($.ratio)))) : 0));
        $.sp = R.copy((R.bool((R.lookup($.def, "sp") != null)) ? c.f.intval(c.f.floor((R.num(R.arithmetic((R.num(c.f.another_max_sp($.actor)) * R.num(R.at($.def, "sp"))), "/", 100)) * R.num($.ratio)))) : 0));
        $.actualhp = R.copy(c.f.max(0, c.f.min($.hp, (R.num(c.f.another_max_hp($.actor)) - R.num(R.at($.actor, "hp"))))));
        $.actualsp = R.copy(c.f.max(0, c.f.min($.sp, (R.num(c.f.another_max_sp($.actor)) - R.num(R.at($.actor, "sp"))))));
        R.modify(R.child(R.slot($, "actor"), "hp"), "+", $.actualhp);
        R.modify(R.child(R.slot($, "actor"), "sp"), "+", $.actualsp);
        R.child(R.slot($, "state"), "digestion_until").value = R.add($.now, (R.bool($.quick) ? R.at($.cfg, "quick_digestion") : R.at($.cfg, "digestion")));
        c.f.another_item_consume(R.slot($, "actor"), $.slot);
        R.child(R.slot($, "messages")).value = (R.str((R.str((R.str((R.str((R.str((R.str("⟪000486⟫") + R.str(R.at($.item, "name")))) + R.str("⟪007448⟫"))) + R.str($.actualhp))) + R.str("⟪007449⟫"))) + R.str($.actualsp))) + R.str("⟪007450⟫"));
        if (R.bool(!R.bool(!R.bool(R.lookup(R.lookup(R.lookup($.item, "para", true), "another", true), "poisoned"))))) {
          if (R.bool((R.bool((R.cmp(c.f.another_talent($.actor, "L6"), 0) > 0)) && R.bool((R.cmp(c.f.mt_rand(1, 10000), (R.num(c.f.another_talent_value($.actor, "L6")) * R.num(100))) <= 0))))) {
            R.child(R.slot($, "messages")).value = "⟪007451⟫";
          } else {
            c.f.another_apply_status(R.slot($, "actor"), "poison", R.dict([
              "duration", R.copy(R.at($.cfg, "poison_duration")),
              "power", R.copy(R.at($.cfg, "poison_power")),
              "source", R.copy((R.bool((R.lookup(R.lookup(R.lookup($.item, "para", true), "another", true), "poison_owner") != null)) ? R.at(R.at(R.at($.item, "para"), "another"), "poison_owner") : 0))
            ]), R.slot($, "players"), $.now, R.slot($, "messages"));
          }
        }
        return true;
      }
      if (R.bool(R.eq($.id, "antidote", true))) {
        if (R.bool(!R.bool(R.lookup(R.lookup($.state, "statuses", true), "poison")))) {
          R.child(R.slot($, "messages")).value = "⟪007452⟫";
          return false;
        }
        R.remove(R.at($.state, "statuses"), "poison");
        c.f.another_item_consume(R.slot($, "actor"), $.slot);
        R.child(R.slot($, "messages")).value = "⟪007453⟫";
        return true;
      }
      if (R.bool((R.lookup($.def, "bundle") != null))) {
        $.copy = R.copy($.actor);
        c.f.another_item_consume(R.slot($, "copy"), $.slot);
        const _loop9Source = R.at($.def, "bundle");
        _loop9: for (const _loop9Key of R.keys(_loop9Source)) {
          c.tick();
          $.part = _loop9Key;
          $.amount = R.copy(_loop9Source[_loop9Key]);
          if (R.bool(!R.bool(c.f.another_item_add(R.slot($, "copy"), c.f.another_item_make($.part, $.amount))))) {
            R.child(R.slot($, "messages")).value = "⟪007454⟫";
            return false;
          }
        }
        $.actor = R.copy($.copy);
        R.child(R.slot($, "messages")).value = (R.str((R.str("⟪007455⟫") + R.str(R.at($.item, "name")))) + R.str("。"));
        return true;
      }
      R.child(R.slot($, "messages")).value = "⟪007456⟫";
      return false;
      return null;
    } finally { R.release($); }
  });
  c.declare("another_items_food", function rule_another_items_food(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["actor","action","slot","target","now","messages"], [0,5]);
    try {
      $.food = R.copy(c.f.another_item_get($.actor, $.target));
      $.ids = R.dict(["poison", "poison", "test_food", "poison_test", "clean_food", "food_antidote"]);
      $.tool = R.copy(c.f.another_item_get($.actor, $.slot));
      if (R.bool((R.bool((R.bool((R.bool((R.bool((R.bool(!R.bool((R.lookup($.ids, $.action) != null))) || R.bool(!R.eq(c.f.another_item_id($.tool), R.at($.ids, $.action), true)))) || R.bool(!R.bool(c.f.another_item_present($.tool))))) || R.bool(!R.bool(c.f.another_item_present($.food))))) || R.bool(!R.eq(c.f.substr(R.at($.food, "kind"), 0, 1), "H", true)))) || R.bool(R.eq(R.str($.slot), R.str($.target), true))))) {
        R.child(R.slot($, "messages")).value = "⟪007457⟫";
        return false;
      }
      $.poisoned = !R.bool(!R.bool(R.lookup(R.lookup(R.lookup($.food, "para", true), "another", true), "poisoned")));
      if (R.bool(R.eq($.action, "test_food", true))) {
        R.child(R.child(R.child(R.slot($, "food"), "para"), "another"), "tested").value = true;
        c.f.another_item_set(R.slot($, "actor"), $.target, $.food);
        c.f.another_item_consume(R.slot($, "actor"), $.slot);
        R.child(R.slot($, "messages")).value = (R.str((R.str(R.at($.food, "name")) + R.str("⟪007458⟫"))) + R.str((R.bool($.poisoned) ? "⟪007459⟫" : "⟪007460⟫")));
        return true;
      }
      $.copy = R.copy($.actor);
      c.f.another_item_consume(R.slot($, "copy"), $.slot);
      c.f.another_item_consume(R.slot($, "copy"), $.target);
      R.child(R.slot($, "food"), "count").value = 1;
      R.child(R.child(R.child(R.slot($, "food"), "para"), "another"), "tested").value = false;
      R.child(R.child(R.child(R.slot($, "food"), "para"), "another"), "poisoned").value = (R.bool(R.eq($.action, "poison", true)) || R.bool(!R.bool($.poisoned)));
      R.child(R.child(R.child(R.slot($, "food"), "para"), "another"), "poison_owner").value = R.copy((R.bool(!R.bool(!R.bool(R.lookup(R.lookup(R.lookup($.food, "para", true), "another", true), "poisoned")))) ? c.f.intval(R.at($.actor, "pid")) : 0));
      if (R.bool(!R.bool(c.f.another_item_add(R.slot($, "copy"), $.food)))) {
        R.child(R.slot($, "messages")).value = "⟪007461⟫";
        return false;
      }
      $.actor = R.copy($.copy);
      R.child(R.slot($, "messages")).value = R.copy((R.bool(R.eq($.action, "poison", true)) ? "⟪007462⟫" : "⟪007463⟫"));
      return true;
      return null;
    } finally { R.release($); }
  });
  c.declare("another_items_shop", function rule_another_items_shop(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["actor","room","args","now","messages"], [0,1,4]);
    try {
      $.catalog = R.copy(c.f.another_item_catalog());
      $.cfg = R.copy(c.f.another_items_config());
      $.id = R.copy((R.bool((R.lookup($.args, "id") != null)) ? R.str(R.at($.args, "id")) : ""));
      $.channel = R.copy((R.bool((R.lookup($.args, "channel") != null)) ? R.str(R.at($.args, "channel")) : "local"));
      $.qty = R.copy((R.bool((R.lookup($.args, "qty") != null)) ? c.f.intval(R.at($.args, "qty")) : 1));
      if (R.bool((R.bool((R.bool((R.bool(!R.bool((R.lookup($.catalog, $.id) != null))) || R.bool((R.cmp($.qty, 1) < 0)))) || R.bool((R.cmp($.qty, 9999) > 0)))) || R.bool(!R.bool(c.f.in_array($.channel, R.list(["local", "radio", "rep"]), true)))))) {
        R.child(R.slot($, "messages")).value = "⟪007464⟫";
        return false;
      }
      $.def = R.copy(R.at($.catalog, $.id));
      $.rep = R.eq($.channel, "rep", true);
      R.alias(R.slot($, "state"), c.f.another_items_state(R.slot($, "actor")));
      if (R.bool(!R.bool((R.lookup($.def, (R.bool($.rep) ? "rep" : "money")) != null)))) {
        R.child(R.slot($, "messages")).value = "⟪007465⟫";
        return false;
      }
      if (R.bool((R.bool($.rep) && R.bool(R.eq(c.f.another_item_find($.actor, "satellite"), false, true))))) {
        R.child(R.slot($, "messages")).value = "⟪007466⟫";
        return false;
      }
      if (R.bool((R.bool(R.eq($.channel, "radio", true)) && R.bool(R.eq(c.f.another_item_find($.actor, "radio"), false, true))))) {
        R.child(R.slot($, "messages")).value = "⟪007467⟫";
        return false;
      }
      if (R.bool((R.bool(R.eq($.channel, "local", true)) && R.bool(!R.eq(c.f.intval(R.at($.actor, "pls")), 1, true))))) {
        R.child(R.slot($, "messages")).value = "⟪007468⟫";
        return false;
      }
      $.unit = R.copy(R.at($.def, (R.bool($.rep) ? "rep" : "money")));
      if (R.bool((R.bool(!R.bool($.rep)) && R.bool((R.cmp(c.f.another_talent($.actor, "C2"), 0) > 0))))) {
        $.unit = R.copy(c.f.max(1, c.f.intval(c.f.floor((R.num($.unit) * R.num((R.num(1) - R.num(R.arithmetic(c.f.another_talent_value($.actor, "C2"), "/", 100)))))))));
      }
      $.price = (R.num($.unit) * R.num($.qty));
      $.balance = R.copy((R.bool($.rep) ? (R.bool((R.lookup($.state, "rep") != null)) ? R.at($.state, "rep") : 0) : R.at($.actor, "money")));
      if (R.bool((R.cmp($.balance, $.price) < 0))) {
        R.child(R.slot($, "messages")).value = R.copy((R.bool($.rep) ? "⟪007469⟫" : "⟪007470⟫"));
        return false;
      }
      $.stock = R.copy((R.bool((R.lookup(R.lookup($.room, "stock", true), $.id) != null)) ? R.at(R.at($.room, "stock"), $.id) : (R.bool((R.lookup($.def, "stock") != null)) ? R.at($.def, "stock") : (-R.num(1)))));
      if (R.bool((R.bool((R.cmp($.stock, 0) >= 0)) && R.bool((R.cmp($.stock, $.qty) < 0))))) {
        R.child(R.slot($, "messages")).value = "⟪007471⟫";
        return false;
      }
      $.items = R.record();
      if (R.bool((R.bool((R.bool(R.eq(R.at($.def, "kind"), "WK", true)) || R.bool(R.eq(R.at($.def, "kind"), "WG", true)))) || R.bool(R.eq(c.f.substr(R.at($.def, "kind"), 0, 1), "D", true))))) {
        _loop10: for (($.i = 0); R.bool(((R.cmp($.i, $.qty) < 0))); R.increment(R.slot($, "i"), 1, true)) {
          c.tick();
          R.child(R.slot($, "items")).value = R.copy(c.f.another_item_make($.id));
        }
      } else {
        $.count = (R.num(R.at($.def, "count")) * R.num($.qty));
        if (R.bool((R.cmp($.count, 99999) > 0))) {
          R.child(R.slot($, "messages")).value = "⟪007472⟫";
          return false;
        }
        R.child(R.slot($, "items")).value = R.copy(c.f.another_item_make($.id, $.count));
      }
      if (R.bool(R.eq($.channel, "local", true))) {
        $.copy = R.copy($.actor);
        const _loop11Source = $.items;
        _loop11: for (const _loop11Key of R.keys(_loop11Source)) {
          c.tick();
          $.item = R.copy(_loop11Source[_loop11Key]);
          if (R.bool(!R.bool(c.f.another_item_add(R.slot($, "copy"), $.item)))) {
            R.child(R.slot($, "messages")).value = "⟪007473⟫";
            return false;
          }
        }
        $.actor = R.copy($.copy);
        R.alias(R.slot($, "state"), c.f.another_items_state(R.slot($, "actor")));
      }
      if (R.bool($.rep)) {
        R.child(R.slot($, "state"), "rep").value = R.copy(c.f.round((R.num($.balance) - R.num($.price)), 2));
      } else {
        R.modify(R.child(R.slot($, "actor"), "money"), "-", $.price);
      }
      if (R.bool((R.cmp($.stock, 0) >= 0))) {
        R.child(R.child(R.slot($, "room"), "stock"), $.id).value = (R.num($.stock) - R.num($.qty));
      }
      if (R.bool(!R.eq($.channel, "local", true))) {
        const _loop12Source = $.items;
        _loop12: for (const _loop12Key of R.keys(_loop12Source)) {
          c.tick();
          $.item = R.copy(_loop12Source[_loop12Key]);
          $.did = R.copy(c.f.another_next_id(R.slot($, "room")));
          R.child(R.child(R.slot($, "room"), "deliveries"), $.did).value = R.dict([
            "id", R.copy($.did),
            "owner", R.copy(c.f.intval(R.at($.actor, "pid"))),
            "pls", R.copy(c.f.intval(R.at($.actor, "pls"))),
            "kind", R.copy((R.bool($.rep) ? "balloon" : "falcon")),
            "due", R.add($.now, (R.bool($.rep) ? R.at($.cfg, "balloon_seconds") : R.at($.cfg, "falcon_seconds"))),
            "items", R.list([R.copy($.item)]),
            "hide", R.copy((R.bool((R.bool((R.bool($.rep) && R.bool((R.cmp($.balance, 50) < 0)))) && R.bool((R.cmp(c.f.another_talent($.actor, "L5"), 0) > 0)))) ? (R.num(1) - R.num(R.arithmetic(c.f.another_talent_value($.actor, "L5"), "/", 100))) : 1))
          ]);
          R.child(R.child(R.slot($, "state"), "known_deliveries"), $.did).value = true;
        }
        if (R.bool($.rep)) {
          $.world = R.copy((R.bool(c.f.function_exists("another_config")) ? c.f.another_config() : R.record()));
          $.place = R.copy((R.bool((R.lookup(R.lookup(R.lookup($.world, "maps", true), R.at($.actor, "pls"), true), "name") != null)) ? R.at(R.at(R.at($.world, "maps"), R.at($.actor, "pls")), "name") : "⟪007474⟫"));
          $.bcast=event($.qty>1?"anLaunch":"anSingle",{place:$.place,count:$.qty,seconds:$.cfg.balloon_seconds});
          if (R.bool(c.f.function_exists("another_notice"))) {
            c.f.another_notice(R.slot($, "room"), $.bcast, $.now);
          } else {
            R.child(R.child(R.slot($, "room"), "news")).value = R.dict(["time", R.copy($.now), "text", R.copy($.bcast)]);
            R.child(R.slot($, "room"), "news").value = R.copy(c.f.array_slice(R.at($.room, "news"), (-R.num(35))));
          }
        }
        R.child(R.slot($, "messages")).value = R.copy((R.bool($.rep) ? (R.str((R.str("⟪007480⟫") + R.str(R.at($.cfg, "balloon_seconds")))) + R.str("⟪007481⟫")) : (R.str((R.str("⟪007482⟫") + R.str(R.at($.cfg, "falcon_seconds")))) + R.str("⟪007483⟫"))));
      } else {
        R.child(R.slot($, "messages")).value = (R.str((R.str((R.str((R.str("⟪007484⟫") + R.str(R.at($.def, "name")))) + R.str(" × "))) + R.str($.qty))) + R.str("。"));
      }
      return true;
      return null;
    } finally { R.release($); }
  });
  c.declare("another_items_tick", function rule_another_items_tick(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["room","players","now","messages"], [0,1,3]);
    try {
      const _loop13Source = $.players;
      _loop13: for (const _loop13Key of R.keys(_loop13Source)) {
        c.tick();
        R.alias(R.slot($, "player"), R.slot(_loop13Source, _loop13Key));
        R.alias(R.slot($, "state"), c.f.another_items_state(R.slot($, "player")));
        const _loop14Source = R.dict(["known_ground", "ground", "known_traps", "traps", "known_deliveries", "deliveries"]);
        _loop14: for (const _loop14Key of R.keys(_loop14Source)) {
          c.tick();
          $.key = _loop14Key;
          $.source = R.copy(_loop14Source[_loop14Key]);
          if (R.bool((R.lookup($.state, $.key) != null))) {
            R.child(R.slot($, "state"), $.key).value = R.copy(c.f.array_intersect_key(R.at($.state, $.key), (R.bool((R.lookup($.room, $.source) != null)) ? R.at($.room, $.source) : R.record())));
          }
        }
      }
      R.remove($, "player");
      if (R.bool(!R.bool(R.lookup($.room, "deliveries")))) {
        return null;
      }
      const _loop15Source = c.f.array_keys(R.at($.room, "deliveries"));
      _loop15: for (const _loop15Key of R.keys(_loop15Source)) {
        c.tick();
        $.id = R.copy(_loop15Source[_loop15Key]);
        $.delivery = R.copy(R.at(R.at($.room, "deliveries"), $.id));
        if (R.bool((R.cmp(R.at($.delivery, "due"), $.now) > 0))) {
          continue _loop15;
        }
        $.owner = R.copy(c.f.intval(R.at($.delivery, "owner")));
        if (R.bool(R.eq(R.at($.delivery, "kind"), "balloon", true))) {
          const _loop16Source = R.at($.delivery, "items");
          _loop16: for (const _loop16Key of R.keys(_loop16Source)) {
            c.tick();
            $.item = R.copy(_loop16Source[_loop16Key]);
            $.gid = R.copy(c.f.another_items_ground(R.slot($, "room"), $.item, R.at($.delivery, "pls")));
            if (R.bool((R.lookup($.players, $.owner) != null))) {
              R.alias(R.slot($, "state"), c.f.another_items_state(R.child(R.slot($, "players"), $.owner)));
              R.child(R.child(R.slot($, "state"), "known_ground"), $.gid).value = true;
            }
          }
          if (R.bool((R.lookup($.players, $.owner) != null))) {
            c.f.another_items_notice(R.child(R.slot($, "players"), $.owner), "⟪007485⟫", $.now);
          }
          R.remove(R.at($.room, "deliveries"), $.id);
        } else if (R.bool((R.lookup($.players, $.owner) != null))) {
          $.copy = R.copy(R.at($.players, $.owner));
          $.ok = true;
          const _loop17Source = R.at($.delivery, "items");
          _loop17: for (const _loop17Key of R.keys(_loop17Source)) {
            c.tick();
            $.item = R.copy(_loop17Source[_loop17Key]);
            if (R.bool(!R.bool(c.f.another_item_add(R.slot($, "copy"), $.item)))) {
              $.ok = false;
              break _loop17;
            }
          }
          if (R.bool($.ok)) {
            R.child(R.slot($, "players"), $.owner).value = R.copy($.copy);
            c.f.another_items_notice(R.child(R.slot($, "players"), $.owner), "⟪007486⟫", $.now);
            R.remove(R.at($.room, "deliveries"), $.id);
          }
        }
      }
      return null;
    } finally { R.release($); }
  });
  c.declare("another_items_remove_id", function rule_another_items_remove_id(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["player","id","amount"], [0]);
    try {
      $.available = 0;
      _loop18: for (($.slot = 1); R.bool(((R.cmp($.slot, 6) <= 0))); R.increment(R.slot($, "slot"), 1, true)) {
        c.tick();
        $.item = R.copy(c.f.another_item_get($.player, $.slot));
        if (R.bool(R.eq(c.f.another_item_id($.item), $.id, true))) {
          R.modify(R.slot($, "available"), "+", R.at($.item, "count"));
        }
      }
      if (R.bool((R.cmp($.available, $.amount) < 0))) {
        return false;
      }
      _loop19: for (($.slot = 1); R.bool(((R.bool((R.cmp($.slot, 6) <= 0)) && R.bool((R.cmp($.amount, 0) > 0))))); R.increment(R.slot($, "slot"), 1, true)) {
        c.tick();
        $.item = R.copy(c.f.another_item_get($.player, $.slot));
        if (R.bool(!R.eq(c.f.another_item_id($.item), $.id, true))) {
          continue _loop19;
        }
        $.take = R.copy(c.f.min($.amount, R.at($.item, "count")));
        c.f.another_item_consume(R.slot($, "player"), $.slot, $.take);
        R.modify(R.slot($, "amount"), "-", $.take);
      }
      return true;
      return null;
    } finally { R.release($); }
  });
  c.declare("another_items_craft", function rule_another_items_craft(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["actor","recipe","messages"], [0,2]);
    try {
      $.cfg = R.copy(c.f.another_items_config());
      if (R.bool(!R.bool((R.lookup(R.lookup($.cfg, "recipes", true), $.recipe) != null)))) {
        R.child(R.slot($, "messages")).value = "⟪007487⟫";
        return false;
      }
      $.copy = R.copy($.actor);
      const _loop20Source = R.at(R.at($.cfg, "recipes"), $.recipe);
      _loop20: for (const _loop20Key of R.keys(_loop20Source)) {
        c.tick();
        $.part = _loop20Key;
        $.count = R.copy(_loop20Source[_loop20Key]);
        if (R.bool(!R.bool(c.f.another_items_remove_id(R.slot($, "copy"), $.part, $.count)))) {
          R.child(R.slot($, "messages")).value = "⟪007488⟫";
          return false;
        }
      }
      $.item = R.copy(c.f.another_item_make($.recipe));
      if (R.bool(!R.bool(c.f.another_item_add(R.slot($, "copy"), $.item)))) {
        R.child(R.slot($, "messages")).value = "⟪007489⟫";
        return false;
      }
      $.actor = R.copy($.copy);
      $.rep = R.copy((R.bool(c.f.in_array(c.f.substr(R.at($.item, "kind"), 0, 1), R.list(["W", "D"]), true)) ? c.f.another_add_rep(R.slot($, "actor"), R.at($.cfg, "craft_rep")) : 0));
      R.child(R.slot($, "messages")).value = (R.str((R.str("⟪007490⟫") + R.str(R.at($.item, "name")))) + R.str((R.bool($.rep) ? (R.str((R.str("⟪007200⟫") + R.str($.rep))) + R.str(" REP。")) : "。")));
      return true;
      return null;
    } finally { R.release($); }
  });
  c.declare("another_items_improve", function rule_another_items_improve(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["actor","action","args","messages"], [0,3]);
    try {
      $.cfg = R.copy(c.f.another_items_config());
      $.slot = R.copy((R.bool((R.lookup($.args, "target") != null)) ? R.at($.args, "target") : (R.bool((R.lookup($.args, "slot") != null)) ? R.at($.args, "slot") : "wep")));
      $.item = R.copy(c.f.another_item_get($.actor, $.slot));
      if (R.bool(!R.bool(c.f.another_item_present($.item)))) {
        R.child(R.slot($, "messages")).value = "⟪007491⟫";
        return false;
      }
      $.kind = R.copy(R.at($.item, "kind"));
      $.material = R.dict(["upgrade", "gun_part", "sharpen", "whetstone", "socket", "gem", "armor_upgrade", "armor_patch", "repair", "repair", "reload", "ammo"]);
      if (R.bool(!R.bool((R.lookup($.material, $.action) != null)))) {
        return false;
      }
      $.part = R.copy((R.bool((R.lookup($.args, "material") != null)) ? R.str(R.at($.args, "material")) : R.at($.material, $.action)));
      if (R.bool((R.bool(!R.eq($.part, R.at($.material, $.action), true)) && R.bool(!R.bool((R.bool(R.eq($.part, "high_part", true)) && R.bool(c.f.in_array($.action, R.list(["upgrade", "sharpen", "armor_upgrade"]), true)))))))) {
        R.child(R.slot($, "messages")).value = "⟪007492⟫";
        return false;
      }
      if (R.bool((R.bool((R.bool((R.bool((R.bool((R.bool(R.eq($.action, "upgrade", true)) || R.bool(R.eq($.action, "reload", true)))) && R.bool(!R.eq($.kind, "WG", true)))) || R.bool((R.bool((R.bool(R.eq($.action, "sharpen", true)) || R.bool(R.eq($.action, "socket", true)))) && R.bool(!R.eq($.kind, "WK", true)))))) || R.bool((R.bool(R.eq($.action, "armor_upgrade", true)) && R.bool(!R.eq(c.f.substr($.kind, 0, 1), "D", true)))))) || R.bool((R.bool(R.eq($.action, "repair", true)) && R.bool(!R.bool(c.f.in_array($.kind, R.list(["WG", "WK"]), true)))))))) {
        R.child(R.slot($, "messages")).value = "⟪007493⟫";
        return false;
      }
      $.meta = R.copy((R.bool((R.lookup(R.lookup($.item, "para", true), "another") != null)) ? R.at(R.at($.item, "para"), "another") : R.record()));
      $.tier = R.copy((R.bool((R.lookup($.meta, "tier") != null)) ? c.f.intval(R.at($.meta, "tier")) : 1));
      if (R.bool((R.bool(R.eq($.action, "upgrade", true)) && R.bool((R.cmp($.tier, 3) >= 0))))) {
        R.child(R.slot($, "messages")).value = "⟪007494⟫";
        return false;
      }
      if (R.bool((R.bool(R.eq($.action, "repair", true)) && R.bool(!R.bool(R.lookup($.meta, "wear")))))) {
        R.child(R.slot($, "messages")).value = "⟪007495⟫";
        return false;
      }
      $.socket_effect = R.copy((R.bool((R.lookup($.args, "effect") != null)) ? R.str(R.at($.args, "effect")) : "poison"));
      if (R.bool((R.bool(R.eq($.action, "socket", true)) && R.bool(!R.bool(c.f.in_array($.socket_effect, R.list(["poison", "burn", "slow", "pierce"]), true)))))) {
        R.child(R.slot($, "messages")).value = "⟪007496⟫";
        return false;
      }
      $.copy = R.copy($.actor);
      $.consume = R.copy((R.bool(R.eq($.action, "reload", true)) ? c.f.min(R.at($.cfg, "reload_count"), c.f.another_items_count_id($.actor, "ammo")) : 1));
      if (R.bool((R.bool((R.cmp($.consume, 1) < 0)) || R.bool(!R.bool(c.f.another_items_remove_id(R.slot($, "copy"), $.part, $.consume)))))) {
        R.child(R.slot($, "messages")).value = "⟪007497⟫";
        return false;
      }
      $.rep = 0;
      if (R.bool(c.f.in_array($.action, R.list(["sharpen", "socket", "armor_upgrade"]), true))) {
        $.failure = (R.num(R.at($.cfg, "enhance_failure")) * R.num((R.num(1) - R.num(R.arithmetic(c.f.another_talent_value($.actor, "I1"), "/", 100)))));
        if (R.bool((R.cmp(c.f.mt_rand(1, 10000), c.f.round((R.num($.failure) * R.num(100)))) <= 0))) {
          $.actor = R.copy($.copy);
          R.child(R.slot($, "messages")).value = "⟪007498⟫";
          return true;
        }
      }
      if (R.bool(R.eq($.action, "reload", true))) {
        R.child(R.slot($, "meta"), "ammo").value = R.add((R.bool((R.lookup($.meta, "ammo") != null)) ? c.f.intval(R.at($.meta, "ammo")) : 0), $.consume);
      } else if (R.bool(R.eq($.action, "repair", true))) {
        R.child(R.slot($, "meta"), "wear").value = R.copy(c.f.max(0, (R.num(R.at($.meta, "wear")) - R.num(R.at($.cfg, "repair_wear")))));
      } else if (R.bool(R.eq($.action, "upgrade", true))) {
        $.newtier = R.copy((R.bool(R.eq($.part, "high_part", true)) ? 3 : R.add($.tier, 1)));
        $.upgraded = R.copy(c.f.another_item_make((R.bool(R.eq($.newtier, 3, true)) ? "gun_high" : "gun_mid")));
        R.child(R.child(R.child(R.slot($, "upgraded"), "para"), "another"), "ammo").value = R.copy((R.bool((R.lookup($.meta, "ammo") != null)) ? R.at($.meta, "ammo") : 0));
        $.item = R.copy($.upgraded);
        $.meta = R.copy(R.at(R.at($.item, "para"), "another"));
        $.rep = R.copy(R.at($.cfg, "upgrade_rep"));
      } else if (R.bool(R.eq($.action, "sharpen", true))) {
        R.modify(R.child(R.slot($, "item"), "effect"), "+", (R.bool(R.eq($.part, "high_part", true)) ? R.at($.cfg, "high_sharpen_gain") : R.at($.cfg, "sharpen_gain")));
        $.rep = R.copy((R.bool(R.eq($.part, "high_part", true)) ? R.at($.cfg, "rare_enhance_rep") : R.at($.cfg, "enhance_rep")));
      } else if (R.bool(R.eq($.action, "socket", true))) {
        $.effect = R.copy($.socket_effect);
        R.child(R.child(R.slot($, "meta"), "effects"), $.effect).value = R.copy(c.f.min(100, R.add((R.bool((R.lookup(R.lookup($.meta, "effects", true), $.effect) != null)) ? R.at(R.at($.meta, "effects"), $.effect) : 0), R.at($.cfg, "socket_power"))));
        R.modify(R.child(R.slot($, "item"), "effect"), "+", R.at($.cfg, "socket_gain"));
        $.rep = R.copy(R.at($.cfg, "rare_enhance_rep"));
      } else if (R.bool(R.eq($.action, "armor_upgrade", true))) {
        R.modify(R.child(R.slot($, "item"), "effect"), "+", (R.bool(R.eq($.part, "high_part", true)) ? R.at($.cfg, "high_armor_gain") : R.at($.cfg, "armor_gain")));
        $.rep = R.copy((R.bool(R.eq($.part, "high_part", true)) ? R.at($.cfg, "rare_enhance_rep") : R.at($.cfg, "enhance_rep")));
      }
      R.child(R.child(R.slot($, "item"), "para"), "another").value = R.copy($.meta);
      c.f.another_item_set(R.slot($, "copy"), $.slot, $.item);
      if (R.bool((R.bool(R.eq($.action, "upgrade", true)) && R.bool(R.eq($.slot, "wep", true))))) {
        R.alias(R.slot($, "state"), c.f.another_items_state(R.slot($, "copy")));
        R.remove($.state, "moon");
      }
      $.actor = R.copy($.copy);
      if (R.bool($.rep)) {
        $.rep = R.copy(c.f.another_add_rep(R.slot($, "actor"), $.rep));
      }
      R.child(R.slot($, "messages")).value = (R.str((R.str("⟪007499⟫") + R.str(R.at($.item, "name")))) + R.str((R.bool($.rep) ? (R.str((R.str("⟪007200⟫") + R.str($.rep))) + R.str(" REP。")) : "。")));
      return true;
      return null;
    } finally { R.release($); }
  });
  c.declare("another_items_count_id", function rule_another_items_count_id(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["actor","id"]);
    $.count = 0;
    _loop21: for (($.slot = 1); R.bool(((R.cmp($.slot, 6) <= 0))); R.increment(R.slot($, "slot"), 1, true)) {
      c.tick();
      $.item = R.copy(c.f.another_item_get($.actor, $.slot));
      if (R.bool(R.eq(c.f.another_item_id($.item), $.id, true))) {
        R.modify(R.slot($, "count"), "+", R.at($.item, "count"));
      }
    }
    return $.count;
    return null;
  });
  c.declare("another_items_report", function rule_another_items_report(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["actor","room","players","trap","now","failed"], [0,1,2]);
    if (_args.length <= 5) $.failed = false;
    try {
      $.owner = R.copy(c.f.intval((R.bool((R.lookup($.trap, "owner") != null)) ? R.at($.trap, "owner") : 0)));
      $.world = R.copy((R.bool(c.f.function_exists("another_config")) ? c.f.another_config() : R.record()));
      $.place = R.copy((R.bool((R.lookup(R.lookup(R.lookup($.world, "maps", true), R.at($.actor, "pls"), true), "name") != null)) ? R.at(R.at(R.at($.world, "maps"), R.at($.actor, "pls")), "name") : "⟪007500⟫"));
      $.text = (R.str((R.str((R.str(c.f.another_talent_name($.actor)) + R.str("⟪000323⟫"))) + R.str($.place))) + R.str((R.bool($.failed) ? "⟪007501⟫" : "⟪007502⟫")));
      if (R.bool((R.cmp($.owner, 0) > 0))) {
        if (R.bool((R.lookup($.players, $.owner) != null))) {
          c.f.another_items_notice(R.child(R.slot($, "players"), $.owner), $.text, $.now);
        }
      } else {
        if (R.bool((R.bool((R.bool(!R.bool($.failed)) && R.bool((R.cmp(c.f.another_talent($.actor, "L7"), 0) > 0)))) && R.bool((R.cmp(c.f.mt_rand(1, 10000), (R.num(c.f.another_talent_value($.actor, "L7")) * R.num(100))) <= 0))))) {
          return null;
        }
        const _loop22Source = $.players;
        _loop22: for (const _loop22Key of R.keys(_loop22Source)) {
          c.tick();
          R.alias(R.slot($, "recipient"), R.slot(_loop22Source, _loop22Key));
          if (R.bool(!R.bool(R.lookup($.recipient, "type")))) {
            c.f.another_items_notice(R.slot($, "recipient"), $.text, $.now);
          }
        }
        R.remove($, "recipient");
      }
      return null;
    } finally { R.release($); }
  });
  c.declare("another_items_trigger_trap", function rule_another_items_trigger_trap(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["actor","room","players","id","now","messages","failed"], [0,1,2,5]);
    if (_args.length <= 6) $.failed = false;
    try {
      if (R.bool(!R.bool((R.lookup(R.lookup($.room, "traps", true), $.id) != null)))) {
        return false;
      }
      $.trap = R.copy(R.at(R.at($.room, "traps"), $.id));
      $.cfg = R.copy(c.f.another_items_config());
      $.item = R.copy((R.bool((R.lookup($.trap, "item") != null)) ? R.at($.trap, "item") : c.f.another_item_make((R.bool((R.lookup($.trap, "catalog") != null)) ? R.at($.trap, "catalog") : "trap_hazard"))));
      $.catalog = R.copy(c.f.another_item_catalog());
      $.kind = R.copy(c.f.another_item_id($.item));
      if (R.bool(!R.bool((R.lookup(R.lookup($.catalog, $.kind, true), "trap") != null)))) {
        return false;
      }
      $.evade = R.copy(c.f.min(100, R.add(R.add(R.at($.cfg, "trap_evade"), R.arithmetic(c.f.max(0, c.f.intval(R.at($.actor, "lvl"))), "/", 3)), (R.bool((R.cmp(c.f.another_talent($.actor, "AU"), 0) > 0)) ? 50 : 0))));
      $.forced = (R.bool(!R.bool(!R.bool(R.lookup($.trap, "gold")))) || R.bool($.failed));
      R.remove(R.at($.room, "traps"), $.id);
      R.alias(R.slot($, "state"), c.f.another_items_state(R.slot($, "actor")));
      R.remove(R.at($.state, "known_traps"), $.id);
      if (R.bool((R.bool(!R.bool($.forced)) && R.bool((R.cmp(c.f.mt_rand(1, 10000), c.f.round((R.num($.evade) * R.num(100)))) <= 0))))) {
        R.child(R.slot($, "messages")).value = (R.str((R.str("⟪007503⟫") + R.str(R.at($.item, "name")))) + R.str("。"));
        return true;
      }
      R.child(R.slot($, "messages")).value = R.copy((R.bool($.failed) ? "⟪007504⟫" : (R.str((R.str("⟪007505⟫") + R.str(R.at($.item, "name")))) + R.str("！"))));
      $.percent = R.copy((R.bool($.failed) ? R.at($.cfg, "disarm_damage") : R.at($.item, "effect")));
      if (R.bool((R.cmp($.percent, 0) > 0))) {
        c.f.another_damage(R.slot($, "actor"), c.f.floor(R.arithmetic((R.num(c.f.another_max_hp($.actor)) * R.num($.percent)), "/", 100)), "trap", $.now, R.slot($, "messages"));
        if (R.bool((R.cmp(R.at($.actor, "hp"), 0) <= 0))) {
          R.child(R.slot($, "actor"), "bid").value = R.copy((R.bool((R.lookup($.trap, "owner") != null)) ? c.f.intval(R.at($.trap, "owner")) : 0));
          R.child(R.child(R.child(R.slot($, "actor"), "clbpara"), "another"), "killer").value = R.copy(R.at($.actor, "bid"));
        }
      }
      if (R.bool((R.bool(!R.bool($.failed)) && R.bool((R.cmp(R.at($.actor, "hp"), 0) > 0))))) {
        $.status = R.copy(R.at(R.at($.catalog, $.kind), "trap"));
        $.spec = R.dict(["duration", R.copy(R.at($.cfg, "trap_duration")), "power", 25, "source", R.copy((R.bool((R.lookup($.trap, "owner") != null)) ? c.f.intval(R.at($.trap, "owner")) : 0))]);
        if (R.bool((R.bool(R.eq($.status, "slow", true)) || R.bool(R.eq($.status, "combo", true))))) {
          c.f.another_apply_status(R.slot($, "actor"), "slow", $.spec, R.slot($, "players"), $.now, R.slot($, "messages"));
        }
        if (R.bool(R.eq($.status, "combo", true))) {
          R.child(R.slot($, "spec"), "power").value = 15;
          c.f.another_apply_status(R.slot($, "actor"), "weaken", $.spec, R.slot($, "players"), $.now, R.slot($, "messages"));
        }
      }
      c.f.another_items_report(R.slot($, "actor"), R.slot($, "room"), R.slot($, "players"), $.trap, $.now, $.failed);
      return true;
      return null;
    } finally { R.release($); }
  });
  c.declare("another_items_disarm", function rule_another_items_disarm(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["actor","room","players","id","now","messages"], [0,1,2,5]);
    try {
      R.alias(R.slot($, "state"), c.f.another_items_state(R.slot($, "actor")));
      $.cfg = R.copy(c.f.another_items_config());
      if (R.bool((R.bool((R.bool(!R.bool((R.lookup(R.lookup($.room, "traps", true), $.id) != null))) || R.bool(!R.bool(R.lookup(R.lookup($.state, "known_traps", true), $.id))))) || R.bool(!R.eq(c.f.intval(R.at(R.at(R.at($.room, "traps"), $.id), "pls")), c.f.intval(R.at($.actor, "pls")), true))))) {
        R.child(R.slot($, "messages")).value = "⟪007506⟫";
        return false;
      }
      if (R.bool((R.cmp(c.f.mt_rand(1, 100), R.at($.cfg, "disarm_chance")) > 0))) {
        return c.f.another_items_trigger_trap(R.slot($, "actor"), R.slot($, "room"), R.slot($, "players"), $.id, $.now, R.slot($, "messages"), true);
      }
      $.trap = R.copy(R.at(R.at($.room, "traps"), $.id));
      $.item = R.copy((R.bool((R.lookup($.trap, "item") != null)) ? R.at($.trap, "item") : c.f.another_item_make((R.bool((R.lookup($.trap, "catalog") != null)) ? R.at($.trap, "catalog") : "trap_hazard"))));
      $.recovered = R.copy((R.bool(!R.eq(c.f.another_item_find($.actor, "disarm_tool"), false, true)) ? $.item : c.f.another_item_make("scrap")));
      R.child(R.slot($, "recovered"), "count").value = 1;
      if (R.bool(!R.bool(c.f.another_item_add(R.slot($, "actor"), $.recovered)))) {
        $.gid = R.copy(c.f.another_items_ground(R.slot($, "room"), $.recovered, R.at($.actor, "pls")));
        R.child(R.child(R.slot($, "state"), "known_ground"), $.gid).value = true;
      }
      R.remove(R.at($.room, "traps"), $.id);
      R.remove(R.at($.state, "known_traps"), $.id);
      R.child(R.slot($, "messages")).value = (R.str((R.str("⟪007507⟫") + R.str(R.at($.recovered, "name")))) + R.str("。"));
      return true;
      return null;
    } finally { R.release($); }
  });
  c.declare("another_items_find_rate", function rule_another_items_find_rate(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["actor","base","type","hide","environment"]);
    if (_args.length <= 3) $.hide = 1;
    if (_args.length <= 4) $.environment = 1;
    $.cfg = R.copy(c.f.another_items_config());
    $.bonus = R.copy((R.bool((R.cmp(c.f.another_talent($.actor, "AU"), 0) > 0)) ? 30 : 0));
    if (R.bool(R.eq($.type, "trap", true))) {
      R.modify(R.slot($, "bonus"), "+", c.f.another_talent_value($.actor, "P3"));
    }
    if (R.bool((R.bool(R.eq($.type, "trap", true)) && R.bool(!R.eq(c.f.another_item_find($.actor, "detector"), false, true))))) {
      R.modify(R.slot($, "bonus"), "+", R.at($.cfg, "tool_find_bonus"));
    }
    if (R.bool((R.bool(R.eq($.type, "balloon", true)) && R.bool(!R.eq(c.f.another_item_find($.actor, "binoculars"), false, true))))) {
      R.modify(R.slot($, "bonus"), "+", R.at($.cfg, "tool_find_bonus"));
    }
    return c.f.max(0, c.f.min(100, (R.num((R.num((R.num($.base) * R.num(R.add(1, R.arithmetic($.bonus, "/", 100))))) * R.num($.hide))) * R.num($.environment))));
    return null;
  });
  c.declare("another_items_search", function rule_another_items_search(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["actor","room","players","now","messages"], [0,1,2,4]);
    try {
      $.cfg = R.copy(c.f.another_items_config());
      R.alias(R.slot($, "state"), c.f.another_items_state(R.slot($, "actor")));
      $.world = R.copy((R.bool(c.f.function_exists("another_config")) ? c.f.another_config() : R.record()));
      $.discovery = R.copy((R.bool((R.lookup($.world, "discovery") != null)) ? R.at($.world, "discovery") : R.record()));
      $.environment = R.copy((R.bool(c.f.function_exists("another_discovery_environment")) ? c.f.another_discovery_environment($.room, R.at($.actor, "pls")) : 1));
      if (R.bool(!R.bool(!R.bool(R.lookup($.room, "deliveries"))))) {
        const _loop23Source = R.at($.room, "deliveries");
        _loop23: for (const _loop23Key of R.keys(_loop23Source)) {
          c.tick();
          $.id = _loop23Key;
          $.delivery = R.copy(_loop23Source[_loop23Key]);
          if (R.bool((R.bool((R.bool((R.bool(!R.eq(R.at($.delivery, "kind"), "balloon", true)) || R.bool((R.cmp(R.at($.delivery, "due"), $.now) <= 0)))) || R.bool(!R.eq(c.f.intval(R.at($.delivery, "pls")), c.f.intval(R.at($.actor, "pls")), true)))) || R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.state, "known_deliveries", true), $.id))))))) {
            continue _loop23;
          }
          $.rate = R.copy(c.f.another_items_find_rate($.actor, (R.bool((R.lookup($.discovery, "balloon") != null)) ? R.at($.discovery, "balloon") : 45), "balloon", (R.bool((R.lookup($.delivery, "hide") != null)) ? R.at($.delivery, "hide") : 1), $.environment));
          if (R.bool((R.cmp(c.f.mt_rand(1, 10000), c.f.round((R.num($.rate) * R.num(100)))) <= 0))) {
            R.child(R.child(R.slot($, "state"), "known_deliveries"), $.id).value = true;
            R.child(R.slot($, "messages")).value = "⟪007508⟫";
            return true;
          }
        }
      }
      if (R.bool(!R.bool(!R.bool(R.lookup($.room, "traps"))))) {
        const _loop24Source = R.at($.room, "traps");
        _loop24: for (const _loop24Key of R.keys(_loop24Source)) {
          c.tick();
          $.id = _loop24Key;
          $.trap = R.copy(_loop24Source[_loop24Key]);
          if (R.bool((R.bool(!R.eq(c.f.intval(R.at($.trap, "pls")), c.f.intval(R.at($.actor, "pls")), true)) || R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.state, "known_traps", true), $.id))))))) {
            continue _loop24;
          }
          $.rate = R.copy(c.f.another_items_find_rate($.actor, (R.bool((R.lookup($.discovery, "trap") != null)) ? R.at($.discovery, "trap") : 40), "trap", (R.bool((R.lookup($.trap, "hide") != null)) ? R.at($.trap, "hide") : 1), $.environment));
          if (R.bool((R.bool(!R.bool(!R.bool(R.lookup($.trap, "announced")))) || R.bool((R.cmp(c.f.mt_rand(1, 10000), c.f.round((R.num($.rate) * R.num(100)))) <= 0))))) {
            R.child(R.child(R.slot($, "state"), "known_traps"), $.id).value = true;
            R.child(R.slot($, "messages")).value = "⟪007509⟫";
            return true;
          }
          if (R.bool((R.cmp(c.f.mt_rand(1, 100), R.at($.cfg, "trigger_trap")) <= 0))) {
            return c.f.another_items_trigger_trap(R.slot($, "actor"), R.slot($, "room"), R.slot($, "players"), $.id, $.now, R.slot($, "messages"));
          }
        }
      }
      $.ground = R.record();
      if (R.bool(!R.bool(!R.bool(R.lookup($.room, "ground"))))) {
        const _loop25Source = R.at($.room, "ground");
        _loop25: for (const _loop25Key of R.keys(_loop25Source)) {
          c.tick();
          $.id = _loop25Key;
          $.entry = R.copy(_loop25Source[_loop25Key]);
          if (R.bool((R.bool(R.eq(c.f.intval(R.at($.entry, "pls")), c.f.intval(R.at($.actor, "pls")), true)) && R.bool(!R.bool(R.lookup(R.lookup($.state, "known_ground", true), $.id)))))) {
            R.child(R.slot($, "ground")).value = R.copy($.id);
          }
        }
      }
      if (R.bool((R.bool($.ground) && R.bool((R.cmp(c.f.mt_rand(1, 10000), c.f.round((R.num(c.f.another_items_find_rate($.actor, (R.bool((R.lookup($.discovery, "item") != null)) ? R.at($.discovery, "item") : 65), "ground", 1, $.environment)) * R.num(100)))) <= 0))))) {
        $.id = R.copy(R.at($.ground, c.f.array_rand($.ground)));
        R.child(R.child(R.slot($, "state"), "known_ground"), $.id).value = true;
        R.child(R.slot($, "messages")).value = (R.str((R.str("⟪007139⟫") + R.str(R.at(R.at(R.at(R.at($.room, "ground"), $.id), "item"), "name")))) + R.str("。"));
        return true;
      }
      return false;
      return null;
    } finally { R.release($); }
  });
  c.declare("another_items_shoot_balloon", function rule_another_items_shoot_balloon(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["actor","room","id","now","messages"], [0,1,4]);
    try {
      R.alias(R.slot($, "state"), c.f.another_items_state(R.slot($, "actor")));
      $.cfg = R.copy(c.f.another_items_config());
      if (R.bool((R.bool(!R.bool((R.lookup(R.lookup($.room, "deliveries", true), $.id) != null))) || R.bool(!R.bool(R.lookup(R.lookup($.state, "known_deliveries", true), $.id)))))) {
        R.child(R.slot($, "messages")).value = "⟪007510⟫";
        return false;
      }
      $.delivery = R.copy(R.at(R.at($.room, "deliveries"), $.id));
      if (R.bool((R.bool((R.bool(!R.eq(R.at($.delivery, "kind"), "balloon", true)) || R.bool((R.cmp(R.at($.delivery, "due"), $.now) <= 0)))) || R.bool(!R.eq(c.f.intval(R.at($.delivery, "pls")), c.f.intval(R.at($.actor, "pls")), true))))) {
        R.child(R.slot($, "messages")).value = "⟪007511⟫";
        return false;
      }
      $.weapon = R.copy(c.f.another_combat_weapon($.actor));
      if (R.bool(!R.bool(c.f.in_array(R.at($.weapon, "kind"), R.list(["G", "C"]), true)))) {
        R.child(R.slot($, "messages")).value = "⟪007512⟫";
        return false;
      }
      if (R.bool(!R.bool(c.f.another_weapon_usable($.weapon)))) {
        R.child(R.slot($, "messages")).value = "⟪007513⟫";
        return false;
      }
      c.f.another_pay_weapon(R.slot($, "actor"), $.weapon, false, R.slot($, "messages"));
      R.remove(R.at($.room, "deliveries"), $.id);
      R.remove(R.at($.state, "known_deliveries"), $.id);
      if (R.bool((R.cmp(c.f.mt_rand(1, 100), R.at($.cfg, "balloon_loot_chance")) <= 0))) {
        const _loop26Source = R.at($.delivery, "items");
        _loop26: for (const _loop26Key of R.keys(_loop26Source)) {
          c.tick();
          $.item = R.copy(_loop26Source[_loop26Key]);
          $.gid = R.copy(c.f.another_items_ground(R.slot($, "room"), $.item, R.at($.actor, "pls")));
          R.child(R.child(R.slot($, "state"), "known_ground"), $.gid).value = true;
        }
        R.child(R.slot($, "messages")).value = "⟪007514⟫";
      } else {
        R.child(R.slot($, "messages")).value = "⟪007515⟫";
      }
      return true;
      return null;
    } finally { R.release($); }
  });
  c.declare("another_items_action", function rule_another_items_action(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["actor","room","players","action","args","now","messages"], [0,1,2,6]);
    try {
      if (R.bool((R.bool((R.bool(!R.bool(c.f.is_array($.args))) || R.bool(!R.bool(R.lookup($.actor, "hp"))))) || R.bool((R.cmp(R.at($.actor, "hp"), 0) <= 0))))) {
        return false;
      }
      const _loop27Source = $.args;
      _loop27: for (const _loop27Key of R.keys(_loop27Source)) {
        c.tick();
        $.value = R.copy(_loop27Source[_loop27Key]);
        if (R.bool((R.bool(!R.bool(c.f.is_scalar($.value))) && R.bool(!R.eq($.value, null, true))))) {
          R.child(R.slot($, "messages")).value = "⟪007516⟫";
          return false;
        }
      }
      $.slot = R.copy((R.bool((R.lookup($.args, "slot") != null)) ? R.at($.args, "slot") : 0));
      $.id = R.copy((R.bool((R.lookup($.args, "id") != null)) ? R.at($.args, "id") : 0));
      R.alias(R.slot($, "state"), c.f.another_items_state(R.slot($, "actor")));
      if (R.bool(R.eq($.action, "use", true))) {
        return c.f.another_items_use(R.slot($, "actor"), R.slot($, "players"), $.slot, $.now, R.slot($, "messages"));
      }
      if (R.bool(c.f.in_array($.action, R.list(["poison", "test_food", "clean_food"]), true))) {
        return c.f.another_items_food(R.slot($, "actor"), $.action, $.slot, (R.bool((R.lookup($.args, "target") != null)) ? R.at($.args, "target") : 0), $.now, R.slot($, "messages"));
      }
      if (R.bool(R.eq($.action, "buy", true))) {
        return c.f.another_items_shop(R.slot($, "actor"), R.slot($, "room"), $.args, $.now, R.slot($, "messages"));
      }
      if (R.bool(R.eq($.action, "craft", true))) {
        return c.f.another_items_craft(R.slot($, "actor"), (R.bool((R.lookup($.args, "recipe") != null)) ? R.str(R.at($.args, "recipe")) : ""), R.slot($, "messages"));
      }
      if (R.bool(c.f.in_array($.action, R.list(["upgrade", "sharpen", "socket", "armor_upgrade", "repair", "reload"]), true))) {
        return c.f.another_items_improve(R.slot($, "actor"), $.action, $.args, R.slot($, "messages"));
      }
      if (R.bool(R.eq($.action, "disarm", true))) {
        return c.f.another_items_disarm(R.slot($, "actor"), R.slot($, "room"), R.slot($, "players"), c.f.intval($.id), $.now, R.slot($, "messages"));
      }
      if (R.bool(R.eq($.action, "shoot_balloon", true))) {
        return c.f.another_items_shoot_balloon(R.slot($, "actor"), R.slot($, "room"), c.f.intval($.id), $.now, R.slot($, "messages"));
      }
      if (R.bool(R.eq($.action, "collect", true))) {
        if (R.bool((R.bool((R.bool(!R.bool((R.lookup(R.lookup($.room, "deliveries", true), $.id) != null))) || R.bool(!R.eq(c.f.intval(R.at(R.at(R.at($.room, "deliveries"), $.id), "owner")), c.f.intval(R.at($.actor, "pid")), true)))) || R.bool((R.cmp(R.at(R.at(R.at($.room, "deliveries"), $.id), "due"), $.now) > 0))))) {
          R.child(R.slot($, "messages")).value = "⟪007517⟫";
          return false;
        }
        $.delivery = R.copy(R.at(R.at($.room, "deliveries"), $.id));
        if (R.bool(!R.eq(R.at($.delivery, "kind"), "falcon", true))) {
          R.child(R.slot($, "messages")).value = "⟪007518⟫";
          return false;
        }
        $.copy = R.copy($.actor);
        const _loop28Source = R.at($.delivery, "items");
        _loop28: for (const _loop28Key of R.keys(_loop28Source)) {
          c.tick();
          $.item = R.copy(_loop28Source[_loop28Key]);
          if (R.bool(!R.bool(c.f.another_item_add(R.slot($, "copy"), $.item)))) {
            R.child(R.slot($, "messages")).value = "⟪007519⟫";
            return false;
          }
        }
        $.actor = R.copy($.copy);
        R.remove(R.at($.room, "deliveries"), $.id);
        R.child(R.slot($, "messages")).value = "⟪007520⟫";
        return true;
      }
      if (R.bool(R.eq($.action, "pickup", true))) {
        if (R.bool((R.bool((R.bool(!R.bool((R.lookup(R.lookup($.room, "ground", true), $.id) != null))) || R.bool(!R.bool(R.lookup(R.lookup($.state, "known_ground", true), $.id))))) || R.bool(!R.eq(c.f.intval(R.at(R.at(R.at($.room, "ground"), $.id), "pls")), c.f.intval(R.at($.actor, "pls")), true))))) {
          R.child(R.slot($, "messages")).value = "⟪007521⟫";
          return false;
        }
        $.item = R.copy(R.at(R.at(R.at($.room, "ground"), $.id), "item"));
        if (R.bool(!R.bool(c.f.another_item_add(R.slot($, "actor"), $.item)))) {
          R.child(R.slot($, "messages")).value = "⟪007522⟫";
          return false;
        }
        R.remove(R.at($.room, "ground"), $.id);
        R.remove(R.at($.state, "known_ground"), $.id);
        R.child(R.slot($, "messages")).value = (R.str((R.str("⟪007523⟫") + R.str(R.at($.item, "name")))) + R.str("。"));
        return true;
      }
      if (R.bool(R.eq($.action, "drop", true))) {
        $.item = R.copy(c.f.another_item_get($.actor, $.slot));
        $.qty = R.copy((R.bool((R.lookup($.args, "qty") != null)) ? c.f.intval(R.at($.args, "qty")) : (R.bool((R.lookup($.item, "count") != null)) ? R.at($.item, "count") : 0)));
        if (R.bool((R.bool((R.bool(!R.bool(c.f.another_item_present($.item))) || R.bool((R.cmp($.qty, 1) < 0)))) || R.bool((R.cmp($.qty, R.at($.item, "count")) > 0))))) {
          R.child(R.slot($, "messages")).value = "⟪007524⟫";
          return false;
        }
        $.drop = R.copy($.item);
        R.child(R.slot($, "drop"), "count").value = R.copy($.qty);
        c.f.another_item_consume(R.slot($, "actor"), $.slot, $.qty);
        $.gid = R.copy(c.f.another_items_ground(R.slot($, "room"), $.drop, R.at($.actor, "pls")));
        R.child(R.child(R.slot($, "state"), "known_ground"), $.gid).value = true;
        if (R.bool(R.eq($.slot, "wep", true))) {
          R.remove($.state, "moon");
        }
        R.child(R.slot($, "messages")).value = (R.str((R.str("⟪007525⟫") + R.str(R.at($.item, "name")))) + R.str("。"));
        return true;
      }
      if (R.bool(R.eq($.action, "equip", true))) {
        if (R.bool(!R.bool(c.f.preg_match("/^[1-6]$/", R.str($.slot))))) {
          R.child(R.slot($, "messages")).value = "⟪007526⟫";
          return false;
        }
        $.item = R.copy(c.f.another_item_get($.actor, $.slot));
        $.target = "";
        if (R.bool(c.f.in_array(R.at($.item, "kind"), R.list(["WK", "WG", "WC"]), true))) {
          $.target = "wep";
        }
        $.armors = R.dict(["DB", "arb", "DH", "arh", "DA", "ara", "DF", "arf", "A", "art"]);
        if (R.bool((R.lookup($.armors, R.at($.item, "kind")) != null))) {
          $.target = R.copy(R.at($.armors, R.at($.item, "kind")));
        }
        if (R.bool((R.bool(!R.bool($.target)) || R.bool(!R.bool(c.f.another_item_present($.item)))))) {
          R.child(R.slot($, "messages")).value = "⟪007527⟫";
          return false;
        }
        $.old = R.copy(c.f.another_item_get($.actor, $.target));
        c.f.another_item_set(R.slot($, "actor"), $.target, $.item);
        c.f.another_item_set(R.slot($, "actor"), $.slot, (R.bool(c.f.another_item_present($.old)) ? $.old : R.record()));
        if (R.bool(R.eq($.target, "wep", true))) {
          R.remove($.state, "moon");
        }
        R.child(R.slot($, "messages")).value = (R.str((R.str("⟪007528⟫") + R.str(R.at($.item, "name")))) + R.str("。"));
        return true;
      }
      if (R.bool(R.eq($.action, "unequip", true))) {
        if (R.bool(!R.bool(c.f.in_array($.slot, R.list(["wep", "arb", "arh", "ara", "arf", "art"]), true)))) {
          return false;
        }
        $.item = R.copy(c.f.another_item_get($.actor, $.slot));
        if (R.bool((R.bool(!R.bool(c.f.another_item_present($.item))) || R.bool(!R.bool(c.f.another_item_add(R.slot($, "actor"), $.item)))))) {
          R.child(R.slot($, "messages")).value = "⟪007529⟫";
          return false;
        }
        c.f.another_item_set(R.slot($, "actor"), $.slot, R.record());
        if (R.bool(R.eq($.slot, "wep", true))) {
          R.remove($.state, "moon");
        }
        R.child(R.slot($, "messages")).value = (R.str((R.str("⟪007530⟫") + R.str(R.at($.item, "name")))) + R.str("。"));
        return true;
      }
      if (R.bool(R.eq($.action, "plant", true))) {
        $.item = R.copy(c.f.another_item_get($.actor, $.slot));
        $.catalog = R.copy(c.f.another_item_catalog());
        $.key = R.copy(c.f.another_item_id($.item));
        if (R.bool((R.bool(!R.bool(c.f.another_item_present($.item))) || R.bool(!R.bool((R.lookup(R.lookup($.catalog, $.key, true), "trap") != null)))))) {
          R.child(R.slot($, "messages")).value = "⟪007531⟫";
          return false;
        }
        R.child(R.slot($, "item"), "count").value = 1;
        $.tid = R.copy(c.f.another_next_id(R.slot($, "room")));
        R.child(R.child(R.slot($, "room"), "traps"), $.tid).value = R.dict([
          "id", R.copy($.tid),
          "pls", R.copy(c.f.intval(R.at($.actor, "pls"))),
          "owner", R.copy(c.f.intval(R.at($.actor, "pid"))),
          "item", R.copy($.item),
          "gold", (R.cmp(c.f.another_talent($.actor, "IU"), 0) > 0),
          "hide", (R.num(1) - R.num(R.arithmetic(c.f.another_talent_value($.actor, "I2"), "/", 100)))
        ]);
        R.child(R.child(R.slot($, "state"), "known_traps"), $.tid).value = true;
        c.f.another_item_consume(R.slot($, "actor"), $.slot);
        R.child(R.slot($, "messages")).value = (R.str((R.str("⟪007532⟫") + R.str(R.at($.item, "name")))) + R.str("⟪007533⟫"));
        return true;
      }
      return false;
      return null;
    } finally { R.release($); }
  });
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  return 1;
}
