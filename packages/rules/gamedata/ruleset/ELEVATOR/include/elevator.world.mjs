// BUFFALO · gamedata/ruleset/ELEVATOR/include/elevator.world.php · f9b507c
import * as R from "../../../../../engine/values.mjs"

export default function run(c, $) {
  c.declare("elevator_ensure_schema", function rule_elevator_ensure_schema(..._args) {
    const $ = R.bindArgs(R.scope(), _args, []);
    try {
      R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
      R.alias(R.slot($, "tablepre"), R.slot(c.globals, "tablepre"));
      R.alias(R.slot($, "gtablepre"), R.slot(c.globals, "gtablepre"));
      R.alias(R.slot($, "done"), c.localStatic("elevator_ensure_schema", "done", () => false));
      if (R.bool($.done)) {
        return null;
      }
      const _loop1Source = R.list(["players", "mapitem", "maptrap"]);
      _loop1: for (const _loop1Key of R.keys(_loop1Source)) {
        c.tick();
        $.table = R.copy(_loop1Source[_loop1Key]);
        $.q = R.copy($.db.query(("SHOW COLUMNS FROM " + R.str($.tablepre) + R.str($.table) + " LIKE 'pls'")));
        $.col = R.copy($.db.fetch_array($.q));
        if (R.bool((R.bool($.col) && R.bool(!R.eq(c.f.strpos(c.f.strtolower(R.at($.col, "Type")), "tinyint"), false, true))))) {
          $.db.query(("ALTER TABLE " + R.str($.tablepre) + R.str($.table) + " MODIFY pls int unsigned NOT NULL DEFAULT 0"));
        }
      }
      $.db.query(("CREATE TABLE IF NOT EXISTS " + R.str($.tablepre) + "elevator_floor (floor int NOT NULL PRIMARY KEY, data mediumtext NOT NULL) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4"));
      $.db.query(("CREATE TABLE IF NOT EXISTS " + R.str($.gtablepre) + "elevator_results (\n        round_id char(24) NOT NULL, username varchar(40) NOT NULL, roomid int NOT NULL,\n        result varchar(12) NOT NULL, phase varchar(12) NOT NULL, direction tinyint NOT NULL DEFAULT 0,\n        depth int NOT NULL DEFAULT 0, depth_time int unsigned NOT NULL DEFAULT 0, finished_at int unsigned NOT NULL,\n        reward int NOT NULL DEFAULT 0, paid tinyint NOT NULL DEFAULT 0, details text NOT NULL,\n        PRIMARY KEY(round_id,username), KEY ranking(phase,direction,depth,depth_time)) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4"));
      $.done = true;
      return null;
    } finally { R.release($); }
  });
  c.declare("elevator_floor_read", function rule_elevator_floor_read(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["floor"]);
    try {
      R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
      R.alias(R.slot($, "tablepre"), R.slot(c.globals, "tablepre"));
      $.q = R.copy($.db.query((R.str(("SELECT data FROM " + R.str($.tablepre) + "elevator_floor WHERE floor=")) + R.str(R.int($.floor)))));
      $.r = R.copy($.db.fetch_array($.q));
      return (R.bool($.r) ? c.f.elevator_decode(R.at($.r, "data")) : R.record());
      return null;
    } finally { R.release($); }
  });
  c.declare("elevator_floor_save", function rule_elevator_floor_save(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["floor","data"]);
    try {
      R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
      R.alias(R.slot($, "tablepre"), R.slot(c.globals, "tablepre"));
      $.json = R.copy(c.f.elevator_sql(c.f.json_encode($.data, c.constant("JSON_UNESCAPED_UNICODE"))));
      $.db.query((R.str((R.str(("REPLACE INTO " + R.str($.tablepre) + "elevator_floor (floor,data) VALUES (")) + R.str(R.int($.floor)))) + R.str(("," + R.str($.json) + ")"))));
      return null;
    } finally { R.release($); }
  });
  c.declare("elevator_choose_pool", function rule_elevator_choose_pool(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["floor"]);
    $.r = R.copy(c.f.mt_rand(1, 100));
    $.up = (R.cmp($.floor, 0) > 0);
    $.deep = (R.cmp(c.f.abs($.floor), 6) >= 0);
    if (R.bool((R.cmp($.floor, 7) > 0))) {
      return (R.bool((R.cmp($.r, 50) <= 0)) ? 7 : (R.bool((R.cmp($.r, 75) <= 0)) ? 5 : 6));
    }
    if (R.bool((R.cmp($.floor, (-R.num(8))) < 0))) {
      return (R.bool((R.cmp($.r, 60) <= 0)) ? 8 : (R.bool((R.cmp($.r, 80) <= 0)) ? 5 : 6));
    }
    if (R.bool($.deep)) {
      return (R.bool((R.cmp($.r, 60) <= 0)) ? (R.bool($.up) ? 7 : 8) : (R.bool((R.cmp($.r, 85) <= 0)) ? c.f.rr_pick((R.bool($.up) ? R.list([1, 3]) : R.list([2, 4]))) : c.f.rr_pick(R.list([5, 6]))));
    }
    return (R.bool((R.cmp($.r, 40) <= 0)) ? (R.bool($.up) ? 1 : 2) : (R.bool((R.cmp($.r, 80) <= 0)) ? (R.bool($.up) ? 3 : 4) : (R.bool((R.cmp($.r, 95) <= 0)) ? c.f.rr_pick(R.list([5, 6])) : (R.bool($.up) ? 7 : 8))));
    return null;
  });
  c.declare("elevator_blueprint", function rule_elevator_blueprint(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["floor"]);
    if (R.bool(R.eq($.floor, (-R.num(8)), true))) {
      return R.dict(["tpls", R.record(), "objects", R.record(), "bias", 0]);
    }
    $.tpls = R.record();
    $.objects = R.record();
    $.count = R.copy(c.f.mt_rand(2, 5));
    $.all = R.copy(c.f.elevator_objects());
    _loop2: for (($.i = 0); R.bool(((R.cmp($.i, $.count) < 0))); R.increment(R.slot($, "i"), 1, true)) {
      c.tick();
      _loop3: do {
        c.tick();
        $.tpl = R.add((R.num(c.f.elevator_choose_pool($.floor)) * R.num(100)), c.f.mt_rand(1, 8));
      } while (R.bool(c.f.in_array($.tpl, $.tpls, true)));
      R.child(R.slot($, "tpls")).value = R.copy($.tpl);
    }
    $.candidates = R.record();
    const _loop4Source = $.all;
    _loop4: for (const _loop4Key of R.keys(_loop4Source)) {
      c.tick();
      $.id = _loop4Key;
      $.o = R.copy(_loop4Source[_loop4Key]);
      const _loop5Source = $.tpls;
      _loop5: for (const _loop5Key of R.keys(_loop5Source)) {
        c.tick();
        $.i = _loop5Key;
        $.tpl = R.copy(_loop5Source[_loop5Key]);
        if (R.bool(R.eq(R.int(c.f.floor(R.arithmetic($.tpl, "/", 100))), R.at($.o, 1), true))) {
          R.child(R.slot($, "candidates")).value = R.dict(["id", R.copy($.id), "index", R.add($.i, 1)]);
        }
      }
    }
    c.f.shuffle(R.slot($, "candidates"));
    if (R.bool((R.bool((R.cmp($.floor, 7) > 0)) && R.bool((R.cmp(c.f.mt_rand(1, 100), c.f.min(80, R.add(20, (R.num((R.num($.floor) - R.num(7))) * R.num(5))))) <= 0))))) {
      const _loop6Source = $.tpls;
      _loop6: for (const _loop6Key of R.keys(_loop6Source)) {
        c.tick();
        $.i = _loop6Key;
        $.tpl = R.copy(_loop6Source[_loop6Key]);
        if (R.bool(R.eq(R.int(c.f.floor(R.arithmetic($.tpl, "/", 100))), 6, true))) {
          c.f.array_unshift(R.slot($, "candidates"), R.dict(["id", 601, "index", R.add($.i, 1)]));
          break _loop6;
        }
      }
    }
    const _loop7Source = $.candidates;
    _loop7: for (const _loop7Key of R.keys(_loop7Source)) {
      c.tick();
      $.o = R.copy(_loop7Source[_loop7Key]);
      if (R.bool((R.cmp(c.f.count($.objects), 2) >= 0))) {
        break _loop7;
      }
      $.exists = false;
      const _loop8Source = $.objects;
      _loop8: for (const _loop8Key of R.keys(_loop8Source)) {
        c.tick();
        $.old = R.copy(_loop8Source[_loop8Key]);
        if (R.bool(R.eq(R.at($.old, "id"), R.at($.o, "id"), true))) {
          $.exists = true;
        }
      }
      if (R.bool(R.eq(R.at(R.at($.all, R.at($.o, "id")), 3), "armory", true))) {
        const _loop9Source = $.objects;
        _loop9: for (const _loop9Key of R.keys(_loop9Source)) {
          c.tick();
          $.old = R.copy(_loop9Source[_loop9Key]);
          if (R.bool(R.eq(R.at(R.at($.all, R.at($.old, "id")), 3), "armory", true))) {
            $.exists = true;
          }
        }
      }
      if (R.bool(!R.bool($.exists))) {
        R.child(R.slot($, "objects")).value = R.copy($.o);
      }
    }
    return R.dict(["tpls", R.copy($.tpls), "objects", R.copy($.objects), "bias", R.copy(c.f.mt_rand(0, 100)), "armory_word", R.copy(c.f.rr_pick(c.f.elevator_armory_codes()))]);
    return null;
  });
  c.declare("elevator_ground", function rule_elevator_ground(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["item","pls"]);
    try {
      R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
      R.alias(R.slot($, "tablepre"), R.slot(c.globals, "tablepre"));
      $.row = R.copy($.item);
      R.child(R.slot($, "row"), "pls").value = R.int($.pls);
      R.child(R.slot($, "row"), "itmpara").value = R.copy(c.f.json_encode(c.f.elevator_decode((R.lookup($.row, "itmpara", true) ?? "")), c.constant("JSON_UNESCAPED_UNICODE")));
      $.db.array_insert((R.str($.tablepre) + R.str("mapitem")), $.row);
      return null;
    } finally { R.release($); }
  });
  c.declare("elevator_materialize_floor", function rule_elevator_materialize_floor(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["e","floor","at"], [0]);
    try {
      $.existing = R.copy(c.f.elevator_floor_read($.floor));
      if (R.bool($.existing)) {
        if (R.bool(!R.bool((R.lookup($.existing, "quests") != null)))) {
          c.f.elevator_quest_board(R.slot($, "existing"));
          R.child(R.slot($, "existing"), "armory_word").value = R.copy((R.lookup($.existing, "armory_word", true) ?? c.f.rr_pick(c.f.elevator_armory_codes())));
          c.f.elevator_floor_save($.floor, $.existing);
        }
        return null;
      }
      $.plan = R.copy((R.lookup(R.lookup($.e, "plan", true), $.floor, true) ?? c.f.elevator_blueprint($.floor)));
      $.data = R.add($.plan, R.dict(["floor", R.copy($.floor), "spawned_at", R.copy($.at), "objects_state", R.record()]));
      $.catalog = R.copy(c.f.elevator_catalog());
      const _loop10Source = R.at($.plan, "tpls");
      _loop10: for (const _loop10Key of R.keys(_loop10Source)) {
        c.tick();
        $.i = _loop10Key;
        $.tpl = R.copy(_loop10Source[_loop10Key]);
        $.pool = R.int(c.f.floor(R.arithmetic($.tpl, "/", 100)));
        $.pls = R.copy(c.f.elevator_pls($.floor, R.add($.i, 1)));
        const _loop11Source = $.catalog;
        _loop11: for (const _loop11Key of R.keys(_loop11Source)) {
          c.tick();
          $.id = _loop11Key;
          $.spec = R.copy(_loop11Source[_loop11Key]);
          if (R.bool(!R.eq(R.at($.spec, "map"), $.tpl, true))) {
            continue _loop11;
          }
          if (R.bool((R.bool(R.at($.spec, "unique")) && R.bool((R.lookup(R.lookup($.e, "unique_items", true), $.id) != null))))) {
            continue _loop11;
          }
          $.item = R.copy(c.f.elevator_item($.id, R.at($.e, "round")));
          _loop12: for (($.copy = 0); R.bool(((R.cmp($.copy, R.at($.spec, "copies")) < 0))); R.increment(R.slot($, "copy"), 1, true)) {
            c.tick();
            c.f.elevator_ground($.item, $.pls);
          }
          if (R.bool(R.at($.spec, "unique"))) {
            R.child(R.child(R.slot($, "e"), "unique_items"), $.id).value = 1;
          }
        }
        c.f.elevator_ground(R.dict(["itm", "⟦i02581⟧", "itmk", "HH", "itme", 100, "itms", 2, "itmsk", "", "itmpara", R.record()]), $.pls);
        c.f.elevator_ground(R.dict(["itm", "⟦i02582⟧", "itmk", "HS", "itme", 100, "itms", 2, "itmsk", "", "itmpara", R.record()]), $.pls);
      }
      if (R.bool(!R.eq($.floor, (-R.num(8)), true))) {
        R.alias(R.slot($, "gamevars"), R.slot(c.globals, "gamevars"));
        c.f.elevator_ground(c.f.rr_blueprint_item(c.f.array_rand(R.at($.gamevars, "rr_recipes")), $.floor), c.f.elevator_pls($.floor, 1));
        $.n = R.copy(c.f.mt_rand(2, 4));
        $.elite = (R.cmp(c.f.mt_rand(1, 100), c.f.elevator_config("elite_rate")) <= 0);
        $.elites = R.copy((R.bool($.elite) ? (R.bool((R.cmp((R.num(c.f.abs($.floor)) - R.num(7)), c.f.elevator_config("elite_double_depth")) >= 0)) ? 2 : 1) : 0));
        $.followers = R.record();
        _loop13: for (($.i = 0); R.bool(((R.cmp($.i, R.add($.n, $.elites)) < 0))); R.increment(R.slot($, "i"), 1, true)) {
          c.tick();
          $.index = R.copy(c.f.mt_rand(1, c.f.count(R.at($.plan, "tpls"))));
          $.pool = R.int(c.f.floor(R.arithmetic(R.at(R.at($.plan, "tpls"), (R.num($.index) - R.num(1))), "/", 100)));
          $.npc = R.copy(c.f.elevator_floor_npc($.floor, $.pool, (R.cmp($.i, $.n) >= 0)));
          R.child(R.slot($, "npc"), "pls").value = R.copy(c.f.elevator_pls($.floor, $.index));
          if (R.bool(c.f.in_array(801, c.f.elevator_skill_pool_config(), true))) {
            R.child(R.child(R.child(R.slot($, "npc"), "clbpara"), "skill")).value = "el_801";
            R.child(R.child(R.child(R.slot($, "npc"), "clbpara"), "skillpara"), "el_801").value = R.dict(["leader", R.eq($.i, $.n, true), "followers", R.copy((R.bool(R.eq($.i, $.n, true)) ? $.followers : R.record()))]);
          }
          $.spawned = R.copy(c.f.elevator_insert_npc($.npc, $.at));
          if (R.bool((R.cmp($.i, $.n) < 0))) {
            R.child(R.slot($, "followers")).value = R.copy($.spawned);
          }
        }
      }
      c.f.elevator_quest_board(R.slot($, "data"));
      c.f.elevator_floor_save($.floor, $.data);
      return null;
    } finally { R.release($); }
  });
  c.declare("elevator_refresh_maps", function rule_elevator_refresh_maps(..._args) {
    const $ = R.bindArgs(R.scope(), _args, []);
    try {
      R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
      R.alias(R.slot($, "tablepre"), R.slot(c.globals, "tablepre"));
      R.alias(R.slot($, "hplsinfo"), R.slot(c.globals, "hplsinfo"));
      R.alias(R.slot($, "areainfo"), R.slot(c.globals, "areainfo"));
      R.child(R.slot($, "hplsinfo"), 250).value = R.dict([9000, "⟪007822⟫"]);
      R.child(R.slot($, "hplsinfo"), 251).value = R.record();
      $.maps = R.copy(c.f.elevator_maps());
      $.q = R.copy($.db.query(("SELECT data FROM " + R.str($.tablepre) + "elevator_floor")));
      _loop14: while (R.bool(($.row = R.copy($.db.fetch_array($.q))))) {
        c.tick();
        $.data = R.copy(c.f.elevator_decode(R.at($.row, "data")));
        $.floor = R.copy(R.at($.data, "floor"));
        $.pls = R.copy(c.f.elevator_pls($.floor));
        R.child(R.child(R.slot($, "hplsinfo"), 251), $.pls).value = (R.str(c.f.elevator_floor_label($.floor)) + R.str(" ⟪008748⟫"));
        R.child(R.slot($, "areainfo"), $.pls).value = R.copy((R.bool(R.eq($.floor, (-R.num(8)), true)) ? "⟪008749⟫" : "⟪008750⟫"));
        const _loop15Source = R.at($.data, "tpls");
        _loop15: for (const _loop15Key of R.keys(_loop15Source)) {
          c.tick();
          $.i = _loop15Key;
          $.tpl = R.copy(_loop15Source[_loop15Key]);
          $.loc = R.copy(c.f.elevator_pls($.floor, R.add($.i, 1)));
          R.child(R.child(R.slot($, "hplsinfo"), 251), $.loc).value = (R.str((R.str(c.f.elevator_floor_label($.floor)) + R.str(" · "))) + R.str(R.at(R.at($.maps, $.tpl), "name")));
          R.child(R.slot($, "areainfo"), $.loc).value = R.copy(c.f.elevator_html(R.at(R.at($.maps, $.tpl), "text")));
        }
      }
      return null;
    } finally { R.release($); }
  });
  c.declare("elevator_collect_empty_floors", function rule_elevator_collect_empty_floors(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["e","players"]);
    try {
      R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
      R.alias(R.slot($, "tablepre"), R.slot(c.globals, "tablepre"));
      if (R.bool(!R.eq(R.at($.e, "phase"), "endless", true))) {
        return null;
      }
      $.keep = R.list([R.copy(R.at($.e, "floor"))]);
      const _loop16Source = $.players;
      _loop16: for (const _loop16Key of R.keys(_loop16Source)) {
        c.tick();
        $.p = R.copy(_loop16Source[_loop16Key]);
        if (R.bool((R.bool(c.f.elevator_active($.p)) && R.bool(!R.bool(R.at(R.at(R.at($.p, "clbpara"), "elevator"), "in")))))) {
          R.child(R.slot($, "keep")).value = R.copy(R.at(R.at(R.at($.p, "clbpara"), "elevator"), "floor"));
        }
      }
      const _loop17Source = c.f.array_merge(R.at($.e, "route"), R.at($.e, "reqs"));
      _loop17: for (const _loop17Key of R.keys(_loop17Source)) {
        c.tick();
        $.r = R.copy(_loop17Source[_loop17Key]);
        R.child(R.slot($, "keep")).value = R.copy(R.at($.r, "floor"));
      }
      $.q = R.copy($.db.query(("SELECT floor FROM " + R.str($.tablepre) + "elevator_floor")));
      $.remove = R.record();
      _loop18: while (R.bool(($.r = R.copy($.db.fetch_array($.q))))) {
        c.tick();
        if (R.bool((R.bool((R.bool((R.cmp(c.f.abs(R.int(R.at($.r, "floor"))), 8) > 0)) && R.bool(!R.bool(c.f.in_array(R.int(R.at($.r, "floor")), $.keep, true))))) && R.bool((R.cmp(c.f.abs((R.num(R.int(R.at($.r, "floor"))) - R.num(R.at($.e, "floor")))), 2) > 0))))) {
          R.child(R.slot($, "remove")).value = R.int(R.at($.r, "floor"));
        }
      }
      const _loop19Source = $.remove;
      _loop19: for (const _loop19Key of R.keys(_loop19Source)) {
        c.tick();
        $.floor = R.copy(_loop19Source[_loop19Key]);
        $.lo = R.copy(c.f.elevator_pls($.floor));
        $.hi = R.add($.lo, 15);
        const _loop20Source = R.list(["mapitem", "maptrap"]);
        _loop20: for (const _loop20Key of R.keys(_loop20Source)) {
          c.tick();
          $.table = R.copy(_loop20Source[_loop20Key]);
          $.db.query(("DELETE FROM " + R.str($.tablepre) + R.str($.table) + " WHERE pls BETWEEN " + R.str($.lo) + " AND " + R.str($.hi)));
        }
        $.db.query(("DELETE FROM " + R.str($.tablepre) + "players WHERE type>0 AND pls BETWEEN " + R.str($.lo) + " AND " + R.str($.hi)));
        $.db.query(("DELETE FROM " + R.str($.tablepre) + "elevator_floor WHERE floor=" + R.str($.floor)));
      }
      return null;
    } finally { R.release($); }
  });
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  return 1;
}
