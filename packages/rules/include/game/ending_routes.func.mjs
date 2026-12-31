import {event} from "../../../engine/events.mjs"
// BUFFALO · include/game/ending_routes.func.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  c.declare("ending_routes_enabled", function rule_ending_routes_enabled(..._args) {
    const $ = R.bindArgs(R.scope(), _args, []);
    try {
      R.alias(R.slot($, "ending_routes_v2"), R.slot(c.globals, "ending_routes_v2"));
      R.alias(R.slot($, "club_skills"), R.slot(c.globals, "club_skills"));
      R.alias(R.slot($, "current_ruleset_config"), R.slot(c.globals, "current_ruleset_config"));
      if (R.bool((R.bool(!R.bool($.ending_routes_v2)) || R.bool((R.bool(($.club_skills != null)) && R.bool(!R.bool($.club_skills))))))) {
        return false;
      }
      if (R.bool((R.bool($.current_ruleset_config) && R.bool((R.bool(!R.bool(R.lookup($.current_ruleset_config, "ending_routes_v2"))) || R.bool(!R.bool(R.lookup($.current_ruleset_config, "club_skills")))))))) {
        return false;
      }
      return true;
      return null;
    } finally { R.release($); }
  });
  c.declare("ending_routes_jiaotou_tracking", function rule_ending_routes_jiaotou_tracking(..._args) {
    const $ = R.bindArgs(R.scope(), _args, []);
    try {
      R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
      R.alias(R.slot($, "tablepre"), R.slot(c.globals, "tablepre"));
      R.alias(R.slot($, "gamevars"), R.slot(c.globals, "gamevars"));
      if (R.bool((R.bool((R.bool(!R.bool(c.f.ending_routes_enabled())) || R.bool(!R.bool(R.lookup($.gamevars, "jiaotou_challenge"))))) || R.bool(!R.bool(!R.bool(R.lookup($.gamevars, "jiaotou_final"))))))) {
        return R.record();
      }
      $.targets = R.record();
      $.result = R.copy($.db.query(("SELECT name,hp,pgroup,pls FROM " + R.str($.tablepre) + "players WHERE type=34 AND name<>'⟦n00084⟧' ORDER BY pid")));
      _loop1: while (R.bool(($.npc = R.copy($.db.fetch_array($.result))))) {
        c.tick();
        R.child(R.slot($, "targets"), R.at($.npc, "name")).value = R.copy((R.bool((R.cmp(R.at($.npc, "hp"), 0) > 0)) ? c.f.erc_place_name($.npc, R.at($.npc, "pls")) : null));
      }
      return $.targets;
      return null;
    } finally { R.release($); }
  });
  c.declare("ending_routes_give", function rule_ending_routes_give(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data","item"], [0]);
    try {
      R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
      R.alias(R.slot($, "tablepre"), R.slot(c.globals, "tablepre"));
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      R.modify(R.slot($, "item"), "+", R.dict(["itme", 1, "itms", 1, "itmsk", "", "itmpara", R.record()]));
      _loop2: for (($.i = 1); R.bool(((R.cmp($.i, 6) <= 0))); R.increment(R.slot($, "i"), 1, true)) {
        c.tick();
        if (R.bool(!R.bool(R.lookup($.data, (R.str("itms") + R.str($.i)))))) {
          const _loop3Source = R.list(["itm", "itmk", "itme", "itms", "itmsk", "itmpara"]);
          _loop3: for (const _loop3Key of R.keys(_loop3Source)) {
            c.tick();
            $.key = R.copy(_loop3Source[_loop3Key]);
            R.child(R.slot($, "data"), (R.str($.key) + R.str($.i))).value = R.copy(R.at($.item, $.key));
          }
          return $.i;
        }
      }
      R.child(R.slot($, "item"), "pls").value = R.int(R.at($.data, "pls"));
      R.child(R.slot($, "item"), "itmpara").value = R.copy((R.bool(c.f.is_array(R.at($.item, "itmpara"))) ? c.f.json_encode(R.at($.item, "itmpara"), c.constant("JSON_UNESCAPED_UNICODE")) : R.at($.item, "itmpara")));
      $.db.array_insert((R.str($.tablepre) + R.str("mapitem")), $.item);
      R.modify(R.slot($,"log"),".",event("platformDropped",{item:'<span class="yellow">'+R.str(R.at($.item,"itm"))+'</span>'})+"<br>");
      return 0;
      return null;
    } finally { R.release($); }
  });
  c.declare("ending_routes_npc_dead", function rule_ending_routes_npc_dead(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["victim","killer"], [0,1]);
    try {
      R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
      R.alias(R.slot($, "tablepre"), R.slot(c.globals, "tablepre"));
      R.alias(R.slot($, "gamevars"), R.slot(c.globals, "gamevars"));
      R.alias(R.slot($, "now"), R.slot(c.globals, "now"));
      if (R.bool(!R.bool(c.f.ending_routes_enabled()))) {
        return null;
      }
      c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/quest_sendo.func.php")), $, true, false);
      c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/dissociation.func.php")), $, true, false);
      c.f.sendo_npc_dead(R.slot($, "victim"), R.slot($, "killer"));
      $.type = R.int(R.at($.victim, "type"));
      $.pid = R.int(R.at($.victim, "pid"));
      if (R.bool((R.bool(R.eq($.type, 34, true)) && R.bool(R.eq(R.at($.victim, "name"), "⟦n00084⟧", true))))) {
        return null;
      }
      if (R.bool((R.bool(R.eq($.type, 34, true)) && R.bool(R.eq(R.at($.victim, "name"), "⟦n00219⟧", true))))) {
        $.db.query(("DELETE FROM " + R.str($.tablepre) + "players WHERE type=34 AND name='⟦n00084⟧'"));
      }
      if (R.bool((R.bool((R.bool(R.eq($.type, 34, true)) && R.bool(!R.bool(R.lookup($.gamevars, "jiaotou_final"))))) && R.bool(!R.bool(!R.bool(R.lookup($.gamevars, "jiaotou_challenge"))))))) {
        $.alive = R.copy($.db.result($.db.query(("SELECT COUNT(*) FROM " + R.str($.tablepre) + "players WHERE type=34 AND name<>'⟦n00084⟧' AND hp>0 AND pid<>" + R.str($.pid))), 0));
        if (R.bool(!R.bool($.alive))) {
          R.child(R.slot($, "gamevars"), "jiaotou_final").value = 1;
          c.f.addnpc(19, 0, 1);
          c.f.addnpc(19, 1, 1);
          c.f.addnews($.now, "jiaotou_final");
        }
      }
      c.f.dissociation_npc_dead(R.slot($, "victim"), R.slot($, "killer"));
      c.f.save_gameinfo();
      return null;
    } finally { R.release($); }
  });
  c.declare("ending_routes_summon", function rule_ending_routes_summon(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data","itmn"], [0]);
    try {
      R.alias(R.slot($, "gamevars"), R.slot(c.globals, "gamevars"));
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      R.alias(R.slot($, "now"), R.slot(c.globals, "now"));
      if (R.bool(!R.bool(c.f.ending_routes_enabled()))) {
        return false;
      }
      $.item = R.copy(R.at($.data, (R.str("itm") + R.str($.itmn))));
      if (R.bool(!R.bool(c.f.in_array($.item, R.list(["⟦i01733⟧", "⟦i02602⟧", "⟦i01893⟧", "⟦i01735⟧"]), true)))) {
        return false;
      }
      $.key = R.copy((R.bool(c.f.in_array($.item, R.list(["⟦i01893⟧", "⟦i01735⟧"]), true)) ? "jiaotou_challenge" : "ibis_challenge"));
      if (R.bool(!R.bool(!R.bool(R.lookup($.gamevars, $.key))))) {
        R.modify(R.slot($, "log"), ".", "⟪020017⟫<br>");
        return true;
      }
      R.child(R.slot($, "gamevars"), $.key).value = 1;
      if (R.bool(R.eq($.key, "jiaotou_challenge", true))) {
        _loop4: for (($.i = 0); R.bool(((R.cmp($.i, 8) < 0))); R.increment(R.slot($, "i"), 1, true)) {
          c.tick();
          $.ids = R.copy(c.f.addnpc(34, $.i, 1));
          if (R.bool((R.bool(R.eq($.i, 4, true)) && R.bool(!R.bool(!R.bool(R.lookup($.ids, 0))))))) {
            $.shepherd = R.copy(c.f.fetch_playerdata_by_pid(R.at($.ids, 0)));
            const _loop5Source = R.list([0, 1]);
            _loop5: for (const _loop5Key of R.keys(_loop5Source)) {
              c.tick();
              $.sheep = R.copy(_loop5Source[_loop5Key]);
              c.f.addnpc(42, $.sheep, 1, 0, R.dict(["pls", R.int(R.at($.shepherd, "pls")), "pgroup", R.int(R.at($.shepherd, "pgroup"))]));
            }
          }
        }
        c.f.addnews($.now, "jiaotou_challenge", R.at($.data, "name"));
        R.modify(R.slot($, "log"), ".", "⟪020018⟫<br>");
      } else {
        _loop6: for (($.i = 3); R.bool(((R.cmp($.i, 5) <= 0))); R.increment(R.slot($, "i"), 1, true)) {
          c.tick();
          c.f.addnpc(7, $.i, 1);
        }
        c.f.addnews($.now, "secphase", R.at($.data, "name"), R.at($.data, "nick"));
        R.modify(R.slot($,"log"),".",event("ibisArrival")+"<br>");
      }
      c.f.destory_single_item(R.slot($, "data"), $.itmn, 1);
      c.f.save_gameinfo();
      return true;
      return null;
    } finally { R.release($); }
  });
  c.declare("ending_routes_legacy_enter", function rule_ending_routes_legacy_enter(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data"], [0]);
    try {
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      if (R.bool((R.bool((R.bool((R.bool((R.bool(!R.bool(c.f.ending_routes_enabled())) || R.bool(!R.eq(R.at($.data, "pgroup"), 0)))) || R.bool(!R.eq(R.at($.data, "pls"), 34)))) || R.bool(!R.eq(R.at($.data, "art"), "⟦i00402⟧", true)))) || R.bool(!R.bool(R.at($.data, "arts")))))) {
        R.modify(R.slot($, "log"), ".", "⟪020021⟫<br>");
        return null;
      }
      R.child(R.slot($, "data"), "pgroup").value = 4;
      R.child(R.slot($, "data"), "pls").value = 134;
      R.child(R.slot($, "data"), "bid").value = 0;
      R.child(R.slot($, "data"), "action").value = "";
      c.f.lost_searchmemory("all", R.slot($, "data"));
      R.modify(R.slot($, "log"), ".", "Untainted Glory ⟪020022⟫<br>");
      return null;
    } finally { R.release($); }
  });
  c.declare("ending_routes_xharmer", function rule_ending_routes_xharmer(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data","accept"], [0]);
    try {
      if (R.bool((R.bool((R.bool(!R.bool(c.f.ending_routes_enabled())) || R.bool(!R.bool(R.lookup(R.lookup($.data, "clbpara", true), "xharmer_event"))))) || R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.data, "clbpara", true), "xharmer_chosen"))))))) {
        return null;
      }
      R.child(R.child(R.slot($, "data"), "clbpara"), "xharmer_chosen").value = 1;
      if (R.bool(!R.bool($.accept))) {
        return null;
      }
      $.char = R.arithmetic(R.int((R.lookup(R.lookup($.data, "clbpara", true), "randver1", true) ?? 0)), "%", 3);
      R.child(R.child(R.slot($, "data"), "clbpara"), "xharmer_platform").value = R.dict(["char", R.copy($.char)]);
      $.npc = R.copy(c.f.get_addnpcinfo());
      $.source = R.copy(c.f.array_merge(c.f.get_npcinit(), R.at($.npc, 7), R.at(R.at(R.at($.npc, 7), "sub"), R.add($.char, 3))));
      R.child(R.slot($, "source"), "hp").value = R.copy(R.at($.source, "mhp"));
      R.child(R.slot($, "source"), "sp").value = R.copy(R.at($.source, "msp"));
      const _loop7Source = R.list(["wp", "wk", "wg", "wc", "wd", "wf"]);
      _loop7: for (const _loop7Key of R.keys(_loop7Source)) {
        c.tick();
        $.field = R.copy(_loop7Source[_loop7Key]);
        if (R.bool(!R.bool(R.lookup($.source, $.field)))) {
          R.child(R.slot($, "source"), $.field).value = R.copy(R.at($.source, "skill"));
        }
      }
      $.skills = R.list([R.list(["npc_overrainbow", "npc_7colour"]), R.list(["npc_wrelease", "npc_flying"]), R.list(["npc_mecstasy", "npc_perfectspy"])]);
      c.f.ending_routes_give(R.slot($, "data"), R.dict([
        "itm", "⟦i02641⟧",
        "itmk", "💝",
        "itmpara", R.dict([
          "IsPlatformItem", 1,
          "platformPlayerMode", "REPLAY",
          "platformPlayerData", R.copy($.source),
          "platformSkills", R.copy(R.at($.skills, $.char)),
          "platformTransformTime", R.add(40, R.arithmetic(R.int((R.lookup(R.lookup($.data, "clbpara", true), "randver2", true) ?? 0)), "%", 21)),
          "platformHideDuration", 1
        ])
      ]));
      return null;
    } finally { R.release($); }
  });
  c.declare("ending_routes_sanbu", function rule_ending_routes_sanbu(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data"], [0]);
    try {
      R.alias(R.slot($, "now"), R.slot(c.globals, "now"));
      R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
      R.alias(R.slot($, "tablepre"), R.slot(c.globals, "tablepre"));
      R.alias(R.slot($, "gamevars"), R.slot(c.globals, "gamevars"));
      R.alias(R.slot($, "aidata"), R.slot(c.globals, "aidata"));
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      if (R.bool((R.bool((R.bool((R.bool((R.bool((R.bool((R.bool(!R.bool(c.f.ending_routes_enabled())) || R.bool(!R.bool($.data)))) || R.bool(!R.bool(!R.bool(R.lookup($.data, "type")))))) || R.bool(!R.eq(R.at($.data, "pgroup"), 0)))) || R.bool((R.cmp(R.at($.data, "hp"), 0) <= 0)))) || R.bool((R.cmp((R.lookup($.gamevars, "sanbu_next", true) ?? 0), $.now) > 0)))) || R.bool((R.cmp(c.f.rand(1, 100), 20) > 0))))) {
        return false;
      }
      $.res = R.copy($.db.query(("SELECT pid FROM " + R.str($.tablepre) + "players WHERE type=34 AND hp>0")));
      _loop8: while (R.bool(($.row = R.copy($.db.fetch_array($.res))))) {
        c.tick();
        $.npc = R.copy(c.f.fetch_playerdata_by_pid(R.at($.row, "pid")));
        if (R.bool((R.bool(!R.eq((R.lookup(R.lookup($.npc, "clbpara", true), "er_sub", true) ?? (-R.num(1))), 5, true)) || R.bool(!R.eq(R.int(R.at($.npc, "horizon")), R.int(R.at($.data, "horizon")), true))))) {
          continue _loop8;
        }
        R.child(R.slot($, "npc"), "pls").value = R.copy(R.at($.data, "pls"));
        R.child(R.slot($, "npc"), "pgroup").value = R.copy(R.at($.data, "pgroup"));
        R.child(R.slot($, "gamevars"), "sanbu_next").value = R.add($.now, R.int(c.f.erc_config("sanbu_interval", 90)));
        c.f.player_save($.npc);
        c.f.save_gameinfo();
        $.aidata = R.copy($.npc);
        R.modify(R.slot($, "log"), ".", "⟪020023⟫<br>");
        return true;
      }
      return false;
      return null;
    } finally { R.release($); }
  });
  c.declare("ending_routes_feisha", function rule_ending_routes_feisha(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data"], [0]);
    try {
      R.alias(R.slot($, "now"), R.slot(c.globals, "now"));
      R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
      R.alias(R.slot($, "tablepre"), R.slot(c.globals, "tablepre"));
      R.alias(R.slot($, "gamevars"), R.slot(c.globals, "gamevars"));
      R.alias(R.slot($, "gamestate"), R.slot(c.globals, "gamestate"));
      R.alias(R.slot($, "aidata"), R.slot(c.globals, "aidata"));
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      if (R.bool((R.bool((R.bool(!R.bool(c.f.ending_routes_enabled())) || R.bool(!R.bool(R.lookup($.gamevars, "jiaotou_challenge"))))) || R.bool(!R.bool(!R.bool(R.lookup($.gamevars, "jiaotou_final"))))))) {
        return false;
      }
      if (R.bool((R.bool((R.bool((R.bool((R.bool((R.bool(!R.bool($.data)) || R.bool(R.at($.data, "type")))) || R.bool((R.cmp(R.at($.data, "hp"), 0) <= 0)))) || R.bool(!R.eq(R.at($.data, "pgroup"), 0)))) || R.bool((R.cmp($.gamestate, 50) >= 0)))) || R.bool((R.cmp(c.f.rand(1, 100), 20) > 0))))) {
        return false;
      }
      $.horizon = R.int(R.at($.data, "horizon"));
      $.row = R.copy($.db.fetch_array($.db.query(("SELECT pid FROM " + R.str($.tablepre) + "players WHERE type=34 AND name='⟦n00220⟧' AND hp>0 AND pgroup=0 AND horizon=" + R.str($.horizon) + " LIMIT 1"))));
      if (R.bool(!R.bool($.row))) {
        return false;
      }
      $.npc = R.copy(c.f.fetch_playerdata_by_pid(R.at($.row, "pid")));
      if (R.bool(!R.eq(R.int((R.lookup(R.lookup($.npc, "clbpara", true), "er_sub", true) ?? (-R.num(1)))), 7, true))) {
        return false;
      }
      if (R.bool((R.bool((R.cmp((R.lookup(R.lookup($.npc, "clbpara", true), "stealth_reveal", true) ?? 0), $.now) > 0)) || R.bool((R.cmp((R.lookup(R.lookup($.npc, "clbpara", true), "ambush_next", true) ?? 0), $.now) > 0))))) {
        return false;
      }
      R.child(R.slot($, "npc"), "pls").value = R.copy(R.at($.data, "pls"));
      R.child(R.child(R.slot($, "npc"), "clbpara"), "ambush_next").value = R.add($.now, 45);
      c.f.player_save($.npc);
      $.aidata = R.copy($.npc);
      R.child(R.slot($, "aidata"), "ai_first_strike").value = true;
      R.modify(R.slot($, "log"), ".", "⟪020024⟫<br>");
      return true;
      return null;
    } finally { R.release($); }
  });
  c.declare("ending_routes_encounter_allowed", function rule_ending_routes_encounter_allowed(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data","enemy"]);
    if (R.bool(!R.bool(c.f.ending_routes_enabled()))) {
      return true;
    }
    if (R.bool(R.eq(R.int(R.at($.enemy, "type")), 36, true))) {
      return false;
    }
    if (R.bool(!R.eq(R.int(R.at($.data, "pgroup")), R.int(R.at($.enemy, "pgroup")), true))) {
      return false;
    }
    $.p = R.copy(c.f.get_clbpara(R.at($.enemy, "clbpara")));
    if (R.bool(!R.bool(!R.bool(R.lookup($.p, "sendo_captured"))))) {
      return false;
    }
    if (R.bool((R.bool((R.bool(R.eq(R.int(R.at($.data, "pgroup")), 3, true)) && R.bool((R.cmp(R.int(R.at($.enemy, "type")), 0) > 0)))) && R.bool(!R.eq(R.int(R.at($.data, "horizon")), R.int(R.at($.enemy, "horizon")), true))))) {
      return false;
    }
    return true;
    return null;
  });
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  return 1;
}
