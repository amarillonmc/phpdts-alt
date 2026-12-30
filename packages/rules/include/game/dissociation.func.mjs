import {event} from "../../../engine/events.mjs"
// BUFFALO · include/game/dissociation.func.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  c.declare("dissociation_active", function rule_dissociation_active(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data"]);
    return (R.bool((R.bool(c.f.ending_routes_enabled()) && R.bool(R.eq(R.int((R.lookup($.data, "pgroup", true) ?? 0)), 3, true)))) && R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.data, "clbpara", true), "dissociation_deadline")))));
    return null;
  });
  c.declare("dissociation_alive", function rule_dissociation_alive(..._args) {
    const $ = R.bindArgs(R.scope(), _args, []);
    try {
      R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
      R.alias(R.slot($, "tablepre"), R.slot(c.globals, "tablepre"));
      if (R.bool(!R.bool(c.f.ending_routes_enabled()))) {
        return false;
      }
      return R.bool($.db.result($.db.query(("SELECT COUNT(*) FROM " + R.str($.tablepre) + "players WHERE type=0 AND hp>0 AND pgroup=3")), 0));
      return null;
    } finally { R.release($); }
  });
  c.declare("dissociation_tick", function rule_dissociation_tick(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["current"], [0]);
    if (_args.length <= 0) $.current = null;
    try {
      R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
      R.alias(R.slot($, "tablepre"), R.slot(c.globals, "tablepre"));
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      if (R.bool(!R.bool(c.f.ending_routes_enabled()))) {
        return null;
      }
      $.result = R.copy($.db.query(("SELECT pid FROM " + R.str($.tablepre) + "players WHERE type=0 AND hp>0 AND pgroup=3 ORDER BY pid")));
      _loop1: while (R.bool(($.row = R.copy($.db.fetch_array($.result))))) {
        c.tick();
        $.is_current = (R.bool($.current) && R.bool(R.eq(R.int(R.at($.current, "pid")), R.int(R.at($.row, "pid")), true)));
        if (R.bool($.is_current)) {
          R.alias(R.slot($, "person"), R.slot($, "current"));
        } else {
          $.person = R.copy(c.f.fetch_playerdata_by_pid(R.at($.row, "pid")));
        }
        if (R.bool(!R.bool($.person))) {
          continue _loop1;
        }
        if (R.bool((R.bool($.is_current) && R.bool(c.f.function_exists("race_ai_sync_master"))))) {
          c.f.race_ai_sync_master(R.slot($, "person"));
        }
        $.oldlog = R.copy($.log);
        c.f.dissociation_timeout(R.slot($, "person"));
        if (R.bool(!R.bool($.is_current))) {
          $.log = R.copy($.oldlog);
        }
        R.remove($, "person");
      }
      return null;
    } finally { R.release($); }
  });
  c.declare("dissociation_timeout", function rule_dissociation_timeout(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data"], [0]);
    try {
      R.alias(R.slot($, "now"), R.slot(c.globals, "now"));
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
      R.alias(R.slot($, "tablepre"), R.slot(c.globals, "tablepre"));
      if (R.bool((R.bool((R.bool(!R.bool(c.f.dissociation_active($.data))) || R.bool((R.cmp(R.at($.data, "hp"), 0) <= 0)))) || R.bool((R.cmp($.now, R.int(R.at(R.at($.data, "clbpara"), "dissociation_deadline"))) < 0))))) {
        return false;
      }
      R.modify(R.slot($, "log"), ".", "75 ⟪019779⟫<br>");
      if (R.bool((R.bool((R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.data, "clbpara", true), "ex_lock")))) && R.bool(c.f.erc_config("omicron_taunt", true)))) && R.bool($.db.result($.db.query(("SELECT COUNT(*) FROM " + R.str($.tablepre) + "players WHERE type=41 AND name='⟦n00091⟧' AND hp>0 AND pgroup=3")), 0))))) {
        R.child(R.child(R.slot($, "data"), "clbpara"), "dissociation_taunt").value = 1;
        R.modify(R.slot($, "log"), ".", "⟪012648⟫<br>");
      }
      c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/state.func.php")), $, true, false);
      c.f.death("dissociation_timeout", "", 0, "", R.slot($, "data"));
      return true;
      return null;
    } finally { R.release($); }
  });
  c.declare("dissociation_enter", function rule_dissociation_enter(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data","itmn"], [0]);
    try {
      R.alias(R.slot($, "gamevars"), R.slot(c.globals, "gamevars"));
      R.alias(R.slot($, "now"), R.slot(c.globals, "now"));
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      if (R.bool(!R.bool(c.f.ending_routes_enabled()))) {
        return false;
      }
      if (R.bool(c.f.dissociation_active($.data))) {
        R.modify(R.slot($, "log"), ".", "⟪019780⟫<br>");
        return true;
      }
      $.s = R.copy((R.lookup(R.lookup($.data, "clbpara", true), "sendo", true) ?? R.record()));
      $.flags = R.copy((R.lookup($.s, "gentle", true) ?? R.record()));
      if (R.bool((R.bool((R.cmp(c.f.count((R.lookup($.s, "done", true) ?? R.record())), 7) < 0)) || R.bool((R.cmp(c.f.count($.flags), 4) < 0))))) {
        R.modify(R.slot($, "log"), ".", "⟪019781⟫<br>");
        return true;
      }
      $.route = R.copy((R.bool(R.eq(c.f.count($.flags), 7, true)) ? "true" : "phantom"));
      if (R.bool((R.bool(R.eq($.route, "true", true)) && R.bool((R.cmp(c.f.wheelchair_penalty_count($.data), 0) > 0))))) {
        $.route = "phantom";
        R.modify(R.slot($,"log"),".",event("protocolRedirect",{route:"⟪u00509⟫"})+"<br>");
      }
      if (R.bool(!R.bool(!R.bool(R.lookup(R.lookup(R.lookup($.gamevars, "dissociation", true), $.route, true), "collapsed"))))) {
        R.modify(R.slot($, "log"), ".", "⟪019784⟫<br>");
        return true;
      }
      if (R.bool(!R.bool(R.lookup(R.lookup($.gamevars, "dissociation", true), $.route)))) {
        c.f.dissociation_start($.route);
      }
      if (R.bool(!R.bool(!R.bool(R.lookup(R.lookup(R.lookup($.data, "clbpara", true), "platform", true), "active"))))) {
        c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/item.platform.php")), $, true, false);
        c.f.restoreplayeroriginaldata(R.slot($, "data"));
      }
      $.deadline = R.add($.now, R.int(c.f.erc_config("duration", 4500)));
      if (R.bool((R.bool(c.f.function_exists("race_ai_enter_city")) && R.bool(R.eq(R.int(R.at($.data, "race")), 5, true))))) {
        c.f.race_ai_enter_city(R.slot($, "data"), $.route, $.deadline);
      } else {
        c.f.dissociation_strip(R.slot($, "data"), $.route, $.deadline);
      }
      c.f.addnews($.now, "dissociation_enter", R.at($.data, "name"), $.route);
      if (R.bool(R.eq($.route, "true", true))) {
        R.modify(R.slot($, "log"), ".", "⟪026152⟫<br><span class=\"linen\">⟪019785⟫</span><br><span class=\"red\">⟪019786⟫</span><br>");
      } else {
        R.modify(R.slot($, "log"), ".", "⟪019790⟫<br><span class=\"yellow\">⟪019788⟫</span><br>⟪019789⟫<br>");
      }
      c.f.save_gameinfo();
      return true;
      return null;
    } finally { R.release($); }
  });
  c.declare("dissociation_strip", function rule_dissociation_strip(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data","route","deadline"], [0]);
    try {
      R.alias(R.slot($, "nosta"), R.slot(c.globals, "nosta"));
      c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/item.platform.php")), $, true, false);
      if (R.bool(!R.bool(!R.bool(R.lookup(R.lookup(R.lookup($.data, "clbpara", true), "platform", true), "active"))))) {
        c.f.restoreplayeroriginaldata(R.slot($, "data"));
      }
      const _loop2Source = R.list(["wep", "wep2", "arb", "arh", "ara", "arf", "art"]);
      _loop2: for (const _loop2Key of R.keys(_loop2Source)) {
        c.tick();
        $.slot = R.copy(_loop2Source[_loop2Key]);
        if (R.bool((R.bool((R.bool(R.eq($.slot, "arb", true)) && R.bool(R.eq(R.int(R.at($.data, "race")), 2, true)))) && R.bool(R.eq(c.objects.position(R.at($.data, "arb"), "fairyWings"), 0, true))))) {
          continue _loop2;
        }
        const _loop3Source = R.list(["", "k", "e", "s", "sk", "para"]);
        _loop3: for (const _loop3Key of R.keys(_loop3Source)) {
          c.tick();
          $.suffix = R.copy(_loop3Source[_loop3Key]);
          R.child(R.slot($, "data"), (R.str($.slot) + R.str($.suffix))).value = R.copy((R.bool(c.f.in_array($.suffix, R.list(["e", "s"]))) ? 0 : ""));
        }
      }
      _loop4: for (($.i = 0); R.bool(((R.cmp($.i, 6) <= 0))); R.increment(R.slot($, "i"), 1, true)) {
        c.tick();
        const _loop5Source = R.list(["itm", "itmk", "itme", "itms", "itmsk", "itmpara"]);
        _loop5: for (const _loop5Key of R.keys(_loop5Source)) {
          c.tick();
          $.key = R.copy(_loop5Source[_loop5Key]);
          R.child(R.slot($, "data"), (R.str($.key) + R.str($.i))).value = R.copy((R.bool(c.f.in_array($.key, R.list(["itme", "itms"]))) ? 0 : ""));
        }
      }
      R.child(R.slot($, "data"), "pgroup").value = 3;
      R.child(R.slot($, "data"), "pls").value = 120;
      R.child(R.slot($, "data"), "bid").value = 0;
      R.child(R.slot($, "data"), "action").value = "";
      R.remove(R.at($.data, "clbpara"), "smeo");
      R.remove(R.at($.data, "clbpara"), "enemy");
      R.remove(R.at($.data, "clbpara"), "animal_debuff");
      R.child(R.child(R.slot($, "data"), "clbpara"), "dissociation_deadline").value = R.int($.deadline);
      R.child(R.child(R.slot($, "data"), "clbpara"), "dissociation_route").value = R.copy($.route);
      if (R.bool(R.eq($.route, "true", true))) {
        R.child(R.slot($, "data"), "horizon").value = 2;
        R.child(R.child(R.slot($, "data"), "clbpara"), "ex_lock").value = 1;
      }
      $.skills = R.record();
      const _loop6Source = R.list(["p", "k", "g", "c", "d", "f"]);
      _loop6: for (const _loop6Key of R.keys(_loop6Source)) {
        c.tick();
        $.k = R.copy(_loop6Source[_loop6Key]);
        R.child(R.slot($, "skills"), $.k).value = R.int(R.at($.data, (R.str("w") + R.str($.k))));
      }
      c.f.arsort(R.slot($, "skills"));
      $.kind = R.copy(c.f.key($.skills));
      $.names = R.dict(["p", "⟦i03279⟧", "k", "⟦i03280⟧", "g", "⟦i03281⟧", "c", "⟦i03282⟧", "d", "⟦i03283⟧", "f", "⟦i03284⟧"]);
      R.child(R.slot($, "data"), "wep").value = R.at($.names, $.kind);
      R.child(R.slot($, "data"), "wepk").value = (R.str("W") + R.str(c.f.strtoupper($.kind)));
      R.child(R.slot($, "data"), "wepe").value = 1200;
      R.child(R.slot($, "data"), "weps").value = R.copy((R.bool(R.eq($.kind, "g", true)) ? 60 : 300));
      R.child(R.slot($, "data"), "wepsk").value = "n";
      R.child(R.slot($, "data"), "weppara").value = R.dict(["dissociation_growth", 1, "growth_skill", R.copy($.kind), "growth_value", R.copy(R.at($.skills, $.kind))]);
      const _loop7Source = R.dict(["arb", "⟦i02636⟧", "arh", "⟦i02637⟧", "ara", "⟦i02638⟧", "arf", "⟦i02089⟧"]);
      _loop7: for (const _loop7Key of R.keys(_loop7Source)) {
        c.tick();
        $.slot = _loop7Key;
        $.name = R.copy(_loop7Source[_loop7Key]);
        if (R.bool((R.bool(R.eq($.slot, "arb", true)) && R.bool(R.eq(R.int(R.at($.data, "race")), 2, true))))) {
          continue _loop7;
        }
        R.child(R.slot($, "data"), $.slot).value = R.copy($.name);
        R.child(R.slot($, "data"), (R.str($.slot) + R.str("k"))).value = (R.str("D") + R.str(c.f.strtoupper(c.f.substr($.slot, 2))));
        R.child(R.slot($, "data"), (R.str($.slot) + R.str("e"))).value = 400;
        R.child(R.slot($, "data"), (R.str($.slot) + R.str("s"))).value = 150;
        R.child(R.slot($, "data"), (R.str($.slot) + R.str("sk"))).value = "";
      }
      c.f.ending_routes_give(R.slot($, "data"), R.dict(["itm", "⟦i00437⟧", "itmk", "HB", "itme", 5000, "itms", 5]));
      c.f.ending_routes_give(R.slot($, "data"), R.dict(["itm", "⟦i02077⟧", "itmk", "Y", "itme", 1, "itms", 2]));
      if (R.bool(R.eq($.kind, "g", true))) {
        c.f.ending_routes_give(R.slot($, "data"), R.dict(["itm", "⟦i02090⟧", "itmk", "GB", "itme", 1, "itms", 120]));
      }
      return null;
    } finally { R.release($); }
  });
  c.declare("dissociation_spawn", function rule_dissociation_spawn(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["type","sub","route","place"]);
    return c.f.addnpc($.type, $.sub, 1, 0, R.dict([
      "pgroup", 3,
      "pls", R.copy($.place),
      "horizon", R.copy((R.bool(R.eq($.route, "true", true)) ? 2 : 0)),
      "clbpara", R.dict(["dissociation_route", R.copy($.route), "er_sub", R.copy($.sub)])
    ]));
    return null;
  });
  c.declare("dissociation_start", function rule_dissociation_start(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["route"]);
    try {
      R.alias(R.slot($, "gamevars"), R.slot(c.globals, "gamevars"));
      R.alias(R.slot($, "now"), R.slot(c.globals, "now"));
      R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
      R.alias(R.slot($, "tablepre"), R.slot(c.globals, "tablepre"));
      R.child(R.child(R.slot($, "gamevars"), "dissociation"), $.route).value = R.dict(["stage", 0, "stage_at", R.copy($.now), "dead", R.record()]);
      if (R.bool(R.eq($.route, "phantom", true))) {
        $.draw = R.copy(c.f.range(0, 6));
        c.f.shuffle(R.slot($, "draw"));
        $.draw = R.copy(c.f.array_slice($.draw, 0, 4));
        R.child(R.child(R.child(R.slot($, "gamevars"), "dissociation"), $.route), "animals").value = R.copy($.draw);
        const _loop8Source = $.draw;
        _loop8: for (const _loop8Key of R.keys(_loop8Source)) {
          c.tick();
          $.i = _loop8Key;
          $.sub = R.copy(_loop8Source[_loop8Key]);
          c.f.dissociation_spawn(37, $.sub, $.route, R.add(121, $.i));
        }
        c.f.dissociation_spawn(35, 0, $.route, 128);
        c.f.dissociation_spawn(35, 1, $.route, 128);
      } else {
        c.f.dissociation_spawn(40, 0, $.route, 121);
      }
      if (R.bool(!R.bool(R.lookup($.gamevars, "dissociation_supplies")))) {
        R.child(R.slot($, "gamevars"), "dissociation_supplies").value = 1;
        const _loop9Source = c.f.range(120, 129);
        _loop9: for (const _loop9Key of R.keys(_loop9Source)) {
          c.tick();
          $.place = R.copy(_loop9Source[_loop9Key]);
          const _loop10Source = R.list([R.list(["⟦i02087⟧", "HB", 5000, 3, ""]), R.list(["⟦i02639⟧", "WD", 2000, 20, "u"]), R.list(["⟦i02640⟧", "WB", 1800, 100, "N"]), R.list(["⟦i02077⟧", "Y", 1, 1, ""])]);
          _loop10: for (const _loop10Key of R.keys(_loop10Source)) {
            c.tick();
            $.item = R.copy(_loop10Source[_loop10Key]);
            $.db.array_insert((R.str($.tablepre) + R.str("mapitem")), R.dict([
              "pls", R.copy($.place),
              "itm", R.copy(R.at($.item, 0)),
              "itmk", R.copy(R.at($.item, 1)),
              "itme", R.copy(R.at($.item, 2)),
              "itms", R.copy(R.at($.item, 3)),
              "itmsk", R.copy(R.at($.item, 4)),
              "itmpara", ""
            ]));
          }
        }
      }
      return null;
    } finally { R.release($); }
  });
  c.declare("dissociation_npc_dead", function rule_dissociation_npc_dead(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["victim","killer"], [0,1]);
    try {
      R.alias(R.slot($, "gamevars"), R.slot(c.globals, "gamevars"));
      R.alias(R.slot($, "now"), R.slot(c.globals, "now"));
      R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
      R.alias(R.slot($, "tablepre"), R.slot(c.globals, "tablepre"));
      $.route = R.copy((R.lookup(R.lookup($.victim, "clbpara", true), "dissociation_route", true) ?? ""));
      if (R.bool((R.bool(!R.bool($.route)) || R.bool(!R.bool(R.lookup(R.lookup($.gamevars, "dissociation", true), $.route)))))) {
        return null;
      }
      R.alias(R.slot($, "s"), R.child(R.child(R.slot($, "gamevars"), "dissociation"), $.route));
      $.pid = R.int(R.at($.victim, "pid"));
      if (R.bool((R.lookup(R.lookup($.s, "dead", true), $.pid) != null))) {
        return null;
      }
      R.child(R.child(R.slot($, "s"), "dead"), $.pid).value = 1;
      $.type = R.int(R.at($.victim, "type"));
      if (R.bool((R.bool(R.eq($.route, "phantom", true)) && R.bool(R.eq($.type, 35, true))))) {
        if (R.bool(!R.bool($.db.result($.db.query(("SELECT COUNT(*) FROM " + R.str($.tablepre) + "players WHERE type=35 AND hp>0 AND pid<>" + R.str($.pid))), 0)))) {
          R.child(R.slot($, "s"), "collapsed").value = 1;
        }
        return null;
      }
      if (R.bool(!R.eq($.route, "true", true))) {
        return null;
      }
      if (R.bool((R.bool(R.eq($.type, 40, true)) || R.bool((R.bool(R.eq($.type, 12, true)) && R.bool(R.eq(R.at($.victim, "name"), "⟦n00094⟧", true))))))) {
        $.stage = R.int(R.at($.s, "stage"));
        R.child(R.slot($, "s"), "stage").value = R.add($.stage, 1);
        $.elapsed = R.copy(c.f.max(0, (R.num($.now) - R.num(R.at($.s, "stage_at")))));
        $.target = R.int(c.f.erc_config("stage_time_target", 900));
        $.extra = R.int(c.f.floor((R.num(c.f.max(0, (R.num($.target) - R.num($.elapsed)))) * R.num(c.f.erc_config("stage_time_ratio", .5)))));
        if (R.bool(R.eq(c.f.erc_config("stage_time_direction", "fast"), "slow", true))) {
          $.extra = (-R.num(R.int(c.f.floor((R.num(c.f.max(0, (R.num($.elapsed) - R.num($.target)))) * R.num(c.f.erc_config("stage_time_ratio", .5)))))));
        }
        if (R.bool($.extra)) {
          $.rows = R.copy($.db.query(("SELECT pid FROM " + R.str($.tablepre) + "players WHERE type=0 AND hp>0 AND pgroup=3 AND horizon=2")));
          _loop11: while (R.bool(($.row = R.copy($.db.fetch_array($.rows))))) {
            c.tick();
            if (R.bool(R.eq(R.int(R.at($.row, "pid")), R.int(R.at($.killer, "pid")), true))) {
              R.alias(R.slot($, "p"), R.slot($, "killer"));
            } else if (R.bool((R.bool((R.lookup(R.lookup(c.globals, "pdata", true), "pid") != null)) && R.bool(R.eq(R.int(R.at($.row, "pid")), R.int(R.at(R.at(c.globals, "pdata"), "pid")), true))))) {
              R.alias(R.slot($, "p"), R.child(R.temp(c.globals), "pdata"));
            } else {
              $.p = R.copy(c.f.fetch_playerdata_by_pid(R.at($.row, "pid")));
            }
            if (R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.p, "clbpara", true), "dissociation_deadline"))))) {
              R.modify(R.child(R.child(R.slot($, "p"), "clbpara"), "dissociation_deadline"), "+", $.extra);
            }
            c.f.player_save($.p);
            R.remove($, "p");
          }
        }
        R.child(R.slot($, "s"), "stage_at").value = R.copy($.now);
        $.extra_msg = R.cmp($.extra,0)>0 ? event("anchorWin",{anchor:"⟪u00618⟫",amount:'<span class="lime">'+R.str($.extra)+'</span>'}) : R.cmp($.extra,0)<0 ? event("anchorLoss",{anchor:"⟪u00618⟫",amount:'<span class="red">'+R.str(c.f.abs($.extra))+'</span>'}) : event("anchorSame",{anchor:"⟪u00618⟫"});
        if (R.bool((R.cmp($.stage, 2) < 0))) {
          $.next_pls = R.add(122, $.stage);
          $.next_name = R.copy((R.bool(R.eq($.stage, 0, true)) ? "⟦n00088⟧" : "⟦n00089⟧"));
          $.next_pls_name = R.copy((R.lookup(R.lookup(R.lookup(c.globals, "hplsinfo", true), 3, true), $.next_pls, true) ?? (R.bool(R.eq($.stage, 0, true)) ? "⟪005311⟫" : "⟪005312⟫")));
          c.f.dissociation_spawn(40, R.add($.stage, 1), "true", $.next_pls);
          R.modify(R.child(R.temp(c.globals),"log"),".",'<span class="yellow">'+R.str(event("echoFade",{who:R.at($.victim,"name"),bonus:$.extra_msg})+"<br>"+event("echoMove",{who:$.next_name,place:$.next_pls_name}))+'</span>'+"<br>");
          c.f.addnews($.now, "dissociation_p1", R.at($.killer, "name"), R.at($.victim, "name"), $.next_pls_name, $.extra);
        } else if (R.bool(R.eq($.stage, 2, true))) {
          $.next_pls_name = R.copy((R.lookup(R.lookup(R.lookup(c.globals, "hplsinfo", true), 3, true), 124, true) ?? "⟪005313⟫"));
          c.f.dissociation_spawn(12, 0, "true", 124);
          R.modify(R.child(R.temp(c.globals),"log"),".",'<span class="yellow">'+R.str(event("echoBlade",{who:R.at($.victim,"name"),bonus:$.extra_msg})+"<br>"+event("echoRift",{place:$.next_pls_name,who:"⟦n00024⟧"}))+'</span>'+"<br>");
          c.f.addnews($.now, "dissociation_p1", R.at($.killer, "name"), R.at($.victim, "name"), $.next_pls_name, $.extra);
        } else if (R.bool(R.eq($.stage, 3, true))) {
          _loop12: for (($.i = 0); R.bool(((R.cmp($.i, 8) < 0))); R.increment(R.slot($, "i"), 1, true)) {
            c.tick();
            c.f.dissociation_spawn(39, $.i, "true", R.add(120, $.i));
          }
          R.modify(R.child(R.temp(c.globals),"log"),".",'<span class="red">'+R.str(event("echoStage",{who:"⟦n00094⟧",bonus:$.extra_msg})+"<br>"+"⟪019812⟫")+'</span>'+"<br>");
          c.f.addnews($.now, "retro_jiaotou");
        }
      } else if (R.bool((R.bool(R.eq($.type, 39, true)) && R.bool(!R.bool(R.lookup($.s, "pillars")))))) {
        if (R.bool(!R.bool($.db.result($.db.query(("SELECT COUNT(*) FROM " + R.str($.tablepre) + "players WHERE type=39 AND hp>0 AND pid<>" + R.str($.pid))), 0)))) {
          R.child(R.slot($, "s"), "pillars").value = 1;
          c.f.dissociation_spawn(41, 0, "true", 128);
          c.f.dissociation_spawn(41, 1, "true", 129);
          c.f.addnews($.now, "dissociation_final");
        }
      } else if (R.bool(R.eq($.type, 41, true))) {
        if (R.bool(!R.bool($.db.result($.db.query(("SELECT COUNT(*) FROM " + R.str($.tablepre) + "players WHERE type=41 AND hp>0 AND pid<>" + R.str($.pid))), 0)))) {
          R.child(R.slot($, "s"), "collapsed").value = 1;
        }
      }
      return null;
    } finally { R.release($); }
  });
  c.declare("dissociation_item", function rule_dissociation_item(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data","itmn"], [0]);
    try {
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      if (R.bool(!R.bool(c.f.ending_routes_enabled()))) {
        return false;
      }
      $.name = R.copy(R.at($.data, (R.str("itm") + R.str($.itmn))));
      if (R.bool(R.eq($.name, "⟦i02095⟧", true))) {
        if (R.bool((R.bool(!R.bool(R.lookup($.data, "weps"))) || R.bool(R.eq(R.at($.data, "wepk"), "WN", true))))) {
          R.modify(R.slot($, "log"), ".", "⟪019813⟫<br>");
          return true;
        }
        R.modify(R.child(R.slot($, "data"), "wepe"), "+", 1000);
        if (R.bool((R.cmp(R.increment(R.child(R.slot($, "data"), (R.str("itms") + R.str($.itmn))), -1, false), 0) <= 0))) {
          c.f.destory_single_item(R.slot($, "data"), $.itmn);
        }
        R.modify(R.slot($, "log"), ".", "⟪019814⟫1000⟪001062⟫<br>");
        return true;
      }
      if (R.bool(R.eq($.name, "⟦i02254⟧", true))) {
        return c.f.dissociation_enter(R.slot($, "data"), $.itmn);
      }
      if (R.bool(c.f.in_array($.name, R.list(["⟦i02077⟧", "⟦i02078⟧", "⟦i00797⟧", "⟦i02079⟧"]), true))) {
        if (R.bool((R.bool(R.eq($.name, "⟦i00797⟧", true)) && R.bool(R.eq(R.at($.data, (R.str("itmk") + R.str($.itmn))), "Cw", true))))) {
          return false;
        }
        if (R.bool(R.eq($.name, "⟦i00797⟧", true))) {
          $.cured = R.copy(c.f.severe_cure(R.slot($, "data"), R.list(["nightmare"])));
        } else if (R.bool(R.eq($.name, "⟦i02079⟧", true))) {
          $.cured = R.copy(c.f.severe_cure(R.slot($, "data"), R.list(["frenzy"])));
        } else {
          $.cured = R.copy(c.f.severe_cleanse(R.slot($, "data")));
        }
        if (R.bool((R.cmp(R.increment(R.child(R.slot($, "data"), (R.str("itms") + R.str($.itmn))), -1, false), 0) <= 0))) {
          c.f.destory_single_item(R.slot($, "data"), $.itmn);
        }
        if (R.bool($.cured)) {
          if (R.bool(R.eq($.name, "⟦i02078⟧", true))) {
            R.modify(R.slot($, "log"), ".", "⟪019815⟫<br>");
          } else if (R.bool(R.eq($.name, "⟦i02077⟧", true))) {
            R.modify(R.slot($, "log"), ".", "⟪019816⟫<br>");
          } else {
            R.modify(R.slot($, "log"), ".", "⟪019817⟫<br>");
          }
          if (R.bool(c.f.function_exists("daily_bingo_event"))) {
            c.f.daily_bingo_event(R.slot($, "data"), 702);
          }
        } else if (R.bool((R.bool(R.eq($.name, "⟦i02079⟧", true)) && R.bool(c.f.severe_curse($.data, "beast"))))) {
          R.modify(R.slot($, "log"), ".", "⟪019818⟫<br>");
        } else {
          R.modify(R.slot($, "log"), ".", "⟪019819⟫<br>");
        }
        return true;
      }
      return false;
      return null;
    } finally { R.release($); }
  });
  c.declare("dissociation_rest_bonus", function rule_dissociation_rest_bonus(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data","elapsed"]);
    try {
      R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
      R.alias(R.slot($, "tablepre"), R.slot(c.globals, "tablepre"));
      R.alias(R.slot($, "now"), R.slot(c.globals, "now"));
      if (R.bool((R.bool((R.bool(!R.bool(c.f.dissociation_active($.data))) || R.bool(!R.eq(R.int(R.at($.data, "horizon")), 2, true)))) || R.bool((R.cmp($.elapsed, 0) <= 0))))) {
        return 0;
      }
      $.pid = R.int(R.at($.data, "pid"));
      $.place = R.int(R.at($.data, "pls"));
      $.peers = R.copy($.db.query(("SELECT endtime FROM " + R.str($.tablepre) + "players WHERE type=0 AND hp>0 AND pid<>" + R.str($.pid) + " AND pgroup=3 AND pls=" + R.str($.place) + " AND horizon=2 AND state IN (1,2,3)")));
      $.shared = 0;
      _loop13: while (R.bool(($.peer = R.copy($.db.fetch_array($.peers))))) {
        c.tick();
        $.shared = R.copy(c.f.max($.shared, c.f.min($.elapsed, c.f.max(0, (R.num($.now) - R.num(R.int(R.at($.peer, "endtime"))))))));
      }
      return (R.num($.shared) * R.num((R.num(c.f.erc_config("ex_rest_bonus", 1.5)) - R.num(1))));
      return null;
    } finally { R.release($); }
  });
  c.declare("dissociation_growth", function rule_dissociation_growth(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data"], [0]);
    try {
      if (R.bool((R.bool(!R.bool(c.f.ending_routes_enabled())) || R.bool(!R.bool(R.lookup($.data, "weps")))))) {
        return null;
      }
      $.p = R.copy(c.f.get_itmpara(R.at($.data, "weppara")));
      if (R.bool(!R.bool(R.lookup($.p, "dissociation_growth")))) {
        return null;
      }
      $.key = (R.str("w") + R.str((R.lookup($.p, "growth_skill", true) ?? "p")));
      $.current = R.int((R.lookup($.data, $.key, true) ?? 0));
      if (R.bool((R.cmp($.current, R.int(R.at($.p, "growth_value"))) > 0))) {
        R.modify(R.child(R.slot($, "data"), "wepe"), "+", (R.num(2) * R.num((R.num($.current) - R.num(R.int(R.at($.p, "growth_value")))))));
        R.child(R.slot($, "p"), "growth_value").value = R.copy($.current);
        R.child(R.slot($, "data"), "weppara").value = R.copy($.p);
      }
      return null;
    } finally { R.release($); }
  });
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  return 1;
}
