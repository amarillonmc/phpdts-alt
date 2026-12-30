// BUFFALO · include/game/severe_status.func.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  c.declare("severe_enabled", function rule_severe_enabled(..._args) {
    const $ = R.bindArgs(R.scope(), _args, []);
    return (R.bool(c.f.function_exists("ending_routes_enabled")) ? c.f.ending_routes_enabled() : (R.bool(!R.bool(!R.bool(R.lookup(c.globals, "ending_routes_v2")))) && R.bool(!R.bool(!R.bool(R.lookup(c.globals, "club_skills"))))));
    return null;
  });
  c.declare("severe_para", function rule_severe_para(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data"]);
    return (R.bool((R.lookup($.data, "clbpara") != null)) ? c.f.get_clbpara(R.at($.data, "clbpara")) : R.record());
    return null;
  });
  c.declare("severe_has", function rule_severe_has(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data","key"]);
    if (R.bool(!R.bool(c.f.severe_enabled()))) {
      return false;
    }
    $.p = R.copy(c.f.severe_para($.data));
    return !R.bool(!R.bool(R.lookup(R.lookup($.p, "severe_inf", true), $.key)));
    return null;
  });
  c.declare("severe_curse", function rule_severe_curse(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data","key"]);
    if (R.bool(!R.bool(c.f.severe_enabled()))) {
      return false;
    }
    $.p = R.copy(c.f.severe_para($.data));
    return !R.bool(!R.bool(R.lookup(R.lookup($.p, "curses", true), $.key)));
    return null;
  });
  c.declare("severe_apply", function rule_severe_apply(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data","key"], [0]);
    try {
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      if (R.bool(!R.bool(c.f.severe_enabled()))) {
        return false;
      }
      $.race = R.int((R.lookup($.data, "race", true) ?? 0));
      if (R.bool((R.bool(R.eq($.key, "head")) && R.bool(c.f.in_array($.race, R.list([2, 5]), true))))) {
        return false;
      }
      if (R.bool((R.bool(c.f.in_array($.key, R.list(["upper", "lower"]), true)) && R.bool(R.eq($.race, 4))))) {
        return false;
      }
      R.child(R.slot($, "data"), "clbpara").value = R.copy(c.f.severe_para($.data));
      $.was_set = !R.bool(!R.bool(R.lookup(R.lookup(R.lookup($.data, "clbpara", true), "severe_inf", true), $.key)));
      R.remove(R.at($.data, "clbpara"), "severe_rest_elapsed");
      if (R.bool(R.eq($.key, "head"))) {
        R.child(R.child(R.slot($, "data"), "clbpara"), "severe_head").value = 1;
        R.child(R.slot($, "data"), "gg_flag").value = 61;
        if (R.bool(!R.bool(R.lookup($.data, "type")))) {
          R.modify(R.slot($, "log"), ".", "<span class=\"red\">⟪023533⟫</span><br>");
        }
        return true;
      }
      R.child(R.child(R.child(R.slot($, "data"), "clbpara"), "severe_inf"), $.key).value = 1;
      if (R.bool((R.bool(!R.bool($.was_set)) && R.bool(!R.bool(R.lookup($.data, "type")))))) {
        if (R.bool(R.eq($.key, "bleeding", true))) {
          if (R.bool(R.eq(R.int((R.lookup($.data, "club", true) ?? 0)), 8, true))) {
            R.modify(R.slot($, "log"), ".", "<span class=\"red\">⟪023534⟫</span><br>");
          }
        } else {
          $.inf_tips = R.dict([
            "upper", "<span class=\"red\">⟪023535⟫</span><br>",
            "lower", "<span class=\"red\">⟪023536⟫</span><br>",
            "rupture", "<span class=\"red\">⟪023537⟫</span><br>",
            "frenzy", "<span class=\"red\">⟪023538⟫</span><br>",
            "nightmare", "<span class=\"purple\">⟪023539⟫</span><br>"
          ]);
          if (R.bool((R.lookup($.inf_tips, $.key) != null))) {
            R.modify(R.slot($, "log"), ".", R.at($.inf_tips, $.key));
          }
        }
      }
      return true;
      return null;
    } finally { R.release($); }
  });
  c.declare("severe_apply_curse", function rule_severe_apply_curse(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data","key"], [0]);
    try {
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      if (R.bool(!R.bool(c.f.severe_enabled()))) {
        return null;
      }
      R.child(R.slot($, "data"), "clbpara").value = R.copy(c.f.severe_para($.data));
      $.was_set = !R.bool(!R.bool(R.lookup(R.lookup(R.lookup($.data, "clbpara", true), "curses", true), $.key)));
      R.remove(R.at($.data, "clbpara"), "severe_rest_elapsed");
      R.child(R.child(R.child(R.slot($, "data"), "clbpara"), "curses"), $.key).value = 1;
      if (R.bool((R.bool(!R.bool($.was_set)) && R.bool(!R.bool(R.lookup($.data, "type")))))) {
        $.curse_tips = R.dict([
          "darkness", "⟪023540⟫",
          "confusion", "⟪023541⟫",
          "weakness", "⟪023542⟫",
          "revenge", "⟪023543⟫",
          "betrayal", "⟪023544⟫",
          "legbreak", "⟪023545⟫",
          "beast", "⟪023546⟫",
          "trouble", "⟪023547⟫",
          "illluck", "⟪023548⟫"
        ]);
        if (R.bool((R.lookup($.curse_tips, $.key) != null))) {
          R.modify(R.slot($, "log"), ".", (R.str((R.str("<span class=\"purple\">⟪023549⟫") + R.str(R.at($.curse_tips, $.key)))) + R.str("</span><br>")));
        }
      }
      if (R.bool(R.eq($.key, "beast"))) {
        c.f.severe_apply(R.slot($, "data"), "frenzy");
      }
      return null;
    } finally { R.release($); }
  });
  c.declare("severe_effective", function rule_severe_effective(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data","key"]);
    if (R.bool(!R.bool(c.f.severe_has($.data, $.key)))) {
      return false;
    }
    if (R.bool(R.eq($.key, "lower"))) {
      if (R.bool((R.bool(!R.bool(!R.bool(R.lookup($.data, "arfs")))) && R.bool(!R.eq(c.objects.position((R.lookup($.data, "arf", true) ?? ""), "prosthesis"), false, true))))) {
        return false;
      }
      const _loop1Source = R.list(["arf", "ara"]);
      _loop1: for (const _loop1Key of R.keys(_loop1Source)) {
        c.tick();
        $.slot = R.copy(_loop1Source[_loop1Key]);
        if (R.bool(!R.bool(!R.bool(R.lookup($.data, (R.str($.slot) + R.str("s"))))))) {
          $.spara = R.copy(c.f.get_itmpara((R.lookup($.data, (R.str($.slot) + R.str("para")), true) ?? "")));
          if (R.bool(!R.bool(!R.bool(R.lookup($.spara, "IgnoreLowerBreak"))))) {
            return false;
          }
        }
      }
    }
    if (R.bool(R.eq($.key, "upper"))) {
      if (R.bool((R.bool(!R.bool(!R.bool(R.lookup($.data, "arbs")))) && R.bool(!R.eq(c.objects.position((R.lookup($.data, "arb", true) ?? ""), "prosthesis"), false, true))))) {
        return false;
      }
      const _loop2Source = R.list(["ara", "arf"]);
      _loop2: for (const _loop2Key of R.keys(_loop2Source)) {
        c.tick();
        $.slot = R.copy(_loop2Source[_loop2Key]);
        if (R.bool(!R.bool(!R.bool(R.lookup($.data, (R.str($.slot) + R.str("s"))))))) {
          $.spara = R.copy(c.f.get_itmpara((R.lookup($.data, (R.str($.slot) + R.str("para")), true) ?? "")));
          if (R.bool(!R.bool(!R.bool(R.lookup($.spara, "IgnoreUpperBreak"))))) {
            return false;
          }
        }
      }
    }
    return true;
    return null;
  });
  c.declare("severe_cure", function rule_severe_cure(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data","keys"], [0]);
    try {
      R.child(R.slot($, "data"), "clbpara").value = R.copy(c.f.severe_para($.data));
      $.cured = false;
      const _loop3Source = R.asArray($.keys);
      _loop3: for (const _loop3Key of R.keys(_loop3Source)) {
        c.tick();
        $.key = R.copy(_loop3Source[_loop3Key]);
        if (R.bool((R.bool(R.eq($.key, "frenzy")) && R.bool(c.f.severe_curse($.data, "beast"))))) {
          continue _loop3;
        }
        if (R.bool(!R.bool(!R.bool(R.lookup(R.lookup(R.lookup($.data, "clbpara", true), "severe_inf", true), $.key))))) {
          $.cured = true;
        }
        if (R.bool((R.bool(R.eq($.key, "bleeding")) && R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.data, "clbpara", true), "bleeding_mhp"))))))) {
          R.modify(R.child(R.slot($, "data"), "mhp"), "+", R.at(R.at($.data, "clbpara"), "bleeding_mhp"));
          R.remove(R.at($.data, "clbpara"), "bleeding_mhp");
        }
        R.remove(R.at(R.at($.data, "clbpara"), "severe_inf"), $.key);
      }
      return $.cured;
      return null;
    } finally { R.release($); }
  });
  c.declare("severe_cleanse", function rule_severe_cleanse(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data"], [0]);
    try {
      if (R.bool(!R.bool(c.f.severe_enabled()))) {
        return false;
      }
      R.child(R.slot($, "data"), "clbpara").value = R.copy(c.f.severe_para($.data));
      $.had_curse = !R.bool(!R.bool(R.lookup(R.lookup($.data, "clbpara", true), "curses")));
      R.remove(R.at($.data, "clbpara"), "curses");
      R.remove(R.at($.data, "clbpara"), "illluck");
      $.keys = R.list(["bleeding", "rupture", "frenzy"]);
      if (R.bool(R.eq(R.int((R.lookup($.data, "club", true) ?? 0)), 8))) {
        $.keys = R.copy(c.f.array_merge($.keys, R.list(["upper", "lower"])));
      }
      return (R.bool(c.f.severe_cure(R.slot($, "data"), $.keys)) || R.bool($.had_curse));
      return null;
    } finally { R.release($); }
  });
  c.declare("severe_rest", function rule_severe_rest(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data","elapsed"], [0]);
    try {
      if (R.bool(!R.bool(c.f.severe_enabled()))) {
        return null;
      }
      R.child(R.slot($, "data"), "clbpara").value = R.copy(c.f.severe_para($.data));
      R.child(R.child(R.slot($, "data"), "clbpara"), "severe_rest_elapsed").value = R.copy(c.f.min(3600, R.add((R.lookup(R.lookup($.data, "clbpara", true), "severe_rest_elapsed", true) ?? 0), c.f.max(0, $.elapsed))));
      c.f.severe_cure(R.slot($, "data"), R.list(["frenzy"]));
      $.needed = R.copy((R.bool(R.eq(R.int((R.lookup($.data, "club", true) ?? 0)), 8)) ? 60 : 180));
      if (R.bool(c.f.function_exists("talent_rest_required"))) {
        $.needed = R.copy(c.f.talent_rest_required($.data, $.needed));
      } else {
        R.modify(R.slot($, "needed"), "*", c.f.max(.5, (R.num(1) - R.num(R.arithmetic(R.num((R.lookup(R.lookup(R.lookup($.data, "clbpara", true), "talent_bonus", true), "rest_time", true) ?? 0)), "/", 100)))));
      }
      if (R.bool((R.cmp(R.at(R.at($.data, "clbpara"), "severe_rest_elapsed"), $.needed) >= 0))) {
        if (R.bool((R.bool(c.f.severe_cleanse(R.slot($, "data"))) && R.bool(!R.bool(R.lookup($.data, "type")))))) {
          R.modify(R.child(R.temp(c.globals), "log"), ".", "<span class=\"lime\">⟪023551⟫</span><br>");
        }
      }
      return null;
    } finally { R.release($); }
  });
  c.declare("severe_can_horizon", function rule_severe_can_horizon(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data"]);
    return !R.bool(c.f.severe_has($.data, "nightmare"));
    return null;
  });
  c.declare("severe_can_use_item", function rule_severe_can_use_item(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data","itmk","itm"]);
    if (_args.length <= 2) $.itm = "";
    try {
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      if (R.bool(!R.bool(c.f.severe_enabled()))) {
        return true;
      }
      $.equip = R.copy(c.f.preg_match("/^(W|D|A)/", $.itmk));
      if (R.bool((R.bool(c.f.severe_effective($.data, "upper")) && R.bool(!R.bool($.equip))))) {
        R.modify(R.slot($, "log"), ".", "⟪023552⟫<br>");
        return false;
      }
      if (R.bool((R.bool((R.bool(c.f.severe_has($.data, "frenzy")) && R.bool(c.f.preg_match("/^H[HSB]/", $.itmk)))) && R.bool(R.eq(c.objects.position($.itm, "sedative"), false, true))))) {
        R.modify(R.slot($, "log"), ".", "⟪023554⟫<br>");
        return false;
      }
      return true;
      return null;
    } finally { R.release($); }
  });
  c.declare("severe_heal_ratio", function rule_severe_heal_ratio(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data"]);
    if (R.bool(!R.bool(c.f.severe_enabled()))) {
      return 1;
    }
    $.p = R.copy(c.f.severe_para($.data));
    $.r = R.copy((R.bool(c.f.severe_has($.data, "rupture")) ? 0.35 : 1));
    if (R.bool((R.bool(!R.bool(!R.bool(R.lookup($.p, "hydraulic_mark")))) || R.bool((R.cmp((R.lookup($.p, "coagulate_until", true) ?? 0), (R.lookup(c.globals, "now", true) ?? 0)) > 0))))) {
      R.modify(R.slot($, "r"), "*", .5);
    }
    if (R.bool(c.f.severe_curse($.data, "illluck"))) {
      R.modify(R.slot($, "r"), "*", (R.lookup($.p, "illluck", true) ?? .75));
    }
    return $.r;
    return null;
  });
  c.declare("severe_can_move", function rule_severe_can_move(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data"]);
    try {
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      if (R.bool((R.bool(c.f.severe_effective($.data, "lower")) && R.bool((R.cmp(R.at($.data, "sp"), c.f.ceil((R.num(R.at($.data, "msp")) * R.num(.8)))) < 0))))) {
        R.modify(R.slot($, "log"), ".", "⟪023465⟫<br>");
        return false;
      }
      return true;
      return null;
    } finally { R.release($); }
  });
  c.declare("severe_action_cost", function rule_severe_action_cost(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data","cost","is_move"]);
    if (_args.length <= 2) $.is_move = false;
    if (R.bool(!R.bool(c.f.severe_enabled()))) {
      return $.cost;
    }
    if (R.bool(c.f.severe_has($.data, "rupture"))) {
      R.modify(R.slot($, "cost"), "*", 2);
    }
    if (R.bool((R.bool($.is_move) && R.bool(c.f.severe_effective($.data, "lower"))))) {
      $.cost = R.copy(c.f.max($.cost, c.f.ceil((R.num(R.at($.data, "msp")) * R.num(.8)))));
    }
    return R.int(c.f.ceil($.cost));
    return null;
  });
  c.declare("severe_action", function rule_severe_action(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data","is_move"], [0]);
    if (_args.length <= 1) $.is_move = false;
    try {
      if (R.bool(!R.bool(c.f.severe_enabled()))) {
        return null;
      }
      R.child(R.slot($, "data"), "clbpara").value = R.copy(c.f.severe_para($.data));
      R.remove(R.at($.data, "clbpara"), "severe_rest_elapsed");
      if (R.bool(c.f.severe_has($.data, "bleeding"))) {
        $.lost = R.int((R.lookup(R.lookup($.data, "clbpara", true), "bleeding_mhp", true) ?? 0));
        $.base = R.add(R.at($.data, "mhp"), $.lost);
        $.reduce = R.copy(c.f.min(c.f.max(0, (R.num(R.int(c.f.floor((R.num($.base) * R.num(.5))))) - R.num($.lost))), R.int(c.f.ceil(R.arithmetic((R.num($.base) * R.num(c.f.rand(1, 3))), "/", 100)))));
        R.child(R.slot($, "data"), "mhp").value = R.copy(c.f.max(1, (R.num(R.at($.data, "mhp")) - R.num($.reduce))));
        R.child(R.child(R.slot($, "data"), "clbpara"), "bleeding_mhp").value = R.add($.lost, $.reduce);
        $.hp_loss = R.int(c.f.ceil(R.arithmetic((R.num($.base) * R.num(c.f.rand(3, 6))), "/", 100)));
        R.child(R.slot($, "data"), "hp").value = R.copy(c.f.max(1, c.f.min(R.at($.data, "mhp"), (R.num(R.at($.data, "hp")) - R.num($.hp_loss)))));
        if (R.bool((R.bool((R.bool(!R.bool(R.lookup($.data, "type"))) && R.bool(R.eq(R.int((R.lookup($.data, "club", true) ?? 0)), 8, true)))) && R.bool((R.bool((R.cmp($.reduce, 0) > 0)) || R.bool((R.cmp($.hp_loss, 0) > 0))))))) {
          R.modify(R.child(R.temp(c.globals), "log"), ".", (R.str((R.str("<span class=\"red\">⟪023555⟫ ") + R.str((R.bool((R.cmp($.reduce, 0) > 0)) ? (R.str($.reduce) + " ⟪023556⟫ ") : "")))) + R.str("⟪023557⟫</span><br>")));
        }
      }
      if (R.bool(c.f.severe_curse($.data, "trouble"))) {
        R.modify(R.child(R.slot($, "data"), "rp"), "+", 2);
      }
      if (R.bool(c.f.severe_curse($.data, "illluck"))) {
        R.child(R.child(R.slot($, "data"), "clbpara"), "illluck").value = R.arithmetic(c.f.rand(60, 90), "/", 100);
      }
      if (R.bool((R.cmp((R.lookup(R.lookup($.data, "clbpara", true), "rook_lock_until", true) ?? 0), (R.lookup(c.globals, "now", true) ?? 0)) <= 0))) {
        R.child(R.slot($, "data"), "inf").value = R.copy(c.f.str_replace("l", "", (R.lookup($.data, "inf", true) ?? "")));
        R.remove(R.at($.data, "clbpara"), "rook_lock_until");
      }
      return null;
    } finally { R.release($); }
  });
  c.declare("severe_negative_damage", function rule_severe_negative_damage(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data","damage"], [0]);
    try {
      if (R.bool(!R.bool(c.f.severe_enabled()))) {
        return $.damage;
      }
      R.child(R.slot($, "data"), "clbpara").value = R.copy(c.f.severe_para($.data));
      $.stacks = R.int((R.lookup(R.lookup($.data, "clbpara", true), "betrayal_stacks", true) ?? 0));
      if (R.bool((R.bool((R.cmp($.damage, 0) > 0)) && R.bool((R.cmp($.stacks, 0) > 0))))) {
        $.damage = R.int(c.f.ceil((R.num($.damage) * R.num(R.add(1, (R.num(.2) * R.num(c.f.min(10, $.stacks))))))));
        R.remove(R.at($.data, "clbpara"), "betrayal_stacks");
      }
      return $.damage;
      return null;
    } finally { R.release($); }
  });
  c.declare("severe_revival", function rule_severe_revival(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data"], [0]);
    try {
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      R.child(R.slot($, "data"), "clbpara").value = R.copy(c.f.severe_para($.data));
      if (R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.data, "clbpara", true), "severe_head"))))) {
        R.remove(R.at($.data, "clbpara"), "severe_head");
        R.remove($.data, "gg_flag");
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪023558⟫</span><br>");
      }
      return null;
    } finally { R.release($); }
  });
  c.declare("severe_visible_status", function rule_severe_visible_status(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data"]);
    if (R.bool(!R.bool(c.f.severe_enabled()))) {
      return R.record();
    }
    $.out = R.record();
    const _loop4Source = R.dict(["lower", "⟪013877⟫", "upper", "⟪013882⟫", "frenzy", "⟪013888⟫", "nightmare", "⟪005522⟫"]);
    _loop4: for (const _loop4Key of R.keys(_loop4Source)) {
      c.tick();
      $.k = _loop4Key;
      $.v = R.copy(_loop4Source[_loop4Key]);
      if (R.bool(c.f.severe_has($.data, $.k))) {
        R.child(R.slot($, "out")).value = R.copy($.v);
      }
    }
    const _loop5Source = R.dict([
      "darkness", "⟪023559⟫",
      "confusion", "⟪023560⟫",
      "weakness", "⟪023561⟫",
      "revenge", "⟪023562⟫",
      "betrayal", "⟪023563⟫",
      "legbreak", "⟪023564⟫",
      "beast", "⟪023565⟫",
      "trouble", "⟪023566⟫",
      "illluck", "⟪023567⟫"
    ]);
    _loop5: for (const _loop5Key of R.keys(_loop5Source)) {
      c.tick();
      $.k = _loop5Key;
      $.v = R.copy(_loop5Source[_loop5Key]);
      if (R.bool(c.f.severe_curse($.data, $.k))) {
        R.child(R.slot($, "out")).value = (R.str($.v) + R.str("⟪004389⟫"));
      }
    }
    return $.out;
    return null;
  });
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  return 1;
}
