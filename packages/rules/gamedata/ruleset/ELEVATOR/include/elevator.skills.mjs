// BUFFALO · gamedata/ruleset/ELEVATOR/include/elevator.skills.php · f9b507c
import * as R from "../../../../../engine/values.mjs"

export default function run(c, $) {
  c.declare("elevator_has_skill", function rule_elevator_has_skill(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["p","id"]);
    $.c = R.copy(c.f.elevator_decode((R.lookup($.p, "clbpara", true) ?? R.record())));
    if (R.bool((R.bool(!R.bool(R.lookup(R.lookup($.c, "elevator", true), "on"))) && R.bool(!R.bool((R.lookup($.c, "elevator_npc") != null)))))) {
      return false;
    }
    if (R.bool(c.f.in_array((R.str("el_") + R.str($.id)), (R.lookup($.c, "skill", true) ?? R.record()), true))) {
      return true;
    }
    const _loop1Source = R.list(["wep", "wep2", "arb", "arh", "ara", "arf", "art"]);
    _loop1: for (const _loop1Key of R.keys(_loop1Source)) {
      c.tick();
      $.slot = R.copy(_loop1Source[_loop1Key]);
      $.para = R.copy(c.f.elevator_decode((R.lookup($.p, (R.str($.slot) + R.str("para")), true) ?? R.record())));
      if (R.bool((R.bool(!R.bool(!R.bool(R.lookup($.p, (R.str($.slot) + R.str("s")))))) && R.bool(R.eq((R.lookup($.para, "elevator_skill", true) ?? ""), (R.str("el_") + R.str($.id)), true))))) {
        return true;
      }
    }
    return false;
    return null;
  });
  c.declare("elevator_skill_value", function rule_elevator_skill_value(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["id","key"]);
    $.defs = R.copy(c.f.elevator_skill_definitions());
    return R.at(R.at(R.at($.defs, $.id), 2), $.key);
    return null;
  });
  c.declare("elevator_round_skill_pool", function rule_elevator_round_skill_pool(..._args) {
    const $ = R.bindArgs(R.scope(), _args, []);
    try {
      R.alias(R.slot($, "gamevars"), R.slot(c.globals, "gamevars"));
      if (R.bool(!R.bool((R.lookup(R.lookup($.gamevars, "elevator", true), "skills") != null)))) {
        $.defs = R.copy(c.f.elevator_skill_definitions());
        $.ids = R.copy(c.f.array_values(c.f.array_filter(c.f.elevator_skill_pool_config(), (() => {
          const _captured = R.scope();
          _captured.defs = R.copy($.defs);
          return function rule_closure_gamedata_ruleset_ELEVATOR_include_elevator_skills_php_19(..._args) {
            const $ = R.bindArgs(_captured, _args, ["id"]);
            return (R.bool((R.lookup($.defs, $.id) != null)) && R.bool(!R.bool(R.lookup(R.lookup(R.lookup($.defs, $.id, true), 2, true), "npc"))));
            return null;
          };
        })())));
        c.f.shuffle(R.slot($, "ids"));
        R.child(R.child(R.slot($, "gamevars"), "elevator"), "skills").value = R.copy(c.f.array_map(function rule_closure_gamedata_ruleset_ELEVATOR_include_elevator_skills_php_20(..._args) {
          const $ = R.bindArgs(R.scope(), _args, ["id"]);
          return (R.str("el_") + R.str($.id));
          return null;
        }, c.f.array_slice($.ids, 0, c.f.max(3, c.f.elevator_config("skill_pool_size")))));
      }
      return R.at(R.at($.gamevars, "elevator"), "skills");
      return null;
    } finally { R.release($); }
  });
  c.declare("elevator_skill_book", function rule_elevator_skill_book(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["skill"]);
    return R.dict(["itm", "⟦i02593⟧", "itmk", "VS", "itme", 1, "itms", 1, "itmsk", R.copy($.skill), "itmpara", R.record()]);
    return null;
  });
  c.declare("elevator_skill_description", function rule_elevator_skill_description(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["skill"]);
    try {
      R.alias(R.slot($, "cskills"), R.slot(c.globals, "cskills"));
      $.defs = R.copy(c.f.elevator_skill_definitions());
      $.def = R.copy((R.lookup($.defs, R.int(c.f.substr($.skill, 3)), true) ?? R.list([R.copy((R.lookup(R.lookup($.cskills, $.skill, true), "name", true) ?? $.skill)), R.copy(c.f.strip_tags((R.lookup(R.lookup($.cskills, $.skill, true), "desc", true) ?? "")))])));
      return (R.str((R.str((R.str((R.str("<b>") + R.str(c.f.elevator_html(R.at($.def, 0))))) + R.str("</b><p>"))) + R.str(c.f.elevator_html(R.at($.def, 1))))) + R.str("</p>"));
      return null;
    } finally { R.release($); }
  });
  c.declare("elevator_grant_skill", function rule_elevator_grant_skill(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["p","skill"], [0]);
    try {
      R.alias(R.slot($, "cskills"), R.slot(c.globals, "cskills"));
      R.alias(R.slot($, "gamevars"), R.slot(c.globals, "gamevars"));
      R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
      R.alias(R.slot($, "tablepre"), R.slot(c.globals, "tablepre"));
      $.id = R.int(c.f.substr($.skill, 3));
      $.defs = R.copy(c.f.elevator_skill_definitions());
      if (R.bool(!R.bool((R.lookup($.defs, $.id) != null)))) {
        return c.f.getclubskill($.skill, R.child(R.slot($, "p"), "clbpara"));
      }
      if (R.bool(R.eq($.id, 572, true))) {
        $.q = R.copy($.db.query(("SELECT data FROM " + R.str($.tablepre) + "elevator_floor")));
        _loop2: while (R.bool(($.row = R.copy($.db.fetch_array($.q))))) {
          c.tick();
          $.d = R.copy(c.f.elevator_decode(R.at($.row, "data")));
          const _loop3Source = R.at($.d, "tpls");
          _loop3: for (const _loop3Key of R.keys(_loop3Source)) {
            c.tick();
            $.i = _loop3Key;
            $.tpl = R.copy(_loop3Source[_loop3Key]);
            c.f.elevator_ground(R.dict(["itm", "⟦i02594⟧", "itmk", "HB", "itme", 120, "itms", 1, "itmsk", "", "itmpara", R.record()]), c.f.elevator_pls(R.at($.d, "floor"), R.add($.i, 1)));
          }
        }
        c.f.elevator_personal(R.slot($, "p"), "⟪008415⟫");
        return true;
      }
      if (R.bool(c.f.in_array($.skill, (R.lookup(R.lookup($.p, "clbpara", true), "skill", true) ?? R.record()), true))) {
        c.f.elevator_personal(R.slot($, "p"), (R.str((R.str("⟪008416⟫") + R.str(R.at(R.at($.defs, $.id), 0)))) + R.str("⟪008417⟫")));
        return false;
      }
      if (R.bool(!R.bool((R.lookup($.cskills, $.skill) != null)))) {
        R.child(R.slot($, "cskills"), $.skill).value = R.dict(["name", R.copy(R.at(R.at($.defs, $.id), 0)), "tags", R.list(["passive"]), "desc", R.copy(R.at(R.at($.defs, $.id), 1))]);
      }
      c.f.getclubskill($.skill, R.child(R.slot($, "p"), "clbpara"));
      if (R.bool((R.bool(R.eq($.id, 755, true)) || R.bool(R.eq($.id, 455, true))))) {
        R.child(R.child(R.child(R.child(R.slot($, "p"), "clbpara"), "skillpara"), $.skill), "uses").value = R.copy(c.f.elevator_skill_value($.id, "uses"));
      }
      c.f.elevator_personal(R.slot($, "p"), (R.str((R.str((R.str("⟪008418⟫") + R.str(R.at(R.at($.defs, $.id), 0)))) + R.str("」。"))) + R.str(R.at(R.at($.defs, $.id), 1))));
      return true;
      return null;
    } finally { R.release($); }
  });
  c.declare("elevator_find_rate", function rule_elevator_find_rate(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["p","rate"]);
    if (R.bool((R.cmp(c.f.elevator_curse_level($.p, "903"), 2) >= 0))) {
      R.modify(R.slot($, "rate"), "*", .8);
    }
    if (R.bool(c.f.elevator_has_skill($.p, 582))) {
      R.modify(R.slot($, "rate"), "*", c.f.elevator_skill_value(582, "find"));
    }
    return $.rate;
    return null;
  });
  c.declare("elevator_skill_action", function rule_elevator_skill_action(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["p","id","args","e","at"], [0]);
    try {
      if (R.bool(!R.bool(c.f.elevator_has_skill($.p, $.id)))) {
        throw c.create("RuntimeException", ["⟪008419⟫"]);
      }
      R.alias(R.slot($, "s"), R.child(R.child(R.child(R.slot($, "p"), "clbpara"), "skillpara"), (R.str("el_") + R.str($.id))));
      $.choice = R.str((R.lookup($.args, "choice", true) ?? ""));
      if (R.bool(R.eq($.id, 458, true))) {
        $.slot = R.int((R.lookup($.args, "slot", true) ?? (-R.num(1))));
        if (R.bool((R.bool((R.bool((R.bool((R.bool((R.cmp($.slot, 1) < 0)) || R.bool((R.cmp($.slot, 6) > 0)))) || R.bool(!R.bool(R.lookup($.p, (R.str("itms") + R.str($.slot))))))) || R.bool(c.f.preg_match("/^[HP]/", R.at($.p, (R.str("itmk") + R.str($.slot))))))) || R.bool(!R.bool(c.f.hash_equals(c.f.elevator_slot_token($.p, $.slot), R.str((R.lookup($.args, "token", true) ?? "")))))))) {
          throw c.create("RuntimeException", ["⟪008420⟫"]);
        }
        $.item = R.copy(c.f.elevator_slot($.p, $.slot));
        R.child(R.slot($, "item"), "itm").value = "⟦i02595⟧";
        R.child(R.slot($, "item"), "itmk").value = "PB2";
        R.child(R.slot($, "item"), "itmsk").value = R.str(R.at($.p, "pid"));
        R.child(R.slot($, "item"), "itmpara").value = R.record();
        if (R.bool(R.eq(R.at($.item, "itms"), "∞", true))) {
          R.child(R.slot($, "item"), "itms").value = R.copy(c.f.elevator_skill_value(458, "infinite_count"));
        }
        c.f.elevator_set_slot(R.slot($, "p"), $.slot, $.item);
      } else if (R.bool(R.eq($.id, 738, true))) {
        if (R.bool(!R.bool(c.f.in_array($.choice, R.list(["1", "2", "3"]), true)))) {
          throw c.create("RuntimeException", ["⟪008421⟫"]);
        }
        R.child(R.slot($, "s"), "gear").value = R.int($.choice);
      } else if (R.bool(R.eq($.id, 422, true))) {
        R.child(R.slot($, "s"), "melee").value = !R.bool(R.lookup($.s, "melee"));
      } else if (R.bool(R.eq($.id, 570, true))) {
        if (R.bool(!R.bool(!R.bool(R.lookup($.s, "burst"))))) {
          throw c.create("RuntimeException", ["⟪008422⟫"]);
        }
        if (R.bool((R.cmp(R.at($.p, "rage"), c.f.elevator_skill_value(570, "cost")) < 0))) {
          throw c.create("RuntimeException", ["⟪008423⟫"]);
        }
        R.modify(R.child(R.slot($, "p"), "rage"), "-", c.f.elevator_skill_value(570, "cost"));
        R.child(R.slot($, "s"), "burst").value = true;
      } else if (R.bool(R.eq($.id, 455, true))) {
        if (R.bool((R.cmp((R.lookup($.s, "uses", true) ?? 0), 1) < 0))) {
          throw c.create("RuntimeException", ["⟪008424⟫"]);
        }
        R.increment(R.child(R.slot($, "s"), "uses"), -1, true);
        R.child(R.slot($, "s"), "until").value = R.add($.at, c.f.elevator_skill_value(455, "duration"));
      } else if (R.bool(R.eq($.id, 430, true))) {
        $.slot = R.int((R.lookup($.args, "slot", true) ?? (-R.num(1))));
        $.token = R.str((R.lookup($.args, "token", true) ?? ""));
        if (R.bool(R.eq($.choice, "store", true))) {
          if (R.bool((R.bool((R.bool((R.bool((R.cmp($.slot, 0) < 0)) || R.bool((R.cmp($.slot, 6) > 0)))) || R.bool(!R.bool(R.lookup($.p, (R.str("itms") + R.str($.slot))))))) || R.bool(!R.bool(c.f.hash_equals(c.f.elevator_slot_token($.p, $.slot), $.token)))))) {
            throw c.create("RuntimeException", ["⟪008425⟫"]);
          }
          if (R.bool((R.cmp(c.f.count((R.lookup($.s, "bag", true) ?? R.record())), c.f.elevator_skill_value(430, "slots")) >= 0))) {
            throw c.create("RuntimeException", ["⟪008426⟫"]);
          }
          R.child(R.child(R.slot($, "s"), "bag")).value = R.copy(c.f.elevator_slot($.p, $.slot));
          c.f.elevator_set_slot(R.slot($, "p"), $.slot);
        } else if (R.bool(R.eq($.choice, "take", true))) {
          if (R.bool((R.bool(!R.bool((R.lookup(R.lookup($.s, "bag", true), $.slot) != null))) || R.bool(!R.bool(c.f.hash_equals(c.f.hash("sha256", c.f.json_encode(R.at(R.at($.s, "bag"), $.slot), c.constant("JSON_UNESCAPED_UNICODE"))), $.token)))))) {
            throw c.create("RuntimeException", ["⟪008427⟫"]);
          }
          if (R.bool(!R.bool(!R.bool(R.lookup($.p, "itms0"))))) {
            throw c.create("RuntimeException", ["⟪008428⟫"]);
          }
          $.item = R.copy(R.at(R.at($.s, "bag"), $.slot));
          c.f.array_splice(R.child(R.slot($, "s"), "bag"), $.slot, 1);
          c.f.elevator_give(R.slot($, "p"), $.item);
        } else {
          throw c.create("RuntimeException", ["⟪008429⟫"]);
        }
      } else if (R.bool(R.eq($.id, 443, true))) {
        $.npc = R.copy(c.f.fetch_playerdata_by_pid(R.int((R.lookup($.args, "target", true) ?? 0))));
        if (R.bool((R.bool((R.bool((R.bool(!R.bool($.npc)) || R.bool(!R.bool(R.at($.npc, "type"))))) || R.bool((R.cmp(R.at($.npc, "hp"), 0) <= 0)))) || R.bool(!R.bool(c.f.elevator_can_fight($.p, $.npc)))))) {
          throw c.create("RuntimeException", ["⟪008430⟫"]);
        }
        if (R.bool(!R.bool(!R.bool(R.lookup(R.lookup(R.lookup($.npc, "clbpara", true), "elevator_npc", true), "quest"))))) {
          throw c.create("RuntimeException", ["⟪008431⟫"]);
        }
        R.child(R.child(R.child(R.slot($, "npc"), "clbpara"), "elevator_npc"), "duel").value = R.dict(["owner", R.copy(R.at($.p, "pid")), "until", R.add($.at, c.f.elevator_skill_value(443, "duration"))]);
        c.f.player_save($.npc);
        c.f.elevator_focus(R.slot($, "p"), R.int(R.at($.npc, "pid")));
      } else {
        throw c.create("RuntimeException", ["⟪008432⟫"]);
      }
      return null;
    } finally { R.release($); }
  });
  c.declare("elevator_sp_cost", function rule_elevator_sp_cost(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["p","cost"]);
    if (R.bool((R.bool(!R.bool(R.lookup(R.lookup($.p, "clbpara", true), "elevator"))) && R.bool(!R.bool(R.lookup(R.lookup($.p, "clbpara", true), "elevator_npc")))))) {
      return $.cost;
    }
    if (R.bool(c.f.elevator_has_skill($.p, 738))) {
      $.gear = R.copy((R.lookup(R.lookup(R.lookup(R.lookup($.p, "clbpara", true), "skillpara", true), "el_738", true), "gear", true) ?? 2));
      if (R.bool(R.eq($.gear, 1, true))) {
        R.modify(R.slot($, "cost"), "+", c.f.elevator_skill_value(738, "low"));
      } else if (R.bool(R.eq($.gear, 3, true))) {
        R.modify(R.slot($, "cost"), "+", c.f.elevator_skill_value(738, "high"));
      }
    }
    if (R.bool((R.bool(c.f.elevator_has_skill($.p, 761)) && R.bool((R.cmp(R.at($.p, "rage"), c.f.elevator_skill_value(761, "rage")) <= 0))))) {
      R.modify(R.slot($, "cost"), "-", c.f.elevator_skill_value(761, "sp"));
    }
    return c.f.max(1, $.cost);
    return null;
  });
  c.declare("elevator_skill_physical", function rule_elevator_skill_physical(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["a","b"]);
    $.rate = 1;
    if (R.bool(c.f.elevator_has_skill($.b, 401))) {
      $.values = R.copy(c.f.elevator_skill_value(401, "reduce"));
      R.modify(R.slot($, "rate"), "*", (R.num(1) - R.num(R.arithmetic(R.at($.values, c.f.min((R.num(c.f.count($.values)) - R.num(1)), R.int(c.f.floor(R.arithmetic((R.lookup($.b, "lvl", true) ?? 0), "/", 10))))), "/", 100))));
    }
    if (R.bool((R.bool(c.f.elevator_has_skill($.a, 760)) && R.bool(!R.bool(!R.bool(R.lookup($.a, "is_counter"))))))) {
      R.modify(R.slot($, "rate"), "*", R.add(1, (R.num(c.f.min(c.f.elevator_skill_value(760, "cap"), (R.lookup(R.lookup(R.lookup(R.lookup($.a, "clbpara", true), "skillpara", true), "el_760", true), "hits", true) ?? 0))) * R.num(c.f.elevator_skill_value(760, "gain")))));
    }
    return $.rate;
    return null;
  });
  c.declare("elevator_final_damage", function rule_elevator_final_damage(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["a","b","damage"], [0,1]);
    try {
      R.alias(R.slot($, "now"), R.slot(c.globals, "now"));
      if (R.bool((R.bool(!R.bool((R.lookup(R.lookup($.a, "clbpara", true), "elevator") != null))) && R.bool(!R.bool((R.lookup(R.lookup($.a, "clbpara", true), "elevator_npc") != null)))))) {
        return $.damage;
      }
      if (R.bool((R.bool(c.f.elevator_has_skill($.b, 455)) && R.bool((R.cmp((R.lookup(R.lookup(R.lookup(R.lookup($.b, "clbpara", true), "skillpara", true), "el_455", true), "until", true) ?? 0), $.now) > 0))))) {
        return 0;
      }
      const _loop4Source = R.list([515, 449, 456, 558, 471]);
      _loop4: for (const _loop4Key of R.keys(_loop4Source)) {
        c.tick();
        $.id = R.copy(_loop4Source[_loop4Key]);
        if (R.bool(!R.bool(c.f.elevator_has_skill($.a, $.id)))) {
          continue _loop4;
        }
        if (R.bool((R.bool(R.eq($.id, 449, true)) && R.bool(!R.bool(c.f.in_array(R.int(R.at($.b, "type")), R.list([96, 97, 98]), true)))))) {
          continue _loop4;
        }
        if (R.bool((R.bool(R.eq($.id, 456, true)) && R.bool(!R.bool(!R.bool(R.lookup($.a, "is_counter"))))))) {
          continue _loop4;
        }
        if (R.bool((R.bool(R.eq($.id, 558, true)) && R.bool((R.cmp(R.at($.b, "mhp"), R.at($.a, "mhp")) <= 0))))) {
          continue _loop4;
        }
        if (R.bool((R.bool(R.eq($.id, 471, true)) && R.bool(!R.eq((R.lookup($.a, "wep_kind", true) ?? c.f.substr(R.at($.a, "wepk"), 1, 1)), "F", true))))) {
          continue _loop4;
        }
        R.modify(R.slot($, "damage"), "*", c.f.elevator_skill_value($.id, "damage"));
      }
      if (R.bool((R.bool((R.bool((R.cmp($.damage, 0) > 0)) && R.bool(c.f.elevator_has_skill($.a, 570)))) && R.bool(!R.bool(!R.bool(R.lookup(R.lookup(R.lookup(R.lookup($.a, "clbpara", true), "skillpara", true), "el_570", true), "burst"))))))) {
        R.modify(R.slot($, "damage"), "*", c.f.elevator_skill_value(570, "damage"));
        R.remove(R.at(R.at(R.at($.a, "clbpara"), "skillpara"), "el_570"), "burst");
      }
      const _loop5Source = R.list([R.copy($.a), R.copy($.b)]);
      _loop5: for (const _loop5Key of R.keys(_loop5Source)) {
        c.tick();
        $.p = R.copy(_loop5Source[_loop5Key]);
        if (R.bool((R.bool(c.f.elevator_has_skill($.p, 761)) && R.bool((R.cmp(R.at($.p, "rage"), c.f.elevator_skill_value(761, "rage")) > 0))))) {
          R.modify(R.slot($, "damage"), "*", c.f.elevator_skill_value(761, "damage"));
        }
      }
      $.npc = R.copy((R.bool(R.at($.a, "type")) ? $.a : $.b));
      $.duel = R.copy((R.lookup(R.lookup(R.lookup($.npc, "clbpara", true), "elevator_npc", true), "duel", true) ?? R.record()));
      if (R.bool((R.bool((R.cmp((R.lookup($.duel, "until", true) ?? 0), $.now) > 0)) && R.bool(c.f.in_array(R.at($.duel, "owner"), R.list([R.copy(R.at($.a, "pid")), R.copy(R.at($.b, "pid"))])))))) {
        R.modify(R.slot($, "damage"), "*", c.f.elevator_skill_value(443, "damage"));
      }
      $.lvl = R.copy(c.f.elevator_curse_level($.b, "904"));
      if (R.bool($.lvl)) {
        R.modify(R.slot($, "damage"), "*", R.at(R.list([1, 1.1, 1.2, 1.35]), c.f.min(3, $.lvl)));
      }
      if (R.bool((R.bool(c.f.elevator_has_skill($.b, 513)) && R.bool(!R.bool(!R.bool(R.lookup(R.lookup(R.lookup(R.lookup($.b, "clbpara", true), "skillpara", true), "el_513", true), "barrier"))))))) {
        R.alias(R.slot($, "barrier"), R.child(R.child(R.child(R.child(R.slot($, "b"), "clbpara"), "skillpara"), "el_513"), "barrier"));
        $.absorb = R.copy(c.f.min($.barrier, $.damage));
        R.modify(R.slot($, "barrier"), "-", $.absorb);
        R.modify(R.slot($, "damage"), "-", $.absorb);
      }
      return c.f.max(0, R.int(c.f.round($.damage)));
      return null;
    } finally { R.release($); }
  });
  c.declare("elevator_hurt_events", function rule_elevator_hurt_events(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["a","b","active"], [0,1]);
    try {
      c.f.elevator_curse_hurt(R.slot($, "a"), R.slot($, "b"));
      if (R.bool((R.cmp((R.lookup($.a, "final_damage", true) ?? 0), 0) <= 0))) {
        return null;
      }
      if (R.bool(c.f.elevator_has_skill($.b, 464))) {
        $.best = "wp";
        const _loop6Source = R.list(["wk", "wg", "wc", "wd", "wf"]);
        _loop6: for (const _loop6Key of R.keys(_loop6Source)) {
          c.tick();
          $.key = R.copy(_loop6Source[_loop6Key]);
          if (R.bool((R.cmp(R.at($.b, $.key), R.at($.b, $.best)) > 0))) {
            $.best = R.copy($.key);
          }
        }
        R.modify(R.child(R.slot($, "b"), $.best), "+", c.f.elevator_skill_value(464, "gain"));
      }
      if (R.bool(c.f.elevator_has_skill($.b, 760))) {
        R.child(R.child(R.child(R.child(R.slot($, "b"), "clbpara"), "skillpara"), "el_760"), "hits").value = R.copy(c.f.min(c.f.elevator_skill_value(760, "cap"), R.add(1, (R.lookup(R.lookup(R.lookup(R.lookup($.b, "clbpara", true), "skillpara", true), "el_760", true), "hits", true) ?? 0))));
      }
      return null;
    } finally { R.release($); }
  });
  c.declare("elevator_skill_revive", function rule_elevator_skill_revive(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["p","at"], [0]);
    try {
      if (R.bool(!R.bool(c.f.elevator_has_skill($.p, 755)))) {
        return false;
      }
      R.alias(R.slot($, "s"), R.child(R.child(R.child(R.slot($, "p"), "clbpara"), "skillpara"), "el_755"));
      if (R.bool(!R.bool((R.lookup($.s, "uses") != null)))) {
        R.child(R.slot($, "s"), "uses").value = R.copy(c.f.elevator_skill_value(755, "uses"));
      }
      if (R.bool((R.cmp(R.at($.s, "uses"), 1) < 0))) {
        return false;
      }
      R.increment(R.child(R.slot($, "s"), "uses"), -1, true);
      R.child(R.slot($, "p"), "hp").value = R.copy(c.f.max(1, R.int(c.f.ceil((R.num(R.at($.p, "mhp")) * R.num(c.f.elevator_skill_value(755, "hp")))))));
      R.child(R.slot($, "p"), "state").value = 0;
      R.child(R.slot($, "p"), "inf").value = "";
      if (R.bool(!R.bool(R.at($.p, "type")))) {
        c.f.elevator_personal(R.slot($, "p"), (R.str((R.str("⟪008433⟫") + R.str(R.at($.s, "uses")))) + R.str("⟪008434⟫")));
      }
      return true;
      return null;
    } finally { R.release($); }
  });
  c.declare("elevator_skill_kill", function rule_elevator_skill_kill(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["a","b"], [0,1]);
    try {
      R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
      R.alias(R.slot($, "tablepre"), R.slot(c.globals, "tablepre"));
      if (R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.b, "clbpara", true), "el_skill_death"))))) {
        return null;
      }
      R.child(R.child(R.slot($, "b"), "clbpara"), "el_skill_death").value = true;
      if (R.bool(c.f.elevator_has_skill($.a, 437))) {
        R.child(R.slot($, "a"), "hp").value = R.copy(c.f.min(R.at($.a, "mhp"), R.add(R.at($.a, "hp"), (R.num(c.f.max(1, R.at($.b, "lvl"))) * R.num(c.f.elevator_skill_value(437, "heal"))))));
      }
      if (R.bool(c.f.elevator_has_skill($.a, 552))) {
        $.loot = R.copy(c.f.elevator_pool_loot((R.lookup(R.lookup(R.lookup($.b, "clbpara", true), "elevator_npc", true), "pool", true) ?? 0), 0, (R.lookup(R.lookup(R.lookup($.b, "clbpara", true), "elevator_npc", true), "floor", true) ?? 1)));
        if (R.bool(!R.bool(R.at($.a, "type")))) {
          c.f.elevator_give(R.slot($, "a"), R.at($.loot, 0));
        } else {
          c.f.elevator_set_slot(R.slot($, "a"), 6, R.at($.loot, 0));
        }
      }
      if (R.bool(c.f.elevator_has_skill($.b, 804))) {
        const _loop7Source = c.f.elevator_pool_loot((R.lookup(R.lookup(R.lookup($.b, "clbpara", true), "elevator_npc", true), "pool", true) ?? 0), 2, (R.lookup(R.lookup(R.lookup($.b, "clbpara", true), "elevator_npc", true), "floor", true) ?? 1));
        _loop7: for (const _loop7Key of R.keys(_loop7Source)) {
          c.tick();
          $.i = _loop7Key;
          $.item = R.copy(_loop7Source[_loop7Key]);
          c.f.elevator_set_slot(R.slot($, "b"), R.add($.i, 1), $.item);
        }
      }
      if (R.bool((R.bool(c.f.elevator_has_skill($.b, 801)) && R.bool(!R.bool(!R.bool(R.lookup(R.lookup(R.lookup(R.lookup($.b, "clbpara", true), "skillpara", true), "el_801", true), "leader"))))))) {
        const _loop8Source = (R.lookup(R.lookup(R.lookup(R.lookup($.b, "clbpara", true), "skillpara", true), "el_801", true), "followers", true) ?? R.record());
        _loop8: for (const _loop8Key of R.keys(_loop8Source)) {
          c.tick();
          $.pid = R.copy(_loop8Source[_loop8Key]);
          $.npc = R.copy(c.f.fetch_playerdata_by_pid(R.int($.pid)));
          if (R.bool((R.bool((R.bool((R.bool($.npc) && R.bool((R.cmp(R.at($.npc, "hp"), 0) > 0)))) && R.bool(R.at($.npc, "type")))) && R.bool(c.f.elevator_has_skill($.npc, 801))))) {
            $.db.query((R.str((R.str(("DELETE FROM " + R.str($.tablepre) + "players WHERE pid=")) + R.str(R.int($.pid)))) + R.str(" AND type>0")));
          }
        }
      }
      return null;
    } finally { R.release($); }
  });
  c.declare("elevator_skill_itemuse", function rule_elevator_skill_itemuse(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["p","slot","item"], [0]);
    try {
      if (R.bool((R.bool(c.f.elevator_has_skill($.p, 458)) && R.bool(R.eq(c.f.strpos(R.at($.item, "itmk"), "P"), 0, true))))) {
        c.include((R.str(c.constant("GAME_ROOT")) + R.str("include/game/item.recovery.php")), $, true, true);
        $.kind = R.copy(R.at($.item, "itmk"));
        R.child(R.slot($, "p"), (R.str("itmk") + R.str($.slot))).value = (R.str("H") + R.str(c.f.substr($.kind, 1)));
        if (R.bool(R.eq(c.f.strpos($.kind, "PB"), 0, true))) {
          c.f.item_recovery_both($.slot, R.slot($, "p"));
        } else if (R.bool(R.eq(c.f.strpos($.kind, "PS"), 0, true))) {
          c.f.item_recovery_stamina($.slot, R.slot($, "p"));
        } else {
          c.f.item_recovery_health($.slot, R.slot($, "p"));
        }
        if (R.bool((R.bool(!R.bool(!R.bool(R.lookup($.p, (R.str("itms") + R.str($.slot)))))) && R.bool(R.eq(R.at($.p, (R.str("itm") + R.str($.slot))), R.at($.item, "itm"), true))))) {
          R.child(R.slot($, "p"), (R.str("itmk") + R.str($.slot))).value = R.copy($.kind);
        }
        return true;
      }
      if (R.bool((R.bool(c.f.elevator_has_skill($.p, 710)) && R.bool(c.f.preg_match("/^V[VPKGCDF]$/", R.at($.item, "itmk")))))) {
        $.map = R.dict(["VP", "wp", "VK", "wk", "VG", "wg", "VC", "wc", "VD", "wd", "VF", "wf"]);
        $.keys = R.copy((R.bool(R.eq(R.at($.item, "itmk"), "VV", true)) ? c.f.array_values($.map) : R.list([R.copy(R.at($.map, R.at($.item, "itmk")))])));
        const _loop9Source = $.keys;
        _loop9: for (const _loop9Key of R.keys(_loop9Source)) {
          c.tick();
          $.key = R.copy(_loop9Source[_loop9Key]);
          R.modify(R.child(R.slot($, "p"), $.key), "+", R.at($.item, "itme"));
        }
        c.f.elevator_consume(R.slot($, "p"), $.slot);
        if (R.bool((R.bool((R.cmp(R.at($.item, "itme"), 0) > 0)) && R.bool(c.f.function_exists("daily_bingo_event"))))) {
          c.f.daily_bingo_event(R.slot($, "p"), 708);
        }
        c.f.elevator_personal(R.slot($, "p"), (R.str((R.str("⟪008435⟫") + R.str(R.at($.item, "itme")))) + R.str("。")));
        return true;
      }
      return false;
      return null;
    } finally { R.release($); }
  });
  c.declare("elevator_supply_delivery", function rule_elevator_supply_delivery(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["e","floor","at"], [0]);
    try {
      if (R.bool(!R.bool(c.f.in_array(804, c.f.elevator_skill_pool_config(), true)))) {
        return null;
      }
      if (R.bool((R.bool((R.bool((R.bool(!R.bool(R.at($.e, "stops"))) || R.bool(R.arithmetic(R.at($.e, "stops"), "%", c.f.max(1, c.f.elevator_skill_value(804, "stops")))))) || R.bool(R.eq((R.lookup($.e, "supply_stop", true) ?? (-R.num(1))), R.at($.e, "stops"), true)))) || R.bool(R.eq($.floor, (-R.num(8)), true))))) {
        return null;
      }
      $.d = R.copy(c.f.elevator_floor_read($.floor));
      if (R.bool(!R.bool(R.lookup($.d, "tpls")))) {
        return null;
      }
      R.child(R.slot($, "e"), "supply_stop").value = R.copy(R.at($.e, "stops"));
      $.pool = R.int(c.f.floor(R.arithmetic(R.at(R.at($.d, "tpls"), 0), "/", 100)));
      $.npc = R.copy(c.f.rr_generate_npc(1, 0, 0, 0, $.pool, 0, $.floor));
      R.child(R.slot($, "npc"), "name").value = "⟪008436⟫";
      R.child(R.slot($, "npc"), "hp").value = R.copy((R.child(R.slot($, "npc"), "mhp").value = 100));
      R.child(R.slot($, "npc"), "att").value = 0;
      R.child(R.slot($, "npc"), "money").value = 0;
      R.child(R.slot($, "npc"), "pls").value = R.copy(c.f.elevator_pls($.floor, 1));
      R.child(R.child(R.slot($, "npc"), "clbpara"), "skill").value = R.list(["el_803", "el_804"]);
      R.modify(R.child(R.child(R.slot($, "npc"), "clbpara"), "elevator_npc"), "+", R.dict(["floor", R.copy($.floor), "pool", R.copy($.pool), "supply", true]));
      _loop10: for (($.i = 1); R.bool(((R.cmp($.i, 6) <= 0))); R.increment(R.slot($, "i"), 1, true)) {
        c.tick();
        c.f.elevator_set_slot(R.slot($, "npc"), $.i);
      }
      c.f.elevator_insert_npc($.npc, $.at);
      c.f.elevator_notice(R.slot($, "e"), (R.str((R.str("⟪008437⟫") + R.str(c.f.elevator_floor_label($.floor)))) + R.str("⟪008438⟫")), $.at);
      return null;
    } finally { R.release($); }
  });
  c.declare("elevator_skills_panel", function rule_elevator_skills_panel(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["p","at"]);
    $.html = "<details id=\"el-skills\"><summary>⟪008439⟫</summary>";
    $.defs = R.copy(c.f.elevator_skill_definitions());
    $.found = false;
    const _loop11Source = $.defs;
    _loop11: for (const _loop11Key of R.keys(_loop11Source)) {
      c.tick();
      $.id = _loop11Key;
      $.def = R.copy(_loop11Source[_loop11Key]);
      if (R.bool(c.f.elevator_has_skill($.p, $.id))) {
        $.found = true;
        R.modify(R.slot($, "html"), ".", (R.str("<div class=\"el-object\">") + R.str(c.f.elevator_skill_description((R.str("el_") + R.str($.id))))));
        if (R.bool(R.eq($.id, 738, true))) {
          const _loop12Source = R.dict([1, "⟪008440⟫", 2, "⟪006380⟫", 3, "⟪008441⟫"]);
          _loop12: for (const _loop12Key of R.keys(_loop12Source)) {
            c.tick();
            $.choice = _loop12Key;
            $.label = R.copy(_loop12Source[_loop12Key]);
            R.modify(R.slot($, "html"), ".", c.f.elevator_button($.label, "elevator_skill", R.dict(["value", R.copy($.id), "choice", R.copy($.choice)])));
          }
        }
        if (R.bool(R.eq($.id, 422, true))) {
          R.modify(R.slot($, "html"), ".", c.f.elevator_button((R.bool(!R.bool(!R.bool(R.lookup(R.lookup(R.lookup(R.lookup($.p, "clbpara", true), "skillpara", true), "el_422", true), "melee")))) ? "⟪008442⟫" : "⟪008443⟫"), "elevator_skill", R.dict(["value", R.copy($.id)])));
        }
        if (R.bool((R.bool(R.eq($.id, 570, true)) || R.bool(R.eq($.id, 455, true))))) {
          R.modify(R.slot($, "html"), ".", c.f.elevator_button((R.str("⟪001123⟫") + R.str(R.at($.def, 0))), "elevator_skill", R.dict(["value", R.copy($.id)])));
        }
        if (R.bool((R.bool(R.eq($.id, 755, true)) || R.bool(R.eq($.id, 455, true))))) {
          R.modify(R.slot($, "html"), ".", (R.str((R.str("<p>⟪008444⟫") + R.str(R.int((R.lookup(R.lookup(R.lookup(R.lookup($.p, "clbpara", true), "skillpara", true), (R.str("el_") + R.str($.id)), true), "uses", true) ?? 0))))) + R.str("</p>")));
        }
        if (R.bool((R.bool(R.eq($.id, 458, true)) || R.bool(R.eq($.id, 430, true))))) {
          _loop13: for (($.i = 1); R.bool(((R.cmp($.i, 6) <= 0))); R.increment(R.slot($, "i"), 1, true)) {
            c.tick();
            if (R.bool(!R.bool(!R.bool(R.lookup($.p, (R.str("itms") + R.str($.i))))))) {
              R.modify(R.slot($, "html"), ".", c.f.elevator_button((R.str((R.bool(R.eq($.id, 458, true)) ? "⟪008445⟫" : "⟪008446⟫")) + R.str(R.at($.p, (R.str("itm") + R.str($.i))))), "elevator_skill", R.dict(["value", R.copy($.id), "slot", R.copy($.i), "token", R.copy(c.f.elevator_slot_token($.p, $.i)), "choice", "store"])));
            }
          }
        }
        if (R.bool(R.eq($.id, 430, true))) {
          const _loop14Source = (R.lookup(R.lookup(R.lookup(R.lookup($.p, "clbpara", true), "skillpara", true), "el_430", true), "bag", true) ?? R.record());
          _loop14: for (const _loop14Key of R.keys(_loop14Source)) {
            c.tick();
            $.i = _loop14Key;
            $.item = R.copy(_loop14Source[_loop14Key]);
            R.modify(R.slot($, "html"), ".", c.f.elevator_button((R.str("⟪008447⟫") + R.str(R.at($.item, "itm"))), "elevator_skill", R.dict(["value", R.copy($.id), "slot", R.copy($.i), "token", R.copy(c.f.hash("sha256", c.f.json_encode($.item, c.constant("JSON_UNESCAPED_UNICODE")))), "choice", "take"])));
          }
        }
        if (R.bool((R.bool(R.eq($.id, 443, true)) && R.bool(!R.bool(!R.bool(R.lookup($.p, "bid"))))))) {
          R.modify(R.slot($, "html"), ".", c.f.elevator_button("⟪008448⟫", "elevator_skill", R.dict(["value", R.copy($.id), "target", R.copy(R.at($.p, "bid"))])));
        }
        R.modify(R.slot($, "html"), ".", "</div>");
      }
    }
    return (R.str((R.str($.html) + R.str((R.bool($.found) ? "" : "<p>⟪008449⟫</p>")))) + R.str("</details>"));
    return null;
  });
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  c.include((R.str("/gamedata/ruleset/ELEVATOR/include") + R.str("/elevator.skills.config.php")), $, true, true);
  return 1;
}
