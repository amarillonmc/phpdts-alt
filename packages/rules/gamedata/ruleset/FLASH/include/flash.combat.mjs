// BUFFALO · gamedata/ruleset/FLASH/include/flash.combat.php · f9b507c
import * as R from "../../../../../engine/values.mjs"

export default function run(c, $) {
  c.declare("flash_role", function rule_flash_role(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["p"]);
    const raw=$.p?.clbpara;
    const state=typeof raw==="string" ? c.f.json_decode(raw,true) : raw;
    return state?.flash_npc?.role ?? "";
    return null;
  });
  c.declare("flash_is_final", function rule_flash_is_final(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["p"]);
    return R.eq(c.f.flash_role($.p), "final", true);
    return null;
  });
  c.declare("flash_clean", function rule_flash_clean(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["p"], [0]);
    try {
      $.fields = R.copy(c.f.player_format_with_db_structure($.p));
      const _loop1Source = c.f.array_keys($.p);
      _loop1: for (const _loop1Key of R.keys(_loop1Source)) {
        c.tick();
        $.key = R.copy(_loop1Source[_loop1Key]);
        if (R.bool(!R.bool(c.f.array_key_exists($.key, $.fields)))) {
          R.remove($.p, $.key);
        }
      }
      if (R.bool(!R.bool(c.f.is_array(R.at($.p, "clbpara"))))) {
        R.child(R.slot($, "p"), "clbpara").value = R.copy(c.f.get_clbpara(R.at($.p, "clbpara")));
      }
      const _loop2Source = c.f.get_equip_list();
      _loop2: for (const _loop2Key of R.keys(_loop2Source)) {
        c.tick();
        $.slot = R.copy(_loop2Source[_loop2Key]);
        R.child(R.slot($, "p"), (R.str($.slot) + R.str("para"))).value = R.copy(c.f.get_itmpara(R.at($.p, (R.str($.slot) + R.str("para")))));
      }
      _loop3: for (($.i = 0); R.bool(((R.cmp($.i, 6) <= 0))); R.increment(R.slot($, "i"), 1, true)) {
        c.tick();
        R.child(R.slot($, "p"), (R.str("itmpara") + R.str($.i))).value = R.copy(c.f.get_itmpara(R.at($.p, (R.str("itmpara") + R.str($.i)))));
      }
      return null;
    } finally { R.release($); }
  });
  c.declare("flash_prepare_fighter", function rule_flash_prepare_fighter(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["a","b"], [0,1]);
    try {
      R.alias(R.slot($, "pdata"), R.slot(c.globals, "pdata"));
      if (R.bool((R.bool(!R.bool(R.at($.a, "type"))) && R.bool(!R.bool(!R.bool(R.lookup(R.lookup(R.lookup($.a, "clbpara", true), "flash", true), "food_buff"))))))) {
        R.child(R.slot($, "a"), "bskill_c2_raiding").value = 1;
      }
      if (R.bool(R.eq(c.f.flash_role($.a), "jojo", true))) {
        c.f.flash_ensure_jojo_claws(R.slot($, "a"));
        R.child(R.slot($, "a"), "flash_chain").value = true;
        R.child(R.slot($, "a"), "skill_c12_swell").value = 4;
        if (R.bool((R.cmp(R.at($.a, "rage"), 100) >= 0))) {
          R.modify(R.child(R.slot($, "a"), "rage"), "-", 70);
          R.child(R.slot($, "a"), "bskill_c2_raiding").value = 1;
          R.child(R.slot($, "pdata"), "inf").value = "";
          c.f.flash_say("⟪009977⟫");
        }
      }
      if (R.bool(c.f.flash_is_final($.a))) {
        $.hard = R.eq((R.lookup(R.lookup(R.lookup($.a, "clbpara", true), "flash_npc", true), "route", true) ?? (R.lookup(R.lookup(R.lookup(c.globals, "gamevars", true), "flash", true), "route", true) ?? "")), "hard", true);
        if (R.bool($.hard)) {
          R.child(R.slot($, "a"), "flash_chain").value = true;
          R.child(R.slot($, "a"), "skill_c12_swell").value = 4;
          R.alias(R.slot($, "meta"), R.child(R.child(R.slot($, "a"), "clbpara"), "flash_npc"));
          R.child(R.slot($, "meta"), "turns").value = R.add((R.lookup($.meta, "turns", true) ?? 0), 1);
          if (R.bool(R.eq(R.arithmetic(R.at($.meta, "turns"), "%", 3), 1, true))) {
            R.child(R.child(R.child(R.slot($, "pdata"), "clbpara"), "flash"), "snare").value = 2;
            R.child(R.slot($, "a"), "bskill_c7_electric").value = 1;
            c.f.flash_say("⟪009978⟫");
          }
        }
      }
      return null;
    } finally { R.release($); }
  });
  c.declare("ruleset_encounter_allowed_hook", function rule_ruleset_encounter_allowed_hook(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data","edata"]);
    if (R.bool(!R.bool(R.lookup($.edata, "type")))) {
      return false;
    }
    $.role = R.copy(c.f.flash_role($.edata));
    if (R.bool((R.bool(R.eq($.role, "jojo", true)) || R.bool(R.eq($.role, "friend", true))))) {
      return false;
    }
    if (R.bool(R.eq($.role, "final", true))) {
      return (R.bool(!R.bool(!R.bool(R.lookup(R.lookup(R.lookup($.data, "clbpara", true), "flash", true), "gate_opened")))) && R.bool((R.cmp(R.int(R.at($.edata, "hp")), 0) > 0)));
    }
    if (R.bool((R.bool(R.eq($.role, "hazard", true)) && R.bool(!R.bool(c.f.flash_first_encounter_active($.data)))))) {
      return false;
    }
    return true;
    return null;
  });
  c.declare("ruleset_combat_allowed_hook", function rule_ruleset_combat_allowed_hook(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["a","b"], [0,1]);
    try {
      if (R.bool((R.bool((R.bool((R.cmp(R.at($.a, "hp"), 0) <= 0)) || R.bool((R.cmp(R.at($.b, "hp"), 0) <= 0)))) || R.bool(!R.eq(R.int(R.at($.a, "pls")), R.int(R.at($.b, "pls")), true))))) {
        return false;
      }
      if (R.bool((R.bool(!R.bool(R.at($.a, "type"))) && R.bool(!R.bool(R.at($.b, "type")))))) {
        return false;
      }
      c.f.flash_prepare_fighter(R.slot($, "a"), R.slot($, "b"));
      c.f.flash_prepare_fighter(R.slot($, "b"), R.slot($, "a"));
      R.alias(R.slot($, "owner"), R.child(R.temp(c.globals), "pdata"));
      if (R.bool(!R.bool(R.lookup(R.lookup($.owner, "clbpara", true), "flash")))) {
        return true;
      }
      $.s = R.copy(R.at(R.at($.owner, "clbpara"), "flash"));
      $.j = R.copy(c.f.flash_npc("jojo"));
      if (R.bool((R.bool((R.bool((R.bool($.j) && R.bool((R.cmp(R.at($.j, "hp"), 0) > 0)))) && R.bool(!R.bool(R.lookup($.s, "jojo_missing"))))) && R.bool(R.eq(R.int(R.at($.j, "pls")), R.int(R.at($.owner, "pls")), true))))) {
        R.alias(R.slot($, "enemy"), R.slot($, "a"));
        if (R.bool((R.bool(!R.bool(R.at($.a, "type"))) || R.bool(R.eq(c.f.flash_role($.a), "jojo", true))))) {
          R.alias(R.slot($, "enemy"), R.slot($, "b"));
        }
        if (R.bool(R.eq((R.lookup($.s, "stance", true) ?? "attack"), "suppress", true))) {
          R.child(R.slot($, "enemy"), "flash_suppressed").value = true;
          c.f.flash_say("⟪009979⟫");
        }
        if (R.bool((R.bool((R.cmp((R.lookup($.s, "fed", true) ?? 0), 6) >= 0)) && R.bool((R.cmp(R.at($.j, "hp"), (R.num(R.at($.j, "mhp")) * R.num(.8))) >= 0))))) {
          if (R.bool(!R.bool(R.at($.a, "type")))) {
            R.child(R.slot($, "a"), "skill_fireseed1").value = 1;
          }
          if (R.bool(!R.bool(R.at($.b, "type")))) {
            R.child(R.slot($, "b"), "skill_fireseed1").value = 1;
          }
        }
      }
      return true;
      return null;
    } finally { R.release($); }
  });
  c.declare("ruleset_hit_count_hook", function rule_ruleset_hit_count_hook(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["a","b","active","count"], [0,1]);
    try {
      if (R.bool(!R.bool(!R.bool(R.lookup($.a, "flash_suppressed"))))) {
        R.remove($.a, "skill_c12_swell");
        R.remove($.a, "skill_c13_quick");
        R.remove($.a, "bskill_c5_double");
        return 1;
      }
      if (R.bool(!R.bool(!R.bool(R.lookup($.a, "flash_chain"))))) {
        return (R.bool((R.bool((R.lookup($.a, "skill_c12_swell") != null)) && R.bool(R.eq(R.at($.a, "skill_c12_swell"), 4, true)))) ? 3 : 1);
      }
      return $.count;
      return null;
    } finally { R.release($); }
  });
  c.declare("ruleset_attack_damage_hook", function rule_ruleset_attack_damage_hook(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["a","b","active","damage"], [0,1]);
    try {
      if (R.bool((R.bool((R.bool((R.bool(!R.bool(R.at($.a, "type"))) && R.bool(c.f.flash_ready($.a)))) && R.bool(R.eq((R.lookup(R.lookup(R.lookup($.a, "clbpara", true), "flash", true), "stance", true) ?? "attack"), "attack", true)))) && R.bool((R.cmp(c.f.mt_rand(1, 100), 40) <= 0))))) {
        $.j = R.copy(c.f.flash_npc("jojo"));
        if (R.bool((R.bool((R.bool((R.bool($.j) && R.bool((R.cmp(R.at($.j, "hp"), 0) > 0)))) && R.bool(!R.bool(R.lookup(R.lookup(R.lookup($.a, "clbpara", true), "flash", true), "jojo_missing"))))) && R.bool(R.eq(R.int(R.at($.j, "pls")), R.int(R.at($.a, "pls")), true))))) {
          c.f.flash_ensure_jojo_claws(R.slot($, "j"));
          R.child(R.slot($, "j"), "nm").value = "⟦n00194⟧";
          c.f.flash_prepare_fighter(R.slot($, "j"), R.slot($, "b"));
          c.f["revcombat\\get_attr_wepbase"](R.slot($, "j"), R.slot($, "b"), 1);
          $.extra = 0;
          _loop4: for (($.i = 0); R.bool(((R.cmp($.i, 5) < 0))); R.increment(R.slot($, "i"), 1, true)) {
            c.tick();
            R.modify(R.slot($, "extra"), "+", c.f.max(0, c.f["revcombat\\rev_attack"](R.slot($, "j"), R.slot($, "b"), 1)));
            if (R.bool(!R.bool(c.f["revcombat\\attack_check_can_loop"](R.slot($, "j"), R.slot($, "b"), 1)))) {
              break _loop4;
            }
          }
          c.f.flash_ensure_jojo_claws(R.slot($, "j"));
          R.child(R.slot($, "j"), "rage").value = R.copy(c.f.min(R.at(c.globals, "mrage"), R.add(R.at($.j, "rage"), 20)));
          c.f.flash_limit_stats(R.slot($, "j"));
          c.f.player_save($.j);
          $.chases = R.list(["⟪009980⟫", "⟪009981⟫"]);
          c.f.flash_say(R.at($.chases, R.arithmetic(R.int((R.lookup(R.lookup(R.lookup($.a, "clbpara", true), "flash", true), "actions", true) ?? 0)), "%", c.f.count($.chases))));
          return R.add($.damage, $.extra);
        }
      }
      return $.damage;
      return null;
    } finally { R.release($); }
  });
  c.declare("ruleset_backlash_damage_hook", function rule_ruleset_backlash_damage_hook(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["a","b","damage"], [0,1]);
    try {
      return (R.bool(c.f.flash_is_final($.a)) ? 0 : $.damage);
      return null;
    } finally { R.release($); }
  });
  c.declare("ruleset_combat_result_hook", function rule_ruleset_combat_result_hook(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["a","b","active"], [0,1]);
    try {
      if (R.bool((R.cmp(R.at($.b, "hp"), 0) > 0))) {
        return null;
      }
      if (R.bool((R.bool(!R.bool(R.at($.b, "type"))) && R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.b, "clbpara", true), "flash"))))))) {
        $.states = R.dict(["P", 20, "K", 21, "G", 22, "C", 23, "D", 24, "F", 25]);
        $.kind = R.copy((R.lookup($.a, "wep_kind", true) ?? c.f.substr(R.str(R.at($.a, "wepk")), 1, 1)));
        c.f.flash_die(R.slot($, "b"), R.at($.a, "name"), $.a, (R.lookup($.states, $.kind, true) ?? 20));
        return 0;
      }
      R.alias(R.slot($, "owner"), R.child(R.temp(c.globals), "pdata"));
      if (R.bool(!R.bool(R.lookup(R.lookup($.owner, "clbpara", true), "flash")))) {
        return null;
      }
      R.alias(R.slot($, "s"), R.child(R.child(R.slot($, "owner"), "clbpara"), "flash"));
      $.role = R.copy(c.f.flash_role($.b));
      if (R.bool(R.eq($.role, "jojo", true))) {
        c.f.flash_ensure_jojo_claws(R.slot($, "b"));
        R.child(R.slot($, "b"), "hp").value = 0;
        R.child(R.slot($, "b"), "action").value = "";
        R.child(R.slot($, "b"), "bid").value = 0;
        R.increment(R.child(R.slot($, "s"), "jojo_deaths"), 1, true);
        R.child(R.slot($, "s"), "jojo_missing").value = true;
        c.f.flash_story(R.slot($, "owner"), "⟪009982⟫", "⟪009983⟫");
        c.f.flash_die(R.slot($, "owner"), "⟪009984⟫");
        return 0;
      }
      if (R.bool(R.eq($.role, "final", true))) {
        R.alias(R.slot($, "meta"), R.child(R.child(R.slot($, "b"), "clbpara"), "flash_npc"));
        $.hard = R.eq((R.lookup($.meta, "route", true) ?? (R.lookup(R.lookup(R.lookup(c.globals, "gamevars", true), "flash", true), "route", true) ?? "")), "hard", true);
        if (R.bool((R.bool((R.bool($.hard) && R.bool((R.cmp((R.lookup($.meta, "rewinds", true) ?? 0), 2) < 0)))) && R.bool(!R.eq(c.f.strpos(R.str(R.at($.owner, "inf")), "e"), false, true))))) {
          R.child(R.slot($, "meta"), "rewinds").value = R.add((R.lookup($.meta, "rewinds", true) ?? 0), 1);
          R.child(R.slot($, "b"), "hp").value = R.copy(R.at($.b, "mhp"));
          c.f.flash_say("⟪009985⟫");
          return 0;
        }
        R.child(R.slot($, "b"), "hp").value = 0;
        R.child(R.slot($, "b"), "action").value = "";
        R.child(R.slot($, "b"), "bid").value = 0;
        R.child(R.slot($, "s"), "snare").value = 0;
        R.child(R.slot($, "s"), "target").value = 0;
        _loop5: for (($.slot = 1); R.bool(((R.cmp($.slot, 6) <= 0))); R.increment(R.slot($, "slot"), 1, true)) {
          c.tick();
          if (R.bool(R.eq((R.lookup($.owner, (R.str("itm") + R.str($.slot)), true) ?? ""), "⟦i00405⟧", true))) {
            c.f.flash_set_item(R.slot($, "owner"), $.slot);
            break _loop5;
          }
        }
        $.is_true = (R.bool($.hard) && R.bool(!R.bool(R.lookup($.s, "jojo_missing"))));
        c.f.flash_finish(R.slot($, "owner"), (R.bool($.is_true) ? "true" : "normal"));
        return 0;
      }
      if (R.bool((R.bool((R.bool(R.eq(R.int((R.lookup($.b, "club", true) ?? 0)), 99, true)) && R.bool((R.cmp(R.int(R.at($.b, "type")), 0) > 0)))) && R.bool((R.cmp((R.lookup(R.lookup($.b, "clbpara", true), "lifedestroyed", true) ?? 0), 111) < 0))))) {
        return null;
      }
      c.f.flash_progress_recovery(R.slot($, "owner"), 1);
      if (R.bool(R.eq(c.f.flash_role($.a), "jojo", true))) {
        R.increment(R.child(R.slot($, "owner"), "killnum"), 1, true);
        R.modify(R.child(R.slot($, "owner"), "money"), "+", R.int(R.at($.b, "money")));
        R.child(R.slot($, "b"), "money").value = 0;
        R.modify(R.child(R.slot($, "owner"), "exp"), "+", c.f.max(20, (R.num(R.int(R.at($.b, "lvl"))) * R.num(4))));
        c.f.lvlup_rev(R.slot($, "owner"), R.slot($, "b"), 1);
        R.child(R.slot($, "b"), "hp").value = 0;
        R.child(R.slot($, "b"), "action").value = "";
        R.child(R.slot($, "b"), "bid").value = 0;
        R.child(R.slot($, "owner"), "action").value = "corpse";
        R.child(R.slot($, "owner"), "bid").value = R.int(R.at($.b, "pid"));
        return 0;
      }
      return null;
      return null;
    } finally { R.release($); }
  });
  c.declare("ruleset_battle_finish_hook", function rule_ruleset_battle_finish_hook(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["a","b"], [0,1]);
    try {
      const _loop6Source = R.dict([null, R.slot($, "a"), null, R.slot($, "b")]);
      _loop6: for (const _loop6Key of R.keys(_loop6Source)) {
        c.tick();
        R.alias(R.slot($, "n"), R.slot(_loop6Source, _loop6Key));
        if (R.bool(R.eq(c.f.flash_role($.n), "jojo", true))) {
          c.f.flash_ensure_jojo_claws(R.slot($, "n"));
          R.child(R.slot($, "n"), "rage").value = R.copy(c.f.min(R.at(c.globals, "mrage"), R.add(R.at($.n, "rage"), 20)));
        }
        c.f.flash_limit_stats(R.slot($, "n"));
        if (R.bool((R.bool(!R.bool(R.at($.n, "type"))) && R.bool(!R.bool(!R.bool(R.lookup(R.lookup(R.lookup($.n, "clbpara", true), "flash", true), "food_buff"))))))) {
          R.increment(R.child(R.child(R.child(R.slot($, "n"), "clbpara"), "flash"), "food_buff"), -1, true);
        }
      }
      R.remove($, "n");
      return null;
    } finally { R.release($); }
  });
  c.declare("ruleset_natural_death_hook", function rule_ruleset_natural_death_hook(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["p","death","name","type","annex"], [0]);
    if (_args.length <= 2) $.name = "";
    if (_args.length <= 3) $.type = 0;
    if (_args.length <= 4) $.annex = "";
    try {
      if (R.bool((R.bool(!R.bool(R.at($.p, "type"))) && R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.p, "clbpara", true), "flash"))))))) {
        $.causes = R.dict(["trap", "⟪000673⟫", "poison", "⟪001616⟫", "hack", "⟪009939⟫", "injured", "⟪009986⟫", "area", "⟪009987⟫", "sdestruct", "⟪009988⟫", "button", "⟪009930⟫", "event", "⟪009989⟫"]);
        $.states = R.dict(["trap", 27, "poison", 26, "hack", 14, "injured", 10, "area", 11, "sdestruct", 29, "button", 30, "event", 13]);
        c.f.flash_die(R.slot($, "p"), ((_v) => R.bool(_v) ? _v : ((_v) => R.bool(_v) ? _v : (R.lookup($.causes, $.death, true) ?? "⟪009990⟫"))($.annex))($.name), null, (R.lookup($.states, $.death, true) ?? 10));
        return true;
      }
      return null;
      return null;
    } finally { R.release($); }
  });
  c.declare("ruleset_move_allowed_hook", function rule_ruleset_move_allowed_hook(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["p","dest"], [0]);
    try {
      $.dest = R.int($.dest);
      return (R.bool((R.bool((R.bool(c.f.flash_ready($.p)) && R.bool(!R.bool(R.lookup(R.lookup(R.lookup($.p, "clbpara", true), "flash", true), "snare"))))) && R.bool((R.bool((R.lookup(R.lookup(c.globals, "xyinfo", true), $.dest) != null)) || R.bool(R.eq($.dest, 34, true)))))) && R.bool((R.bool((R.bool((R.bool(R.eq($.dest, 0, true)) || R.bool(R.eq($.dest, 34, true)))) || R.bool(!R.bool(c.f.in_array($.dest, c.f.flash_closed(), true))))) || R.bool(!R.bool(!R.bool(R.lookup(R.lookup(R.lookup($.p, "clbpara", true), "flash", true), "path")))))));
      return null;
    } finally { R.release($); }
  });
  c.declare("flash_fight", function rule_flash_fight(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["p","id","jojo","rounds","charge","ambush"], [0]);
    if (_args.length <= 2) $.jojo = false;
    if (_args.length <= 3) $.rounds = 1;
    if (_args.length <= 4) $.charge = true;
    if (_args.length <= 5) $.ambush = false;
    try {
      R.alias(R.slot($, "s"), R.child(R.child(R.slot($, "p"), "clbpara"), "flash"));
      $.enemy = R.copy(c.f.fetch_playerdata_by_pid($.id));
      if (R.bool((R.bool((R.bool((R.bool((R.bool(!R.bool($.enemy)) || R.bool((R.cmp(R.at($.enemy, "hp"), 0) <= 0)))) || R.bool(!R.bool(R.at($.enemy, "type"))))) || R.bool(!R.eq(R.int(R.at($.enemy, "pls")), R.int(R.at($.p, "pls")), true)))) || R.bool(R.eq(c.f.flash_role($.enemy), "jojo", true))))) {
        R.child(R.slot($, "p"), "action").value = "";
        R.child(R.slot($, "p"), "bid").value = 0;
        throw c.create("RuntimeException", ["⟪009991⟫"]);
      }
      if (R.bool((R.bool(R.eq(c.f.flash_role($.enemy), "hazard", true)) && R.bool(!R.bool(c.f.flash_first_encounter_active($.p)))))) {
        R.child(R.slot($, "p"), "action").value = "";
        R.child(R.slot($, "p"), "bid").value = 0;
        throw c.create("RuntimeException", ["⟪009992⟫"]);
      }
      if (R.bool((R.bool(c.f.flash_is_final($.enemy)) && R.bool(!R.bool(R.lookup($.s, "gate_opened")))))) {
        throw c.create("RuntimeException", ["⟪009993⟫"]);
      }
      if (R.bool((R.bool($.jojo) && R.bool((R.bool((R.bool((R.bool(!R.bool(!R.bool(R.lookup($.s, "jojo_missing")))) || R.bool(!R.bool(($.j = R.copy(c.f.flash_npc("jojo"))))))) || R.bool((R.cmp(R.at($.j, "hp"), 0) <= 0)))) || R.bool(!R.eq(R.int(R.at($.j, "pls")), R.int(R.at($.p, "pls")), true))))))) {
        throw c.create("RuntimeException", ["⟪009994⟫"]);
      }
      R.child(R.slot($, "s"), "target").value = R.int($.id);
      if (R.bool($.jojo)) {
        $.cries = R.list(["⟪009995⟫", "⟪009996⟫", "⟪009997⟫"]);
        c.f.flash_say(R.at($.cries, R.arithmetic(R.int((R.lookup($.s, "actions", true) ?? 0)), "%", c.f.count($.cries))));
      }
      c.include((R.str(c.constant("GAME_ROOT")) + R.str("include/game/revcombat.func.php")), $, true, true);
      _loop7: for (($.i = 0); R.bool(((R.bool((R.cmp($.i, $.rounds) < 0)) && R.bool(c.f.flash_ready($.p))))); R.increment(R.slot($, "i"), 1, true)) {
        c.tick();
        if (R.bool((R.bool($.charge) && R.bool((R.cmp(R.at($.p, "sp"), 30) < 0))))) {
          if (R.bool(!R.bool($.i))) {
            throw c.create("RuntimeException", ["⟪009998⟫"]);
          }
          break _loop7;
        }
        if (R.bool($.charge)) {
          c.f.flash_pay(R.slot($, "p"), 30);
        }
        c.f.flash_clean(R.slot($, "p"));
        R.alias(R.child(R.temp(c.globals), "pdata"), R.slot($, "p"));
        $.enemy = R.copy(c.f.fetch_playerdata_by_pid($.id));
        if (R.bool((R.bool(!R.bool($.enemy)) || R.bool((R.cmp(R.at($.enemy, "hp"), 0) <= 0))))) {
          break _loop7;
        }
        R.alias(R.slot($, "fighter"), R.slot($, "p"));
        if (R.bool($.jojo)) {
          $.j = R.copy(c.f.flash_npc("jojo"));
          c.f.flash_ensure_jojo_claws(R.slot($, "j"));
          R.alias(R.slot($, "fighter"), R.slot($, "j"));
        }
        $.near = R.copy(c.f.flash_npc("jojo"));
        $.suppress = (R.bool((R.bool((R.bool((R.bool(R.eq((R.lookup($.s, "stance", true) ?? "attack"), "suppress", true)) && R.bool(!R.bool(R.lookup($.s, "jojo_missing"))))) && R.bool($.near))) && R.bool((R.cmp(R.at($.near, "hp"), 0) > 0)))) && R.bool(R.eq(R.int(R.at($.near, "pls")), R.int(R.at($.p, "pls")), true)));
        $.first = (R.bool((R.bool((R.bool(c.f.flash_is_final($.enemy)) && R.bool(R.eq((R.lookup(R.lookup(R.lookup(c.globals, "gamevars", true), "flash", true), "route", true) ?? ""), "hard", true)))) || R.bool($.ambush))) && R.bool(!R.bool($.suppress)));
        if (R.bool($.first)) {
          c.f["revcombat\\rev_combat_prepare"](R.slot($, "enemy"), R.slot($, "fighter"), 0, "", 0);
        } else {
          c.f["revcombat\\rev_combat_prepare"](R.slot($, "fighter"), R.slot($, "enemy"), 1, "", 0);
        }
        if (R.bool((R.bool($.jojo) && R.bool(($.j != null))))) {
          c.f.flash_ensure_jojo_claws(R.slot($, "j"));
          c.f.player_save($.j);
        }
        R.remove($, "fighter");
        if (R.bool(c.f.flash_ready($.p))) {
          if (R.bool((R.cmp(R.at($.s, "snare"), 0) > 0))) {
            R.increment(R.child(R.slot($, "s"), "snare"), -1, true);
          }
          c.f.flash_erosion(R.slot($, "p"));
        }
        c.f.flash_clean(R.slot($, "p"));
        R.alias(R.child(R.temp(c.globals), "pdata"), R.slot($, "p"));
        $.enemy = R.copy(c.f.fetch_playerdata_by_pid($.id));
        $.jojo_low = (R.bool((R.bool($.jojo) && R.bool(($.j != null)))) && R.bool((R.cmp(R.at($.j, "hp"), (R.num(R.at($.j, "mhp")) * R.num(c.f.flash_cfg("sweep_hp")))) <= 0)));
        if (R.bool((R.bool((R.bool((R.bool(!R.bool($.enemy)) || R.bool((R.cmp(R.at($.enemy, "hp"), 0) <= 0)))) || R.bool(!R.bool(c.f.flash_ready($.p))))) || R.bool((R.bool((R.cmp($.rounds, 1) > 0)) && R.bool((R.bool($.jojo_low) || R.bool((R.cmp(R.at($.p, "hp"), (R.num(R.at($.p, "mhp")) * R.num(c.f.flash_cfg("sweep_hp")))) <= 0))))))))) {
          break _loop7;
        }
      }
      if (R.bool(R.eq(c.f.flash_role($.enemy), "hazard", true))) {
        R.child(R.child(R.slot($, "s"), "events"), "first_step").value = true;
        R.child(R.slot($, "s"), "target").value = 0;
      }
      $.latest = R.copy(c.f.fetch_playerdata_by_pid($.id));
      if (R.bool((R.bool($.latest) && R.bool((R.cmp(R.at($.latest, "hp"), 0) <= 0))))) {
        R.child(R.slot($, "s"), "target").value = 0;
        if (R.bool((R.bool(c.f.flash_ready($.p)) && R.bool(!R.bool(c.f.flash_is_final($.latest)))))) {
          R.child(R.slot($, "p"), "action").value = "corpse";
          R.child(R.slot($, "p"), "bid").value = R.int(R.at($.latest, "pid"));
          c.include((R.str(c.constant("GAME_ROOT")) + R.str("include/game/battle.func.php")), $, true, false);
          c.f.findcorpse(R.slot($, "latest"));
        }
      } else if (R.bool((R.bool((R.bool((R.bool(c.f.flash_ready($.p)) && R.bool($.latest))) && R.bool((R.cmp(R.at($.latest, "hp"), 0) > 0)))) && R.bool(R.eq(R.int(R.at($.latest, "pls")), R.int(R.at($.p, "pls")), true))))) {
        R.child(R.slot($, "p"), "action").value = "enemy";
        R.child(R.slot($, "p"), "bid").value = R.int(R.at($.latest, "pid"));
        c.include((R.str(c.constant("GAME_ROOT")) + R.str("include/game/revbattle.func.php")), $, true, false);
        c.f["revbattle\\findenemy_rev"]($.latest);
      }
      c.f.player_save($.p);
      return null;
    } finally { R.release($); }
  });
  c.declare("ruleset_ai_event_hook", function rule_ruleset_ai_event_hook(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["rate","p"], [1]);
    try {
      if (R.bool((R.bool(!R.bool($.p)) || R.bool(!R.bool(c.f.flash_ready($.p)))))) {
        return true;
      }
      R.alias(R.slot($, "s"), R.child(R.child(R.slot($, "p"), "clbpara"), "flash"));
      if (R.bool((R.bool((R.bool((R.bool((R.bool(!R.bool(!R.bool(R.lookup($.s, "gate_opened")))) && R.bool(R.eq((R.lookup(R.lookup(R.lookup(c.globals, "gamevars", true), "flash", true), "route", true) ?? ""), "hard", true)))) && R.bool(!R.eq(R.int(R.at($.p, "pls")), 0, true)))) && R.bool((R.cmp(R.at($.s, "actions"), 0) > 0)))) && R.bool(R.eq(R.arithmetic(R.at($.s, "actions"), "%", 4), 0, true))))) {
        $.final = R.copy(c.f.flash_npc("final"));
        if (R.bool((R.bool($.final) && R.bool((R.cmp(R.at($.final, "hp"), 0) > 0))))) {
          R.child(R.slot($, "final"), "pls").value = R.int(R.at($.p, "pls"));
          c.f.player_save($.final);
          c.f.flash_say("⟪009999⟫");
          c.f.flash_fight(R.slot($, "p"), R.int(R.at($.final, "pid")), false, 1, false, true);
        }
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
