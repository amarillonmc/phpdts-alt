// BUFFALO · include/game/fcg_skills.func.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  c.declare("fcg_skill_has", function rule_fcg_skill_has(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["p","sk"]);
    $.c = R.copy((R.bool((R.lookup($.p, "clbpara") != null)) ? R.at($.p, "clbpara") : R.record()));
    if (R.bool(!R.bool(c.f.is_array($.c)))) {
      $.c = R.copy(c.f.json_decode($.c, true));
    }
    return (R.bool(!R.bool(!R.bool(R.lookup($.c, "skill")))) && R.bool(c.f.in_array((R.str("tl_fcg_") + R.str($.sk)), R.at($.c, "skill"), true)));
    return null;
  });
  c.declare("fcg_attuned", function rule_fcg_attuned(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["p","color"]);
    return (R.bool(c.f.fcg_skill_has($.p, "attune")) && R.bool(R.eq((R.lookup(R.lookup($.p, "clbpara", true), "fcg_color", true) ?? "W"), $.color, true)));
    return null;
  });
  c.declare("fcg_phantom", function rule_fcg_phantom(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["para"]);
    if (R.bool(!R.bool(c.f.is_array($.para)))) {
      $.para = R.copy(c.f.json_decode(R.str($.para), true));
    }
    return !R.bool(!R.bool(R.lookup($.para, "fcg_phantom")));
    return null;
  });
  c.declare("fcg_copyable", function rule_fcg_copyable(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["name","kind","attrs","para"]);
    if (R.bool(c.f.in_array($.name, R.list(["⟦i00405⟧", "⟦i01714⟧", "⟦i00710⟧", "⟦i01716⟧"]), true))) {
      return false;
    }
    if (R.bool((R.bool((R.bool((R.bool((R.bool((R.bool(c.f.in_array($.kind, R.list(["WN", "DN"]))) || R.bool(c.f.preg_match("/[Vv^]/", $.attrs)))) || R.bool(c.f.fcg_phantom($.para)))) || R.bool(!R.bool(!R.bool(R.lookup($.para, "unique")))))) || R.bool(!R.bool(!R.bool(R.lookup($.para, "ending")))))) || R.bool(!R.bool(!R.bool(R.lookup($.para, "quest"))))))) {
      return false;
    }
    if (R.bool(c.f.preg_match("/^(W|D|H|M|A)/", $.kind))) {
      return true;
    }
    if (R.bool(R.eq($.kind, "Y", true))) {
      const _loop1Source = c.f.get_mixinfo();
      _loop1: for (const _loop1Key of R.keys(_loop1Source)) {
        c.tick();
        $.recipe = R.copy(_loop1Source[_loop1Key]);
        if (R.bool(c.f.in_array($.name, R.at($.recipe, "stuff"), true))) {
          return true;
        }
      }
    }
    return false;
    return null;
  });
  c.declare("fcg_skill_log", function rule_fcg_skill_log(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["p","message"]);
    try {
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      $.who = R.copy(c.f.htmlspecialchars((R.lookup($.p, "nm", true) ?? (R.lookup($.p, "name", true) ?? "⟦v00003⟧")), c.constant("ENT_QUOTES"), "UTF-8"));
      $.line = (R.str((R.str((R.str((R.str("<span class=\"yellow\">") + R.str($.who))) + R.str("："))) + R.str($.message))) + R.str("</span><br>"));
      R.modify(R.slot($, "log"), ".", $.line);
      return null;
    } finally { R.release($); }
  });
  c.declare("fcg_memory_card", function rule_fcg_memory_card(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["p"], [0]);
    try {
      $.colors = R.list(["W", "R", "Y", "G", "B"]);
      $.color = R.copy(R.at($.colors, c.f.mt_rand(0, 4)));
      $.chance = R.copy((R.lookup(R.lookup(R.lookup($.p, "clbpara", true), "fcg_quality", true), $.color, true) ?? 0));
      return R.dict(["color", R.copy($.color), "quality", R.copy((R.bool((R.cmp(c.f.mt_rand(1, 100), $.chance) <= 0)) ? 1.2 : 1))]);
      return null;
    } finally { R.release($); }
  });
  c.declare("fcg_skills_initialize", function rule_fcg_skills_initialize(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["p","user"], [0]);
    try {
      if (R.bool(!R.bool(c.f.is_array(R.at($.p, "clbpara"))))) {
        R.child(R.slot($, "p"), "clbpara").value = R.copy(c.f.get_clbpara(R.at($.p, "clbpara")));
      }
      R.alias(R.slot($, "c"), R.child(R.slot($, "p"), "clbpara"));
      if (R.bool(c.f.fcg_skill_has($.p, "attune"))) {
        R.child(R.slot($, "c"), "fcg_color").value = "W";
        R.child(R.slot($, "c"), "fcg_charge").value = 0;
      }
      if (R.bool(c.f.fcg_skill_has($.p, "thorns"))) {
        R.child(R.slot($, "c"), "fcg_thorns_charges").value = 2;
        R.child(R.slot($, "c"), "fcg_thorns_steps").value = 0;
      }
      if (R.bool(c.f.fcg_skill_has($.p, "evade"))) {
        R.child(R.slot($, "c"), "fcg_evade_gauge").value = 0;
        R.child(R.slot($, "c"), "fcg_evade_ready").value = 0;
      }
      if (R.bool(c.f.fcg_skill_has($.p, "imprint"))) {
        R.child(R.slot($, "c"), "fcg_imprint_uses").value = 2;
        R.child(R.slot($, "c"), "fcg_imprint_steps").value = 0;
        R.child(R.slot($, "c"), "fcg_echo_charge").value = 0;
      }
      if (R.bool(c.f.fcg_skill_has($.p, "mimic"))) {
        R.child(R.slot($, "c"), "fcg_mimic").value = "active";
        R.child(R.slot($, "c"), "fcg_mimic_steps").value = 0;
        R.child(R.slot($, "c"), "fcg_growth").value = 0;
      }
      if (R.bool(c.f.fcg_skill_has($.p, "chain"))) {
        c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/fcg/engine.php")), $, true, true);
        $.collection = R.copy(c.f.json_decode((R.lookup($.user, "fcgdata", true) ?? ""), true));
        R.child(R.slot($, "c"), "fcg_quality").value = R.copy(c.f.array_fill_keys(R.list(["W", "R", "Y", "G", "B"]), 0));
        const _loop2Source = c.f.fcg_cards();
        _loop2: for (const _loop2Key of R.keys(_loop2Source)) {
          c.tick();
          $.card = R.copy(_loop2Source[_loop2Key]);
          if (R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.collection, "collection", true), R.at($.card, "id")))))) {
            R.modify(R.child(R.child(R.slot($, "c"), "fcg_quality"), R.at($.card, "color")), "+", 2);
          }
        }
        R.child(R.slot($, "c"), "fcg_hand").value = R.list([R.copy(c.f.fcg_memory_card(R.slot($, "p"))), R.copy(c.f.fcg_memory_card(R.slot($, "p")))]);
        R.child(R.slot($, "c"), "fcg_draw_steps").value = 0;
        R.child(R.slot($, "c"), "fcg_ready").value = 0;
      }
      return null;
    } finally { R.release($); }
  });
  c.declare("fcg_purify", function rule_fcg_purify(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["p"], [0]);
    try {
      if (R.bool((R.bool((R.bool(c.f.fcg_attuned($.p, "G")) && R.bool((R.cmp((R.lookup(R.lookup($.p, "clbpara", true), "fcg_charge", true) ?? 0), 5) >= 0)))) && R.bool(!R.eq(c.f.strpos(R.at($.p, "inf"), "p"), false, true))))) {
        R.child(R.slot($, "p"), "inf").value = R.copy(c.f.str_replace("p", "", R.at($.p, "inf")));
        R.modify(R.child(R.child(R.slot($, "p"), "clbpara"), "fcg_charge"), "-", 5);
        R.child(R.slot($, "p"), "hp").value = R.copy(c.f.min(R.at($.p, "mhp"), R.add(R.at($.p, "hp"), c.f.ceil((R.num(R.at($.p, "mhp")) * R.num(.25))))));
        c.f.fcg_skill_log($.p, "⟪020052⟫25%⟪005692⟫");
      }
      return null;
    } finally { R.release($); }
  });
  c.declare("fcg_skills_on_action", function rule_fcg_skills_on_action(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["p"], [0]);
    try {
      R.alias(R.slot($, "c"), R.child(R.slot($, "p"), "clbpara"));
      if (R.bool(c.f.fcg_skill_has($.p, "attune"))) {
        R.child(R.slot($, "c"), "fcg_charge").value = R.copy(c.f.min(10, R.add((R.lookup($.c, "fcg_charge", true) ?? 0), 1)));
        if (R.bool(c.f.fcg_attuned($.p, "G"))) {
          c.f.fcg_purify(R.slot($, "p"));
          R.child(R.slot($, "p"), "hp").value = R.copy(c.f.min(R.at($.p, "mhp"), R.add(R.at($.p, "hp"), c.f.max(1, c.f.ceil((R.num(R.at($.p, "mhp")) * R.num(.02)))))));
          R.child(R.slot($, "p"), "sp").value = R.copy(c.f.min(R.at($.p, "msp"), R.add(R.at($.p, "sp"), c.f.max(1, c.f.ceil((R.num(R.at($.p, "msp")) * R.num(.02)))))));
        }
      }
      if (R.bool((R.bool(c.f.fcg_skill_has($.p, "thorns")) && R.bool((R.cmp((R.lookup($.c, "fcg_thorns_charges", true) ?? 0), 2) < 0))))) {
        R.child(R.slot($, "c"), "fcg_thorns_steps").value = R.add((R.lookup($.c, "fcg_thorns_steps", true) ?? 0), 1);
        if (R.bool((R.cmp(R.at($.c, "fcg_thorns_steps"), 45) >= 0))) {
          R.child(R.slot($, "c"), "fcg_thorns_steps").value = 0;
          R.increment(R.child(R.slot($, "c"), "fcg_thorns_charges"), 1, false);
          c.f.fcg_skill_log($.p, "⟪020053⟫");
        }
      }
      if (R.bool((R.bool(c.f.fcg_skill_has($.p, "evade")) && R.bool(!R.bool(R.lookup($.c, "fcg_evade_ready")))))) {
        R.child(R.slot($, "c"), "fcg_evade_gauge").value = R.add((R.lookup($.c, "fcg_evade_gauge", true) ?? 0), 1);
        if (R.bool((R.cmp(R.at($.c, "fcg_evade_gauge"), 30) >= 0))) {
          R.child(R.slot($, "c"), "fcg_evade_gauge").value = 0;
          R.child(R.slot($, "c"), "fcg_evade_ready").value = 1;
          c.f.fcg_skill_log($.p, "⟪020054⟫");
        }
      }
      if (R.bool((R.bool(c.f.fcg_skill_has($.p, "chain")) && R.bool((R.cmp(c.f.count((R.lookup($.c, "fcg_hand", true) ?? R.record())), 3) < 0))))) {
        R.child(R.slot($, "c"), "fcg_draw_steps").value = R.add((R.lookup($.c, "fcg_draw_steps", true) ?? 0), 1);
        if (R.bool((R.cmp(R.at($.c, "fcg_draw_steps"), 15) >= 0))) {
          R.child(R.slot($, "c"), "fcg_draw_steps").value = 0;
          R.child(R.child(R.slot($, "c"), "fcg_hand")).value = R.copy(c.f.fcg_memory_card(R.slot($, "p")));
          c.f.fcg_skill_log($.p, "⟪020055⟫");
        }
      }
      if (R.bool((R.bool(c.f.fcg_skill_has($.p, "imprint")) && R.bool(!R.bool(R.lookup($.c, "fcg_echo_charge")))))) {
        R.child(R.slot($, "c"), "fcg_imprint_steps").value = R.add((R.lookup($.c, "fcg_imprint_steps", true) ?? 0), 1);
        if (R.bool((R.cmp(R.at($.c, "fcg_imprint_steps"), 35) >= 0))) {
          R.child(R.slot($, "c"), "fcg_imprint_steps").value = 0;
          R.child(R.slot($, "c"), "fcg_echo_charge").value = 1;
        }
      }
      if (R.bool(c.f.fcg_skill_has($.p, "mimic"))) {
        R.child(R.slot($, "c"), "fcg_growth").value = R.copy(c.f.min(100, R.add((R.lookup($.c, "fcg_growth", true) ?? 0), .2)));
        if (R.bool((R.bool(R.eq((R.lookup($.c, "fcg_mimic", true) ?? ""), "rebuilding", true)) && R.bool((R.cmp(R.increment(R.child(R.slot($, "c"), "fcg_mimic_steps"), 1, false), 40) >= 0))))) {
          R.child(R.slot($, "c"), "fcg_mimic").value = "active";
          R.child(R.slot($, "c"), "fcg_mimic_steps").value = 0;
          c.f.fcg_skill_log($.p, "⟪020056⟫");
        }
      }
      return null;
    } finally { R.release($); }
  });
  c.declare("fcg_skill_command", function rule_fcg_skill_command(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["p","command","input","blocked"], [0]);
    if (_args.length <= 3) $.blocked = false;
    try {
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
      R.alias(R.slot($, "tablepre"), R.slot(c.globals, "tablepre"));
      R.alias(R.slot($, "now"), R.slot(c.globals, "now"));
      R.alias(R.slot($, "nosta"), R.slot(c.globals, "nosta"));
      R.alias(R.slot($, "cskills"), R.slot(c.globals, "cskills"));
      R.alias(R.slot($, "c"), R.child(R.slot($, "p"), "clbpara"));
      if (R.bool((R.bool((R.bool((R.bool($.blocked) || R.bool(!R.bool(!R.bool(R.lookup($.p, "action")))))) || R.bool(!R.bool(!R.bool(R.lookup($.p, "itms0")))))) || R.bool((R.cmp(R.at($.p, "hp"), 0) <= 0))))) {
        R.modify(R.slot($, "log"), ".", "⟪020057⟫<br>");
        return null;
      }
      if (R.bool((R.bool((R.bool(!R.bool((R.lookup($.input, "fcg_nonce") != null))) || R.bool(!R.bool(c.f.is_scalar(R.at($.input, "fcg_nonce")))))) || R.bool(!R.eq(R.str(R.at($.input, "fcg_nonce")), R.str((R.lookup($.c, "fcg_nonce", true) ?? 0)), true))))) {
        R.modify(R.slot($, "log"), ".", "⟪020058⟫<br>");
        return null;
      }
      R.child(R.slot($, "c"), "fcg_nonce").value = R.add((R.lookup($.c, "fcg_nonce", true) ?? 0), 1);
      if (R.bool((R.bool(R.eq(c.f.strpos($.command, "fcg_color_"), 0, true)) && R.bool(c.f.fcg_skill_has($.p, "attune"))))) {
        $.color = R.copy(c.f.substr($.command, 10));
        if (R.bool(c.f.in_array($.color, R.list(["W", "R", "Y", "G", "B"]), true))) {
          R.child(R.slot($, "c"), "fcg_color").value = R.copy($.color);
          c.f.fcg_skill_log($.p, "⟪020059⟫");
        }
      } else if (R.bool((R.bool(R.eq($.command, "fcg_ready", true)) && R.bool(c.f.fcg_skill_has($.p, "chain"))))) {
        R.child(R.slot($, "c"), "fcg_ready").value = R.copy((R.bool(!R.bool(R.lookup($.c, "fcg_ready"))) ? 1 : 0));
        c.f.fcg_skill_log($.p, (R.bool(R.at($.c, "fcg_ready")) ? "⟪020060⟫" : "⟪020061⟫"));
      } else if (R.bool((R.bool(R.eq(c.f.strpos($.command, "fcg_card_"), 0, true)) && R.bool(c.f.fcg_skill_has($.p, "chain"))))) {
        $.index = R.copy(c.f.substr($.command, 9));
        if (R.bool((R.bool(!R.bool(c.f.ctype_digit($.index))) || R.bool(!R.bool((R.lookup(R.lookup($.c, "fcg_hand", true), R.int($.index)) != null)))))) {
          return null;
        }
        $.card = R.copy(R.at(R.at($.c, "fcg_hand"), R.int($.index)));
        $.q = R.copy(R.at($.card, "quality"));
        if (R.bool((R.bool(R.eq(R.at($.card, "color"), "W", true)) && R.bool((R.bool(!R.bool(R.at($.p, "wepe"))) || R.bool(R.eq(R.at($.p, "wepk"), "WN", true))))))) {
          R.modify(R.slot($, "log"), ".", "⟪020062⟫<br>");
          return null;
        }
        const _loop3Test = R.at($.card, "color");
        _loop3: switch (true) {
          case R.eq(_loop3Test, "W"): {
            R.modify(R.child(R.slot($, "p"), "wepe"), "+", c.f.ceil((R.num((R.num(R.at($.p, "wepe")) * R.num(.15))) * R.num($.q))));
            if (R.bool(!R.eq(R.at($.p, "weps"), $.nosta))) {
              R.modify(R.child(R.slot($, "p"), "weps"), "+", c.f.ceil((R.num(15) * R.num($.q))));
            }
            break _loop3;
          }
          case R.eq(_loop3Test, "R"): {
            R.child(R.slot($, "p"), "rage").value = R.copy(c.f.min(255, R.add(R.at($.p, "rage"), c.f.round((R.num(60) * R.num($.q))))));
            break _loop3;
          }
          case R.eq(_loop3Test, "Y"): {
            $.count = R.int($.db.result($.db.query((R.str(("SELECT COUNT(*) FROM " + R.str($.tablepre) + "players WHERE hp>0 AND pls=")) + R.str(R.int(R.at($.p, "pls"))))), 0));
            R.modify(R.slot($, "log"), ".", (R.str((R.str("⟪020063⟫") + R.str($.count))) + R.str("⟪020064⟫<br>")));
            R.modify(R.child(R.slot($, "p"), "money"), "+", c.f.round((R.num(500) * R.num($.q))));
            break _loop3;
          }
          case R.eq(_loop3Test, "G"): {
            R.child(R.slot($, "p"), "hp").value = R.copy(c.f.min(R.at($.p, "mhp"), R.add(R.at($.p, "hp"), c.f.ceil((R.num((R.num(R.at($.p, "mhp")) * R.num(.6))) * R.num($.q))))));
            R.child(R.slot($, "p"), "sp").value = R.copy(c.f.min(R.at($.p, "msp"), R.add(R.at($.p, "sp"), c.f.ceil((R.num((R.num(R.at($.p, "msp")) * R.num(.6))) * R.num($.q))))));
            R.child(R.slot($, "p"), "inf").value = "";
            const _loop4Source = R.at($.c, "skill");
            _loop4: for (const _loop4Key of R.keys(_loop4Source)) {
              c.tick();
              $.i = _loop4Key;
              $.skill = R.copy(_loop4Source[_loop4Key]);
              if (R.bool(R.eq(c.f.strpos($.skill, "inf_"), 0, true))) {
                R.remove(R.at($.c, "skill"), $.i);
                R.remove(R.at($.c, "starttimes"), $.skill);
                R.remove(R.at($.c, "lasttimes"), $.skill);
              }
            }
            R.child(R.slot($, "c"), "skill").value = R.copy(c.f.array_values(R.at($.c, "skill")));
            break _loop3;
          }
          case R.eq(_loop3Test, "B"): {
            const _loop5Source = R.at($.c, "skill");
            _loop5: for (const _loop5Key of R.keys(_loop5Source)) {
              c.tick();
              $.skill = R.copy(_loop5Source[_loop5Key]);
              if (R.bool((R.bool(!R.eq(c.f.strpos($.skill, "tl_fcg_"), 0, true)) && R.bool((R.lookup(R.lookup(R.lookup($.cskills, $.skill, true), "unlock", true), "skillcooldown") != null))))) {
                R.child(R.child(R.slot($, "c"), "starttimes"), $.skill).value = 0;
              }
            }
            R.child(R.slot($, "c"), "fcg_stealth_until").value = R.add($.now, c.f.round((R.num(30) * R.num($.q))));
            break _loop3;
          }
        }
        c.f.array_splice(R.child(R.slot($, "c"), "fcg_hand"), R.int($.index), 1);
        c.f.fcg_skill_log($.p, "⟪020065⟫");
      } else if (R.bool((R.bool(R.eq($.command, "fcg_echo", true)) && R.bool(c.f.fcg_skill_has($.p, "imprint"))))) {
        if (R.bool(!R.bool(!R.bool(R.lookup($.c, "fcg_echo_ready"))))) {
          R.modify(R.slot($, "log"), ".", "⟪020066⟫<br>");
          return null;
        }
        if (R.bool(!R.bool(R.lookup($.c, "fcg_last_hit_dmg")))) {
          R.modify(R.slot($, "log"), ".", "⟪020067⟫<br>");
          return null;
        }
        if (R.bool(!R.bool(!R.bool(R.lookup($.c, "fcg_echo_charge"))))) {
          R.child(R.slot($, "c"), "fcg_echo_charge").value = 0;
        } else if (R.bool(!R.bool(!R.bool(R.lookup($.c, "fcg_imprint_uses"))))) {
          R.increment(R.child(R.slot($, "c"), "fcg_imprint_uses"), -1, false);
        } else {
          R.modify(R.slot($, "log"), ".", "⟪020068⟫<br>");
          return null;
        }
        R.child(R.slot($, "c"), "fcg_echo_ready").value = R.copy(R.at($.c, "fcg_last_hit_dmg"));
        c.f.fcg_skill_log($.p, "⟪020069⟫");
      } else if (R.bool((R.bool(R.eq(c.f.strpos($.command, "fcg_copy_"), 0, true)) && R.bool(c.f.fcg_skill_has($.p, "imprint"))))) {
        $.slot = R.copy(c.f.substr($.command, 9));
        if (R.bool((R.bool(!R.bool(c.f.preg_match("/^[1-6]$/", $.slot))) || R.bool(!R.bool(R.lookup($.c, "fcg_imprint_uses")))))) {
          return null;
        }
        $.kind = R.copy(R.at($.p, (R.str("itmk") + R.str($.slot))));
        $.para = R.copy(c.f.get_itmpara(R.at($.p, (R.str("itmpara") + R.str($.slot)))));
        $.attrs = R.copy(R.at($.p, (R.str("itmsk") + R.str($.slot))));
        if (R.bool((R.bool(!R.bool(R.lookup($.p, (R.str("itms") + R.str($.slot))))) || R.bool(!R.bool(c.f.fcg_copyable(R.at($.p, (R.str("itm") + R.str($.slot))), $.kind, $.attrs, $.para)))))) {
          R.modify(R.slot($, "log"), ".", "⟪020070⟫<br>");
          return null;
        }
        $.to = 0;
        _loop6: for (($.i = 1); R.bool(((R.cmp($.i, 6) <= 0))); R.increment(R.slot($, "i"), 1, true)) {
          c.tick();
          if (R.bool(!R.bool(R.lookup($.p, (R.str("itms") + R.str($.i)))))) {
            $.to = R.copy($.i);
            break _loop6;
          }
        }
        if (R.bool(!R.bool($.to))) {
          R.modify(R.slot($, "log"), ".", "⟪020071⟫<br>");
          return null;
        }
        const _loop7Source = R.list(["itm", "itmk", "itme", "itms", "itmsk", "itmpara"]);
        _loop7: for (const _loop7Key of R.keys(_loop7Source)) {
          c.tick();
          $.key = R.copy(_loop7Source[_loop7Key]);
          R.child(R.slot($, "p"), (R.str($.key) + R.str($.to))).value = R.copy(R.at($.p, (R.str($.key) + R.str($.slot))));
        }
        R.child(R.slot($, "p"), (R.str("itm") + R.str($.to))).value = (R.str("⟦m00006⟧") + R.str(R.at($.p, (R.str("itm") + R.str($.slot)))));
        R.child(R.slot($, "p"), (R.str("itms") + R.str($.to))).value = R.copy((R.bool(R.eq(R.at($.p, (R.str("itms") + R.str($.slot))), $.nosta)) ? 25 : c.f.min(25, R.int(R.at($.p, (R.str("itms") + R.str($.slot)))))));
        R.child(R.slot($, "para"), "fcg_phantom").value = 1;
        R.child(R.slot($, "p"), (R.str("itmpara") + R.str($.to))).value = R.copy($.para);
        R.modify(R.child(R.slot($, "p"), (R.str("itmsk") + R.str($.to))), ".", "v");
        R.increment(R.child(R.slot($, "c"), "fcg_imprint_uses"), -1, false);
        c.f.fcg_skill_log($.p, "⟪020072⟫");
      }
      return null;
    } finally { R.release($); }
  });
  c.declare("fcg_battle_begin", function rule_fcg_battle_begin(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["p"], [0]);
    try {
      if (R.bool(!R.bool((R.lookup($.p, "ex_keys") != null)))) {
        R.child(R.slot($, "p"), "ex_keys").value = R.copy(c.f.array_merge(c.f["revattr\\get_equip_ex_array"](R.slot($, "p")), c.f["revattr\\get_wep_ex_array"](R.slot($, "p"))));
      }
      R.child(R.slot($, "p"), "fcg_battle").value = R.dict(["hp", R.copy(R.at($.p, "hp")), "heal", 0, "att", 1, "def", 1, "floor", 0, "pierce", 0, "shield", 0, "red", false, "crit", false]);
      c.f.fcg_purify(R.slot($, "p"));
      if (R.bool((R.bool(c.f.fcg_attuned($.p, "W")) && R.bool((R.cmp((R.lookup(R.lookup($.p, "clbpara", true), "fcg_charge", true) ?? 0), 5) >= 0))))) {
        R.modify(R.child(R.child(R.slot($, "p"), "clbpara"), "fcg_charge"), "-", 5);
        R.child(R.child(R.slot($, "p"), "fcg_battle"), "shield").value = R.copy(c.f.round((R.num(R.add(R.add(R.add((R.lookup($.p, "arbe", true) ?? 0), (R.lookup($.p, "arhe", true) ?? 0)), (R.lookup($.p, "arae", true) ?? 0)), (R.lookup($.p, "arfe", true) ?? 0))) * R.num(.3))));
        c.f.fcg_skill_log($.p, (R.str((R.str("⟪020073⟫") + R.str(R.at(R.at($.p, "fcg_battle"), "shield")))) + R.str("⟪020074⟫")));
      }
      return null;
    } finally { R.release($); }
  });
  c.declare("fcg_battle_opening", function rule_fcg_battle_opening(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["p","enemy","active","initiator"], [0,1]);
    try {
      if (R.bool((R.bool(c.f.fcg_skill_has($.p, "chain")) && R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.p, "clbpara", true), "fcg_ready"))))))) {
        $.hand = R.copy(R.at(R.at($.p, "clbpara"), "fcg_hand"));
        R.child(R.child(R.slot($, "p"), "clbpara"), "fcg_hand").value = R.record();
        R.child(R.child(R.slot($, "p"), "clbpara"), "fcg_ready").value = 0;
        const _loop8Source = $.hand;
        _loop8: for (const _loop8Key of R.keys(_loop8Source)) {
          c.tick();
          $.card = R.copy(_loop8Source[_loop8Key]);
          $.q = R.copy(R.at($.card, "quality"));
          const _loop9Test = R.at($.card, "color");
          _loop9: switch (true) {
            case R.eq(_loop9Test, "W"): {
              R.modify(R.child(R.child(R.slot($, "p"), "fcg_battle"), "att"), "+", (R.num(.25) * R.num($.q)));
              R.modify(R.child(R.child(R.slot($, "p"), "fcg_battle"), "def"), "+", (R.num(.25) * R.num($.q)));
              c.f.fcg_skill_log($.p, "⟪020075⟫");
              break _loop9;
            }
            case R.eq(_loop9Test, "R"): {
              $.dmg = R.copy(c.f.min(350, c.f.round((R.num((R.num(c.f["revattr\\get_base_att"](R.slot($, "p"), R.slot($, "enemy"), $.active)) * R.num(.4))) * R.num($.q)))));
              if (R.bool(!R.bool(c.f.fcg_direct_hit(R.slot($, "p"), R.slot($, "enemy"), $.dmg, $.active, "⟪020076⟫")))) {
                return false;
              }
              break _loop9;
            }
            case R.eq(_loop9Test, "Y"): {
              const _loop10Source = R.list(["arb", "arh", "ara", "arf"]);
              _loop10: for (const _loop10Key of R.keys(_loop10Source)) {
                c.tick();
                $.slot = R.copy(_loop10Source[_loop10Key]);
                if (R.bool((R.bool(!R.bool(!R.bool(R.lookup($.enemy, (R.str($.slot) + R.str("s")))))) && R.bool(!R.eq(R.at($.enemy, (R.str($.slot) + R.str("s"))), R.at(c.globals, "nosta"), true))))) {
                  c.f.armor_hurt(R.slot($, "enemy"), $.slot, c.f.ceil((R.num(5) * R.num($.q))));
                }
              }
              R.child(R.child(R.slot($, "p"), "fcg_battle"), "pierce").value = R.copy(c.f.min(.75, R.add(R.at(R.at($.p, "fcg_battle"), "pierce"), (R.num(.5) * R.num($.q)))));
              c.f.fcg_skill_log($.p, "⟪020077⟫");
              break _loop9;
            }
            case R.eq(_loop9Test, "G"): {
              R.child(R.child(R.slot($, "p"), "fcg_battle"), "heal").value = R.copy(c.f.min(1, R.add(R.at(R.at($.p, "fcg_battle"), "heal"), (R.num(.5) * R.num($.q)))));
              c.f.fcg_skill_log($.p, "⟪020078⟫");
              break _loop9;
            }
            case R.eq(_loop9Test, "B"): {
              $.own = R.copy(c.f["revattr\\get_base_att"](R.slot($, "p"), R.slot($, "enemy"), $.active));
              $.other = R.copy(c.f["revattr\\get_base_att"](R.slot($, "enemy"), R.slot($, "p"), (R.num(1) - R.num($.active))));
              if (R.bool((R.cmp($.other, $.own) > 0))) {
                R.child(R.child(R.slot($, "p"), "fcg_battle"), "floor").value = R.copy(c.f.max(R.at(R.at($.p, "fcg_battle"), "floor"), c.f.round((R.num($.other) * R.num(c.f.min(1, (R.num(.9) * R.num($.q))))))));
              }
              c.f.fcg_skill_log($.p, "⟪020079⟫");
              break _loop9;
            }
          }
          if (R.bool((R.bool((R.cmp(R.at($.p, "hp"), 0) <= 0)) || R.bool((R.cmp(R.at($.enemy, "hp"), 0) <= 0))))) {
            return false;
          }
        }
      }
      if (R.bool((R.bool((R.bool($.initiator) && R.bool(c.f.fcg_skill_has($.p, "imprint")))) && R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.p, "clbpara", true), "fcg_echo_ready"))))))) {
        $.record = R.copy(R.at(R.at($.p, "clbpara"), "fcg_echo_ready"));
        R.remove(R.at($.p, "clbpara"), "fcg_echo_ready");
        $.dmg = R.copy(c.f.min(600, c.f.round((R.num(R.at($.record, "damage")) * R.num(.8)))));
        $.keys = R.copy((R.lookup($.record, "elements", true) ?? R.record()));
        $.elementDamage = 0;
        if (R.bool($.keys)) {
          $.copy = R.copy($.p);
          R.child(R.slot($, "copy"), "ex_attack_keys").value = R.copy($.keys);
          R.child(R.slot($, "enemy"), "ex_keys").value = R.copy(c.f.array_merge(c.f["revattr\\get_equip_ex_array"](R.slot($, "enemy")), c.f["revattr\\get_wep_ex_array"](R.slot($, "enemy"))));
          c.f["revattr\\deal_ex_damage_prepare_events"](R.slot($, "copy"), R.slot($, "enemy"), $.active);
          $.element = (R.num($.dmg) * R.num(c.f.min(1, c.f.max(0, (R.lookup($.record, "element_ratio", true) ?? 1)))));
          $.damage = (R.num($.dmg) - R.num($.element));
          const _loop11Source = $.keys;
          _loop11: for (const _loop11Key of R.keys(_loop11Source)) {
            c.tick();
            $.key = R.copy(_loop11Source[_loop11Key]);
            if (R.bool(R.eq((R.lookup($.enemy, "ex_def_flag", true) ?? null), 2, true))) {
              R.modify(R.slot($, "damage"), "+", 1);
            } else {
              R.modify(R.slot($, "damage"), "+", (R.num(c.f.max(0, c.f["revattr\\get_ex_base_dmg_p"](R.slot($, "copy"), R.slot($, "enemy"), $.active, $.key, R.arithmetic($.element, "/", c.f.count($.keys))))) * R.num((R.bool(c.f.fcg_attuned($.enemy, "B")) ? .8 : 1))));
            }
          }
          $.elementDamage = R.copy(c.f.max(0, (R.num($.damage) - R.num((R.num($.dmg) - R.num($.element))))));
          $.dmg = R.copy(c.f.round($.damage));
        }
        $.snapshot = R.dict(["ex_attack_keys", R.copy($.keys), "ex_damage", R.copy($.elementDamage), "final_damage", R.copy($.dmg)]);
        if (R.bool(!R.bool(c.f.fcg_direct_hit(R.slot($, "p"), R.slot($, "enemy"), $.dmg, $.active, "⟪020080⟫", true, $.snapshot)))) {
          return false;
        }
      }
      return true;
      return null;
    } finally { R.release($); }
  });
  c.declare("fcg_defend_damage", function rule_fcg_defend_damage(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["attacker","defender","damage","react"], [0,1]);
    if (_args.length <= 3) $.react = true;
    try {
      if (R.bool((R.cmp($.damage, 0) <= 0))) {
        return $.damage;
      }
      R.alias(R.slot($, "c"), R.child(R.slot($, "defender"), "clbpara"));
      $.shield = R.copy((R.lookup(R.lookup($.defender, "fcg_battle", true), "shield", true) ?? 0));
      if (R.bool((R.cmp($.shield, 0) > 0))) {
        $.absorbed = R.copy(c.f.min($.shield, $.damage));
        R.modify(R.slot($, "damage"), "-", $.absorbed);
        R.modify(R.child(R.child(R.slot($, "defender"), "fcg_battle"), "shield"), "-", $.absorbed);
        c.f.fcg_skill_log($.defender, (R.str((R.str("⟪020081⟫") + R.str($.absorbed))) + R.str("⟪007189⟫")));
      }
      $.danger = (R.bool((R.bool((R.bool((R.bool(!R.bool(!R.bool(R.lookup($.attacker, "bskill")))) || R.bool(!R.bool(!R.bool(R.lookup($.attacker, "skill_c1_crit")))))) || R.bool(!R.bool(!R.bool(R.lookup($.attacker, "fcg_critical")))))) || R.bool((R.cmp((R.lookup($.attacker, "hitrate_times", true) ?? 0), 1) > 0)))) || R.bool((R.cmp($.damage, (R.num(R.at($.defender, "hp")) * R.num(.6))) >= 0)));
      if (R.bool((R.bool((R.bool((R.bool((R.bool($.react) && R.bool((R.cmp($.damage, 0) > 0)))) && R.bool(c.f.fcg_skill_has($.defender, "evade")))) && R.bool(!R.bool(!R.bool(R.lookup($.c, "fcg_evade_ready")))))) && R.bool($.danger)))) {
        R.child(R.slot($, "c"), "fcg_evade_ready").value = 0;
        R.child(R.slot($, "defender"), "rage").value = R.copy(c.f.min(255, R.add(R.at($.defender, "rage"), 50)));
        R.child(R.child(R.slot($, "defender"), "fcg_battle"), "crit").value = true;
        c.f.fcg_skill_log($.defender, "⟪020082⟫");
        return 1;
      }
      if (R.bool((R.bool((R.bool((R.bool((R.bool($.react) && R.bool(c.f.fcg_skill_has($.defender, "thorns")))) && R.bool(!R.bool(!R.bool(R.lookup($.c, "fcg_thorns_charges")))))) && R.bool((R.cmp($.damage, (R.num(R.at($.defender, "mhp")) * R.num(.35))) > 0)))) && R.bool((R.cmp(c.f.ceil(R.arithmetic($.damage, "/", 2)), R.at($.defender, "hp")) < 0))))) {
        R.increment(R.child(R.slot($, "c"), "fcg_thorns_charges"), -1, false);
        $.cut = R.copy(c.f.floor(R.arithmetic($.damage, "/", 2)));
        R.modify(R.slot($, "damage"), "-", $.cut);
        R.child(R.slot($, "defender"), "fcg_reflect").value = R.copy(c.f.min(R.at($.defender, "mhp"), c.f.round((R.num($.cut) * R.num(1.5)))));
        c.f.fcg_skill_log($.defender, (R.str((R.str("⟪020083⟫") + R.str($.cut))) + R.str("⟪020084⟫")));
      }
      return c.f.max(0, R.int($.damage));
      return null;
    } finally { R.release($); }
  });
  c.declare("fcg_record_hit", function rule_fcg_record_hit(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["p","attacker","damage"], [0]);
    try {
      if (R.bool((R.bool((R.bool((R.cmp(R.at($.p, "hp"), 0) > 0)) && R.bool((R.cmp($.damage, 150) >= 0)))) && R.bool(c.f.fcg_skill_has($.p, "imprint"))))) {
        $.keys = R.copy((R.lookup($.attacker, "ex_attack_keys", true) ?? R.record()));
        R.child(R.child(R.slot($, "p"), "clbpara"), "fcg_last_hit_dmg").value = R.dict([
          "damage", R.copy($.damage),
          "elements", R.copy($.keys),
          "element_ratio", R.copy(c.f.min(1, R.arithmetic((R.lookup($.attacker, "ex_damage", true) ?? 0), "/", c.f.max(1, (R.lookup($.attacker, "final_damage", true) ?? $.damage)))))
        ]);
      }
      return null;
    } finally { R.release($); }
  });
  c.declare("fcg_mimic_guard", function rule_fcg_mimic_guard(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["p"], [0]);
    try {
      if (R.bool((R.bool((R.bool((R.cmp(R.at($.p, "hp"), 0) <= 0)) && R.bool(c.f.fcg_skill_has($.p, "mimic")))) && R.bool(R.eq((R.lookup(R.lookup($.p, "clbpara", true), "fcg_mimic", true) ?? ""), "active", true))))) {
        R.child(R.slot($, "p"), "hp").value = 1;
        R.child(R.child(R.slot($, "p"), "clbpara"), "fcg_mimic").value = "rebuilding";
        R.child(R.child(R.slot($, "p"), "clbpara"), "fcg_mimic_steps").value = 0;
        c.f.fcg_skill_log($.p, "⟪020085⟫");
        return true;
      }
      return false;
      return null;
    } finally { R.release($); }
  });
  c.declare("fcg_resolve_reflect", function rule_fcg_resolve_reflect(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["p","enemy","active"], [0,1]);
    try {
      if (R.bool(!R.bool(R.lookup($.p, "fcg_reflect")))) {
        return true;
      }
      $.damage = R.copy(R.at($.p, "fcg_reflect"));
      R.remove($.p, "fcg_reflect");
      if (R.bool((R.cmp(R.at($.enemy, "hp"), 0) <= 0))) {
        return false;
      }
      if (R.bool(R.eq(c.f.strpos(R.at($.enemy, "inf"), "p"), false, true))) {
        R.modify(R.child(R.slot($, "enemy"), "inf"), ".", "p");
      }
      return c.f.fcg_direct_hit(R.slot($, "p"), R.slot($, "enemy"), $.damage, $.active, "⟪020086⟫", false);
      return null;
    } finally { R.release($); }
  });
  c.declare("fcg_direct_hit", function rule_fcg_direct_hit(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["p","enemy","damage","active","label","react","snapshot"], [0,1]);
    if (_args.length <= 5) $.react = true;
    if (_args.length <= 6) $.snapshot = R.record();
    try {
      if (R.bool((R.bool((R.cmp(R.at($.p, "hp"), 0) <= 0)) || R.bool((R.cmp(R.at($.enemy, "hp"), 0) <= 0))))) {
        return false;
      }
      R.child(R.slot($, "p"), "fcg_packet").value = true;
      $.multipliers = R.copy(c.f["revattr\\get_final_dmg_p"](R.slot($, "p"), R.slot($, "enemy"), $.active));
      const _loop12Source = $.multipliers;
      _loop12: for (const _loop12Key of R.keys(_loop12Source)) {
        c.tick();
        $.multiplier = R.copy(_loop12Source[_loop12Key]);
        if (R.bool((R.cmp($.multiplier, 1) < 0))) {
          $.damage = R.copy(c.f.round((R.num($.damage) * R.num($.multiplier))));
        }
      }
      $.damage = R.copy(c.f["revattr\\get_final_dmg_fix"](R.slot($, "p"), R.slot($, "enemy"), $.active, $.damage));
      R.remove($.p, "fcg_packet");
      $.damage = R.copy(c.f.club23_adjust_damage($.p, $.enemy, $.damage));
      $.damage = R.copy(c.f.fcg_defend_damage(R.slot($, "p"), R.slot($, "enemy"), $.damage, $.react));
      $.damage = R.copy(c.f.binglai_absorb(R.slot($, "enemy"), $.damage));
      $.before = R.copy(R.at($.enemy, "hp"));
      R.child(R.slot($, "enemy"), "hp").value = R.copy(c.f.max(0, (R.num(R.at($.enemy, "hp")) - R.num($.damage))));
      c.f.fcg_skill_log($.p, (R.str((R.str((R.str($.label) + R.str("⟪018917⟫"))) + R.str($.damage))) + R.str("⟪020087⟫")));
      c.f["revcombat\\checkdmg"](R.at($.p, "name"), R.at($.enemy, "name"), $.damage);
      $.result = R.copy(c.f["revcombat\\rev_combat_result"](R.slot($, "p"), R.slot($, "enemy"), $.active));
      c.f.title_reward_half_hp(R.slot($, "enemy"), $.before);
      c.f.fcg_record_hit(R.slot($, "enemy"), $.snapshot, $.damage);
      if (R.bool((R.bool($.react) && R.bool(!R.bool(c.f.fcg_resolve_reflect(R.slot($, "enemy"), R.slot($, "p"), (R.num(1) - R.num($.active)))))))) {
        return false;
      }
      return (R.bool((R.bool($.result) && R.bool((R.cmp(R.at($.p, "hp"), 0) > 0)))) && R.bool((R.cmp(R.at($.enemy, "hp"), 0) > 0)));
      return null;
    } finally { R.release($); }
  });
  c.declare("fcg_battle_after_attack", function rule_fcg_battle_after_attack(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["p","enemy","damage","active"], [0,1]);
    try {
      c.f.fcg_record_hit(R.slot($, "enemy"), $.p, $.damage);
      if (R.bool(!R.bool(c.f.fcg_resolve_reflect(R.slot($, "enemy"), R.slot($, "p"), (R.num(1) - R.num($.active)))))) {
        return false;
      }
      if (R.bool((R.bool((R.cmp(R.at($.p, "hp"), 0) <= 0)) || R.bool((R.cmp(R.at($.enemy, "hp"), 0) <= 0))))) {
        return false;
      }
      if (R.bool((R.bool((R.bool((R.bool((R.bool((R.cmp($.damage, 0) > 0)) && R.bool(c.f.fcg_attuned($.p, "R")))) && R.bool(!R.bool(R.lookup($.p, "is_counter"))))) && R.bool(!R.bool(R.lookup(R.lookup($.p, "fcg_battle", true), "red"))))) && R.bool((R.cmp((R.lookup(R.lookup($.p, "clbpara", true), "fcg_charge", true) ?? 0), 5) >= 0))))) {
        R.modify(R.child(R.child(R.slot($, "p"), "clbpara"), "fcg_charge"), "-", 5);
        R.child(R.child(R.slot($, "p"), "fcg_battle"), "red").value = true;
        if (R.bool(!R.bool(c.f.fcg_direct_hit(R.slot($, "p"), R.slot($, "enemy"), c.f.round((R.num($.damage) * R.num(.35))), $.active, "⟪020088⟫")))) {
          return false;
        }
      }
      if (R.bool((R.bool((R.cmp($.damage, 0) > 0)) && R.bool((R.cmp((R.lookup(R.lookup($.p, "clbpara", true), "fcg_charge", true) ?? 0), 5) >= 0))))) {
        if (R.bool(c.f.fcg_attuned($.p, "Y"))) {
          $.take = R.copy(c.f.min(15, R.at($.enemy, "rage")));
          R.modify(R.child(R.slot($, "enemy"), "rage"), "-", $.take);
          R.child(R.slot($, "p"), "rage").value = R.copy(c.f.min(255, R.add(R.at($.p, "rage"), $.take)));
          R.modify(R.child(R.child(R.slot($, "p"), "clbpara"), "fcg_charge"), "-", 5);
          c.f.fcg_skill_log($.p, (R.str((R.str("⟪020089⟫") + R.str($.take))) + R.str("⟪001308⟫")));
        } else if (R.bool(c.f.fcg_attuned($.p, "B"))) {
          R.child(R.child(R.slot($, "enemy"), "clbpara"), "fcg_counter_debuff").value = 1;
          R.modify(R.child(R.child(R.slot($, "p"), "clbpara"), "fcg_charge"), "-", 5);
          c.f.fcg_skill_log($.p, "⟪020090⟫");
        }
      }
      if (R.bool((R.bool(c.f.fcg_skill_has($.p, "mimic")) && R.bool(R.eq((R.lookup(R.lookup($.p, "clbpara", true), "fcg_mimic", true) ?? ""), "active", true))))) {
        $.skill = R.copy(c.f.max(R.at($.p, "wp"), R.at($.p, "wk"), R.at($.p, "wg"), R.at($.p, "wc"), R.at($.p, "wd"), R.at($.p, "wf")));
        $.power = R.copy(c.f.round(R.add(R.add((R.num(2) * R.num(R.at($.p, "lvl"))), (R.num(.15) * R.num($.skill))), (R.lookup(R.lookup($.p, "clbpara", true), "fcg_growth", true) ?? 0))));
        if (R.bool(!R.bool(c.f.fcg_direct_hit(R.slot($, "p"), R.slot($, "enemy"), $.power, $.active, "⟪020091⟫")))) {
          return false;
        }
      }
      return true;
      return null;
    } finally { R.release($); }
  });
  c.declare("fcg_battle_end", function rule_fcg_battle_end(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["p","enemy"], [0]);
    try {
      if (R.bool(!R.bool(R.lookup($.p, "fcg_battle")))) {
        return null;
      }
      if (R.bool((R.bool((R.cmp(R.at($.p, "hp"), 0) > 0)) && R.bool((R.cmp(R.at(R.at($.p, "fcg_battle"), "heal"), 0) > 0))))) {
        $.restore = R.copy(c.f.ceil((R.num(c.f.max(0, (R.num(R.at(R.at($.p, "fcg_battle"), "hp")) - R.num(R.at($.p, "hp"))))) * R.num(R.at(R.at($.p, "fcg_battle"), "heal")))));
        R.child(R.slot($, "p"), "hp").value = R.copy(c.f.min(R.at($.p, "mhp"), R.add(R.at($.p, "hp"), $.restore)));
        c.f.fcg_skill_log($.p, (R.str((R.str("⟪020092⟫") + R.str($.restore))) + R.str("⟪020093⟫")));
      }
      if (R.bool((R.bool((R.cmp(R.at($.enemy, "hp"), 0) <= 0)) && R.bool(c.f.fcg_skill_has($.p, "mimic"))))) {
        R.child(R.child(R.slot($, "p"), "clbpara"), "fcg_growth").value = R.copy(c.f.min(100, R.add((R.lookup(R.lookup($.p, "clbpara", true), "fcg_growth", true) ?? 0), 5)));
      }
      R.remove($.p, "fcg_battle");
      R.remove($.p, "fcg_reflect");
      R.remove($.p, "fcg_critical");
      return null;
    } finally { R.release($); }
  });
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  return 1;
}
