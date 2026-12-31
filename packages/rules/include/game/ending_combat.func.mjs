import {event} from "../../../engine/events.mjs"
// BUFFALO · include/game/ending_combat.func.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  c.declare("erc_config", function rule_erc_config(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["key","default"]);
    if (_args.length <= 1) $.default = 0;
    try {
      R.alias(R.slot($, "values"), c.localStatic("erc_config", "values", () => null));
      if (R.bool(R.eq($.values, null, true))) {
        c.include(c.f.config("dissociation", (R.lookup(c.globals, "gamecfg", true) ?? 1)), $, false, false);
        $.values = R.copy((R.bool(($.dissociation != null)) ? $.dissociation : R.record()));
      }
      return (R.lookup($.values, $.key, true) ?? $.default);
      return null;
    } finally { R.release($); }
  });
  c.declare("erc_has", function rule_erc_has(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data","skill"]);
    if (R.bool((R.bool(!R.bool(c.f.severe_enabled())) || R.bool(!R.bool(!R.bool(R.lookup($.data, "erc_retro"))))))) {
      return false;
    }
    $.p = R.copy(c.f.severe_para($.data));
    if (R.bool((R.bool((R.bool((R.bool(R.eq($.skill, "npc_weak_analysis", true)) && R.bool(!R.bool(R.lookup($.data, "type"))))) && R.bool((R.lookup(R.lookup(R.lookup($.p, "skillpara", true), $.skill, true), "active") != null)))) && R.bool(!R.bool(R.at(R.at(R.at($.p, "skillpara"), $.skill), "active")))))) {
      return false;
    }
    return (R.bool(c.f.in_array($.skill, (R.lookup($.p, "skill", true) ?? R.record()), true)) || R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.p, "talent_skills", true), $.skill)))));
    return null;
  });
  c.declare("erc_pay", function rule_erc_pay(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data","sp","chance"], [0]);
    if (_args.length <= 2) $.chance = 100;
    try {
      if (R.bool(!R.bool(!R.bool(R.lookup($.data, "type"))))) {
        return (R.bool((R.cmp($.chance, 100) >= 0)) || R.bool((R.cmp(c.f.diceroll(99), $.chance) < 0)));
      }
      if (R.bool((R.bool((R.cmp(R.at($.data, "sp"), $.sp) < 0)) || R.bool((R.cmp(c.f.diceroll(99), $.chance) >= 0))))) {
        return false;
      }
      R.modify(R.child(R.slot($, "data"), "sp"), "-", $.sp);
      return true;
      return null;
    } finally { R.release($); }
  });
  c.declare("erc_animal_skills", function rule_erc_animal_skills(..._args) {
    const $ = R.bindArgs(R.scope(), _args, []);
    return R.list(["npc_honor_fist", "npc_endurance", "npc_joint_lock", "npc_fighting_spirit", "npc_foxfire", "npc_gnaw", "npc_luck_charge"]);
    return null;
  });
  c.declare("erc_animal_skill_label", function rule_erc_animal_skill_label(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["skill"]);
    $.map = R.dict([
      "npc_honor_fist", "⟪005460⟫",
      "npc_endurance", "⟪002318⟫",
      "npc_joint_lock", "⟪005470⟫",
      "npc_fighting_spirit", "⟪019876⟫",
      "npc_foxfire", "⟪019877⟫",
      "npc_gnaw", "⟪019878⟫",
      "npc_luck_charge", "⟪001528⟫"
    ]);
    return (R.lookup($.map, $.skill, true) ?? "⟪019879⟫");
    return null;
  });
  c.declare("erc_is_kiko_boss", function rule_erc_is_kiko_boss(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data"]);
    if (R.bool((R.bool(!R.bool(c.f.severe_enabled())) || R.bool(!R.eq(R.int((R.lookup($.data, "type", true) ?? 0)), 37, true))))) {
      return false;
    }
    $.p = R.copy(c.f.severe_para($.data));
    return R.eq(R.int((R.lookup($.p, "er_sub", true) ?? (-R.num(1)))), 6, true);
    return null;
  });
  c.declare("erc_kiko_evade", function rule_erc_kiko_evade(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["pa","pd"], [0,1]);
    try {
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      R.child(R.slot($, "pd"), "clbpara").value = R.copy(c.f.severe_para($.pd));
      $.scenes = R.list([
        "⟪019881⟫ Kiko⟪019882⟫<br><span class=\"lime\">⟪019880⟫</span>",
        "⟪019884⟫ Kiko ⟪019885⟫<br><span class=\"lime\">⟪019883⟫</span>",
        "Kiko ⟪019887⟫<br><span class=\"lime\">⟪019886⟫</span>",
        "⟪019889⟫Kiko ⟪019890⟫<br><span class=\"lime\">⟪019888⟫</span>",
        "⟪019892⟫Kiko ⟪019893⟫<br><span class=\"lime\">⟪019891⟫</span>",
        "Kiko ⟪019895⟫<br><span class=\"lime\">⟪019894⟫</span>",
        "⟪019897⟫ Kiko ⟪019898⟫<br><span class=\"lime\">⟪019896⟫</span>",
        "⟪019900⟫Kiko ⟪019901⟫<br><span class=\"lime\">⟪019899⟫</span>"
      ]);
      R.modify(R.slot($, "log"), ".", (R.str(R.at($.scenes, c.f.array_rand($.scenes))) + R.str("<br><span class=\"yellow\">⟪019902⟫</span><br>")));
      if (R.bool(!R.bool(R.lookup($.pd, "kiko_dodged_this_turn")))) {
        $.cur = R.copy((R.bool((R.lookup(R.lookup($.pd, "clbpara", true), "kiko_count") != null)) ? R.int(R.at(R.at($.pd, "clbpara"), "kiko_count")) : 3));
        R.child(R.child(R.slot($, "pd"), "clbpara"), "kiko_count").value = R.add($.cur, 1);
        R.child(R.slot($, "pd"), "kiko_dodged_this_turn").value = 1;
        R.modify(R.slot($, "log"), ".", "<span class=\"grey\">⟪019903⟫</span><br>");
      }
      return true;
      return null;
    } finally { R.release($); }
  });
  c.declare("erc_teleport_places", function rule_erc_teleport_places(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data","mode"]);
    if (_args.length <= 1) $.mode = 0;
    if (R.bool((R.bool(c.f.severe_enabled()) && R.bool(R.eq(R.int((R.lookup($.data, "pgroup", true) ?? 0)), 3))))) {
      return c.f.array_keys((R.lookup(R.lookup(c.globals, "hplsinfo", true), 3, true) ?? c.f.array_fill_keys(c.f.range(120, 129), "")));
    }
    return c.f.get_safe_plslist($.mode);
    return null;
  });
  c.declare("erc_place_name", function rule_erc_place_name(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data","place"]);
    return (R.lookup(R.lookup(R.lookup(c.globals, "hplsinfo", true), R.int((R.lookup($.data, "pgroup", true) ?? 0)), true), $.place, true) ?? (R.lookup(R.lookup(c.globals, "plsinfo", true), $.place, true) ?? "⟪019139⟫"));
    return null;
  });
  c.declare("erc_bone_immune", function rule_erc_bone_immune(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data"], [0]);
    try {
      return (R.bool(c.f.erc_has($.data, "npc_bonearmor")) && R.bool(c.f.erc_pay(R.slot($, "data"), 30, (R.bool(!R.bool(!R.bool(R.lookup($.data, "type")))) ? 100 : 50))));
      return null;
    } finally { R.release($); }
  });
  c.declare("erc_retro_begin", function rule_erc_retro_begin(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data"], [0]);
    try {
      if (R.bool(!R.bool(!R.bool(R.lookup($.data, "erc_retro"))))) {
        return null;
      }
      $.save = R.record();
      const _loop1Source = R.list(["att", "def", "mhp", "msp", "wp", "wk", "wc", "wg", "wd", "wf", "wb", "wepe", "arbe", "arhe", "arae", "arfe", "arte"]);
      _loop1: for (const _loop1Key of R.keys(_loop1Source)) {
        c.tick();
        $.key = R.copy(_loop1Source[_loop1Key]);
        if (R.bool((R.bool((R.lookup($.data, $.key) != null)) && R.bool((R.cmp(R.at($.data, $.key), 65535) > 0))))) {
          R.child(R.child(R.slot($, "save"), "numbers"), $.key).value = (R.num(R.at($.data, $.key)) - R.num(65535));
          R.child(R.slot($, "data"), $.key).value = 65535;
        }
      }
      const _loop2Source = R.list(["wepsk", "arbsk", "arhsk", "arask", "arfsk", "artsk"]);
      _loop2: for (const _loop2Key of R.keys(_loop2Source)) {
        c.tick();
        $.key = R.copy(_loop2Source[_loop2Key]);
        R.child(R.child(R.slot($, "save"), "strings"), $.key).value = R.copy((R.lookup($.data, $.key, true) ?? ""));
        $.slot = R.copy(c.f.substr($.key, 0, (-R.num(2))));
        R.child(R.child(R.slot($, "save"), "names"), $.slot).value = R.copy((R.lookup($.data, $.slot, true) ?? ""));
        R.child(R.slot($, "data"), $.key).value = R.copy(c.f.implode("", c.f.array_slice(c.f.preg_split("//u", R.at(R.at($.save, "strings"), $.key), (-R.num(1)), c.constant("PREG_SPLIT_NO_EMPTY")), 0, 5)));
      }
      R.child(R.slot($, "save"), "skills").value = R.copy((R.lookup(R.lookup($.data, "clbpara", true), "skill", true) ?? R.record()));
      R.child(R.slot($, "save"), "talents").value = R.copy((R.lookup(R.lookup($.data, "clbpara", true), "talent_skills", true) ?? R.record()));
      R.child(R.child(R.slot($, "data"), "clbpara"), "skill").value = R.copy((R.child(R.child(R.slot($, "data"), "clbpara"), "talent_skills").value = R.record()));
      const _loop3Source = c.f.array_keys($.data);
      _loop3: for (const _loop3Key of R.keys(_loop3Source)) {
        c.tick();
        $.key = R.copy(_loop3Source[_loop3Key]);
        if (R.bool((R.bool((R.bool(R.eq(c.f.strpos($.key, "skill_"), 0, true)) || R.bool(R.eq(c.f.strpos($.key, "bskill_"), 0, true)))) || R.bool(R.eq(c.f.strpos($.key, "askill_"), 0, true))))) {
          R.child(R.child(R.slot($, "save"), "flags"), $.key).value = R.copy(R.at($.data, $.key));
          R.remove($.data, $.key);
        }
      }
      R.remove($.data, "bskill");
      R.remove($.data, "bskilllog");
      R.child(R.slot($, "data"), "erc_retro").value = R.copy($.save);
      return null;
    } finally { R.release($); }
  });
  c.declare("erc_retro_end", function rule_erc_retro_end(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data"], [0]);
    try {
      if (R.bool(!R.bool(R.lookup($.data, "erc_retro")))) {
        return null;
      }
      $.save = R.copy(R.at($.data, "erc_retro"));
      const _loop4Source = (R.lookup($.save, "numbers", true) ?? R.record());
      _loop4: for (const _loop4Key of R.keys(_loop4Source)) {
        c.tick();
        $.key = _loop4Key;
        $.extra = R.copy(_loop4Source[_loop4Key]);
        $.slot = R.copy(c.f.substr($.key, 0, (-R.num(1))));
        if (R.bool((R.bool((R.lookup(R.lookup($.save, "names", true), $.slot) != null)) && R.bool(!R.eq((R.lookup($.data, $.slot, true) ?? ""), R.at(R.at($.save, "names"), $.slot)))))) {
          continue _loop4;
        }
        R.modify(R.child(R.slot($, "data"), $.key), "+", $.extra);
      }
      const _loop5Source = R.at($.save, "strings");
      _loop5: for (const _loop5Key of R.keys(_loop5Source)) {
        c.tick();
        $.key = _loop5Key;
        $.value = R.copy(_loop5Source[_loop5Key]);
        $.slot = R.copy(c.f.substr($.key, 0, (-R.num(2))));
        if (R.bool((R.bool(!R.bool(!R.bool(R.lookup($.data, (R.str($.slot) + R.str("s")))))) && R.bool(R.eq((R.lookup($.data, $.slot, true) ?? ""), (R.lookup(R.lookup($.save, "names", true), $.slot, true) ?? "")))))) {
          R.child(R.slot($, "data"), $.key).value = R.copy($.value);
        }
      }
      R.child(R.child(R.slot($, "data"), "clbpara"), "skill").value = R.copy(R.at($.save, "skills"));
      R.child(R.child(R.slot($, "data"), "clbpara"), "talent_skills").value = R.copy(R.at($.save, "talents"));
      const _loop6Source = (R.lookup($.save, "flags", true) ?? R.record());
      _loop6: for (const _loop6Key of R.keys(_loop6Source)) {
        c.tick();
        $.key = _loop6Key;
        $.value = R.copy(_loop6Source[_loop6Key]);
        R.child(R.slot($, "data"), $.key).value = R.copy($.value);
      }
      R.remove($.data, "erc_retro");
      return null;
    } finally { R.release($); }
  });
  c.declare("erc_prepare", function rule_erc_prepare(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["pa","pd"], [0,1]);
    try {
      if (R.bool(!R.bool(c.f.severe_enabled()))) {
        return null;
      }
      R.child(R.slot($, "pa"), "clbpara").value = R.copy(c.f.severe_para($.pa));
      R.child(R.slot($, "pd"), "clbpara").value = R.copy(c.f.severe_para($.pd));
      if (R.bool(c.f.erc_has($.pa, "npc_retro_barrier"))) {
        c.f.erc_retro_begin(R.slot($, "pd"));
      }
      if (R.bool(c.f.erc_has($.pd, "npc_retro_barrier"))) {
        c.f.erc_retro_begin(R.slot($, "pa"));
      }
      c.f.erc_prepare_one(R.slot($, "pa"), R.slot($, "pd"));
      c.f.erc_prepare_one(R.slot($, "pd"), R.slot($, "pa"));
      return null;
    } finally { R.release($); }
  });
  c.declare("erc_prepare_one", function rule_erc_prepare_one(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["source","target"], [0,1]);
    try {
      R.alias(R.slot($, "now"), R.slot(c.globals, "now"));
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      R.remove($.source, "erc_damage_applied");
      R.remove($.source, "erc_skip");
      R.remove($.source, "erc_retreat");
      R.remove($.source, "kiko_dodged_this_turn");
      R.remove(R.at($.source, "clbpara"), "severe_rest_elapsed");
      if (R.bool((R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.source, "clbpara", true), "blood_poison")))) && R.bool(R.eq(c.f.strpos((R.lookup($.source, "inf", true) ?? ""), "p"), false, true))))) {
        R.remove(R.at($.source, "clbpara"), "blood_poison");
      }
      if (R.bool((R.lookup(R.lookup($.source, "clbpara", true), "rook_lock_turns") != null))) {
        R.increment(R.child(R.child(R.slot($, "source"), "clbpara"), "rook_lock_turns"), -1, true);
        if (R.bool((R.cmp(R.at(R.at($.source, "clbpara"), "rook_lock_turns"), 0) <= 0))) {
          R.child(R.slot($, "source"), "inf").value = R.copy(c.f.str_replace("l", "", (R.lookup($.source, "inf", true) ?? "")));
          R.remove(R.at($.source, "clbpara"), "rook_lock_turns");
          R.remove(R.at($.source, "clbpara"), "rook_lock_until");
        }
      }
      if (R.bool(c.f.severe_curse($.source, "illluck"))) {
        R.child(R.child(R.slot($, "source"), "clbpara"), "illluck").value = R.arithmetic(c.f.rand(60, 90), "/", 100);
      }
      if (R.bool((R.bool((R.bool((R.bool(c.f.erc_has($.source, "npc_steam_guard")) && R.bool(!R.bool(!R.bool(R.lookup($.source, "type")))))) && R.bool((R.cmp(R.at($.source, "hp"), 0) > 0)))) && R.bool((R.cmp(R.at($.source, "hp"), R.at($.source, "mhp")) < 0))))) {
        R.child(R.slot($, "source"), "hp").value = R.copy(R.at($.source, "mhp"));
        R.modify(R.slot($,"log"),".",'<span class="clan">'+R.str(event("ercBoiler",{actor:R.at($.source,"name")}))+'</span>'+"<br>");
      }
      if (R.bool((R.bool(c.f.erc_has($.source, "npc_talisman")) && R.bool(!R.bool(!R.bool(R.lookup($.source, "type"))))))) {
        if (R.bool((R.bool(!R.bool((R.lookup(R.lookup($.source, "clbpara", true), "talisman_layers") != null))) || R.bool((R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.source, "clbpara", true), "talisman_ready")))) && R.bool((R.cmp(R.at(R.at($.source, "clbpara"), "talisman_ready"), $.now) <= 0))))))) {
          $.had_cd = !R.bool(!R.bool(R.lookup(R.lookup($.source, "clbpara", true), "talisman_ready")));
          R.child(R.child(R.slot($, "source"), "clbpara"), "talisman_layers").value = 4;
          R.remove(R.at($.source, "clbpara"), "talisman_ready");
          if (R.bool($.had_cd)) {
            R.modify(R.slot($, "log"), ".", "<span class=\"clan\">⟪019905⟫</span><br>");
          }
        }
      }
      if (R.bool((R.bool(c.f.erc_has($.source, "npc_luck_charge")) && R.bool(!R.bool(c.f.erc_is_kiko_boss($.source)))))) {
        R.child(R.child(R.slot($, "source"), "clbpara"), "luck_charge").value = R.copy(c.f.min(c.f.erc_config("luck_max", 80), R.add(R.int((R.lookup(R.lookup($.source, "clbpara", true), "luck_charge", true) ?? 0)), (R.bool(!R.bool(!R.bool(R.lookup($.source, "type")))) ? c.f.erc_config("luck_charge", 20) : (R.bool(c.f.erc_has($.source, "npc_lucky_escape")) ? 15 : 10)))));
      }
      if (R.bool((R.bool(c.f.erc_has($.source, "npc_afterimage")) && R.bool(!R.bool(!R.bool(R.lookup($.source, "type"))))))) {
        $.position = (R.str((R.str(R.int((R.lookup($.source, "pgroup", true) ?? 0))) + R.str(":"))) + R.str(R.int(R.at($.source, "pls"))));
        if (R.bool((R.bool((R.lookup(R.lookup($.source, "clbpara", true), "afterimage_position") != null)) && R.bool(!R.eq(R.at(R.at($.source, "clbpara"), "afterimage_position"), $.position, true))))) {
          R.child(R.child(R.slot($, "source"), "clbpara"), "afterimage").value = R.copy(c.f.min(3, R.add((R.lookup(R.lookup($.source, "clbpara", true), "afterimage", true) ?? 0), 1)));
        }
        R.child(R.child(R.slot($, "source"), "clbpara"), "afterimage_position").value = R.copy($.position);
      }
      if (R.bool((R.bool(c.f.erc_has($.source, "npc_nightmare_domain")) && R.bool(!R.bool(!R.bool(R.lookup($.source, "type"))))))) {
        R.child(R.child(R.slot($, "target"), "clbpara"), "nightmare_layers").value = R.copy(c.f.min(10, R.add((R.lookup(R.lookup($.target, "clbpara", true), "nightmare_layers", true) ?? 0), 1)));
        $.nl = R.int(R.at(R.at($.target, "clbpara"), "nightmare_layers"));
        if (R.bool((R.cmp($.nl, 10) >= 0))) {
          R.child(R.slot($, "target"), "erc_selfstrike").value = 1;
          R.child(R.child(R.slot($, "target"), "clbpara"), "nightmare_layers").value = 0;
          R.modify(R.slot($, "log"), ".", "<span class=\"purple\">⟪019906⟫</span><br>");
        } else if (R.bool((R.bool(R.eq($.nl, 5)) || R.bool(R.eq($.nl, 8))))) {
          R.modify(R.slot($,"log"),".",'<span class="purple">'+R.str(event("ercWhisper",{level:$.nl}))+'</span>'+"<br>");
        }
      }
      if (R.bool((R.bool(!R.bool(R.lookup($.target, "type"))) && R.bool(!R.bool(!R.bool(R.lookup($.source, "type"))))))) {
        const _loop7Source = c.f.erc_animal_skills();
        _loop7: for (const _loop7Key of R.keys(_loop7Source)) {
          c.tick();
          $.i = _loop7Key;
          $.skill = R.copy(_loop7Source[_loop7Key]);
          if (R.bool(!R.bool(c.f.erc_has($.source, $.skill)))) {
            continue _loop7;
          }
          if (R.bool(!R.bool((R.lookup(R.lookup(R.lookup($.target, "clbpara", true), "animal_debuff", true), $.i) != null)))) {
            R.child(R.child(R.child(R.slot($, "target"), "clbpara"), "animal_debuff"), $.i).value = 0;
          }
          R.child(R.child(R.child(R.slot($, "target"), "clbpara"), "animal_debuff"), $.i).value = R.copy(c.f.min(20, R.add(R.at(R.at(R.at($.target, "clbpara"), "animal_debuff"), $.i), 1)));
          $.lv = R.int(R.at(R.at(R.at($.target, "clbpara"), "animal_debuff"), $.i));
          if (R.bool((R.bool(R.eq($.i, 1, true)) && R.bool(c.f.in_array($.lv, R.list([1, 4, 8]), true))))) {
            R.modify(R.slot($,"log"),".",'<span class="yellow">'+R.str(event("ercStall",{actor:R.at($.source,"name")}))+'</span>'+"<br>");
          } else if (R.bool((R.bool(R.eq($.i, 2, true)) && R.bool((R.cmp($.lv, 3) <= 0))))) {
            $.jwords = R.dict([1, "⟪019910⟫", 2, "⟪019911⟫", 3, "⟪019912⟫"]);
            R.modify(R.slot($,"log"),".",(R.cmp($.lv,3)>=0?'<span class="red">'+R.str(event("ercLock",{actor:R.at($.source,"name"),words:R.at($.jwords,$.lv)}))+'</span>':'<span class="yellow">'+R.str(event("ercLock",{actor:R.at($.source,"name"),words:R.at($.jwords,$.lv)}))+'</span>')+"<br>");
          } else if (R.bool((R.bool(R.eq($.i, 4, true)) && R.bool(c.f.in_array($.lv, R.list([1, 3, 6]), true))))) {
            R.modify(R.slot($,"log"),".",'<span class="yellow">'+R.str(event("ercFan",{actor:R.at($.source,"name")}))+'</span>'+"<br>");
          }
        }
        if (R.bool((R.bool(c.f.erc_has($.source, "npc_fighting_spirit")) && R.bool(!R.bool((R.lookup(R.lookup($.target, "clbpara", true), "animal_spirit") != null)))))) {
          R.child(R.child(R.slot($, "target"), "clbpara"), "animal_spirit").value = 100;
        }
        if (R.bool(c.f.erc_has($.source, "npc_foxfire"))) {
          R.child(R.child(R.slot($, "target"), "clbpara"), "foxfire_step").value = R.copy((R.bool(R.eq(R.int(R.at($.source, "type")), 35)) ? c.f.erc_config("foxfire_inherited", 5) : c.f.erc_config("foxfire", 8)));
        }
        if (R.bool((R.cmp((R.lookup(R.lookup(R.lookup($.target, "clbpara", true), "animal_debuff", true), 2, true) ?? 0), 3) >= 0))) {
          R.child(R.slot($, "target"), "sp").value = R.copy(c.f.max(0, (R.num(R.at($.target, "sp")) - R.num(R.int(c.f.ceil((R.num(R.at($.target, "msp")) * R.num(.05))))))));
        }
      }
      c.f.erc_cap_sp(R.slot($, "target"));
      return null;
    } finally { R.release($); }
  });
  c.declare("erc_cap_sp", function rule_erc_cap_sp(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data"], [0]);
    try {
      if (R.bool(!R.bool(c.f.severe_enabled()))) {
        return null;
      }
      $.p = R.copy(c.f.severe_para($.data));
      $.layers = R.int((R.lookup(R.lookup($.p, "animal_debuff", true), 1, true) ?? 0));
      if (R.bool((R.cmp($.layers, 0) > 0))) {
        R.child(R.slot($, "data"), "sp").value = R.copy(c.f.min(R.at($.data, "sp"), R.int(c.f.round((R.num(R.at($.data, "msp")) * R.num(c.f.max(.2, (R.num(1) - R.num((R.num(c.f.erc_config("endurance_maxsp", .04)) * R.num($.layers)))))))))));
      }
      return null;
    } finally { R.release($); }
  });
  c.declare("erc_jam_strength", function rule_erc_jam_strength(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data"]);
    $.p = R.copy(c.f.severe_para($.data));
    return (R.bool((R.cmp((R.lookup($.p, "jam_until", true) ?? 0), (R.lookup(c.globals, "now", true) ?? 0)) > 0)) ? c.f.min(1, R.num((R.lookup($.p, "jam_strength", true) ?? 1))) : 0);
    return null;
  });
  c.declare("erc_can_electronic", function rule_erc_can_electronic(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data","kind","name"]);
    if (R.bool((R.bool(!R.bool(c.f.severe_enabled())) || R.bool(!R.bool((R.bool(c.f.preg_match("/^(R|EE|ER)/", $.kind)) || R.bool(R.eq($.name, "⟦i01152⟧")))))))) {
      return true;
    }
    if (R.bool((R.cmp(c.f.diceroll(99), (R.num(70) * R.num(c.f.erc_jam_strength($.data)))) < 0))) {
      R.modify(R.child(R.temp(c.globals), "log"), ".", "⟪019915⟫<br>");
      return false;
    }
    return true;
    return null;
  });
  c.declare("erc_interfere", function rule_erc_interfere(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["source","target"], [0,1]);
    try {
      R.alias(R.slot($, "now"), R.slot(c.globals, "now"));
      R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
      R.alias(R.slot($, "tablepre"), R.slot(c.globals, "tablepre"));
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      $.power = 1;
      if (R.bool((R.bool(R.eq(R.int((R.lookup($.source, "type", true) ?? 0)), 34)) && R.bool(R.eq((R.lookup(R.lookup($.source, "clbpara", true), "er_sub", true) ?? (-R.num(1))), 4))))) {
        $.result = R.copy($.db.query(("SELECT COUNT(*) FROM " + R.str($.tablepre) + "players WHERE type=42 AND hp>0")));
        $.power = R.copy(c.f.min(1, R.arithmetic(R.int($.db.result($.result, 0)), "/", 2)));
      }
      if (R.bool((R.bool((R.cmp($.power, 0) <= 0)) || R.bool(!R.bool(c.f.erc_pay(R.slot($, "source"), 40, (R.bool(!R.bool(!R.bool(R.lookup($.source, "type")))) ? 100 : 30))))))) {
        return null;
      }
      $.was_jammed = (R.cmp((R.lookup(R.lookup($.target, "clbpara", true), "jam_until", true) ?? 0), $.now) > 0);
      R.child(R.child(R.slot($, "target"), "clbpara"), "jam_until").value = R.add($.now, (R.bool(!R.bool(!R.bool(R.lookup($.source, "type")))) ? 90 : 30));
      R.child(R.child(R.slot($, "target"), "clbpara"), "jam_strength").value = R.copy($.power);
      if (R.bool((R.bool((R.bool(!R.bool(!R.bool(R.lookup($.source, "type")))) && R.bool(!R.bool(R.lookup($.target, "type"))))) && R.bool(!R.bool($.was_jammed))))) {
        if (R.bool(R.eq((R.lookup($.source, "name", true) ?? ""), "⟦n00217⟧", true))) {
          R.modify(R.slot($, "log"), ".", "<span class=\"clan\">⟪019916⟫</span><br>");
        } else if (R.bool(R.eq((R.lookup($.source, "name", true) ?? ""), "⟦n00225⟧", true))) {
          R.modify(R.slot($, "log"), ".", "<span class=\"purple\">⟪019917⟫</span><br>");
        }
      }
      return null;
    } finally { R.release($); }
  });
  c.declare("erc_before_attack", function rule_erc_before_attack(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["pa","pd"], [0,1]);
    try {
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      if (R.bool(!R.bool(c.f.severe_enabled()))) {
        return true;
      }
      if (R.bool(c.f.erc_is_kiko_boss($.pd))) {
        c.f.erc_kiko_evade(R.slot($, "pa"), R.slot($, "pd"));
        return false;
      }
      if (R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.pa, "clbpara", true), "sendo_subdued"))))) {
        return false;
      }
      if (R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.pa, "clbpara", true), "erc_skip_attack"))))) {
        R.remove(R.at($.pa, "clbpara"), "erc_skip_attack");
        R.modify(R.slot($, "log"), ".", "<span class=\"purple\">⟪019918⟫</span><br>");
        return false;
      }
      $.joint = R.int((R.lookup(R.lookup(R.lookup($.pa, "clbpara", true), "animal_debuff", true), 2, true) ?? 0));
      if (R.bool((R.cmp($.joint, 3) >= 0))) {
        R.modify(R.slot($, "log"), ".", "⟪019919⟫<br>");
        return false;
      }
      $.cost = R.int(c.f.ceil((R.num((R.num((R.lookup($.pa, "msp", true) ?? 0)) * R.num(.01))) * R.num((R.lookup(R.lookup(R.lookup($.pa, "clbpara", true), "animal_debuff", true), 1, true) ?? 0)))));
      if (R.bool((R.cmp($.cost, 0) > 0))) {
        if (R.bool((R.cmp(R.at($.pa, "sp"), $.cost) < 0))) {
          R.modify(R.slot($, "log"), ".", "⟪019920⟫<br>");
          return false;
        }
        R.modify(R.child(R.slot($, "pa"), "sp"), "-", $.cost);
      }
      if (R.bool((R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.pd, "clbpara", true), "afterimage")))) && R.bool((R.bool(!R.bool(!R.bool(R.lookup($.pd, "type")))) || R.bool(c.f.erc_pay(R.slot($, "pd"), 30, 35))))))) {
        R.increment(R.child(R.child(R.slot($, "pd"), "clbpara"), "afterimage"), -1, true);
        R.child(R.slot($, "pa"), "erc_afterimage_miss").value = 1;
        if (R.bool((R.bool(!R.bool(!R.bool(R.lookup($.pd, "type")))) && R.bool(R.eq((R.lookup($.pd, "name", true) ?? ""), "⟦n00226⟧", true))))) {
          R.modify(R.slot($, "log"), ".", "<span class=\"clan\">⟪019921⟫</span><br>");
        } else {
          R.modify(R.slot($, "log"), ".", "⟪019922⟫<br>");
        }
        return false;
      }
      if (R.bool((R.bool((R.bool(!R.bool(!R.bool(R.lookup($.pd, "type")))) && R.bool(c.f.erc_has($.pd, "npc_prefetch")))) && R.bool(c.f.erc_pay(R.slot($, "pd"), 80, c.f.erc_config("omicron_prefetch", 20)))))) {
        R.child(R.slot($, "pa"), "erc_prefetched_by").value = R.copy(R.at($.pd, "pid"));
        R.modify(R.slot($, "log"), ".", "<span class=\"purple\">⟪019923⟫</span><br>");
      }
      if (R.bool((R.bool(c.f.erc_has($.pa, "npc_interference")) && R.bool(!R.bool(!R.bool(R.lookup($.pa, "type"))))))) {
        c.f.erc_interfere(R.slot($, "pa"), R.slot($, "pd"));
      }
      if (R.bool(c.f.erc_has($.pa, "npc_sequence"))) {
        c.f.erc_interfere(R.slot($, "pa"), R.slot($, "pd"));
      }
      if (R.bool((R.bool(!R.bool(!R.bool(R.lookup($.pa, "type")))) && R.bool(c.f.erc_has($.pa, "npc_afterimage"))))) {
        R.child(R.child(R.slot($, "pa"), "clbpara"), "afterimage").value = R.copy(c.f.min(3, R.add((R.lookup(R.lookup($.pa, "clbpara", true), "afterimage", true) ?? 0), 1)));
      }
      if (R.bool((R.bool((R.bool(c.f.erc_has($.pa, "npc_arsenal")) && R.bool(!R.bool(R.lookup($.pa, "type"))))) && R.bool(c.f.erc_pay(R.slot($, "pa"), 30))))) {
        R.child(R.slot($, "pa"), "wep_range").value = R.add((R.lookup($.pa, "wep_range", true) ?? 0), 2);
      }
      return true;
      return null;
    } finally { R.release($); }
  });
  c.declare("erc_hitrate", function rule_erc_hitrate(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["pa","pd","rate"], [0,1]);
    try {
      if (R.bool(!R.bool(c.f.severe_enabled()))) {
        return $.rate;
      }
      if (R.bool(c.f.severe_curse($.pa, "confusion"))) {
        R.modify(R.slot($, "rate"), "*", .67);
      }
      if (R.bool(c.f.severe_curse($.pa, "illluck"))) {
        R.modify(R.slot($, "rate"), "*", (R.lookup(R.lookup($.pa, "clbpara", true), "illluck", true) ?? .75));
      }
      R.modify(R.slot($, "rate"), "-", (R.num(20) * R.num(c.f.erc_jam_strength($.pa))));
      R.modify(R.slot($, "rate"), "-", c.f.min(80, (R.num((R.lookup(R.lookup(R.lookup($.pa, "clbpara", true), "animal_debuff", true), 4, true) ?? 0)) * R.num((R.lookup(R.lookup($.pa, "clbpara", true), "foxfire_step", true) ?? 8)))));
      R.modify(R.slot($, "rate"), "*", c.f.max(.5, (R.num(1) - R.num((R.num(.05) * R.num((R.lookup(R.lookup($.pa, "clbpara", true), "nightmare_layers", true) ?? 0)))))));
      if (R.bool(!R.bool(!R.bool(R.lookup($.pa, "erc_snipe"))))) {
        R.modify(R.slot($, "rate"), "+", 30);
      }
      if (R.bool((R.bool(c.f.erc_has($.pa, "npc_snow_sight")) && R.bool(c.f.erc_pay(R.slot($, "pa"), 20))))) {
        R.modify(R.slot($, "rate"), "+", 10);
      }
      if (R.bool((R.bool((R.bool(!R.bool(R.lookup($.pa, "type"))) && R.bool(c.f.erc_has($.pa, "npc_nightmare_domain")))) && R.bool((R.cmp((R.lookup(R.lookup($.pd, "clbpara", true), "nightmare_layers", true) ?? 0), 5) >= 0))))) {
        $.rate = 100;
      }
      return (R.bool(!R.bool(!R.bool(R.lookup(R.lookup(R.lookup($.pa, "clbpara", true), "animal_debuff", true), 4)))) ? c.f.max(1, c.f.min(100, $.rate)) : $.rate);
      return null;
    } finally { R.release($); }
  });
  c.declare("erc_base_att", function rule_erc_base_att(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data","value"]);
    if (R.bool(!R.bool(c.f.severe_enabled()))) {
      return $.value;
    }
    if (R.bool(c.f.severe_has($.data, "frenzy"))) {
      R.modify(R.slot($, "value"), "*", 1.25);
    }
    if (R.bool(!R.bool(!R.bool(R.lookup(R.lookup(R.lookup($.data, "clbpara", true), "animal_debuff", true), 2))))) {
      R.modify(R.slot($, "value"), "*", .7);
    }
    if (R.bool((R.bool((R.bool(c.f.erc_has($.data, "npc_talisman")) && R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.data, "clbpara", true), "talisman_layers")))))) && R.bool(R.eq((R.lookup($.data, "wep_kind", true) ?? ""), "F"))))) {
      R.modify(R.slot($, "value"), "*", 1.2);
    }
    return c.f.max(1, R.int(c.f.round($.value)));
    return null;
  });
  c.declare("erc_base_def", function rule_erc_base_def(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["attacker","defender","value"], [0]);
    try {
      if (R.bool(!R.bool(c.f.severe_enabled()))) {
        return $.value;
      }
      if (R.bool(c.f.severe_has($.defender, "frenzy"))) {
        R.modify(R.slot($, "value"), "*", 1.25);
      }
      if (R.bool((R.bool(c.f.erc_has($.attacker, "npc_weak_analysis")) && R.bool(c.f.erc_pay(R.slot($, "attacker"), 20))))) {
        R.alias(R.slot($, "p"), R.child(R.child(R.slot($, "attacker"), "clbpara"), "analysis"));
        $.stacks = R.copy((R.bool(R.eq((R.lookup($.p, "target", true) ?? 0), R.at($.defender, "pid"))) ? R.add(R.int((R.lookup($.p, "stacks", true) ?? 0)), 1) : 1));
        $.p = R.dict(["target", R.copy(R.at($.defender, "pid")), "stacks", R.copy(c.f.min(5, $.stacks))]);
        $.full_break = (R.bool((R.bool((R.cmp($.stacks, 5) >= 0)) && R.bool(c.f.erc_has($.attacker, "npc_weak_break")))) || R.bool((R.bool((R.cmp($.stacks, 5) >= 0)) && R.bool(!R.bool(!R.bool(R.lookup($.attacker, "type")))))));
        R.modify(R.slot($, "value"), "*", (R.bool($.full_break) ? 0 : (R.num(1) - R.num((R.num(.08) * R.num(c.f.min(5, $.stacks)))))));
        if (R.bool((R.bool(!R.bool(!R.bool(R.lookup($.attacker, "type")))) && R.bool(R.eq((R.lookup($.attacker, "name", true) ?? ""), "⟦n00215⟧", true))))) {
          if (R.bool(R.eq($.stacks, 2))) {
            R.modify(R.child(R.temp(c.globals), "log"), ".", "<span class=\"yellow\">⟪019924⟫</span><br>");
          } else if (R.bool(R.eq($.stacks, 4))) {
            R.modify(R.child(R.temp(c.globals), "log"), ".", "<span class=\"yellow\">⟪019925⟫</span><br>");
          } else if (R.bool((R.cmp($.stacks, 5) >= 0))) {
            R.modify(R.child(R.temp(c.globals), "log"), ".", "<span class=\"red\">⟪019926⟫</span><br>");
          }
        }
      }
      if (R.bool(!R.bool(!R.bool(R.lookup($.attacker, "erc_snipe"))))) {
        R.modify(R.slot($, "value"), "*", .7);
      }
      if (R.bool((R.bool((R.bool(!R.bool(R.lookup($.attacker, "type"))) && R.bool(c.f.erc_has($.attacker, "npc_hydraulic")))) && R.bool((R.cmp((R.lookup(R.lookup($.defender, "clbpara", true), "hydraulic_soft", true) ?? 0), 3) >= 0))))) {
        $.value = 0;
      }
      if (R.bool((R.bool((R.bool(!R.bool(R.lookup($.attacker, "type"))) && R.bool(c.f.erc_has($.attacker, "npc_deathomen")))) && R.bool((R.cmp((R.lookup(R.lookup($.defender, "clbpara", true), "deathomen", true) ?? 0), 3) >= 0))))) {
        R.modify(R.slot($, "value"), "*", .5);
      }
      return c.f.max(.01, $.value);
      return null;
    } finally { R.release($); }
  });
  c.declare("erc_battle_skill", function rule_erc_battle_skill(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["pa","pd"], [0,1]);
    try {
      $.skill = R.copy((R.lookup($.pa, "bskill", true) ?? ""));
      if (R.bool(!R.bool(c.f.in_array($.skill, R.list(["npc_rook_lock", "npc_headshot"]), true)))) {
        return false;
      }
      if (R.bool(!R.bool(c.f.erc_has($.pa, $.skill)))) {
        R.remove($.pa, "bskill");
        return true;
      }
      $.cost = R.copy((R.bool(R.eq($.skill, "npc_rook_lock")) ? 250 : 300));
      if (R.bool(!R.bool(c.f.erc_pay(R.slot($, "pa"), $.cost)))) {
        R.modify(R.child(R.temp(c.globals), "log"), ".", "⟪019927⟫<br>");
        R.remove($.pa, "bskill");
        return true;
      }
      if (R.bool(R.eq($.skill, "npc_rook_lock"))) {
        R.child(R.slot($, "pa"), "erc_lock").value = 1;
      } else {
        R.child(R.slot($, "pa"), "erc_snipe").value = 1;
      }
      R.child(R.slot($, "pa"), "bskilllog").value = R.copy((R.bool(R.eq($.skill, "npc_rook_lock")) ? "⟪019928⟫<br>" : "⟪019929⟫<br>"));
      return true;
      return null;
    } finally { R.release($); }
  });
  c.declare("erc_physical_ratio", function rule_erc_physical_ratio(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["pa","pd"]);
    if (R.bool(!R.bool(c.f.severe_enabled()))) {
      return 1;
    }
    $.r = 1;
    if (R.bool((R.bool(R.eq(R.int((R.lookup($.pd, "race", true) ?? 0)), 1)) && R.bool(!R.eq((R.lookup($.pa, "wep_kind", true) ?? ""), "F"))))) {
      R.modify(R.slot($, "r"), "*", c.f.erc_config("beast_physical", .35));
    }
    if (R.bool((R.bool(R.eq(R.int((R.lookup($.pa, "race", true) ?? 0)), 2)) && R.bool(R.eq((R.lookup($.pa, "wep_kind", true) ?? ""), "F"))))) {
      R.modify(R.slot($, "r"), "*", c.f.erc_config("fairy_spirit", 1.25));
    }
    return $.r;
    return null;
  });
  c.declare("erc_element_ratio", function rule_erc_element_ratio(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["pa","pd","key"]);
    if (R.bool(!R.bool(c.f.severe_enabled()))) {
      return 1;
    }
    $.r = 1;
    if (R.bool(R.eq(R.int((R.lookup($.pd, "race", true) ?? 0)), 1))) {
      R.modify(R.slot($, "r"), "*", c.f.erc_config((R.bool(R.eq($.key, "u")) ? "beast_fire" : "beast_element"), (R.bool(R.eq($.key, "u")) ? 2 : 1.3)));
    }
    $.names = R.dict(["u", "⟦m00011⟧", "i", "⟦m00012⟧", "e", "⟦m00013⟧", "w", "⟦m00014⟧", "p", "⟦m00015⟧"]);
    if (R.bool((R.lookup($.names, $.key) != null))) {
      const _loop8Source = R.list([R.copy($.pa), R.copy($.pd)]);
      _loop8: for (const _loop8Key of R.keys(_loop8Source)) {
        c.tick();
        $.person = R.copy(_loop8Source[_loop8Key]);
        if (R.bool((R.bool(R.eq(R.int((R.lookup($.person, "race", true) ?? 0)), 2)) && R.bool(R.eq((R.lookup($.person, "arb", true) ?? ""), (R.str("⟦m00010⟧") + R.str(R.at($.names, $.key)))))))) {
          R.modify(R.slot($, "r"), "*", 2);
        }
      }
    }
    return $.r;
    return null;
  });
  c.declare("erc_snapshot", function rule_erc_snapshot(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data"]);
    $.out = R.record();
    const _loop9Source = R.list(["att", "def", "mhp", "msp", "wp", "wk", "wc", "wg", "wd", "wf", "wb", "lvl", "rage"]);
    _loop9: for (const _loop9Key of R.keys(_loop9Source)) {
      c.tick();
      $.key = R.copy(_loop9Source[_loop9Key]);
      R.child(R.slot($, "out"), $.key).value = R.int((R.lookup($.data, $.key, true) ?? 0));
    }
    const _loop10Source = R.list(["wep", "arb", "arh", "ara", "arf", "art"]);
    _loop10: for (const _loop10Key of R.keys(_loop10Source)) {
      c.tick();
      $.slot = R.copy(_loop10Source[_loop10Key]);
      const _loop11Source = R.list(["", "k", "e", "s", "sk", "para"]);
      _loop11: for (const _loop11Key of R.keys(_loop11Source)) {
        c.tick();
        $.suffix = R.copy(_loop11Source[_loop11Key]);
        R.child(R.slot($, "out"), (R.str($.slot) + R.str($.suffix))).value = R.copy((R.lookup($.data, (R.str($.slot) + R.str($.suffix)), true) ?? ""));
      }
    }
    _loop12: for (($.i = 1); R.bool(((R.cmp($.i, 6) <= 0))); R.increment(R.slot($, "i"), 1, true)) {
      c.tick();
      const _loop13Source = R.list(["itm", "itmk", "itme", "itms", "itmsk", "itmpara"]);
      _loop13: for (const _loop13Key of R.keys(_loop13Source)) {
        c.tick();
        $.key = R.copy(_loop13Source[_loop13Key]);
        R.child(R.slot($, "out"), (R.str($.key) + R.str($.i))).value = R.copy((R.lookup($.data, (R.str($.key) + R.str($.i)), true) ?? ""));
      }
    }
    return $.out;
    return null;
  });
  c.declare("erc_similar", function rule_erc_similar(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["a","b"]);
    if (R.bool((R.bool(!R.bool($.a)) || R.bool(!R.bool($.b))))) {
      return false;
    }
    $.weapon = 0;
    const _loop14Source = R.list(["wep", "wepk", "wepe", "wepsk"]);
    _loop14: for (const _loop14Key of R.keys(_loop14Source)) {
      c.tick();
      $.key = R.copy(_loop14Source[_loop14Key]);
      if (R.bool(R.eq((R.lookup($.a, $.key, true) ?? null), (R.lookup($.b, $.key, true) ?? null), true))) {
        R.modify(R.slot($, "weapon"), "+", .125);
      }
    }
    $.matches = 0;
    const _loop15Source = $.a;
    _loop15: for (const _loop15Key of R.keys(_loop15Source)) {
      c.tick();
      $.key = _loop15Key;
      $.value = R.copy(_loop15Source[_loop15Key]);
      if (R.bool(R.eq((R.lookup($.b, $.key, true) ?? null), $.value, true))) {
        R.increment(R.slot($, "matches"), 1, true);
      }
    }
    return (R.cmp(R.add($.weapon, R.arithmetic((R.num(.5) * R.num($.matches)), "/", c.f.count($.a))), c.f.erc_config("diamond_similarity", .9)) >= 0);
    return null;
  });
  c.declare("erc_damage", function rule_erc_damage(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["pa","pd","damage"], [0,1]);
    try {
      R.alias(R.slot($, "now"), R.slot(c.globals, "now"));
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      if (R.bool((R.bool(!R.bool(c.f.severe_enabled())) || R.bool((R.cmp($.damage, 0) <= 0))))) {
        return $.damage;
      }
      if (R.bool(c.f.erc_is_kiko_boss($.pd))) {
        c.f.erc_kiko_evade(R.slot($, "pa"), R.slot($, "pd"));
        return 0;
      }
      if (R.bool((R.bool(R.eq(R.int((R.lookup($.pa, "horizon", true) ?? 0)), 2)) && R.bool(R.eq(R.int((R.lookup($.pd, "horizon", true) ?? 0)), 2))))) {
        R.modify(R.slot($, "damage"), "*", c.f.erc_config("ex_damage", 1.5));
      }
      if (R.bool(c.f.severe_curse($.pa, "weakness"))) {
        R.modify(R.slot($, "damage"), "*", .67);
      }
      if (R.bool(c.f.severe_curse($.pa, "illluck"))) {
        R.modify(R.slot($, "damage"), "*", (R.lookup(R.lookup($.pa, "clbpara", true), "illluck", true) ?? .75));
      }
      R.modify(R.slot($, "damage"), "*", c.f.max(.5, (R.num(1) - R.num((R.num(.05) * R.num((R.lookup(R.lookup($.pa, "clbpara", true), "nightmare_layers", true) ?? 0)))))));
      if (R.bool((R.bool(c.f.erc_has($.pd, "npc_weak_analysis")) && R.bool(!R.bool(R.lookup($.pd, "type")))))) {
        R.modify(R.slot($, "damage"), "*", 1.15);
      }
      if (R.bool(c.f.erc_has($.pa, "npc_hydraulic"))) {
        R.modify(R.slot($, "damage"), "*", R.add(1, (R.num(.25) * R.num(R.int((R.lookup(R.lookup($.pd, "clbpara", true), (R.bool(!R.bool(!R.bool(R.lookup($.pa, "type")))) ? "hydraulic_mark" : "hydraulic_soft"), true) ?? 0))))));
      }
      if (R.bool(c.f.erc_has($.pa, "npc_blood_draw"))) {
        R.modify(R.slot($, "damage"), "*", R.add(1, c.f.max(0, (R.num(1) - R.num(R.arithmetic(R.at($.pd, "hp"), "/", c.f.max(1, R.at($.pd, "mhp"))))))));
      }
      if (R.bool((R.bool(c.f.erc_has($.pa, "npc_spark")) && R.bool(c.f.erc_pay(R.slot($, "pa"), 20, 30))))) {
        R.modify(R.slot($, "damage"), "+", c.f.min(1000, c.f.max(25, R.arithmetic(R.int((R.lookup($.pa, "wf", true) ?? 0)), "/", 5))));
      }
      if (R.bool((R.bool((R.bool(!R.bool(!R.bool(R.lookup($.pa, "type")))) && R.bool(c.f.erc_has($.pa, "npc_white_phosphorus")))) && R.bool(!R.eq(c.f.strpos((R.lookup($.pd, "inf", true) ?? ""), "u"), false, true))))) {
        R.modify(R.slot($, "damage"), "*", 2);
        R.modify(R.slot($, "log"), ".", "<span class=\"red\">⟪019930⟫</span><br>");
      }
      if (R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.pa, "clbpara", true), "prefetch_damage"))))) {
        R.modify(R.slot($, "damage"), "+", R.at(R.at($.pa, "clbpara"), "prefetch_damage"));
        R.remove(R.at($.pa, "clbpara"), "prefetch_damage");
        if (R.bool(!R.bool(!R.bool(R.lookup($.pa, "type"))))) {
          R.modify(R.slot($, "log"), ".", "<span class=\"purple\">⟪019931⟫</span><br>");
        }
      }
      if (R.bool((R.bool((R.bool((R.bool(c.f.erc_has($.pa, "npc_rook_lock")) && R.bool(!R.bool(!R.bool(R.lookup($.pa, "type")))))) && R.bool(!R.bool(!R.bool(R.lookup($.pa, "is_counter")))))) && R.bool((R.cmp(c.f.diceroll(99), 65) < 0))))) {
        R.modify(R.slot($, "damage"), "+", c.f.rand(800, 1200));
        c.f["revattr\\get_inf_rev"](R.slot($, "pd"), "a");
        if (R.bool((R.bool((R.bool(R.eq((R.lookup($.pd, "tactic", true) ?? 0), 2)) || R.bool(!R.bool(!R.bool(R.lookup($.pd, "skill_buff_shield")))))) || R.bool(R.eq((R.lookup($.pd, "artk", true) ?? ""), "AA", true))))) {
          c.f.erc_damage_equipment(R.slot($, "pd"), 8, false);
        }
        R.modify(R.slot($, "log"), ".", "<span class=\"yellow\">⟪019932⟫</span><br>");
      }
      if (R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.pa, "clbpara", true), "rook_wall_charge"))))) {
        R.modify(R.slot($, "damage"), "*", 1.3);
        R.remove(R.at($.pa, "clbpara"), "rook_wall_charge");
      }
      if (R.bool((R.bool(c.f.erc_has($.pd, "npc_sequence")) && R.bool(!R.bool(!R.bool(R.lookup($.pd, "type"))))))) {
        $.key = (R.str((R.str((R.lookup($.pa, "wep_kind", true) ?? "")) + R.str(":"))) + R.str((R.lookup($.pa, "bskill", true) ?? "normal")));
        $.count = R.add(R.int((R.lookup(R.lookup(R.lookup(R.lookup($.pd, "clbpara", true), "sequence", true), R.at($.pa, "pid"), true), $.key, true) ?? 0)), 1);
        R.child(R.child(R.child(R.child(R.slot($, "pd"), "clbpara"), "sequence"), R.at($.pa, "pid")), $.key).value = R.copy(c.f.min(3, $.count));
        if (R.bool((R.cmp(c.f.count(R.at(R.at($.pd, "clbpara"), "sequence")), 32) > 0))) {
          R.remove(R.at(R.at($.pd, "clbpara"), "sequence"), c.f.array_key_first(R.at(R.at($.pd, "clbpara"), "sequence")));
        }
        R.modify(R.slot($, "damage"), "*", (R.bool((R.cmp($.count, 3) >= 0)) ? 0 : (R.bool(R.eq($.count, 2)) ? .5 : 1)));
        if (R.bool(R.eq($.count, 2))) {
          R.modify(R.slot($, "log"), ".", "<span class=\"yellow\">⟪019933⟫</span><br>");
        } else if (R.bool((R.cmp($.count, 3) >= 0))) {
          R.modify(R.slot($, "log"), ".", "<span class=\"red\">⟪019934⟫</span><br>");
        }
      }
      if (R.bool((R.bool(c.f.erc_has($.pd, "npc_fate_record")) && R.bool(!R.bool(!R.bool(R.lookup($.pd, "type"))))))) {
        $.snapshot = R.copy(c.f.erc_snapshot($.pa));
        $.record = R.copy((R.lookup(R.lookup(R.lookup($.pd, "clbpara", true), "fate", true), R.at($.pa, "pid"), true) ?? R.record()));
        if (R.bool(c.f.erc_similar((R.lookup($.record, "snapshot", true) ?? R.record()), $.snapshot))) {
          $.damage = 0;
          R.modify(R.slot($, "log"), ".", "<span class=\"yellow\">⟪019935⟫</span><br>");
        }
        R.child(R.child(R.child(R.slot($, "pd"), "clbpara"), "fate"), R.at($.pa, "pid")).value = R.dict(["snapshot", R.copy($.snapshot), "hits", R.copy(c.f.min(100, R.add(R.int((R.lookup($.record, "hits", true) ?? 0)), 1)))]);
        if (R.bool((R.cmp(c.f.count(R.at(R.at($.pd, "clbpara"), "fate")), 32) > 0))) {
          R.remove(R.at(R.at($.pd, "clbpara"), "fate"), c.f.array_key_first(R.at(R.at($.pd, "clbpara"), "fate")));
        }
      }
      if (R.bool((R.bool(c.f.erc_has($.pa, "npc_fate_record")) && R.bool(!R.bool(!R.bool(R.lookup($.pa, "type"))))))) {
        $.record = R.copy((R.lookup(R.lookup(R.lookup($.pa, "clbpara", true), "fate", true), R.at($.pd, "pid"), true) ?? R.record()));
        if (R.bool((R.bool(c.f.erc_similar((R.lookup($.record, "snapshot", true) ?? R.record()), c.f.erc_snapshot($.pd))) && R.bool(!R.bool(!R.bool(R.lookup($.record, "hits"))))))) {
          R.modify(R.slot($, "damage"), "+", (R.num(c.f.erc_config("diamond_true_damage", 150)) * R.num(R.int((R.lookup($.record, "hits", true) ?? 0)))));
          R.modify(R.slot($, "log"), ".", "<span class=\"red\">⟪019936⟫</span><br>");
        }
      }
      if (R.bool((R.bool((R.bool(!R.bool(R.lookup($.pa, "type"))) && R.bool((R.bool(c.f.erc_has($.pa, "npc_sequence")) || R.bool(c.f.erc_has($.pa, "npc_fate_record")))))) && R.bool(c.f.erc_pay(R.slot($, "pa"), 30))))) {
        R.alias(R.slot($, "s"), R.child(R.child(R.slot($, "pa"), "clbpara"), "fate_player"));
        $.count = R.copy((R.bool(R.eq((R.lookup($.s, "target", true) ?? 0), R.at($.pd, "pid"))) ? c.f.min(10, R.add((R.lookup($.s, "count", true) ?? 0), 1)) : 1));
        $.s = R.dict(["target", R.copy(R.at($.pd, "pid")), "count", R.copy($.count)]);
        if (R.bool(c.f.erc_has($.pa, "npc_sequence"))) {
          R.modify(R.slot($, "damage"), "*", R.add(1, (R.num(.08) * R.num($.count))));
        }
        if (R.bool(c.f.erc_has($.pa, "npc_fate_record"))) {
          R.modify(R.slot($, "damage"), "+", (R.num(20) * R.num($.count)));
        }
      }
      if (R.bool(c.f.erc_has($.pa, "npc_shadow_mark"))) {
        if (R.bool(!R.bool(!R.bool(R.lookup($.pa, "type"))))) {
          $.mark = R.copy((R.lookup(R.lookup($.pd, "clbpara", true), "sanbu_shadow", true) ?? R.record()));
          $.n = R.copy((R.bool((R.cmp((R.lookup($.mark, "until", true) ?? 0), $.now) > 0)) ? R.add((R.lookup($.mark, "stacks", true) ?? 0), 1) : 1));
          R.child(R.child(R.slot($, "pd"), "clbpara"), "sanbu_shadow").value = R.dict(["stacks", R.copy($.n), "until", R.add($.now, 300)]);
          c.f.severe_apply_curse(R.slot($, "pd"), "trouble");
          if (R.bool(R.eq($.n, 1))) {
            R.modify(R.slot($, "log"), ".", "<span class=\"yellow\">⟪019937⟫</span><br>");
          } else if (R.bool(R.eq($.n, 2))) {
            R.modify(R.slot($, "log"), ".", "<span class=\"red\">⟪019938⟫</span><br>");
          } else if (R.bool((R.cmp($.n, 3) >= 0))) {
            $.damage = R.copy(c.f.max($.damage, R.at($.pd, "hp")));
            R.modify(R.slot($, "log"), ".", "<span class=\"red\">⟪019939⟫</span><br>");
          }
        } else if (R.bool((R.bool(!R.bool(R.lookup($.pa, "is_counter"))) && R.bool(c.f.erc_pay(R.slot($, "pa"), 30))))) {
          R.alias(R.slot($, "s"), R.child(R.child(R.slot($, "pa"), "clbpara"), "shadow_chain"));
          $.n = R.copy((R.bool(R.eq((R.lookup($.s, "target", true) ?? 0), R.at($.pd, "pid"))) ? R.add((R.lookup($.s, "stacks", true) ?? 0), 1) : 1));
          $.s = R.dict(["target", R.copy(R.at($.pd, "pid")), "stacks", R.arithmetic($.n, "%", 3)]);
          if (R.bool((R.cmp($.n, 3) >= 0))) {
            R.modify(R.slot($, "damage"), "*", 2);
          }
        }
      }
      if (R.bool((R.bool((R.bool(c.f.erc_has($.pa, "npc_headshot")) && R.bool((R.cmp($.damage, (R.num(R.at($.pd, "hp")) * R.num((R.bool(!R.bool(!R.bool(R.lookup($.pa, "type")))) ? .85 : .5)))) >= 0)))) && R.bool((R.bool(!R.bool(!R.bool(R.lookup($.pa, "type")))) || R.bool((R.bool(!R.bool(!R.bool(R.lookup($.pa, "erc_snipe")))) && R.bool((R.cmp(c.f.diceroll(99), 15) < 0))))))))) {
        if (R.bool(c.f.severe_apply(R.slot($, "pd"), "head"))) {
          $.damage = R.copy(c.f.max($.damage, R.at($.pd, "hp")));
          if (R.bool(!R.bool(!R.bool(R.lookup($.pa, "type"))))) {
            R.modify(R.slot($, "log"), ".", "<span class=\"red\">⟪019940⟫</span><br>");
          }
        }
      }
      if (R.bool((R.bool((R.bool(c.f.erc_has($.pa, "npc_lockhead")) && R.bool((R.bool((R.bool(!R.bool(!R.bool(R.lookup($.pa, "type")))) && R.bool((R.cmp($.damage, (R.num(R.at($.pd, "hp")) * R.num(.4))) >= 0)))) || R.bool((R.bool((R.bool((R.bool(!R.bool(R.lookup($.pa, "type"))) && R.bool((R.cmp(R.at($.pd, "hp"), (R.num(R.at($.pd, "mhp")) * R.num(.4))) <= 0)))) && R.bool((R.cmp((R.lookup($.pa, "rage", true) ?? 0), 150) >= 0)))) && R.bool(c.f.erc_pay(R.slot($, "pa"), 150, 15)))))))) && R.bool(c.f.severe_apply(R.slot($, "pd"), "head"))))) {
        $.damage = R.copy(c.f.max($.damage, R.at($.pd, "hp")));
        if (R.bool(!R.bool(!R.bool(R.lookup($.pa, "type"))))) {
          R.modify(R.slot($, "log"), ".", "<span class=\"red\">⟪019941⟫</span><br>");
        }
      }
      if (R.bool(c.f.erc_has($.pa, "npc_hydraulic"))) {
        if (R.bool((R.bool(!R.bool(!R.bool(R.lookup($.pa, "type")))) && R.bool((R.cmp((R.lookup(R.lookup($.pd, "clbpara", true), "hydraulic_mark", true) ?? 0), 3) >= 0))))) {
          $.damage = R.copy(c.f.max($.damage, R.at($.pd, "hp")));
          R.modify(R.slot($, "log"), ".", "<span class=\"red\">⟪019942⟫</span><br>");
        } else if (R.bool((R.bool(!R.bool(R.lookup($.pa, "type"))) && R.bool((R.cmp((R.lookup(R.lookup($.pd, "clbpara", true), "hydraulic_soft", true) ?? 0), 3) >= 0))))) {
          R.modify(R.slot($, "damage"), "*", 2);
          R.child(R.child(R.slot($, "pd"), "clbpara"), "hydraulic_soft").value = 0;
        }
      }
      if (R.bool((R.bool(c.f.erc_has($.pa, "npc_deathomen")) && R.bool((R.cmp((R.lookup(R.lookup($.pd, "clbpara", true), "deathomen", true) ?? 0), 3) >= 0))))) {
        R.modify(R.slot($, "damage"), "*", 3);
        if (R.bool(!R.bool(!R.bool(R.lookup($.pa, "type"))))) {
          R.modify(R.slot($, "log"), ".", "<span class=\"red\">⟪019943⟫</span><br>");
        }
        if (R.bool((R.bool((R.bool(!R.bool(!R.bool(R.lookup($.pa, "type")))) && R.bool((R.cmp(c.f.diceroll(99), 35) < 0)))) && R.bool(c.f.severe_apply(R.slot($, "pd"), "head"))))) {
          $.damage = R.copy(c.f.max($.damage, R.at($.pd, "hp")));
        }
        R.child(R.child(R.slot($, "pd"), "clbpara"), "deathomen").value = 0;
      }
      if (R.bool((R.bool((R.bool(!R.bool(!R.bool(R.lookup($.pa, "type")))) && R.bool(c.f.erc_has($.pa, "npc_wire")))) && R.bool((R.cmp((R.lookup(R.lookup($.pd, "clbpara", true), "wire", true) ?? 0), 2) >= 0))))) {
        $.damage = R.copy(c.f.max($.damage, R.at($.pd, "hp")));
        R.modify(R.slot($, "log"), ".", "<span class=\"red\">⟪019944⟫</span><br>");
      }
      if (R.bool((R.bool((R.bool((R.bool(c.f.erc_has($.pa, "npc_blood_poison")) && R.bool(!R.bool(!R.bool(R.lookup($.pa, "type")))))) && R.bool(R.eq(R.int(R.at($.pa, "type")), 39)))) && R.bool((R.cmp((R.lookup(R.lookup($.pd, "clbpara", true), "blood_poison", true) ?? 0), 3) >= 0))))) {
        $.damage = R.copy(c.f.max($.damage, R.at($.pd, "hp")));
        R.modify(R.slot($, "log"), ".", "<span class=\"red\">⟪019945⟫</span><br>");
      }
      if (R.bool((R.bool((R.bool(c.f.erc_has($.pa, "npc_blood_poison")) && R.bool(!R.bool(R.lookup($.pa, "type"))))) && R.bool((R.cmp((R.lookup(R.lookup($.pd, "clbpara", true), "blood_poison_soft", true) ?? 0), 3) >= 0))))) {
        R.modify(R.slot($, "damage"), "*", 2);
        R.child(R.child(R.slot($, "pd"), "clbpara"), "blood_poison_soft").value = 0;
      }
      if (R.bool((R.bool((R.bool(c.f.erc_has($.pa, "npc_nightmare_domain")) && R.bool(!R.bool(R.lookup($.pa, "type"))))) && R.bool((R.cmp((R.lookup(R.lookup($.pd, "clbpara", true), "nightmare_layers", true) ?? 0), 5) >= 0))))) {
        R.modify(R.slot($, "damage"), "*", 2);
        R.child(R.child(R.slot($, "pd"), "clbpara"), "nightmare_layers").value = 0;
      }
      if (R.bool(c.f.erc_has($.pa, "npc_honor_fist"))) {
        $.floor = R.copy(c.f.min(c.f.erc_config("honor_max", .85), R.add(c.f.erc_config("honor_start", .2), (R.num(c.f.erc_config("honor_step", .05)) * R.num((R.lookup(R.lookup(R.lookup($.pd, "clbpara", true), "animal_debuff", true), 0, true) ?? 0))))));
        if (R.bool(!R.bool(!R.bool(R.lookup($.pa, "type"))))) {
          if (R.bool((R.cmp(R.at($.pd, "hp"), (R.num(R.at($.pd, "mhp")) * R.num($.floor))) > 0))) {
            $.capped = R.copy(c.f.max(1, (R.num(R.at($.pd, "hp")) - R.num(R.int(c.f.ceil((R.num(R.at($.pd, "mhp")) * R.num($.floor))))))));
            if (R.bool((R.cmp($.damage, $.capped) > 0))) {
              $.damage = R.copy($.capped);
              R.modify(R.slot($,"log"),".",'<span class="yellow">'+R.str(event("ercPunchHeld",{actor:R.at($.pa,"name")}))+'</span>'+"<br>");
            }
          } else if (R.bool((R.cmp(c.f.diceroll(99), 70) < 0))) {
            $.damage = R.copy(c.f.max($.damage, R.at($.pd, "hp")));
            R.modify(R.slot($,"log"),".",'<span class="red">'+R.str(event("ercGauntlets",{actor:R.at($.pa,"name")}))+'</span>'+"<br>");
          }
        } else if (R.bool(c.f.erc_pay(R.slot($, "pa"), 30, 30))) {
          R.modify(R.slot($, "damage"), "*", 1.25);
        }
      }
      if (R.bool((R.bool((R.bool(c.f.erc_has($.pd, "npc_honor_guard")) && R.bool(!R.bool(R.lookup($.pd, "type"))))) && R.bool(c.f.erc_pay(R.slot($, "pd"), 50, 25))))) {
        R.modify(R.slot($, "damage"), "*", .8);
      }
      if (R.bool((R.bool(c.f.erc_has($.pd, "npc_stalwart")) && R.bool(c.f.erc_pay(R.slot($, "pd"), 30))))) {
        R.modify(R.slot($, "damage"), "*", .9);
      }
      if (R.bool((R.bool(c.f.erc_has($.pd, "npc_bookworm")) && R.bool(c.f.erc_pay(R.slot($, "pd"), 20))))) {
        R.modify(R.slot($, "damage"), "*", .85);
      }
      if (R.bool((R.bool((R.bool(c.f.erc_has($.pd, "npc_rook_lock")) && R.bool(!R.bool(!R.bool(R.lookup($.pd, "type")))))) && R.bool((R.cmp(c.f.diceroll(99), 15) < 0))))) {
        R.modify(R.slot($, "damage"), "*", .5);
        R.child(R.child(R.slot($, "pd"), "clbpara"), "rook_wall_charge").value = 1;
        R.modify(R.slot($, "log"), ".", "<span class=\"yellow\">⟪019948⟫</span><br>");
      }
      if (R.bool((R.bool(c.f.erc_has($.pd, "npc_talisman")) && R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.pd, "clbpara", true), "talisman_layers"))))))) {
        R.increment(R.child(R.child(R.slot($, "pd"), "clbpara"), "talisman_layers"), -1, true);
        $.rem_talisman = R.int(R.at(R.at($.pd, "clbpara"), "talisman_layers"));
        if (R.bool((R.cmp($.rem_talisman, 0) <= 0))) {
          R.child(R.child(R.slot($, "pd"), "clbpara"), "talisman_ready").value = R.add($.now, c.f.erc_config("shield_cooldown", 120));
        }
        if (R.bool((R.bool(!R.bool(!R.bool(R.lookup($.pd, "type")))) && R.bool(R.eq((R.lookup($.pd, "name", true) ?? ""), "⟦n00219⟧", true))))) {
          R.modify(R.slot($,"log"),".",'<span class="clan">'+R.str(event("ercTalisman",{count:$.rem_talisman}))+'</span>'+"<br>");
        } else {
          R.modify(R.slot($, "log"), ".", "⟪019951⟫<br>");
        }
        $.damage = 0;
      }
      if (R.bool((R.bool((R.bool(!R.bool(!R.bool(R.lookup($.pd, "type")))) && R.bool(c.f.erc_has($.pd, "npc_nightmare_domain")))) && R.bool((R.cmp(c.f.diceroll(99), 25) < 0))))) {
        $.damage = 0;
        R.modify(R.slot($, "log"), ".", "<span class=\"purple\">⟪019952⟫</span><br>");
      }
      if (R.bool(!R.bool(!R.bool(R.lookup($.pd, "erc_snipe"))))) {
        R.modify(R.slot($, "damage"), "*", 1.3);
      }
      if (R.bool(R.eq((R.lookup($.pa, "erc_prefetched_by", true) ?? 0), R.at($.pd, "pid")))) {
        R.child(R.child(R.slot($, "pd"), "clbpara"), "prefetch_damage").value = R.int(c.f.round($.damage));
        R.remove($.pa, "erc_prefetched_by");
        $.damage = 0;
        R.modify(R.slot($, "log"), ".", "⟪019953⟫<br>");
      }
      if (R.bool((R.bool(R.eq(R.int((R.lookup($.pd, "type", true) ?? 0)), 19)) && R.bool(R.eq((R.lookup($.pd, "name", true) ?? ""), "⟦n00032⟧"))))) {
        $.damage = R.copy(c.f.min(10000, $.damage));
      }
      if (R.bool((R.bool(R.eq(R.int((R.lookup($.pd, "type", true) ?? 0)), 19)) && R.bool(R.eq((R.lookup($.pd, "name", true) ?? ""), "⟦n00033⟧"))))) {
        $.damage = R.copy(c.f.min(R.int(c.f.ceil((R.num(R.at($.pd, "mhp")) * R.num(.5)))), $.damage));
      }
      if (R.bool((R.bool((R.bool((R.bool(R.eq(R.int((R.lookup($.pd, "type", true) ?? 0)), 38)) && R.bool(R.eq((R.lookup(R.lookup($.pd, "clbpara", true), "sendo_qid", true) ?? ""), "QD3")))) && R.bool(!R.bool(R.lookup(R.lookup($.pd, "clbpara", true), "sendo_subdued"))))) && R.bool((R.cmp((R.num(R.at($.pd, "hp")) - R.num($.damage)), (R.num(R.at($.pd, "mhp")) * R.num(.15))) <= 0))))) {
        $.damage = R.copy(c.f.max(0, (R.num(R.at($.pd, "hp")) - R.num(1))));
        R.child(R.child(R.slot($, "pd"), "clbpara"), "sendo_subdued").value = 1;
        R.remove($.pd, "gg_flag");
        R.remove(R.at($.pd, "clbpara"), "severe_head");
        R.modify(R.slot($, "log"), ".", "⟪019954⟫<br>");
      }
      if (R.bool(!R.bool(!R.bool(R.lookup($.pa, "erc_selfstrike"))))) {
        R.remove($.pa, "erc_selfstrike");
        R.child(R.slot($, "pa"), "c24_self_damage").value = R.int(c.f.round($.damage));
        R.modify(R.slot($, "log"), ".", "⟪019955⟫<br>");
        $.damage = 0;
      }
      if (R.bool((R.bool((R.cmp($.damage, R.at($.pd, "hp")) < 0)) && R.bool(R.eq((R.lookup($.pd, "gg_flag", true) ?? 0), 61))))) {
        R.remove($.pd, "gg_flag");
        R.remove(R.at($.pd, "clbpara"), "severe_head");
      }
      return c.f.max(0, R.int(c.f.round($.damage)));
      return null;
    } finally { R.release($); }
  });
  c.declare("erc_hit", function rule_erc_hit(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["pa","pd","damage"], [0,1]);
    try {
      R.alias(R.slot($, "now"), R.slot(c.globals, "now"));
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      if (R.bool((R.bool(!R.bool(c.f.severe_enabled())) || R.bool((R.cmp($.damage, 0) <= 0))))) {
        return null;
      }
      if (R.bool((R.bool(c.f.erc_has($.pa, "npc_interference")) && R.bool(!R.bool(R.lookup($.pa, "type")))))) {
        c.f.erc_interfere(R.slot($, "pa"), R.slot($, "pd"));
      }
      if (R.bool((R.bool(c.f.erc_has($.pa, "npc_rook_lock")) && R.bool((R.bool(!R.bool(!R.bool(R.lookup($.pa, "type")))) || R.bool(!R.bool(!R.bool(R.lookup($.pa, "erc_lock"))))))))) {
        if (R.bool((R.bool((R.bool(!R.bool(!R.bool(R.lookup($.pa, "is_counter")))) || R.bool(!R.bool(!R.bool(R.lookup($.pa, "erc_lock")))))) && R.bool((R.cmp(c.f.diceroll(99), (R.bool(!R.bool(!R.bool(R.lookup($.pa, "type")))) ? 55 : 100)) < 0))))) {
          if (R.bool(R.eq(c.f.strpos((R.lookup($.pd, "inf", true) ?? ""), "l"), false, true))) {
            R.child(R.slot($, "pd"), "inf").value = (R.str((R.lookup($.pd, "inf", true) ?? "")) + R.str("l"));
            if (R.bool(!R.bool(!R.bool(R.lookup($.pa, "type"))))) {
              R.modify(R.slot($, "log"), ".", "<span class=\"yellow\">⟪019956⟫</span><br>");
            }
          }
          R.child(R.child(R.slot($, "pd"), "clbpara"), "rook_lock_until").value = R.add($.now, 90);
          R.child(R.child(R.slot($, "pd"), "clbpara"), "rook_lock_turns").value = 3;
        }
        if (R.bool((R.cmp(c.f.diceroll(99), 25) < 0))) {
          c.f.severe_apply(R.slot($, "pd"), "bleeding");
        }
        if (R.bool(!R.bool(R.lookup($.pa, "type")))) {
          R.remove($.pa, "erc_lock");
        }
      }
      if (R.bool(c.f.erc_has($.pa, "npc_hydraulic"))) {
        if (R.bool(!R.bool(!R.bool(R.lookup($.pa, "type"))))) {
          R.child(R.child(R.slot($, "pd"), "clbpara"), "hydraulic_mark").value = R.copy(c.f.min(3, R.add((R.lookup(R.lookup($.pd, "clbpara", true), "hydraulic_mark", true) ?? 0), 1)));
          $.hm = R.int(R.at(R.at($.pd, "clbpara"), "hydraulic_mark"));
          if (R.bool(R.eq($.hm, 1))) {
            R.modify(R.slot($, "log"), ".", "<span class=\"yellow\">⟪019957⟫</span><br>");
          } else if (R.bool(R.eq($.hm, 2))) {
            R.modify(R.slot($, "log"), ".", "<span class=\"yellow\">⟪019958⟫</span><br>");
          } else if (R.bool((R.cmp($.hm, 3) >= 0))) {
            R.modify(R.slot($, "log"), ".", "<span class=\"red\">⟪019959⟫</span><br>");
          }
          c.f.severe_apply(R.slot($, "pd"), (R.bool((R.cmp(c.f.diceroll(99), 50) < 0)) ? "rupture" : "upper"));
          c.f.erc_damage_equipment(R.slot($, "pd"), 6, true);
        } else if (R.bool(c.f.erc_pay(R.slot($, "pa"), 80))) {
          R.child(R.child(R.slot($, "pd"), "clbpara"), "hydraulic_soft").value = R.copy(c.f.min(3, R.add((R.lookup(R.lookup($.pd, "clbpara", true), "hydraulic_soft", true) ?? 0), 1)));
        }
      }
      if (R.bool((R.bool(c.f.erc_has($.pa, "npc_ammo_roulette")) && R.bool(c.f.erc_pay(R.slot($, "pa"), 60))))) {
        $.roll = R.copy(c.f.diceroll(3));
        if (R.bool(R.eq($.roll, 0))) {
          c.f.erc_damage_equipment(R.slot($, "pd"), 8, false);
          if (R.bool(!R.bool(!R.bool(R.lookup($.pa, "type"))))) {
            R.modify(R.slot($, "log"), ".", "<span class=\"yellow\">⟪019960⟫</span><br>");
          }
        } else if (R.bool(R.eq($.roll, 1))) {
          R.child(R.child(R.slot($, "pd"), "clbpara"), "jam_until").value = R.add($.now, 30);
          R.child(R.child(R.slot($, "pd"), "clbpara"), "jam_strength").value = 1;
          if (R.bool(!R.bool(!R.bool(R.lookup($.pa, "type"))))) {
            R.modify(R.slot($, "log"), ".", "<span class=\"clan\">⟪019961⟫</span><br>");
          }
        } else if (R.bool(R.eq($.roll, 2))) {
          c.f["revattr\\get_inf_rev"](R.slot($, "pd"), "u");
          if (R.bool(!R.bool(!R.bool(R.lookup($.pa, "type"))))) {
            R.modify(R.slot($, "log"), ".", "<span class=\"red\">⟪019962⟫</span><br>");
          }
        } else {
          R.child(R.child(R.slot($, "pd"), "clbpara"), "coagulate_until").value = R.add($.now, 60);
          if (R.bool(!R.bool(!R.bool(R.lookup($.pa, "type"))))) {
            R.modify(R.slot($, "log"), ".", "<span class=\"purple\">⟪019963⟫</span><br>");
          }
        }
      }
      if (R.bool((R.bool(c.f.erc_has($.pa, "npc_deathomen")) && R.bool(c.f.erc_pay(R.slot($, "pa"), 50))))) {
        R.child(R.child(R.slot($, "pd"), "clbpara"), "deathomen").value = R.copy(c.f.min(3, R.add((R.lookup(R.lookup($.pd, "clbpara", true), "deathomen", true) ?? 0), 1)));
        R.child(R.child(R.slot($, "pd"), "clbpara"), "searing_until").value = R.add($.now, 120);
        c.f["revattr\\get_inf_rev"](R.slot($, "pd"), "u");
        if (R.bool(!R.bool(!R.bool(R.lookup($.pa, "type"))))) {
          $.do_lv = R.int(R.at(R.at($.pd, "clbpara"), "deathomen"));
          if (R.bool(R.eq($.do_lv, 1))) {
            R.modify(R.slot($, "log"), ".", "<span class=\"ltcrimson\">⟪019964⟫</span><br>");
          } else if (R.bool(R.eq($.do_lv, 2))) {
            R.modify(R.slot($, "log"), ".", "<span class=\"ltcrimson\">⟪019965⟫</span><br>");
          } else if (R.bool((R.cmp($.do_lv, 3) >= 0))) {
            R.modify(R.slot($, "log"), ".", "<span class=\"red\">⟪019966⟫</span><br>");
          }
        }
      }
      if (R.bool((R.bool(c.f.erc_has($.pa, "npc_wire")) && R.bool(c.f.erc_pay(R.slot($, "pa"), 50, (R.bool(!R.bool(!R.bool(R.lookup($.pa, "type")))) ? 100 : 40)))))) {
        R.child(R.child(R.slot($, "pd"), "clbpara"), "wire").value = R.copy(c.f.min((R.bool(!R.bool(!R.bool(R.lookup($.pa, "type")))) ? 3 : 2), R.add((R.lookup(R.lookup($.pd, "clbpara", true), "wire", true) ?? 0), 1)));
        if (R.bool(!R.bool(!R.bool(R.lookup($.pa, "type"))))) {
          $.wl = R.int(R.at(R.at($.pd, "clbpara"), "wire"));
          if (R.bool(R.eq($.wl, 1))) {
            R.modify(R.slot($, "log"), ".", "<span class=\"yellow\">⟪019967⟫</span><br>");
          } else if (R.bool((R.cmp($.wl, 2) >= 0))) {
            R.modify(R.slot($, "log"), ".", "<span class=\"red\">⟪019968⟫</span><br>");
          }
        }
        if (R.bool((R.bool(!R.bool(!R.bool(R.lookup($.pa, "type")))) && R.bool((R.cmp(c.f.diceroll(99), 30) < 0))))) {
          c.f.severe_apply(R.slot($, "pd"), "lower");
        }
      }
      if (R.bool(c.f.erc_has($.pa, "npc_nightmare_domain"))) {
        if (R.bool(!R.bool(!R.bool(R.lookup($.pa, "type"))))) {
          if (R.bool((R.cmp(c.f.diceroll(99), 30) < 0))) {
            R.child(R.child(R.slot($, "pd"), "clbpara"), "erc_skip_attack").value = 1;
            R.modify(R.slot($, "log"), ".", "<span class=\"purple\">⟪019969⟫</span><br>");
          }
          c.f.severe_apply_curse(R.slot($, "pd"), (R.bool((R.cmp(c.f.diceroll(99), 50) < 0)) ? "weakness" : "beast"));
        } else if (R.bool(c.f.erc_pay(R.slot($, "pa"), 50))) {
          R.child(R.child(R.slot($, "pd"), "clbpara"), "nightmare_layers").value = R.copy(c.f.min(5, R.add((R.lookup(R.lookup($.pd, "clbpara", true), "nightmare_layers", true) ?? 0), 1)));
        }
      }
      if (R.bool((R.bool(c.f.erc_has($.pa, "npc_blood_poison")) && R.bool(c.f.erc_pay(R.slot($, "pa"), 20, (R.bool(!R.bool(!R.bool(R.lookup($.pa, "type")))) ? 100 : 35)))))) {
        c.f["revattr\\get_inf_rev"](R.slot($, "pd"), "p");
        if (R.bool(!R.bool(!R.bool(R.lookup($.pa, "type"))))) {
          if (R.bool(R.eq(R.int(R.at($.pa, "type")), 39))) {
            R.child(R.child(R.slot($, "pd"), "clbpara"), "blood_poison").value = R.copy(c.f.min(4, R.add((R.lookup(R.lookup($.pd, "clbpara", true), "blood_poison", true) ?? 0), 1)));
            $.bp = R.int(R.at(R.at($.pd, "clbpara"), "blood_poison"));
            R.modify(R.slot($,"log"),".",'<span class="purple">'+R.str(event("ercBlood",{level:$.bp}))+'</span>'+"<br>");
          } else if (R.bool(R.eq((R.lookup($.pa, "name", true) ?? ""), "⟦n00220⟧", true))) {
            R.modify(R.slot($, "log"), ".", "<span class=\"ltcrimson\">⟪019972⟫</span><br>");
          }
          if (R.bool((R.cmp(c.f.diceroll(99), 30) < 0))) {
            c.f.severe_apply(R.slot($, "pd"), "bleeding");
          }
        } else {
          R.child(R.child(R.slot($, "pd"), "clbpara"), "blood_poison_soft").value = R.copy(c.f.min(3, R.add((R.lookup(R.lookup($.pd, "clbpara", true), "blood_poison_soft", true) ?? 0), 1)));
        }
      }
      if (R.bool(c.f.erc_has($.pa, "npc_stealth"))) {
        if (R.bool((R.bool((R.bool(R.eq(R.int((R.lookup($.pa, "type", true) ?? 0)), 34, true)) && R.bool(R.eq((R.lookup(R.lookup($.pa, "clbpara", true), "er_sub", true) ?? (-R.num(1))), 7)))) && R.bool((R.cmp((R.lookup(R.lookup($.pa, "clbpara", true), "stealth_reveal", true) ?? 0), $.now) <= 0))))) {
          R.modify(R.slot($, "log"), ".", "⟪019973⟫<br>");
        }
        R.child(R.child(R.slot($, "pa"), "clbpara"), "stealth_reveal").value = R.add($.now, (R.bool(R.eq(R.int((R.lookup($.pa, "type", true) ?? 0)), 39)) ? 45 : 120));
      }
      if (R.bool((R.bool(c.f.erc_has($.pa, "npc_nightmare")) && R.bool(c.f.erc_pay(R.slot($, "pa"), 40, 30))))) {
        c.f.severe_apply_curse(R.slot($, "pd"), (R.bool((R.cmp(c.f.diceroll(99), 50) < 0)) ? "darkness" : "confusion"));
        if (R.bool((R.cmp(c.f.diceroll(99), 30) < 0))) {
          c.f.severe_apply(R.slot($, "pd"), "nightmare");
        }
      }
      if (R.bool((R.bool(!R.bool(!R.bool(R.lookup($.pa, "type")))) && R.bool(c.f.erc_has($.pa, "npc_fate_record"))))) {
        c.f.severe_apply_curse(R.slot($, "pd"), "illluck");
      }
      if (R.bool((R.bool(!R.bool(!R.bool(R.lookup($.pa, "type")))) && R.bool(c.f.erc_has($.pa, "npc_dimension_theft"))))) {
        c.f.erc_steal(R.slot($, "pa"), R.slot($, "pd"));
      }
      if (R.bool((R.bool(c.f.erc_has($.pa, "npc_fighting_spirit")) && R.bool(c.f.erc_pay(R.slot($, "pa"), 30))))) {
        $.before_sp_val = R.int((R.lookup(R.lookup($.pd, "clbpara", true), "animal_spirit", true) ?? 100));
        R.child(R.child(R.slot($, "pd"), "clbpara"), "animal_spirit").value = R.copy(c.f.max(0, (R.num($.before_sp_val) - R.num(c.f.erc_config("spirit_loss", 8)))));
        if (R.bool((R.bool((R.bool(!R.bool(!R.bool(R.lookup($.pa, "type")))) && R.bool(!R.bool(R.lookup($.pd, "type"))))) && R.bool((R.bool((R.bool((R.cmp($.before_sp_val, 50) > 0)) && R.bool((R.cmp(R.at(R.at($.pd, "clbpara"), "animal_spirit"), 50) <= 0)))) || R.bool((R.bool((R.cmp($.before_sp_val, 0) > 0)) && R.bool((R.cmp(R.at(R.at($.pd, "clbpara"), "animal_spirit"), 0) <= 0))))))))) {
          R.modify(R.slot($,"log"),".",'<span class="clan">'+R.str(event("ercSpirit",{actor:R.at($.pa,"name"),spirit:R.at(R.at($.pd,"clbpara"),"animal_spirit")}))+'</span>'+"<br>");
        }
      }
      if (R.bool((R.bool(c.f.erc_has($.pd, "npc_fighting_spirit")) && R.bool((R.lookup(R.lookup($.pa, "clbpara", true), "animal_spirit") != null))))) {
        R.child(R.child(R.slot($, "pa"), "clbpara"), "animal_spirit").value = R.copy(c.f.min(100, R.add(R.at(R.at($.pa, "clbpara"), "animal_spirit"), (R.num($.damage) * R.num(c.f.erc_config("spirit_recover", .003))))));
      }
      if (R.bool((R.bool((R.bool(c.f.erc_has($.pa, "npc_joint_lock")) && R.bool(!R.bool(R.lookup($.pa, "type"))))) && R.bool(c.f.erc_pay(R.slot($, "pa"), 80, 25))))) {
        R.child(R.child(R.child(R.slot($, "pd"), "clbpara"), "animal_debuff"), 2).value = R.copy(c.f.min(2, R.add((R.lookup(R.lookup(R.lookup($.pd, "clbpara", true), "animal_debuff", true), 2, true) ?? 0), 1)));
      }
      if (R.bool((R.bool((R.bool(c.f.erc_has($.pa, "npc_endurance")) && R.bool(!R.bool(R.lookup($.pa, "type"))))) && R.bool(c.f.erc_pay(R.slot($, "pa"), 40, 30))))) {
        R.child(R.child(R.child(R.slot($, "pd"), "clbpara"), "animal_debuff"), 1).value = R.copy(c.f.min(5, R.add((R.lookup(R.lookup(R.lookup($.pd, "clbpara", true), "animal_debuff", true), 1, true) ?? 0), 1)));
      }
      if (R.bool((R.bool(c.f.erc_has($.pa, "npc_magicbee")) && R.bool(c.f.erc_pay(R.slot($, "pa"), 20, 25))))) {
        c.f["revattr\\get_inf_rev"](R.slot($, "pd"), "p");
      }
      if (R.bool((R.bool((R.bool(c.f.erc_has($.pa, "npc_foxfire")) && R.bool(!R.bool(R.lookup($.pa, "type"))))) && R.bool(c.f.erc_pay(R.slot($, "pa"), 30, 30))))) {
        R.child(R.child(R.child(R.slot($, "pd"), "clbpara"), "animal_debuff"), 4).value = R.copy(c.f.min(4, R.add((R.lookup(R.lookup(R.lookup($.pd, "clbpara", true), "animal_debuff", true), 4, true) ?? 0), 1)));
        R.child(R.child(R.slot($, "pd"), "clbpara"), "foxfire_step").value = 3;
      }
      if (R.bool((R.bool((R.bool(c.f.erc_has($.pa, "npc_gnaw")) && R.bool((R.cmp((R.lookup(R.lookup($.pd, "clbpara", true), "gnaw_hits", true) ?? 0), c.f.erc_config("gnaw_limit", 6)) < 0)))) && R.bool(c.f.erc_pay(R.slot($, "pa"), 50, (R.bool(!R.bool(!R.bool(R.lookup($.pa, "type")))) ? 100 : 25)))))) {
        c.f.erc_damage_equipment(R.slot($, "pd"), (R.bool(!R.bool(!R.bool(R.lookup($.pa, "type")))) ? 5 : 2), false);
        R.child(R.child(R.slot($, "pd"), "clbpara"), "gnaw_hits").value = R.add((R.lookup(R.lookup($.pd, "clbpara", true), "gnaw_hits", true) ?? 0), 1);
        if (R.bool((R.bool(!R.bool(!R.bool(R.lookup($.pa, "type")))) && R.bool(!R.bool(R.lookup($.pd, "type")))))) {
          R.modify(R.slot($,"log"),".",'<span class="yellow">'+R.str(event("ercWrench",{actor:R.at($.pa,"name")}))+'</span>'+"<br>");
        }
      }
      if (R.bool(c.f.severe_curse($.pd, "betrayal"))) {
        R.child(R.child(R.slot($, "pa"), "clbpara"), "betrayal_stacks").value = R.copy(c.f.min(10, R.add((R.lookup(R.lookup($.pa, "clbpara", true), "betrayal_stacks", true) ?? 0), 1)));
      }
      if (R.bool((R.bool(c.f.severe_curse($.pa, "beast")) && R.bool((R.cmp(c.f.diceroll(99), 25) < 0))))) {
        c.f.severe_apply(R.slot($, "pd"), "frenzy");
      }
      if (R.bool((R.bool(c.f.erc_has($.pd, "npc_weak_analysis")) && R.bool(!R.eq((R.lookup(R.lookup(R.lookup($.pd, "clbpara", true), "analysis", true), "target", true) ?? 0), R.at($.pa, "pid")))))) {
        R.child(R.child(R.child(R.slot($, "pd"), "clbpara"), "analysis"), "stacks").value = R.int(c.f.floor(R.arithmetic((R.lookup(R.lookup(R.lookup($.pd, "clbpara", true), "analysis", true), "stacks", true) ?? 0), "/", 2)));
      }
      if (R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.pd, "clbpara", true), "shadow_chain"))))) {
        R.remove(R.at($.pd, "clbpara"), "shadow_chain");
      }
      if (R.bool((R.bool((R.bool((R.bool(c.f.erc_has($.pa, "npc_stage_mine")) || R.bool((R.bool(R.eq(R.int((R.lookup($.pa, "type", true) ?? 0)), 19)) && R.bool(R.eq((R.lookup($.pa, "name", true) ?? ""), "⟦n00033⟧", true)))))) || R.bool(c.f.erc_has($.pa, "npc_white_phosphorus")))) && R.bool((R.cmp(c.f.diceroll(99), 25) < 0))))) {
        c.f.severe_apply(R.slot($, "pd"), "lower");
      }
      return null;
    } finally { R.release($); }
  });
  c.declare("erc_damage_equipment", function rule_erc_damage_equipment(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data","amount","weapon"], [0]);
    try {
      if (R.bool((R.bool($.weapon) && R.bool(!R.bool(!R.bool(R.lookup($.data, "weps"))))))) {
        c.f.weapon_loss(R.slot($, "data"), $.amount, 1);
      }
      $.slots = R.record();
      const _loop16Source = R.list(["arb", "arh", "ara", "arf"]);
      _loop16: for (const _loop16Key of R.keys(_loop16Source)) {
        c.tick();
        $.slot = R.copy(_loop16Source[_loop16Key]);
        if (R.bool(!R.bool(!R.bool(R.lookup($.data, (R.str($.slot) + R.str("s"))))))) {
          R.child(R.slot($, "slots")).value = R.copy($.slot);
        }
      }
      if (R.bool($.slots)) {
        c.f.armor_hurt(R.slot($, "data"), R.at($.slots, c.f.array_rand($.slots)), $.amount);
      }
      return null;
    } finally { R.release($); }
  });
  c.declare("erc_after_damage", function rule_erc_after_damage(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["attacker","victim"], [0,1]);
    try {
      R.alias(R.slot($, "now"), R.slot(c.globals, "now"));
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
      R.alias(R.slot($, "tablepre"), R.slot(c.globals, "tablepre"));
      if (R.bool((R.bool((R.bool(!R.bool(c.f.severe_enabled())) || R.bool((R.cmp(R.at($.victim, "hp"), 0) <= 0)))) || R.bool((R.cmp((R.lookup($.attacker, "final_damage", true) ?? 0), 0) <= 0))))) {
        return false;
      }
      if (R.bool((R.bool((R.bool((R.bool(c.f.erc_has($.victim, "npc_pawn_evolve")) && R.bool(!R.bool(!R.bool(R.lookup($.victim, "type")))))) && R.bool(!R.bool(R.lookup(R.lookup($.victim, "clbpara", true), "pawn_evolved"))))) && R.bool((R.cmp(R.at($.victim, "hp"), R.arithmetic(R.at($.victim, "mhp"), "/", 2)) <= 0))))) {
        R.child(R.child(R.slot($, "victim"), "clbpara"), "pawn_evolved").value = 1;
        R.child(R.slot($, "victim"), "mhp").value = 32000;
        R.child(R.slot($, "victim"), "hp").value = R.copy(c.f.min(32000, R.add(R.at($.victim, "hp"), 12000)));
        R.child(R.slot($, "victim"), "att").value = 7000;
        R.child(R.slot($, "victim"), "def").value = 2600;
        R.modify(R.slot($, "log"), ".", "⟪019976⟫<br>");
      }
      if (R.bool((R.bool((R.bool(c.f.erc_has($.victim, "npc_stage_mine")) || R.bool(c.f.erc_has($.victim, "npc_white_phosphorus")))) && R.bool(!R.bool(!R.bool(R.lookup($.victim, "type"))))))) {
        c.f.erc_mine(R.slot($, "victim"), $.attacker);
      }
      if (R.bool((R.bool((R.bool(R.eq(R.int((R.lookup($.victim, "type", true) ?? 0)), 34, true)) && R.bool(R.eq((R.lookup(R.lookup($.victim, "clbpara", true), "er_sub", true) ?? (-R.num(1))), 6)))) && R.bool((R.cmp(c.f.diceroll(99), 25) < 0))))) {
        $.count = R.int($.db.result($.db.query(("SELECT COUNT(*) FROM " + R.str($.tablepre) + "players WHERE type=34 AND name='⟦n00084⟧' AND hp>0")), 0));
        if (R.bool((R.cmp($.count, 3) < 0))) {
          c.f.addnpc(34, 8, 1, 0, R.dict([
            "pls", R.copy(R.at($.victim, "pls")),
            "pgroup", R.copy(R.at($.victim, "pgroup")),
            "horizon", R.copy(R.at($.victim, "horizon")),
            "clbpara", R.dict(["er_sub", 8, "er_role", "illusion", "er_summoner", R.int(R.at($.victim, "pid"))])
          ]));
          R.modify(R.slot($, "log"), ".", "⟪019977⟫<br>");
        }
      }
      if (R.bool((R.bool(R.eq(R.int((R.lookup($.victim, "type", true) ?? 0)), 19)) && R.bool(R.eq((R.lookup($.victim, "name", true) ?? ""), "⟦n00032⟧"))))) {
        $.places = R.copy(c.f.get_safe_plslist());
        $.places = R.copy(c.f.array_values(c.f.array_diff($.places, R.list([R.copy(R.at($.victim, "pls"))]))));
        if (R.bool($.places)) {
          R.child(R.slot($, "victim"), "pls").value = R.copy(R.at($.places, c.f.array_rand($.places)));
          R.child(R.slot($, "victim"), "erc_retreat").value = 1;
          c.f.addnews($.now, "hongmu_retreat", R.at($.victim, "name"), R.at($.victim, "pls"));
          return true;
        }
      }
      return false;
      return null;
    } finally { R.release($); }
  });
  c.declare("erc_mine", function rule_erc_mine(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["source","target","random_only"], [0]);
    if (_args.length <= 2) $.random_only = false;
    try {
      R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
      R.alias(R.slot($, "tablepre"), R.slot(c.globals, "tablepre"));
      R.alias(R.slot($, "now"), R.slot(c.globals, "now"));
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      $.white = R.copy(c.f.erc_has($.source, "npc_white_phosphorus"));
      $.places = R.copy((R.bool(R.eq(R.int((R.lookup($.source, "pgroup", true) ?? 0)), 3)) ? c.f.range(120, 129) : c.f.get_safe_plslist()));
      $.location = R.copy(R.at($.source, "pls"));
      if (R.bool((R.bool($.random_only) || R.bool((R.bool(!R.bool($.white)) && R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.source, "clbpara", true), "pawn_evolved"))))))))) {
        $.location = R.copy(R.at($.places, c.f.array_rand($.places)));
      }
      $.damage = R.copy(c.f.max(500, R.int(c.f.round((R.num(R.at($.target, "mhp")) * R.num(.12))))));
      $.db.array_insert((R.str($.tablepre) + R.str("maptrap")), R.dict([
        "itm", R.copy((R.bool($.white) ? "⟦i03267⟧" : "⟦i00421⟧")),
        "itmk", "TO",
        "itme", R.copy($.damage),
        "itms", 1,
        "itmsk", R.str(R.at($.source, "pid")),
        "pls", R.copy($.location),
        "itmpara", R.copy((R.bool($.white) ? c.f.json_encode(R.dict(["ai93_inf", "u", "phosphorus", 1])) : ""))
      ]));
      if (R.bool(!R.bool($.random_only))) {
        if (R.bool($.white)) {
          R.modify(R.slot($, "log"), ".", "<span class=\"red\">⟪019979⟫</span><br>");
        } else {
          R.modify(R.slot($, "log"), ".", "<span class=\"yellow\">⟪019980⟫</span><br>");
        }
      }
      c.f.addnews($.now, "yinchui_bomb", R.at($.source, "name"), $.location);
      return null;
    } finally { R.release($); }
  });
  c.declare("erc_revive", function rule_erc_revive(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data"], [0]);
    try {
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      R.alias(R.slot($, "now"), R.slot(c.globals, "now"));
      if (R.bool((R.bool(!R.bool(c.f.severe_enabled())) || R.bool((R.cmp(R.at($.data, "hp"), 0) > 0))))) {
        return false;
      }
      if (R.bool(c.f.erc_is_kiko_boss($.data))) {
        return false;
      }
      if (R.bool((R.bool(c.f.erc_has($.data, "npc_lifecat")) && R.bool(!R.bool(R.lookup(R.lookup($.data, "clbpara", true), "lifecat_used")))))) {
        R.child(R.child(R.slot($, "data"), "clbpara"), "lifecat_used").value = 1;
        R.child(R.slot($, "data"), "hp").value = 1;
        R.child(R.slot($, "data"), "state").value = 0;
        R.modify(R.slot($, "log"), ".", "⟪019981⟫<br>");
        c.f.severe_revival(R.slot($, "data"));
        return true;
      }
      $.charge = R.int((R.lookup(R.lookup($.data, "clbpara", true), "luck_charge", true) ?? 0));
      if (R.bool((R.bool((R.bool((R.bool(c.f.erc_has($.data, "npc_luck_charge")) || R.bool(c.f.erc_has($.data, "npc_lucky_escape")))) && R.bool((R.cmp($.charge, 0) > 0)))) && R.bool((R.cmp(c.f.diceroll(99), $.charge) < 0))))) {
        R.child(R.child(R.slot($, "data"), "clbpara"), "luck_charge").value = R.copy(c.f.max(0, (R.num($.charge) - R.num(c.f.erc_config("luck_consume", 60)))));
        R.child(R.slot($, "data"), "hp").value = R.copy(c.f.max(1, R.int(c.f.round((R.num(R.at($.data, "mhp")) * R.num(.05))))));
        R.child(R.slot($, "data"), "state").value = 0;
        if (R.bool((R.bool(!R.bool(!R.bool(R.lookup($.data, "type")))) && R.bool(R.eq(R.int(R.at($.data, "type")), 35, true))))) {
          if (R.bool(R.eq((R.lookup($.data, "name", true) ?? ""), "⟦n00085⟧", true))) {
            R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪019982⟫</span><br>");
          } else {
            R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪019983⟫</span><br>");
          }
          c.f.addnews($.now, "erc_luck_revive", R.at($.data, "name"));
        } else {
          R.modify(R.slot($, "log"), ".", "⟪019984⟫<br>");
          if (R.bool(!R.bool(R.lookup($.data, "type")))) {
            c.f.addnews($.now, "erc_luck_revive", R.at($.data, "name"));
          }
        }
        c.f.severe_revival(R.slot($, "data"));
        return true;
      }
      return false;
      return null;
    } finally { R.release($); }
  });
  c.declare("erc_slot_item", function rule_erc_slot_item(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data","slot"]);
    $.i = R.copy((R.bool(R.eq(c.f.substr($.slot, 0, 3), "itm")) ? c.f.substr($.slot, 3) : null));
    $.out = R.record();
    const _loop17Source = R.dict(["itm", "", "itmk", "k", "itme", "e", "itms", "s", "itmsk", "sk", "itmpara", "para"]);
    _loop17: for (const _loop17Key of R.keys(_loop17Source)) {
      c.tick();
      $.key = _loop17Key;
      $.suffix = R.copy(_loop17Source[_loop17Key]);
      R.child(R.slot($, "out"), $.key).value = R.copy((R.lookup($.data, (R.bool(!R.eq($.i, null, true)) ? (R.str($.key) + R.str($.i)) : (R.str($.slot) + R.str($.suffix))), true) ?? (R.bool((R.bool(R.eq($.key, "itme")) || R.bool(R.eq($.key, "itms")))) ? 0 : "")));
    }
    return $.out;
    return null;
  });
  c.declare("erc_arsenal_swap", function rule_erc_arsenal_swap(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data","enemy"], [0,1]);
    try {
      R.alias(R.slot($, "ex_dmg_def"), R.slot(c.globals, "ex_dmg_def"));
      if (R.bool((R.cmp(c.f.diceroll(99), 50) <= 0))) {
        return null;
      }
      $.defenses = R.copy(c.f.array_merge(c.f["revattr\\get_equip_ex_array"](R.slot($, "enemy")), c.f["revattr\\get_wep_ex_array"](R.slot($, "enemy"))));
      $.choices = R.record();
      $.best = (-R.num(999));
      _loop18: for (($.i = 1); R.bool(((R.cmp($.i, 6) <= 0))); R.increment(R.slot($, "i"), 1, true)) {
        c.tick();
        $.item = R.copy(c.f.erc_slot_item($.data, (R.str("itm") + R.str($.i))));
        if (R.bool((R.bool(!R.bool(R.lookup($.item, "itms"))) || R.bool(!R.eq(c.f.strpos(R.at($.item, "itmk"), "W"), 0, true))))) {
          continue _loop18;
        }
        $.kind = R.copy(c.f.substr(R.at($.item, "itmk"), 1, 1));
        $.score = R.copy((R.bool(c.f.in_array($.kind, $.defenses, true)) ? (-R.num(2)) : 1));
        const _loop19Source = $.ex_dmg_def;
        _loop19: for (const _loop19Key of R.keys(_loop19Source)) {
          c.tick();
          $.key = _loop19Key;
          $.resist = R.copy(_loop19Source[_loop19Key]);
          if (R.bool(!R.eq(c.f.strpos(R.at($.item, "itmsk"), $.key), false, true))) {
            R.modify(R.slot($, "score"), "+", (R.bool(c.f.in_array($.resist, $.defenses, true)) ? (-R.num(1)) : 2));
          }
        }
        if (R.bool((R.cmp($.score, $.best) > 0))) {
          $.best = R.copy($.score);
          $.choices = R.list([R.copy($.i)]);
        } else if (R.bool(R.eq($.score, $.best))) {
          R.child(R.slot($, "choices")).value = R.copy($.i);
        }
      }
      if (R.bool(!R.bool($.choices))) {
        return null;
      }
      $.slot = (R.str("itm") + R.str(R.at($.choices, c.f.array_rand($.choices))));
      $.old = R.copy(c.f.erc_slot_item($.data, "wep"));
      $.next = R.copy(c.f.erc_slot_item($.data, $.slot));
      c.f.erc_write_slot(R.slot($, "data"), "wep", $.next);
      c.f.erc_write_slot(R.slot($, "data"), $.slot, $.old);
      if (R.bool(c.f.function_exists("process_set_item_effects"))) {
        c.f.process_set_item_effects(R.slot($, "data"));
      }
      R.child(R.slot($, "data"), "weppara").value = R.copy(c.f.get_itmpara(R.at($.data, "weppara")));
      c.f["revattr\\get_wep_kind"](R.slot($, "data"));
      R.child(R.slot($, "data"), "wep_range").value = R.copy(c.f["revattr\\get_wep_range"](R.slot($, "data")));
      R.child(R.slot($, "data"), "wep_skill").value = R.copy(c.f["revattr\\get_wep_skill"](R.slot($, "data")));
      R.child(R.slot($, "data"), "wep_name").value = R.copy(R.at($.data, "wep"));
      R.child(R.slot($, "data"), "change_wep_log").value = (R.str((R.str("⟪019985⟫<span class=\"yellow\">") + R.str(R.at($.data, "wep")))) + R.str("</span>。<br>"));
      return null;
    } finally { R.release($); }
  });
  c.declare("erc_write_slot", function rule_erc_write_slot(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data","slot","item"], [0]);
    try {
      $.i = R.copy((R.bool(R.eq(c.f.substr($.slot, 0, 3), "itm")) ? c.f.substr($.slot, 3) : null));
      const _loop20Source = R.dict(["itm", "", "itmk", "k", "itme", "e", "itms", "s", "itmsk", "sk", "itmpara", "para"]);
      _loop20: for (const _loop20Key of R.keys(_loop20Source)) {
        c.tick();
        $.key = _loop20Key;
        $.suffix = R.copy(_loop20Source[_loop20Key]);
        R.child(R.slot($, "data"), (R.bool(!R.eq($.i, null, true)) ? (R.str($.key) + R.str($.i)) : (R.str($.slot) + R.str($.suffix)))).value = R.copy((R.lookup($.item, $.key, true) ?? (R.bool((R.bool(R.eq($.key, "itme")) || R.bool(R.eq($.key, "itms")))) ? 0 : "")));
      }
      return null;
    } finally { R.release($); }
  });
  c.declare("erc_steal", function rule_erc_steal(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["thief","target"], [0,1]);
    try {
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      if (R.bool(!R.bool(!R.bool(R.lookup($.target, "type"))))) {
        return null;
      }
      $.store = R.copy((R.lookup(R.lookup($.thief, "clbpara", true), "dimension_store", true) ?? R.record()));
      $.owned = 0;
      const _loop21Source = $.store;
      _loop21: for (const _loop21Key of R.keys(_loop21Source)) {
        c.tick();
        $.entry = R.copy(_loop21Source[_loop21Key]);
        if (R.bool(R.eq(R.at($.entry, "owner"), R.at($.target, "pid")))) {
          R.increment(R.slot($, "owned"), 1, true);
        }
      }
      if (R.bool((R.bool((R.cmp(c.f.count($.store), 6) >= 0)) || R.bool((R.cmp($.owned, 3) >= 0))))) {
        return null;
      }
      $.slots = R.record();
      const _loop22Source = R.list(["wep", "arb", "arh", "ara", "arf", "art", "itm1", "itm2", "itm3", "itm4", "itm5", "itm6"]);
      _loop22: for (const _loop22Key of R.keys(_loop22Source)) {
        c.tick();
        $.slot = R.copy(_loop22Source[_loop22Key]);
        $.item = R.copy(c.f.erc_slot_item($.target, $.slot));
        if (R.bool((R.bool(!R.bool(R.lookup($.item, "itms"))) || R.bool(!R.bool(R.lookup($.item, "itm")))))) {
          continue _loop22;
        }
        if (R.bool((R.bool(R.eq($.slot, "arb")) && R.bool(R.eq(R.int((R.lookup($.target, "race", true) ?? 0)), 2))))) {
          continue _loop22;
        }
        if (R.bool((R.bool(R.eq(c.f.strpos(R.at($.item, "itmk"), "Q"), 0, true)) || R.bool(!R.bool(!R.bool(R.lookup(c.f.get_itmpara(R.at($.item, "itmpara")), "quest"))))))) {
          continue _loop22;
        }
        R.child(R.slot($, "slots")).value = R.copy($.slot);
      }
      if (R.bool(!R.bool($.slots))) {
        return null;
      }
      $.slot = R.copy(R.at($.slots, c.f.array_rand($.slots)));
      $.item = R.copy(c.f.erc_slot_item($.target, $.slot));
      R.child(R.slot($, "store")).value = R.dict(["owner", R.copy(R.at($.target, "pid")), "item", R.copy($.item)]);
      R.child(R.child(R.slot($, "thief"), "clbpara"), "dimension_store").value = R.copy($.store);
      c.f.erc_write_slot(R.slot($, "target"), $.slot, R.record());
      if (R.bool(R.eq($.slot, "wep"))) {
        R.child(R.slot($, "target"), "wep").value = "⟦i00428⟧";
        R.child(R.slot($, "target"), "wepk").value = "WN";
        R.child(R.slot($, "target"), "weps").value = R.copy(R.at(c.globals, "nosta"));
      }
      R.child(R.child(R.slot($, "target"), "clbpara"), "dimension_mark").value = R.copy(R.at($.thief, "pid"));
      if (R.bool(R.eq(c.f.strpos(R.at($.item, "itmk"), "W"), 0, true))) {
        c.f.erc_write_slot(R.slot($, "thief"), "wep", $.item);
        R.child(R.child(R.slot($, "thief"), "clbpara"), "dimension_equipped").value = "wep";
      } else if (R.bool(c.f.preg_match("/^D([BHAF])/", R.at($.item, "itmk"), R.slot($, "m")))) {
        $.dest = R.copy(R.at(R.dict(["B", "arb", "H", "arh", "A", "ara", "F", "arf"]), R.at($.m, 1)));
        c.f.erc_write_slot(R.slot($, "thief"), $.dest, $.item);
        R.child(R.child(R.slot($, "thief"), "clbpara"), (R.str("dimension_equipped_") + R.str($.dest))).value = 1;
      } else if (R.bool(c.f.preg_match("/^H[HB]/", R.at($.item, "itmk")))) {
        R.child(R.slot($, "thief"), "hp").value = R.copy(c.f.min(R.at($.thief, "mhp"), R.add(R.at($.thief, "hp"), R.int(R.at($.item, "itme")))));
      }
      if (R.bool(c.f.function_exists("revattr\\get_wep_kind"))) {
        c.f["revattr\\get_wep_kind"](R.slot($, "thief"));
        R.child(R.slot($, "thief"), "wep_range").value = R.copy(c.f["revattr\\get_wep_range"](R.slot($, "thief")));
        R.child(R.slot($, "thief"), "wep_skill").value = R.copy(c.f["revattr\\get_wep_skill"](R.slot($, "thief")));
        R.child(R.slot($, "thief"), "wep_name").value = R.copy(R.at($.thief, "wep"));
      }
      R.modify(R.slot($,"log"),".",'<span class="purple">'+R.str(event("ercSteal",{item:R.at($.item,"itm")}))+'</span>'+"<br>");
      return null;
    } finally { R.release($); }
  });
  c.declare("erc_return_stolen", function rule_erc_return_stolen(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["victim","killer"], [0,1]);
    try {
      R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
      R.alias(R.slot($, "tablepre"), R.slot(c.globals, "tablepre"));
      $.store = R.copy((R.lookup(R.lookup($.victim, "clbpara", true), "dimension_store", true) ?? R.record()));
      if (R.bool(!R.bool($.store))) {
        return null;
      }
      $.owners = R.record();
      const _loop23Source = $.store;
      _loop23: for (const _loop23Key of R.keys(_loop23Source)) {
        c.tick();
        $.entry = R.copy(_loop23Source[_loop23Key]);
        $.pid = R.int(R.at($.entry, "owner")); if (["WN","DN"].includes(R.at(R.at($.entry,"item"),"itmk"))) continue;
        if (R.bool(R.eq($.pid, R.int(R.at($.killer, "pid"))))) {
          R.alias(R.slot($, "owner"), R.slot($, "killer"));
        } else {
          if (R.bool(!R.bool((R.lookup($.owners, $.pid) != null)))) {
            R.child(R.slot($, "owners"), $.pid).value = R.copy(c.f.fetch_playerdata_by_pid($.pid));
          }
          R.alias(R.slot($, "owner"), R.child(R.slot($, "owners"), $.pid));
        }
        if (R.bool(!R.bool($.owner))) {
          R.remove($, "owner");
          continue _loop23;
        }
        $.slot = "";
        if (R.bool((R.cmp(R.at($.owner, "hp"), 0) > 0))) {
          _loop24: for (($.i = 1); R.bool(((R.cmp($.i, 6) <= 0))); R.increment(R.slot($, "i"), 1, true)) {
            c.tick();
            if (R.bool(!R.bool(R.lookup($.owner, (R.str("itms") + R.str($.i)))))) {
              $.slot = (R.str("itm") + R.str($.i));
              break _loop24;
            }
          }
        }
        if (R.bool($.slot)) {
          c.f.erc_write_slot(R.slot($, "owner"), $.slot, R.at($.entry, "item"));
        } else {
          $.item = R.copy(R.at($.entry, "item"));
          R.child(R.slot($, "item"), "pls").value = R.int(R.at($.owner, "pls"));
          if (R.bool(c.f.is_array(R.at($.item, "itmpara")))) {
            R.child(R.slot($, "item"), "itmpara").value = R.copy(c.f.json_encode(R.at($.item, "itmpara")));
          }
          $.db.array_insert((R.str($.tablepre) + R.str("mapitem")), $.item);
        }
        R.remove($, "owner");
      }
      const _loop25Source = $.owners;
      _loop25: for (const _loop25Key of R.keys(_loop25Source)) {
        c.tick();
        $.owner = R.copy(_loop25Source[_loop25Key]);
        if (R.bool($.owner)) {
          c.f.player_save($.owner);
        }
      }
      const _loop26Source = R.list(["wep", "arb", "arh", "ara", "arf"]);
      _loop26: for (const _loop26Key of R.keys(_loop26Source)) {
        c.tick();
        $.slot = R.copy(_loop26Source[_loop26Key]);
        if (R.bool((R.bool(R.eq((R.lookup(R.lookup($.victim, "clbpara", true), "dimension_equipped", true) ?? ""), $.slot)) || R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.victim, "clbpara", true), (R.str("dimension_equipped_") + R.str($.slot))))))))) {
          c.f.erc_write_slot(R.slot($, "victim"), $.slot, R.record());
        }
      }
      R.remove(R.at($.victim, "clbpara"), "dimension_store");
      return null;
    } finally { R.release($); }
  });
  c.declare("erc_final_death", function rule_erc_final_death(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["killer","victim"], [0,1]);
    try {
      R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
      R.alias(R.slot($, "tablepre"), R.slot(c.globals, "tablepre"));
      R.child(R.slot($, "victim"), "clbpara").value = R.copy(c.f.severe_para($.victim));
      R.child(R.slot($, "killer"), "clbpara").value = R.copy(c.f.severe_para($.killer));
      if (R.bool((R.bool(!R.bool(c.f.severe_enabled())) || R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.victim, "clbpara", true), "erc_death_done"))))))) {
        return null;
      }
      R.child(R.child(R.slot($, "victim"), "clbpara"), "erc_death_done").value = 1;
      if (R.bool((R.bool(R.eq(R.int((R.lookup($.victim, "type", true) ?? 0)), 34, true)) && R.bool(R.eq((R.lookup(R.lookup($.victim, "clbpara", true), "er_sub", true) ?? (-R.num(1))), 8))))) {
        const _loop27Source = R.list(["wep", "arb", "arh", "ara", "arf", "art", "itm1", "itm2", "itm3", "itm4", "itm5", "itm6"]);
        _loop27: for (const _loop27Key of R.keys(_loop27Source)) {
          c.tick();
          $.slot = R.copy(_loop27Source[_loop27Key]);
          c.f.erc_write_slot(R.slot($, "victim"), $.slot, R.record());
        }
        R.child(R.slot($, "victim"), "money").value = 0;
      }
      if (R.bool(c.f.severe_curse($.victim, "revenge"))) {
        const _loop28Source = R.list(["att", "def", "wp", "wk", "wc", "wg", "wd", "wf", "wb"]);
        _loop28: for (const _loop28Key of R.keys(_loop28Source)) {
          c.tick();
          $.key = R.copy(_loop28Source[_loop28Key]);
          if (R.bool((R.lookup($.killer, $.key) != null))) {
            R.child(R.slot($, "killer"), $.key).value = R.copy(c.f.max(0, R.int(c.f.floor((R.num(R.at($.killer, $.key)) * R.num((R.num(1) - R.num(R.arithmetic(c.f.rand(1, 10), "/", 100)))))))));
          }
        }
        if (R.bool(!R.bool(R.lookup($.killer, "type")))) {
          R.modify(R.child(R.temp(c.globals), "log"), ".", "<span class=\"purple\">⟪019988⟫</span><br>");
        }
      }
      if (R.bool((R.bool(c.f.severe_curse($.victim, "legbreak")) && R.bool(!R.bool(R.lookup($.killer, "type")))))) {
        R.modify(R.child(R.temp(c.globals), "log"), ".", "<span class=\"purple\">⟪019989⟫</span><br>");
        c.f.severe_apply(R.slot($, "killer"), "lower");
      }
      if (R.bool(R.eq(R.int((R.lookup($.victim, "type", true) ?? 0)), 37))) {
        $.skills = R.copy(c.f.erc_animal_skills());
        $.skill = R.copy((R.lookup($.skills, (R.lookup(R.lookup($.victim, "clbpara", true), "er_sub", true) ?? (-R.num(1))), true) ?? ""));
        if (R.bool($.skill)) {
          $.stripped_any = false;
          $.result = R.copy($.db.query(("SELECT * FROM " + R.str($.tablepre) + "players WHERE type=35 AND hp>0")));
          _loop29: while (R.bool(($.boss = R.copy($.db.fetch_array($.result))))) {
            c.tick();
            R.child(R.slot($, "boss"), "clbpara").value = R.copy(c.f.severe_para($.boss));
            R.child(R.child(R.slot($, "boss"), "clbpara"), "skill").value = R.copy(c.f.array_values(c.f.array_diff((R.lookup(R.lookup($.boss, "clbpara", true), "skill", true) ?? R.record()), R.list([R.copy($.skill)]))));
            c.f.player_save($.boss);
            $.stripped_any = true;
          }
          $.sk_label = R.copy(c.f.erc_animal_skill_label($.skill));
          if (R.bool($.stripped_any)) {
            R.modify(R.child(R.temp(c.globals),"log"),".",'<span class="lime">'+R.str(event("ercFormation",{actor:R.at($.victim,"name"),skill:$.sk_label}))+'</span>'+"<br>");
          }
          if (R.bool(!R.bool(R.lookup(R.lookup($.victim, "clbpara", true), "kiko_wander_defeat")))) {
            c.f.addnews((R.lookup(c.globals, "now", true) ?? c.f.time()), "animal_strip", (R.lookup($.killer, "name", true) ?? "⟪010362⟫"), R.at($.victim, "name"), $.sk_label);
          }
        }
      }
      if (R.bool(c.f.erc_has($.victim, "npc_dimension_theft"))) {
        c.f.erc_return_stolen(R.slot($, "victim"), R.slot($, "killer"));
      }
      $.kill_sp = R.copy((R.bool(c.f.function_exists("talent_bonus")) ? c.f.talent_bonus($.killer, "kill_sp") : 0));
      if (R.bool((R.bool((R.bool($.kill_sp) && R.bool(!R.bool(!R.bool(R.lookup($.victim, "type")))))) && R.bool((R.cmp(R.at($.killer, "hp"), 0) > 0))))) {
        $.before_sp = R.copy(R.at($.killer, "sp"));
        R.child(R.slot($, "killer"), "sp").value = R.copy(c.f.min(R.at($.killer, "msp"), R.add(R.at($.killer, "sp"), R.int(c.f.round(R.arithmetic((R.num(R.at($.killer, "msp")) * R.num($.kill_sp)), "/", 100))))));
        c.f.erc_cap_sp(R.slot($, "killer"));
        if (R.bool((R.cmp(R.at($.killer, "sp"), $.before_sp) > 0))) {
          R.modify(R.child(R.temp(c.globals),"log"),".",'<span class="lime">'+R.str(event("ercWind",{sp:R.num(R.at($.killer,"sp"))-R.num($.before_sp)}))+'</span>'+"<br>");
        }
      }
      if (R.bool((R.bool((R.bool(!R.bool(R.lookup($.killer, "type"))) && R.bool(c.f.erc_has($.killer, "npc_dimension_theft")))) && R.bool(c.f.erc_pay(R.slot($, "killer"), 40, 35))))) {
        $.empty = "";
        _loop30: for (($.i = 1); R.bool(((R.cmp($.i, 6) <= 0))); R.increment(R.slot($, "i"), 1, true)) {
          c.tick();
          if (R.bool(!R.bool(R.lookup($.killer, (R.str("itms") + R.str($.i)))))) {
            $.empty = (R.str("itm") + R.str($.i));
            break _loop30;
          }
        }
        $.slots = R.record();
        const _loop31Source = R.list(["wep", "arb", "arh", "ara", "arf", "art", "itm1", "itm2", "itm3", "itm4", "itm5", "itm6"]);
        _loop31: for (const _loop31Key of R.keys(_loop31Source)) {
          c.tick();
          $.slot = R.copy(_loop31Source[_loop31Key]);
          $.item = R.copy(c.f.erc_slot_item($.victim, $.slot)); if (["WN","DN"].includes(R.at($.item,"itmk"))) continue;
          if (R.bool((R.bool((R.bool((R.bool((R.bool(!R.bool(!R.bool(R.lookup($.item, "itms")))) && R.bool(!R.bool(!R.bool(R.lookup($.item, "itm")))))) && R.bool(!R.bool(c.f.preg_match("/^(Q|ZB)/", R.at($.item, "itmk")))))) && R.bool(!R.bool(R.lookup(c.f.get_itmpara(R.at($.item, "itmpara")), "quest"))))) && R.bool(!R.bool((R.bool(R.eq($.slot, "arb")) && R.bool(R.eq(R.int((R.lookup($.victim, "race", true) ?? 0)), 2)))))))) {
            R.child(R.slot($, "slots")).value = R.copy($.slot);
          }
        }
        if (R.bool((R.bool($.empty) && R.bool($.slots)))) {
          $.slot = R.copy(R.at($.slots, c.f.array_rand($.slots)));
          c.f.erc_write_slot(R.slot($, "killer"), $.empty, c.f.erc_slot_item($.victim, $.slot));
          c.f.erc_write_slot(R.slot($, "victim"), $.slot, R.record());
          R.modify(R.child(R.temp(c.globals), "log"), ".", "⟪019994⟫<br>");
        }
      }
      if (R.bool((R.bool(c.f.function_exists("ending_routes_npc_dead")) && R.bool(!R.bool(!R.bool(R.lookup($.victim, "type"))))))) {
        c.f.ending_routes_npc_dead(R.slot($, "victim"), R.slot($, "killer"));
      }
      return null;
    } finally { R.release($); }
  });
  c.declare("erc_finish", function rule_erc_finish(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data","enemy"], [0,1]);
    try {
      R.alias(R.slot($, "now"), R.slot(c.globals, "now"));
      R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
      R.alias(R.slot($, "tablepre"), R.slot(c.globals, "tablepre"));
      if (R.bool(!R.bool(c.f.severe_enabled()))) {
        return null;
      }
      c.f.erc_retro_end(R.slot($, "data"));
      if (R.bool((R.bool((R.bool(c.f.erc_is_kiko_boss($.data)) && R.bool((R.cmp(R.at($.data, "hp"), 0) > 0)))) && R.bool((R.cmp(R.at($.data, "hp"), R.at($.data, "mhp")) < 0))))) {
        R.child(R.slot($, "data"), "hp").value = R.copy(R.at($.data, "mhp"));
        R.remove($.data, "gg_flag");
      }
      R.remove($.data, "kiko_dodged_this_turn");
      if (R.bool((R.bool((R.bool((R.bool(!R.bool(!R.bool(R.lookup($.data, "type")))) && R.bool((R.cmp(R.at($.data, "hp"), 0) > 0)))) && R.bool(c.f.erc_has($.data, "npc_dimension_theft")))) && R.bool((R.cmp(c.f.diceroll(99), c.f.erc_config("omicron_swap", 25)) < 0))))) {
        $.group = R.int((R.lookup($.data, "pgroup", true) ?? 0));
        $.marked = R.record();
        $.result = R.copy($.db.query(("SELECT * FROM " + R.str($.tablepre) + "players WHERE type=0 AND hp>0 AND pgroup=" + R.str($.group))));
        _loop32: while (R.bool(($.person = R.copy($.db.fetch_array($.result))))) {
          c.tick();
          if (R.bool(R.eq(R.int(R.at($.person, "pid")), R.int(R.at($.enemy, "pid"))))) {
            $.person = R.copy($.enemy);
          }
          $.p = R.copy(c.f.severe_para($.person));
          if (R.bool((R.bool((R.bool(R.eq((R.lookup($.p, "dimension_mark", true) ?? 0), R.at($.data, "pid"))) && R.bool((R.cmp(R.at($.person, "hp"), 0) > 0)))) && R.bool(!R.eq(R.at($.person, "pls"), R.at($.data, "pls")))))) {
            R.child(R.slot($, "marked")).value = R.copy($.person);
          }
        }
        if (R.bool($.marked)) {
          $.person = R.copy(R.at($.marked, c.f.array_rand($.marked)));
          $.old = R.copy(R.at($.data, "pls"));
          R.child(R.slot($, "data"), "pls").value = R.copy(R.at($.person, "pls"));
          R.child(R.slot($, "person"), "pls").value = R.copy($.old);
          if (R.bool(R.eq(R.int(R.at($.person, "pid")), R.int(R.at($.enemy, "pid"))))) {
            $.enemy = R.copy($.person);
          } else {
            c.f.player_save($.person);
          }
          R.modify(R.child(R.temp(c.globals), "log"), ".", "⟪019995⟫<br>");
        }
      }
      if (R.bool((R.bool((R.bool((R.cmp(R.at($.data, "hp"), 0) > 0)) && R.bool(c.f.erc_has($.data, "npc_shadow_step")))) && R.bool(!R.bool(!R.bool(R.lookup($.data, "type"))))))) {
        $.places = R.copy((R.bool(R.eq(R.int((R.lookup($.data, "pgroup", true) ?? 0)), 3)) ? c.f.range(120, 129) : c.f.get_safe_plslist()));
        if (R.bool($.places)) {
          R.child(R.slot($, "data"), "pls").value = R.copy(R.at($.places, c.f.array_rand($.places)));
        }
      }
      if (R.bool((R.bool((R.bool((R.bool((R.cmp(R.at($.data, "hp"), 0) > 0)) && R.bool(c.f.erc_has($.data, "npc_steam_guard")))) && R.bool(!R.bool(R.lookup($.data, "type"))))) && R.bool(c.f.erc_pay(R.slot($, "data"), 30))))) {
        R.child(R.slot($, "data"), "hp").value = R.copy(c.f.min(R.at($.data, "mhp"), R.add(R.at($.data, "hp"), R.int(c.f.ceil((R.num(R.at($.data, "mhp")) * R.num(.03)))))));
      }
      if (R.bool((R.bool(!R.bool(!R.bool(R.lookup($.data, "type")))) && R.bool(c.f.erc_has($.data, "npc_bonearmor"))))) {
        R.child(R.slot($, "data"), "inf").value = "";
      }
      if (R.bool((R.bool((R.bool(!R.bool(!R.bool(R.lookup($.data, "type")))) && R.bool((R.cmp(R.at($.data, "hp"), 0) > 0)))) && R.bool(c.f.erc_has($.data, "npc_white_phosphorus"))))) {
        c.f.erc_mine(R.slot($, "data"), $.enemy, true);
      }
      c.f.erc_cap_sp(R.slot($, "data"));
      R.remove(R.at($.data, "clbpara"), "shadow_moved");
      R.remove($.data, "erc_lock");
      R.remove($.data, "erc_snipe");
      R.remove($.data, "erc_selfstrike");
      R.remove($.data, "erc_prefetched_by");
      return null;
    } finally { R.release($); }
  });
  c.declare("erc_chase", function rule_erc_chase(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["pa","pd"]);
    return (R.bool((R.bool((R.bool(c.f.erc_has($.pa, "npc_rook_chase")) || R.bool(c.f.erc_has($.pd, "npc_rook_chase")))) || R.bool(c.f.erc_has($.pa, "npc_hydraulic")))) || R.bool(c.f.erc_has($.pd, "npc_hydraulic")));
    return null;
  });
  c.declare("erc_force_chase", function rule_erc_force_chase(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["pa","pd","active"], [0,1]);
    try {
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      if (R.bool((R.bool((R.bool((R.bool((R.bool(!R.bool(c.f.erc_chase($.pa, $.pd))) || R.bool((R.cmp(R.at($.pa, "hp"), 0) <= 0)))) || R.bool((R.cmp(R.at($.pd, "hp"), 0) <= 0)))) || R.bool(!R.bool(!R.bool(R.lookup($.pa, "erc_retreat")))))) || R.bool(!R.bool(!R.bool(R.lookup($.pd, "erc_retreat"))))))) {
        return false;
      }
      $.source = R.copy((R.bool((R.bool(c.f.erc_has($.pa, "npc_rook_chase")) || R.bool(c.f.erc_has($.pa, "npc_hydraulic")))) ? "a" : "d"));
      if (R.bool(R.eq($.source, "a"))) {
        R.alias(R.slot($, "chaser"), R.slot($, "pa"));
      } else {
        R.alias(R.slot($, "chaser"), R.slot($, "pd"));
      }
      if (R.bool(!R.bool(c.f.erc_pay(R.slot($, "chaser"), 40, (R.bool(!R.bool(!R.bool(R.lookup($.chaser, "type")))) ? 100 : 35))))) {
        return false;
      }
      if (R.bool($.active)) {
        R.child(R.slot($, "pa"), "action").value = R.copy((R.bool(R.eq($.source, "a")) ? "chase" : "pchase"));
        R.child(R.slot($, "pa"), "bid").value = R.copy(R.at($.pd, "pid"));
      } else {
        R.child(R.slot($, "pd"), "action").value = R.copy((R.bool(R.eq($.source, "d")) ? "chase" : "pchase"));
        R.child(R.slot($, "pd"), "bid").value = R.copy(R.at($.pa, "pid"));
      }
      R.modify(R.slot($, "log"), ".", "⟪019996⟫<br>");
      return true;
      return null;
    } finally { R.release($); }
  });
  c.declare("erc_hide", function rule_erc_hide(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["viewer","target","rate"]);
    if (R.bool(!R.bool(c.f.severe_enabled()))) {
      return $.rate;
    }
    if (R.bool((R.bool(c.f.erc_has($.target, "npc_stealth")) && R.bool((R.cmp((R.lookup(R.lookup($.target, "clbpara", true), "stealth_reveal", true) ?? 0), (R.lookup(c.globals, "now", true) ?? 0)) <= 0))))) {
      $.rate = R.copy(c.f.max($.rate, (R.bool(!R.bool(!R.bool(R.lookup($.target, "type")))) ? 75 : 30)));
    }
    if (R.bool((R.bool((R.bool(c.f.erc_has($.target, "npc_fighting_spirit")) && R.bool((R.lookup(R.lookup($.viewer, "clbpara", true), "animal_spirit") != null)))) && R.bool((R.cmp(R.at(R.at($.viewer, "clbpara"), "animal_spirit"), 0) <= 0))))) {
      return 100;
    }
    if (R.bool(c.f.erc_has($.viewer, "npc_snow_sight"))) {
      R.modify(R.slot($, "rate"), "-", 20);
    }
    return $.rate;
    return null;
  });
  c.declare("erc_active", function rule_erc_active(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["pa","pd","rate"], [0,1]);
    try {
      if (R.bool(!R.bool(c.f.severe_enabled()))) {
        return $.rate;
      }
      R.modify(R.slot($, "rate"), "-", c.f.min(70, (R.num((R.lookup(R.lookup(R.lookup($.pa, "clbpara", true), "animal_debuff", true), 4, true) ?? 0)) * R.num((R.lookup(R.lookup($.pa, "clbpara", true), "foxfire_step", true) ?? 8)))));
      R.modify(R.slot($, "rate"), "+", c.f.min(70, (R.num((R.lookup(R.lookup(R.lookup($.pd, "clbpara", true), "animal_debuff", true), 4, true) ?? 0)) * R.num((R.lookup(R.lookup($.pd, "clbpara", true), "foxfire_step", true) ?? 8)))));
      if (R.bool(c.f.erc_has($.pa, "npc_lockhead"))) {
        R.modify(R.slot($, "rate"), "+", (R.bool(!R.bool(!R.bool(R.lookup($.pa, "type")))) ? 50 : 15));
      }
      if (R.bool(c.f.erc_has($.pd, "npc_lockhead"))) {
        R.modify(R.slot($, "rate"), "-", (R.bool(!R.bool(!R.bool(R.lookup($.pd, "type")))) ? 50 : 15));
      }
      if (R.bool((R.bool(!R.bool(!R.bool(R.lookup($.pa, "type")))) && R.bool(c.f.erc_has($.pa, "npc_hydraulic"))))) {
        R.modify(R.slot($, "rate"), "+", 20);
      }
      if (R.bool((R.bool(!R.bool(!R.bool(R.lookup($.pd, "type")))) && R.bool(c.f.erc_has($.pd, "npc_hydraulic"))))) {
        R.modify(R.slot($, "rate"), "-", 20);
      }
      if (R.bool((R.bool((R.bool((R.bool(!R.bool(R.lookup($.pa, "type"))) && R.bool(c.f.erc_has($.pa, "npc_prefetch")))) && R.bool(!R.bool(R.lookup(R.lookup(R.lookup($.pa, "clbpara", true), "prefetch_seen", true), R.at($.pd, "pid")))))) && R.bool(c.f.erc_pay(R.slot($, "pa"), 20))))) {
        R.modify(R.slot($, "rate"), "+", 10);
        R.child(R.child(R.child(R.slot($, "pa"), "clbpara"), "prefetch_seen"), R.at($.pd, "pid")).value = 1;
        if (R.bool((R.cmp(c.f.count(R.at(R.at($.pa, "clbpara"), "prefetch_seen")), 32) > 0))) {
          R.remove(R.at(R.at($.pa, "clbpara"), "prefetch_seen"), c.f.array_key_first(R.at(R.at($.pa, "clbpara"), "prefetch_seen")));
        }
      }
      if (R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.pa, "clbpara", true), "shadow_moved"))))) {
        R.modify(R.slot($, "rate"), "+", 10);
      }
      if (R.bool(c.f.erc_has($.pa, "npc_foxstep"))) {
        R.modify(R.slot($, "rate"), "+", 8);
      }
      if (R.bool(c.f.erc_has($.pd, "npc_foxstep"))) {
        R.modify(R.slot($, "rate"), "-", 8);
      }
      if (R.bool((R.bool(c.f.erc_has($.pa, "npc_electrofox")) && R.bool(c.f.erc_pay(R.slot($, "pa"), 20))))) {
        R.modify(R.slot($, "rate"), "+", 10);
      }
      if (R.bool((R.bool(c.f.erc_has($.pa, "npc_rook_chase")) && R.bool((R.bool(!R.bool(!R.bool(R.lookup($.pa, "is_chase")))) || R.bool(!R.bool(!R.bool(R.lookup($.pa, "is_dfight"))))))))) {
        R.modify(R.slot($, "rate"), "+", 10);
      }
      if (R.bool(c.f.erc_has($.pa, "npc_blood_draw"))) {
        R.modify(R.slot($, "rate"), "+", (R.num(30) * R.num((R.num(1) - R.num(R.arithmetic(R.at($.pd, "hp"), "/", c.f.max(1, R.at($.pd, "mhp"))))))));
      }
      if (R.bool(c.f.erc_has($.pd, "npc_blood_draw"))) {
        R.modify(R.slot($, "rate"), "-", (R.num(30) * R.num((R.num(1) - R.num(R.arithmetic(R.at($.pa, "hp"), "/", c.f.max(1, R.at($.pa, "mhp"))))))));
      }
      return c.f.max(4, c.f.min(96, $.rate));
      return null;
    } finally { R.release($); }
  });
  c.declare("erc_action_cost", function rule_erc_action_cost(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data","cost","is_move"]);
    if (_args.length <= 2) $.is_move = false;
    if (R.bool(!R.bool(c.f.severe_enabled()))) {
      return $.cost;
    }
    $.p = R.copy(c.f.severe_para($.data));
    R.modify(R.slot($, "cost"), "*", R.add(1, (R.num(c.f.erc_config("endurance_cost", .1)) * R.num((R.lookup(R.lookup($.p, "animal_debuff", true), 1, true) ?? 0)))));
    if (R.bool((R.bool($.is_move) && R.bool((R.cmp((R.lookup(R.lookup($.p, "animal_debuff", true), 2, true) ?? 0), 2) >= 0))))) {
      R.modify(R.slot($, "cost"), "*", 1.5);
    }
    if (R.bool((R.bool($.is_move) && R.bool(!R.bool(!R.bool(R.lookup($.p, "wire"))))))) {
      R.modify(R.slot($, "cost"), "*", R.add(1, (R.num(.3) * R.num(R.at($.p, "wire")))));
    }
    if (R.bool((R.bool($.is_move) && R.bool(c.f.erc_has($.data, "npc_groundsheep"))))) {
      R.modify(R.slot($, "cost"), "*", .8);
    }
    if (R.bool((R.bool($.is_move) && R.bool(c.f.erc_has($.data, "npc_shadow_step"))))) {
      R.modify(R.slot($, "cost"), "*", .5);
    }
    return R.int(c.f.ceil($.cost));
    return null;
  });
  c.declare("erc_can_action", function rule_erc_can_action(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data","is_move"]);
    if (_args.length <= 1) $.is_move = false;
    try {
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      if (R.bool(!R.bool(c.f.severe_enabled()))) {
        return true;
      }
      $.p = R.copy(c.f.severe_para($.data));
      if (R.bool((R.bool((R.bool(!R.bool($.is_move)) && R.bool((R.lookup($.p, "animal_spirit") != null)))) && R.bool((R.cmp(R.at($.p, "animal_spirit"), 0) <= 0))))) {
        R.modify(R.slot($, "log"), ".", "⟪019997⟫<br>");
        return false;
      }
      if (R.bool((R.cmp((R.lookup(R.lookup($.p, "animal_debuff", true), 2, true) ?? 0), 3) >= 0))) {
        R.modify(R.slot($, "log"), ".", "⟪019998⟫<br>");
        return false;
      }
      return true;
      return null;
    } finally { R.release($); }
  });
  c.declare("erc_action", function rule_erc_action(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data","is_move"], [0]);
    if (_args.length <= 1) $.is_move = false;
    try {
      R.alias(R.slot($, "gamevars"), R.slot(c.globals, "gamevars"));
      R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
      R.alias(R.slot($, "tablepre"), R.slot(c.globals, "tablepre"));
      R.alias(R.slot($, "now"), R.slot(c.globals, "now"));
      if (R.bool(!R.bool(c.f.severe_enabled()))) {
        return null;
      }
      R.child(R.slot($, "data"), "clbpara").value = R.copy(c.f.severe_para($.data));
      R.alias(R.slot($, "p"), R.child(R.slot($, "data"), "clbpara"));
      c.f.erc_cap_sp(R.slot($, "data"));
      if (R.bool((R.bool($.is_move) && R.bool(c.f.erc_has($.data, "npc_shadow_step"))))) {
        R.child(R.slot($, "p"), "shadow_moved").value = 1;
      }
      if (R.bool((R.bool((R.bool($.is_move) && R.bool(!R.bool(R.lookup($.data, "type"))))) && R.bool(c.f.erc_has($.data, "npc_afterimage"))))) {
        R.child(R.slot($, "p"), "afterimage").value = 1;
      }
      if (R.bool((R.bool(!R.bool(!R.bool(R.lookup($.p, "blood_poison")))) && R.bool(R.eq(c.f.strpos((R.lookup($.data, "inf", true) ?? ""), "p"), false, true))))) {
        R.remove($.p, "blood_poison");
      }
      if (R.bool((R.bool(c.f.erc_has($.data, "npc_cagedbird")) && R.bool(c.f.erc_pay(R.slot($, "data"), 10, 20))))) {
        R.child(R.slot($, "data"), "hp").value = R.copy(c.f.min(R.at($.data, "mhp"), R.add(R.at($.data, "hp"), c.f.max(1, R.int(c.f.round((R.num(R.at($.data, "mhp")) * R.num(.01))))))));
      }
      if (R.bool((R.bool(c.f.erc_has($.data, "npc_toolcare")) && R.bool(c.f.erc_pay(R.slot($, "data"), 10, 10))))) {
        $.slots = R.record();
        const _loop33Source = R.list(["wep", "arb", "arh", "ara", "arf"]);
        _loop33: for (const _loop33Key of R.keys(_loop33Source)) {
          c.tick();
          $.slot = R.copy(_loop33Source[_loop33Key]);
          if (R.bool((R.bool(!R.bool(!R.bool(R.lookup($.data, (R.str($.slot) + R.str("s")))))) && R.bool(!R.eq(R.at($.data, (R.str($.slot) + R.str("s"))), R.at(c.globals, "nosta")))))) {
            R.child(R.slot($, "slots")).value = R.copy($.slot);
          }
        }
        if (R.bool($.slots)) {
          R.increment(R.child(R.slot($, "data"), (R.str(R.at($.slots, c.f.array_rand($.slots))) + R.str("s"))), 1, true);
        }
      }
      if (R.bool((R.bool(!R.bool(!R.bool(R.lookup($.gamevars, "jiaotou_challenge")))) || R.bool(R.eq(R.int((R.lookup($.data, "pgroup", true) ?? 0)), 3))))) {
        $.place = R.int(R.at($.data, "pls"));
        $.group = R.int((R.lookup($.data, "pgroup", true) ?? 0));
        $.result = R.copy($.db.query(("SELECT * FROM " + R.str($.tablepre) + "players WHERE hp>0 AND pls=" + R.str($.place) + " AND pgroup=" + R.str($.group) + " AND type IN (34,39)")));
        _loop34: while (R.bool(($.npc = R.copy($.db.fetch_array($.result))))) {
          c.tick();
          R.child(R.slot($, "npc"), "clbpara").value = R.copy(c.f.severe_para($.npc));
          if (R.bool((R.bool(c.f.erc_has($.npc, "npc_interference")) || R.bool(c.f.erc_has($.npc, "npc_sequence"))))) {
            c.f.erc_interfere(R.slot($, "npc"), R.slot($, "data"));
          }
          if (R.bool((R.bool((R.bool((R.bool(R.eq(R.int(R.at($.npc, "type")), 39)) && R.bool(R.eq((R.lookup(R.lookup($.npc, "clbpara", true), "er_sub", true) ?? (-R.num(1))), 7)))) && R.bool(R.eq(R.at($.npc, "horizon"), R.at($.data, "horizon"))))) && R.bool((R.cmp(c.f.diceroll(99), 25) < 0))))) {
            R.child(R.child(R.slot($, "npc"), "clbpara"), "stealth_reveal").value = R.add($.now, 45);
            c.f.player_save($.npc);
            R.child(R.child(R.slot($, "data"), "clbpara"), "blood_poison").value = R.copy(c.f.min(4, R.add((R.lookup(R.lookup($.data, "clbpara", true), "blood_poison", true) ?? 0), 1)));
            c.f["revattr\\get_inf_rev"](R.slot($, "data"), "p");
            R.child(R.slot($, "data"), "hp").value = R.copy(c.f.max(1, (R.num(R.at($.data, "hp")) - R.num(R.int(c.f.ceil((R.num(R.at($.data, "mhp")) * R.num(.03))))))));
            R.modify(R.child(R.temp(c.globals), "log"), ".", "⟪020000⟫<br>⟪019999⟫<br>");
            if (R.bool((R.cmp(R.at(R.at($.data, "clbpara"), "blood_poison"), 4) >= 0))) {
              c.f.death("poison", R.at($.npc, "name"), 39, "", R.slot($, "data"));
              return null;
            }
          }
        }
      }
      return null;
    } finally { R.release($); }
  });
  c.declare("erc_escape_rate", function rule_erc_escape_rate(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data","rate"]);
    if (R.bool(!R.bool(c.f.severe_enabled()))) {
      return $.rate;
    }
    $.p = R.copy(c.f.severe_para($.data));
    if (R.bool(!R.bool(!R.bool(R.lookup($.p, "hydraulic_mark"))))) {
      return 0;
    }
    if (R.bool(!R.eq(c.f.strpos((R.lookup($.data, "inf", true) ?? ""), "l"), false, true))) {
      R.modify(R.slot($, "rate"), "-", 30);
    }
    R.modify(R.slot($, "rate"), "-", (R.num(15) * R.num((R.lookup($.p, "wire", true) ?? 0))));
    if (R.bool(c.f.erc_has($.data, "npc_joint_escape"))) {
      R.modify(R.slot($, "rate"), "+", 15);
    }
    if (R.bool(c.f.erc_has($.data, "npc_lucky_escape"))) {
      R.modify(R.slot($, "rate"), "+", 10);
    }
    return c.f.max(0, c.f.min(100, $.rate));
    return null;
  });
  c.declare("erc_escape", function rule_erc_escape(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data","enemy"], [0,1]);
    try {
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      R.alias(R.slot($, "cmdcdtime"), R.slot(c.globals, "cmdcdtime"));
      R.alias(R.slot($, "searchcoldtime"), R.slot(c.globals, "searchcoldtime"));
      R.alias(R.slot($, "now"), R.slot(c.globals, "now"));
      if (R.bool(c.f.erc_has($.data, "npc_foxstep"))) {
        R.child(R.slot($, "data"), "sp").value = R.copy(c.f.min(R.at($.data, "msp"), R.add(R.at($.data, "sp"), R.int(c.f.ceil((R.num(R.at($.data, "msp")) * R.num(.05)))))));
      }
      if (R.bool((R.bool(c.f.erc_is_kiko_boss($.enemy)) && R.bool((R.cmp(R.at($.enemy, "hp"), 0) > 0))))) {
        R.child(R.slot($, "enemy"), "clbpara").value = R.copy(c.f.severe_para($.enemy));
        $.cnt = R.copy((R.bool((R.lookup(R.lookup($.enemy, "clbpara", true), "kiko_count") != null)) ? R.int(R.at(R.at($.enemy, "clbpara"), "kiko_count")) : 3));
        if (R.bool((R.cmp($.cnt, 0) > 0))) {
          R.increment(R.slot($, "cnt"), -1, true);
          R.child(R.child(R.slot($, "enemy"), "clbpara"), "kiko_count").value = R.copy($.cnt);
          c.f.player_save($.enemy);
          if (R.bool((R.cmp($.cnt, 3) >= 0))) {
            R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020001⟫</span><br>");
          } else if (R.bool(R.eq($.cnt, 2, true))) {
            R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020002⟫</span><br>");
          } else if (R.bool(R.eq($.cnt, 1, true))) {
            R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020003⟫</span><br>");
          } else {
            R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020004⟫</span><br><span class=\"yellow\">⟪020005⟫</span><br>");
          }
        } else {
          R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020006⟫<br>⟪020007⟫<br>⟪020008⟫</span><br>");
          R.child(R.slot($, "enemy"), "hp").value = 0;
          R.child(R.slot($, "enemy"), "state").value = 20;
          R.child(R.slot($, "enemy"), "bid").value = R.copy(R.at($.data, "pid"));
          R.child(R.slot($, "enemy"), "action").value = "";
          R.child(R.slot($, "enemy"), "endtime").value = R.copy((R.child(R.slot($, "enemy"), "deathtime").value = R.copy($.now)));
          R.child(R.child(R.slot($, "enemy"), "clbpara"), "kiko_wander_defeat").value = 1;
          if (R.bool(!R.bool(R.lookup($.data, "type")))) {
            if (R.bool(!R.bool(c.f.function_exists("ending_routes_check_kill_achievement")))) {
              c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/achievement.func.php")), $, true, false);
            }
            c.f.ending_routes_check_kill_achievement($.data, $.enemy);
          }
          c.f.erc_final_death(R.slot($, "data"), R.slot($, "enemy"));
          c.f.addnews($.now, "kiko_wander_off", R.at($.data, "name"), R.at($.enemy, "name"));
          c.f.player_save($.enemy);
          c.f.save_gameinfo();
        }
        return null;
      }
      if (R.bool((R.bool(!R.bool(c.f.severe_enabled())) || R.bool(!R.eq(R.int((R.lookup($.enemy, "type", true) ?? 0)), 35))))) {
        return null;
      }
      $.cmdcdtime = R.copy(c.f.max(R.int(($.cmdcdtime ?? 0)), R.int(($.searchcoldtime ?? 1000)), 1000));
      R.child(R.slot($, "data"), "clbpara").value = R.copy(c.f.severe_para($.data));
      R.child(R.slot($, "data"), "hp").value = R.copy(c.f.min(R.at($.data, "mhp"), R.add(R.at($.data, "hp"), R.int(c.f.ceil((R.num(R.at($.data, "mhp")) * R.num(.25)))))));
      R.child(R.slot($, "data"), "sp").value = R.copy(c.f.min(R.at($.data, "msp"), R.add(R.at($.data, "sp"), R.int(c.f.ceil((R.num(R.at($.data, "msp")) * R.num(.25)))))));
      const _loop35Source = (R.lookup(R.lookup($.data, "clbpara", true), "animal_debuff", true) ?? R.record());
      _loop35: for (const _loop35Key of R.keys(_loop35Source)) {
        c.tick();
        $.k = _loop35Key;
        $.v = R.copy(_loop35Source[_loop35Key]);
        R.child(R.child(R.child(R.slot($, "data"), "clbpara"), "animal_debuff"), $.k).value = R.copy(c.f.max(0, (R.num($.v) - R.num(1))));
      }
      R.child(R.child(R.slot($, "data"), "clbpara"), "animal_spirit").value = R.copy(c.f.min(100, R.add((R.lookup(R.lookup($.data, "clbpara", true), "animal_spirit", true) ?? 100), 10)));
      R.modify(R.slot($, "log"), ".", "⟪020009⟫<br>");
      return null;
    } finally { R.release($); }
  });
  c.declare("erc_active_skill", function rule_erc_active_skill(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data","skill"], [0]);
    try {
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      R.alias(R.slot($, "now"), R.slot(c.globals, "now"));
      if (R.bool(!R.bool(c.f.erc_has($.data, $.skill)))) {
        return false;
      }
      if (R.bool(R.eq($.skill, "npc_talisman"))) {
        if (R.bool((R.bool((R.bool((R.cmp((R.lookup(R.lookup($.data, "clbpara", true), "talisman_ready", true) ?? 0), $.now) > 0)) || R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.data, "clbpara", true), "talisman_layers")))))) || R.bool(!R.bool(c.f.erc_pay(R.slot($, "data"), 400)))))) {
          R.modify(R.slot($, "log"), ".", "⟪020010⟫400⟪020011⟫<br>");
          return false;
        }
        R.child(R.child(R.slot($, "data"), "clbpara"), "talisman_layers").value = 2;
        R.modify(R.slot($, "log"), ".", "⟪020012⟫<br>");
        return true;
      }
      return false;
      return null;
    } finally { R.release($); }
  });
  c.declare("erc_struggle", function rule_erc_struggle(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data"], [0]);
    try {
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      if (R.bool(!R.bool(c.f.severe_enabled()))) {
        return false;
      }
      R.child(R.slot($, "data"), "clbpara").value = R.copy(c.f.severe_para($.data));
      if (R.bool(!R.bool(R.lookup(R.lookup(R.lookup($.data, "clbpara", true), "animal_debuff", true), 2)))) {
        return false;
      }
      $.cost = R.copy((R.bool(c.f.erc_has($.data, "npc_joint_escape")) ? 20 : 50));
      if (R.bool((R.cmp(R.at($.data, "sp"), $.cost) < 0))) {
        R.modify(R.slot($, "log"), ".", "⟪020013⟫<br>");
        return false;
      }
      R.modify(R.child(R.slot($, "data"), "sp"), "-", $.cost);
      R.increment(R.child(R.child(R.child(R.slot($, "data"), "clbpara"), "animal_debuff"), 2), -1, true);
      R.modify(R.slot($, "log"), ".", "⟪020014⟫<br>");
      return true;
      return null;
    } finally { R.release($); }
  });
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/severe_status.func.php")), $, true, false);
  return 1;
}
