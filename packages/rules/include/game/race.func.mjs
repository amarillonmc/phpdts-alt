import {event} from "../../../engine/events.mjs"
// BUFFALO · include/game/race.func.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  c.declare("race_rules", function rule_race_rules(..._args) {
    const $ = R.bindArgs(R.scope(), _args, []);
    try {
      R.alias(R.slot($, "rules"), c.localStatic("race_rules", "rules", () => null));
      if (R.bool(R.eq($.rules, null, true))) {
        c.include((R.str(c.constant("GAME_ROOT")) + R.str("./gamedata/cache/talent_1.php")), $, false, false);
        $.rules = R.copy($.talent_race_rules);
      }
      return $.rules;
      return null;
    } finally { R.release($); }
  });
  c.declare("race_is", function rule_race_is(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data","race"]);
    return (R.bool((R.bool(c.f.talent_enabled()) && R.bool(!R.bool(R.lookup($.data, "type"))))) && R.bool(R.eq(R.int((R.lookup($.data, "race", true) ?? 0)), $.race, true)));
    return null;
  });
  c.declare("race_ai_is", function rule_race_ai_is(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data"]);
    if (R.bool((R.bool(!R.bool(c.f.talent_enabled())) || R.bool(!R.bool(!R.bool(R.lookup($.data, "type"))))))) {
      return false;
    }
    $.para = R.copy(c.f.get_clbpara((R.lookup($.data, "clbpara", true) ?? "")));
    return (R.bool((R.bool(R.eq(R.int((R.lookup($.data, "race", true) ?? 0)), 5, true)) || R.bool(!R.bool(!R.bool(R.lookup($.para, "ai_master")))))) || R.bool((R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.para, "platform", true), "active")))) && R.bool(R.eq(R.int((R.lookup(R.lookup(R.lookup($.para, "platform", true), "original", true), "race", true) ?? 0)), 5, true)))));
    return null;
  });
  c.declare("race_account_name", function rule_race_account_name(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data"]);
    try {
      R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
      R.alias(R.slot($, "tablepre"), R.slot(c.globals, "tablepre"));
      if (R.bool(c.f.is_array($.data))) {
        $.para = R.copy(c.f.get_clbpara((R.lookup($.data, "clbpara", true) ?? "")));
        return (R.bool(!R.bool(!R.bool(R.lookup($.para, "ai_master")))) ? R.at($.para, "ai_master") : (R.lookup($.data, "name", true) ?? ""));
      }
      if (R.bool((R.bool(!R.bool(c.f.is_string($.data))) || R.bool(R.eq(c.f.strpos($.data, "#AI"), false, true))))) {
        return $.data;
      }
      $.row = R.copy($.db.fetch_array($.db.query((R.str((R.str(("SELECT name,clbpara FROM " + R.str($.tablepre) + "players WHERE type=0 AND name=X'")) + R.str(c.f.bin2hex($.data)))) + R.str("' LIMIT 1")))));
      return (R.bool($.row) ? c.f.race_account_name($.row) : $.data);
      return null;
    } finally { R.release($); }
  });
  c.declare("race_ai_family", function rule_race_ai_family(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data"]);
    try {
      R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
      R.alias(R.slot($, "tablepre"), R.slot(c.globals, "tablepre"));
      $.owner = R.copy(c.f.race_account_name($.data));
      $.family = R.record();
      $.result = R.copy($.db.query(("SELECT * FROM " + R.str($.tablepre) + "players WHERE type=0 ORDER BY pid")));
      _loop1: while (R.bool(($.row = R.copy($.db.fetch_array($.result))))) {
        c.tick();
        R.child(R.slot($, "row"), "clbpara").value = R.copy(c.f.get_clbpara(R.at($.row, "clbpara")));
        if (R.bool((R.bool(c.f.race_ai_is($.row)) && R.bool((R.bool(R.eq(R.at($.row, "name"), $.owner, true)) || R.bool(R.eq((R.lookup(R.lookup($.row, "clbpara", true), "ai_master", true) ?? ""), $.owner, true))))))) {
          R.child(R.slot($, "family"), R.int(R.at($.row, "pid"))).value = R.copy($.row);
        }
      }
      return $.family;
      return null;
    } finally { R.release($); }
  });
  c.declare("race_ai_resolve_active", function rule_race_ai_resolve_active(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["master"]);
    if (R.bool((R.bool(!R.bool($.master)) || R.bool(!R.bool(c.f.race_ai_is($.master)))))) {
      return $.master;
    }
    R.child(R.slot($, "master"), "clbpara").value = R.copy(c.f.get_clbpara(R.at($.master, "clbpara")));
    $.active = R.int((R.lookup(R.lookup($.master, "clbpara", true), "ai_active_pid", true) ?? 0));
    if (R.bool((R.bool((R.bool((R.cmp(R.at($.master, "hp"), 0) <= 0)) || R.bool(!R.bool($.active)))) || R.bool(R.eq($.active, R.int(R.at($.master, "pid")), true))))) {
      return $.master;
    }
    $.body = R.copy(c.f.fetch_playerdata_by_pid($.active));
    if (R.bool((R.bool((R.bool((R.bool($.body) && R.bool((R.cmp(R.at($.body, "hp"), 0) > 0)))) && R.bool(!R.bool(R.lookup($.body, "type"))))) && R.bool(R.eq((R.lookup(R.lookup($.body, "clbpara", true), "ai_master", true) ?? ""), R.at($.master, "name"), true))))) {
      return $.body;
    }
    R.child(R.child(R.slot($, "master"), "clbpara"), "ai_active_pid").value = R.int(R.at($.master, "pid"));
    R.child(R.child(R.slot($, "master"), "clbpara"), "ai_active").value = 1;
    c.f.player_save($.master);
    return $.master;
    return null;
  });
  c.declare("race_ai_body_busy", function rule_race_ai_body_busy(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data"]);
    return (R.bool(!R.bool(!R.bool(R.lookup($.data, "action")))) && R.bool(!R.bool(c.f.in_array(R.at($.data, "action"), R.list(["corpse", "pacorpse"]), true))));
    return null;
  });
  c.declare("race_ai_create_body", function rule_race_ai_create_body(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["active","free"], [0]);
    if (_args.length <= 1) $.free = false;
    try {
      R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
      R.alias(R.slot($, "tablepre"), R.slot(c.globals, "tablepre"));
      R.alias(R.slot($, "now"), R.slot(c.globals, "now"));
      R.alias(R.slot($, "nosta"), R.slot(c.globals, "nosta"));
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      R.alias(R.slot($, "club_skillslist"), R.slot(c.globals, "club_skillslist"));
      if (R.bool((R.bool(!R.bool(c.f.race_ai_is($.active))) || R.bool((R.cmp(R.at($.active, "hp"), 0) <= 0))))) {
        return false;
      }
      R.child(R.slot($, "active"), "clbpara").value = R.copy(c.f.get_clbpara(R.at($.active, "clbpara")));
      if (R.bool((R.bool(!R.bool($.free)) && R.bool(c.f.race_ai_body_busy($.active))))) {
        R.modify(R.slot($, "log"), ".", "⟪022937⟫<br>");
        return false;
      }
      $.rules = R.copy(c.f.race_rules());
      $.cost = R.copy((R.bool($.free) ? 0 : R.at($.rules, "ai_cost")));
      if (R.bool((R.cmp(R.int((R.lookup($.active, "skillpoint", true) ?? 0)), $.cost) < 0))) {
        R.modify(R.slot($, "log"), ".", (R.str((R.str("⟪022938⟫ ") + R.str($.cost))) + R.str(" ⟪019305⟫<br>")));
        return false;
      }
      $.family = R.copy(c.f.race_ai_family($.active));
      $.owner = R.copy(c.f.race_account_name($.active));
      $.master = null;
      const _loop2Source = $.family;
      _loop2: for (const _loop2Key of R.keys(_loop2Source)) {
        c.tick();
        $.row = R.copy(_loop2Source[_loop2Key]);
        if (R.bool(R.eq(R.at($.row, "name"), $.owner, true))) {
          $.master = R.copy($.row);
        }
      }
      if (R.bool((R.bool(!R.bool($.master)) || R.bool((R.cmp(R.at($.master, "hp"), 0) <= 0))))) {
        return false;
      }
      if (R.bool(R.eq(R.at($.master, "pid"), R.at($.active, "pid")))) {
        $.master = R.copy($.active);
      }
      if (R.bool((R.bool($.free) && R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.master, "clbpara", true), "ai_initial_body"))))))) {
        return false;
      }
      $.index = R.copy(c.f.max(1, R.int((R.lookup(R.lookup($.master, "clbpara", true), "ai_next", true) ?? 1))));
      _loop3: do {
        c.tick();
        $.bodyname = (R.str((R.str($.owner) + R.str("#AI"))) + R.str(R.increment(R.slot($, "index"), 1, true)));
        $.existing = R.copy($.db.query((R.str((R.str(("SELECT pid FROM " + R.str($.tablepre) + "players WHERE name=X'")) + R.str(c.f.bin2hex($.bodyname)))) + R.str("' AND type=0 LIMIT 1"))));
      } while (R.bool($.db.num_rows($.existing)));
      $.body = R.copy(c.f.json_decode(c.f.json_encode($.active, c.constant("JSON_UNESCAPED_UNICODE")), true));
      R.remove($.body, "pid");
      R.child(R.slot($, "body"), "name").value = R.copy($.bodyname);
      R.child(R.slot($, "body"), "race").value = 5;
      R.child(R.slot($, "body"), "type").value = 0;
      R.child(R.slot($, "body"), "hp").value = R.copy(R.at($.body, "mhp"));
      R.child(R.slot($, "body"), "sp").value = R.copy(R.at($.body, "msp"));
      R.child(R.slot($, "body"), "state").value = 0;
      R.child(R.slot($, "body"), "bid").value = 0;
      R.child(R.slot($, "body"), "action").value = "";
      R.child(R.slot($, "body"), "deathtime").value = 0;
      R.child(R.slot($, "body"), "endtime").value = R.copy($.now);
      R.child(R.slot($, "body"), "killnum").value = 0;
      R.child(R.slot($, "body"), "money").value = 0;
      R.child(R.slot($, "body"), "skillpoint").value = 0;
      R.child(R.slot($, "body"), "inf").value = "";
      R.child(R.slot($, "body"), "rage").value = 0;
      const _loop4Source = R.list(["wep", "wep2", "arb", "arh", "ara", "arf", "art"]);
      _loop4: for (const _loop4Key of R.keys(_loop4Source)) {
        c.tick();
        $.slot = R.copy(_loop4Source[_loop4Key]);
        R.child(R.slot($, "body"), $.slot).value = R.copy((R.child(R.slot($, "body"), (R.str($.slot) + R.str("k"))).value = R.copy((R.child(R.slot($, "body"), (R.str($.slot) + R.str("sk"))).value = R.copy((R.child(R.slot($, "body"), (R.str($.slot) + R.str("para"))).value = ""))))));
        R.child(R.slot($, "body"), (R.str($.slot) + R.str("e"))).value = R.copy((R.child(R.slot($, "body"), (R.str($.slot) + R.str("s"))).value = 0));
      }
      _loop5: for (($.i = 0); R.bool(((R.cmp($.i, 6) <= 0))); R.increment(R.slot($, "i"), 1, true)) {
        c.tick();
        R.child(R.slot($, "body"), (R.str("itm") + R.str($.i))).value = R.copy((R.child(R.slot($, "body"), (R.str("itmk") + R.str($.i))).value = R.copy((R.child(R.slot($, "body"), (R.str("itmsk") + R.str($.i))).value = R.copy((R.child(R.slot($, "body"), (R.str("itmpara") + R.str($.i))).value = ""))))));
        R.child(R.slot($, "body"), (R.str("itme") + R.str($.i))).value = R.copy((R.child(R.slot($, "body"), (R.str("itms") + R.str($.i))).value = 0));
      }
      R.child(R.slot($, "body"), "wep").value = "⟦i00428⟧";
      R.child(R.slot($, "body"), "wepk").value = "WN";
      R.child(R.slot($, "body"), "weps").value = R.copy($.nosta);
      R.child(R.slot($, "body"), "arb").value = "⟦i02685⟧";
      R.child(R.slot($, "body"), "arbk").value = "DB";
      R.child(R.slot($, "body"), "arbe").value = 5;
      R.child(R.slot($, "body"), "arbs").value = 15;
      R.child(R.slot($, "body"), "clbpara").value = R.dict(["ai_master", R.copy($.owner), "ai_active", 0, "randver1", R.copy(c.f.rand(1, 128)), "randver2", R.copy(c.f.rand(1, 256)), "randver3", R.copy(c.f.rand(1, 1024))]);
      const _loop6Source = R.list(["talent_bonus", "talent_skills", "talent_tree", "ex_lock", "dissociation_route", "dissociation_deadline"]);
      _loop6: for (const _loop6Key of R.keys(_loop6Source)) {
        c.tick();
        $.key = R.copy(_loop6Source[_loop6Key]);
        if (R.bool((R.lookup(R.lookup($.active, "clbpara", true), $.key) != null))) {
          R.child(R.child(R.slot($, "body"), "clbpara"), $.key).value = R.copy(R.at(R.at($.active, "clbpara"), $.key));
        }
      }
      R.child(R.child(R.slot($, "body"), "clbpara"), "skill").value = R.copy(c.f.array_keys((R.lookup(R.lookup($.active, "clbpara", true), "talent_skills", true) ?? R.record())));
      const _loop7Source = (R.lookup($.club_skillslist, R.at($.body, "club"), true) ?? R.record());
      _loop7: for (const _loop7Key of R.keys(_loop7Source)) {
        c.tick();
        $.skill = R.copy(_loop7Source[_loop7Key]);
        c.f.getclubskill($.skill, R.child(R.slot($, "body"), "clbpara"));
      }
      $.insert = R.copy(c.f.player_format_with_db_structure($.body));
      $.db.array_insert((R.str($.tablepre) + R.str("players")), $.insert);
      R.child(R.slot($, "body"), "pid").value = R.int($.db.insert_id());
      if (R.bool(!R.bool(R.at($.body, "pid")))) {
        return false;
      }
      R.modify(R.child(R.slot($, "active"), "skillpoint"), "-", $.cost);
      R.child(R.child(R.slot($, "master"), "clbpara"), "ai_next").value = R.copy($.index);
      if (R.bool($.free)) {
        R.child(R.child(R.slot($, "master"), "clbpara"), "ai_initial_body").value = 1;
      }
      if (R.bool(!R.bool(R.lookup(R.lookup($.master, "clbpara", true), "ai_active_pid")))) {
        R.child(R.child(R.slot($, "master"), "clbpara"), "ai_active_pid").value = R.int(R.at($.master, "pid"));
        R.child(R.child(R.slot($, "master"), "clbpara"), "ai_active").value = 1;
      }
      if (R.bool(R.eq(R.at($.master, "pid"), R.at($.active, "pid")))) {
        R.child(R.slot($, "active"), "clbpara").value = R.copy(R.at($.master, "clbpara"));
      } else {
        c.f.player_save($.master);
      }
      c.f.player_save($.active);
      if (R.bool(!R.bool($.free))) {
        R.modify(R.slot($, "log"), ".", "⟪022939⟫<br>");
      }
      return R.at($.body, "pid");
      return null;
    } finally { R.release($); }
  });
  c.declare("race_ai_switch", function rule_race_ai_switch(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["active","target"], [0]);
    try {
      R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
      R.alias(R.slot($, "now"), R.slot(c.globals, "now"));
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      if (R.bool((R.bool((R.bool(!R.bool(c.f.race_ai_is($.active))) || R.bool((R.cmp(R.at($.active, "hp"), 0) <= 0)))) || R.bool(!R.bool(c.f.ctype_digit(R.str($.target))))))) {
        return false;
      }
      $.family = R.copy(c.f.race_ai_family($.active));
      $.target = R.int($.target);
      if (R.bool((R.bool((R.bool(!R.bool((R.lookup($.family, $.target) != null))) || R.bool((R.cmp(R.at(R.at($.family, $.target), "hp"), 0) <= 0)))) || R.bool(R.eq($.target, R.int(R.at($.active, "pid")), true))))) {
        R.modify(R.slot($, "log"), ".", "⟪022940⟫<br>");
        return false;
      }
      if (R.bool((R.bool(c.f.race_ai_body_busy($.active)) || R.bool(c.f.race_ai_body_busy(R.at($.family, $.target)))))) {
        R.modify(R.slot($, "log"), ".", "⟪022941⟫<br>");
        return false;
      }
      $.owner = R.copy(c.f.race_account_name($.active));
      $.master = null;
      const _loop8Source = $.family;
      _loop8: for (const _loop8Key of R.keys(_loop8Source)) {
        c.tick();
        $.row = R.copy(_loop8Source[_loop8Key]);
        if (R.bool(R.eq(R.at($.row, "name"), $.owner, true))) {
          $.master = R.copy($.row);
        }
      }
      if (R.bool((R.bool(!R.bool($.master)) || R.bool((R.cmp(R.at($.master, "hp"), 0) <= 0))))) {
        return false;
      }
      if (R.bool(R.eq(R.at($.master, "pid"), R.at($.active, "pid")))) {
        $.master = R.copy($.active);
      }
      R.child(R.slot($, "master"), "clbpara").value = R.copy(c.f.get_clbpara(R.at($.master, "clbpara")));
      if (R.bool((R.cmp($.now, R.int((R.lookup(R.lookup($.master, "clbpara", true), "ai_switch_until", true) ?? 0))) < 0))) {
        R.modify(R.slot($, "log"), ".", "⟪022942⟫<br>");
        return false;
      }
      $.next = R.copy(R.at($.family, $.target));
      R.child(R.child(R.slot($, "active"), "clbpara"), "ai_active").value = 0;
      R.child(R.child(R.slot($, "next"), "clbpara"), "ai_active").value = 1;
      R.child(R.child(R.slot($, "master"), "clbpara"), "ai_active_pid").value = R.copy($.target);
      R.child(R.child(R.slot($, "master"), "clbpara"), "ai_active").value = R.copy((R.bool(R.eq($.target, R.int(R.at($.master, "pid")), true)) ? 1 : 0));
      R.child(R.child(R.slot($, "master"), "clbpara"), "ai_switch_until").value = R.add($.now, R.at(c.f.race_rules(), "ai_switch_cd"));
      if (R.bool(R.eq(R.at($.master, "pid"), R.at($.active, "pid")))) {
        R.child(R.slot($, "active"), "clbpara").value = R.copy(R.at($.master, "clbpara"));
      }
      if (R.bool(R.eq(R.at($.master, "pid"), $.target))) {
        R.child(R.slot($, "next"), "clbpara").value = R.copy(R.at($.master, "clbpara"));
      }
      $.db.query("START TRANSACTION");
      try {
        c.f.player_save($.active);
        c.f.player_save($.next);
        if (R.bool((R.bool(!R.eq(R.at($.master, "pid"), R.at($.active, "pid"))) && R.bool(!R.eq(R.at($.master, "pid"), $.target))))) {
          c.f.player_save($.master);
        }
        $.db.query("COMMIT");
      } catch (_error) {
        if (c.catches(_error, "Throwable")) {
          $.e = _error;
          $.db.query("ROLLBACK", "SILENT");
          throw $.e;
        } else throw _error;
      }
      $.active = R.copy($.next);
      R.modify(R.slot($, "log"), ".", "⟪022943⟫<br>");
      return true;
      return null;
    } finally { R.release($); }
  });
  c.declare("race_ai_true_death", function rule_race_ai_true_death(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["victim"], [0]);
    try {
      R.alias(R.slot($, "alivenum"), R.slot(c.globals, "alivenum"));
      R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
      R.alias(R.slot($, "tablepre"), R.slot(c.globals, "tablepre"));
      R.alias(R.slot($, "now"), R.slot(c.globals, "now"));
      if (R.bool(!R.bool(c.f.race_ai_is($.victim)))) {
        return null;
      }
      R.child(R.slot($, "victim"), "clbpara").value = R.copy(c.f.get_clbpara(R.at($.victim, "clbpara")));
      $.owner = R.copy(c.f.race_account_name($.victim));
      $.family = R.copy(c.f.race_ai_family($.victim));
      if (R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.victim, "clbpara", true), "ai_master"))))) {
        const _loop9Source = $.family;
        _loop9: for (const _loop9Key of R.keys(_loop9Source)) {
          c.tick();
          $.master = R.copy(_loop9Source[_loop9Key]);
          if (R.bool((R.bool((R.bool(R.eq(R.at($.master, "name"), $.owner, true)) && R.bool((R.cmp(R.at($.master, "hp"), 0) > 0)))) && R.bool(R.eq(R.int((R.lookup(R.lookup($.master, "clbpara", true), "ai_active_pid", true) ?? 0)), R.int(R.at($.victim, "pid")), true))))) {
            R.child(R.child(R.slot($, "master"), "clbpara"), "ai_active_pid").value = R.int(R.at($.master, "pid"));
            R.child(R.child(R.slot($, "master"), "clbpara"), "ai_active").value = 1;
            c.f.player_save($.master);
            R.modify(R.child(R.temp(c.globals), "log"), ".", "<span class=\"clan\">⟪022944⟫</span><br>");
            if (R.bool(c.f.function_exists("logsave"))) {
              c.f.logsave(R.at($.master,"pid"),$.now,'<span class="clan">'+R.str(event("clusterReturn",{body:R.at($.victim,"name")}))+'</span>'+"<br>","s");
            }
          }
        }
      } else {
        $.shut_cnt = 0;
        const _loop10Source = $.family;
        _loop10: for (const _loop10Key of R.keys(_loop10Source)) {
          c.tick();
          $.body = R.copy(_loop10Source[_loop10Key]);
          if (R.bool((R.bool(!R.eq(R.at($.body, "pid"), R.at($.victim, "pid"))) && R.bool((R.cmp(R.at($.body, "hp"), 0) > 0))))) {
            R.child(R.slot($, "body"), "hp").value = 0;
            R.child(R.slot($, "body"), "state").value = R.copy(R.at($.victim, "state"));
            R.child(R.slot($, "body"), "deathtime").value = R.copy($.now);
            R.child(R.slot($, "body"), "endtime").value = R.copy($.now);
            R.child(R.slot($, "body"), "bid").value = 0;
            R.child(R.slot($, "body"), "action").value = "";
            R.child(R.child(R.slot($, "body"), "clbpara"), "ai_active").value = 0;
            c.f.player_save($.body);
            R.increment(R.slot($, "shut_cnt"), 1, true);
          }
        }
        if (R.bool((R.cmp($.shut_cnt, 0) > 0))) {
          R.modify(R.child(R.temp(c.globals),"log"),".",'<span class="red">'+R.str(event("clusterStop",{count:$.shut_cnt}))+'</span>'+"<br>");
        }
        R.child(R.child(R.slot($, "victim"), "clbpara"), "ai_active_pid").value = R.int(R.at($.victim, "pid"));
      }
      R.child(R.child(R.slot($, "victim"), "clbpara"), "ai_active").value = 0;
      $.alivenum = R.copy(c.f.race_alive_accounts(R.int(R.at($.victim, "pid"))));
      return null;
    } finally { R.release($); }
  });
  c.declare("race_ai_enter_city", function rule_race_ai_enter_city(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["active","route","deadline"], [0]);
    try {
      if (R.bool(!R.bool(c.f.race_ai_is($.active)))) {
        c.f.dissociation_strip(R.slot($, "active"), $.route, $.deadline);
        return null;
      }
      const _loop11Source = c.f.race_ai_family($.active);
      _loop11: for (const _loop11Key of R.keys(_loop11Source)) {
        c.tick();
        $.body = R.copy(_loop11Source[_loop11Key]);
        if (R.bool(R.eq(R.at($.body, "pid"), R.at($.active, "pid")))) {
          continue _loop11;
        }
        if (R.bool((R.cmp(R.at($.body, "hp"), 0) <= 0))) {
          continue _loop11;
        }
        c.f.dissociation_strip(R.slot($, "body"), $.route, $.deadline);
        c.f.player_save($.body);
      }
      c.f.dissociation_strip(R.slot($, "active"), $.route, $.deadline);
      return null;
    } finally { R.release($); }
  });
  c.declare("race_alive_accounts", function rule_race_alive_accounts(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["exclude_pid"]);
    if (_args.length <= 0) $.exclude_pid = 0;
    try {
      R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
      R.alias(R.slot($, "tablepre"), R.slot(c.globals, "tablepre"));
      $.result = R.copy($.db.query(("SELECT pid,name,clbpara FROM " + R.str($.tablepre) + "players WHERE type=0 AND hp>0")));
      $.count = 0;
      _loop12: while (R.bool(($.row = R.copy($.db.fetch_array($.result))))) {
        c.tick();
        $.para = R.copy(c.f.get_clbpara(R.at($.row, "clbpara")));
        if (R.bool((R.bool(!R.bool(R.lookup($.para, "ai_master"))) && R.bool(!R.eq(R.int(R.at($.row, "pid")), $.exclude_pid, true))))) {
          R.increment(R.slot($, "count"), 1, true);
        }
      }
      return $.count;
      return null;
    } finally { R.release($); }
  });
  c.declare("race_ai_reconnect", function rule_race_ai_reconnect(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data"], [0]);
    try {
      if (R.bool((R.bool(!R.bool(c.f.race_ai_is($.data))) || R.bool((R.cmp(R.at($.data, "hp"), 0) > 0))))) {
        return false;
      }
      $.para = R.copy(c.f.get_clbpara(R.at($.data, "clbpara")));
      if (R.bool(!R.bool(R.lookup($.para, "ai_master")))) {
        return false;
      }
      const _loop13Source = c.f.race_ai_family($.data);
      _loop13: for (const _loop13Key of R.keys(_loop13Source)) {
        c.tick();
        $.row = R.copy(_loop13Source[_loop13Key]);
        if (R.bool((R.bool(R.eq(R.at($.row, "name"), R.at($.para, "ai_master"), true)) && R.bool((R.cmp(R.at($.row, "hp"), 0) > 0))))) {
          $.data = R.copy($.row);
          return true;
        }
      }
      return false;
      return null;
    } finally { R.release($); }
  });
  c.declare("race_ai_world_death", function rule_race_ai_world_death(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data","state","time"], [0]);
    try {
      if (R.bool(!R.bool(c.f.race_ai_is($.data)))) {
        return null;
      }
      R.child(R.slot($, "data"), "hp").value = 0;
      R.child(R.slot($, "data"), "state").value = R.copy($.state);
      R.child(R.slot($, "data"), "deathtime").value = R.copy($.time);
      R.child(R.slot($, "data"), "endtime").value = R.copy($.time);
      R.child(R.slot($, "data"), "bid").value = 0;
      R.child(R.slot($, "data"), "action").value = "";
      c.f.race_ai_true_death(R.slot($, "data"));
      c.f.player_save($.data);
      return null;
    } finally { R.release($); }
  });
  c.declare("race_ai_recent_activity", function rule_race_ai_recent_activity(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data","deadline"]);
    if (R.bool(!R.bool(c.f.race_ai_is($.data)))) {
      return false;
    }
    const _loop14Source = c.f.race_ai_family($.data);
    _loop14: for (const _loop14Key of R.keys(_loop14Source)) {
      c.tick();
      $.body = R.copy(_loop14Source[_loop14Key]);
      if (R.bool((R.bool((R.cmp(R.at($.body, "hp"), 0) > 0)) && R.bool((R.cmp(R.int(R.at($.body, "endtime")), $.deadline) >= 0))))) {
        return true;
      }
    }
    return false;
    return null;
  });
  c.declare("race_ai_sync_master", function rule_race_ai_sync_master(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data"], [0]);
    try {
      if (R.bool(!R.bool(c.f.race_ai_is($.data)))) {
        return null;
      }
      $.para = R.copy(c.f.get_clbpara(R.at($.data, "clbpara")));
      if (R.bool(!R.bool(R.lookup($.para, "ai_master")))) {
        return null;
      }
      const _loop15Source = c.f.race_ai_family($.data);
      _loop15: for (const _loop15Key of R.keys(_loop15Source)) {
        c.tick();
        $.master = R.copy(_loop15Source[_loop15Key]);
        if (R.bool((R.bool(R.eq(R.at($.master, "name"), R.at($.para, "ai_master"), true)) && R.bool((R.cmp(R.at($.master, "hp"), 0) <= 0))))) {
          R.child(R.slot($, "data"), "hp").value = 0;
          R.child(R.slot($, "data"), "state").value = R.copy(R.at($.master, "state"));
          R.child(R.slot($, "data"), "deathtime").value = R.copy(R.at($.master, "deathtime"));
          R.child(R.slot($, "data"), "endtime").value = R.copy(R.at($.master, "endtime"));
          R.child(R.slot($, "data"), "bid").value = 0;
          R.child(R.slot($, "data"), "action").value = "";
          R.child(R.child(R.slot($, "data"), "clbpara"), "ai_active").value = 0;
          return null;
        }
      }
      return null;
    } finally { R.release($); }
  });
  c.declare("race_move_cost", function rule_race_move_cost(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data","cost","act"]);
    if (R.bool(!R.bool(c.f.talent_enabled()))) {
      return $.cost;
    }
    $.para = R.copy(c.f.get_clbpara((R.lookup($.data, "clbpara", true) ?? "")));
    if (R.bool(R.eq($.act, "move", true))) {
      R.modify(R.slot($, "cost"), "*", c.f.max(0.4, (R.num(1) - R.num(R.arithmetic((R.lookup(R.lookup($.para, "talent_bonus", true), "move_sp", true) ?? 0), "/", 100)))));
      if (R.bool(c.f.race_is($.data, 4))) {
        $.rules = R.copy(c.f.race_rules());
        R.modify(R.slot($, "cost"), "*", c.f.max(R.at($.rules, "fish_move_min"), (R.num(1) - R.num((R.num(R.int((R.lookup($.para, "fish_moves", true) ?? 0))) * R.num(R.at($.rules, "fish_move_step")))))));
      }
    }
    return c.f.max(1, R.int(c.f.round($.cost)));
    return null;
  });
  c.declare("race_escape_rate", function rule_race_escape_rate(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data","rate"]);
    return (R.bool(c.f.race_is($.data, 4)) ? c.f.min(100, R.add($.rate, R.at(c.f.race_rules(), "fish_escape"))) : $.rate);
    return null;
  });
  c.declare("race_action", function rule_race_action(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data","action"], [0]);
    try {
      if (R.bool(!R.bool(c.f.race_is($.data, 4)))) {
        return null;
      }
      R.child(R.slot($, "data"), "clbpara").value = R.copy(c.f.get_clbpara(R.at($.data, "clbpara")));
      if (R.bool(R.eq($.action, "move", true))) {
        R.child(R.child(R.slot($, "data"), "clbpara"), "fish_moves").value = R.copy(c.f.min(4, R.add(R.int((R.lookup(R.lookup($.data, "clbpara", true), "fish_moves", true) ?? 0)), 1)));
      } else {
        R.remove(R.at($.data, "clbpara"), "fish_moves");
      }
      return null;
    } finally { R.release($); }
  });
  c.declare("race_fairy_bound", function rule_race_fairy_bound(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data"]);
    if (R.bool(!R.bool(c.f.race_is($.data, 2)))) {
      return "";
    }
    $.names = R.dict(["⟦m00010⟧⟦m00011⟧", "u", "⟦m00010⟧⟦m00012⟧", "i", "⟦m00010⟧⟦m00013⟧", "e", "⟦m00010⟧⟦m00014⟧", "w", "⟦m00010⟧⟦m00015⟧", "p"]);
    return (R.lookup($.names, (R.lookup($.data, "arb", true) ?? ""), true) ?? "");
    return null;
  });
  c.declare("race_can_remove", function rule_race_can_remove(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data","slot"]);
    return !R.bool((R.bool(c.f.race_is($.data, 2)) && R.bool(R.eq($.slot, "arb", true))));
    return null;
  });
  c.declare("race_sell", function rule_race_sell(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data","slot"], [0]);
    try {
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      if (R.bool((R.bool(!R.bool(c.f.race_is($.data, 3))) || R.bool(!R.bool(c.f.preg_match("/\\A[1-6]\\z/", R.str($.slot))))))) {
        return false;
      }
      $.slot = R.int($.slot);
      $.name = R.copy((R.lookup($.data, (R.str("itm") + R.str($.slot)), true) ?? ""));
      $.kind = R.copy((R.lookup($.data, (R.str("itmk") + R.str($.slot)), true) ?? ""));
      $.amount = R.copy((R.lookup($.data, (R.str("itms") + R.str($.slot)), true) ?? 0));
      if (R.bool((R.bool(!R.bool($.name)) || R.bool(!R.bool($.amount))))) {
        R.modify(R.slot($, "log"), ".", "⟪022949⟫<br>");
        return false;
      }
      $.para = R.copy(c.f.get_itmpara((R.lookup($.data, (R.str("itmpara") + R.str($.slot)), true) ?? "")));
      if (R.bool((R.bool((R.bool((R.bool((R.bool((R.bool((R.bool((R.bool((R.bool((R.bool((R.bool(c.f.preg_match("/^(Q|ticket)/", $.kind)) || R.bool(!R.bool(!R.bool(R.lookup($.para, "IsQuestItem")))))) || R.bool(!R.bool(!R.bool(R.lookup($.para, "QuestID")))))) || R.bool(!R.bool(!R.bool(R.lookup($.para, "quest")))))) || R.bool(!R.bool(!R.bool(R.lookup($.para, "quest_id")))))) || R.bool(!R.bool(!R.bool(R.lookup($.para, "sendo")))))) || R.bool(!R.bool(!R.bool(R.lookup($.para, "bound")))))) || R.bool(!R.eq(c.objects.position($.name, "bayPass"), false, true)))) || R.bool(!R.eq(c.objects.position($.name, "invitation"), false, true)))) || R.bool(!R.eq(c.objects.position($.name, "phasePass"), false, true)))) || R.bool(c.f.in_array($.name, R.list(["⟦i00429⟧", "⟦i00431⟧", "⟦i00458⟧", "⟦i00460⟧", "⟦i00405⟧", "⟦i00205⟧", "⟦i00200⟧"]), true))))) {
        R.modify(R.slot($, "log"), ".", "⟪022953⟫<br>");
        return false;
      }
      $.rules = R.copy(c.f.race_rules());
      $.count = R.copy((R.bool(c.f.is_numeric($.amount)) ? c.f.max(1, c.f.min(100, R.int($.amount))) : 1));
      $.price = R.copy(c.f.max(1, c.f.min(R.at($.rules, "sell_max"), R.int(c.f.ceil((R.num((R.num(c.f.max(1, R.num(R.at($.data, (R.str("itme") + R.str($.slot)))))) * R.num($.count))) * R.num(R.at($.rules, "sell_factor"))))))));
      R.modify(R.child(R.slot($, "data"), "money"), "+", $.price);
      R.child(R.slot($, "data"), (R.str("itm") + R.str($.slot))).value = R.copy((R.child(R.slot($, "data"), (R.str("itmk") + R.str($.slot))).value = R.copy((R.child(R.slot($, "data"), (R.str("itmsk") + R.str($.slot))).value = R.copy((R.child(R.slot($, "data"), (R.str("itmpara") + R.str($.slot))).value = ""))))));
      R.child(R.slot($, "data"), (R.str("itme") + R.str($.slot))).value = R.copy((R.child(R.slot($, "data"), (R.str("itms") + R.str($.slot))).value = 0));
      R.modify(R.slot($,"log"),".",event("cashOut",{item:'<span class="yellow">'+R.str(c.f.htmlspecialchars($.name,c.constant("ENT_QUOTES"),"UTF-8"))+'</span>',amount:$.price})+"<br>");
      return true;
      return null;
    } finally { R.release($); }
  });
  c.declare("race_dragon_pick_item", function rule_race_dragon_pick_item(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["result","count"]);
    try {
      R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
      $.rules = R.copy(c.f.race_rules());
      $.items = R.record();
      $.total = 0;
      _loop16: for (($.i = 0); R.bool(((R.cmp($.i, $.count) < 0))); R.increment(R.slot($, "i"), 1, true)) {
        c.tick();
        $.db.data_seek($.result, $.i);
        $.row = R.copy($.db.fetch_array($.result));
        $.weight = R.copy((R.bool(c.f.preg_match("/^(W|D|A|H)/", R.str(R.at($.row, "itmk")))) ? R.at($.rules, "dragon_ordinary") : R.at($.rules, "dragon_special")));
        R.modify(R.slot($, "total"), "+", R.int(c.f.round((R.num($.weight) * R.num(100)))));
        R.child(R.slot($, "items")).value = R.list([R.copy($.total), R.copy($.row)]);
      }
      if (R.bool(!R.bool($.total))) {
        return null;
      }
      $.roll = R.copy(c.f.rand(1, $.total));
      const _loop17Source = $.items;
      _loop17: for (const _loop17Key of R.keys(_loop17Source)) {
        c.tick();
        $.item = R.copy(_loop17Source[_loop17Key]);
        if (R.bool((R.cmp($.roll, R.at($.item, 0)) <= 0))) {
          return R.at($.item, 1);
        }
      }
      return null;
      return null;
    } finally { R.release($); }
  });
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/talent.func.php")), $, true, true);
  return 1;
}
