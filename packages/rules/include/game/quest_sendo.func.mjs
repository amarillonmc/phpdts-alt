// BUFFALO · include/game/quest_sendo.func.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  c.declare("sendo_cfg", function rule_sendo_cfg(..._args) {
    const $ = R.bindArgs(R.scope(), _args, []);
    ((_items1) => {
      $.all = R.copy(R.at(_items1, 0));
      return _items1;
    })(R.copy(c.f.get_questcfg()));
    return c.f.array_intersect_key($.all, c.f.array_flip(R.list(["QD1", "QD2", "QD3", "QD4", "QD5", "QD6", "QD7"])));
    return null;
  });
  c.declare("sendo_complete", function rule_sendo_complete(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data","qid","gentle"], [0]);
    try {
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      if (R.bool((R.bool(!R.bool(R.lookup(R.lookup($.data, "clbpara", true), "sendo"))) || R.bool(!R.bool(c.f.preg_match("/^QD[1-7]$/", $.qid)))))) {
        return null;
      }
      R.alias(R.slot($, "s"), R.child(R.child(R.slot($, "data"), "clbpara"), "sendo"));
      if (R.bool((R.cmp((R.lookup(R.lookup($.s, "reset_cycle", true), $.qid, true) ?? 0), (R.lookup(R.lookup(R.lookup(c.globals, "gamevars", true), "sendo", true), "cycle", true) ?? 1)) >= 0))) {
        return null;
      }
      if (R.bool((R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.s, "gentle", true), $.qid)))) || R.bool((R.bool(!R.bool($.gentle)) && R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.s, "done", true), $.qid))))))))) {
        return null;
      }
      R.child(R.child(R.slot($, "s"), "done"), $.qid).value = 1;
      if (R.bool($.gentle)) {
        R.child(R.child(R.slot($, "s"), "gentle"), $.qid).value = 1;
      }
      $.cfg = R.copy(c.f.sendo_cfg());
      R.modify(R.slot($, "log"), ".", (R.str((R.str((R.str((R.str("<span class=\"") + R.str((R.bool($.gentle) ? "lime" : "yellow")))) + R.str("\">"))) + R.str(R.at(R.at($.cfg, $.qid), (R.bool($.gentle) ? "gentle" : "rough"))))) + R.str("</span><br>")));
      return null;
    } finally { R.release($); }
  });
  c.declare("sendo_spawn", function rule_sendo_spawn(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["sub","qid","place","extra"]);
    if (_args.length <= 3) $.extra = R.record();
    try {
      R.alias(R.slot($, "gamevars"), R.slot(c.globals, "gamevars"));
      R.child(R.slot($, "extra"), "pls").value = R.copy($.place);
      R.child(R.slot($, "extra"), "pgroup").value = 0;
      R.child(R.slot($, "extra"), "clbpara").value = R.copy(c.f.array_merge((R.lookup($.extra, "clbpara", true) ?? R.record()), R.dict(["sendo_qid", R.copy($.qid), "sendo_cycle", R.copy(R.at(R.at($.gamevars, "sendo"), "cycle")), "er_sub", R.copy($.sub)])));
      return c.f.addnpc(38, $.sub, 1, 0, $.extra);
      return null;
    } finally { R.release($); }
  });
  c.declare("sendo_sync_hubs", function rule_sendo_sync_hubs(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["current","finish"]);
    if (_args.length <= 0) $.current = null;
    if (_args.length <= 1) $.finish = false;
    try {
      R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
      R.alias(R.slot($, "tablepre"), R.slot(c.globals, "tablepre"));
      R.alias(R.slot($, "gamevars"), R.slot(c.globals, "gamevars"));
      R.alias(R.slot($, "now"), R.slot(c.globals, "now"));
      R.alias(R.slot($, "w"), R.child(R.slot($, "gamevars"), "sendo"));
      $.needed = R.record();
      $.bait = false;
      if (R.bool(!R.bool($.finish))) {
        $.players = R.record();
        $.res = R.copy($.db.query(("SELECT pid,clbpara FROM " + R.str($.tablepre) + "players WHERE type=0 AND hp>0")));
        _loop2: while (R.bool(($.row = R.copy($.db.fetch_array($.res))))) {
          c.tick();
          if (R.bool((R.bool(!R.bool($.current)) || R.bool(!R.eq(R.int(R.at($.row, "pid")), R.int(R.at($.current, "pid")), true))))) {
            R.child(R.slot($, "players")).value = R.copy(c.f.get_clbpara(R.at($.row, "clbpara")));
          }
        }
        if (R.bool((R.bool($.current) && R.bool((R.cmp(R.at($.current, "hp"), 0) > 0))))) {
          R.child(R.slot($, "players")).value = R.copy(c.f.get_clbpara(R.at($.current, "clbpara")));
        }
        const _loop3Source = $.players;
        _loop3: for (const _loop3Key of R.keys(_loop3Source)) {
          c.tick();
          $.para = R.copy(_loop3Source[_loop3Key]);
          $.s = R.copy((R.lookup($.para, "sendo", true) ?? R.record()));
          if (R.bool(!R.bool($.s))) {
            continue _loop3;
          }
          const _loop4Source = R.list(["QD2", "QD4", "QD7"]);
          _loop4: for (const _loop4Key of R.keys(_loop4Source)) {
            c.tick();
            $.qid = R.copy(_loop4Source[_loop4Key]);
            if (R.bool((R.bool(!R.bool(R.lookup(R.lookup($.s, "done", true), $.qid))) && R.bool((R.cmp((R.lookup(R.lookup($.s, "reset_cycle", true), $.qid, true) ?? 0), R.at($.w, "cycle")) < 0))))) {
              R.child(R.slot($, "needed"), $.qid).value = true;
              if (R.bool((R.bool(R.eq($.qid, "QD4", true)) && R.bool(!R.bool(!R.bool(R.lookup($.s, "bait"))))))) {
                $.bait = true;
              }
            }
          }
        }
      }
      $.hunter_alive = false;
      if (R.bool($.bait)) {
        $.res = R.copy($.db.query(("SELECT clbpara FROM " + R.str($.tablepre) + "players WHERE type=38 AND hp>0")));
        _loop5: while (R.bool(($.row = R.copy($.db.fetch_array($.res))))) {
          c.tick();
          $.p = R.copy(c.f.get_clbpara(R.at($.row, "clbpara")));
          if (R.bool((R.bool(R.eq((R.lookup($.p, "sendo_qid", true) ?? ""), "QD4", true)) && R.bool(R.eq((R.lookup($.p, "sendo_cycle", true) ?? 0), R.at($.w, "cycle"), true))))) {
            $.hunter_alive = true;
          }
        }
      }
      $.res = R.copy($.db.query(("SELECT pid FROM " + R.str($.tablepre) + "players WHERE type=36")));
      _loop6: while (R.bool(($.row = R.copy($.db.fetch_array($.res))))) {
        c.tick();
        $.npc = R.copy(c.f.fetch_playerdata_by_pid(R.at($.row, "pid")));
        $.sub = R.int((R.lookup(R.lookup($.npc, "clbpara", true), "er_sub", true) ?? (-R.num(1))));
        $.place = 34;
        $.on_task = false;
        if (R.bool(R.eq($.sub, 1, true))) {
          R.child(R.slot($, "w"), "dante").value = R.int(R.at($.npc, "pid"));
          if (R.bool((R.bool(!R.bool(!R.bool(R.lookup($.needed, "QD2")))) && R.bool(!R.bool(R.lookup($.w, "dante_lost")))))) {
            $.place = R.copy(R.at(R.at($.w, "points"), 1));
            $.on_task = true;
          }
        } else if (R.bool((R.bool(R.eq($.sub, 3, true)) && R.bool($.hunter_alive)))) {
          $.place = R.copy(R.at(R.at($.w, "points"), 3));
          $.on_task = true;
        } else if (R.bool((R.bool((R.bool(R.eq($.sub, 6, true)) && R.bool(!R.bool(!R.bool(R.lookup($.needed, "QD7")))))) && R.bool((R.cmp($.now, R.at($.w, "bye_end")) < 0))))) {
          $.place = R.copy(R.at($.w, "bye"));
          $.on_task = true;
        }
        if (R.bool((R.bool((R.bool(R.eq(R.int(R.at($.npc, "pls")), R.int($.place), true)) && R.bool((R.cmp(R.at($.npc, "hp"), 0) > 0)))) && R.bool((R.bool($.on_task) || R.bool((R.bool(R.eq(R.int(R.at($.npc, "hp")), R.int(R.at($.npc, "mhp")), true)) && R.bool(!R.bool(R.lookup($.npc, "state")))))))))) {
          continue _loop6;
        }
        R.child(R.slot($, "npc"), "pls").value = R.copy($.place);
        R.child(R.slot($, "npc"), "pgroup").value = 0;
        R.child(R.slot($, "npc"), "bid").value = 0;
        R.child(R.slot($, "npc"), "action").value = "";
        if (R.bool(!R.bool($.on_task))) {
          R.child(R.slot($, "npc"), "hp").value = R.copy(R.at($.npc, "mhp"));
          R.child(R.slot($, "npc"), "sp").value = R.copy(R.at($.npc, "msp"));
          R.child(R.slot($, "npc"), "state").value = 0;
          R.child(R.slot($, "npc"), "pose").value = 7;
          R.child(R.slot($, "npc"), "rage").value = 0;
          R.child(R.slot($, "npc"), "inf").value = "";
        }
        c.f.player_save($.npc);
      }
      return null;
    } finally { R.release($); }
  });
  c.declare("sendo_start_cycle", function rule_sendo_start_cycle(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["current"]);
    if (_args.length <= 0) $.current = null;
    try {
      R.alias(R.slot($, "gamevars"), R.slot(c.globals, "gamevars"));
      R.alias(R.slot($, "now"), R.slot(c.globals, "now"));
      R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
      R.alias(R.slot($, "tablepre"), R.slot(c.globals, "tablepre"));
      R.alias(R.slot($, "arealist"), R.slot(c.globals, "arealist"));
      R.alias(R.slot($, "areanum"), R.slot(c.globals, "areanum"));
      R.alias(R.slot($, "areatime"), R.slot(c.globals, "areatime"));
      R.alias(R.slot($, "areaadd"), R.slot(c.globals, "areaadd"));
      $.safe = R.copy(c.f.array_values(c.f.array_diff(c.f.array_slice($.arealist, R.add($.areanum, 1)), R.list([0, 32, 33, 34]))));
      if (R.bool(!R.bool($.safe))) {
        $.safe = R.list([34]);
      }
      c.f.shuffle(R.slot($, "safe"));
      $.points = R.record();
      _loop7: for (($.i = 0); R.bool(((R.cmp($.i, 7) < 0))); R.increment(R.slot($, "i"), 1, true)) {
        c.tick();
        R.child(R.slot($, "points"), $.i).value = R.copy(R.at($.safe, R.arithmetic($.i, "%", c.f.count($.safe))));
      }
      $.cycle = R.add(1, R.int((R.lookup(R.lookup($.gamevars, "sendo", true), "cycle", true) ?? 0)));
      $.warn = R.copy(c.f.array_slice($.arealist, R.add($.areanum, 1), c.f.max(1, R.int($.areaadd))));
      $.bye = R.copy((R.bool((R.bool($.warn) && R.bool((R.cmp($.areatime, $.now) > 0)))) ? R.at($.warn, c.f.array_rand($.warn)) : R.at($.points, 6)));
      R.child(R.slot($, "gamevars"), "sendo").value = R.dict([
        "cycle", R.copy($.cycle),
        "start", R.copy($.now),
        "end", R.add($.now, 180),
        "threat_at", R.copy($.now),
        "points", R.copy($.points),
        "wave", 0,
        "geese", R.record(),
        "leader_dead", 0,
        "bye", R.copy($.bye),
        "bye_end", R.copy((R.bool((R.bool($.warn) && R.bool((R.cmp($.areatime, $.now) > 0)))) ? $.areatime : R.add($.now, 180)))
      ]);
      R.alias(R.slot($, "w"), R.child(R.slot($, "gamevars"), "sendo"));
      $.db.query(("DELETE FROM " + R.str($.tablepre) + "players WHERE type=38"));
      _loop8: for (($.i = 0); R.bool(((R.cmp($.i, 3) < 0))); R.increment(R.slot($, "i"), 1, true)) {
        c.tick();
        R.child(R.slot($, "w"), "geese").value = R.copy(c.f.array_merge(R.at($.w, "geese"), c.f.sendo_spawn(0, "QD1", R.at($.points, 0), R.dict(["name", "⟦n00240⟧", "mhp", 3000, "clbpara", R.dict(["sendo_role", "goose"])]))));
      }
      c.f.sendo_spawn(0, "QD1", R.at($.points, 0), R.dict(["name", "⟦n00241⟧", "icon", "ending_routes/type38_6.jpg", "mhp", 10000, "clbpara", R.dict(["sendo_role", "leader"])]));
      c.f.sendo_spawn(2, "QD3", R.at($.points, 2));
      c.f.sendo_spawn(3, "QD4", R.at($.points, 3), R.dict(["clbpara", R.dict(["sendo_hidden", 60])]));
      _loop9: for (($.i = 0); R.bool(((R.cmp($.i, 3) < 0))); R.increment(R.slot($, "i"), 1, true)) {
        c.tick();
        c.f.sendo_spawn(4, "QD5", R.at($.points, 4));
      }
      c.f.sendo_sync_hubs($.current);
      const _loop10Source = $.safe;
      _loop10: for (const _loop10Key of R.keys(_loop10Source)) {
        c.tick();
        $.place = R.copy(_loop10Source[_loop10Key]);
        $.db.array_insert((R.str($.tablepre) + R.str("mapitem")), R.dict(["itm", "⟦i02682⟧", "itmk", "B", "itme", 1, "itms", 1, "itmsk", "", "itmpara", "", "pls", R.copy($.place)]));
      }
      c.f.save_gameinfo();
      return null;
    } finally { R.release($); }
  });
  c.declare("sendo_tick", function rule_sendo_tick(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["current"], [0]);
    if (_args.length <= 0) $.current = null;
    try {
      R.alias(R.slot($, "gamevars"), R.slot(c.globals, "gamevars"));
      R.alias(R.slot($, "now"), R.slot(c.globals, "now"));
      R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
      R.alias(R.slot($, "tablepre"), R.slot(c.globals, "tablepre"));
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      if (R.bool((R.bool(!R.bool(c.f.ending_routes_enabled())) || R.bool(!R.bool(R.lookup($.gamevars, "sendo_open")))))) {
        return null;
      }
      if (R.bool(!R.bool(R.lookup($.gamevars, "sendo")))) {
        c.f.sendo_start_cycle($.current);
      }
      R.alias(R.slot($, "w"), R.child(R.slot($, "gamevars"), "sendo"));
      $.steps = R.copy(c.f.min(6, R.int(c.f.floor(R.arithmetic((R.num(c.f.min($.now, R.at($.w, "end"))) - R.num((R.lookup($.w, "threat_at", true) ?? $.now))), "/", 30)))));
      if (R.bool((R.cmp($.steps, 0) > 0))) {
        R.modify(R.child(R.slot($, "w"), "threat_at"), "+", (R.num(30) * R.num($.steps)));
        const _loop11Source = R.list(["QD1", "QD2"]);
        _loop11: for (const _loop11Key of R.keys(_loop11Source)) {
          c.tick();
          $.qid = R.copy(_loop11Source[_loop11Key]);
          if (R.bool((R.bool(R.eq($.qid, "QD2", true)) && R.bool(!R.bool(!R.bool(R.lookup($.w, "dante_lost"))))))) {
            continue _loop11;
          }
          $.place = R.int(R.at(R.at($.w, "points"), (R.bool(R.eq($.qid, "QD1", true)) ? 0 : 1)));
          $.targets = R.copy((R.bool(R.eq($.qid, "QD1", true)) ? R.at($.w, "geese") : R.list([R.copy(R.at($.w, "dante"))])));
          $.enemies = R.copy($.db.query(("SELECT pid FROM " + R.str($.tablepre) + "players WHERE type=38 AND hp>0 AND pls=" + R.str($.place))));
          $.pressure = 0;
          _loop12: while (R.bool(($.row = R.copy($.db.fetch_array($.enemies))))) {
            c.tick();
            $.enemy = R.copy(c.f.fetch_playerdata_by_pid(R.at($.row, "pid")));
            if (R.bool((R.bool(R.eq((R.lookup(R.lookup($.enemy, "clbpara", true), "sendo_qid", true) ?? ""), $.qid, true)) && R.bool(!R.eq((R.lookup(R.lookup($.enemy, "clbpara", true), "sendo_role", true) ?? ""), "goose", true))))) {
              R.increment(R.slot($, "pressure"), 1, true);
            }
          }
          if (R.bool($.pressure)) {
            const _loop13Source = $.targets;
            _loop13: for (const _loop13Key of R.keys(_loop13Source)) {
              c.tick();
              $.target = R.copy(_loop13Source[_loop13Key]);
              $.npc = R.copy(c.f.fetch_playerdata_by_pid($.target));
              if (R.bool((R.bool((R.bool(!R.bool($.npc)) || R.bool((R.cmp(R.at($.npc, "hp"), 0) <= 0)))) || R.bool(!R.eq(R.int(R.at($.npc, "pls")), $.place, true))))) {
                continue _loop13;
              }
              R.child(R.slot($, "npc"), "hp").value = R.copy(c.f.max(0, (R.num(R.at($.npc, "hp")) - R.num((R.num((R.num($.steps) * R.num($.pressure))) * R.num(150))))));
              if (R.bool(!R.bool(R.at($.npc, "hp")))) {
                R.child(R.slot($, "npc"), "state").value = 13;
                if (R.bool(R.eq($.qid, "QD1", true))) {
                  R.child(R.slot($, "w"), "goose_lost").value = 1;
                }
              }
              if (R.bool((R.bool(!R.bool(R.at($.npc, "hp"))) && R.bool(R.eq($.qid, "QD2", true))))) {
                R.child(R.slot($, "w"), "dante_lost").value = 1;
              }
              c.f.player_save($.npc);
            }
          }
        }
        c.f.save_gameinfo();
      }
      if (R.bool((R.cmp($.now, R.at($.w, "end")) >= 0))) {
        $.rows = R.copy($.db.query(("SELECT pid FROM " + R.str($.tablepre) + "players WHERE type=0 AND hp>0")));
        _loop14: while (R.bool(($.row = R.copy($.db.fetch_array($.rows))))) {
          c.tick();
          $.is_current = (R.bool($.current) && R.bool(R.eq(R.int(R.at($.current, "pid")), R.int(R.at($.row, "pid")), true)));
          if (R.bool($.is_current)) {
            R.alias(R.slot($, "p"), R.slot($, "current"));
          } else {
            $.p = R.copy(c.f.fetch_playerdata_by_pid(R.at($.row, "pid")));
          }
          $.oldlog = R.copy($.log);
          if (R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.p, "clbpara", true), "sendo"))))) {
            R.alias(R.slot($, "personal"), R.child(R.child(R.slot($, "p"), "clbpara"), "sendo"));
            if (R.bool(R.eq((R.lookup($.personal, "guard_cycle", true) ?? 0), R.at($.w, "cycle"), true))) {
              $.dante = R.copy(c.f.fetch_playerdata_by_pid(R.at($.w, "dante")));
              $.gentle = (R.bool((R.bool((R.bool((R.bool((R.bool((R.bool((R.bool((R.bool(!R.bool(R.lookup(R.lookup($.personal, "done", true), "QD2"))) && R.bool(!R.bool(R.lookup($.w, "dante_lost"))))) && R.bool($.dante))) && R.bool((R.cmp(R.at($.dante, "hp"), 0) > 0)))) && R.bool(R.eq(R.int(R.at($.dante, "pls")), R.int(R.at(R.at($.w, "points"), 1)), true)))) && R.bool((R.cmp((R.lookup($.personal, "guard_kills", true) ?? 0), 2) >= 0)))) && R.bool(R.eq(R.int(R.at($.p, "pgroup")), 0, true)))) && R.bool(R.eq(R.int(R.at($.p, "pls")), R.int(R.at(R.at($.w, "points"), 1)), true)))) && R.bool((R.cmp((R.num(R.at($.w, "end")) - R.num((R.lookup($.personal, "guard_start", true) ?? R.at($.w, "end")))), 150) >= 0)));
              if (R.bool($.gentle)) {
                c.f.sendo_complete(R.slot($, "p"), "QD2", true);
              }
            }
            if (R.bool((R.bool(!R.bool(R.lookup(R.lookup($.personal, "done", true), "QD7"))) && R.bool((R.cmp($.now, R.at($.w, "bye_end")) >= 0))))) {
              c.f.sendo_complete(R.slot($, "p"), "QD7", false);
            }
          }
          if (R.bool(!R.bool($.is_current))) {
            c.f.player_save($.p);
            $.log = R.copy($.oldlog);
          }
          R.remove($, "p");
          R.remove($, "personal");
        }
        c.f.sendo_sync_hubs($.current, true);
        c.f.sendo_start_cycle($.current);
      }
      $.wave = R.copy(c.f.min(3, R.add(1, R.int(c.f.floor(R.arithmetic((R.num($.now) - R.num(R.at($.w, "start"))), "/", 45))))));
      _loop15: while (R.bool((R.cmp(R.at($.w, "wave"), $.wave) < 0))) {
        c.tick();
        R.increment(R.child(R.slot($, "w"), "wave"), 1, true);
        _loop16: for (($.i = 0); R.bool(((R.cmp($.i, 2) < 0))); R.increment(R.slot($, "i"), 1, true)) {
          c.tick();
          c.f.sendo_spawn(0, "QD1", R.at(R.at($.w, "points"), 0), R.dict(["name", "⟦n00242⟧", "icon", "ending_routes/type38_5.jpg", "mhp", 4500, "clbpara", R.dict(["sendo_role", "hunter"])]));
          c.f.sendo_spawn(1, "QD2", R.at(R.at($.w, "points"), 1));
        }
        c.f.save_gameinfo();
      }
      c.f.sendo_sync_hubs($.current);
      return null;
    } finally { R.release($); }
  });
  c.declare("sendo_action", function rule_sendo_action(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data","act"], [0]);
    try {
      R.alias(R.slot($, "gamevars"), R.slot(c.globals, "gamevars"));
      R.alias(R.slot($, "now"), R.slot(c.globals, "now"));
      R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
      R.alias(R.slot($, "tablepre"), R.slot(c.globals, "tablepre"));
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      if (R.bool((R.bool(!R.bool(c.f.ending_routes_enabled())) || R.bool(!R.bool(R.lookup(R.lookup($.data, "clbpara", true), "sendo")))))) {
        return null;
      }
      if (R.bool(!R.eq(R.at($.data, "pgroup"), 0))) {
        R.remove(R.at(R.at($.data, "clbpara"), "sendo"), "guard_start");
        return null;
      }
      c.f.sendo_tick(R.slot($, "data"));
      $.w = R.copy(R.at($.gamevars, "sendo"));
      R.alias(R.slot($, "s"), R.child(R.child(R.slot($, "data"), "clbpara"), "sendo"));
      if (R.bool(R.eq(R.int(R.at($.data, "pls")), R.int(R.at(R.at($.w, "points"), 1)), true))) {
        if (R.bool(!R.eq((R.lookup($.s, "guard_cycle", true) ?? 0), R.at($.w, "cycle"), true))) {
          R.child(R.slot($, "s"), "guard_cycle").value = R.copy(R.at($.w, "cycle"));
          R.child(R.slot($, "s"), "guard_start").value = R.copy($.now);
          R.child(R.slot($, "s"), "guard_kills").value = 0;
        } else if (R.bool(!R.bool((R.lookup($.s, "guard_start") != null)))) {
          R.child(R.slot($, "s"), "guard_start").value = R.copy($.now);
        }
      } else {
        R.remove($.s, "guard_start");
      }
      if (R.bool((R.bool(!R.bool(!R.bool(R.lookup($.s, "lantern_route")))) && R.bool(!R.bool(R.lookup(R.lookup($.s, "done", true), "QD5")))))) {
        if (R.bool((R.bool(!R.eq(R.at($.data, "ara"), "⟦i02684⟧", true)) || R.bool(!R.bool(R.at($.data, "aras")))))) {
          R.child(R.slot($, "s"), "lantern_broken").value = 1;
        }
        $.next = R.int((R.lookup($.s, "lantern_step", true) ?? 0));
        if (R.bool((R.bool((R.bool(R.eq($.act, "search", true)) && R.bool((R.lookup(R.lookup($.s, "lantern_route", true), $.next) != null)))) && R.bool(R.eq(R.int(R.at($.data, "pls")), R.int(R.at(R.at($.s, "lantern_route"), $.next)), true))))) {
          R.child(R.slot($, "s"), "lantern_step").value = R.add($.next, 1);
          R.modify(R.slot($, "log"), ".", "⟪022905⟫<br>");
          if (R.bool(R.eq(R.add($.next, 1), c.f.count(R.at($.s, "lantern_route")), true))) {
            c.f.sendo_complete(R.slot($, "data"), "QD5", !R.bool(R.lookup($.s, "lantern_broken")));
          }
        }
      }
      if (R.bool((R.bool((R.bool((R.bool(R.eq($.act, "search", true)) && R.bool(R.eq(R.int(R.at($.data, "pls")), R.int(R.at($.w, "bye")), true)))) && R.bool((R.cmp($.now, R.at($.w, "bye_end")) < 0)))) && R.bool(!R.bool(R.lookup(R.lookup($.s, "done", true), "QD7")))))) {
        R.child(R.child(R.slot($, "data"), "clbpara"), "dialogue").value = "sendo_goodbye";
        c.f.sendo_complete(R.slot($, "data"), "QD7", true);
      }
      c.f.sendo_sync_hubs($.data);
      return null;
    } finally { R.release($); }
  });
  c.declare("sendo_npc_dead", function rule_sendo_npc_dead(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["victim","killer"], [0,1]);
    try {
      R.alias(R.slot($, "gamevars"), R.slot(c.globals, "gamevars"));
      R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
      R.alias(R.slot($, "tablepre"), R.slot(c.globals, "tablepre"));
      R.alias(R.slot($, "now"), R.slot(c.globals, "now"));
      $.qid = R.copy((R.lookup(R.lookup($.victim, "clbpara", true), "sendo_qid", true) ?? ""));
      if (R.bool((R.bool((R.bool(!R.bool($.qid)) || R.bool(!R.bool(R.lookup($.gamevars, "sendo"))))) || R.bool(!R.eq((R.lookup(R.lookup($.victim, "clbpara", true), "sendo_cycle", true) ?? 0), R.at(R.at($.gamevars, "sendo"), "cycle"), true))))) {
        return null;
      }
      R.alias(R.slot($, "w"), R.child(R.slot($, "gamevars"), "sendo"));
      R.alias(R.slot($, "s"), R.child(R.child(R.slot($, "killer"), "clbpara"), "sendo"));
      if (R.bool(R.eq($.qid, "QD1", true))) {
        $.role = R.copy((R.lookup(R.lookup($.victim, "clbpara", true), "sendo_role", true) ?? ""));
        if (R.bool(R.eq($.role, "goose", true))) {
          R.child(R.slot($, "w"), "goose_lost").value = 1;
        }
        if (R.bool(R.eq($.role, "leader", true))) {
          R.child(R.slot($, "w"), "leader_dead").value = 1;
          $.alive = R.copy($.db.result($.db.query((R.str((R.str((R.str((R.str(("SELECT COUNT(*) FROM " + R.str($.tablepre) + "players WHERE type=38 AND hp>0 AND pls=")) + R.str(R.int(R.at(R.at($.w, "points"), 0))))) + R.str(" AND pid<>"))) + R.str(R.int(R.at($.victim, "pid"))))) + R.str(" AND name='⟦n00242⟧'"))), 0));
          c.f.sendo_complete(R.slot($, "killer"), "QD1", (R.bool((R.bool(!R.bool(R.lookup($.w, "goose_lost"))) && R.bool((R.cmp(R.at($.w, "wave"), 3) >= 0)))) && R.bool(!R.bool($.alive))));
        }
      } else if (R.bool((R.bool(R.eq($.qid, "QD2", true)) && R.bool(!R.bool(!R.bool($.s)))))) {
        if (R.bool(!R.eq((R.lookup($.s, "guard_cycle", true) ?? 0), R.at($.w, "cycle"), true))) {
          R.child(R.slot($, "s"), "guard_cycle").value = R.copy(R.at($.w, "cycle"));
          R.child(R.slot($, "s"), "guard_start").value = R.copy($.now);
          R.child(R.slot($, "s"), "guard_kills").value = 0;
        }
        R.increment(R.child(R.slot($, "s"), "guard_kills"), 1, true);
        if (R.bool((R.bool((R.cmp(R.at($.s, "guard_kills"), 6) >= 0)) && R.bool((R.cmp($.now, R.at($.w, "end")) < 0))))) {
          c.f.sendo_complete(R.slot($, "killer"), "QD2", false);
        }
      } else if (R.bool(R.eq($.qid, "QD3", true))) {
        c.f.sendo_complete(R.slot($, "killer"), "QD3", false);
      } else if (R.bool(R.eq($.qid, "QD4", true))) {
        c.f.sendo_complete(R.slot($, "killer"), "QD4", (R.bool((R.bool(!R.bool(!R.bool(R.lookup($.s, "located")))) && R.bool(R.eq(R.at($.s, "located"), R.int(R.at($.victim, "pid")), true)))) && R.bool(!R.bool(R.lookup($.s, "bait")))));
      } else if (R.bool(R.eq($.qid, "QD5", true))) {
        R.child(R.slot($, "s"), "mist_kills").value = R.add(1, R.int((R.lookup($.s, "mist_kills", true) ?? 0)));
        if (R.bool((R.bool(!R.eq((R.lookup($.killer, "ara", true) ?? ""), "⟦i02684⟧", true)) || R.bool(!R.bool(R.lookup($.killer, "aras")))))) {
          R.child(R.slot($, "s"), "lantern_broken").value = 1;
        }
        if (R.bool((R.bool((R.cmp(R.at($.s, "mist_kills"), 3) >= 0)) && R.bool(!R.bool(!R.bool(R.lookup($.s, "lantern_broken"))))))) {
          c.f.sendo_complete(R.slot($, "killer"), "QD5", false);
        }
      }
      return null;
    } finally { R.release($); }
  });
  c.declare("sendo_item", function rule_sendo_item(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data","itmn"], [0]);
    try {
      R.alias(R.slot($, "gamevars"), R.slot(c.globals, "gamevars"));
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
      R.alias(R.slot($, "tablepre"), R.slot(c.globals, "tablepre"));
      if (R.bool(!R.bool(c.f.ending_routes_enabled()))) {
        return false;
      }
      $.item = R.copy(R.at($.data, (R.str("itm") + R.str($.itmn))));
      if (R.bool(R.eq($.item, "⟦i01329⟧", true))) {
        if (R.bool(!R.bool(R.lookup(R.lookup($.data, "clbpara", true), "sendo")))) {
          R.child(R.child(R.slot($, "data"), "clbpara"), "sendo").value = R.dict(["done", R.record(), "gentle", R.record()]);
        }
        R.child(R.slot($, "gamevars"), "sendo_open").value = 1;
        c.f.sendo_tick(R.slot($, "data"));
        c.f.destory_single_item(R.slot($, "data"), $.itmn);
        c.f.save_gameinfo();
        R.modify(R.slot($, "log"), ".", "⟪022906⟫<br>");
        return true;
      }
      if (R.bool(!R.bool(c.f.in_array($.item, R.list(["⟦i02683⟧", "⟦i02251⟧"]), true)))) {
        return false;
      }
      $.tool_para = R.copy(c.f.get_itmpara((R.lookup($.data, (R.str("itmpara") + R.str($.itmn)), true) ?? "")));
      if (R.bool((R.bool(!R.bool(!R.bool(R.lookup($.tool_para, "QuestID")))) && R.bool(!R.bool(c.f.in_array(R.at($.tool_para, "QuestID"), R.list(["QD3", "QD4"]), true)))))) {
        return false;
      }
      if (R.bool((R.bool(!R.bool(R.lookup(R.lookup($.data, "clbpara", true), "sendo"))) || R.bool(!R.eq(R.at($.data, "pgroup"), 0))))) {
        R.modify(R.slot($, "log"), ".", "⟪022907⟫<br>");
        return true;
      }
      $.sub = R.copy((R.bool(R.eq($.item, "⟦i02683⟧", true)) ? 2 : 3));
      $.qid = R.copy((R.bool(R.eq($.sub, 2, true)) ? "QD3" : "QD4"));
      if (R.bool((R.cmp((R.lookup(R.lookup(R.lookup(R.lookup($.data, "clbpara", true), "sendo", true), "reset_cycle", true), $.qid, true) ?? 0), (R.lookup(R.lookup($.gamevars, "sendo", true), "cycle", true) ?? 1)) >= 0))) {
        R.modify(R.slot($, "log"), ".", "⟪022908⟫<br>");
        return true;
      }
      $.res = R.copy($.db.query((R.str(("SELECT pid FROM " + R.str($.tablepre) + "players WHERE type=38 AND hp>0 AND pls=")) + R.str(R.int(R.at($.data, "pls"))))));
      _loop17: while (R.bool(($.row = R.copy($.db.fetch_array($.res))))) {
        c.tick();
        $.npc = R.copy(c.f.fetch_playerdata_by_pid(R.at($.row, "pid")));
        if (R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.npc, "clbpara", true), "sendo_captured"))))) {
          continue _loop17;
        }
        if (R.bool(!R.eq((R.lookup(R.lookup($.npc, "clbpara", true), "er_sub", true) ?? (-R.num(1))), $.sub, true))) {
          continue _loop17;
        }
        if (R.bool(R.eq($.item, "⟦i02683⟧", true))) {
          if (R.bool((R.bool(!R.bool(R.lookup(R.lookup($.npc, "clbpara", true), "sendo_subdued"))) && R.bool((R.cmp(R.at($.npc, "hp"), (R.num(R.at($.npc, "mhp")) * R.num(0.15))) > 0))))) {
            R.modify(R.slot($, "log"), ".", "⟪022909⟫<br>");
            return true;
          }
          R.child(R.slot($, "npc"), "hp").value = 1;
          R.child(R.child(R.slot($, "npc"), "clbpara"), "sendo_captured").value = 1;
          R.child(R.slot($, "npc"), "pls").value = 34;
          c.f.player_save($.npc);
          c.f.sendo_complete(R.slot($, "data"), "QD3", true);
        } else {
          R.child(R.child(R.child(R.slot($, "data"), "clbpara"), "sendo"), "located").value = R.int(R.at($.npc, "pid"));
          c.f.check_add_searchmemory(R.at($.npc, "pid"), "enemy", R.at($.npc, "name"), R.slot($, "data"));
          R.modify(R.slot($, "log"), ".", "⟪022910⟫<br>");
        }
        if (R.bool((R.cmp(R.increment(R.child(R.slot($, "data"), (R.str("itms") + R.str($.itmn))), -1, false), 0) <= 0))) {
          c.f.destory_single_item(R.slot($, "data"), $.itmn);
        }
        return true;
      }
      R.modify(R.slot($, "log"), ".", "⟪022911⟫<br>");
      return true;
      return null;
    } finally { R.release($); }
  });
  c.declare("sendo_command", function rule_sendo_command(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data","command"], [0]);
    try {
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      R.alias(R.slot($, "cmd"), R.slot(c.globals, "cmd"));
      R.alias(R.slot($, "mode"), R.slot(c.globals, "mode"));
      R.alias(R.slot($, "gamevars"), R.slot(c.globals, "gamevars"));
      R.alias(R.slot($, "now"), R.slot(c.globals, "now"));
      R.alias(R.slot($, "plsinfo"), R.slot(c.globals, "plsinfo"));
      if (R.bool((R.bool(!R.bool(c.f.ending_routes_enabled())) || R.bool(!R.eq(c.f.strpos($.command, "sendo"), 0, true))))) {
        return false;
      }
      $.mode = "command";
      if (R.bool((R.bool((R.bool(!R.eq(R.at($.data, "pgroup"), 0)) || R.bool(!R.eq(R.at($.data, "pls"), 34)))) || R.bool(!R.bool(R.lookup(R.lookup($.data, "clbpara", true), "sendo")))))) {
        R.modify(R.slot($, "log"), ".", "⟪022912⟫<br>");
        return true;
      }
      c.f.sendo_tick(R.slot($, "data"));
      R.alias(R.slot($, "s"), R.child(R.child(R.slot($, "data"), "clbpara"), "sendo"));
      $.command_task = "";
      if (R.bool((R.bool(R.eq($.command, "sendo_batteries", true)) || R.bool(R.eq(c.f.strpos($.command, "sendo_donate_"), 0, true))))) {
        $.command_task = "QD6";
      } else if (R.bool(R.eq($.command, "sendo_tool_rope", true))) {
        $.command_task = "QD3";
      } else if (R.bool(c.f.in_array($.command, R.list(["sendo_tool_glasses", "sendo_bait"]), true))) {
        $.command_task = "QD4";
      } else if (R.bool(R.eq($.command, "sendo_tool_lantern", true))) {
        $.command_task = "QD5";
      }
      if (R.bool((R.bool($.command_task) && R.bool((R.cmp((R.lookup(R.lookup($.s, "reset_cycle", true), $.command_task, true) ?? 0), R.at(R.at($.gamevars, "sendo"), "cycle")) >= 0))))) {
        R.modify(R.slot($, "log"), ".", "⟪022913⟫<br>");
        $.command = "sendo";
      }
      if (R.bool(c.f.preg_match("/^sendo_reset_(QD[1-7])$/", $.command, R.slot($, "m")))) {
        if (R.bool(!R.bool(R.lookup(R.lookup($.s, "gentle", true), R.at($.m, 1))))) {
          R.remove(R.at($.s, "done"), R.at($.m, 1));
          R.child(R.child(R.slot($, "s"), "reset_cycle"), R.at($.m, 1)).value = R.copy(R.at(R.at($.gamevars, "sendo"), "cycle"));
          $.reset_keys = R.dict([
            "QD2", R.list(["guard_cycle", "guard_start", "guard_kills"]),
            "QD4", R.list(["located", "bait"]),
            "QD5", R.list(["lantern_route", "lantern_step", "lantern_broken", "mist_kills"]),
            "QD6", R.list(["batteries", "donate_confirm"])
          ]);
          const _loop18Source = (R.lookup($.reset_keys, R.at($.m, 1), true) ?? R.record());
          _loop18: for (const _loop18Key of R.keys(_loop18Source)) {
            c.tick();
            $.key = R.copy(_loop18Source[_loop18Key]);
            R.remove($.s, $.key);
          }
          R.modify(R.slot($, "log"), ".", "⟪022914⟫<br>");
        }
      } else if (R.bool(c.f.preg_match("/^sendo_tool_(rope|glasses|lantern)$/", $.command, R.slot($, "m")))) {
        $.kind = R.copy(R.at($.m, 1));
        $.cycle = R.copy(R.at(R.at($.gamevars, "sendo"), "cycle"));
        if (R.bool(!R.eq((R.lookup(R.lookup($.s, "tools", true), $.kind, true) ?? 0), $.cycle, true))) {
          R.child(R.child(R.slot($, "s"), "tools"), $.kind).value = R.copy($.cycle);
          $.item = R.copy((R.bool(R.eq($.kind, "rope", true)) ? R.dict(["itm", "⟦i02683⟧", "itmk", "Y", "itms", 1]) : (R.bool(R.eq($.kind, "glasses", true)) ? R.dict(["itm", "⟦i02251⟧", "itmk", "Y", "itms", 3]) : R.dict(["itm", "⟦i02684⟧", "itmk", "DA", "itme", 1, "itms", 3]))));
          R.child(R.slot($, "item"), "itmpara").value = R.dict(["IsQuestItem", 1, "QuestID", R.copy((R.bool(R.eq($.kind, "rope", true)) ? "QD3" : (R.bool(R.eq($.kind, "glasses", true)) ? "QD4" : "QD5")))]);
          c.f.ending_routes_give(R.slot($, "data"), $.item);
          if (R.bool(R.eq($.kind, "lantern", true))) {
            $.safe = R.copy(c.f.get_safe_plslist(0));
            $.points = R.copy(c.f.array_values(c.f.array_diff($.safe, R.list([0, 32, 33, 34]))));
            c.f.shuffle(R.slot($, "points"));
            if (R.bool((R.cmp(c.f.count($.points), 3) < 0))) {
              $.extra = R.copy(c.f.array_values(c.f.array_diff($.safe, $.points, R.list([0, 34]))));
              c.f.shuffle(R.slot($, "extra"));
              $.points = R.copy(c.f.array_merge($.points, $.extra));
            }
            if (R.bool(!R.bool($.points))) {
              $.points = R.list([34]);
            }
            R.child(R.slot($, "s"), "lantern_route").value = R.record();
            _loop19: for (($.i = 0); R.bool(((R.cmp($.i, 3) < 0))); R.increment(R.slot($, "i"), 1, true)) {
              c.tick();
              R.child(R.child(R.slot($, "s"), "lantern_route")).value = R.copy(R.at($.points, R.arithmetic($.i, "%", c.f.count($.points))));
            }
            R.child(R.child(R.slot($, "s"), "lantern_route")).value = 34;
            R.child(R.slot($, "s"), "lantern_step").value = 0;
            R.remove($.s, "lantern_broken");
            R.modify(R.slot($, "log"), ".", "⟪022915⟫<br>");
          }
        } else {
          R.modify(R.slot($, "log"), ".", "⟪022916⟫<br>");
        }
      } else if (R.bool(R.eq($.command, "sendo_bait", true))) {
        R.child(R.slot($, "s"), "bait").value = 1;
        R.modify(R.slot($, "log"), ".", "⟪022917⟫ Holly ⟪022918⟫<br>");
      } else if (R.bool(R.eq($.command, "sendo_batteries", true))) {
        if (R.bool(!R.bool(R.lookup(R.lookup($.s, "done", true), "QD6")))) {
          $.total = 0;
          _loop20: for (($.i = 1); R.bool(((R.cmp($.i, 6) <= 0))); R.increment(R.slot($, "i"), 1, true)) {
            c.tick();
            if (R.bool(!R.eq(c.objects.position(R.at($.data, (R.str("itm") + R.str($.i))), "battery"), false, true))) {
              R.modify(R.slot($, "total"), "+", c.f.max(0, R.int(R.at($.data, (R.str("itms") + R.str($.i))))));
            }
          }
          if (R.bool((R.cmp($.total, 3) < 0))) {
            R.modify(R.slot($, "log"), ".", "⟪022919⟫<br>");
          } else {
            $.left = 3;
            _loop21: for (($.i = 1); R.bool(((R.bool((R.cmp($.i, 6) <= 0)) && R.bool($.left)))); R.increment(R.slot($, "i"), 1, true)) {
              c.tick();
              if (R.bool(!R.eq(c.objects.position(R.at($.data, (R.str("itm") + R.str($.i))), "battery"), false, true))) {
                $.n = R.copy(c.f.min($.left, c.f.max(0, R.int(R.at($.data, (R.str("itms") + R.str($.i)))))));
                R.modify(R.child(R.slot($, "data"), (R.str("itms") + R.str($.i))), "-", $.n);
                R.modify(R.slot($, "left"), "-", $.n);
                if (R.bool(!R.bool(R.at($.data, (R.str("itms") + R.str($.i)))))) {
                  c.f.destory_single_item(R.slot($, "data"), $.i);
                }
              }
            }
            R.child(R.slot($, "s"), "batteries").value = 1;
            c.f.sendo_complete(R.slot($, "data"), "QD6", false);
          }
        }
      } else if (R.bool(c.f.preg_match("/^sendo_donate_([1-6])$/", $.command, R.slot($, "m")))) {
        $.i = R.int(R.at($.m, 1));
        if (R.bool((R.bool((R.bool((R.bool(!R.bool(!R.bool(R.lookup($.s, "batteries")))) && R.bool(!R.bool(!R.bool(R.lookup($.data, (R.str("itms") + R.str($.i)))))))) && R.bool(c.f.preg_match("/^[WDA]/", R.at($.data, (R.str("itmk") + R.str($.i))))))) && R.bool(!R.bool(R.lookup(c.f.get_itmpara(R.at($.data, (R.str("itmpara") + R.str($.i)))), "IsQuestItem")))))) {
          R.child(R.slot($, "s"), "donate_confirm").value = R.dict([
            "slot", R.copy($.i),
            "item", R.list([
              R.copy(R.at($.data, (R.str("itm") + R.str($.i)))),
              R.copy(R.at($.data, (R.str("itmk") + R.str($.i)))),
              R.copy(R.at($.data, (R.str("itme") + R.str($.i)))),
              R.copy(R.at($.data, (R.str("itms") + R.str($.i)))),
              R.copy(R.at($.data, (R.str("itmsk") + R.str($.i)))),
              R.copy(R.at($.data, (R.str("itmpara") + R.str($.i))))
            ])
          ]);
        }
      } else if (R.bool((R.bool((R.bool(R.eq($.command, "sendo_donate_confirm", true)) && R.bool(!R.bool(!R.bool(R.lookup($.s, "donate_confirm")))))) && R.bool(!R.bool(R.lookup(R.lookup($.s, "gentle", true), "QD6")))))) {
        $.c = R.copy(R.at($.s, "donate_confirm"));
        $.i = R.copy(R.at($.c, "slot"));
        if (R.bool(R.eq(R.at($.c, "item"), R.list([
          R.copy(R.at($.data, (R.str("itm") + R.str($.i)))),
          R.copy(R.at($.data, (R.str("itmk") + R.str($.i)))),
          R.copy(R.at($.data, (R.str("itme") + R.str($.i)))),
          R.copy(R.at($.data, (R.str("itms") + R.str($.i)))),
          R.copy(R.at($.data, (R.str("itmsk") + R.str($.i)))),
          R.copy(R.at($.data, (R.str("itmpara") + R.str($.i))))
        ]), true))) {
          c.f.destory_single_item(R.slot($, "data"), $.i);
          c.f.sendo_complete(R.slot($, "data"), "QD6", true);
        }
        R.remove($.s, "donate_confirm");
      } else if (R.bool(R.eq($.command, "sendo_ticket", true))) {
        if (R.bool((R.bool(R.eq(c.f.count(R.at($.s, "done")), 7, true)) && R.bool(!R.bool(R.lookup($.s, "ticket")))))) {
          R.child(R.slot($, "s"), "ticket").value = 1;
          c.f.ending_routes_give(R.slot($, "data"), R.dict(["itm", "⟦i02254⟧", "itmk", "ticket"]));
          R.modify(R.slot($, "log"), ".", "⟪022920⟫<br>");
        }
      }
      c.f.sendo_sync_hubs($.data);
      $.sendo_view = R.copy(c.f.sendo_cfg());
      $.sendo_state = R.copy($.s);
      $.sendo_world = R.copy(R.at($.gamevars, "sendo"));
      $.pdata = R.copy($.data);
      c.include(c.f.template("quest_sendo"), $, false, false);
      $.cmd = R.copy(c.f.ob_get_contents());
      c.f.ob_clean();
      return true;
      return null;
    } finally { R.release($); }
  });
  c.declare("sendo_tracking", function rule_sendo_tracking(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data"]);
    try {
      R.alias(R.slot($, "gamevars"), R.slot(c.globals, "gamevars"));
      R.alias(R.slot($, "now"), R.slot(c.globals, "now"));
      R.alias(R.slot($, "plsinfo"), R.slot(c.globals, "plsinfo"));
      $.s = R.copy((R.lookup(R.lookup($.data, "clbpara", true), "sendo", true) ?? R.record()));
      $.w = R.copy((R.lookup($.gamevars, "sendo", true) ?? R.record()));
      if (R.bool((R.bool((R.bool(!R.bool(c.f.ending_routes_enabled())) || R.bool(!R.bool($.s)))) || R.bool(!R.bool($.w))))) {
        return R.record();
      }
      $.tasks = R.record();
      const _loop22Source = c.f.sendo_cfg();
      _loop22: for (const _loop22Key of R.keys(_loop22Source)) {
        c.tick();
        $.qid = _loop22Key;
        $.cfg = R.copy(_loop22Source[_loop22Key]);
        $.status = R.copy((R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.s, "gentle", true), $.qid)))) ? "⟪022921⟫" : (R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.s, "done", true), $.qid)))) ? "⟪022922⟫" : "⟪011241⟫")));
        $.waiting = (R.cmp((R.lookup(R.lookup($.s, "reset_cycle", true), $.qid, true) ?? 0), R.at($.w, "cycle")) >= 0);
        if (R.bool($.waiting)) {
          $.status = "⟪016578⟫";
        }
        $.desc = R.copy(R.at($.cfg, "desc"));
        $.progress = "";
        $.index = (R.num(R.int(c.f.substr($.qid, 2))) - R.num(1));
        if (R.bool((R.cmp($.index, 5) < 0))) {
          R.modify(R.slot($, "desc"), ".", (R.str((R.str(" ⟪022923⟫") + R.str((R.lookup($.plsinfo, R.at(R.at($.w, "points"), $.index), true) ?? "⟪019139⟫")))) + R.str("。")));
        }
        if (R.bool(R.eq($.qid, "QD2", true))) {
          $.same_cycle = (R.bool(R.eq((R.lookup($.s, "guard_cycle", true) ?? 0), R.at($.w, "cycle"), true)) && R.bool(!R.bool($.waiting)));
          $.seconds = R.copy((R.bool((R.bool($.same_cycle) && R.bool((R.lookup($.s, "guard_start") != null)))) ? c.f.max(0, (R.num(c.f.min($.now, R.at($.w, "end"))) - R.num(R.at($.s, "guard_start")))) : 0));
          $.progress = (R.str((R.str((R.str((R.str("⟪022924⟫ ") + R.str(c.f.min(150, $.seconds)))) + R.str("/150 ⟪022925⟫ "))) + R.str((R.bool($.same_cycle) ? R.int((R.lookup($.s, "guard_kills", true) ?? 0)) : 0)))) + R.str("/2"));
          if (R.bool(!R.bool(!R.bool(R.lookup($.w, "dante_lost"))))) {
            R.modify(R.slot($, "desc"), ".", " ⟪022926⟫");
          }
        } else if (R.bool(R.eq($.qid, "QD4", true))) {
          $.progress = R.copy((R.bool(!R.bool(!R.bool(R.lookup($.s, "bait")))) ? "⟪022927⟫" : (R.bool(!R.bool(!R.bool(R.lookup($.s, "located")))) ? "⟪022928⟫" : "⟪022929⟫")));
        } else if (R.bool((R.bool(R.eq($.qid, "QD5", true)) && R.bool(!R.bool(!R.bool(R.lookup($.s, "lantern_route"))))))) {
          $.step = R.int((R.lookup($.s, "lantern_step", true) ?? 0));
          $.progress = (R.str((R.str((R.str("⟪022930⟫ ") + R.str($.step))) + R.str("/"))) + R.str(c.f.count(R.at($.s, "lantern_route"))));
          if (R.bool((R.lookup(R.lookup($.s, "lantern_route", true), $.step) != null))) {
            R.modify(R.slot($, "desc"), ".", (R.str((R.str(" ⟪022931⟫") + R.str((R.lookup($.plsinfo, R.at(R.at($.s, "lantern_route"), $.step), true) ?? "⟪019139⟫")))) + R.str("。")));
          }
          if (R.bool(!R.bool(!R.bool(R.lookup($.s, "lantern_broken"))))) {
            R.modify(R.slot($, "desc"), ".", " ⟪022932⟫");
          }
        } else if (R.bool(R.eq($.qid, "QD6", true))) {
          $.progress = R.copy((R.bool(!R.bool(!R.bool(R.lookup($.s, "batteries")))) ? (R.str("⟪014651⟫ 3/3；") + R.str((R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.s, "gentle", true), $.qid)))) ? "⟪022933⟫" : "⟪022934⟫"))) : "⟪014651⟫ 0/3"));
        } else if (R.bool(R.eq($.qid, "QD7", true))) {
          R.modify(R.slot($, "desc"), ".", (R.str((R.str((R.str((R.str(" ⟪016582⟫") + R.str((R.lookup($.plsinfo, R.at($.w, "bye"), true) ?? "⟪019139⟫")))) + R.str("⟪022935⟫ "))) + R.str(c.f.max(0, (R.num(R.at($.w, "bye_end")) - R.num($.now)))))) + R.str(" ⟪022936⟫")));
        }
        R.child(R.slot($, "tasks"), $.qid).value = R.dict(["title", R.copy(R.at($.cfg, "title")), "status", R.copy($.status), "step_desc", R.copy($.desc), "progress", R.copy($.progress)]);
      }
      return $.tasks;
      return null;
    } finally { R.release($); }
  });
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  return 1;
}
