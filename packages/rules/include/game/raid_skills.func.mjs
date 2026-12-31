import {event} from "../../../engine/events.mjs"
import {possessive} from "../../../engine/combat-text.mjs"
// BUFFALO · include/game/raid_skills.func.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  c.declare("raid_skill_has", function rule_raid_skill_has(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["p","sk"]);
    $.c = R.copy((R.bool((R.lookup($.p, "clbpara") != null)) ? R.at($.p, "clbpara") : R.record()));
    if (R.bool(!R.bool(c.f.is_array($.c)))) {
      $.c = R.copy(c.f.json_decode(R.str($.c), true));
    }
    if (R.bool(!R.bool(!R.bool(R.lookup($.c, "flash"))))) {
      return false;
    }
    return (R.bool((R.bool(!R.bool(!R.bool(R.lookup($.c, "skill")))) && R.bool(c.f.is_array(R.at($.c, "skill"))))) && R.bool(c.f.in_array((R.str("tl_raid_") + R.str($.sk)), R.at($.c, "skill"), true)));
    return null;
  });
  c.declare("raid_pouch_capacity", function rule_raid_pouch_capacity(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["p"]);
    if (R.bool(c.f.raid_skill_has($.p, "pouch_3"))) {
      return 3;
    }
    if (R.bool(c.f.raid_skill_has($.p, "pouch_2"))) {
      return 2;
    }
    if (R.bool(c.f.raid_skill_has($.p, "pouch_1"))) {
      return 1;
    }
    return 0;
    return null;
  });
  c.declare("raid_bag_has_empty_slot", function rule_raid_bag_has_empty_slot(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["p"]);
    try {
      R.alias(R.slot($, "nosta"), R.slot(c.globals, "nosta"));
      _loop1: for (($.s = 1); R.bool(((R.cmp($.s, 6) <= 0))); R.increment(R.slot($, "s"), 1, true)) {
        c.tick();
        $.sta = R.copy((R.lookup($.p, (R.str("itms") + R.str($.s)), true) ?? 0));
        if (R.bool((R.bool(!R.bool(R.lookup($.p, (R.str("itm") + R.str($.s))))) || R.bool((R.bool((R.bool(!R.bool($.sta)) && R.bool(!R.eq($.sta, $.nosta, true)))) && R.bool(!R.eq(R.str($.sta), R.str($.nosta), true))))))) {
          return true;
        }
      }
      return false;
      return null;
    } finally { R.release($); }
  });
  c.declare("raid_skill_log", function rule_raid_skill_log(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["p","message"]);
    try {
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      $.who = R.copy(c.f.htmlspecialchars((R.bool((R.bool((R.lookup($.p, "nm") != null)) && R.bool(!R.eq(R.at($.p, "nm"), "", true)))) ? R.at($.p, "nm") : (R.bool((R.lookup($.p, "name") != null)) ? R.at($.p, "name") : "⟦v00003⟧")), c.constant("ENT_QUOTES"), "UTF-8"));
      R.modify(R.slot($, "log"), ".", (R.str((R.str((R.str((R.str("<span class=\"clan\">") + R.str($.who))) + R.str("⟪025705⟫"))) + R.str($.message))) + R.str("</span><br>")));
      return null;
    } finally { R.release($); }
  });
  c.declare("raid_give_entry_item", function rule_raid_give_entry_item(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["p","item","depot_items"], [0,2]);
    if (_args.length <= 2) $.depot_items = null;
    try {
      $.placed = 0;
      _loop2: for (($.slot = 6); R.bool(((R.cmp($.slot, 1) >= 0))); R.increment(R.slot($, "slot"), -1, true)) {
        c.tick();
        if (R.bool(!R.bool(R.lookup($.p, (R.str("itms") + R.str($.slot)))))) {
          R.child(R.slot($, "p"), (R.str("itm") + R.str($.slot))).value = R.copy(R.at($.item, "itm"));
          R.child(R.slot($, "p"), (R.str("itmk") + R.str($.slot))).value = R.copy(R.at($.item, "itmk"));
          R.child(R.slot($, "p"), (R.str("itme") + R.str($.slot))).value = R.copy(R.at($.item, "itme"));
          R.child(R.slot($, "p"), (R.str("itms") + R.str($.slot))).value = R.copy(R.at($.item, "itms"));
          R.child(R.slot($, "p"), (R.str("itmsk") + R.str($.slot))).value = R.copy(R.at($.item, "itmsk"));
          R.child(R.slot($, "p"), (R.str("itmpara") + R.str($.slot))).value = R.copy(R.at($.item, "itmpara"));
          $.placed = R.copy($.slot);
          break _loop2;
        }
      }
      if (R.bool((R.bool(!R.bool($.placed)) && R.bool(c.f.is_array($.depot_items))))) {
        R.child(R.slot($, "depot_items")).value = R.copy($.item);
      }
      return null;
    } finally { R.release($); }
  });
  c.declare("raid_skills_initialize", function rule_raid_skills_initialize(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["p","user","depot_items"], [0,2]);
    if (_args.length <= 2) $.depot_items = null;
    try {
      if (R.bool(!R.bool(c.f.is_array(R.at($.p, "clbpara"))))) {
        R.child(R.slot($, "p"), "clbpara").value = R.copy(c.f.get_clbpara(R.at($.p, "clbpara")));
      }
      R.alias(R.slot($, "c"), R.child(R.slot($, "p"), "clbpara"));
      if (R.bool(!R.bool(!R.bool(R.lookup($.c, "flash"))))) {
        return null;
      }
      $.cap = R.copy(c.f.raid_pouch_capacity($.p));
      $.has_appraise = R.copy(c.f.raid_skill_has($.p, "appraise"));
      $.has_ledger = R.copy(c.f.raid_skill_has($.p, "ledger"));
      $.has_evade = R.copy(c.f.raid_skill_has($.p, "evade"));
      $.has_seal = R.copy(c.f.raid_skill_has($.p, "seal"));
      $.has_shackle = R.copy(c.f.raid_skill_has($.p, "shackle"));
      if (R.bool((R.bool((R.bool((R.bool((R.bool((R.bool((R.cmp($.cap, 0) <= 0)) && R.bool(!R.bool($.has_appraise)))) && R.bool(!R.bool($.has_ledger)))) && R.bool(!R.bool($.has_evade)))) && R.bool(!R.bool($.has_seal)))) && R.bool(!R.bool($.has_shackle))))) {
        return null;
      }
      if (R.bool((R.bool(!R.bool((R.lookup($.c, "raid_tl") != null))) || R.bool(!R.bool(c.f.is_array(R.at($.c, "raid_tl"))))))) {
        R.child(R.slot($, "c"), "raid_tl").value = R.record();
      }
      R.alias(R.slot($, "tl"), R.child(R.slot($, "c"), "raid_tl"));
      if (R.bool((R.cmp($.cap, 0) > 0))) {
        R.child(R.slot($, "tl"), "pouch").value = R.record();
        if (R.bool(R.eq($.cap, 2, true))) {
          R.child(R.slot($, "p"), "money").value = R.add(R.int((R.lookup($.p, "money", true) ?? 0)), 120);
        } else if (R.bool((R.cmp($.cap, 3) >= 0))) {
          R.child(R.slot($, "p"), "money").value = R.add(R.int((R.lookup($.p, "money", true) ?? 0)), 300);
        }
      }
      if (R.bool($.has_appraise)) {
        R.child(R.slot($, "tl"), "appraise_left").value = 30;
        c.f.raid_give_entry_item(R.slot($, "p"), R.dict(["itm", "⟦i00401⟧", "itmk", "Y", "itme", 1, "itms", 1, "itmsk", "", "itmpara", ""]), R.slot($, "depot_items"));
      }
      if (R.bool($.has_ledger)) {
        R.child(R.slot($, "tl"), "looted_pids").value = R.record();
      }
      if (R.bool($.has_seal)) {
        const _loop3Source = R.list(["wp", "wk", "wg", "wc", "wd", "wf"]);
        _loop3: for (const _loop3Key of R.keys(_loop3Source)) {
          c.tick();
          $.wf = R.copy(_loop3Source[_loop3Key]);
          R.child(R.slot($, "p"), $.wf).value = R.add(R.int((R.lookup($.p, $.wf, true) ?? 0)), 18);
        }
      }
      if (R.bool($.has_shackle)) {
        $.pendant_para = R.copy((R.bool(c.f.function_exists("compatible_json_encode")) ? c.f.compatible_json_encode(R.dict(["raid_shackle", 1])) : c.f.json_encode(R.dict(["raid_shackle", 1]))));
        c.f.raid_give_entry_item(R.slot($, "p"), R.dict(["itm", "⟦i02686⟧", "itmk", "A", "itme", 1, "itms", 1, "itmsk", "vZ", "itmpara", R.copy($.pendant_para)]), R.slot($, "depot_items"));
      }
      return null;
    } finally { R.release($); }
  });
  c.declare("raid_pouch_item_forbidden", function rule_raid_pouch_item_forbidden(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["item"]);
    $.sk = R.str((R.lookup($.item, "itmsk", true) ?? ""));
    if (R.bool((R.bool((R.bool(!R.eq(c.f.strpos($.sk, "v"), false, true)) || R.bool(!R.eq(c.f.strpos($.sk, "V"), false, true)))) || R.bool(!R.eq(c.f.strpos($.sk, "^"), false, true))))) {
      return true;
    }
    $.para_raw = R.copy((R.lookup($.item, "itmpara", true) ?? ""));
    if (R.bool((R.bool(c.f.function_exists("fcg_phantom")) && R.bool(c.f.fcg_phantom($.para_raw))))) {
      return true;
    }
    if (R.bool((R.bool(c.f.function_exists("raid_is_protected_item")) && R.bool(c.f.raid_is_protected_item($.item))))) {
      return true;
    }
    $.para = R.copy((R.bool(c.f.is_array($.para_raw)) ? $.para_raw : c.f.json_decode(R.str($.para_raw), true)));
    if (R.bool((R.bool(c.f.is_array($.para)) && R.bool((R.bool(!R.bool(!R.bool(R.lookup($.para, "raid_part")))) || R.bool(!R.bool(!R.bool(R.lookup($.para, "raid_protected"))))))))) {
      return true;
    }
    if (R.bool(R.eq((R.lookup($.item, "itm", true) ?? ""), "⟦i02623⟧", true))) {
      return true;
    }
    return false;
    return null;
  });
  c.declare("raid_skill_command", function rule_raid_skill_command(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["p","command","input","blocked"], [0]);
    if (_args.length <= 3) $.blocked = false;
    try {
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      R.alias(R.slot($, "nosta"), R.slot(c.globals, "nosta"));
      if (R.bool(!R.bool(c.f.is_array(R.at($.p, "clbpara"))))) {
        R.child(R.slot($, "p"), "clbpara").value = R.copy(c.f.get_clbpara(R.at($.p, "clbpara")));
      }
      R.alias(R.slot($, "c"), R.child(R.slot($, "p"), "clbpara"));
      $.cap = R.copy(c.f.raid_pouch_capacity($.p));
      if (R.bool((R.cmp($.cap, 0) <= 0))) {
        return null;
      }
      if (R.bool((R.bool((R.bool((R.bool((R.bool((R.bool($.blocked) || R.bool(!R.bool(!R.bool(R.lookup($.p, "action")))))) || R.bool(!R.bool(!R.bool(R.lookup($.p, "itms0")))))) || R.bool((R.cmp(R.int((R.lookup($.p, "hp", true) ?? 0)), 0) <= 0)))) || R.bool(!R.bool(!R.bool(R.lookup($.c, "dialogue")))))) || R.bool(!R.bool(!R.bool(R.lookup($.c, "noskip_dialogue"))))))) {
        R.modify(R.slot($, "log"), ".", "⟪022955⟫<br>");
        return null;
      }
      if (R.bool((R.bool((R.bool(!R.bool((R.lookup($.input, "rdskill_nonce") != null))) || R.bool(!R.bool(c.f.is_scalar(R.at($.input, "rdskill_nonce")))))) || R.bool(!R.eq(R.str(R.at($.input, "rdskill_nonce")), R.str((R.lookup($.c, "rdskill_nonce", true) ?? 0)), true))))) {
        R.modify(R.slot($, "log"), ".", "⟪022956⟫<br>");
        return null;
      }
      R.child(R.slot($, "c"), "rdskill_nonce").value = R.add(R.int((R.lookup($.c, "rdskill_nonce", true) ?? 0)), 1);
      if (R.bool((R.bool(!R.bool((R.lookup(R.lookup($.c, "raid_tl", true), "pouch") != null))) || R.bool(!R.bool(c.f.is_array(R.at(R.at($.c, "raid_tl"), "pouch"))))))) {
        R.child(R.child(R.slot($, "c"), "raid_tl"), "pouch").value = R.record();
      }
      R.alias(R.slot($, "pouch"), R.child(R.child(R.slot($, "c"), "raid_tl"), "pouch"));
      if (R.bool(c.f.preg_match("/^rdskill_pouch_put_([1-6])$/", $.command, R.slot($, "m")))) {
        $.slot = R.int(R.at($.m, 1));
        $.itms = R.copy((R.lookup($.p, (R.str("itms") + R.str($.slot)), true) ?? 0));
        if (R.bool((R.bool(!R.bool(R.lookup($.p, (R.str("itm") + R.str($.slot))))) || R.bool((R.bool((R.bool(!R.bool($.itms)) && R.bool(!R.eq($.itms, $.nosta, true)))) && R.bool(!R.eq(R.str($.itms), R.str($.nosta), true))))))) {
          R.modify(R.slot($, "log"), ".", "⟪022957⟫<br>");
          return null;
        }
        if (R.bool((R.cmp(c.f.count($.pouch), $.cap) >= 0))) {
          R.modify(R.slot($,"log"),".",($.cap===1?event("pouchSingleLimit"):event("pouchLimit",{cap:$.cap}))+"<br>");
          return null;
        }
        $.item = R.dict([
          "itm", R.str(R.at($.p, (R.str("itm") + R.str($.slot)))),
          "itmk", R.str(R.at($.p, (R.str("itmk") + R.str($.slot)))),
          "itme", R.copy(R.at($.p, (R.str("itme") + R.str($.slot)))),
          "itms", R.copy(R.at($.p, (R.str("itms") + R.str($.slot)))),
          "itmsk", R.str(R.at($.p, (R.str("itmsk") + R.str($.slot)))),
          "itmpara", R.copy((R.lookup($.p, (R.str("itmpara") + R.str($.slot)), true) ?? ""))
        ]);
        if (R.bool(c.f.raid_pouch_item_forbidden($.item))) {
          R.modify(R.slot($, "log"), ".", "⟪022959⟫<br>");
          return null;
        }
        R.child(R.slot($, "pouch")).value = R.copy($.item);
        R.child(R.slot($, "p"), (R.str("itm") + R.str($.slot))).value = R.copy((R.child(R.slot($, "p"), (R.str("itmk") + R.str($.slot))).value = R.copy((R.child(R.slot($, "p"), (R.str("itmsk") + R.str($.slot))).value = R.copy((R.child(R.slot($, "p"), (R.str("itmpara") + R.str($.slot))).value = ""))))));
        R.child(R.slot($, "p"), (R.str("itme") + R.str($.slot))).value = R.copy((R.child(R.slot($, "p"), (R.str("itms") + R.str($.slot))).value = 0));
        $.nm = R.copy(c.f.htmlspecialchars(R.at($.item, "itm"), c.constant("ENT_QUOTES"), "UTF-8"));
        R.modify(R.slot($,"log"),".",'<span class="lime">'+R.str(event("pouchIn",{item:$.nm,used:c.f.count($.pouch),cap:$.cap}))+'</span>'+"<br>");
        return null;
      }
      if (R.bool(c.f.preg_match("/^rdskill_pouch_take_([0-2])$/", $.command, R.slot($, "m")))) {
        $.idx = R.int(R.at($.m, 1));
        if (R.bool((R.bool(!R.bool((R.lookup($.pouch, $.idx) != null))) || R.bool(!R.bool(R.lookup(R.lookup($.pouch, $.idx, true), "itm")))))) {
          R.modify(R.slot($, "log"), ".", "⟪022962⟫<br>");
          return null;
        }
        $.dest = 0;
        _loop4: for (($.s = 1); R.bool(((R.cmp($.s, 6) <= 0))); R.increment(R.slot($, "s"), 1, true)) {
          c.tick();
          $.s_sta = R.copy((R.lookup($.p, (R.str("itms") + R.str($.s)), true) ?? 0));
          if (R.bool((R.bool(!R.bool(R.lookup($.p, (R.str("itm") + R.str($.s))))) || R.bool((R.bool((R.bool(!R.bool($.s_sta)) && R.bool(!R.eq($.s_sta, $.nosta, true)))) && R.bool(!R.eq(R.str($.s_sta), R.str($.nosta), true))))))) {
            $.dest = R.copy($.s);
            break _loop4;
          }
        }
        if (R.bool(!R.bool($.dest))) {
          R.modify(R.slot($, "log"), ".", "⟪022963⟫<br>");
          return null;
        }
        $.item = R.copy(R.at($.pouch, $.idx));
        c.f.array_splice(R.slot($, "pouch"), $.idx, 1);
        R.child(R.slot($, "p"), (R.str("itm") + R.str($.dest))).value = R.copy(R.at($.item, "itm"));
        R.child(R.slot($, "p"), (R.str("itmk") + R.str($.dest))).value = R.copy(R.at($.item, "itmk"));
        R.child(R.slot($, "p"), (R.str("itme") + R.str($.dest))).value = R.copy(R.at($.item, "itme"));
        R.child(R.slot($, "p"), (R.str("itms") + R.str($.dest))).value = R.copy(R.at($.item, "itms"));
        R.child(R.slot($, "p"), (R.str("itmsk") + R.str($.dest))).value = R.copy(R.at($.item, "itmsk"));
        R.child(R.slot($, "p"), (R.str("itmpara") + R.str($.dest))).value = R.copy((R.lookup($.item, "itmpara", true) ?? ""));
        $.nm = R.copy(c.f.htmlspecialchars(R.str(R.at($.item, "itm")), c.constant("ENT_QUOTES"), "UTF-8"));
        R.modify(R.slot($,"log"),".",'<span class="lime">'+R.str(event("pouchOut",{item:$.nm}))+'</span>'+"<br>");
        return null;
      }
      return null;
    } finally { R.release($); }
  });
  c.declare("raid_skill_drop_pouch_on_death", function rule_raid_skill_drop_pouch_on_death(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["pd"], [0]);
    try {
      R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
      R.alias(R.slot($, "tablepre"), R.slot(c.globals, "tablepre"));
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      R.alias(R.slot($, "nosta"), R.slot(c.globals, "nosta"));
      if (R.bool((R.bool(!R.bool(c.f.is_array($.pd))) || R.bool(!R.bool(!R.bool(R.lookup($.pd, "type"))))))) {
        return null;
      }
      if (R.bool(!R.bool(c.f.is_array(R.at($.pd, "clbpara"))))) {
        R.child(R.slot($, "pd"), "clbpara").value = R.copy((R.bool(c.f.function_exists("get_clbpara")) ? c.f.get_clbpara((R.lookup($.pd, "clbpara", true) ?? "")) : c.f.json_decode(R.str((R.lookup($.pd, "clbpara", true) ?? "")), true)));
      }
      if (R.bool((R.bool(!R.bool(R.lookup(R.lookup(R.lookup($.pd, "clbpara", true), "raid_tl", true), "pouch"))) || R.bool(!R.bool(c.f.is_array(R.at(R.at(R.at($.pd, "clbpara"), "raid_tl"), "pouch"))))))) {
        return null;
      }
      $.pouch = R.copy(R.at(R.at(R.at($.pd, "clbpara"), "raid_tl"), "pouch"));
      R.child(R.child(R.child(R.slot($, "pd"), "clbpara"), "raid_tl"), "pouch").value = R.record();
      if (R.bool((R.bool(!R.bool(!R.bool(R.lookup(R.lookup(R.lookup($.pd, "clbpara", true), "raid", true), "bird_direct_hit")))) || R.bool(R.eq(R.int((R.lookup($.pd, "state", true) ?? 0)), 61, true))))) {
        return null;
      }
      $.dropped = 0;
      $.pls = R.int((R.lookup($.pd, "pls", true) ?? 0));
      const _loop5Source = $.pouch;
      _loop5: for (const _loop5Key of R.keys(_loop5Source)) {
        c.tick();
        $.item = R.copy(_loop5Source[_loop5Key]);
        if (R.bool((R.bool(!R.bool(R.lookup($.item, "itm"))) || R.bool(!R.bool(R.lookup($.item, "itmk")))))) {
          continue _loop5;
        }
        $.itms = R.copy((R.lookup($.item, "itms", true) ?? 0));
        if (R.bool((R.bool((R.bool(!R.bool($.itms)) && R.bool(!R.eq($.itms, $.nosta, true)))) && R.bool(!R.eq(R.str($.itms), R.str($.nosta), true))))) {
          continue _loop5;
        }
        $.para_val = R.copy((R.lookup($.item, "itmpara", true) ?? ""));
        if (R.bool(c.f.is_array($.para_val))) {
          $.para_val = R.copy((R.bool(c.f.function_exists("compatible_json_encode")) ? c.f.compatible_json_encode($.para_val) : c.f.json_encode($.para_val)));
        }
        if (R.bool((R.bool((R.bool(($.db != null && $.tablepre != null)) && R.bool((R.cmp($.pls, 0) >= 0)))) && R.bool((R.cmp($.pls, 250) < 0))))) {
          $.db.array_insert((R.str($.tablepre) + "mapitem"), R.dict([
            "itm", R.str(R.at($.item, "itm")),
            "itmk", R.str(R.at($.item, "itmk")),
            "itme", R.copy(R.at($.item, "itme")),
            "itms", R.copy(R.at($.item, "itms")),
            "itmsk", R.str((R.lookup($.item, "itmsk", true) ?? "")),
            "itmpara", R.str($.para_val),
            "pls", R.copy($.pls)
          ]));
          R.increment(R.slot($, "dropped"), 1, true);
        }
      }
      if (R.bool((R.cmp($.dropped, 0) > 0))) {
        $.who = R.copy(c.f.htmlspecialchars(R.str((R.lookup($.pd, "nm", true) ?? (R.lookup($.pd, "name", true) ?? "⟪022965⟫"))), c.constant("ENT_QUOTES"), "UTF-8"));
        R.modify(R.slot($,"log"),".",'<span class="yellow">'+R.str(event("battlePouch",{whose:possessive($.who),count:$.dropped}))+'</span>'+"<br>");
      }
      return null;
    } finally { R.release($); }
  });
  c.declare("raid_skill_find_rate", function rule_raid_skill_find_rate(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["p","find_obbs"]);
    if (R.bool((R.bool(!R.bool(R.lookup($.p, "type"))) && R.bool(c.f.raid_skill_has($.p, "appraise"))))) {
      return c.f.min(100, R.add($.find_obbs, 8));
    }
    return $.find_obbs;
    return null;
  });
  c.declare("raid_skill_on_ground_pickup", function rule_raid_skill_on_ground_pickup(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["p"], [0]);
    try {
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      if (R.bool((R.bool(!R.bool(!R.bool(R.lookup($.p, "type")))) || R.bool(!R.bool(c.f.raid_skill_has($.p, "appraise")))))) {
        return null;
      }
      if (R.bool(!R.bool(c.f.is_array(R.at($.p, "clbpara"))))) {
        R.child(R.slot($, "p"), "clbpara").value = R.copy(c.f.get_clbpara(R.at($.p, "clbpara")));
      }
      if (R.bool((R.bool(!R.bool((R.lookup(R.lookup($.p, "clbpara", true), "raid_tl") != null))) || R.bool(!R.bool(c.f.is_array(R.at(R.at($.p, "clbpara"), "raid_tl"))))))) {
        R.child(R.child(R.slot($, "p"), "clbpara"), "raid_tl").value = R.dict(["appraise_left", 30]);
      }
      $.left = R.copy((R.bool((R.lookup(R.lookup(R.lookup($.p, "clbpara", true), "raid_tl", true), "appraise_left") != null)) ? R.int(R.at(R.at(R.at($.p, "clbpara"), "raid_tl"), "appraise_left")) : 30));
      if (R.bool((R.cmp($.left, 0) <= 0))) {
        return null;
      }
      R.child(R.child(R.child(R.slot($, "p"), "clbpara"), "raid_tl"), "appraise_left").value = (R.num($.left) - R.num(1));
      R.child(R.slot($, "p"), "money").value = R.add(R.int((R.lookup($.p, "money", true) ?? 0)), 25);
      R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪022968⟫</span><br>");
      return null;
    } finally { R.release($); }
  });
  c.declare("raid_skill_corpse_dice_bonus", function rule_raid_skill_corpse_dice_bonus(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["p"]);
    return (R.bool((R.bool(!R.bool(R.lookup($.p, "type"))) && R.bool(c.f.raid_skill_has($.p, "ledger")))) ? 6 : 0);
    return null;
  });
  c.declare("raid_skill_on_corpse_loot", function rule_raid_skill_on_corpse_loot(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["p","corpse"], [0]);
    try {
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      if (R.bool((R.bool((R.bool(!R.bool(!R.bool(R.lookup($.p, "type")))) || R.bool(!R.bool(c.f.raid_skill_has($.p, "ledger"))))) || R.bool(!R.bool(c.f.is_array($.corpse)))))) {
        return null;
      }
      $.cpid = R.int((R.lookup($.corpse, "pid", true) ?? 0));
      if (R.bool((R.cmp($.cpid, 0) <= 0))) {
        return null;
      }
      if (R.bool(!R.bool(c.f.is_array(R.at($.p, "clbpara"))))) {
        R.child(R.slot($, "p"), "clbpara").value = R.copy(c.f.get_clbpara(R.at($.p, "clbpara")));
      }
      if (R.bool((R.bool(!R.bool((R.lookup(R.lookup(R.lookup($.p, "clbpara", true), "raid_tl", true), "looted_pids") != null))) || R.bool(!R.bool(c.f.is_array(R.at(R.at(R.at($.p, "clbpara"), "raid_tl"), "looted_pids"))))))) {
        R.child(R.child(R.child(R.slot($, "p"), "clbpara"), "raid_tl"), "looted_pids").value = R.record();
      }
      R.alias(R.slot($, "looted"), R.child(R.child(R.child(R.slot($, "p"), "clbpara"), "raid_tl"), "looted_pids"));
      if (R.bool((R.bool(c.f.in_array($.cpid, $.looted, true)) || R.bool((R.cmp(c.f.count($.looted), 24) >= 0))))) {
        return null;
      }
      R.child(R.slot($, "looted")).value = R.copy($.cpid);
      const beforeStamina=R.int($.p.sp);
      $.sp_gain = R.copy(c.f.max(1, R.int(c.f.round((R.num(R.int((R.lookup($.p, "msp", true) ?? 0))) * R.num(0.08))))));
      if (R.bool((R.cmp(R.int((R.lookup($.p, "sp", true) ?? 0)), R.int((R.lookup($.p, "msp", true) ?? 0))) < 0))) {
        R.child(R.slot($, "p"), "sp").value = R.copy(c.f.min(R.int(R.at($.p, "msp")), R.add(R.int(R.at($.p, "sp")), $.sp_gain)));
      }
      R.child(R.slot($, "p"), "money").value = R.add(R.int((R.lookup($.p, "money", true) ?? 0)), 40);
      R.modify(R.slot($,"log"),".",'<span class="lime">'+R.str(R.int($.p.sp)>beforeStamina?event("salvageBonus",{stamina:R.int($.p.sp)-beforeStamina}):event("salvageFull"))+'</span>'+"<br>");
      return null;
    } finally { R.release($); }
  });
  c.declare("raid_action_sp_cost", function rule_raid_action_sp_cost(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["p","costsp","act"], [0]);
    try {
      if (R.bool((R.bool((R.bool(R.eq($.act, "move", true)) && R.bool(!R.bool(R.lookup($.p, "type"))))) && R.bool(c.f.raid_skill_has($.p, "evade"))))) {
        return c.f.max(1, (R.num(R.int($.costsp)) - R.num(3)));
      }
      return $.costsp;
      return null;
    } finally { R.release($); }
  });
  c.declare("raid_is_in_warn_area", function rule_raid_is_in_warn_area(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["p"]);
    try {
      R.alias(R.slot($, "arealist"), R.slot(c.globals, "arealist"));
      R.alias(R.slot($, "areanum"), R.slot(c.globals, "areanum"));
      R.alias(R.slot($, "areaadd"), R.slot(c.globals, "areaadd"));
      if (R.bool((R.bool(!R.bool(!R.bool(R.lookup($.p, "type")))) || R.bool(!R.eq(R.int((R.lookup($.p, "pgroup", true) ?? 0)), 0, true))))) {
        return false;
      }
      if (R.bool((R.bool((R.bool(!R.bool($.arealist)) || R.bool(!R.bool(c.f.is_array($.arealist))))) || R.bool(!R.bool(($.areanum != null)))))) {
        return false;
      }
      $.step = R.copy(c.f.max(1, R.int(($.areaadd ?? 0))));
      $.warn = R.copy(c.f.array_map("intval", c.f.array_slice($.arealist, R.add(R.int($.areanum), 1), $.step)));
      return c.f.in_array(R.int((R.lookup($.p, "pls", true) ?? (-R.num(1)))), $.warn, true);
      return null;
    } finally { R.release($); }
  });
  c.declare("raid_skill_adjust_hitrate", function rule_raid_skill_adjust_hitrate(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["pa","pd","hitrate"], [0,1]);
    try {
      if (R.bool((R.bool(!R.bool(R.lookup($.pd, "type"))) && R.bool(c.f.raid_skill_has($.pd, "evade"))))) {
        return c.f.max(5, (R.num($.hitrate) - R.num(8)));
      }
      return $.hitrate;
      return null;
    } finally { R.release($); }
  });
  c.declare("raid_active_rate_override", function rule_raid_active_rate_override(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["pa","pd"], [0,1]);
    try {
      if (R.bool((R.bool((R.bool(!R.bool(R.lookup($.pa, "type"))) && R.bool(c.f.raid_skill_has($.pa, "evade")))) && R.bool(c.f.raid_is_in_warn_area($.pa))))) {
        return 100;
      }
      if (R.bool((R.bool((R.bool(!R.bool(R.lookup($.pd, "type"))) && R.bool(c.f.raid_skill_has($.pd, "evade")))) && R.bool(c.f.raid_is_in_warn_area($.pd))))) {
        return 0;
      }
      return null;
      return null;
    } finally { R.release($); }
  });
  c.declare("raid_skill_att_bonus", function rule_raid_skill_att_bonus(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["pa","base_att"], [0]);
    try {
      if (R.bool((R.bool(!R.bool(R.lookup($.pa, "type"))) && R.bool(c.f.raid_skill_has($.pa, "shackle"))))) {
        return R.int(c.f.round((R.num($.base_att) * R.num(1.10))));
      }
      return $.base_att;
      return null;
    } finally { R.release($); }
  });
  c.declare("raid_skill_adjust_damage", function rule_raid_skill_adjust_damage(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["pa","pd","damage"], [0,1]);
    try {
      if (R.bool((R.cmp($.damage, 0) <= 0))) {
        return $.damage;
      }
      if (R.bool(!R.bool(!R.bool(R.lookup($.pa, "_raid_seal_suppressed"))))) {
        $.damage = R.copy(c.f.max(1, R.int(c.f.round((R.num($.damage) * R.num(0.94))))));
      }
      if (R.bool((R.bool((R.bool(!R.bool(R.lookup($.pa, "type"))) && R.bool(c.f.raid_skill_has($.pa, "seal")))) && R.bool((R.cmp(R.int((R.lookup($.pd, "hp", true) ?? 0)), R.int((R.lookup($.pa, "hp", true) ?? 0))) > 0))))) {
        $.damage = R.int(c.f.round((R.num($.damage) * R.num(1.10))));
        R.child(R.slot($, "pd"), "_raid_seal_suppressed").value = 1;
      }
      if (R.bool((R.bool((R.bool(!R.bool(R.lookup($.pa, "type"))) && R.bool(c.f.raid_skill_has($.pa, "shackle")))) && R.bool((R.cmp(R.int((R.lookup($.pa, "rp", true) ?? 0)), 100) >= 0))))) {
        $.damage = R.int(c.f.round((R.num($.damage) * R.num(1.08))));
      }
      if (R.bool((R.bool((R.bool(!R.bool(R.lookup($.pd, "type"))) && R.bool(c.f.raid_skill_has($.pd, "evade")))) && R.bool(c.f.raid_is_in_warn_area($.pd))))) {
        $.damage = R.copy(c.f.max(1, R.int(c.f.round((R.num($.damage) * R.num(0.88))))));
      }
      return $.damage;
      return null;
    } finally { R.release($); }
  });
  c.declare("raid_skills_battle_end", function rule_raid_skills_battle_end(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["p"], [0]);
    try {
      R.remove($.p, "_raid_seal_suppressed");
      return null;
    } finally { R.release($); }
  });
  c.declare("raid_shackle_lines", function rule_raid_shackle_lines(..._args) {
    const $ = R.bindArgs(R.scope(), _args, []);
    return R.list(["⟪002961⟫", "⟪022971⟫", "⟪022972⟫", "⟪022973⟫", "⟪022974⟫", "⟪022975⟫"]);
    return null;
  });
  c.declare("raid_ensure_shackle_dialogue", function rule_raid_ensure_shackle_dialogue(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["line_idx"]);
    if (_args.length <= 0) $.line_idx = null;
    try {
      R.alias(R.slot($, "dialogues"), R.slot(c.globals, "dialogues"));
      R.alias(R.slot($, "dialogue_branch"), R.slot(c.globals, "dialogue_branch"));
      if (R.bool((R.bool(!R.bool(($.dialogues != null))) || R.bool(!R.bool(c.f.is_array($.dialogues)))))) {
        $.dialogues = R.record();
      }
      if (R.bool((R.bool(!R.bool(($.dialogue_branch != null))) || R.bool(!R.bool(c.f.is_array($.dialogue_branch)))))) {
        $.dialogue_branch = R.record();
      }
      $.lines = R.copy(c.f.raid_shackle_lines());
      $.idx = R.copy((R.bool((R.bool(!R.eq($.line_idx, null, true)) && R.bool((R.lookup($.lines, R.int($.line_idx)) != null)))) ? R.int($.line_idx) : c.f.mt_rand(0, (R.num(c.f.count($.lines)) - R.num(1)))));
      R.child(R.slot($, "dialogues"), "raid_shackle_pendant").value = R.list([(R.str("<span class=\"clan b\">⟪002960⟫</span><br><br>") + R.str(R.at($.lines, $.idx)))]);
      R.child(R.slot($, "dialogue_branch"), "raid_shackle_pendant").value = R.dict([0, "⟪002962⟫", 1, "⟪002963⟫"]);
      return null;
    } finally { R.release($); }
  });
  c.declare("raid_special_item_use", function rule_raid_special_item_use(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["itmn","data"], [1]);
    try {
      R.alias(R.slot($, "mode"), R.slot(c.globals, "mode"));
      R.alias(R.slot($, "dialogue_id"), R.slot(c.globals, "dialogue_id"));
      R.alias(R.slot($, "opendialog"), R.slot(c.globals, "opendialog"));
      $.itmn = R.int($.itmn);
      if (R.bool((R.bool((R.cmp($.itmn, 1) < 0)) || R.bool((R.cmp($.itmn, 6) > 0))))) {
        return false;
      }
      $.para = R.copy((R.bool(c.f.function_exists("get_itmpara")) ? c.f.get_itmpara((R.lookup($.data, (R.str("itmpara") + R.str($.itmn)), true) ?? "")) : c.f.json_decode(R.str((R.lookup($.data, (R.str("itmpara") + R.str($.itmn)), true) ?? "")), true)));
      if (R.bool(!R.bool(R.lookup($.para, "raid_shackle")))) {
        return false;
      }
      if (R.bool(!R.bool(c.f.is_array(R.at($.data, "clbpara"))))) {
        R.child(R.slot($, "data"), "clbpara").value = R.copy(c.f.get_clbpara(R.at($.data, "clbpara")));
      }
      if (R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.data, "clbpara", true), "flash"))))) {
        return false;
      }
      if (R.bool((R.bool(!R.bool((R.lookup(R.lookup($.data, "clbpara", true), "raid_tl") != null))) || R.bool(!R.bool(c.f.is_array(R.at(R.at($.data, "clbpara"), "raid_tl"))))))) {
        R.child(R.child(R.slot($, "data"), "clbpara"), "raid_tl").value = R.record();
      }
      $.lines = R.copy(c.f.raid_shackle_lines());
      $.pick_idx = R.copy(c.f.mt_rand(0, (R.num(c.f.count($.lines)) - R.num(1))));
      R.child(R.child(R.child(R.slot($, "data"), "clbpara"), "raid_tl"), "pendant_slot").value = R.copy($.itmn);
      R.child(R.child(R.child(R.slot($, "data"), "clbpara"), "raid_tl"), "pendant_line").value = R.copy($.pick_idx);
      c.f.raid_ensure_shackle_dialogue($.pick_idx);
      R.child(R.child(R.slot($, "data"), "clbpara"), "dialogue").value = "raid_shackle_pendant";
      $.dialogue_id = "raid_shackle_pendant";
      $.opendialog = "dialogue";
      $.mode = "command";
      return true;
      return null;
    } finally { R.release($); }
  });
  c.declare("raid_shackle_apply_choice", function rule_raid_shackle_apply_choice(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["p","choice_idx"], [0]);
    try {
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      R.alias(R.slot($, "nosta"), R.slot(c.globals, "nosta"));
      if (R.bool(!R.bool(c.f.is_array(R.at($.p, "clbpara"))))) {
        R.child(R.slot($, "p"), "clbpara").value = R.copy(c.f.get_clbpara(R.at($.p, "clbpara")));
      }
      $.slot = R.int((R.lookup(R.lookup(R.lookup($.p, "clbpara", true), "raid_tl", true), "pendant_slot", true) ?? 0));
      R.remove(R.at(R.at($.p, "clbpara"), "raid_tl"), "pendant_slot");
      R.remove(R.at(R.at($.p, "clbpara"), "raid_tl"), "pendant_line");
      R.remove(R.at($.p, "clbpara"), "dialogue");
      R.remove(R.at($.p, "clbpara"), "noskip_dialogue");
      if (R.bool((R.bool((R.bool(R.eq(R.int($.choice_idx), 0, true)) && R.bool((R.cmp($.slot, 1) >= 0)))) && R.bool((R.cmp($.slot, 6) <= 0))))) {
        $.para = R.copy((R.bool(c.f.function_exists("get_itmpara")) ? c.f.get_itmpara((R.lookup($.p, (R.str("itmpara") + R.str($.slot)), true) ?? "")) : c.f.json_decode(R.str((R.lookup($.p, (R.str("itmpara") + R.str($.slot)), true) ?? "")), true)));
        if (R.bool(!R.bool(!R.bool(R.lookup($.para, "raid_shackle"))))) {
          $.old_art = R.dict([
            "itm", R.copy((R.lookup($.p, "art", true) ?? "")),
            "itmk", R.copy((R.lookup($.p, "artk", true) ?? "")),
            "itme", R.copy((R.lookup($.p, "arte", true) ?? 0)),
            "itms", R.copy((R.lookup($.p, "arts", true) ?? 0)),
            "itmsk", R.copy((R.lookup($.p, "artsk", true) ?? "")),
            "itmpara", R.copy((R.lookup($.p, "artpara", true) ?? ""))
          ]);
          R.child(R.slot($, "p"), "art").value = R.copy(R.at($.p, (R.str("itm") + R.str($.slot))));
          R.child(R.slot($, "p"), "artk").value = R.copy(R.at($.p, (R.str("itmk") + R.str($.slot))));
          R.child(R.slot($, "p"), "arte").value = R.copy(R.at($.p, (R.str("itme") + R.str($.slot))));
          R.child(R.slot($, "p"), "arts").value = R.copy(R.at($.p, (R.str("itms") + R.str($.slot))));
          R.child(R.slot($, "p"), "artsk").value = R.copy(R.at($.p, (R.str("itmsk") + R.str($.slot))));
          R.child(R.slot($, "p"), "artpara").value = R.copy((R.lookup($.p, (R.str("itmpara") + R.str($.slot)), true) ?? ""));
          if (R.bool((R.bool(!R.bool(!R.bool(R.lookup($.old_art, "itm")))) && R.bool((R.bool(!R.bool(!R.bool(R.lookup($.old_art, "itms")))) || R.bool(R.eq(R.at($.old_art, "itms"), $.nosta, true))))))) {
            R.child(R.slot($, "p"), (R.str("itm") + R.str($.slot))).value = R.copy(R.at($.old_art, "itm"));
            R.child(R.slot($, "p"), (R.str("itmk") + R.str($.slot))).value = R.copy(R.at($.old_art, "itmk"));
            R.child(R.slot($, "p"), (R.str("itme") + R.str($.slot))).value = R.copy(R.at($.old_art, "itme"));
            R.child(R.slot($, "p"), (R.str("itms") + R.str($.slot))).value = R.copy(R.at($.old_art, "itms"));
            R.child(R.slot($, "p"), (R.str("itmsk") + R.str($.slot))).value = R.copy(R.at($.old_art, "itmsk"));
            R.child(R.slot($, "p"), (R.str("itmpara") + R.str($.slot))).value = R.copy(R.at($.old_art, "itmpara"));
          } else {
            R.child(R.slot($, "p"), (R.str("itm") + R.str($.slot))).value = R.copy((R.child(R.slot($, "p"), (R.str("itmk") + R.str($.slot))).value = R.copy((R.child(R.slot($, "p"), (R.str("itmsk") + R.str($.slot))).value = R.copy((R.child(R.slot($, "p"), (R.str("itmpara") + R.str($.slot))).value = ""))))));
            R.child(R.slot($, "p"), (R.str("itme") + R.str($.slot))).value = R.copy((R.child(R.slot($, "p"), (R.str("itms") + R.str($.slot))).value = 0));
          }
          R.modify(R.slot($, "log"), ".", "<span class=\"clan\">⟪022976⟫</span><br>");
          return true;
        }
      }
      R.modify(R.slot($, "log"), ".", "<span class=\"grey\">⟪022977⟫</span><br>");
      return true;
      return null;
    } finally { R.release($); }
  });
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  return 1;
}
