// BUFFALO · include/game/wheelchair_action.func.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  c.declare("wheelchair_safe_places", function rule_wheelchair_safe_places(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data"]);
    try {
      R.alias(R.slot($, "plsinfo"), R.slot(c.globals, "plsinfo"));
      R.alias(R.slot($, "hplsinfo"), R.slot(c.globals, "hplsinfo"));
      R.alias(R.slot($, "arealist"), R.slot(c.globals, "arealist"));
      R.alias(R.slot($, "areanum"), R.slot(c.globals, "areanum"));
      R.alias(R.slot($, "areaadd"), R.slot(c.globals, "areaadd"));
      R.alias(R.slot($, "areatime"), R.slot(c.globals, "areatime"));
      R.alias(R.slot($, "now"), R.slot(c.globals, "now"));
      R.alias(R.slot($, "hack"), R.slot(c.globals, "hack"));
      $.places = R.copy((R.bool((R.lookup($.plsinfo, R.at($.data, "pls")) != null)) ? $.plsinfo : (R.lookup($.hplsinfo, R.at($.data, "pgroup"), true) ?? R.record())));
      $.result = R.record();
      const _loop1Source = $.places;
      _loop1: for (const _loop1Key of R.keys(_loop1Source)) {
        c.tick();
        $.id = _loop1Key;
        $.name = R.copy(_loop1Source[_loop1Key]);
        if (R.bool(!R.bool(c.f.is_numeric($.id)))) {
          continue _loop1;
        }
        $.index = R.copy(c.f.array_search($.id, $.arealist));
        if (R.bool((R.bool((R.bool(!R.bool($.hack)) && R.bool(!R.eq($.index, false, true)))) && R.bool((R.cmp($.index, $.areanum) <= 0))))) {
          continue _loop1;
        }
        if (R.bool((R.bool((R.bool((R.bool(!R.bool($.hack)) && R.bool((R.cmp((R.num($.areatime) - R.num($.now)), 90) <= 0)))) && R.bool(!R.eq($.index, false, true)))) && R.bool((R.cmp($.index, R.add($.areanum, $.areaadd)) <= 0))))) {
          continue _loop1;
        }
        R.child(R.slot($, "result")).value = R.int($.id);
      }
      return $.result;
      return null;
    } finally { R.release($); }
  });
  c.declare("wheelchair_public_deaths", function rule_wheelchair_public_deaths(..._args) {
    const $ = R.bindArgs(R.scope(), _args, []);
    try {
      R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
      R.alias(R.slot($, "tablepre"), R.slot(c.globals, "tablepre"));
      R.alias(R.slot($, "now"), R.slot(c.globals, "now"));
      R.alias(R.slot($, "deaths"), c.localStatic("wheelchair_public_deaths", "deaths", () => null));
      if (R.bool(!R.eq($.deaths, null, true))) {
        return $.deaths;
      }
      $.deaths = R.record();
      $.chat = R.record();
      $.since = (R.num(R.int($.now)) - R.num(120));
      $.r = R.copy($.db.query(("SELECT time,send,recv FROM " + R.str($.tablepre) + "chat WHERE type=3 AND time>=" + R.str($.since) + " ORDER BY cid DESC LIMIT 100")));
      _loop2: while (R.bool(($.row = R.copy($.db.fetch_array($.r))))) {
        c.tick();
        R.child(R.slot($, "chat"), (R.str((R.str(R.at($.row, "time")) + R.str("|"))) + R.str(R.at($.row, "send")))).value = R.int(R.at($.row, "recv"));
      }
      $.r = R.copy($.db.query(("SELECT time,news,a,b,c FROM " + R.str($.tablepre) + "newsinfo WHERE time>=" + R.str($.since) + " AND news LIKE 'death%' ORDER BY nid DESC LIMIT 100")));
      _loop3: while (R.bool(($.row = R.copy($.db.fetch_array($.r))))) {
        c.tick();
        $.victim = R.copy(c.f.explode("|", R.at($.row, "a")));
        $.victim = R.copy(c.f.end($.victim));
        $.key = (R.str((R.str(R.at($.row, "time")) + R.str("|"))) + R.str($.victim));
        if (R.bool((R.bool(!R.bool((R.lookup($.chat, $.key) != null))) || R.bool(!R.bool(c.f.in_array(R.at($.row, "news"), R.list(["death20", "death21", "death22", "death23", "death24", "death25", "death29", "death60"]), true)))))) {
          continue _loop3;
        }
        $.killer = R.copy(c.f.explode("|", R.at($.row, "c")));
        $.killer = R.copy(c.f.end($.killer));
        R.child(R.slot($, "deaths")).value = R.dict(["time", R.int(R.at($.row, "time")), "victim", R.copy($.victim), "type", R.int(R.at($.row, "b")), "killer", R.copy($.killer), "pls", R.copy(R.at($.chat, $.key))]);
      }
      return $.deaths;
      return null;
    } finally { R.release($); }
  });
  c.declare("wheelchair_danger_places", function rule_wheelchair_danger_places(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data"]);
    $.counts = R.record();
    $.danger = R.record();
    const _loop4Source = c.f.wheelchair_public_deaths();
    _loop4: for (const _loop4Key of R.keys(_loop4Source)) {
      c.tick();
      $.death = R.copy(_loop4Source[_loop4Key]);
      if (R.bool((R.bool(!R.bool(R.at($.death, "type"))) || R.bool(R.eq(R.at($.death, "killer"), R.at($.data, "name"), true))))) {
        continue _loop4;
      }
      $.key = (R.str((R.str(R.at($.death, "killer")) + R.str("|"))) + R.str(R.at($.death, "pls")));
      R.child(R.slot($, "counts"), $.key).value = R.add(1, (R.lookup($.counts, $.key, true) ?? 0));
      if (R.bool((R.cmp(R.at($.counts, $.key), 4) >= 0))) {
        R.child(R.slot($, "danger"), R.at($.death, "pls")).value = true;
      }
    }
    return c.f.array_keys($.danger);
    return null;
  });
  c.declare("wheelchair_move_choice", function rule_wheelchair_move_choice(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data","places","skill","reason"], [0]);
    try {
      R.alias(R.slot($, "plsinfo"), R.slot(c.globals, "plsinfo"));
      R.alias(R.slot($, "hplsinfo"), R.slot(c.globals, "hplsinfo"));
      R.alias(R.slot($, "cmdcdtime"), R.slot(c.globals, "cmdcdtime"));
      R.alias(R.slot($, "movecoldtime"), R.slot(c.globals, "movecoldtime"));
      $.safe = R.copy(c.f.array_diff(c.f.wheelchair_safe_places($.data), (R.bool(c.f.wheelchair_has($.data, "wc_prepare")) ? c.f.wheelchair_danger_places($.data) : R.record())));
      const _loop5Source = $.places;
      _loop5: for (const _loop5Key of R.keys(_loop5Source)) {
        c.tick();
        $.dest = R.copy(_loop5Source[_loop5Key]);
        if (R.bool((R.bool(!R.eq($.dest, R.at($.data, "pls"))) && R.bool(c.f.in_array(R.int($.dest), $.safe, true))))) {
          $.old = R.copy(R.at($.data, "pls"));
          c.f.move(R.int($.dest), R.slot($, "data"));
          $.cmdcdtime = R.copy($.movecoldtime);
          if (R.bool(!R.eq(R.at($.data, "pls"), $.old))) {
            c.f.wheelchair_log($.skill, (R.str((R.str((R.str($.reason) + R.str("⟪024229⟫ "))) + R.str((R.lookup($.plsinfo, R.at($.data, "pls"), true) ?? (R.lookup(R.lookup($.hplsinfo, R.at($.data, "pgroup"), true), R.at($.data, "pls"), true) ?? R.at($.data, "pls")))))) + R.str("。")));
          } else {
            c.f.wheelchair_log($.skill, (R.str($.reason) + R.str("⟪024230⟫")));
          }
          return true;
        }
      }
      return false;
      return null;
    } finally { R.release($); }
  });
  c.declare("wheelchair_protected", function rule_wheelchair_protected(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data","item"]);
    return (R.bool((R.bool((R.bool(!R.eq(c.f.strpos(R.at($.item, "itmsk"), "v"), false, true)) || R.bool(!R.eq(c.f.strpos(R.at($.item, "itmsk"), "V"), false, true)))) || R.bool(!R.bool(!R.bool(c.f.get_clbpara(R.at($.item, "itmpara"))))))) || R.bool(c.f.wheelchair_material($.data, $.item)));
    return null;
  });
  c.declare("wheelchair_junk", function rule_wheelchair_junk(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data","item"]);
    if (R.bool(c.f.wheelchair_protected($.data, $.item))) {
      return false;
    }
    $.slot = R.copy(c.f.wheelchair_equip_slot(R.at($.item, "itmk")));
    if (R.bool((R.bool($.slot) && R.bool(R.eq(c.f.strpos(R.at($.item, "itmsk"), "^"), false, true))))) {
      return (R.cmp(c.f.wheelchair_replacement_power($.data, $.item), c.f.wheelchair_power($.data, true)) <= 0);
    }
    if (R.bool((R.bool((R.bool(R.eq(R.at($.item, "itmk"), "X", true)) && R.bool(R.eq(R.at($.item, "itmsk"), "", true)))) && R.bool(!R.bool(!R.bool(R.lookup(R.lookup(R.lookup($.data, "clbpara", true), "wheelchair", true), "recipe"))))))) {
      return true;
    }
    return R.eq(c.f.strpos(R.at($.item, "itmk"), "P"), 0, true);
    return null;
  });
  c.declare("wheelchair_free_slot", function rule_wheelchair_free_slot(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data"], [0]);
    try {
      _loop6: for (($.i = 1); R.bool(((R.cmp($.i, 6) <= 0))); R.increment(R.slot($, "i"), 1, true)) {
        c.tick();
        if (R.bool(!R.bool(R.lookup($.data, (R.str("itms") + R.str($.i)))))) {
          return true;
        }
      }
      _loop7: for (($.i = 1); R.bool(((R.cmp($.i, 6) <= 0))); R.increment(R.slot($, "i"), 1, true)) {
        c.tick();
        $.item = R.copy(c.f.wheelchair_item($.data, (R.str("itm") + R.str($.i))));
        if (R.bool(c.f.wheelchair_junk($.data, $.item))) {
          c.f.itemdrop((R.str("itm") + R.str($.i)), R.slot($, "data"));
          c.f.wheelchair_log("⟪006495⟫", (R.str((R.str("⟪024231⟫ ") + R.str(R.at($.item, "itm")))) + R.str("⟪024232⟫")));
          return !R.bool(R.lookup($.data, (R.str("itms") + R.str($.i))));
        }
      }
      return false;
      return null;
    } finally { R.release($); }
  });
  c.declare("wheelchair_should_equip", function rule_wheelchair_should_equip(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data","item"]);
    if (R.bool((R.bool((R.bool((R.bool((R.bool(!R.bool(R.lookup($.item, "itms"))) || R.bool(!R.bool(c.f.wheelchair_equip_slot(R.at($.item, "itmk")))))) || R.bool(c.f.in_array(R.at($.item, "itmk"), R.list(["XX", "XY"]), true)))) || R.bool(!R.eq(c.f.strpbrk(R.at($.item, "itmsk"), "vV^"), false, true)))) || R.bool(!R.bool(!R.bool(c.f.get_clbpara(R.at($.item, "itmpara")))))))) {
      return false;
    }
    if (R.bool(c.f.wheelchair_material($.data, $.item))) {
      $.next = R.copy(c.f.wheelchair_plan_next(c.f.wheelchair_route_plan($.data), $.data));
      if (R.bool(R.eq(R.at($.next, "kind"), "mix", true))) {
        return false;
      }
    }
    return (R.cmp(c.f.wheelchair_replacement_power($.data, $.item), (R.num(c.f.wheelchair_power($.data, true)) * R.num(1.03))) > 0);
    return null;
  });
  c.declare("wheelchair_handle_item", function rule_wheelchair_handle_item(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data"], [0]);
    try {
      R.alias(R.slot($, "cmd"), R.slot(c.globals, "cmd"));
      R.alias(R.slot($, "mode"), R.slot(c.globals, "mode"));
      R.alias(R.slot($, "coldtimeon"), R.slot(c.globals, "coldtimeon"));
      if (R.bool(!R.bool(R.lookup($.data, "itms0")))) {
        return true;
      }
      $.item = R.copy(c.f.wheelchair_item($.data, "itm0"));
      $.prepare = R.copy(c.f.wheelchair_has($.data, "wc_prepare"));
      if (R.bool((R.bool($.prepare) && R.bool(c.f.wheelchair_should_equip($.data, $.item))))) {
        $.before = R.copy(c.f.wheelchair_power($.data, true));
        c.f.itemuse(0, R.slot($, "data"));
        $.after = R.copy(c.f.wheelchair_power($.data, true));
        if (R.bool((R.cmp($.after, $.before) > 0))) {
          c.f.wheelchair_log("⟪006495⟫", (R.str((R.str((R.str((R.str((R.str((R.str("⟪024233⟫ ") + R.str(R.at($.item, "itm")))) + R.str("⟪024234⟫ "))) + R.str($.before))) + R.str(" → "))) + R.str($.after))) + R.str("。")));
        }
        return !R.bool(R.lookup($.data, "itms0"));
      }
      if (R.bool((R.bool($.prepare) && R.bool(c.f.wheelchair_junk($.data, $.item))))) {
        c.f.itemdrop("itm0", R.slot($, "data"));
        c.f.wheelchair_log("⟪006495⟫", (R.str((R.str("⟪024235⟫ ") + R.str(R.at($.item, "itm")))) + R.str("⟪024236⟫")));
        return !R.bool(R.lookup($.data, "itms0"));
      }
      if (R.bool((R.bool($.prepare) && R.bool(c.f.in_array(R.at($.item, "itmk"), R.list(["HH", "HS", "HB"]), true))))) {
        _loop8: for (($.i = 1); R.bool(((R.cmp($.i, 6) <= 0))); R.increment(R.slot($, "i"), 1, true)) {
          c.tick();
          $.other = R.copy(c.f.wheelchair_item($.data, (R.str("itm") + R.str($.i))));
          if (R.bool((R.bool((R.bool((R.bool((R.bool(R.eq(R.at($.item, "itm"), R.at($.other, "itm"), true)) && R.bool(R.eq(R.at($.item, "itmk"), R.at($.other, "itmk"), true)))) && R.bool(R.eq(R.at($.item, "itme"), R.at($.other, "itme"))))) && R.bool(R.eq(R.at($.item, "itmsk"), R.at($.other, "itmsk"), true)))) && R.bool(R.eq(R.at($.item, "itmpara"), R.at($.other, "itmpara")))))) {
            c.f.itemmerge(0, $.i);
            if (R.bool(!R.bool(R.lookup($.data, "itms0")))) {
              $.cmd = "";
              $.mode = "command";
              c.f.wheelchair_log("⟪006495⟫", (R.str((R.str("⟪024237⟫ ") + R.str(R.at($.item, "itm")))) + R.str("。")));
              return true;
            }
          }
        }
      }
      if (R.bool((R.bool((R.bool($.prepare) || R.bool(c.f.wheelchair_material($.data, $.item)))) && R.bool(c.f.wheelchair_free_slot(R.slot($, "data")))))) {
        c.f.itemget(R.slot($, "data"));
        if (R.bool(!R.bool(!R.bool(R.lookup($.data, "itms0"))))) {
          c.f.itemadd(R.slot($, "data"));
        }
        if (R.bool(!R.bool(R.lookup($.data, "itms0")))) {
          $.cmd = "";
          $.mode = "command";
          c.f.wheelchair_log("⟪006495⟫", (R.str((R.str("⟪000058⟫ ") + R.str(R.at($.item, "itm")))) + R.str(" ⟪024238⟫")));
          return true;
        }
      }
      return false;
      return null;
    } finally { R.release($); }
  });
  c.declare("wheelchair_prepare", function rule_wheelchair_prepare(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data"], [0]);
    try {
      R.alias(R.slot($, "coldtimeon"), R.slot(c.globals, "coldtimeon"));
      R.alias(R.slot($, "opendialog"), R.slot(c.globals, "opendialog"));
      $.changed = false;
      _loop9: for (($.step = 0); R.bool(((R.cmp($.step, 6) < 0))); R.increment(R.slot($, "step"), 1, true)) {
        c.tick();
        $.lowhp = (R.cmp(R.at($.data, "hp"), (R.num(R.at($.data, "mhp")) * R.num(.7))) < 0);
        $.lowsp = (R.cmp(R.at($.data, "sp"), (R.num(R.at($.data, "msp")) * R.num(.35))) < 0);
        if (R.bool((R.bool(!R.bool($.lowhp)) && R.bool(!R.bool($.lowsp))))) {
          break _loop9;
        }
        $.use = (-R.num(1));
        $.best = c.constant("INF");
        _loop10: for (($.i = 0); R.bool(((R.cmp($.i, 6) <= 0))); R.increment(R.slot($, "i"), 1, true)) {
          c.tick();
          $.item = R.copy(c.f.wheelchair_item($.data, (R.str("itm") + R.str($.i))));
          if (R.bool((R.bool(!R.bool(R.lookup($.item, "itms"))) || R.bool(c.f.wheelchair_material($.data, $.item))))) {
            continue _loop10;
          }
          if (R.bool((R.bool((R.bool($.lowhp) && R.bool(c.f.in_array(R.at($.item, "itmk"), R.list(["HH", "HB"]), true)))) || R.bool((R.bool((R.bool(!R.bool($.lowhp)) && R.bool($.lowsp))) && R.bool(c.f.in_array(R.at($.item, "itmk"), R.list(["HS", "HB"]), true))))))) {
            if (R.bool((R.bool((R.cmp(R.at($.item, "itme"), 0) > 0)) && R.bool((R.cmp(R.at($.item, "itme"), $.best) < 0))))) {
              $.best = R.copy(R.at($.item, "itme"));
              $.use = R.copy($.i);
            }
          }
        }
        $.hp = R.copy(R.at($.data, "hp"));
        $.sp = R.copy(R.at($.data, "sp"));
        if (R.bool((R.cmp($.use, 0) >= 0))) {
          $.name = R.copy(R.at($.data, (R.str("itm") + R.str($.use))));
          c.f.itemuse($.use, R.slot($, "data"));
          c.f.wheelchair_log("⟪006495⟫", (R.str((R.str((R.str((R.str((R.str((R.str((R.str((R.str((R.str((R.str((R.str((R.str("⟪007650⟫") + R.str((R.bool($.lowhp) ? "⟪001280⟫" : "⟪001913⟫")))) + R.str("⟪024239⟫ "))) + R.str($.name))) + R.str("⟪024240⟫ "))) + R.str($.hp))) + R.str(" → "))) + R.str(R.at($.data, "hp")))) + R.str("⟪024241⟫ "))) + R.str($.sp))) + R.str(" → "))) + R.str(R.at($.data, "sp")))) + R.str("。")));
        } else if (R.bool((R.bool((R.cmp(R.at($.data, "skillpoint"), 0) > 0)) && R.bool(c.f.in_array("f_heal", (R.lookup(R.lookup($.data, "clbpara", true), "skill", true) ?? R.record()), true))))) {
          c.f.upgclbskills("f_heal");
          if (R.bool(R.eq(($.opendialog ?? ""), "skillpage", true))) {
            R.remove($, "opendialog");
          }
          c.f.wheelchair_log("⟪006495⟫", (R.str((R.str((R.str((R.str((R.str((R.str((R.str((R.str("⟪024242⟫ ") + R.str($.hp))) + R.str(" → "))) + R.str(R.at($.data, "hp")))) + R.str("⟪024241⟫ "))) + R.str($.sp))) + R.str(" → "))) + R.str(R.at($.data, "sp")))) + R.str("。")));
        } else {
          break _loop9;
        }
        if (R.bool((R.bool(R.eq($.hp, R.at($.data, "hp"))) && R.bool(R.eq($.sp, R.at($.data, "sp")))))) {
          break _loop9;
        }
        $.changed = true;
        if (R.bool($.coldtimeon)) {
          return true;
        }
      }
      _loop11: for (($.i = 1); R.bool(((R.cmp($.i, 6) <= 0))); R.increment(R.slot($, "i"), 1, true)) {
        c.tick();
        $.item = R.copy(c.f.wheelchair_item($.data, (R.str("itm") + R.str($.i))));
        if (R.bool(c.f.wheelchair_should_equip($.data, $.item))) {
          $.before = R.copy(c.f.wheelchair_power($.data, true));
          c.f.itemuse($.i, R.slot($, "data"));
          if (R.bool((R.cmp(c.f.wheelchair_power($.data, true), $.before) > 0))) {
            c.f.wheelchair_log("⟪006495⟫", (R.str((R.str((R.str((R.str((R.str((R.str("⟪024243⟫ ") + R.str(R.at($.item, "itm")))) + R.str("⟪024234⟫ "))) + R.str($.before))) + R.str(" → "))) + R.str(c.f.wheelchair_power($.data, true)))) + R.str("。")));
            $.changed = true;
          }
          if (R.bool((R.bool($.coldtimeon) && R.bool($.changed)))) {
            return true;
          }
        }
      }
      return $.changed;
      return null;
    } finally { R.release($); }
  });
  c.declare("wheelchair_grow", function rule_wheelchair_grow(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data"], [0]);
    try {
      R.alias(R.slot($, "cskills"), R.slot(c.globals, "cskills"));
      R.alias(R.slot($, "opendialog"), R.slot(c.globals, "opendialog"));
      R.alias(R.slot($, "skillinfo"), R.slot(c.globals, "skillinfo"));
      $.priorities = c.table("BUFFALO/game/wheelchair_action.func","priorities");
      $.choices = R.copy((R.lookup($.priorities, R.int(R.at($.data, "club")), true) ?? R.record()));
      R.child(R.slot($, "choices")).value = R.copy((R.bool((R.cmp(R.at($.data, "mhp"), 600) < 0)) ? "s_hp" : "s_ad"));
      const _loop12Source = $.choices;
      _loop12: for (const _loop12Key of R.keys(_loop12Source)) {
        c.tick();
        $.skill = R.copy(_loop12Source[_loop12Key]);
        if (R.bool((R.bool((R.bool(!R.bool((R.lookup(R.lookup($.cskills, $.skill, true), "cost") != null))) || R.bool(!R.bool(c.f.in_array($.skill, (R.lookup(R.lookup($.data, "clbpara", true), "skill", true) ?? R.record()), true))))) || R.bool(c.f.check_skill_unlock($.skill, $.data))))) {
          continue _loop12;
        }
        $.level = R.int((R.lookup(R.lookup(R.lookup(R.lookup($.data, "clbpara", true), "skillpara", true), $.skill, true), "lvl", true) ?? 0));
        if (R.bool((R.bool((R.lookup(R.lookup($.cskills, $.skill, true), "maxlvl") != null)) && R.bool((R.cmp($.level, R.at(R.at($.cskills, $.skill), "maxlvl")) >= 0))))) {
          continue _loop12;
        }
        $.cost = R.copy((R.bool(c.f.is_array(R.at(R.at($.cskills, $.skill), "cost"))) ? (R.lookup(R.lookup(R.lookup($.cskills, $.skill, true), "cost", true), $.level, true) ?? (-R.num(1))) : R.at(R.at($.cskills, $.skill), "cost")));
        if (R.bool((R.bool((R.cmp($.cost, 1) < 0)) || R.bool((R.cmp(R.at($.data, "skillpoint"), R.add($.cost, 2)) < 0))))) {
          continue _loop12;
        }
        $.before = R.copy(R.at($.data, "skillpoint"));
        c.f.upgclbskills($.skill);
        if (R.bool(R.eq(($.opendialog ?? ""), "skillpage", true))) {
          R.remove($, "opendialog");
        }
        if (R.bool((R.cmp(R.at($.data, "skillpoint"), $.before) < 0))) {
          c.f.wheelchair_log("⟪006500⟫", (R.str((R.str((R.str((R.str("⟪024244⟫ ") + R.str(R.at(R.at($.cskills, $.skill), "name")))) + R.str("⟪001510⟫ "))) + R.str((R.num($.before) - R.num(R.at($.data, "skillpoint")))))) + R.str(" ⟪024245⟫")));
          return true;
        }
      }
      if (R.bool((R.bool(!R.bool(c.f.wheelchair_at_shop($.data))) || R.bool(!R.bool(!R.bool(R.lookup($.data, "itms0"))))))) {
        return false;
      }
      $.reserve = R.copy(c.f.max(200, R.int((R.lookup(R.lookup(R.lookup($.data, "clbpara", true), "wheelchair", true), "funding", true) ?? 0))));
      if (R.bool(!R.bool(!R.bool(R.lookup(R.lookup(R.lookup($.data, "clbpara", true), "wheelchair", true), "recipe"))))) {
        return false;
      }
      $.kind = R.copy(c.f.strtoupper(c.f.substr((R.lookup($.skillinfo, c.f.substr(R.at($.data, "wepk"), 1, 1), true) ?? "wp"), 1)));
      const _loop13Source = c.f.wheelchair_shop_items();
      _loop13: for (const _loop13Key of R.keys(_loop13Source)) {
        c.tick();
        $.row = R.copy(_loop13Source[_loop13Key]);
        $.price = R.copy(c.f.wheelchair_price($.data, $.row));
        if (R.bool((R.bool((R.cmp($.price, 1) < 0)) || R.bool((R.cmp(R.at($.data, "money"), R.add($.price, $.reserve)) < 0))))) {
          continue _loop13;
        }
        $.book = (R.bool(R.eq(R.at($.row, "itmk"), (R.str("V") + R.str($.kind)), true)) && R.bool((R.cmp((R.lookup($.data, (R.str("w") + R.str(c.f.strtolower($.kind))), true) ?? 0), 150) < 0)));
        $.item = R.dict([
          "itm", R.copy(R.at($.row, "item")),
          "itmk", R.copy(R.at($.row, "itmk")),
          "itme", R.copy(R.at($.row, "itme")),
          "itms", R.copy(R.at($.row, "itms")),
          "itmsk", R.copy(R.at($.row, "itmsk")),
          "itmpara", R.copy(R.at($.row, "itmpara"))
        ]);
        $.score = R.copy(c.f.wheelchair_replacement_power($.data, $.item));
        $.equip = (R.bool((R.bool(!R.eq($.score, null, true)) && R.bool((R.cmp($.score, (R.num(c.f.wheelchair_power($.data, true)) * R.num(1.15))) > 0)))) && R.bool(!R.bool(c.f.wheelchair_protected($.data, $.item))));
        if (R.bool((R.bool(!R.bool($.book)) && R.bool(!R.bool($.equip))))) {
          continue _loop13;
        }
        if (R.bool((R.bool(!R.bool(c.f.wheelchair_free_slot(R.slot($, "data")))) || R.bool(!R.bool(c.f.wheelchair_buy(R.slot($, "data"), $.row, (R.bool($.book) ? "⟪024246⟫" : "⟪024247⟫"))))))) {
          return false;
        }
        _loop14: for (($.i = 0); R.bool(((R.cmp($.i, 6) <= 0))); R.increment(R.slot($, "i"), 1, true)) {
          c.tick();
          if (R.bool(R.eq((R.lookup($.data, (R.str("itm") + R.str($.i)), true) ?? ""), R.at($.row, "item"), true))) {
            c.f.itemuse($.i, R.slot($, "data"));
            break _loop14;
          }
        }
        return true;
      }
      return false;
      return null;
    } finally { R.release($); }
  });
  c.declare("wheelchair_hunt_match", function rule_wheelchair_hunt_match(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["enemy","hunt"]);
    if (R.bool(!R.bool($.hunt))) {
      return false;
    }
    if (R.bool(R.eq(R.at($.hunt, "kind"), "player", true))) {
      return (R.bool(!R.bool(R.lookup($.enemy, "type"))) && R.bool(R.eq(R.at($.enemy, "name"), R.at($.hunt, "target"), true)));
    }
    return R.eq(R.int(R.at($.enemy, "type")), R.int(R.at($.hunt, "target")), true);
    return null;
  });
  c.declare("wheelchair_hunt_step", function rule_wheelchair_hunt_step(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data","hunt"], [0]);
    try {
      R.alias(R.slot($, "now"), R.slot(c.globals, "now"));
      R.alias(R.slot($, "apose"), R.slot(c.globals, "apose"));
      R.alias(R.slot($, "poseinfo"), R.slot(c.globals, "poseinfo"));
      R.child(R.child(R.child(R.slot($, "data"), "clbpara"), "wheelchair"), "working_hunt").value = R.copy($.hunt);
      if (R.bool((R.bool(c.f.in_array(R.int(R.at($.data, "pose")), R.list([3, 5]), true)) && R.bool(c.f.in_array(1, $.apose))))) {
        R.child(R.slot($, "data"), "pose").value = 1;
        c.f.wheelchair_log("⟪005493⟫", (R.str((R.str("⟪024248⟫") + R.str(R.at($.poseinfo, 1)))) + R.str("⟪024249⟫")));
      }
      $.seen = R.copy((R.lookup(R.lookup(R.lookup($.data, "clbpara", true), "wheelchair", true), "seen", true) ?? R.record()));
      if (R.bool((R.bool((R.bool((R.bool($.seen) && R.bool((R.cmp((R.num($.now) - R.num(R.at($.seen, "time"))), 120) <= 0)))) && R.bool(c.f.wheelchair_hunt_match($.seen, $.hunt)))) && R.bool(!R.eq(R.at($.seen, "pls"), R.at($.data, "pls")))))) {
        if (R.bool(c.f.wheelchair_move_choice(R.slot($, "data"), R.list([R.copy(R.at($.seen, "pls"))]), "⟪005493⟫", "⟪024250⟫"))) {
          return true;
        }
      }
      if (R.bool(R.eq(R.at($.hunt, "kind"), "player", true))) {
        const _loop15Source = c.f.wheelchair_public_deaths();
        _loop15: for (const _loop15Key of R.keys(_loop15Source)) {
          c.tick();
          $.death = R.copy(_loop15Source[_loop15Key]);
          if (R.bool(R.eq(R.at($.death, "killer"), R.at($.hunt, "target"), true))) {
            if (R.bool(c.f.wheelchair_move_choice(R.slot($, "data"), R.list([R.copy(R.at($.death, "pls"))]), "⟪005493⟫", "⟪024251⟫"))) {
              return true;
            }
            break _loop15;
          }
        }
      }
      const _loop16Source = (R.lookup(R.lookup($.data, "clbpara", true), "smeo", true) ?? R.record());
      _loop16: for (const _loop16Key of R.keys(_loop16Source)) {
        c.tick();
        $.key = _loop16Key;
        $.memory = R.copy(_loop16Source[_loop16Key]);
        if (R.bool(R.eq(R.at($.memory, 1), "enemy", true))) {
          $.enemy = R.copy(c.f.fetch_playerdata_by_pid(R.int(R.at($.memory, 0))));
          if (R.bool((R.bool((R.bool((R.bool($.enemy) && R.bool(R.eq(R.at($.enemy, "pls"), R.at($.data, "pls"))))) && R.bool((R.cmp(R.at($.enemy, "hp"), 0) > 0)))) && R.bool(c.f.wheelchair_hunt_match($.enemy, $.hunt))))) {
            R.child(R.slot($, "data"), "action").value = "enemy";
            R.child(R.slot($, "data"), "bid").value = R.copy(R.at($.enemy, "pid"));
            c.f.lost_searchmemory($.key, R.slot($, "data"));
            c.f["revbattle\\revbattle_prepare"]("focus");
            c.f.wheelchair_log("⟪005493⟫", "⟪024252⟫");
            return true;
          }
        }
      }
      $.n = R.add(1, (R.lookup(R.lookup(R.lookup($.data, "clbpara", true), "wheelchair", true), "hunt_tries", true) ?? 0));
      R.child(R.child(R.child(R.slot($, "data"), "clbpara"), "wheelchair"), "hunt_tries").value = R.copy($.n);
      if (R.bool(R.eq(R.arithmetic($.n, "%", 10), 0, true))) {
        $.places = R.copy(c.f.wheelchair_safe_places($.data));
        c.f.sort(R.slot($, "places"));
        $.offset = R.copy(c.f.array_search(R.int(R.at($.data, "pls")), $.places, true));
        if (R.bool(!R.eq($.offset, false, true))) {
          $.places = R.copy(c.f.array_merge(c.f.array_slice($.places, R.add($.offset, 1)), c.f.array_slice($.places, 0, $.offset)));
        }
        return c.f.wheelchair_move_choice(R.slot($, "data"), $.places, "⟪005493⟫", "⟪024253⟫");
      }
      return false;
      return null;
    } finally { R.release($); }
  });
  c.declare("wheelchair_after_explore", function rule_wheelchair_after_explore(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data"], [0]);
    try {
      R.alias(R.slot($, "fog"), R.slot(c.globals, "fog"));
      R.alias(R.slot($, "coldtimeon"), R.slot(c.globals, "coldtimeon"));
      R.alias(R.slot($, "cmd"), R.slot(c.globals, "cmd"));
      R.alias(R.slot($, "main"), R.slot(c.globals, "main"));
      R.alias(R.slot($, "mode"), R.slot(c.globals, "mode"));
      $.hunt = R.copy((R.lookup(R.lookup(R.lookup($.data, "clbpara", true), "wheelchair", true), "working_hunt", true) ?? R.record()));
      if (R.bool((R.bool((R.bool((R.bool((R.bool((R.bool(!R.bool($.hunt)) || R.bool($.fog))) || R.bool($.coldtimeon))) || R.bool((R.cmp(R.at($.data, "hp"), 0) <= 0)))) || R.bool(!R.eq((R.lookup($.data, "action", true) ?? ""), "enemy", true)))) || R.bool(!R.bool(R.lookup($.data, "bid")))))) {
        return null;
      }
      $.enemy = R.copy(c.f.fetch_playerdata_by_pid(R.int(R.at($.data, "bid"))));
      if (R.bool((R.bool((R.bool(!R.bool($.enemy)) || R.bool(!R.eq(R.at($.enemy, "pls"), R.at($.data, "pls"))))) || R.bool(!R.bool(c.f.wheelchair_hunt_match($.enemy, $.hunt)))))) {
        return null;
      }
      R.child(R.child(R.child(R.slot($, "data"), "clbpara"), "wheelchair"), "hunt_tries").value = 0;
      if (R.bool((R.bool(!R.bool(!R.bool(R.lookup($.enemy, "teamID")))) && R.bool(R.eq(R.at($.enemy, "teamID"), R.at($.data, "teamID")))))) {
        return null;
      }
      $.margin = R.copy((R.bool(!R.bool(R.lookup($.enemy, "type"))) ? 1.6 : 1.35));
      if (R.bool((R.bool((R.cmp(R.at($.data, "hp"), (R.num(R.at($.data, "mhp")) * R.num(.6))) < 0)) || R.bool((R.cmp(c.f.wheelchair_power($.data), (R.num(c.f.wheelchair_power($.enemy)) * R.num($.margin))) < 0))))) {
        c.f.wheelchair_log("⟪005493⟫", "⟪024254⟫");
        return null;
      }
      $.kind = R.copy(c.f.substr(R.at($.data, "wepk"), 1, 1));
      if (R.bool((R.bool(c.f.in_array($.kind, R.list(["G", "J"]), true)) && R.bool(R.eq(R.at($.data, "weps"), "∞", true))))) {
        $.kind = "P";
      }
      $.cmd = "";
      $.main = "";
      c.f.wheelchair_log("⟪005493⟫", "⟪024255⟫");
      c.f["revbattle\\revbattle_prepare"]($.kind);
      return null;
    } finally { R.release($); }
  });
  c.declare("wheelchair_battle_command", function rule_wheelchair_battle_command(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data"], [0]);
    try {
      R.alias(R.slot($, "fog"), R.slot(c.globals, "fog"));
      $.hunt = R.copy((R.bool(c.f.wheelchair_has($.data, "wc_hunt")) ? (R.lookup(R.lookup(R.lookup($.data, "clbpara", true), "wheelchair", true), "hunt", true) ?? R.record()) : R.record()));
      if (R.bool((R.bool(c.f.wheelchair_has($.data, "wc_route")) && R.bool(!R.bool(!R.bool(R.lookup(R.lookup(R.lookup($.data, "clbpara", true), "wheelchair", true), "recipe"))))))) {
        $.hunt = R.copy((R.lookup(R.lookup(R.lookup($.data, "clbpara", true), "wheelchair", true), "working_hunt", true) ?? $.hunt));
      }
      if (R.bool((R.bool((R.bool((R.bool($.fog) || R.bool(!R.bool($.hunt)))) || R.bool(!R.bool(c.f.in_array((R.lookup($.data, "action", true) ?? ""), R.list(["enemy", "chase", "pchase", "dfight"]), true))))) || R.bool(!R.bool(R.lookup($.data, "bid")))))) {
        c.f.wheelchair_log("⟪005493⟫", "⟪024256⟫");
        if (R.bool(!R.bool(!R.bool(R.lookup($.data, "bid"))))) {
          c.f["revbattle\\revbattle_prepare"]("chase");
        }
        return null;
      }
      $.enemy = R.copy(c.f.fetch_playerdata_by_pid(R.int(R.at($.data, "bid"))));
      $.margin = R.copy((R.bool(!R.bool(!R.bool(R.lookup($.enemy, "type")))) ? 1.35 : 1.6));
      if (R.bool((R.bool((R.bool((R.bool(!R.bool($.enemy)) || R.bool(!R.bool(c.f.wheelchair_hunt_match($.enemy, $.hunt))))) || R.bool((R.cmp(R.at($.data, "hp"), (R.num(R.at($.data, "mhp")) * R.num(.6))) < 0)))) || R.bool((R.cmp(c.f.wheelchair_power($.data), (R.num(c.f.wheelchair_power($.enemy)) * R.num($.margin))) < 0))))) {
        c.f.wheelchair_log("⟪005493⟫", "⟪024257⟫");
        c.f["revbattle\\revbattle_prepare"]("back");
        return null;
      }
      $.kind = R.copy(c.f.substr(R.at($.data, "wepk"), 1, 1));
      if (R.bool((R.bool(c.f.in_array($.kind, R.list(["G", "J"]), true)) && R.bool(R.eq(R.at($.data, "weps"), "∞", true))))) {
        $.kind = "P";
      }
      c.f.wheelchair_log("⟪005493⟫", "⟪024258⟫");
      c.f["revbattle\\revbattle_prepare"]($.kind);
      return null;
    } finally { R.release($); }
  });
  c.declare("wheelchair_search", function rule_wheelchair_search(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data"], [0]);
    try {
      R.alias(R.slot($, "mode"), R.slot(c.globals, "mode"));
      R.alias(R.slot($, "cmd"), R.slot(c.globals, "cmd"));
      R.alias(R.slot($, "main"), R.slot(c.globals, "main"));
      R.alias(R.slot($, "coldtimeon"), R.slot(c.globals, "coldtimeon"));
      R.alias(R.slot($, "cmdcdtime"), R.slot(c.globals, "cmdcdtime"));
      R.alias(R.slot($, "searchcoldtime"), R.slot(c.globals, "searchcoldtime"));
      R.alias(R.slot($, "itemusecoldtime"), R.slot(c.globals, "itemusecoldtime"));
      $.prepare = R.copy(c.f.wheelchair_has($.data, "wc_prepare"));
      $.route = (R.bool(c.f.wheelchair_has($.data, "wc_route")) && R.bool(!R.bool(!R.bool(R.lookup(R.lookup(R.lookup($.data, "clbpara", true), "wheelchair", true), "recipe")))));
      $.hunt = R.copy((R.bool(c.f.wheelchair_has($.data, "wc_hunt")) ? (R.lookup(R.lookup(R.lookup($.data, "clbpara", true), "wheelchair", true), "hunt", true) ?? R.record()) : R.record()));
      $.grow = R.copy(c.f.wheelchair_has($.data, "wc_grow"));
      if (R.bool((R.bool((R.bool((R.bool(!R.bool($.prepare)) && R.bool(!R.bool($.route)))) && R.bool(!R.bool($.hunt)))) && R.bool(!R.bool($.grow))))) {
        return false;
      }
      R.remove(R.at(R.at($.data, "clbpara"), "wheelchair"), "working_hunt");
      if (R.bool(c.f.in_array((R.lookup($.data, "action", true) ?? ""), R.list(["corpse", "pacorpse"]), true))) {
        $.corpse = R.copy(c.f.fetch_playerdata_by_pid(R.int(R.at($.data, "bid"))));
        if (R.bool((R.bool((R.bool($.corpse) && R.bool((R.cmp(R.at($.corpse, "hp"), 0) <= 0)))) && R.bool(R.eq(R.at($.corpse, "pls"), R.at($.data, "pls")))))) {
          if (R.bool((R.cmp(R.at($.corpse, "money"), 0) > 0))) {
            c.f.getcorpse("money", R.slot($, "data"));
            c.f.check_add_searchmemory(R.at($.corpse, "pid"), "corpse", R.at($.corpse, "name"), R.slot($, "data"));
            c.f.wheelchair_log("⟪006495⟫", "⟪024259⟫");
            return true;
          }
          if (R.bool($.route)) {
            const _loop17Source = R.list(["wep", "wep2", "arb", "arh", "ara", "arf", "art", "itm1", "itm2", "itm3", "itm4", "itm5", "itm6"]);
            _loop17: for (const _loop17Key of R.keys(_loop17Source)) {
              c.tick();
              $.slot = R.copy(_loop17Source[_loop17Key]);
              $.item = R.copy(c.f.wheelchair_item($.corpse, $.slot));
              if (R.bool((R.bool((R.bool(!R.bool(!R.bool(R.lookup($.item, "itms")))) && R.bool(c.f.wheelchair_material($.data, $.item)))) && R.bool(!R.bool(R.lookup($.data, "itms0")))))) {
                c.f.getcorpse($.slot, R.slot($, "data"));
                c.f.wheelchair_log("⟪006497⟫", (R.str((R.str("⟪024260⟫ ") + R.str(R.at($.item, "itm")))) + R.str("。")));
                return true;
              }
            }
          }
        }
        c.f.getcorpse("back", R.slot($, "data"));
      }
      if (R.bool(!R.bool(!R.bool(R.lookup($.data, "action"))))) {
        return false;
      }
      if (R.bool((R.bool($.route) && R.bool(!R.bool(R.lookup($.data, "itms0")))))) {
        const _loop18Source = (R.lookup(R.lookup($.data, "clbpara", true), "smeo", true) ?? R.record());
        _loop18: for (const _loop18Key of R.keys(_loop18Source)) {
          c.tick();
          $.key = _loop18Key;
          $.memory = R.copy(_loop18Source[_loop18Key]);
          if (R.bool(R.eq(R.at($.memory, 1), "corpse", true))) {
            $.corpse = R.copy(c.f.fetch_playerdata_by_pid(R.int(R.at($.memory, 0))));
            if (R.bool((R.bool((R.bool(!R.bool($.corpse)) || R.bool((R.cmp(R.at($.corpse, "hp"), 0) > 0)))) || R.bool(!R.eq(R.at($.corpse, "pls"), R.at($.data, "pls")))))) {
              continue _loop18;
            }
            const _loop19Source = R.list(["wep", "wep2", "arb", "arh", "ara", "arf", "art", "itm1", "itm2", "itm3", "itm4", "itm5", "itm6"]);
            _loop19: for (const _loop19Key of R.keys(_loop19Source)) {
              c.tick();
              $.slot = R.copy(_loop19Source[_loop19Key]);
              $.item = R.copy(c.f.wheelchair_item($.corpse, $.slot));
              if (R.bool((R.bool((R.bool(!R.bool(!R.bool(R.lookup($.item, "itms")))) && R.bool(c.f.wheelchair_material($.data, $.item)))) && R.bool(R.eq(c.f.strpos(R.at($.item, "itmsk"), "v"), false, true))))) {
                R.child(R.slot($, "data"), "action").value = "corpse";
                R.child(R.slot($, "data"), "bid").value = R.copy(R.at($.corpse, "pid"));
                c.f.getcorpse($.slot, R.slot($, "data"));
                c.f.wheelchair_log("⟪006497⟫", (R.str((R.str("⟪024261⟫ ") + R.str(R.at($.item, "itm")))) + R.str("。")));
                return true;
              }
            }
          }
        }
      }
      $.cmdcdtime = R.copy($.itemusecoldtime);
      if (R.bool((R.bool((R.bool($.prepare) && R.bool(c.f.wheelchair_prepare(R.slot($, "data"))))) && R.bool($.coldtimeon)))) {
        return true;
      }
      if (R.bool(!R.bool(!R.bool(R.lookup($.data, "itms0"))))) {
        if (R.bool($.route)) {
          $.next = R.copy(c.f.wheelchair_plan_next(c.f.wheelchair_route_plan($.data), $.data));
          if (R.bool(R.eq(R.at($.next, "kind"), "mix", true))) {
            $.slots = R.copy(c.f.array_column(R.at($.next, "children"), "slot"));
            if (R.bool((R.bool((R.bool(c.f.in_array("itm0", $.slots, true)) && R.bool(R.eq(c.f.count(c.f.preg_grep("/^itm[0-6]$/", $.slots)), c.f.count($.slots), true)))) && R.bool(c.f.wheelchair_route_step(R.slot($, "data")))))) {
              return true;
            }
          }
        }
        c.f.wheelchair_handle_item(R.slot($, "data"));
        if (R.bool(!R.bool(!R.bool(R.lookup($.data, "itms0"))))) {
          $.held_key = R.copy(c.f.sha1(c.f.json_encode(c.f.wheelchair_item($.data, "itm0"))));
          if (R.bool(!R.eq((R.lookup(R.lookup(R.lookup($.data, "clbpara", true), "wheelchair", true), "held_warning", true) ?? ""), $.held_key, true))) {
            R.child(R.child(R.child(R.slot($, "data"), "clbpara"), "wheelchair"), "held_warning").value = R.copy($.held_key);
            c.f.wheelchair_log("⟪006495⟫", "⟪024262⟫");
            return true;
          }
          c.f.itemdrop("itm0", R.slot($, "data"));
          if (R.bool(!R.bool(!R.bool(R.lookup($.data, "itms0"))))) {
            c.f.wheelchair_log("⟪006495⟫", "⟪024263⟫");
            return true;
          }
          c.f.wheelchair_log("⟪006495⟫", "⟪024264⟫");
        }
        R.remove(R.at(R.at($.data, "clbpara"), "wheelchair"), "held_warning");
        if (R.bool($.coldtimeon)) {
          return true;
        }
      }
      if (R.bool((R.bool($.prepare) && R.bool((R.bool((R.cmp(R.at($.data, "hp"), (R.num(R.at($.data, "mhp")) * R.num(.4))) < 0)) || R.bool((R.cmp(R.at($.data, "sp"), 20) < 0))))))) {
        if (R.bool(!R.bool(R.lookup(R.lookup(R.lookup($.data, "clbpara", true), "wheelchair", true), "health_warning")))) {
          R.child(R.child(R.child(R.slot($, "data"), "clbpara"), "wheelchair"), "health_warning").value = 1;
          c.f.wheelchair_log("⟪006495⟫", "⟪024265⟫");
          return true;
        }
      } else {
        R.remove(R.at(R.at($.data, "clbpara"), "wheelchair"), "health_warning");
      }
      $.cmd = "";
      $.main = "";
      $.mode = "command";
      if (R.bool($.prepare)) {
        $.safe = R.copy(c.f.wheelchair_safe_places($.data));
        $.danger = R.copy(c.f.wheelchair_danger_places($.data));
        if (R.bool((R.bool(!R.bool(c.f.in_array(R.int(R.at($.data, "pls")), $.safe, true))) || R.bool(c.f.in_array(R.int(R.at($.data, "pls")), $.danger, true))))) {
          if (R.bool(c.f.wheelchair_move_choice(R.slot($, "data"), $.safe, "⟪006495⟫", "⟪024266⟫"))) {
            return true;
          }
        }
      }
      if (R.bool((R.bool($.grow) && R.bool(c.f.wheelchair_grow(R.slot($, "data")))))) {
        return true;
      }
      if (R.bool((R.bool($.route) && R.bool(c.f.wheelchair_route_step(R.slot($, "data")))))) {
        c.f.wheelchair_after_explore(R.slot($, "data"));
        return true;
      }
      if (R.bool((R.bool((R.bool(!R.bool($.route)) && R.bool($.hunt))) && R.bool(c.f.wheelchair_hunt_step(R.slot($, "data"), $.hunt))))) {
        c.f.wheelchair_after_explore(R.slot($, "data"));
        return true;
      }
      c.f.search(R.slot($, "data"));
      $.cmdcdtime = R.copy($.searchcoldtime);
      c.f.wheelchair_after_explore(R.slot($, "data"));
      return true;
      return null;
    } finally { R.release($); }
  });
  c.declare("wheelchair_command", function rule_wheelchair_command(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data","command","post"], [0]);
    try {
      R.alias(R.slot($, "typeinfo"), R.slot(c.globals, "typeinfo"));
      R.alias(R.slot($, "mode"), R.slot(c.globals, "mode"));
      R.alias(R.slot($, "wheelchair_skills"), R.slot(c.globals, "wheelchair_skills"));
      if (R.bool((R.bool(R.eq($.command, "search", true)) || R.bool(R.eq($.command, "wc_continue", true))))) {
        return c.f.wheelchair_search(R.slot($, "data"));
      }
      if (R.bool(!R.eq(c.f.strpos($.command, "wc_"), 0, true))) {
        return false;
      }
      if (R.bool(R.eq(c.f.strpos($.command, "wc_toggle_"), 0, true))) {
        $.skill = R.copy(c.f.substr($.command, 10));
        if (R.bool((R.bool((R.bool(R.eq($.skill, "wc_review", true)) || R.bool(!R.bool((R.lookup($.wheelchair_skills, $.skill) != null))))) || R.bool(!R.bool(c.f.wheelchair_has($.data, $.skill, false)))))) {
          c.f.wheelchair_log("⟦i00900⟧", "⟪024267⟫");
          return true;
        }
        R.child(R.child(R.child(R.child(R.slot($, "data"), "clbpara"), "wheelchair"), "paused"), $.skill).value = R.copy((R.bool(!R.bool(R.lookup(R.lookup(R.lookup(R.lookup($.data, "clbpara", true), "wheelchair", true), "paused", true), $.skill))) ? 1 : 0));
        c.f.wheelchair_log(R.at(R.at($.wheelchair_skills, $.skill), 0), (R.bool(!R.bool(R.lookup(R.lookup(R.lookup(R.lookup($.data, "clbpara", true), "wheelchair", true), "paused", true), $.skill))) ? "⟪024268⟫" : "⟪024269⟫"));
      } else if (R.bool((R.bool(R.eq(c.f.strpos($.command, "wc_route_"), 0, true)) && R.bool(c.f.wheelchair_has($.data, "wc_route", false))))) {
        if (R.bool(R.eq($.command, "wc_route_find", true))) {
          c.f.wheelchair_route_find(R.slot($, "data"), (R.lookup($.post, "wc_target", true) ?? ""));
        } else if (R.bool(R.eq(c.f.strpos($.command, "wc_route_pick_"), 0, true))) {
          c.f.wheelchair_route_pick(R.slot($, "data"), c.f.substr($.command, 14));
        } else if (R.bool(R.eq($.command, "wc_route_stop", true))) {
          R.remove(R.at(R.at($.data, "clbpara"), "wheelchair"), "recipe");
          R.remove(R.at(R.at($.data, "clbpara"), "wheelchair"), "funding");
          c.f.wheelchair_log("⟪006497⟫", "⟪024270⟫");
        }
      } else if (R.bool((R.bool(R.eq(c.f.strpos($.command, "wc_hunt_"), 0, true)) && R.bool(c.f.wheelchair_has($.data, "wc_hunt", false))))) {
        if (R.bool(R.eq($.command, "wc_hunt_stop", true))) {
          R.remove(R.at(R.at($.data, "clbpara"), "wheelchair"), "hunt");
          c.f.wheelchair_log("⟪005493⟫", "⟪024270⟫");
        } else if (R.bool(R.eq($.command, "wc_hunt_set", true))) {
          $.kind = R.copy((R.lookup($.post, "wc_hunt_kind", true) ?? ""));
          $.target = R.copy((R.lookup($.post, "wc_hunt_target", true) ?? ""));
          if (R.bool((R.bool((R.bool(!R.bool(c.f.is_string($.kind))) || R.bool(!R.bool(c.f.is_string($.target))))) || R.bool((R.cmp(c.f.strlen($.target), 180) > 0))))) {
            c.f.wheelchair_log("⟪005493⟫", "⟪024271⟫");
            return true;
          }
          $.target = R.copy(c.f.trim($.target));
          $.label = "";
          if (R.bool(R.eq($.kind, "minion", true))) {
            $.target = "90";
            $.label = "⟪024221⟫";
          } else if (R.bool((R.bool((R.bool((R.bool(R.eq($.kind, "npc", true)) && R.bool(c.f.ctype_digit($.target)))) && R.bool((R.cmp(R.int($.target), 0) > 0)))) && R.bool((R.lookup($.typeinfo, R.int($.target)) != null))))) {
            $.label = R.copy(R.at($.typeinfo, R.int($.target)));
          } else if (R.bool((R.bool((R.bool(R.eq($.kind, "player", true)) && R.bool(!R.eq($.target, "", true)))) && R.bool(!R.eq($.target, R.at($.data, "name"), true))))) {
            $.label = R.copy($.target);
          }
          if (R.bool(R.eq($.label, "", true))) {
            c.f.wheelchair_log("⟪005493⟫", "⟪024272⟫");
            return true;
          }
          R.child(R.child(R.child(R.slot($, "data"), "clbpara"), "wheelchair"), "hunt").value = R.dict(["kind", R.copy($.kind), "target", R.copy($.target), "label", R.copy($.label)]);
          R.remove(R.at(R.at(R.at($.data, "clbpara"), "wheelchair"), "paused"), "wc_hunt");
          R.child(R.child(R.child(R.slot($, "data"), "clbpara"), "wheelchair"), "hunt_tries").value = 0;
          c.f.wheelchair_log("⟪005493⟫", (R.str((R.str("⟪024273⟫ ") + R.str($.label))) + R.str("⟪024274⟫")));
        }
      } else {
        c.f.wheelchair_log("⟦i00900⟧", "⟪024275⟫");
      }
      $.mode = "command";
      return true;
      return null;
    } finally { R.release($); }
  });
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/wheelchair_route.func.php")), $, true, false);
  c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/search.func.php")), $, true, false);
  return 1;
}
