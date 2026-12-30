import {event} from "../../../../../engine/events.mjs"
// BUFFALO · gamedata/ruleset/ANOTHER/include/another.combat.php · f9b507c
import * as R from "../../../../../engine/values.mjs"

export default function run(c, $) {
  c.declare("another_combat_setting", function rule_another_combat_setting(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["key","default"]);
    $.cfg = R.copy((R.bool(c.f.function_exists("another_config")) ? c.f.another_config() : R.record()));
    return (R.bool((R.lookup(R.lookup($.cfg, "combat", true), $.key) != null)) ? R.at(R.at($.cfg, "combat"), $.key) : $.default);
    return null;
  });
  c.declare("another_combat_para", function rule_another_combat_para(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["value"]);
    if (R.bool(c.f.is_array($.value))) {
      return $.value;
    }
    $.decoded = R.copy(c.f.json_decode(R.str($.value), true));
    return (R.bool(c.f.is_array($.decoded)) ? $.decoded : R.record());
    return null;
  });
  c.declare("another_combat_weapon", function rule_another_combat_weapon(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["p"]);
    $.para = R.copy(c.f.another_combat_para((R.bool((R.lookup($.p, "weppara") != null)) ? R.at($.p, "weppara") : R.record())));
    $.an = R.copy((R.bool((R.bool((R.lookup($.para, "another") != null)) && R.bool(c.f.is_array(R.at($.para, "another"))))) ? R.at($.para, "another") : R.record()));
    $.kind = R.copy((R.bool((R.bool((R.lookup($.p, "wepk") != null)) && R.bool((R.cmp(c.f.strlen(R.at($.p, "wepk")), 1) > 0)))) ? c.f.strtoupper(c.f.substr(R.at($.p, "wepk"), 1, 1)) : "N"));
    if (R.bool((R.bool((R.bool(!R.bool(R.lookup($.p, "weps"))) || R.bool(!R.bool(R.lookup($.p, "wep"))))) || R.bool(!R.bool(c.f.in_array($.kind, R.list(["G", "K", "C"]), true)))))) {
      return R.dict(["name", "⟪007178⟫", "kind", "N", "effect", 15, "count", 1, "para", R.record(), "uid", "", "wear", 0, "ammo", 0, "range", 0, "effects", R.record()]);
    }
    return R.dict([
      "name", R.copy(R.at($.p, "wep")),
      "kind", R.copy($.kind),
      "effect", R.copy(c.f.max(0, c.f.floatval(R.at($.p, "wepe")))),
      "count", R.copy(c.f.intval(R.at($.p, "weps"))),
      "para", R.copy($.para),
      "uid", R.copy((R.bool((R.lookup($.an, "uid") != null)) ? R.str(R.at($.an, "uid")) : "")),
      "wear", R.copy((R.bool((R.lookup($.an, "wear") != null)) ? c.f.max(0, c.f.min(100, c.f.floatval(R.at($.an, "wear")))) : 0)),
      "ammo", R.copy((R.bool((R.lookup($.an, "ammo") != null)) ? c.f.max(0, c.f.intval(R.at($.an, "ammo"))) : (R.bool(!R.bool(!R.bool(R.lookup($.p, "type")))) ? 99999 : 0))),
      "range", R.copy((R.bool((R.lookup($.an, "range") != null)) ? c.f.intval(R.at($.an, "range")) : (R.bool(R.eq($.kind, "G", true)) ? 3 : (R.bool(R.eq($.kind, "C", true)) ? 2 : 1)))),
      "effects", R.copy((R.bool((R.bool((R.lookup($.an, "effects") != null)) && R.bool(c.f.is_array(R.at($.an, "effects"))))) ? R.at($.an, "effects") : R.record()))
    ]);
    return null;
  });
  c.declare("another_clear_weapon", function rule_another_clear_weapon(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["p"], [0]);
    try {
      R.child(R.slot($, "p"), "wep").value = R.copy((R.child(R.slot($, "p"), "wepk").value = R.copy((R.child(R.slot($, "p"), "wepsk").value = ""))));
      R.child(R.slot($, "p"), "wepe").value = R.copy((R.child(R.slot($, "p"), "weps").value = 0));
      R.child(R.slot($, "p"), "weppara").value = R.record();
      R.remove(R.at(R.at($.p, "clbpara"), "another"), "moon");
      return null;
    } finally { R.release($); }
  });
  c.declare("another_weapon_usable", function rule_another_weapon_usable(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["weapon"]);
    if (R.bool(R.eq(R.at($.weapon, "kind"), "N", true))) {
      return true;
    }
    if (R.bool((R.bool(R.eq(R.at($.weapon, "count"), 0, true)) || R.bool((R.cmp(R.at($.weapon, "wear"), 100) >= 0))))) {
      return false;
    }
    return (R.bool(!R.eq(R.at($.weapon, "kind"), "G", true)) || R.bool((R.cmp(R.at($.weapon, "ammo"), 0) > 0)));
    return null;
  });
  c.declare("another_pay_weapon", function rule_another_pay_weapon(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["p","weapon","sun","messages"], [0,3]);
    try {
      if (R.bool($.sun)) {
        c.f.another_clear_weapon(R.slot($, "p"));
        R.child(R.slot($, "messages")).value = (R.str((R.str((R.str(c.f.another_talent_name($.p)) + R.str("⟪007179⟫"))) + R.str(R.at($.weapon, "name")))) + R.str("⟪007180⟫"));
        return null;
      }
      if (R.bool(R.eq(R.at($.weapon, "kind"), "N", true))) {
        return null;
      }
      if (R.bool(R.eq(R.at($.weapon, "kind"), "C", true))) {
        if (R.bool((R.cmp(R.at($.p, "weps"), 0) > 0))) {
          R.increment(R.child(R.slot($, "p"), "weps"), -1, true);
        }
        if (R.bool(R.eq(R.at($.p, "weps"), 0, true))) {
          c.f.another_clear_weapon(R.slot($, "p"));
        }
        return null;
      }
      R.child(R.slot($, "p"), "weppara").value = R.copy(R.at($.weapon, "para"));
      R.alias(R.slot($, "an"), R.child(R.child(R.slot($, "p"), "weppara"), "another"));
      if (R.bool(R.eq(R.at($.weapon, "kind"), "G", true))) {
        R.child(R.slot($, "an"), "ammo").value = R.copy(c.f.max(0, (R.num(R.at($.weapon, "ammo")) - R.num(1))));
      }
      R.child(R.slot($, "an"), "wear").value = R.copy(c.f.round(c.f.min(100, R.add(R.at($.weapon, "wear"), (R.num(c.f.another_combat_setting("wear_per_hit", 2)) * R.num((R.num(1) - R.num(R.arithmetic(c.f.another_talent_value($.p, "I3"), "/", 100))))))), 4));
      if (R.bool((R.cmp(R.at($.an, "wear"), 100) >= 0))) {
        R.child(R.slot($, "messages")).value = event("anBroken",{actor:c.f.another_talent_name($.p),weapon:$.weapon.name});
        c.f.another_clear_weapon(R.slot($, "p"));
      }
      return null;
    } finally { R.release($); }
  });
  c.declare("another_effective_stats", function rule_another_effective_stats(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["p","players","now"]);
    $.bonus = R.copy((R.bool(c.f.another_talent($.p, "C4")) ? (-R.num(5)) : 0));
    $.others = 0;
    const _loop1Source = $.players;
    _loop1: for (const _loop1Key of R.keys(_loop1Source)) {
      c.tick();
      $.mate = R.copy(_loop1Source[_loop1Key]);
      if (R.bool((R.bool((R.bool(!R.bool(R.lookup($.mate, "hp"))) || R.bool(!R.bool(!R.bool(R.lookup($.mate, "type")))))) || R.bool(R.eq(c.f.intval(R.at($.mate, "pid")), c.f.intval(R.at($.p, "pid")), true))))) {
        continue _loop1;
      }
      R.increment(R.slot($, "others"), 1, true);
      if (R.bool(c.f.another_talent_same_team($.p, $.mate))) {
        R.modify(R.slot($, "bonus"), "+", c.f.another_talent_value($.mate, "C5"));
      }
    }
    if (R.bool(c.f.another_talent($.p, "C3"))) {
      R.modify(R.slot($, "bonus"), "+", $.others);
    }
    if (R.bool((R.bool((R.lookup(R.lookup(R.lookup($.p, "clbpara", true), "another", true), "ground_place") != null)) && R.bool(R.eq(c.f.intval(R.at(R.at(R.at($.p, "clbpara"), "another"), "ground_place")), c.f.intval(R.at($.p, "pls")), true))))) {
      R.modify(R.slot($, "bonus"), "+", c.f.another_talent_value($.p, "L2"));
    }
    $.weak = R.copy(c.f.another_status_value($.p, "weaken", $.now));
    $.attackbonus = (R.num(R.add($.bonus, c.f.another_status_value($.p, "attack", $.now))) - R.num($.weak));
    $.defensebonus = (R.num(R.add($.bonus, c.f.another_status_value($.p, "defense", $.now))) - R.num($.weak));
    $.armor = 0;
    $.nullify = false;
    const _loop2Source = R.list(["arb", "arh", "ara", "arf", "art"]);
    _loop2: for (const _loop2Key of R.keys(_loop2Source)) {
      c.tick();
      $.slot = R.copy(_loop2Source[_loop2Key]);
      if (R.bool(!R.bool(R.lookup($.p, (R.str($.slot) + R.str("s")))))) {
        continue _loop2;
      }
      R.modify(R.slot($, "armor"), "+", (R.bool((R.lookup($.p, (R.str($.slot) + R.str("e"))) != null)) ? c.f.max(0, c.f.floatval(R.at($.p, (R.str($.slot) + R.str("e"))))) : 0));
      $.para = R.copy(c.f.another_combat_para((R.bool((R.lookup($.p, (R.str($.slot) + R.str("para"))) != null)) ? R.at($.p, (R.str($.slot) + R.str("para"))) : R.record())));
      if (R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.para, "another", true), "nullify"))))) {
        $.nullify = true;
      }
    }
    R.modify(R.slot($, "armor"), "*", R.add(1, R.arithmetic(c.f.another_talent_value($.p, "E2"), "/", 100)));
    return R.dict([
      "attack", R.copy(c.f.max(1, (R.num(c.f.floatval(R.at($.p, "att"))) * R.num(c.f.max(0.05, R.add(1, R.arithmetic($.attackbonus, "/", 100))))))),
      "base_defense", R.copy(c.f.max(1, c.f.floatval(R.at($.p, "def")))),
      "armor", R.copy($.armor),
      "defense_multiplier", R.copy(c.f.max(0.05, R.add(1, R.arithmetic($.defensebonus, "/", 100)))),
      "nullify", R.copy($.nullify),
      "attribute_bonus", R.copy($.bonus)
    ]);
    return null;
  });
  c.declare("another_attack_damage", function rule_another_attack_damage(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["a","d","players","now","weapon","sun","variance"]);
    if (_args.length <= 4) $.weapon = null;
    if (_args.length <= 5) $.sun = false;
    if (_args.length <= 6) $.variance = 1;
    if (R.bool(R.eq($.weapon, null, true))) {
      $.weapon = R.copy(c.f.another_combat_weapon($.a));
    }
    $.aa = R.copy(c.f.another_effective_stats($.a, $.players, $.now));
    $.dd = R.copy(c.f.another_effective_stats($.d, $.players, $.now));
    $.enemyweapon = R.copy(c.f.another_combat_weapon($.d));
    $.bonus = 0;
    $.spec = R.dict(["K", "S1", "G", "P1", "C", "A1"]);
    if (R.bool((R.lookup($.spec, R.at($.weapon, "kind")) != null))) {
      R.modify(R.slot($, "bonus"), "+", c.f.another_talent_value($.a, R.at($.spec, R.at($.weapon, "kind"))));
    }
    if (R.bool((R.cmp(R.at($.d, "hp"), (R.num(c.f.another_max_hp($.d)) * R.num(0.25))) < 0))) {
      R.modify(R.slot($, "bonus"), "+", c.f.another_talent_value($.a, "S2"));
    }
    if (R.bool((R.cmp(R.at($.a, "hp"), (R.num(c.f.another_max_hp($.a)) * R.num(0.25))) < 0))) {
      R.modify(R.slot($, "bonus"), "+", c.f.another_talent_value($.a, "S3"));
    }
    if (R.bool(!R.eq(R.at($.enemyweapon, "kind"), "K", true))) {
      R.modify(R.slot($, "bonus"), "+", c.f.another_talent_value($.a, "S4"));
    }
    if (R.bool((R.cmp(R.at($.d, "hp"), (R.num(c.f.another_max_hp($.d)) * R.num(0.75))) > 0))) {
      R.modify(R.slot($, "bonus"), "+", c.f.another_talent_value($.a, "P2"));
    }
    if (R.bool((R.bool((R.bool((R.cmp(R.at($.a, "hp"), (R.num(c.f.another_max_hp($.a)) * R.num(0.15))) < 0)) && R.bool(R.eq(R.at($.weapon, "kind"), "C", true)))) && R.bool(!R.eq(R.at($.enemyweapon, "kind"), "C", true))))) {
      R.modify(R.slot($, "bonus"), "+", c.f.another_talent_value($.a, "A5"));
    }
    $.pierce = R.copy((R.bool((R.bool(!R.bool(R.at($.dd, "nullify"))) && R.bool((R.lookup(R.lookup($.weapon, "effects", true), "pierce") != null)))) ? R.arithmetic(c.f.max(0, c.f.min(100, R.at(R.at($.weapon, "effects"), "pierce"))), "/", 100) : 0));
    $.defense = R.copy(c.f.max(1, (R.num(R.add(R.at($.dd, "base_defense"), (R.num(R.at($.dd, "armor")) * R.num((R.num(1) - R.num($.pierce)))))) * R.num(R.at($.dd, "defense_multiplier")))));
    $.growth = 1;
    $.role = R.copy((R.bool((R.lookup(R.lookup(R.lookup($.a, "clbpara", true), "another", true), "npc_role") != null)) ? R.at(R.at(R.at($.a, "clbpara"), "another"), "npc_role") : ""));
    if (R.bool((R.bool(!R.bool(R.lookup($.a, "type"))) || R.bool(R.eq($.role, "mirror", true))))) {
      R.modify(R.slot($, "growth"), "+", (R.num(c.f.max(0, (R.num(c.f.intval(R.at($.a, "lvl"))) - R.num(1)))) * R.num(c.f.another_combat_setting("growth_per_level", 0.025))));
    }
    $.wear = R.copy((R.bool(R.eq(R.at($.weapon, "kind"), "C", true)) ? 1 : (R.num(1) - R.num((R.num(0.005) * R.num(R.at($.weapon, "wear")))))));
    $.damage = (R.num((R.num(R.arithmetic((R.num((R.num((R.num(R.at($.weapon, "effect")) * R.num($.growth))) * R.num($.wear))) * R.num(R.at($.aa, "attack"))), "/", $.defense)) * R.num($.variance))) * R.num(R.add(1, R.arithmetic($.bonus, "/", 100))));
    if (R.bool($.sun)) {
      R.modify(R.slot($, "damage"), "*", 2);
    }
    if (R.bool((R.bool(R.eq(R.at($.weapon, "kind"), "G", true)) || R.bool(R.eq(R.at($.weapon, "kind"), "C", true))))) {
      R.modify(R.slot($, "damage"), "*", (R.num(1) - R.num(R.arithmetic(c.f.another_talent_value($.d, "E4"), "/", 100))));
    }
    if (R.bool((R.bool(!R.bool(R.at($.dd, "nullify"))) && R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.weapon, "effects", true), "bonus"))))))) {
      R.modify(R.slot($, "damage"), "+", c.f.max(0, R.at(R.at($.weapon, "effects"), "bonus")));
    }
    return c.f.max(0, c.f.intval(c.f.floor(R.add($.damage, 0.00000001))));
    return null;
  });
  c.declare("another_mark_player", function rule_another_mark_player(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["p","target","kind","now","messages"], [0,4]);
    try {
      if (R.bool((R.bool((R.bool(!R.bool(R.lookup($.target, "hp"))) || R.bool(!R.bool(!R.bool(R.lookup($.target, "type")))))) || R.bool(!R.bool(c.f.in_array($.kind, R.list(["moon", "fire"]), true)))))) {
        return false;
      }
      if (R.bool(!R.bool(c.f.another_talent($.p, (R.bool(R.eq($.kind, "moon", true)) ? "PU" : "CU"))))) {
        return false;
      }
      if (R.bool(R.eq($.kind, "moon", true))) {
        $.w = R.copy(c.f.another_combat_weapon($.p));
        if (R.bool((R.bool(!R.bool(R.at($.w, "uid"))) || R.bool(R.eq(R.at($.w, "kind"), "N", true))))) {
          R.child(R.slot($, "messages")).value = "⟪007182⟫";
          return false;
        }
        R.child(R.child(R.child(R.slot($, "p"), "clbpara"), "another"), "moon").value = R.dict(["target", R.copy(c.f.intval(R.at($.target, "pid"))), "weapon", R.copy(R.at($.w, "uid"))]);
        R.child(R.slot($, "messages")).value = (R.str((R.str((R.str(c.f.another_talent_name($.p)) + R.str("⟪007183⟫"))) + R.str(c.f.another_talent_name($.target)))) + R.str("。"));
      } else {
        R.child(R.child(R.child(R.slot($, "p"), "clbpara"), "another"), "fire").value = R.copy(c.f.intval(R.at($.target, "pid")));
        R.child(R.slot($, "messages")).value = (R.str((R.str((R.str(c.f.another_talent_name($.p)) + R.str("⟪007184⟫"))) + R.str(c.f.another_talent_name($.target)))) + R.str("。"));
      }
      return true;
      return null;
    } finally { R.release($); }
  });
  c.declare("another_attack_hits", function rule_another_attack_hits(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["a","d","weapon","priority"]);
    $.moon = R.copy((R.bool((R.lookup(R.lookup(R.lookup($.a, "clbpara", true), "another", true), "moon") != null)) ? R.at(R.at(R.at($.a, "clbpara"), "another"), "moon") : R.record()));
    $.sure = (R.bool(R.eq(R.at($.weapon, "kind"), "C", true)) || R.bool((R.bool((R.bool((R.bool(!R.bool(!R.bool($.moon))) && R.bool(R.eq(R.at($.moon, "target"), R.at($.d, "pid"))))) && R.bool(!R.eq(R.at($.moon, "weapon"), "", true)))) && R.bool(R.eq(R.at($.moon, "weapon"), R.at($.weapon, "uid"), true)))));
    if (R.bool((R.bool($.sure) && R.bool(!R.bool(!R.bool(R.lookup($.priority, "sure_hit_before_evade"))))))) {
      return true;
    }
    $.evade = R.copy(c.f.another_evasion($.d, "attack"));
    if (R.bool((R.bool((R.cmp($.evade, 100) >= 0)) || R.bool((R.bool((R.cmp($.evade, 0) > 0)) && R.bool((R.cmp(c.f.mt_rand(1, 10000), (R.num($.evade) * R.num(100))) <= 0))))))) {
      return false;
    }
    if (R.bool($.sure)) {
      return true;
    }
    $.hit = R.copy((R.bool(R.eq(R.at($.weapon, "kind"), "G", true)) ? c.f.another_combat_setting("shot_hit", 90) : (R.bool(R.eq(R.at($.weapon, "kind"), "K", true)) ? c.f.another_combat_setting("slash_hit", 95) : 85)));
    return (R.cmp(c.f.mt_rand(1, 10000), (R.num($.hit) * R.num(100))) <= 0);
    return null;
  });
  c.declare("another_sky_damage", function rule_another_sky_damage(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["a","damage","hp"]);
    return (R.bool((R.bool((R.bool(c.f.another_talent($.a, "L4")) && R.bool((R.cmp($.damage, $.hp) < 0)))) && R.bool((R.cmp($.damage, (R.num($.hp) * R.num(0.95))) >= 0)))) ? $.hp : $.damage);
    return null;
  });
  c.declare("another_strike", function rule_another_strike(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["a","d","players","room","sun","now","messages","priority"], [0,1,2,3,6]);
    try {
      if (R.bool((R.bool((R.cmp(R.at($.a, "hp"), 0) <= 0)) || R.bool((R.cmp(R.at($.d, "hp"), 0) <= 0))))) {
        return false;
      }
      $.w = R.copy(c.f.another_combat_weapon($.a));
      if (R.bool(!R.bool(c.f.another_weapon_usable($.w)))) {
        R.child(R.slot($, "messages")).value = (R.str((R.str((R.str(c.f.another_talent_name($.a)) + R.str("⟪007185⟫"))) + R.str((R.bool((R.bool(R.eq(R.at($.w, "kind"), "G", true)) && R.bool((R.cmp(R.at($.w, "ammo"), 0) <= 0)))) ? "⟪007186⟫" : "")))) + R.str("。"));
        return false;
      }
      $.hit = R.copy(c.f.another_attack_hits($.a, $.d, $.w, $.priority));
      $.variance = 1;
      if (R.bool(R.eq(R.at($.w, "kind"), "K", true))) {
        $.range = R.copy(c.f.another_combat_setting("slash_variance", R.list([0.95, 1.05])));
        $.variance = R.arithmetic(c.f.mt_rand(c.f.intval((R.num(R.at($.range, 0)) * R.num(10000))), c.f.intval((R.num(R.at($.range, 1)) * R.num(10000)))), "/", 10000);
      }
      $.raw = R.copy((R.bool($.hit) ? c.f.another_attack_damage($.a, $.d, $.players, $.now, $.w, $.sun, $.variance) : 0));
      c.f.another_pay_weapon(R.slot($, "a"), $.w, $.sun, R.slot($, "messages"));
      $.before = R.copy(R.at($.d, "hp"));
      if (R.bool($.hit)) {
        if (R.bool(!R.bool(!R.bool(R.lookup($.priority, "sky_before_earth"))))) {
          $.raw = R.copy(c.f.another_sky_damage($.a, $.raw, $.before));
          $.lost = R.copy(c.f.another_damage(R.slot($, "d"), $.raw, "attack", $.now, R.slot($, "messages")));
        } else {
          $.lost = R.copy(c.f.another_damage(R.slot($, "d"), $.raw, "attack", $.now, R.slot($, "messages")));
          if (R.bool((R.bool((R.bool((R.cmp(c.f.another_sky_damage($.a, $.raw, $.before), $.raw) > 0)) && R.bool((R.cmp(R.at($.d, "hp"), 0) > 0)))) && R.bool(!R.bool(R.lookup(R.lookup(R.lookup($.d, "clbpara", true), "another", true), "earth_left")))))) {
            R.modify(R.slot($, "lost"), "+", R.at($.d, "hp"));
            R.child(R.slot($, "d"), "hp").value = 0;
          }
        }
        R.child(R.slot($, "messages")).value = event("anHit",{attacker:c.f.another_talent_name($.a),target:c.f.another_talent_name($.d),weapon:$.w.name,damage:$.lost});
        if (R.bool((R.cmp(R.at($.d, "hp"), 0) <= 0))) {
          R.child(R.child(R.child(R.slot($, "d"), "clbpara"), "another"), "killer").value = R.copy(c.f.intval(R.at($.a, "pid")));
        }
        $.xp = R.copy(c.f.max(1, c.f.intval(c.f.round(R.arithmetic((R.num(c.f.intval(R.at($.d, "lvl"))) - R.num(c.f.intval(R.at($.a, "lvl")))), "/", 3)))));
        c.f.another_gain_exp(R.slot($, "a"), $.xp, R.slot($, "messages"));
      } else {
        R.child(R.slot($, "messages")).value = event("anMiss",{attacker:c.f.another_talent_name($.a),target:c.f.another_talent_name($.d),weapon:$.w.name});
      }
      if (R.bool(!R.bool((R.lookup($.room, "traces") != null)))) {
        R.child(R.slot($, "room"), "traces").value = R.record();
      }
      R.child(R.child(R.slot($, "room"), "traces")).value = R.dict([
        "time", R.copy($.now),
        "pls", R.copy(c.f.intval(R.at($.a, "pls"))),
        "kind", R.copy((R.bool(R.eq(R.at($.w, "kind"), "G", true)) ? "gunshot" : "fight")),
        "pid", R.copy(c.f.intval(R.at($.a, "pid"))),
        "to", null
      ]);
      R.child(R.slot($, "room"), "traces").value = R.copy(c.f.array_slice(R.at($.room, "traces"), (-R.num(40))));
      $.dd = R.copy(c.f.another_effective_stats($.d, $.players, $.now));
      if (R.bool((R.bool((R.bool($.hit) && R.bool((R.cmp(R.at($.d, "hp"), 0) > 0)))) && R.bool(!R.bool(R.at($.dd, "nullify")))))) {
        const _loop3Source = R.list(["poison", "burn", "slow"]);
        _loop3: for (const _loop3Key of R.keys(_loop3Source)) {
          c.tick();
          $.effect = R.copy(_loop3Source[_loop3Key]);
          if (R.bool((R.bool(!R.bool(R.lookup(R.lookup($.w, "effects", true), $.effect))) || R.bool((R.cmp(c.f.mt_rand(1, 10000), (R.num(R.at(R.at($.w, "effects"), $.effect)) * R.num(100))) > 0))))) {
            continue _loop3;
          }
          c.f.another_apply_status(R.slot($, "d"), $.effect, R.dict([
            "power", R.copy((R.bool(R.eq($.effect, "slow", true)) ? 25 : c.f.another_combat_setting("poison_percent", 5))),
            "duration", R.copy((R.bool(R.eq($.effect, "slow", true)) ? 30 : c.f.another_combat_setting("poison_duration", 20))),
            "source", R.copy(R.at($.a, "pid"))
          ]), R.slot($, "players"), $.now, R.slot($, "messages"));
        }
      }
      return true;
      return null;
    } finally { R.release($); }
  });
  c.declare("another_mirror_marks", function rule_another_mirror_marks(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["p","target","now","messages"], [0,3]);
    try {
      if (R.bool((R.bool((R.bool(!R.bool(R.lookup($.p, "type"))) || R.bool(!R.bool((R.lookup(R.lookup(R.lookup($.p, "clbpara", true), "another", true), "npc_role") != null))))) || R.bool(!R.eq(R.at(R.at(R.at($.p, "clbpara"), "another"), "npc_role"), "mirror", true))))) {
        return null;
      }
      if (R.bool(c.f.another_talent($.p, "PU"))) {
        $.w = R.copy(c.f.another_combat_weapon($.p));
        $.old = R.copy((R.bool((R.lookup(R.lookup(R.lookup($.p, "clbpara", true), "another", true), "moon") != null)) ? R.at(R.at(R.at($.p, "clbpara"), "another"), "moon") : R.record()));
        if (R.bool((R.bool((R.bool(!R.bool($.old)) || R.bool(!R.eq(R.at($.old, "target"), R.at($.target, "pid"))))) || R.bool(!R.eq(R.at($.old, "weapon"), R.at($.w, "uid"), true))))) {
          c.f.another_mark_player(R.slot($, "p"), $.target, "moon", $.now, R.slot($, "messages"));
        }
      }
      if (R.bool((R.bool(c.f.another_talent($.p, "CU")) && R.bool((R.bool(!R.bool((R.lookup(R.lookup(R.lookup($.p, "clbpara", true), "another", true), "fire") != null))) || R.bool(!R.eq(R.at(R.at(R.at($.p, "clbpara"), "another"), "fire"), R.at($.target, "pid")))))))) {
        c.f.another_mark_player(R.slot($, "p"), $.target, "fire", $.now, R.slot($, "messages"));
      }
      return null;
    } finally { R.release($); }
  });
  c.declare("another_mirror_uses_sun", function rule_another_mirror_uses_sun(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["p","target","players","now"]);
    if (R.bool((R.bool((R.bool((R.bool(!R.bool(R.lookup($.p, "type"))) || R.bool(!R.bool((R.lookup(R.lookup(R.lookup($.p, "clbpara", true), "another", true), "npc_role") != null))))) || R.bool(!R.eq(R.at(R.at(R.at($.p, "clbpara"), "another"), "npc_role"), "mirror", true)))) || R.bool(!R.bool(c.f.another_talent($.p, "SU")))))) {
      return false;
    }
    $.w = R.copy(c.f.another_combat_weapon($.p));
    if (R.bool((R.bool((R.bool((R.bool(!R.eq(R.at($.w, "kind"), "K", true)) || R.bool((R.cmp(R.at($.w, "wear"), 50) > 0)))) || R.bool(!R.bool(c.f.another_weapon_usable($.w))))) || R.bool(!R.bool(!R.bool(R.lookup(R.lookup(R.lookup($.target, "clbpara", true), "another", true), "earth_left"))))))) {
      return false;
    }
    $.after = R.copy($.p);
    R.modify(R.child(R.slot($, "after"), "hp"), "-", c.f.intval(c.f.floor(R.arithmetic(R.at($.after, "hp"), "/", 2))));
    $.lethal = (R.cmp(c.f.another_attack_damage($.after, $.target, $.players, $.now, $.w, true, 1), R.at($.target, "hp")) >= 0);
    return (R.bool($.lethal) || R.bool((R.cmp(R.at($.p, "hp"), (R.num(c.f.another_max_hp($.p)) * R.num(0.4))) < 0)));
    return null;
  });
  c.declare("another_battle", function rule_another_battle(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["attacker","defender","players","room","options","now","messages"], [0,1,2,3,6]);
    try {
      if (R.bool((R.bool((R.bool((R.bool((R.cmp(R.at($.attacker, "hp"), 0) <= 0)) || R.bool((R.cmp(R.at($.defender, "hp"), 0) <= 0)))) || R.bool(R.eq(R.at($.attacker, "pid"), R.at($.defender, "pid"))))) || R.bool(!R.eq(R.at($.attacker, "pls"), R.at($.defender, "pls")))))) {
        return false;
      }
      $.aw = R.copy(c.f.another_combat_weapon($.attacker));
      if (R.bool(!R.bool(c.f.another_weapon_usable($.aw)))) {
        R.child(R.slot($, "messages")).value = "⟪007191⟫";
        return false;
      }
      $.sun = !R.bool(!R.bool(R.lookup($.options, "sun")));
      if (R.bool((R.bool($.sun) && R.bool((R.bool((R.bool(!R.bool(c.f.another_talent($.attacker, "SU"))) || R.bool(!R.eq(R.at($.aw, "kind"), "K", true)))) || R.bool((R.cmp(R.at($.aw, "wear"), 50) > 0))))))) {
        R.child(R.slot($, "messages")).value = "⟪007192⟫50%⟪007193⟫";
        return false;
      }
      if (R.bool($.sun)) {
        R.modify(R.child(R.slot($, "attacker"), "hp"), "-", c.f.intval(c.f.floor(R.arithmetic(R.at($.attacker, "hp"), "/", 2))));
      }
      c.f.another_mirror_marks(R.slot($, "attacker"), $.defender, $.now, R.slot($, "messages"));
      c.f.another_mirror_marks(R.slot($, "defender"), $.attacker, $.now, R.slot($, "messages"));
      $.priority = R.copy(c.f.another_combat_setting("talent_priority", R.dict(["sure_hit_before_evade", true, "sky_before_earth", true])));
      if (R.bool((R.bool((R.lookup($.options, "talent_priority") != null)) && R.bool(c.f.is_array(R.at($.options, "talent_priority")))))) {
        $.priority = R.copy(c.f.array_merge($.priority, R.at($.options, "talent_priority")));
      }
      $.dw = R.copy(c.f.another_combat_weapon($.defender));
      $.defenderfirst = (R.bool(c.f.another_weapon_usable($.dw)) && R.bool((R.cmp(R.at($.dw, "range"), R.at($.aw, "range")) > 0)));
      if (R.bool($.defenderfirst)) {
        R.child(R.slot($, "messages")).value = (R.str(c.f.another_talent_name($.defender)) + R.str("⟪007194⟫"));
      }
      $.order = R.copy((R.bool($.defenderfirst) ? R.list(["defender", "attacker"]) : R.list(["attacker", "defender"])));
      $.sunpaid = false;
      const _loop4Source = $.order;
      _loop4: for (const _loop4Key of R.keys(_loop4Source)) {
        c.tick();
        $.who = R.copy(_loop4Source[_loop4Key]);
        if (R.bool((R.bool((R.cmp(R.at($.attacker, "hp"), 0) <= 0)) || R.bool((R.cmp(R.at($.defender, "hp"), 0) <= 0))))) {
          break _loop4;
        }
        if (R.bool(R.eq($.who, "attacker", true))) {
          R.alias(R.slot($, "a"), R.slot($, "attacker"));
          R.alias(R.slot($, "d"), R.slot($, "defender"));
          $.usesun = R.copy($.sun);
        } else {
          R.alias(R.slot($, "a"), R.slot($, "defender"));
          R.alias(R.slot($, "d"), R.slot($, "attacker"));
          $.usesun = false;
        }
        if (R.bool((R.bool(!R.bool($.usesun)) && R.bool(c.f.another_mirror_uses_sun($.a, $.d, $.players, $.now))))) {
          $.usesun = true;
          R.modify(R.child(R.slot($, "a"), "hp"), "-", c.f.intval(c.f.floor(R.arithmetic(R.at($.a, "hp"), "/", 2))));
        }
        $.flurry = (R.bool(c.f.another_talent($.a, "A3")) && R.bool((R.cmp(R.at($.a, "hp"), (R.num(c.f.another_max_hp($.a)) * R.num(0.85))) >= 0)));
        $.didstrike = R.copy(c.f.another_strike(R.slot($, "a"), R.slot($, "d"), R.slot($, "players"), R.slot($, "room"), $.usesun, $.now, R.slot($, "messages"), $.priority));
        if (R.bool((R.bool((R.bool($.didstrike) && R.bool($.usesun))) && R.bool(R.eq($.who, "attacker", true))))) {
          $.sunpaid = true;
        }
        if (R.bool((R.bool((R.bool((R.bool((R.bool((R.bool($.didstrike) && R.bool((R.cmp(R.at($.a, "hp"), 0) > 0)))) && R.bool((R.cmp(R.at($.d, "hp"), 0) > 0)))) && R.bool($.flurry))) && R.bool(!R.bool($.usesun)))) && R.bool((R.cmp(c.f.mt_rand(1, 10000), (R.num(c.f.another_combat_setting("flurry_chance", 20)) * R.num(100))) <= 0))))) {
          R.child(R.slot($, "messages")).value = (R.str(c.f.another_talent_name($.a)) + R.str("⟪007195⟫"));
          c.f.another_strike(R.slot($, "a"), R.slot($, "d"), R.slot($, "players"), R.slot($, "room"), false, $.now, R.slot($, "messages"), $.priority);
        }
        if (R.bool((R.bool((R.bool((R.bool((R.bool($.didstrike) && R.bool(R.eq($.who, "defender", true)))) && R.bool((R.lookup(R.lookup(R.lookup($.a, "clbpara", true), "another", true), "npc_role") != null)))) && R.bool(R.eq(R.at(R.at(R.at($.a, "clbpara"), "another"), "npc_role"), "poisoner", true)))) && R.bool((R.cmp(R.at($.d, "hp"), 0) > 0))))) {
          $.stats = R.copy(c.f.another_effective_stats($.d, $.players, $.now));
          if (R.bool(!R.bool(R.at($.stats, "nullify")))) {
            c.f.another_apply_status(R.slot($, "d"), "poison", R.dict(["power", R.copy(c.f.another_combat_setting("poison_percent", 5)), "duration", R.copy(c.f.another_combat_setting("poison_duration", 20)), "source", R.copy(R.at($.a, "pid"))]), R.slot($, "players"), $.now, R.slot($, "messages"));
          }
        }
        R.remove($, "a");
        R.remove($, "d");
      }
      if (R.bool((R.bool($.sun) && R.bool(!R.bool($.sunpaid))))) {
        c.f.another_clear_weapon(R.slot($, "attacker"));
        R.child(R.slot($, "messages")).value = (R.str(c.f.another_talent_name($.attacker)) + R.str("⟪007196⟫"));
      }
      return true;
      return null;
    } finally { R.release($); }
  });
  c.declare("another_combat_rewards", function rule_another_combat_rewards(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["killer","dead","players","room","now","messages"], [0,1,2,3,5]);
    try {
      if (R.bool((R.bool((R.cmp(R.at($.dead, "hp"), 0) > 0)) || R.bool(!R.bool(!R.bool(R.lookup(R.lookup(R.lookup($.dead, "clbpara", true), "another", true), "death_awarded"))))))) {
        return false;
      }
      R.child(R.child(R.child(R.slot($, "dead"), "clbpara"), "another"), "death_awarded").value = true;
      R.child(R.child(R.child(R.slot($, "dead"), "clbpara"), "another"), "killer").value = R.copy(c.f.intval(R.at($.killer, "pid")));
      R.child(R.slot($, "dead"), "endtime").value = R.copy($.now);
      if (R.bool(!R.eq(c.f.intval(R.at($.dead, "state")), 11, true))) {
        R.child(R.slot($, "dead"), "state").value = 20;
      }
      $.role = R.copy((R.bool((R.bool(!R.bool(!R.bool(R.lookup($.dead, "type")))) && R.bool((R.lookup(R.lookup(R.lookup($.dead, "clbpara", true), "another", true), "npc_role") != null)))) ? R.at(R.at(R.at($.dead, "clbpara"), "another"), "npc_role") : "player"));
      $.income = R.dict([
        "player", R.list([120, 30]),
        "grunt", R.list([40, 5]),
        "elite", R.list([120, 25]),
        "hunter", R.list([200, 80]),
        "poisoner", R.list([200, 80]),
        "engineer", R.list([200, 80]),
        "mirror", R.list([180, 60])
      ]);
      $.cfg = R.copy((R.bool(c.f.function_exists("another_config")) ? c.f.another_config() : R.record()));
      if (R.bool((R.lookup(R.lookup($.cfg, "economy", true), "rewards") != null))) {
        const _loop5Source = R.at(R.at($.cfg, "economy"), "rewards");
        _loop5: for (const _loop5Key of R.keys(_loop5Source)) {
          c.tick();
          $.key = _loop5Key;
          $.entry = R.copy(_loop5Source[_loop5Key]);
          R.child(R.slot($, "income"), $.key).value = R.list([R.copy(R.at($.entry, "money")), R.copy(R.at($.entry, "rep"))]);
        }
      }
      $.reward = R.copy((R.bool((R.lookup($.income, $.role) != null)) ? R.at($.income, $.role) : R.at($.income, "grunt")));
      if (R.bool((R.bool(!R.bool(R.lookup($.killer, "type"))) && R.bool(!R.eq(R.at($.killer, "pid"), R.at($.dead, "pid")))))) {
        R.modify(R.child(R.slot($, "killer"), "money"), "+", R.at($.reward, 0));
        $.rep = R.copy(c.f.another_add_rep(R.slot($, "killer"), R.at($.reward, 1)));
        R.child(R.slot($, "killer"), "killnum").value = R.copy((R.bool((R.lookup($.killer, "killnum") != null)) ? R.add(R.at($.killer, "killnum"), 1) : 1));
        if (R.bool(R.eq($.role, "elite", true))) {
          R.child(R.slot($, "messages")).value = "⟪007197⟫";
        } else if (R.bool(R.eq($.role, "mirror", true))) {
          R.child(R.slot($, "messages")).value = (R.str(c.f.another_talent_name($.dead)) + R.str("⟪007198⟫"));
        }
        R.child(R.slot($, "messages")).value = event("anEliminate",{attacker:c.f.another_talent_name($.killer),target:c.f.another_talent_name($.dead),cash:$.reward[0],rep:$.rep});
        c.f.another_gain_exp(R.slot($, "killer"), (R.bool((R.lookup($.cfg, "kill_exp") != null)) ? c.f.intval(R.at($.cfg, "kill_exp")) : 8), R.slot($, "messages"));
      }
      const _loop6Source = $.players;
      _loop6: for (const _loop6Key of R.keys(_loop6Source)) {
        c.tick();
        R.alias(R.slot($, "marker"), R.slot(_loop6Source, _loop6Key));
        if (R.bool((R.bool(!R.bool(R.lookup(R.lookup(R.lookup($.marker, "clbpara", true), "another", true), "fire"))) || R.bool(!R.eq(R.at(R.at(R.at($.marker, "clbpara"), "another"), "fire"), R.at($.dead, "pid")))))) {
          continue _loop6;
        }
        R.remove(R.at(R.at($.marker, "clbpara"), "another"), "fire");
        const _loop7Source = $.players;
        _loop7: for (const _loop7Key of R.keys(_loop7Source)) {
          c.tick();
          R.alias(R.slot($, "beneficiary"), R.slot(_loop7Source, _loop7Key));
          if (R.bool(!R.bool(!R.bool(R.lookup($.beneficiary, "type"))))) {
            continue _loop7;
          }
          if (R.bool((R.bool((R.bool(!R.eq(R.at($.beneficiary, "pid"), R.at($.marker, "pid"))) && R.bool(!R.eq(R.at($.beneficiary, "pid"), R.at($.killer, "pid"))))) && R.bool(!R.bool(c.f.another_talent_same_team($.marker, $.beneficiary)))))) {
            continue _loop7;
          }
          $.rep = R.copy(c.f.another_add_rep(R.slot($, "beneficiary"), c.f.another_talent_value($.marker, "CU")));
          $.notice = event("anReward",{marker:c.f.another_talent_name($.marker),recipient:c.f.another_talent_name($.beneficiary),rep:$.rep});
          R.child(R.slot($, "messages")).value = R.copy($.notice);
          if (R.bool(!R.eq(R.int(R.at($.beneficiary, "pid")), R.int(R.at($.killer, "pid")), true))) {
            R.child(R.child(R.child(R.child(R.slot($, "beneficiary"), "clbpara"), "another"), "messages")).value = R.dict(["time", R.copy($.now), "text", R.copy($.notice)]);
            R.child(R.child(R.child(R.slot($, "beneficiary"), "clbpara"), "another"), "messages").value = R.copy(c.f.array_slice(R.at(R.at(R.at($.beneficiary, "clbpara"), "another"), "messages"), (-R.num(25))));
          }
        }
        R.remove($, "beneficiary");
      }
      R.remove($, "marker");
      return true;
      return null;
    } finally { R.release($); }
  });
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  c.include((R.str("/gamedata/ruleset/ANOTHER/include") + R.str("/another.talents.php")), $, true, true);
  return 1;
}
