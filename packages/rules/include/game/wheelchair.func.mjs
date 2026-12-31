import {clipReview} from "../../../engine/excerpt.mjs"
import {event} from "../../../engine/events.mjs"
// BUFFALO · include/game/wheelchair.func.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  c.declare("wheelchair_supported", function rule_wheelchair_supported(..._args) {
    const $ = R.bindArgs(R.scope(), _args, []);
    try {
      R.alias(R.slot($, "current_ruleset_config"), R.slot(c.globals, "current_ruleset_config"));
      return (R.bool(!R.bool((R.lookup($.current_ruleset_config, "club_skills") != null))) || R.bool(!R.eq(R.at($.current_ruleset_config, "club_skills"), 0)));
      return null;
    } finally { R.release($); }
  });
  c.declare("wheelchair_has", function rule_wheelchair_has(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data","skill","active"]);
    if (_args.length <= 2) $.active = true;
    $.para = R.copy(c.f.get_clbpara((R.lookup($.data, "clbpara", true) ?? R.record())));
    return (R.bool((R.bool(c.f.wheelchair_supported()) && R.bool(c.f.in_array($.skill, (R.lookup($.para, "skill", true) ?? R.record()), true)))) && R.bool((R.bool(!R.bool($.active)) || R.bool(!R.bool(R.lookup(R.lookup(R.lookup($.para, "wheelchair", true), "paused", true), $.skill))))));
    return null;
  });
  c.declare("wheelchair_learned", function rule_wheelchair_learned(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["skill","para"], [1]);
    try {
      R.alias(R.slot($, "wheelchair_skills"), R.slot(c.globals, "wheelchair_skills"));
      if (R.bool((R.bool((R.lookup($.wheelchair_skills, $.skill) != null)) && R.bool(!R.eq($.skill, "wc_review", true))))) {
        R.child(R.child(R.child(R.slot($, "para"), "wheelchair"), "learned"), $.skill).value = 1;
      }
      return null;
    } finally { R.release($); }
  });
  c.declare("wheelchair_penalty_count", function rule_wheelchair_penalty_count(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data"]);
    $.para = R.copy(c.f.get_clbpara((R.lookup($.data, "clbpara", true) ?? R.record())));
    $.skills = R.copy(c.f.array_unique(c.f.array_merge((R.lookup($.para, "skill", true) ?? R.record()), c.f.array_keys((R.lookup(R.lookup($.para, "wheelchair", true), "learned", true) ?? R.record())))));
    if (R.bool((R.bool((R.bool(c.f.function_exists("race_ai_is")) && R.bool(c.f.race_ai_is($.data)))) && R.bool(!R.bool(!R.bool(R.lookup($.data, "name"))))))) {
      const _loop1Source = c.f.race_ai_family($.data);
      _loop1: for (const _loop1Key of R.keys(_loop1Source)) {
        c.tick();
        $.body = R.copy(_loop1Source[_loop1Key]);
        $.body_para = R.copy(c.f.get_clbpara(R.at($.body, "clbpara")));
        $.skills = R.copy(c.f.array_merge($.skills, (R.lookup($.body_para, "skill", true) ?? R.record()), c.f.array_keys((R.lookup(R.lookup($.body_para, "wheelchair", true), "learned", true) ?? R.record()))));
      }
      $.skills = R.copy(c.f.array_unique($.skills));
    }
    return c.f.count(c.f.array_intersect($.skills, R.list(["wc_appraise", "wc_prepare", "wc_route", "wc_hunt", "wc_grow"])));
    return null;
  });
  c.declare("wheelchair_credit_gain", function rule_wheelchair_credit_gain(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["amount","name","data"]);
    if (_args.length <= 1) $.name = "";
    if (_args.length <= 2) $.data = null;
    try {
      R.alias(R.slot($, "pdata"), R.slot(c.globals, "pdata"));
      R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
      R.alias(R.slot($, "tablepre"), R.slot(c.globals, "tablepre"));
      $.amount = R.copy(c.f.max(0, R.int($.amount)));
      if (R.bool(R.eq($.data, null, true))) {
        if (R.bool((R.bool((R.bool(!R.bool(!R.bool($.pdata))) && R.bool(!R.bool(R.lookup($.pdata, "type"))))) && R.bool((R.bool(R.eq((R.lookup($.pdata, "name", true) ?? ""), $.name, true)) || R.bool((R.bool(c.f.function_exists("race_account_name")) && R.bool(R.eq(c.f.race_account_name($.pdata), $.name, true))))))))) {
          $.data = R.copy($.pdata);
        } else if (R.bool((R.bool(!R.eq($.name, "", true)) && R.bool(($.db != null && $.tablepre != null))))) {
          $.result = R.copy($.db.query((R.str((R.str(("SELECT name,type,race,clbpara FROM " + R.str($.tablepre) + "players WHERE name=X'")) + R.str(c.f.bin2hex($.name)))) + R.str("' AND type=0 LIMIT 1"))));
          $.data = R.copy($.db.fetch_array($.result));
        }
      }
      return R.int(c.f.floor(R.arithmetic($.amount, "/", R.arithmetic(1, "<<", c.f.wheelchair_penalty_count(((_v) => R.bool(_v) ? _v : R.record())($.data))))));
      return null;
    } finally { R.release($); }
  });
  c.declare("wheelchair_award_credits2", function rule_wheelchair_award_credits2(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["name","amount"]);
    try {
      R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
      R.alias(R.slot($, "gtablepre"), R.slot(c.globals, "gtablepre"));
      R.alias(R.slot($, "pdata"), R.slot(c.globals, "pdata"));
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      if (R.bool(c.f.function_exists("race_account_name"))) {
        $.name = R.copy(c.f.race_account_name($.name));
      }
      $.gain = R.copy(c.f.wheelchair_credit_gain($.amount, $.name));
      if (R.bool($.gain)) {
        $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET credits2=credits2+" + R.str($.gain) + " WHERE username='")) + R.str(c.f.addslashes($.name)))) + R.str("'")));
      }
      if (R.bool((R.bool(!R.eq($.gain, $.amount)) && R.bool(R.eq((R.lookup($.pdata, "name", true) ?? ""), $.name, true))))) {
        c.f.wheelchair_log("⟪008732⟫", (R.str((R.str((R.str((R.str("⟪024194⟫ ") + R.str($.amount))) + R.str(" ⟪024195⟫ "))) + R.str($.gain))) + R.str("。")));
      }
      return $.gain;
      return null;
    } finally { R.release($); }
  });
  c.declare("wheelchair_log", function rule_wheelchair_log(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["skill","message"]);
    try {
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      R.modify(R.slot($, "log"), ".", '<span class="lime">'+event("assistNote",{skill:$.skill,text:c.f.htmlspecialchars($.message,c.constant("ENT_QUOTES"),"UTF-8")})+'</span><br>');
      return null;
    } finally { R.release($); }
  });
  c.declare("wheelchair_entry", function rule_wheelchair_entry(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data","llm"], [0]);
    if (_args.length <= 1) $.llm = false;
    try {
      R.alias(R.slot($, "wheelchair_skills"), R.slot(c.globals, "wheelchair_skills"));
      R.alias(R.slot($, "current_ruleset_config"), R.slot(c.globals, "current_ruleset_config"));
      $.stored = R.record();
      if (R.bool(!R.bool(c.f.wheelchair_supported()))) {
        return $.stored;
      }
      R.child(R.slot($, "data"), "clbpara").value = R.copy(c.f.get_clbpara(R.at($.data, "clbpara")));
      if (R.bool($.llm)) {
        const _loop2Source = $.wheelchair_skills;
        _loop2: for (const _loop2Key of R.keys(_loop2Source)) {
          c.tick();
          $.skill = _loop2Key;
          $.info = R.copy(_loop2Source[_loop2Key]);
          c.f.getclubskill($.skill, R.child(R.slot($, "data"), "clbpara"));
        }
        R.child(R.child(R.child(R.slot($, "data"), "clbpara"), "wheelchair"), "entry_notice").value = "⟪024196⟫ LLM ⟪024197⟫ 1/32⟪024198⟫";
      } else if (R.bool((R.bool(R.eq(R.int(R.at($.data, "nick")), 9301, true)) && R.bool((R.cmp((R.lookup($.current_ruleset_config, "title_system", true) ?? 2), 2) >= 0))))) {
        _loop3: for (($.i = 1); R.bool(((R.cmp($.i, 6) <= 0))); R.increment(R.slot($, "i"), 1, true)) {
          c.tick();
          if (R.bool(!R.bool(!R.bool(R.lookup($.data, (R.str("itms") + R.str($.i))))))) {
            $.item = R.copy(c.f.wheelchair_item($.data, (R.str("itm") + R.str($.i))));
            if (R.bool(c.f.in_array(R.at($.item, "itm"), R.list(["⟦i00947⟧", "⟦i01930⟧"]), true))) {
              R.child(R.slot($, "item"), "itme").value = R.copy(c.f.max(180, R.int(R.at($.item, "itme"))));
              R.child(R.slot($, "item"), "itms").value = R.copy(c.f.max(20, R.int(R.at($.item, "itms"))));
            }
            R.child(R.slot($, "item"), "itmpara").value = R.copy(c.f.get_clbpara(R.at($.item, "itmpara")));
            R.child(R.child(R.slot($, "item"), "itmpara"), "wheelchair_free_depot").value = 1;
            R.child(R.slot($, "stored")).value = R.copy($.item);
          }
        }
        $.i = 1;
        const _loop4Source = $.wheelchair_skills;
        _loop4: for (const _loop4Key of R.keys(_loop4Source)) {
          c.tick();
          $.skill = _loop4Key;
          $.info = R.copy(_loop4Source[_loop4Key]);
          c.f.wheelchair_set_item(R.slot($, "data"), (R.str("itm") + R.str(R.increment(R.slot($, "i"), 1, true))), R.dict(["itm", (R.str((R.str("《") + R.str(R.at($.info, 0)))) + R.str("》")), "itmk", "VS", "itme", 1, "itms", 1, "itmsk", "v", "itmpara", R.dict(["wheelchair_skill", R.copy($.skill)])]));
        }
        R.child(R.child(R.child(R.slot($, "data"), "clbpara"), "wheelchair"), "entry_notice").value = "⟪024199⟫";
      }
      return $.stored;
      return null;
    } finally { R.release($); }
  });
  c.declare("wheelchair_entry_notice", function rule_wheelchair_entry_notice(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data"], [0]);
    try {
      if (R.bool(!R.bool(!R.bool(R.lookup(R.lookup(R.lookup($.data, "clbpara", true), "wheelchair", true), "entry_notice"))))) {
        c.f.wheelchair_log("⟦i00900⟧", R.at(R.at(R.at($.data, "clbpara"), "wheelchair"), "entry_notice"));
        R.remove(R.at(R.at($.data, "clbpara"), "wheelchair"), "entry_notice");
        return true;
      }
      return false;
      return null;
    } finally { R.release($); }
  });
  c.declare("wheelchair_item", function rule_wheelchair_item(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data","slot"]);
    $.result = R.record();
    const _loop5Source = R.list(["", "k", "e", "s", "sk", "para"]);
    _loop5: for (const _loop5Key of R.keys(_loop5Source)) {
      c.tick();
      $.suffix = R.copy(_loop5Source[_loop5Key]);
      $.key = R.copy((R.bool(R.eq(c.f.strpos($.slot, "itm"), 0, true)) ? (R.str((R.str("itm") + R.str($.suffix))) + R.str(c.f.substr($.slot, 3))) : (R.str($.slot) + R.str($.suffix))));
      R.child(R.slot($, "result"), (R.str("itm") + R.str($.suffix))).value = R.copy((R.lookup($.data, $.key, true) ?? (R.bool((R.bool(R.eq($.suffix, "e", true)) || R.bool(R.eq($.suffix, "s", true)))) ? 0 : "")));
    }
    return $.result;
    return null;
  });
  c.declare("wheelchair_set_item", function rule_wheelchair_set_item(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data","slot","item"], [0]);
    try {
      const _loop6Source = R.list(["", "k", "e", "s", "sk", "para"]);
      _loop6: for (const _loop6Key of R.keys(_loop6Source)) {
        c.tick();
        $.suffix = R.copy(_loop6Source[_loop6Key]);
        $.key = R.copy((R.bool(R.eq(c.f.strpos($.slot, "itm"), 0, true)) ? (R.str((R.str("itm") + R.str($.suffix))) + R.str(c.f.substr($.slot, 3))) : (R.str($.slot) + R.str($.suffix))));
        R.child(R.slot($, "data"), $.key).value = R.copy((R.lookup($.item, (R.str("itm") + R.str($.suffix)), true) ?? (R.bool((R.bool(R.eq($.suffix, "e", true)) || R.bool(R.eq($.suffix, "s", true)))) ? 0 : "")));
      }
      return null;
    } finally { R.release($); }
  });
  c.declare("wheelchair_equip_slot", function rule_wheelchair_equip_slot(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["kind"]);
    const _loop7Source = R.dict(["W", "wep", "DB", "arb", "DH", "arh", "DA", "ara", "DF", "arf", "A", "art", "ss", "art", "XX", "art", "XY", "art"]);
    _loop7: for (const _loop7Key of R.keys(_loop7Source)) {
      c.tick();
      $.prefix = _loop7Key;
      $.slot = R.copy(_loop7Source[_loop7Key]);
      if (R.bool(R.eq(c.f.strpos($.kind, $.prefix), 0, true))) {
        return $.slot;
      }
    }
    return "";
    return null;
  });
  c.declare("wheelchair_power", function rule_wheelchair_power(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data","full"]);
    if (_args.length <= 1) $.full = false;
    try {
      R.alias(R.slot($, "rangeinfo"), R.slot(c.globals, "rangeinfo"));
      R.alias(R.slot($, "skillinfo"), R.slot(c.globals, "skillinfo"));
      $.hp = R.copy(c.f.max(0, R.num((R.lookup($.data, (R.bool($.full) ? "mhp" : "hp"), true) ?? 0))));
      if (R.bool(!R.bool($.hp))) {
        return 0;
      }
      $.kind = R.copy(c.f.substr((R.lookup($.data, "wepk", true) ?? "WN"), 1, 1));
      $.unloaded = (R.bool(c.f.in_array($.kind, R.list(["G", "J", "B"]), true)) && R.bool(R.eq((R.lookup($.data, "weps", true) ?? ""), "∞", true)));
      if (R.bool($.unloaded)) {
        $.kind = R.copy((R.bool(R.eq($.kind, "B", true)) ? "K" : "P"));
      }
      $.prof = R.copy(c.f.max(0, R.num((R.lookup($.data, (R.lookup($.skillinfo, $.kind, true) ?? "wp"), true) ?? 0))));
      $.we = R.copy((R.bool(!R.bool(!R.bool(R.lookup($.data, "weps")))) ? c.f.max(0, R.num((R.lookup($.data, "wepe", true) ?? 0))) : 0));
      if (R.bool(R.eq($.kind, "N", true))) {
        $.we = R.arithmetic((R.num($.prof) * R.num(2)), "/", 3);
      } else if (R.bool($.unloaded)) {
        R.modify(R.slot($, "we"), "*", .2);
      } else if (R.bool(!R.bool(c.f.in_array($.kind, R.list(["G", "J"]), true)))) {
        R.modify(R.slot($, "we"), "*", 2);
      }
      if (R.bool((R.bool(c.f.is_numeric((R.lookup($.data, "weps", true) ?? ""))) && R.bool((R.cmp(R.at($.data, "weps"), 3) < 0))))) {
        R.modify(R.slot($, "we"), "*", .7);
      }
      $.attack = (R.num(c.f.max(1, R.add(R.num((R.lookup($.data, "att", true) ?? 0)), $.we))) * R.num(R.add(1, R.arithmetic(c.f.sqrt($.prof), "/", 12))));
      R.modify(R.slot($, "attack"), "*", R.add(1, (R.num(.025) * R.num(c.f.max(0, R.num((R.lookup($.rangeinfo, $.kind, true) ?? 0)))))));
      $.defence = R.copy(c.f.max(0, R.num((R.lookup($.data, "def", true) ?? 0))));
      $.attrs = "";
      const _loop8Source = R.list(["arb", "arh", "ara", "arf", "art"]);
      _loop8: for (const _loop8Key of R.keys(_loop8Source)) {
        c.tick();
        $.slot = R.copy(_loop8Source[_loop8Key]);
        if (R.bool(!R.bool(!R.bool(R.lookup($.data, (R.str($.slot) + R.str("s"))))))) {
          R.modify(R.slot($, "defence"), "+", c.f.max(0, R.num((R.lookup($.data, (R.str($.slot) + R.str("e")), true) ?? 0))));
          R.modify(R.slot($, "attrs"), ".", (R.lookup($.data, (R.str($.slot) + R.str("sk")), true) ?? ""));
        }
      }
      $.weaponattrs = R.copy((R.bool((R.bool(!R.bool(!R.bool(R.lookup($.data, "weps")))) && R.bool(!R.bool($.unloaded)))) ? (R.lookup($.data, "wepsk", true) ?? "") : ""));
      const _loop9Source = R.dict(["r", .35, "n", .25, "N", .15, "c", .20, "u", .12, "i", .12, "e", .12, "p", .10, "d", .12, "Z", .20]);
      _loop9: for (const _loop9Key of R.keys(_loop9Source)) {
        c.tick();
        $.key = _loop9Key;
        $.gain = R.copy(_loop9Source[_loop9Key]);
        if (R.bool(c.f.in_array($.key, c.f.get_itmsk_array($.weaponattrs), true))) {
          R.modify(R.slot($, "attack"), "*", R.add(1, $.gain));
        }
      }
      $.protection = 1;
      const _loop10Source = R.list(["a", "b", "B", "z", "A", "U", "I", "E", "P", "D"]);
      _loop10: for (const _loop10Key of R.keys(_loop10Source)) {
        c.tick();
        $.key = R.copy(_loop10Source[_loop10Key]);
        if (R.bool(c.f.in_array($.key, c.f.get_itmsk_array($.attrs), true))) {
          R.modify(R.slot($, "protection"), "+", .12);
        }
      }
      $.pose = R.int((R.lookup($.data, "pose", true) ?? 0));
      $.tactic = R.int((R.lookup($.data, "tactic", true) ?? 0));
      if (R.bool(R.eq($.pose, 1, true))) {
        R.modify(R.slot($, "attack"), "*", 1.3);
        R.modify(R.slot($, "defence"), "*", 1.3);
      }
      if (R.bool(R.eq($.pose, 3, true))) {
        R.modify(R.slot($, "attack"), "*", .8);
        R.modify(R.slot($, "defence"), "*", .8);
      }
      if (R.bool(R.eq($.pose, 4, true))) {
        R.modify(R.slot($, "attack"), "*", 1.2);
        R.modify(R.slot($, "defence"), "*", .6);
      }
      if (R.bool(R.eq($.pose, 5, true))) {
        R.modify(R.slot($, "attack"), "*", .6);
        R.modify(R.slot($, "defence"), "*", .6);
      }
      if (R.bool(R.eq($.pose, 6, true))) {
        R.modify(R.slot($, "defence"), "*", .5);
      }
      if (R.bool(R.eq($.tactic, 2, true))) {
        R.modify(R.slot($, "defence"), "*", 1.3);
      }
      if (R.bool(R.eq($.tactic, 3, true))) {
        R.modify(R.slot($, "attack"), "*", 1.1);
        R.modify(R.slot($, "defence"), "*", .8);
      }
      if (R.bool(R.eq($.tactic, 4, true))) {
        R.modify(R.slot($, "attack"), "*", .8);
        R.modify(R.slot($, "defence"), "*", .8);
      }
      $.status = R.copy((R.bool($.full) ? 1 : c.f.max(.45, (R.num(1) - R.num((R.num(.07) * R.num(c.f.strlen((R.lookup($.data, "inf", true) ?? "")))))))));
      $.para = R.copy(c.f.get_clbpara((R.lookup($.data, "clbpara", true) ?? R.record())));
      $.skillweights = R.dict([
        "P", R.list(["c1_crit", "c13_kungfu"]),
        "K", R.list(["c2_butcher", "c2_master"]),
        "C", R.list(["c3_pitchpow", "c3_enchant"]),
        "G", R.list(["c4_stable", "c4_break"]),
        "D", R.list(["c5_focus"]),
        "F", R.list(["c9_spirit"])
      ]);
      const _loop11Source = (R.lookup($.skillweights, (R.bool(R.eq($.kind, "J", true)) ? "G" : (R.bool(R.eq($.kind, "N", true)) ? "P" : $.kind)), true) ?? R.record());
      _loop11: for (const _loop11Key of R.keys(_loop11Source)) {
        c.tick();
        $.skill = R.copy(_loop11Source[_loop11Key]);
        if (R.bool(c.f.in_array($.skill, (R.lookup($.para, "skill", true) ?? R.record()), true))) {
          R.modify(R.slot($, "attack"), "*", R.add(1, (R.num(.06) * R.num(c.f.min(10, c.f.max(0, R.int((R.lookup(R.lookup(R.lookup($.para, "skillpara", true), $.skill, true), "lvl", true) ?? 0))))))));
        }
      }
      $.stamina = R.copy((R.bool($.full) ? 1 : R.add(.65, (R.num(.35) * R.num(c.f.min(1, c.f.max(0, R.arithmetic((R.lookup($.data, "sp", true) ?? 0), "/", c.f.max(1, (R.lookup($.data, "msp", true) ?? 1))))))))));
      return R.int(c.f.round((R.num((R.num(c.f.sqrt((R.num((R.num((R.num($.attack) * R.num($.hp))) * R.num(R.add(1, R.arithmetic($.defence, "/", 300))))) * R.num($.protection)))) * R.num($.status))) * R.num($.stamina))));
      return null;
    } finally { R.release($); }
  });
  c.declare("wheelchair_replacement_power", function rule_wheelchair_replacement_power(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data","item"]);
    $.slot = R.copy(c.f.wheelchair_equip_slot(R.at($.item, "itmk")));
    if (R.bool(!R.bool($.slot))) {
      return null;
    }
    $.comparison = R.record();
    const _loop12Source = $.data;
    _loop12: for (const _loop12Key of R.keys(_loop12Source)) {
      c.tick();
      $.key = _loop12Key;
      $.value = R.copy(_loop12Source[_loop12Key]);
      R.child(R.slot($, "comparison"), $.key).value = R.copy($.value);
    }
    c.f.wheelchair_set_item(R.slot($, "comparison"), $.slot, $.item);
    return c.f.wheelchair_power($.comparison, true);
    return null;
  });
  c.declare("wheelchair_item_rating", function rule_wheelchair_item_rating(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["item"]);
    if (R.bool(!R.bool(c.f.wheelchair_equip_slot(R.at($.item, "itmk"))))) {
      return null;
    }
    $.base = c.table("BUFFALO/game/wheelchair.func","base");
    return c.f.max(0, (R.num(c.f.wheelchair_replacement_power($.base, $.item)) - R.num(c.f.wheelchair_power($.base, true))));
    return null;
  });
  c.declare("wheelchair_observe", function rule_wheelchair_observe(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["self","enemy"]);
    try {
      R.alias(R.slot($, "wheelchair_enemy"), R.slot(c.globals, "wheelchair_enemy"));
      R.alias(R.slot($, "now"), R.slot(c.globals, "now"));
      R.alias(R.slot($, "fog"), R.slot(c.globals, "fog"));
      R.alias(R.slot($, "pdata"), R.slot(c.globals, "pdata"));
      if (R.bool((R.bool(!R.eq((R.lookup($.self, "pid", true) ?? 0), (R.lookup($.pdata, "pid", true) ?? 0), true)) || R.bool((R.bool(!R.bool(c.f.wheelchair_has($.self, "wc_appraise"))) && R.bool(!R.bool(c.f.wheelchair_has($.self, "wc_hunt")))))))) {
        return null;
      }
      $.power = R.copy(c.f.wheelchair_power($.enemy));
      $.step = R.copy(c.f.max(20, R.int(c.f.pow(10, c.f.max(1, (R.num(c.f.strlen(R.str($.power))) - R.num(2)))))));
      $.wheelchair_enemy = R.dict([
        "low", R.copy(c.f.max(0, R.int((R.num(c.f.floor(R.arithmetic((R.num($.power) * R.num(.7)), "/", $.step))) * R.num($.step))))),
        "high", R.int((R.num(c.f.ceil(R.arithmetic((R.num($.power) * R.num(1.4)), "/", $.step))) * R.num($.step)))
      ]);
      if (!c.revisiting && R.bool((R.bool(c.f.wheelchair_has($.self, "wc_hunt")) && R.bool(!R.bool($.fog))))) {
        R.child(R.child(R.child(R.child(R.temp(c.globals), "pdata"), "clbpara"), "wheelchair"), "seen").value = R.dict(["name", R.copy(R.at($.enemy, "name")), "type", R.int(R.at($.enemy, "type")), "pls", R.int(R.at($.enemy, "pls")), "time", R.copy($.now)]);
      }
      return null;
    } finally { R.release($); }
  });
  c.declare("wheelchair_review_before", function rule_wheelchair_review_before(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data"]);
    try {
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      return R.dict([
        "hp", R.copy(R.at($.data, "hp")),
        "sp", R.copy(R.at($.data, "sp")),
        "money", R.copy(R.at($.data, "money")),
        "killnum", R.copy(R.at($.data, "killnum")),
        "power", R.copy(c.f.wheelchair_power($.data, true)),
        "loglen", R.copy(c.f.strlen($.log))
      ]);
      return null;
    } finally { R.release($); }
  });
  c.declare("wheelchair_review_after", function rule_wheelchair_review_after(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data","before","command"], [0]);
    try {
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      R.alias(R.slot($, "now"), R.slot(c.globals, "now"));
      if (R.bool((R.bool(!R.bool($.before)) || R.bool(!R.bool(c.f.wheelchair_has($.data, "wc_review", false)))))) {
        return null;
      }
      $.delta = R.record();
      const _loop13Source = R.dict(["hp", "⟪001280⟫", "sp", "⟪001913⟫", "money", "⟪007727⟫", "killnum", "⟪000508⟫"]);
      _loop13: for (const _loop13Key of R.keys(_loop13Source)) {
        c.tick();
        $.key = _loop13Key;
        $.label = R.copy(_loop13Source[_loop13Key]);
        $.d = (R.num(R.at($.data, $.key)) - R.num(R.at($.before, $.key)));
        if (R.bool($.d)) {
          R.child(R.slot($, "delta")).value = (R.str((R.str($.label) + R.str((R.bool((R.cmp($.d, 0) > 0)) ? "+" : "")))) + R.str($.d));
        }
      }
      $.power = (R.num(c.f.wheelchair_power($.data, true)) - R.num(R.at($.before, "power")));
      if (R.bool($.power)) {
        R.child(R.slot($, "delta")).value = (R.str((R.str("⟪024200⟫") + R.str((R.bool((R.cmp($.power, 0) > 0)) ? "+" : "")))) + R.str($.power));
      }
      $.details = R.copy(c.f.html_entity_decode(c.f.strip_tags(c.f.str_replace(R.list(["<br>", "<br />"]), " ", c.f.substr($.log, R.at($.before, "loglen")))), c.constant("ENT_QUOTES"), "UTF-8"));
      $.details = R.copy(c.f.preg_replace("/\\s+/u", " ", $.details));
      $.details = clipReview($.details);
    $.row = event("reviewStep",{time:c.f.date("H:i:s",$.now),changes:c.f.implode(event("list"),$.delta)||"⟪024201⟫",excerpt:$.details});
      R.child(R.child(R.child(R.child(R.slot($, "data"), "clbpara"), "wheelchair"), "review")).value = R.copy($.row);
      R.child(R.child(R.child(R.slot($, "data"), "clbpara"), "wheelchair"), "review").value = R.copy(c.f.array_slice(R.at(R.at(R.at($.data, "clbpara"), "wheelchair"), "review"), (-R.num(12))));
      if (R.bool(R.eq($.command, "search", true))) {
        $.stalled = (R.bool((R.bool((R.cmp($.power, 0) <= 0)) && R.bool(R.eq(R.at($.data, "killnum"), R.at($.before, "killnum"))))) && R.bool((R.cmp(R.at($.data, "money"), R.at($.before, "money")) <= 0)));
        R.child(R.child(R.child(R.slot($, "data"), "clbpara"), "wheelchair"), "stall").value = R.copy((R.bool($.stalled) ? R.add(1, (R.lookup(R.lookup(R.lookup($.data, "clbpara", true), "wheelchair", true), "stall", true) ?? 0)) : 0));
        if (R.bool(R.eq(R.at(R.at(R.at($.data, "clbpara"), "wheelchair"), "stall"), 12, true))) {
          c.f.wheelchair_log("⟪006502⟫", "⟪024202⟫");
        }
      }
      return null;
    } finally { R.release($); }
  });
  c.declare("wheelchair_panel", function rule_wheelchair_panel(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data"]);
    try {
      R.alias(R.slot($, "wheelchair_skills"), R.slot(c.globals, "wheelchair_skills"));
      R.alias(R.slot($, "wheelchair_enemy"), R.slot(c.globals, "wheelchair_enemy"));
      $.owned = R.record();
      const _loop14Source = $.wheelchair_skills;
      _loop14: for (const _loop14Key of R.keys(_loop14Source)) {
        c.tick();
        $.key = _loop14Key;
        $.info = R.copy(_loop14Source[_loop14Key]);
        if (R.bool(c.f.wheelchair_has($.data, $.key, false))) {
          R.child(R.slot($, "owned"), $.key).value = R.copy($.info);
        }
      }
      if (R.bool(!R.bool($.owned))) {
        return "";
      }
      $.wc = R.copy((R.lookup(R.lookup($.data, "clbpara", true), "wheelchair", true) ?? R.record()));
      $.html = "<div class=\"wheelchair-panel\" style=\"border-bottom:1px solid #888;padding:6px;line-height:1.5\">";
      if (R.bool(c.f.wheelchair_has($.data, "wc_appraise"))) {
        R.modify(R.slot($, "html"), ".", (R.str((R.str((R.str((R.str("<b class=\"lime\">⟪024203⟫ ") + R.str(c.f.wheelchair_power($.data)))) + R.str(" / ⟪024204⟫ "))) + R.str(c.f.wheelchair_power($.data, true)))) + R.str("</b><br>")));
        if (R.bool(!R.bool(!R.bool(R.lookup($.data, "itms0"))))) {
          $.p = R.copy(c.f.wheelchair_replacement_power($.data, c.f.wheelchair_item($.data, "itm0")));
          if (R.bool(!R.eq($.p, null, true))) {
            R.modify(R.slot($, "html"), ".", (R.str((R.str((R.str((R.str("⟪024205⟫ ") + R.str($.p))) + R.str("（"))) + R.str(c.f.sprintf("%+d", (R.num($.p) - R.num(c.f.wheelchair_power($.data, true))))))) + R.str("）<br>")));
          }
        }
        if (R.bool(!R.bool(!R.bool($.wheelchair_enemy)))) {
          R.modify(R.slot($, "html"), ".", (R.str((R.str((R.str((R.str("⟪024206⟫ ") + R.str(R.at($.wheelchair_enemy, "low")))) + R.str("～"))) + R.str(R.at($.wheelchair_enemy, "high")))) + R.str("<br>")));
        }
        if (R.bool((R.cmp(R.at($.data, "hp"), (R.num(R.at($.data, "mhp")) * R.num(.4))) < 0))) {
          R.modify(R.slot($, "html"), ".", "<b class=\"red\">⟪024207⟫</b><br>");
        }
        R.modify(R.slot($, "html"), ".", "<details><summary>⟪024208⟫</summary>");
        const _loop15Source = R.list(["wep", "wep2", "arb", "arh", "ara", "arf", "art", "itm0", "itm1", "itm2", "itm3", "itm4", "itm5", "itm6"]);
        _loop15: for (const _loop15Key of R.keys(_loop15Source)) {
          c.tick();
          $.slot = R.copy(_loop15Source[_loop15Key]);
          $.item = R.copy(c.f.wheelchair_item($.data, $.slot));
          $.rating = R.copy(c.f.wheelchair_item_rating($.item));
          if (R.bool((R.bool(!R.bool(R.lookup($.item, "itms"))) || R.bool(R.eq($.rating, null, true))))) {
            continue _loop15;
          }
          R.modify(R.slot($, "html"), ".", (R.str((R.str(c.f.htmlspecialchars(R.at($.item, "itm"), c.constant("ENT_QUOTES"), "UTF-8")) + R.str("："))) + R.str($.rating)));
          if (R.bool(R.eq(c.f.strpos($.slot, "itm"), 0, true))) {
            R.modify(R.slot($, "html"), ".", (R.str((R.str((R.str((R.str("⟪024209⟫ ") + R.str(c.f.wheelchair_replacement_power($.data, $.item)))) + R.str("（"))) + R.str(c.f.sprintf("%+d", (R.num(c.f.wheelchair_replacement_power($.data, $.item)) - R.num(c.f.wheelchair_power($.data, true))))))) + R.str("）")));
          }
          R.modify(R.slot($, "html"), ".", "<br>");
        }
        R.modify(R.slot($, "html"), ".", "⟪024210⟫</details>");
      }
      $.n = R.copy(c.f.wheelchair_penalty_count($.data));
      R.modify(R.slot($, "html"), ".", (R.str((R.str("⟪024211⟫1/") + R.str(R.arithmetic(1, "<<", $.n)))) + R.str("⟪024212⟫<br>")));
      if (R.bool((R.cmp(R.at($.data, "hp"), 0) > 0))) {
        if (R.bool((R.bool(c.f.in_array((R.lookup($.data, "action", true) ?? ""), R.list(["enemy", "chase", "pchase", "dfight"]), true)) && R.bool((R.bool((R.lookup($.owned, "wc_hunt") != null)) || R.bool((R.lookup($.owned, "wc_route") != null))))))) {
          R.modify(R.slot($, "html"), ".", c.f.wheelchair_button("wc_hunt_act", "⟪024213⟫"));
        }
        const _loop16Source = $.owned;
        _loop16: for (const _loop16Key of R.keys(_loop16Source)) {
          c.tick();
          $.key = _loop16Key;
          $.info = R.copy(_loop16Source[_loop16Key]);
          if (R.bool(!R.eq($.key, "wc_review", true))) {
            R.modify(R.slot($, "html"), ".", c.f.wheelchair_button((R.str("wc_toggle_") + R.str($.key)), (R.str(R.at($.info, 0)) + R.str((R.bool(!R.bool(R.lookup(R.lookup($.wc, "paused", true), $.key))) ? "⟪024214⟫" : "⟪024215⟫")))));
          }
        }
        if (R.bool((R.lookup($.owned, "wc_route") != null))) {
          R.modify(R.slot($, "html"), ".", (R.str((R.str((R.str((R.str("<br>⟪024216⟫ <input aria-label=\"⟪024216⟫\" name=\"wc_target\" id=\"wc_target\" maxlength=\"100\" size=\"14\" value=\"") + R.str(c.f.htmlspecialchars((R.lookup($.wc, "target", true) ?? ""), c.constant("ENT_QUOTES"), "UTF-8")))) + R.str("\">"))) + R.str(c.f.wheelchair_button("wc_route_find", "⟪011611⟫")))) + R.str(c.f.wheelchair_button("wc_route_stop", "⟪016656⟫"))));
          if (R.bool(!R.bool(!R.bool(R.lookup($.wc, "recipe"))))) {
            c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/wheelchair_route.func.php")), $, true, false);
            $.plan = R.copy(c.f.wheelchair_route_plan($.data));
            $.next = R.copy(c.f.wheelchair_plan_next($.plan, $.data));
            R.modify(R.slot($, "html"), ".", (R.str("<br>⟪024217⟫") + R.str(c.f.htmlspecialchars((R.bool(R.eq(R.at($.next, "kind"), "blocked", true)) ? R.at($.next, "reason") : (R.str((R.bool(R.eq(R.at($.next, "kind"), "mix", true)) ? "⟪000614⟫ " : (R.bool(R.eq(R.at($.next, "kind"), "have", true)) ? "⟪024218⟫ " : "⟪024219⟫ "))) + R.str(R.at($.next, "name")))), c.constant("ENT_QUOTES"), "UTF-8"))));
            R.modify(R.slot($, "html"), ".", (R.str((R.str("<details><summary>⟪024220⟫</summary>") + R.str(c.f.htmlspecialchars(c.f.implode(event("list"), c.f.wheelchair_plan_names($.plan)), c.constant("ENT_QUOTES"), "UTF-8")))) + R.str("</details>")));
          }
        }
        if (R.bool((R.lookup($.owned, "wc_hunt") != null))) {
          R.modify(R.slot($, "html"), ".", (R.str((R.str("<br>⟪005493⟫ <select aria-label=\"⟪005493⟫\" name=\"wc_hunt_kind\"><option value=\"minion\">⟪024221⟫</option><option value=\"npc\">⟪024222⟫</option><option value=\"player\">⟪024223⟫</option></select><input aria-label=\"⟪024224⟫／⟪011574⟫\" name=\"wc_hunt_target\" maxlength=\"60\" size=\"10\" placeholder=\"⟪024224⟫／⟪011574⟫\">") + R.str(c.f.wheelchair_button("wc_hunt_set", "⟪024225⟫")))) + R.str(c.f.wheelchair_button("wc_hunt_stop", "⟪016656⟫"))));
          if (R.bool(!R.bool(!R.bool(R.lookup($.wc, "hunt"))))) {
            R.modify(R.slot($, "html"), ".", (R.str("<br>⟪024226⟫") + R.str(c.f.htmlspecialchars(R.at(R.at($.wc, "hunt"), "label"), c.constant("ENT_QUOTES"), "UTF-8"))));
          }
        }
        if (R.bool((R.bool((R.bool((R.bool((R.bool(c.f.wheelchair_has($.data, "wc_prepare")) || R.bool(c.f.wheelchair_has($.data, "wc_grow")))) || R.bool((R.bool(c.f.wheelchair_has($.data, "wc_route")) && R.bool(!R.bool(!R.bool(R.lookup($.wc, "recipe")))))))) || R.bool((R.bool(c.f.wheelchair_has($.data, "wc_hunt")) && R.bool(!R.bool(!R.bool(R.lookup($.wc, "hunt")))))))) && R.bool((R.bool(!R.bool(!R.bool(R.lookup($.data, "itms0")))) || R.bool(c.f.in_array((R.lookup($.data, "action", true) ?? ""), R.list(["corpse", "pacorpse"]), true))))))) {
          R.modify(R.slot($, "html"), ".", (R.str("<br>") + R.str(c.f.wheelchair_button("wc_continue", "⟪024227⟫"))));
        }
      }
      if (R.bool((R.lookup($.owned, "wc_review") != null))) {
        R.modify(R.slot($, "html"), ".", "<details><summary>⟪024228⟫</summary>");
        const _loop17Source = (R.lookup($.wc, "review", true) ?? R.record());
        _loop17: for (const _loop17Key of R.keys(_loop17Source)) {
          c.tick();
          $.row = R.copy(_loop17Source[_loop17Key]);
          R.modify(R.slot($, "html"), ".", (R.str(c.f.htmlspecialchars($.row, c.constant("ENT_QUOTES"), "UTF-8")) + R.str("<br>")));
        }
        R.modify(R.slot($, "html"), ".", "</details>");
      }
      return (R.str($.html) + R.str("</div>"));
      return null;
    } finally { R.release($); }
  });
  c.declare("wheelchair_button", function rule_wheelchair_button(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["command","label"]);
    return (R.str((R.str((R.str((R.str("<button type=\"button\" onclick=\"wheelchairCmd('") + R.str(c.f.htmlspecialchars($.command, c.constant("ENT_QUOTES"), "UTF-8")))) + R.str("')\">"))) + R.str(c.f.htmlspecialchars($.label, c.constant("ENT_QUOTES"), "UTF-8")))) + R.str("</button>"));
    return null;
  });
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  return 1;
}
