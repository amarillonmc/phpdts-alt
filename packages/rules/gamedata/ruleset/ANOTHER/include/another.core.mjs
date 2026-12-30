// BUFFALO · gamedata/ruleset/ANOTHER/include/another.core.php · f9b507c
import * as R from "../../../../../engine/values.mjs"

export default function run(c, $) {
  c.declare("another_html", function rule_another_html(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["value"]);
    return c.f.htmlspecialchars(R.str($.value), c.constant("ENT_QUOTES"), "UTF-8");
    return null;
  });
  c.declare("another_sql_text", function rule_another_sql_text(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["value"]);
    return (R.str((R.str("X'") + R.str(c.f.bin2hex(R.str($.value))))) + R.str("'"));
    return null;
  });
  c.declare("another_decode", function rule_another_decode(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["value"]);
    if (R.bool(c.f.is_array($.value))) {
      return $.value;
    }
    $.decoded = R.copy(c.f.json_decode(R.str($.value), true));
    return (R.bool(c.f.is_array($.decoded)) ? $.decoded : R.record());
    return null;
  });
  c.declare("another_name", function rule_another_name(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["player"]);
    return (R.bool((R.lookup(R.lookup(R.lookup($.player, "clbpara", true), "another", true), "display_name") != null)) ? R.at(R.at(R.at($.player, "clbpara"), "another"), "display_name") : R.at($.player, "name"));
    return null;
  });
  c.declare("another_owner", function rule_another_owner(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["player"]);
    return (R.bool((R.lookup(R.lookup(R.lookup($.player, "clbpara", true), "another", true), "owner") != null)) ? R.at(R.at(R.at($.player, "clbpara"), "another"), "owner") : "");
    return null;
  });
  c.declare("another_notice", function rule_another_notice(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["room","message","now"], [0]);
    try {
      R.child(R.child(R.slot($, "room"), "news")).value = R.dict(["time", R.copy($.now), "text", R.copy($.message)]);
      R.child(R.slot($, "room"), "news").value = R.copy(c.f.array_slice(R.at($.room, "news"), (-R.num(35))));
      return null;
    } finally { R.release($); }
  });
  c.declare("another_personal_notice", function rule_another_personal_notice(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["player","message","now"], [0]);
    try {
      R.child(R.child(R.child(R.child(R.slot($, "player"), "clbpara"), "another"), "messages")).value = R.dict(["time", R.copy($.now), "text", R.copy($.message)]);
      R.child(R.child(R.child(R.slot($, "player"), "clbpara"), "another"), "messages").value = R.copy(c.f.array_slice(R.at(R.at(R.at($.player, "clbpara"), "another"), "messages"), (-R.num(25))));
      return null;
    } finally { R.release($); }
  });
  c.declare("another_lock", function rule_another_lock(..._args) {
    const $ = R.bindArgs(R.scope(), _args, []);
    try {
      R.alias(R.slot($, "plock"), R.slot(c.globals, "plock"));
      R.alias(R.slot($, "another_lock_handle"), R.slot(c.globals, "another_lock_handle"));
      if (R.bool((R.bool(c.f.is_resource($.plock)) || R.bool(c.f.is_resource($.another_lock_handle))))) {
        return null;
      }
      $.another_lock_handle = R.copy(c.f.fopen((R.str(c.constant("GAME_ROOT")) + R.str("gamedata/process.lock")), "ab"));
      if (R.bool((R.bool(!R.bool($.another_lock_handle)) || R.bool(!R.bool(c.f.flock($.another_lock_handle, c.constant("LOCK_EX"))))))) {
        throw c.create("RuntimeException", ["⟪007338⟫"]);
      }
      c.f.load_gameinfo();
      return null;
    } finally { R.release($); }
  });
  c.declare("another_read_players", function rule_another_read_players(..._args) {
    const $ = R.bindArgs(R.scope(), _args, []);
    try {
      R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
      R.alias(R.slot($, "tablepre"), R.slot(c.globals, "tablepre"));
      $.players = R.record();
      $.result = R.copy($.db.query(("SELECT * FROM " + R.str($.tablepre) + "players")));
      _loop1: while (R.bool(($.p = R.copy($.db.fetch_array($.result))))) {
        c.tick();
        R.child(R.slot($, "p"), "clbpara").value = R.copy(c.f.another_decode(R.at($.p, "clbpara")));
        const _loop2Source = R.list(["wep", "wep2", "arb", "arh", "ara", "arf", "art"]);
        _loop2: for (const _loop2Key of R.keys(_loop2Source)) {
          c.tick();
          $.slot = R.copy(_loop2Source[_loop2Key]);
          R.child(R.slot($, "p"), (R.str($.slot) + R.str("para"))).value = R.copy(c.f.another_decode(R.at($.p, (R.str($.slot) + R.str("para")))));
        }
        _loop3: for (($.i = 0); R.bool(((R.cmp($.i, 6) <= 0))); R.increment(R.slot($, "i"), 1, true)) {
          c.tick();
          R.child(R.slot($, "p"), (R.str("itmpara") + R.str($.i))).value = R.copy(c.f.another_decode(R.at($.p, (R.str("itmpara") + R.str($.i)))));
        }
        R.child(R.slot($, "players"), R.int(R.at($.p, "pid"))).value = R.copy($.p);
      }
      return $.players;
      return null;
    } finally { R.release($); }
  });
  c.declare("another_read_room", function rule_another_read_room(..._args) {
    const $ = R.bindArgs(R.scope(), _args, []);
    try {
      R.alias(R.slot($, "gamevars"), R.slot(c.globals, "gamevars"));
      R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
      R.alias(R.slot($, "tablepre"), R.slot(c.globals, "tablepre"));
      $.room = R.copy((R.bool((R.lookup($.gamevars, "another") != null)) ? R.at($.gamevars, "another") : R.record()));
      const _loop4Source = R.dict(["ground", "mapitem", "deliveries", "mapitem", "traps", "maptrap"]);
      _loop4: for (const _loop4Key of R.keys(_loop4Source)) {
        c.tick();
        $.key = _loop4Key;
        $.table = R.copy(_loop4Source[_loop4Key]);
        R.child(R.slot($, "room"), $.key).value = R.record();
        $.result = R.copy($.db.query(("SELECT * FROM " + R.str($.tablepre) + R.str($.table))));
        _loop5: while (R.bool(($.row = R.copy($.db.fetch_array($.result))))) {
          c.tick();
          $.para = R.copy(c.f.another_decode(R.at($.row, "itmpara")));
          if (R.bool(!R.bool((R.lookup($.para, "another_object") != null)))) {
            continue _loop5;
          }
          if (R.bool(!R.eq((R.lookup($.para, "another_kind", true) ?? (R.bool(R.eq($.table, "maptrap", true)) ? "traps" : "ground")), $.key, true))) {
            continue _loop5;
          }
          $.object = R.copy(R.at($.para, "another_object"));
          R.child(R.child(R.slot($, "room"), $.key), R.int(R.at($.object, "id"))).value = R.copy($.object);
        }
      }
      return $.room;
      return null;
    } finally { R.release($); }
  });
  c.declare("another_save_world", function rule_another_save_world(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["room","players","old_room","old_players"]);
    if (_args.length <= 2) $.old_room = R.record();
    if (_args.length <= 3) $.old_players = R.record();
    try {
      R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
      R.alias(R.slot($, "tablepre"), R.slot(c.globals, "tablepre"));
      R.alias(R.slot($, "gamevars"), R.slot(c.globals, "gamevars"));
      R.alias(R.slot($, "validnum"), R.slot(c.globals, "validnum"));
      R.alias(R.slot($, "alivenum"), R.slot(c.globals, "alivenum"));
      R.alias(R.slot($, "deathnum"), R.slot(c.globals, "deathnum"));
      $.validnum = R.copy(($.alivenum = R.copy(($.deathnum = 0))));
      const _loop6Source = $.players;
      _loop6: for (const _loop6Key of R.keys(_loop6Source)) {
        c.tick();
        $.pid = _loop6Key;
        $.player = R.copy(_loop6Source[_loop6Key]);
        if (R.bool(!R.bool(R.at($.player, "type")))) {
          R.increment(R.slot($, "validnum"), 1, true);
          if (R.bool((R.cmp(R.at($.player, "hp"), 0) > 0))) {
            R.increment(R.slot($, "alivenum"), 1, true);
          } else {
            R.increment(R.slot($, "deathnum"), 1, true);
          }
        }
        if (R.bool((R.bool((R.lookup($.old_players, $.pid) != null)) && R.bool(R.eq(R.at($.old_players, $.pid), $.player))))) {
          continue _loop6;
        }
        c.f.player_save($.player);
      }
      const _loop7Source = R.dict(["ground", R.list(["mapitem", "iid"]), "deliveries", R.list(["mapitem", "iid"]), "traps", R.list(["maptrap", "tid"])]);
      _loop7: for (const _loop7Key of R.keys(_loop7Source)) {
        c.tick();
        $.key = _loop7Key;
        $.spec = R.copy(_loop7Source[_loop7Key]);
        $.old = R.copy((R.bool((R.lookup($.old_room, $.key) != null)) ? R.at($.old_room, $.key) : R.record()));
        $.current = R.copy((R.bool((R.lookup($.room, $.key) != null)) ? R.at($.room, $.key) : R.record()));
        const _loop8Source = $.old;
        _loop8: for (const _loop8Key of R.keys(_loop8Source)) {
          c.tick();
          $.id = _loop8Key;
          $.object = R.copy(_loop8Source[_loop8Key]);
          if (R.bool(!R.bool((R.lookup($.current, $.id) != null)))) {
            $.db.query((R.str(("DELETE FROM " + R.str($.tablepre) + R.str(R.at($.spec, 0)) + " WHERE " + R.str(R.at($.spec, 1)) + "=")) + R.str(R.int($.id))));
          }
        }
        const _loop9Source = $.current;
        _loop9: for (const _loop9Key of R.keys(_loop9Source)) {
          c.tick();
          $.id = _loop9Key;
          $.object = R.copy(_loop9Source[_loop9Key]);
          if (R.bool((R.bool((R.lookup($.old, $.id) != null)) && R.bool(R.eq(R.at($.old, $.id), $.object))))) {
            continue _loop9;
          }
          $.row = R.dict([
            R.at($.spec, 1), R.int($.id),
            "pls", R.int(R.at($.object, "pls")),
            "itm", R.copy((R.bool((R.lookup(R.lookup($.object, "item", true), "name") != null)) ? R.at(R.at($.object, "item"), "name") : "⟪007339⟫")),
            "itmk", R.copy((R.bool(R.eq($.key, "ground", true)) ? "AN" : "TN")),
            "itme", 0,
            "itms", "1",
            "itmsk", "",
            "itmpara", R.copy(c.f.json_encode(R.dict(["another_kind", R.copy($.key), "another_object", R.copy($.object)]), c.constant("JSON_UNESCAPED_UNICODE")))
          ]);
          if (R.bool((R.lookup($.old, $.id) != null))) {
            $.db.array_update((R.str($.tablepre) + R.str(R.at($.spec, 0))), $.row, (R.str((R.str(R.at($.spec, 1)) + R.str("="))) + R.str(R.int($.id))));
          } else {
            $.db.array_insert((R.str($.tablepre) + R.str(R.at($.spec, 0))), $.row);
          }
        }
      }
      R.remove($.room, "ground");
      R.remove($.room, "traps");
      R.remove($.room, "deliveries");
      R.child(R.slot($, "gamevars"), "another").value = R.copy($.room);
      c.f.save_gameinfo();
      return null;
    } finally { R.release($); }
  });
  c.declare("another_empty_player", function rule_another_empty_player(..._args) {
    const $ = R.bindArgs(R.scope(), _args, []);
    $.p = R.copy(c.f.create_dummy_playerdata());
    $.p = R.copy(c.f.array_merge($.p, R.dict([
      "type", 0,
      "club", 0,
      "skillpoint", 0,
      "rp", 0,
      "lvl", 1,
      "exp", 0,
      "hp", 400,
      "mhp", 400,
      "sp", 400,
      "msp", 400,
      "att", 100,
      "def", 100,
      "pls", 1,
      "money", 300,
      "state", 0,
      "clbpara", R.dict(["another", R.dict(["talents", R.record(), "rep", 0, "messages", R.record()])])
    ])));
    return $.p;
    return null;
  });
  c.declare("another_insert_player", function rule_another_insert_player(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["p"]);
    try {
      R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
      R.alias(R.slot($, "tablepre"), R.slot(c.globals, "tablepre"));
      R.remove($.p, "pid");
      $.row = R.copy(c.f.player_format_with_db_structure($.p));
      R.remove($.row, "pid");
      $.db.array_insert((R.str($.tablepre) + R.str("players")), $.row);
      R.child(R.slot($, "p"), "pid").value = R.int($.db.insert_id());
      return $.p;
      return null;
    } finally { R.release($); }
  });
  c.declare("another_spawn_npc", function rule_another_spawn_npc(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["players","template","pls","now","snapshot"], [0]);
    if (_args.length <= 4) $.snapshot = null;
    try {
      $.config = R.copy(c.f.another_config());
      if (R.bool(!R.bool((R.lookup(R.lookup($.config, "npc_templates", true), $.template) != null)))) {
        return null;
      }
      $.spec = R.copy(R.at(R.at($.config, "npc_templates"), $.template));
      $.p = R.copy(c.f.array_replace_recursive(c.f.another_empty_player(), $.spec));
      R.child(R.slot($, "p"), "pls").value = R.int($.pls);
      R.child(R.slot($, "p"), "validtime").value = R.copy((R.child(R.slot($, "p"), "endtime").value = R.copy($.now)));
      R.child(R.child(R.child(R.slot($, "p"), "clbpara"), "another"), "npc_role").value = R.copy($.template);
      R.child(R.child(R.child(R.slot($, "p"), "clbpara"), "another"), "death_settled").value = false;
      R.child(R.child(R.child(R.slot($, "p"), "weppara"), "another"), "uid").value = R.copy(c.f.bin2hex(c.f.random_bytes(12)));
      if (R.bool((R.lookup($.spec, "weapon") != null))) {
        c.f.another_item_set(R.slot($, "p"), "wep", c.f.another_item_make(R.at($.spec, "weapon")));
      }
      if (R.bool((R.lookup($.spec, "armor") != null))) {
        c.f.another_item_set(R.slot($, "p"), "arb", c.f.another_item_make(R.at($.spec, "armor")));
      }
      if (R.bool($.snapshot)) {
        R.child(R.slot($, "p"), "name").value = "⟪007320⟫";
        R.child(R.child(R.child(R.slot($, "p"), "clbpara"), "another"), "display_name").value = (R.str(R.at($.snapshot, "name")) + R.str("⟪007340⟫"));
        R.child(R.child(R.child(R.slot($, "p"), "clbpara"), "another"), "talents").value = R.copy(R.at($.snapshot, "talents"));
        $.kind = R.copy((R.bool(c.f.another_talent($.p, "SU")) ? "slash" : (R.bool((R.cmp(c.f.another_talent($.p, "A1"), c.f.another_talent($.p, "P1")) > 0)) ? "throw" : "gun")));
        $.loadouts = R.copy(R.at(R.at($.config, "mirrors"), "loadouts"));
        $.weapon = R.copy(c.f.another_item_make(R.at(R.at($.loadouts, $.kind), "item")));
        R.child(R.slot($, "weapon"), "name").value = R.copy(R.at(R.at($.loadouts, $.kind), "name"));
        R.put($.weapon.para.another,"variant","mirror-"+$.kind);
        c.f.another_item_set(R.slot($, "p"), "wep", $.weapon);
        $.armor = R.copy(c.f.another_item_make(R.at(R.at($.config, "mirrors"), "armor")));
        R.child(R.slot($, "armor"), "name").value = "⟪007341⟫";
        c.f.another_item_set(R.slot($, "p"), "arb", $.armor);
        const _loop10Source = R.list(["lvl", "mhp", "msp", "att", "def"]);
        _loop10: for (const _loop10Key of R.keys(_loop10Source)) {
          c.tick();
          $.k = R.copy(_loop10Source[_loop10Key]);
          if (R.bool((R.lookup($.snapshot, $.k) != null))) {
            R.child(R.slot($, "p"), $.k).value = R.int(R.at($.snapshot, $.k));
          }
        }
        R.child(R.slot($, "p"), "hp").value = R.copy(c.f.another_max_hp($.p));
        R.child(R.slot($, "p"), "sp").value = R.copy(c.f.another_max_sp($.p));
        R.child(R.child(R.child(R.slot($, "p"), "clbpara"), "another"), "mirror").value = true;
      }
      $.p = R.copy(c.f.another_insert_player($.p));
      R.child(R.slot($, "players"), R.at($.p, "pid")).value = R.copy($.p);
      return null;
    } finally { R.release($); }
  });
  c.declare("another_seed_world", function rule_another_seed_world(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["now","mode"]);
    if (_args.length <= 1) $.mode = 63;
    try {
      R.alias(R.slot($, "starttime"), R.slot(c.globals, "starttime"));
      R.alias(R.slot($, "arealist"), R.slot(c.globals, "arealist"));
      R.alias(R.slot($, "areanum"), R.slot(c.globals, "areanum"));
      R.alias(R.slot($, "areatime"), R.slot(c.globals, "areatime"));
      R.alias(R.slot($, "gamevars"), R.slot(c.globals, "gamevars"));
      if (R.bool(!R.bool(c.f.function_exists("create_dummy_playerdata")))) {
        c.include((R.str(c.constant("GAME_ROOT")) + R.str("include/game.func.php")), $, true, true);
      }
      $.config = R.copy(c.f.another_config());
      $.old_room = R.copy(c.f.another_read_room());
      $.full = (R.bool(R.arithmetic($.mode, "&", 4)) || R.bool(!R.bool(R.lookup($.gamevars, "another"))));
      $.room = R.copy((R.bool($.full) ? R.dict([
        "started_at", R.copy($.starttime),
        "next_id", 1,
        "ground", R.record(),
        "traps", R.record(),
        "deliveries", R.record(),
        "stock", R.record(),
        "news", R.record(),
        "closed", R.record(),
        "zone_index", 0,
        "zone_warned", R.record(),
        "weather", 0,
        "reinforced", R.record(),
        "mirrors_spawned", false
      ]) : $.old_room));
      $.players = R.copy(c.f.another_read_players());
      if (R.bool((R.bool($.full) || R.bool(R.arithmetic($.mode, "&", 16))))) {
        R.child(R.slot($, "room"), "ground").value = R.copy((R.child(R.slot($, "room"), "traps").value = R.copy((R.child(R.slot($, "room"), "deliveries").value = R.copy((R.child(R.slot($, "room"), "stock").value = R.record()))))));
        const _loop11Source = R.at($.config, "maps");
        _loop11: for (const _loop11Key of R.keys(_loop11Source)) {
          c.tick();
          $.pls = _loop11Key;
          $.map = R.copy(_loop11Source[_loop11Key]);
          const _loop12Source = R.at($.map, "drops");
          _loop12: for (const _loop12Key of R.keys(_loop12Source)) {
            c.tick();
            $.drop = R.copy(_loop12Source[_loop12Key]);
            _loop13: for (($.i = 0); R.bool(((R.cmp($.i, R.at($.drop, "stock")) < 0))); R.increment(R.slot($, "i"), 1, true)) {
              c.tick();
              $.item = R.copy(c.f.another_item_make(R.at($.drop, "item"), (R.bool((R.lookup($.drop, "count") != null)) ? R.at($.drop, "count") : null)));
              if (R.bool(!R.bool(!R.bool(R.lookup($.drop, "name"))))) {
                R.child(R.slot($, "item"), "name").value = R.copy(R.at($.drop, "name"));
                if($.drop.variant)R.put($.item.para.another,"variant",$.drop.variant);
              }
              $.id = R.copy(c.f.another_next_id(R.slot($, "room")));
              R.child(R.child(R.slot($, "room"), "ground"), $.id).value = R.dict(["id", R.copy($.id), "pls", R.int($.pls), "item", R.copy($.item)]);
            }
          }
        }
        const _loop14Source = R.at($.config, "wild_traps");
        _loop14: for (const _loop14Key of R.keys(_loop14Source)) {
          c.tick();
          $.trap = R.copy(_loop14Source[_loop14Key]);
          $.id = R.copy(c.f.another_next_id(R.slot($, "room")));
          $.is_hazard = R.eq(R.at($.trap, "item"), "trap_hazard", true);
          R.child(R.child(R.slot($, "room"), "traps"), $.id).value = R.dict([
            "id", R.copy($.id),
            "pls", R.copy(R.at($.trap, "pls")),
            "owner", 0,
            "item", R.copy(c.f.another_item_make(R.at($.trap, "item"))),
            "catalog", R.copy(R.at($.trap, "item")),
            "hide", 1,
            "gold", R.copy($.is_hazard),
            "announced", R.copy($.is_hazard)
          ]);
        }
      }
      if (R.bool((R.bool($.full) || R.bool(R.arithmetic($.mode, "&", 8))))) {
        const _loop15Source = R.at($.config, "npc_spawns");
        _loop15: for (const _loop15Key of R.keys(_loop15Source)) {
          c.tick();
          $.spawn = R.copy(_loop15Source[_loop15Key]);
          _loop16: for (($.i = 0); R.bool(((R.cmp($.i, R.at($.spawn, "count")) < 0))); R.increment(R.slot($, "i"), 1, true)) {
            c.tick();
            c.f.another_spawn_npc(R.slot($, "players"), R.at($.spawn, "template"), R.at($.spawn, "pls"), $.now);
          }
        }
      }
      $.arealist = R.copy(c.f.array_merge(R.list([0]), R.at($.room, "closed")));
      $.areanum = R.copy(c.f.count(R.at($.room, "closed")));
      $.areatime = R.add($.starttime, 600);
      c.f.another_save_world($.room, $.players, $.old_room, $.players);
      return null;
    } finally { R.release($); }
  });
  c.declare("another_safe_maps", function rule_another_safe_maps(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["room"]);
    return c.f.array_values(c.f.array_diff(c.f.array_keys(R.at(c.f.another_config(), "maps")), (R.bool((R.lookup($.room, "closed") != null)) ? R.at($.room, "closed") : R.record())));
    return null;
  });
  c.declare("another_tick", function rule_another_tick(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["room","players","now","started_at"], [0,1]);
    try {
      if (R.bool(!R.bool(!R.bool(R.lookup($.room, "result"))))) {
        return null;
      }
      $.last = R.copy((R.lookup($.room, "last_tick", true) ?? $.started_at));
      $.steps = R.record();
      $.cfg_tick = R.copy(c.f.another_config());
      $.warn_lead = R.copy((R.bool((R.lookup($.cfg_tick, "zone_warning") != null)) ? R.int(R.at($.cfg_tick, "zone_warning")) : 120));
      $.boundaries = R.copy(c.f.array_keys(R.at($.cfg_tick, "zones")));
      const _loop17Source = c.f.array_keys(R.at($.cfg_tick, "zones"));
      _loop17: for (const _loop17Key of R.keys(_loop17Source)) {
        c.tick();
        $.zsec = R.copy(_loop17Source[_loop17Key]);
        if (R.bool((R.bool((R.cmp($.warn_lead, 0) > 0)) && R.bool((R.cmp($.zsec, $.warn_lead) > 0))))) {
          R.child(R.slot($, "boundaries")).value = (R.num($.zsec) - R.num($.warn_lead));
        }
      }
      if (R.bool((R.lookup($.cfg_tick, "weather_schedule") != null))) {
        const _loop18Source = c.f.array_keys(R.at($.cfg_tick, "weather_schedule"));
        _loop18: for (const _loop18Key of R.keys(_loop18Source)) {
          c.tick();
          $.wsec = R.copy(_loop18Source[_loop18Key]);
          R.child(R.slot($, "boundaries")).value = R.copy($.wsec);
        }
      }
      R.child(R.slot($, "boundaries")).value = R.copy(R.at($.cfg_tick, "entry_close"));
      R.child(R.slot($, "boundaries")).value = R.copy(R.at($.cfg_tick, "deadline"));
      c.f.sort(R.slot($, "boundaries"));
      const _loop19Source = c.f.array_unique($.boundaries);
      _loop19: for (const _loop19Key of R.keys(_loop19Source)) {
        c.tick();
        $.seconds = R.copy(_loop19Source[_loop19Key]);
        if (R.bool((R.bool((R.cmp(R.add($.started_at, $.seconds), $.last) > 0)) && R.bool((R.cmp(R.add($.started_at, $.seconds), $.now) <= 0))))) {
          R.child(R.slot($, "steps")).value = R.add($.started_at, $.seconds);
        }
      }
      R.child(R.slot($, "steps")).value = R.copy($.now);
      const _loop20Source = c.f.array_unique($.steps);
      _loop20: for (const _loop20Key of R.keys(_loop20Source)) {
        c.tick();
        $.at = R.copy(_loop20Source[_loop20Key]);
        c.f.another_tick_at(R.slot($, "room"), R.slot($, "players"), $.at, $.started_at);
        R.child(R.slot($, "room"), "last_tick").value = R.copy($.at);
        if (R.bool(!R.bool(!R.bool(R.lookup($.room, "result"))))) {
          break _loop20;
        }
      }
      return null;
    } finally { R.release($); }
  });
  c.declare("another_tick_at", function rule_another_tick_at(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["room","players","now","started_at"], [0,1]);
    try {
      $.config = R.copy(c.f.another_config());
      if (R.bool(!R.bool(!R.bool(R.lookup($.room, "result"))))) {
        return null;
      }
      $.elapsed = R.copy(c.f.max(0, (R.num($.now) - R.num($.started_at))));
      R.child(R.slot($, "room"), "entry_closed").value = (R.cmp($.elapsed, (R.bool((R.lookup($.config, "entry_close") != null)) ? R.at($.config, "entry_close") : 600)) >= 0);
      $.prev_weather = R.copy((R.bool((R.lookup($.room, "weather") != null)) ? R.int(R.at($.room, "weather")) : 0));
      if (R.bool((R.lookup($.config, "weather_schedule") != null))) {
        const _loop21Source = R.at($.config, "weather_schedule");
        _loop21: for (const _loop21Key of R.keys(_loop21Source)) {
          c.tick();
          $.seconds = _loop21Key;
          $.weather = R.copy(_loop21Source[_loop21Key]);
          if (R.bool((R.cmp($.elapsed, $.seconds) >= 0))) {
            R.child(R.slot($, "room"), "weather").value = R.copy($.weather);
          }
        }
      }
      if (R.bool((R.bool((R.lookup($.room, "weather") != null)) && R.bool(!R.eq(R.int(R.at($.room, "weather")), $.prev_weather, true))))) {
        $.wcopy = R.dict([0, "⟪007342⟫", 2, "⟪007343⟫", 3, "⟪007344⟫", 4, "⟪007345⟫", 8, "⟪007346⟫"]);
        $.wname = R.copy((R.bool((R.lookup(R.lookup(R.lookup($.config, "weather_effects", true), R.at($.room, "weather"), true), "name") != null)) ? R.at(R.at(R.at($.config, "weather_effects"), R.at($.room, "weather")), "name") : "⟪007347⟫"));
        c.f.another_notice(R.slot($, "room"), (R.bool((R.lookup($.wcopy, R.at($.room, "weather")) != null)) ? R.at($.wcopy, R.at($.room, "weather")) : (R.str((R.str("⟪007348⟫") + R.str($.wname))) + R.str("。"))), $.now);
      }
      $.warn_lead = R.copy((R.bool((R.lookup($.config, "zone_warning") != null)) ? R.int(R.at($.config, "zone_warning")) : 120));
      if (R.bool((R.cmp($.warn_lead, 0) > 0))) {
        const _loop22Source = R.at($.config, "zones");
        _loop22: for (const _loop22Key of R.keys(_loop22Source)) {
          c.tick();
          $.seconds = _loop22Key;
          $.locations = R.copy(_loop22Source[_loop22Key]);
          if (R.bool((R.bool((R.bool((R.cmp($.elapsed, c.f.max(0, (R.num($.seconds) - R.num($.warn_lead)))) >= 0)) && R.bool((R.cmp($.elapsed, $.seconds) < 0)))) && R.bool(!R.bool(R.lookup(R.lookup($.room, "zone_warned", true), $.seconds)))))) {
            R.child(R.child(R.slot($, "room"), "zone_warned"), $.seconds).value = true;
            $.wnames = R.record();
            const _loop23Source = $.locations;
            _loop23: for (const _loop23Key of R.keys(_loop23Source)) {
              c.tick();
              $.pls = R.copy(_loop23Source[_loop23Key]);
              R.child(R.slot($, "wnames")).value = R.copy(R.at(R.at(R.at($.config, "maps"), $.pls), "name"));
            }
            $.rem = (R.num($.seconds) - R.num($.elapsed));
            $.rem_label = R.copy((R.bool(R.eq(R.arithmetic($.rem, "%", 60), 0, true)) ? (R.str(R.arithmetic($.rem, "/", 60)) + R.str("⟪007349⟫")) : (R.str($.rem) + R.str("⟪000091⟫"))));
            c.f.another_notice(R.slot($, "room"), (R.str((R.str((R.str((R.str("⟪007350⟫") + R.str(c.f.implode("、", $.wnames)))) + R.str("⟪007351⟫"))) + R.str($.rem_label))) + R.str("⟪007352⟫")), $.now);
          }
        }
      }
      $.closed = R.record();
      $.closed_at = R.record();
      const _loop24Source = R.at($.config, "zones");
      _loop24: for (const _loop24Key of R.keys(_loop24Source)) {
        c.tick();
        $.seconds = _loop24Key;
        $.locations = R.copy(_loop24Source[_loop24Key]);
        if (R.bool((R.cmp($.elapsed, $.seconds) >= 0))) {
          $.closed = R.copy(c.f.array_merge($.closed, $.locations));
          const _loop25Source = $.locations;
          _loop25: for (const _loop25Key of R.keys(_loop25Source)) {
            c.tick();
            $.location = R.copy(_loop25Source[_loop25Key]);
            R.child(R.slot($, "closed_at"), $.location).value = R.add($.started_at, $.seconds);
          }
        }
      }
      $.newly_closed = R.copy(c.f.array_diff($.closed, (R.bool((R.lookup($.room, "closed") != null)) ? R.at($.room, "closed") : R.record())));
      R.child(R.slot($, "room"), "closed").value = R.copy(c.f.array_values($.closed));
      if (R.bool($.newly_closed)) {
        $.names = R.record();
        const _loop26Source = $.newly_closed;
        _loop26: for (const _loop26Key of R.keys(_loop26Source)) {
          c.tick();
          $.pls = R.copy(_loop26Source[_loop26Key]);
          R.child(R.slot($, "names")).value = R.copy(R.at(R.at(R.at($.config, "maps"), $.pls), "name"));
        }
        c.f.another_notice(R.slot($, "room"), (R.str((R.str("⟪007353⟫") + R.str(c.f.implode("、", $.names)))) + R.str("。")), $.now);
      }
      const _loop27Source = $.players;
      _loop27: for (const _loop27Key of R.keys(_loop27Source)) {
        c.tick();
        R.alias(R.slot($, "p"), R.slot(_loop27Source, _loop27Key));
        if (R.bool((R.cmp(R.int(R.at($.p, "hp")), 0) <= 0))) {
          continue _loop27;
        }
        $.messages = R.record();
        c.f.another_tick_statuses(R.slot($, "p"), (R.bool((R.lookup($.closed_at, R.at($.p, "pls")) != null)) ? c.f.min($.now, (R.num(R.at($.closed_at, R.at($.p, "pls"))) - R.num(1))) : $.now), R.slot($, "messages"));
        const _loop28Source = $.messages;
        _loop28: for (const _loop28Key of R.keys(_loop28Source)) {
          c.tick();
          $.message = R.copy(_loop28Source[_loop28Key]);
          c.f.another_personal_notice(R.slot($, "p"), $.message, $.now);
        }
        if (R.bool((R.bool((R.cmp(R.at($.p, "hp"), 0) > 0)) && R.bool((R.lookup($.closed_at, R.at($.p, "pls")) != null))))) {
          R.child(R.slot($, "p"), "hp").value = 0;
          R.child(R.slot($, "p"), "state").value = 11;
          R.child(R.slot($, "p"), "deathtime").value = R.copy((R.child(R.slot($, "p"), "endtime").value = R.copy(R.at($.closed_at, R.at($.p, "pls")))));
          R.child(R.child(R.child(R.slot($, "p"), "clbpara"), "another"), "death_reason").value = "⟪007354⟫";
        }
        if (R.bool((R.bool(!R.bool(!R.bool(R.lookup(R.lookup(R.lookup($.p, "clbpara", true), "another", true), "rest")))) && R.bool((R.cmp(R.at($.p, "hp"), 0) > 0))))) {
          $.last = R.copy((R.bool((R.lookup(R.lookup(R.lookup($.p, "clbpara", true), "another", true), "rest_tick") != null)) ? R.at(R.at(R.at($.p, "clbpara"), "another"), "rest_tick") : $.now));
          $.dt = R.copy(c.f.max(0, (R.num($.now) - R.num($.last))));
          if (R.bool($.dt)) {
            $.multiplier = R.add(1, R.arithmetic(c.f.another_talent_value($.p, "I4"), "/", 100));
            const _loop29Source = R.list(["hp", "sp"]);
            _loop29: for (const _loop29Key of R.keys(_loop29Source)) {
              c.tick();
              $.stat = R.copy(_loop29Source[_loop29Key]);
              $.maximum = R.copy((R.bool(R.eq($.stat, "hp", true)) ? c.f.another_max_hp($.p) : c.f.another_max_sp($.p)));
              $.carry = R.copy((R.lookup(R.lookup(R.lookup($.p, "clbpara", true), "another", true), (R.str("rest_fraction_") + R.str($.stat)), true) ?? 0));
              $.gain = R.add($.carry, (R.num((R.num((R.num($.maximum) * R.num($.dt))) * R.num(R.at(R.at($.config, "action"), (R.str((R.str("rest_") + R.str($.stat))) + R.str("_fraction_per_second")))))) * R.num($.multiplier)));
              R.child(R.slot($, "p"), $.stat).value = R.copy(c.f.min($.maximum, R.add(R.at($.p, $.stat), R.int(c.f.floor($.gain)))));
              R.child(R.child(R.child(R.slot($, "p"), "clbpara"), "another"), (R.str("rest_fraction_") + R.str($.stat))).value = R.copy((R.bool((R.cmp(R.at($.p, $.stat), $.maximum) >= 0)) ? 0 : (R.num($.gain) - R.num(c.f.floor($.gain)))));
            }
            R.child(R.child(R.child(R.slot($, "p"), "clbpara"), "another"), "rest_tick").value = R.copy($.now);
          }
        }
      }
      R.remove($, "p");
      $.messages = R.record();
      c.f.another_items_tick(R.slot($, "room"), R.slot($, "players"), $.now, R.slot($, "messages"));
      const _loop30Source = $.messages;
      _loop30: for (const _loop30Key of R.keys(_loop30Source)) {
        c.tick();
        $.message = R.copy(_loop30Source[_loop30Key]);
        c.f.another_notice(R.slot($, "room"), $.message, $.now);
      }
      if (R.bool((R.lookup($.config, "npc_reinforcements") != null))) {
        const _loop31Source = R.at($.config, "npc_reinforcements");
        _loop31: for (const _loop31Key of R.keys(_loop31Source)) {
          c.tick();
          $.seconds = _loop31Key;
          $.spawns = R.copy(_loop31Source[_loop31Key]);
          if (R.bool((R.bool((R.cmp($.elapsed, $.seconds) < 0)) || R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.room, "reinforced", true), $.seconds))))))) {
            continue _loop31;
          }
          R.child(R.child(R.slot($, "room"), "reinforced"), $.seconds).value = true;
          const _loop32Source = $.spawns;
          _loop32: for (const _loop32Key of R.keys(_loop32Source)) {
            c.tick();
            $.spawn = R.copy(_loop32Source[_loop32Key]);
            if (R.bool(!R.bool(c.f.in_array(R.int(R.at($.spawn, "pls")), $.closed, true)))) {
              _loop33: for (($.i = 0); R.bool(((R.cmp($.i, R.at($.spawn, "count")) < 0))); R.increment(R.slot($, "i"), 1, true)) {
                c.tick();
                c.f.another_spawn_npc(R.slot($, "players"), R.at($.spawn, "template"), R.at($.spawn, "pls"), $.now);
              }
            }
          }
          c.f.another_notice(R.slot($, "room"), "⟪007355⟫", $.now);
        }
      }
      c.f.another_settle_deaths(R.slot($, "room"), R.slot($, "players"), $.now);
      if (R.bool((R.cmp($.elapsed, R.at($.config, "deadline")) >= 0))) {
        R.child(R.slot($, "room"), "result").value = R.dict(["kind", "timeout", "winners", R.record(), "time", R.add($.started_at, R.at($.config, "deadline"))]);
      } else {
        c.f.another_check_survival(R.slot($, "room"), $.players, $.now);
      }
      return null;
    } finally { R.release($); }
  });
  c.declare("another_settle_deaths", function rule_another_settle_deaths(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["room","players","now"], [0,1]);
    try {
      $.config = R.copy(c.f.another_config());
      const _loop34Source = c.f.array_keys($.players);
      _loop34: for (const _loop34Key of R.keys(_loop34Source)) {
        c.tick();
        $.pid = R.copy(_loop34Source[_loop34Key]);
        if (R.bool((R.bool((R.cmp(R.at(R.at($.players, $.pid), "hp"), 0) > 0)) || R.bool(!R.bool(!R.bool(R.lookup(R.lookup(R.lookup(R.lookup($.players, $.pid, true), "clbpara", true), "another", true), "death_settled"))))))) {
          continue _loop34;
        }
        R.alias(R.slot($, "dead"), R.child(R.slot($, "players"), $.pid));
        R.child(R.child(R.child(R.slot($, "dead"), "clbpara"), "another"), "death_settled").value = true;
        if (R.bool(!R.bool(R.lookup($.dead, "deathtime")))) {
          R.child(R.slot($, "dead"), "deathtime").value = R.copy($.now);
        }
        R.child(R.slot($, "dead"), "endtime").value = R.copy(R.at($.dead, "deathtime"));
        if (R.bool((R.cmp(R.at($.dead, "state"), 10) < 0))) {
          R.child(R.slot($, "dead"), "state").value = 20;
        }
        $.killer = R.copy((R.bool((R.lookup(R.lookup(R.lookup($.dead, "clbpara", true), "another", true), "killer") != null)) ? R.int(R.at(R.at(R.at($.dead, "clbpara"), "another"), "killer")) : R.int(R.at($.dead, "bid"))));
        if (R.bool(!R.bool(R.at($.dead, "type")))) {
          c.f.another_notice(R.slot($, "room"), (R.str(c.f.another_name($.dead)) + R.str("⟪007356⟫")), $.now);
          $.dead_owner = R.copy(c.f.another_owner($.dead));
          if (R.bool(!R.eq($.dead_owner, "", true))) {
            const _loop35Source = $.players;
            _loop35: for (const _loop35Key of R.keys(_loop35Source)) {
              c.tick();
              $.sib_id = _loop35Key;
              R.alias(R.slot($, "sib"), R.slot(_loop35Source, _loop35Key));
              if (R.bool((R.bool((R.bool((R.bool(R.at($.sib, "type")) || R.bool(R.eq($.sib_id, $.pid, true)))) || R.bool(!R.eq(c.f.another_owner($.sib), $.dead_owner, true)))) || R.bool((R.cmp(R.at($.sib, "hp"), 0) <= 0))))) {
                continue _loop35;
              }
              c.f.another_personal_notice(R.slot($, "sib"), (R.str((R.str("⟪007357⟫") + R.str(c.f.another_name($.dead)))) + R.str("⟪007358⟫")), $.now);
              c.f.another_personal_notice(R.slot($, "dead"), "⟪007359⟫", $.now);
            }
          }
          R.remove($, "sib");
        }
        $.messages = R.record();
        if (R.bool((R.bool((R.bool((R.bool($.killer) && R.bool((R.lookup($.players, $.killer) != null)))) && R.bool(!R.eq($.killer, $.pid, true)))) && R.bool(!R.eq(R.int(R.at($.dead, "state")), 11, true))))) {
          c.f.another_combat_rewards(R.child(R.slot($, "players"), $.killer), R.slot($, "dead"), R.slot($, "players"), R.slot($, "room"), $.now, R.slot($, "messages"));
          const _loop36Source = $.messages;
          _loop36: for (const _loop36Key of R.keys(_loop36Source)) {
            c.tick();
            $.message = R.copy(_loop36Source[_loop36Key]);
            c.f.another_personal_notice(R.child(R.slot($, "players"), $.killer), $.message, $.now);
          }
        } else {
          $.environment = R.dict(["pid", 0, "type", 1, "name", "⟪007360⟫"]);
          c.f.another_combat_rewards(R.slot($, "environment"), R.slot($, "dead"), R.slot($, "players"), R.slot($, "room"), $.now, R.slot($, "messages"));
        }
        R.remove($, "dead");
      }
      return null;
    } finally { R.release($); }
  });
  c.declare("another_mirror_pool", function rule_another_mirror_pool(..._args) {
    const $ = R.bindArgs(R.scope(), _args, []);
    try {
      R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
      R.alias(R.slot($, "gtablepre"), R.slot(c.globals, "gtablepre"));
      $.pool = R.record();
      $.result = R.copy($.db.query(("SELECT gid,clbpara FROM " + R.str($.gtablepre) + "winners WHERE clbpara LIKE '%another_victors%'")));
      _loop37: while (R.bool(($.row = R.copy($.db.fetch_array($.result))))) {
        c.tick();
        $.para = R.copy(c.f.another_decode(R.at($.row, "clbpara")));
        if (R.bool(!R.bool((R.lookup($.para, "another_victors") != null)))) {
          continue _loop37;
        }
        const _loop38Source = R.at($.para, "another_victors");
        _loop38: for (const _loop38Key of R.keys(_loop38Source)) {
          c.tick();
          $.victor = R.copy(_loop38Source[_loop38Key]);
          R.child(R.slot($, "pool")).value = R.copy($.victor);
        }
      }
      return $.pool;
      return null;
    } finally { R.release($); }
  });
  c.declare("another_spawn_mirrors", function rule_another_spawn_mirrors(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["room","players","now","started_at"], [0,1]);
    try {
      $.config = R.copy(c.f.another_config());
      if (R.bool((R.bool(!R.bool(!R.bool(R.lookup($.room, "mirrors_spawned")))) || R.bool((R.cmp((R.num($.now) - R.num($.started_at)), R.at(R.at($.config, "mirrors"), "spawn_at")) < 0))))) {
        return null;
      }
      R.child(R.slot($, "room"), "mirrors_spawned").value = true;
      $.pool = R.copy(c.f.another_mirror_pool());
      $.safe = R.copy(c.f.another_safe_maps($.room));
      if (R.bool((R.bool(!R.bool($.pool)) || R.bool(!R.bool($.safe))))) {
        return null;
      }
      c.f.shuffle(R.slot($, "pool"));
      $.spawned_names = R.record();
      const _loop39Source = c.f.array_slice($.pool, 0, R.at(R.at($.config, "mirrors"), "count"));
      _loop39: for (const _loop39Key of R.keys(_loop39Source)) {
        c.tick();
        $.snapshot = R.copy(_loop39Source[_loop39Key]);
        c.f.another_spawn_npc(R.slot($, "players"), "mirror", R.at($.safe, c.f.array_rand($.safe)), $.now, $.snapshot);
        $.id = R.copy(c.f.array_key_last($.players));
        $.mirror = R.copy(R.at($.players, $.id));
        R.child(R.slot($, "spawned_names")).value = R.copy(c.f.another_name($.mirror));
        if (R.bool(c.f.another_talent($.mirror, "IU"))) {
          _loop40: for (($.i = 0); R.bool(((R.cmp($.i, 3) < 0))); R.increment(R.slot($, "i"), 1, true)) {
            c.tick();
            $.tid = R.copy(c.f.another_next_id(R.slot($, "room")));
            R.child(R.child(R.slot($, "room"), "traps"), $.tid).value = R.dict([
              "id", R.copy($.tid),
              "pls", R.int(R.at($.mirror, "pls")),
              "owner", R.copy($.id),
              "item", R.copy(c.f.another_item_make("trap_combo")),
              "catalog", "trap_combo",
              "hide", (R.num(1) - R.num(R.arithmetic(c.f.another_talent_value($.mirror, "I2"), "/", 100))),
              "gold", true
            ]);
          }
        }
      }
      c.f.another_notice(R.slot($, "room"), (R.str((R.str("⟪007361⟫") + R.str(c.f.implode("、", $.spawned_names)))) + R.str("⟪007362⟫")), $.now);
      return null;
    } finally { R.release($); }
  });
  c.declare("another_record_result", function rule_another_record_result(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["room","players"], [0,1]);
    try {
      R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
      R.alias(R.slot($, "gtablepre"), R.slot(c.globals, "gtablepre"));
      R.alias(R.slot($, "gamenum"), R.slot(c.globals, "gamenum"));
      R.alias(R.slot($, "gamevars"), R.slot(c.globals, "gamevars"));
      R.alias(R.slot($, "gamestate"), R.slot(c.globals, "gamestate"));
      if (R.bool((R.bool(!R.bool(R.lookup($.room, "result"))) || R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.room, "result", true), "recorded"))))))) {
        return null;
      }
      R.alias(R.slot($, "result"), R.child(R.slot($, "room"), "result"));
      R.child(R.slot($, "result"), "recorded").value = true;
      $.snapshots = R.record();
      $.owners = R.record();
      $.winner_name = "";
      const _loop41Source = R.at($.result, "winners");
      _loop41: for (const _loop41Key of R.keys(_loop41Source)) {
        c.tick();
        $.pid = R.copy(_loop41Source[_loop41Key]);
        R.alias(R.slot($, "p"), R.child(R.slot($, "players"), $.pid));
        R.child(R.child(R.child(R.slot($, "p"), "clbpara"), "another"), "won").value = true;
        if (R.bool((R.cmp(R.at($.p, "hp"), 0) > 0))) {
          R.child(R.slot($, "p"), "state").value = R.copy((R.bool(R.eq(R.at($.result, "kind"), "escape", true)) ? 6 : 5));
        }
        R.child(R.slot($, "owners"), c.f.another_owner($.p)).value = true;
        if (R.bool(R.eq($.winner_name, "", true))) {
          $.winner_name = R.copy(c.f.another_owner($.p));
        }
        $.snapshot = R.dict(["name", R.copy(c.f.another_name($.p)), "talents", R.copy(R.at(R.at(R.at($.p, "clbpara"), "another"), "talents"))]);
        const _loop42Source = R.list(["lvl", "mhp", "msp", "att", "def"]);
        _loop42: for (const _loop42Key of R.keys(_loop42Source)) {
          c.tick();
          $.key = R.copy(_loop42Source[_loop42Key]);
          R.child(R.slot($, "snapshot"), $.key).value = R.int(R.at($.p, $.key));
        }
        R.child(R.slot($, "snapshots")).value = R.copy($.snapshot);
        c.f.player_save($.p);
        R.remove($, "p");
      }
      $.stored = R.copy($.room);
      R.remove($.stored, "ground");
      R.remove($.stored, "traps");
      R.remove($.stored, "deliveries");
      R.child(R.slot($, "gamevars"), "another").value = R.copy($.stored);
      c.f.save_gameinfo();
      $.entered = false;
      $.best_kills = (-R.num(1));
      $.best_name = "";
      const _loop43Source = $.players;
      _loop43: for (const _loop43Key of R.keys(_loop43Source)) {
        c.tick();
        $.p = R.copy(_loop43Source[_loop43Key]);
        if (R.bool(!R.bool(R.at($.p, "type")))) {
          $.entered = true;
          if (R.bool((R.cmp(R.at($.p, "killnum"), $.best_kills) > 0))) {
            $.best_kills = R.copy(R.at($.p, "killnum"));
            $.best_name = R.copy(c.f.another_name($.p));
          }
        }
      }
      c.f.gameover(R.at($.result, "time"), (R.bool(!R.eq($.winner_name, "", true)) ? (R.bool(R.eq(R.at($.result, "kind"), "escape", true)) ? "end3" : "end2") : (R.bool($.entered) ? "end1" : "end4")), $.winner_name);
      if (R.bool($.entered)) {
        $.db.array_update((R.str($.gtablepre) + R.str("winners")), R.dict(["hkp", R.copy($.best_name)]), (R.str("gid=") + R.str(R.int($.gamenum))));
      }
      if (R.bool($.snapshots)) {
        $.db.array_update((R.str($.gtablepre) + R.str("winners")), R.dict(["clbpara", R.copy(c.f.json_encode(R.dict(["another_victors", R.copy($.snapshots)]), c.constant("JSON_UNESCAPED_UNICODE")))]), (R.str("gid=") + R.str(R.int($.gamenum))));
      }
      return null;
    } finally { R.release($); }
  });
  c.declare("another_current_player_ids", function rule_another_current_player_ids(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["players","owner"]);
    $.ids = R.record();
    const _loop44Source = $.players;
    _loop44: for (const _loop44Key of R.keys(_loop44Source)) {
      c.tick();
      $.pid = _loop44Key;
      $.p = R.copy(_loop44Source[_loop44Key]);
      if (R.bool((R.bool(!R.bool(R.at($.p, "type"))) && R.bool(R.eq(c.f.another_owner($.p), $.owner, true))))) {
        R.child(R.slot($, "ids")).value = R.int($.pid);
      }
    }
    c.f.sort(R.slot($, "ids"));
    return $.ids;
    return null;
  });
  c.declare("another_authorized_user", function rule_another_authorized_user(..._args) {
    const $ = R.bindArgs(R.scope(), _args, []);
    try {
      R.alias(R.slot($, "udata"), R.slot(c.globals, "udata"));
      R.alias(R.slot($, "cpass"), R.slot(c.globals, "cpass"));
      if (R.bool((R.bool((R.bool((R.bool(!R.bool($.udata)) || R.bool(!R.bool(c.f.is_string($.cpass))))) || R.bool(!R.bool(c.f.hash_equals(R.str(R.at($.udata, "password")), $.cpass))))) || R.bool((R.cmp(R.int(R.at($.udata, "groupid")), 0) <= 0))))) {
        throw c.create("RuntimeException", ["⟪007363⟫"]);
      }
      return $.udata;
      return null;
    } finally { R.release($); }
  });
  c.declare("another_csrf", function rule_another_csrf(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["user"]);
    try {
      R.alias(R.slot($, "groomid"), R.slot(c.globals, "groomid"));
      R.alias(R.slot($, "gamenum"), R.slot(c.globals, "gamenum"));
      return c.f.hash_hmac("sha256", (R.str((R.str((R.str((R.str((R.str("ANOTHER:") + R.str($.groomid))) + R.str(":"))) + R.str($.gamenum))) + R.str(":"))) + R.str(R.at($.user, "uid"))), R.str(R.at($.user, "password")));
      return null;
    } finally { R.release($); }
  });
  c.declare("another_join", function rule_another_join(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["user","input","room","players","now"], [2,3]);
    try {
      if (R.bool((R.bool(!R.bool(!R.bool(R.lookup($.room, "entry_closed")))) || R.bool(!R.bool(!R.bool(R.lookup($.room, "result"))))))) {
        throw c.create("RuntimeException", ["⟪007364⟫"]);
      }
      if (R.bool(c.f.another_current_player_ids($.players, R.at($.user, "username")))) {
        return null;
      }
      $.count = R.copy((R.bool((R.lookup($.input, "controls") != null)) ? R.int(R.at($.input, "controls")) : 1));
      if (R.bool(!R.bool(c.f.in_array($.count, R.list([1, 2]), true)))) {
        throw c.create("RuntimeException", ["⟪007365⟫"]);
      }
      $.talents = R.record();
      $.error = "";
      _loop45: for (($.i = 1); R.bool(((R.cmp($.i, $.count) <= 0))); R.increment(R.slot($, "i"), 1, true)) {
        c.tick();
        R.child(R.slot($, "talents"), $.i).value = R.copy(c.f.another_validate_talents((R.bool((R.lookup($.input, (R.str("talents") + R.str($.i))) != null)) ? R.at($.input, (R.str("talents") + R.str($.i))) : R.record()), R.slot($, "error")));
        if (R.bool(R.eq(R.at($.talents, $.i), false, true))) {
          throw c.create("RuntimeException", [(R.str((R.str((R.str("⟪007366⟫") + R.str($.i))) + R.str("："))) + R.str($.error))]);
        }
      }
      $.config = R.copy(c.f.another_config());
      $.team = (R.str("AN") + R.str(R.at($.user, "uid")));
      const _loop46Source = $.talents;
      _loop46: for (const _loop46Key of R.keys(_loop46Source)) {
        c.tick();
        $.slot = _loop46Key;
        $.talent = R.copy(_loop46Source[_loop46Key]);
        $.p = R.copy(c.f.another_empty_player());
        R.child(R.slot($, "p"), "name").value = R.copy((R.bool(R.eq($.slot, 1, true)) ? R.at($.user, "username") : (R.str((R.str((R.str("AN2:") + R.str(R.at($.user, "uid")))) + R.str(":"))) + R.str(c.f.bin2hex(c.f.random_bytes(3))))));
        R.child(R.slot($, "p"), "pass").value = R.copy(R.at($.user, "password"));
        R.child(R.slot($, "p"), "ip").value = R.copy(R.at($.user, "ip"));
        R.child(R.slot($, "p"), "gd").value = R.copy((R.bool((R.bool((R.lookup($.user, "gender") != null)) && R.bool(R.eq(R.at($.user, "gender"), "f", true)))) ? "f" : "m"));
        R.child(R.slot($, "p"), "icon").value = R.copy(R.at($.user, "icon"));
        R.child(R.slot($, "p"), "teamID").value = R.copy($.team);
        R.child(R.slot($, "p"), "validtime").value = R.copy((R.child(R.slot($, "p"), "endtime").value = R.copy($.now)));
        R.child(R.slot($, "p"), "pls").value = R.copy(R.at($.config, "start_map"));
        R.child(R.child(R.slot($, "p"), "clbpara"), "another").value = R.dict([
          "owner", R.copy(R.at($.user, "username")),
          "owner_uid", R.int(R.at($.user, "uid")),
          "slot", R.copy($.slot),
          "display_name", (R.str(R.at($.user, "username")) + R.str((R.bool(R.eq($.count, 2, true)) ? (R.bool(R.eq($.slot, 1, true)) ? "①" : "②") : ""))),
          "talents", R.copy($.talent),
          "rep", R.copy(R.at(R.at($.config, "economy"), "start_rep")),
          "messages", R.record(),
          "notices", R.record(),
          "known_players", R.record(),
          "known_ground", R.record(),
          "request_seq", 0
        ]);
        R.child(R.slot($, "p"), "money").value = R.int(c.f.floor((R.num(R.at(R.at($.config, "economy"), "start_money")) * R.num(R.add(1, R.arithmetic(c.f.another_talent_value($.p, "C4"), "/", 100))))));
        R.child(R.slot($, "p"), "hp").value = R.copy(c.f.another_max_hp($.p));
        R.child(R.slot($, "p"), "sp").value = R.copy(c.f.another_max_sp($.p));
        c.f.another_item_add(R.slot($, "p"), c.f.another_item_make("heal", 2));
        c.f.another_item_add(R.slot($, "p"), c.f.another_item_make("stamina"));
        c.f.another_item_set(R.slot($, "p"), "arb", c.f.another_item_make("armor"));
        const _loop47Source = R.at($.room, "ground");
        _loop47: for (const _loop47Key of R.keys(_loop47Source)) {
          c.tick();
          $.id = _loop47Key;
          $.object = R.copy(_loop47Source[_loop47Key]);
          if (R.bool((R.bool(R.eq(R.at($.object, "pls"), R.at($.config, "start_map"), true)) && R.bool(R.eq(c.f.substr(R.at(R.at($.object, "item"), "kind"), 0, 1), "W", true))))) {
            R.child(R.child(R.child(R.child(R.slot($, "p"), "clbpara"), "another"), "known_ground"), $.id).value = true;
          }
        }
        $.p = R.copy(c.f.another_insert_player($.p));
        R.child(R.slot($, "players"), R.at($.p, "pid")).value = R.copy($.p);
      }
      $.ids = R.copy(c.f.another_current_player_ids($.players, R.at($.user, "username")));
      R.child(R.child(R.child(R.child(R.slot($, "players"), R.at($.ids, 0)), "clbpara"), "another"), "active_pid").value = R.copy(R.at($.ids, 0));
      if (R.bool(R.eq($.count, 2, true))) {
        const _loop48Source = $.ids;
        _loop48: for (const _loop48Key of R.keys(_loop48Source)) {
          c.tick();
          $.cid = R.copy(_loop48Source[_loop48Key]);
          c.f.another_personal_notice(R.child(R.slot($, "players"), $.cid), "⟪007367⟫", $.now);
        }
      }
      R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
      R.alias(R.slot($, "gtablepre"), R.slot(c.globals, "gtablepre"));
      R.alias(R.slot($, "gamenum"), R.slot(c.globals, "gamenum"));
      $.db.array_update((R.str($.gtablepre) + R.str("users")), R.dict(["lastgame", R.copy($.gamenum)]), (R.str("uid=") + R.str(R.int(R.at($.user, "uid")))));
      c.f.another_notice(R.slot($, "room"), (R.str((R.str(R.at($.user, "username")) + R.str((R.bool(R.eq($.count, 2, true)) ? "⟪007368⟫" : "")))) + R.str("⟪007369⟫")), $.now);
      return null;
    } finally { R.release($); }
  });
  c.declare("another_switch_notice", function rule_another_switch_notice(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["players","to","now"], [0]);
    try {
      if (R.bool(!R.bool((R.lookup($.players, $.to) != null)))) {
        return null;
      }
      $.cfg = R.copy(c.f.another_config());
      $.place = R.copy((R.bool((R.lookup(R.lookup(R.lookup($.cfg, "maps", true), R.at(R.at($.players, $.to), "pls"), true), "name") != null)) ? R.at(R.at(R.at($.cfg, "maps"), R.at(R.at($.players, $.to), "pls")), "name") : "⟪007155⟫"));
      $.msg = R.copy((R.bool((R.cmp(R.at(R.at($.players, $.to), "hp"), 0) > 0)) ? (R.str((R.str((R.str((R.str("⟪007370⟫") + R.str($.place))) + R.str("⟪007371⟫"))) + R.str(c.f.another_name(R.at($.players, $.to))))) + R.str("⟪007372⟫")) : (R.str((R.str((R.str((R.str("⟪007373⟫") + R.str($.place))) + R.str("⟪007374⟫"))) + R.str(c.f.another_name(R.at($.players, $.to))))) + R.str("⟪007375⟫"))));
      c.f.another_personal_notice(R.child(R.slot($, "players"), $.to), $.msg, $.now);
      return null;
    } finally { R.release($); }
  });
  c.declare("another_team_members", function rule_another_team_members(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["players","winner"]);
    $.ids = R.record();
    const _loop49Source = $.players;
    _loop49: for (const _loop49Key of R.keys(_loop49Source)) {
      c.tick();
      $.pid = _loop49Key;
      $.p = R.copy(_loop49Source[_loop49Key]);
      if (R.bool((R.bool(!R.bool(R.at($.p, "type"))) && R.bool((R.bool(R.eq($.pid, R.at($.winner, "pid"))) || R.bool(c.f.another_talent_same_team($.p, $.winner))))))) {
        R.child(R.slot($, "ids")).value = R.int($.pid);
      }
    }
    return $.ids;
    return null;
  });
  c.declare("another_check_survival", function rule_another_check_survival(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["room","players","now"], [0]);
    try {
      if (R.bool(!R.bool(!R.bool(R.lookup($.room, "result"))))) {
        return null;
      }
      $.alive = R.record();
      $.entered = 0;
      const _loop50Source = $.players;
      _loop50: for (const _loop50Key of R.keys(_loop50Source)) {
        c.tick();
        $.p = R.copy(_loop50Source[_loop50Key]);
        if (R.bool(R.at($.p, "type"))) {
          continue _loop50;
        }
        R.increment(R.slot($, "entered"), 1, true);
        if (R.bool((R.cmp(R.at($.p, "hp"), 0) > 0))) {
          R.child(R.slot($, "alive")).value = R.copy($.p);
        }
      }
      if (R.bool(!R.bool($.entered))) {
        return null;
      }
      if (R.bool(!R.bool($.alive))) {
        R.child(R.slot($, "room"), "result").value = R.dict(["kind", "annihilation", "winners", R.record(), "time", R.copy($.now)]);
        return null;
      }
      if (R.bool(!R.bool(R.lookup($.room, "entry_closed")))) {
        return null;
      }
      $.winner = R.copy(R.at($.alive, 0));
      const _loop51Source = $.alive;
      _loop51: for (const _loop51Key of R.keys(_loop51Source)) {
        c.tick();
        $.p = R.copy(_loop51Source[_loop51Key]);
        if (R.bool((R.bool(!R.eq(R.at($.p, "pid"), R.at($.winner, "pid"))) && R.bool(!R.bool(c.f.another_talent_same_team($.p, $.winner)))))) {
          return null;
        }
      }
      R.child(R.slot($, "room"), "result").value = R.dict(["kind", "survival", "winners", R.copy(c.f.another_team_members($.players, $.winner)), "time", R.copy($.now)]);
      return null;
    } finally { R.release($); }
  });
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  return 1;
}
