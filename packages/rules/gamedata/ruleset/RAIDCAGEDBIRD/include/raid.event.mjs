// BUFFALO · gamedata/ruleset/RAIDCAGEDBIRD/include/raid.event.php · f9b507c
import * as R from "../../../../../engine/values.mjs"

export default function run(c, $) {
  c.declare("raid_event_cfg", function rule_raid_event_cfg(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["section","keys","default"]);
    if (_args.length <= 2) $.default = null;
    $.cfg = R.copy(c.f.raid_get_config($.section));
    if (R.bool(!R.bool(c.f.is_array($.keys)))) {
      $.keys = R.list([R.copy($.keys)]);
    }
    const _loop1Source = $.keys;
    _loop1: for (const _loop1Key of R.keys(_loop1Source)) {
      c.tick();
      $.key = R.copy(_loop1Source[_loop1Key]);
      if (R.bool(c.f.array_key_exists($.key, $.cfg))) {
        return R.at($.cfg, $.key);
      }
    }
    return $.default;
    return null;
  });
  c.declare("raid_event_location_label", function rule_raid_event_location_label(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["pls"]);
    try {
      R.alias(R.slot($, "plsinfo"), R.slot(c.globals, "plsinfo"));
      $.pls = R.copy(c.f.intval($.pls));
      return (R.bool((R.lookup($.plsinfo, $.pls) != null)) ? R.at($.plsinfo, $.pls) : R.str($.pls));
      return null;
    } finally { R.release($); }
  });
  c.declare("raid_event_state", function rule_raid_event_state(..._args) {
    const $ = R.bindArgs(R.scope(), _args, []);
    try {
      R.alias(R.slot($, "gamevars"), R.slot(c.globals, "gamevars"));
      if (R.bool(!R.bool(c.f.is_array($.gamevars)))) {
        $.gamevars = R.record();
      }
      if (R.bool((R.bool(!R.bool(R.lookup($.gamevars, "raid"))) || R.bool(!R.bool(c.f.is_array(R.at($.gamevars, "raid"))))))) {
        R.child(R.slot($, "gamevars"), "raid").value = R.record();
      }
      R.alias(R.slot($, "state"), R.child(R.slot($, "gamevars"), "raid"));
      $.defaults = c.table("RAIDCAGEDBIRD/extra/raid.event","defaults");
      const _loop2Source = $.defaults;
      _loop2: for (const _loop2Key of R.keys(_loop2Source)) {
        c.tick();
        $.key = _loop2Key;
        $.value = R.copy(_loop2Source[_loop2Key]);
        if (R.bool(!R.bool((R.lookup($.state, $.key) != null)))) {
          R.child(R.slot($, "state"), $.key).value = R.copy($.value);
        }
      }
      if (R.bool(!R.bool(c.f.is_array(R.at($.state, "boss"))))) {
        R.child(R.slot($, "state"), "boss").value = R.copy(R.at($.defaults, "boss"));
      }
      return R.slot($, "state");
      return null;
    } finally { R.release($); }
  });
  c.declare("raid_event_save_state", function rule_raid_event_save_state(..._args) {
    const $ = R.bindArgs(R.scope(), _args, []);
    try {
      R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
      R.alias(R.slot($, "gtablepre"), R.slot(c.globals, "gtablepre"));
      R.alias(R.slot($, "groomid"), R.slot(c.globals, "groomid"));
      R.alias(R.slot($, "gamevars"), R.slot(c.globals, "gamevars"));
      if (R.bool((R.bool(!R.bool(($.db != null))) || R.bool(!R.bool(($.gtablepre != null)))))) {
        return null;
      }
      $.room_id = R.copy(c.f.intval((R.bool(($.groomid != null)) ? $.groomid : 0)));
      $.json = R.copy(c.f.json_encode($.gamevars, c.constant("JSON_UNESCAPED_UNICODE")));
      $.db.array_update((R.str($.gtablepre) + "game"), R.dict(["gamevars", R.copy($.json)]), ("groomid='" + R.str($.room_id) + "'"));
      return null;
    } finally { R.release($); }
  });
  c.declare("raid_event_initialize_round", function rule_raid_event_initialize_round(..._args) {
    const $ = R.bindArgs(R.scope(), _args, []);
    try {
      R.alias(R.slot($, "state"), c.f.raid_event_state());
      $.reset = c.table("RAIDCAGEDBIRD/extra/raid.event","reset");
      const _loop3Source = $.reset;
      _loop3: for (const _loop3Key of R.keys(_loop3Source)) {
        c.tick();
        $.key = _loop3Key;
        $.value = R.copy(_loop3Source[_loop3Key]);
        R.child(R.slot($, "state"), $.key).value = R.copy($.value);
      }
      c.f.raid_event_save_state();
      return $.state;
      return null;
    } finally { R.release($); }
  });
  c.declare("raid_event_prepare_clbpara", function rule_raid_event_prepare_clbpara(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data"], [0]);
    try {
      if (R.bool((R.bool(!R.bool((R.lookup($.data, "clbpara") != null))) || R.bool(!R.bool(c.f.is_array(R.at($.data, "clbpara"))))))) {
        R.child(R.slot($, "data"), "clbpara").value = R.copy((R.bool(c.f.function_exists("get_clbpara")) ? c.f.get_clbpara((R.bool((R.lookup($.data, "clbpara") != null)) ? R.at($.data, "clbpara") : "")) : c.f.raid_decode_itempara((R.bool((R.lookup($.data, "clbpara") != null)) ? R.at($.data, "clbpara") : ""))));
      }
      if (R.bool(!R.bool(c.f.is_array(R.at($.data, "clbpara"))))) {
        R.child(R.slot($, "data"), "clbpara").value = R.record();
      }
      if (R.bool((R.bool(!R.bool(R.lookup(R.lookup($.data, "clbpara", true), "raid"))) || R.bool(!R.bool(c.f.is_array(R.at(R.at($.data, "clbpara"), "raid"))))))) {
        R.child(R.child(R.slot($, "data"), "clbpara"), "raid").value = R.record();
      }
      return null;
    } finally { R.release($); }
  });
  c.declare("raid_event_is_boss", function rule_raid_event_is_boss(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data"]);
    if (R.bool(!R.bool(c.f.is_array($.data)))) {
      return false;
    }
    if (R.bool((R.bool(c.f.function_exists("raid_is_boss")) && R.bool(c.f.raid_is_boss($.data))))) {
      return true;
    }
    $.boss_type = R.copy(c.f.intval(c.f.raid_event_cfg("boss", "type", 94)));
    return R.eq(c.f.intval((R.bool((R.lookup($.data, "type") != null)) ? R.at($.data, "type") : (-R.num(1)))), $.boss_type, true);
    return null;
  });
  c.declare("raid_event_is_container", function rule_raid_event_is_container(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data"]);
    if (R.bool(!R.bool(c.f.is_array($.data)))) {
      return false;
    }
    $.cfg = R.copy(c.f.raid_get_config("containers"));
    $.container_type = R.copy(c.f.intval((R.bool((R.lookup($.cfg, "type") != null)) ? R.at($.cfg, "type") : 93)));
    return R.eq(c.f.intval((R.bool((R.lookup($.data, "type") != null)) ? R.at($.data, "type") : (-R.num(1)))), $.container_type, true);
    return null;
  });
  c.declare("raid_event_choose_spawn_location", function rule_raid_event_choose_spawn_location(..._args) {
    const $ = R.bindArgs(R.scope(), _args, []);
    try {
      $.safe = R.copy(c.f.raid_get_config("safe_locations"));
      if (R.bool((R.bool(!R.bool($.safe)) || R.bool(!R.bool(c.f.is_array($.safe)))))) {
        R.alias(R.slot($, "plsinfo"), R.slot(c.globals, "plsinfo"));
        $.safe = R.copy((R.bool((R.bool(($.plsinfo != null)) && R.bool(c.f.is_array($.plsinfo)))) ? c.f.array_keys($.plsinfo) : R.list([1])));
      }
      $.safe = R.copy(c.f.array_values(c.f.array_unique(c.f.array_map("intval", $.safe))));
      $.source_pls = R.copy(c.f.intval(c.f.raid_event_cfg("pve", "source_location", 121)));
      $.sanctuaries = R.copy((R.bool(c.f.function_exists("raid_get_sanctuary_locations")) ? c.f.raid_get_sanctuary_locations() : R.record()));
      $.safe = R.copy(c.f.array_values(c.f.array_diff($.safe, c.f.array_merge(R.list([R.copy($.source_pls)]), $.sanctuaries))));
      if (R.bool(c.f.function_exists("get_safe_plslist"))) {
        $.current_safe = R.copy(c.f.array_map("intval", c.f.get_safe_plslist(0)));
        $.intersection = R.copy(c.f.array_values(c.f.array_intersect($.safe, $.current_safe)));
        if (R.bool(!R.bool(!R.bool($.intersection)))) {
          $.safe = R.copy($.intersection);
        }
      }
      if (R.bool(!R.bool($.safe))) {
        $.safe = R.list([1]);
      }
      return c.f.intval(R.at($.safe, c.f.array_rand($.safe)));
      return null;
    } finally { R.release($); }
  });
  c.declare("raid_spawn_boss", function rule_raid_spawn_boss(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["current_data"], [0]);
    if (_args.length <= 0) $.current_data = null;
    try {
      R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
      R.alias(R.slot($, "tablepre"), R.slot(c.globals, "tablepre"));
      R.alias(R.slot($, "now"), R.slot(c.globals, "now"));
      R.alias(R.slot($, "state"), c.f.raid_event_state());
      if (R.bool(!R.bool(!R.bool(R.lookup($.state, "boss_spawned"))))) {
        return c.f.intval(R.at($.state, "boss_pid"));
      }
      $.boss_cfg = R.copy(c.f.raid_get_config("boss"));
      $.type = R.copy(c.f.intval((R.bool((R.lookup($.boss_cfg, "type") != null)) ? R.at($.boss_cfg, "type") : 94)));
      $.sub = R.copy(c.f.intval((R.bool((R.lookup($.boss_cfg, "sub") != null)) ? R.at($.boss_cfg, "sub") : 0)));
      $.spawn_pls = R.copy(c.f.raid_event_choose_spawn_location());
      $.custom = R.dict(["pls", R.copy($.spawn_pls), "clbpara", R.dict(["raid", R.dict(["role", "boss", "immune_to_wipe", true, "charging", 0]), "skill", R.list(["raid_cagedbird"])])]);
      $.ids = R.copy((R.bool(c.f.function_exists("addnpc")) ? c.f.addnpc($.type, $.sub, 1, 0, $.custom) : R.record()));
      $.pid = R.copy((R.bool((R.bool(!R.bool(!R.bool($.ids))) && R.bool(c.f.is_array($.ids)))) ? c.f.intval(c.f.reset($.ids)) : 0));
      if (R.bool((R.cmp($.pid, 0) <= 0))) {
        return 0;
      }
      R.child(R.slot($, "state"), "boss_spawned").value = 1;
      R.child(R.slot($, "state"), "boss_pid").value = R.copy($.pid);
      R.child(R.slot($, "state"), "boss_pls").value = R.copy($.spawn_pls);
      R.child(R.slot($, "state"), "boss_charging").value = 0;
      R.child(R.slot($, "state"), "boss_charge_remaining").value = 0;
      R.child(R.slot($, "state"), "boss_action_counter").value = 0;
      R.child(R.slot($, "state"), "boss_target_pid").value = 0;
      R.child(R.slot($, "state"), "target_name").value = "";
      R.child(R.slot($, "state"), "boss").value = R.dict(["pid", R.copy($.pid), "pls", R.copy($.spawn_pls), "charging", 0, "charge_remaining", 0, "target_pid", 0, "target_name", ""]);
      c.f.raid_event_save_state();
      $.spawn_label = R.copy(c.f.raid_event_location_label($.spawn_pls));
      if (R.bool(c.f.function_exists("addnews"))) {
        c.f.addnews($.now, "raid_boss_spawn", $.spawn_label);
      }
      if (R.bool(c.f.function_exists("systemputchat"))) {
        c.f.systemputchat($.now, "raid_bird_spawn", (R.str((R.str("⟪010754⟫") + R.str($.spawn_label))) + R.str("⟪010755⟫")));
      }
      return $.pid;
      return null;
    } finally { R.release($); }
  });
  c.declare("raid_event_fetch_boss", function rule_raid_event_fetch_boss(..._args) {
    const $ = R.bindArgs(R.scope(), _args, []);
    try {
      R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
      R.alias(R.slot($, "tablepre"), R.slot(c.globals, "tablepre"));
      R.alias(R.slot($, "state"), c.f.raid_event_state());
      $.boss = R.record();
      $.pid = R.copy(c.f.intval(R.at($.state, "boss_pid")));
      if (R.bool((R.cmp($.pid, 0) > 0))) {
        $.result = R.copy($.db.query(("SELECT * FROM " + R.str($.tablepre) + "players WHERE pid='" + R.str($.pid) + "' LIMIT 1")));
        if (R.bool($.db.num_rows($.result))) {
          $.boss = R.copy($.db.fetch_array($.result));
        }
      }
      if (R.bool(!R.bool($.boss))) {
        $.type = R.copy(c.f.intval(c.f.raid_event_cfg("boss", "type", 94)));
        $.result = R.copy($.db.query(("SELECT * FROM " + R.str($.tablepre) + "players WHERE type='" + R.str($.type) + "' ORDER BY pid DESC LIMIT 1")));
        if (R.bool($.db.num_rows($.result))) {
          $.boss = R.copy($.db.fetch_array($.result));
        }
      }
      if (R.bool(!R.bool(!R.bool($.boss)))) {
        c.f.raid_event_prepare_clbpara(R.slot($, "boss"));
        R.child(R.slot($, "state"), "boss_spawned").value = 1;
        R.child(R.slot($, "state"), "boss_pid").value = R.copy(c.f.intval(R.at($.boss, "pid")));
        R.child(R.slot($, "state"), "boss_pls").value = R.copy(c.f.intval(R.at($.boss, "pls")));
        R.child(R.child(R.slot($, "state"), "boss"), "pid").value = R.copy(R.at($.state, "boss_pid"));
        R.child(R.child(R.slot($, "state"), "boss"), "pls").value = R.copy(R.at($.state, "boss_pls"));
      }
      return $.boss;
      return null;
    } finally { R.release($); }
  });
  c.declare("raid_event_fetch_living_players", function rule_raid_event_fetch_living_players(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["current_data"], [0]);
    if (_args.length <= 0) $.current_data = null;
    try {
      R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
      R.alias(R.slot($, "tablepre"), R.slot(c.globals, "tablepre"));
      $.current_pid = R.copy((R.bool(c.f.is_array($.current_data)) ? c.f.intval((R.bool((R.lookup($.current_data, "pid") != null)) ? R.at($.current_data, "pid") : 0)) : 0));
      $.players = R.record();
      $.result = R.copy($.db.query(("SELECT * FROM " + R.str($.tablepre) + "players WHERE hp>0 AND type=0")));
      _loop4: while (R.bool(($.row = R.copy($.db.fetch_array($.result))))) {
        c.tick();
        if (R.bool((R.bool((R.cmp($.current_pid, 0) > 0)) && R.bool(R.eq(c.f.intval(R.at($.row, "pid")), $.current_pid, true))))) {
          continue _loop4;
        }
        if (R.bool((R.bool(c.f.function_exists("raid_is_bot_player")) && R.bool(c.f.raid_is_bot_player($.row))))) {
          continue _loop4;
        }
        R.child(R.slot($, "players")).value = R.copy($.row);
      }
      if (R.bool((R.bool((R.bool((R.bool((R.cmp($.current_pid, 0) > 0)) && R.bool(R.eq(c.f.intval((R.bool((R.lookup($.current_data, "type") != null)) ? R.at($.current_data, "type") : 0)), 0, true)))) && R.bool((R.bool(!R.bool(c.f.function_exists("raid_is_bot_player"))) || R.bool(!R.bool(c.f.raid_is_bot_player($.current_data))))))) && R.bool((R.cmp(c.f.intval((R.bool((R.lookup($.current_data, "hp") != null)) ? R.at($.current_data, "hp") : 0)), 0) > 0))))) {
        R.child(R.slot($, "players")).value = R.copy($.current_data);
      }
      return $.players;
      return null;
    } finally { R.release($); }
  });
  c.declare("raid_event_try_start_charging", function rule_raid_event_try_start_charging(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["boss"], [0]);
    try {
      R.alias(R.slot($, "now"), R.slot(c.globals, "now"));
      $.sanctuaries = R.copy((R.bool(c.f.function_exists("raid_get_sanctuary_locations")) ? c.f.raid_get_sanctuary_locations() : R.record()));
      if (R.bool(c.f.in_array(c.f.intval((R.bool((R.lookup($.boss, "pls") != null)) ? R.at($.boss, "pls") : (-R.num(1)))), $.sanctuaries, true))) {
        return false;
      }
      $.rate = R.copy(c.f.intval(c.f.raid_event_cfg("boss", R.list(["charge_start_rate", "charge_chance"]), 30)));
      $.roll = R.copy((R.bool(c.f.function_exists("diceroll")) ? c.f.diceroll(99) : c.f.rand(0, 99)));
      if (R.bool((R.cmp($.roll, c.f.max(0, c.f.min(100, $.rate))) >= 0))) {
        return false;
      }
      $.turns = R.copy(c.f.max(1, c.f.intval(c.f.raid_event_cfg("boss", "charge_turns", 3))));
      R.alias(R.slot($, "state"), c.f.raid_event_state());
      R.child(R.slot($, "state"), "boss_charging").value = 1;
      R.child(R.slot($, "state"), "boss_charge_remaining").value = R.copy($.turns);
      R.child(R.slot($, "state"), "boss_pls").value = R.copy(c.f.intval(R.at($.boss, "pls")));
      R.child(R.child(R.slot($, "state"), "boss"), "charging").value = 1;
      R.child(R.child(R.slot($, "state"), "boss"), "charge_remaining").value = R.copy($.turns);
      c.f.raid_event_prepare_clbpara(R.slot($, "boss"));
      R.child(R.child(R.child(R.slot($, "boss"), "clbpara"), "raid"), "charging").value = 1;
      R.child(R.child(R.child(R.slot($, "boss"), "clbpara"), "raid"), "charge_remaining").value = R.copy($.turns);
      $.charging_icon = R.copy(c.f.raid_event_cfg("boss", "charging_icon", "201a"));
      if (R.bool(!R.eq($.charging_icon, "", true))) {
        R.child(R.slot($, "boss"), "icon").value = R.copy($.charging_icon);
      }
      if (R.bool(c.f.function_exists("player_save"))) {
        c.f.player_save($.boss);
      }
      $.charge_label = R.copy(c.f.raid_event_location_label(R.at($.boss, "pls")));
      if (R.bool(c.f.function_exists("addnews"))) {
        c.f.addnews($.now, "raid_boss_charge", $.charge_label, $.turns);
      }
      if (R.bool(c.f.function_exists("systemputchat"))) {
        c.f.systemputchat($.now, "raid_bird_charge", (R.str((R.str((R.str((R.str("⟪010756⟫") + R.str($.charge_label))) + R.str("⟪010757⟫"))) + R.str($.turns))) + R.str(" ⟪010758⟫")));
      }
      return true;
      return null;
    } finally { R.release($); }
  });
  c.declare("raid_event_finish_charging", function rule_raid_event_finish_charging(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["boss"], [0]);
    try {
      R.alias(R.slot($, "state"), c.f.raid_event_state());
      R.child(R.slot($, "state"), "boss_charging").value = 0;
      R.child(R.slot($, "state"), "boss_charge_remaining").value = 0;
      R.child(R.child(R.slot($, "state"), "boss"), "charging").value = 0;
      R.child(R.child(R.slot($, "state"), "boss"), "charge_remaining").value = 0;
      c.f.raid_event_prepare_clbpara(R.slot($, "boss"));
      R.child(R.child(R.child(R.slot($, "boss"), "clbpara"), "raid"), "charging").value = 0;
      R.child(R.child(R.child(R.slot($, "boss"), "clbpara"), "raid"), "charge_remaining").value = 0;
      R.child(R.slot($, "boss"), "icon").value = R.copy(c.f.raid_event_cfg("boss", "icon", 201));
      if (R.bool(c.f.function_exists("player_save"))) {
        c.f.player_save($.boss);
      }
      return null;
    } finally { R.release($); }
  });
  c.declare("raid_boss_take_turn", function rule_raid_boss_take_turn(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["current_data"], [0]);
    if (_args.length <= 0) $.current_data = null;
    try {
      R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
      R.alias(R.slot($, "tablepre"), R.slot(c.globals, "tablepre"));
      R.alias(R.slot($, "now"), R.slot(c.globals, "now"));
      R.alias(R.slot($, "state"), c.f.raid_event_state());
      if (R.bool(!R.bool(R.lookup($.state, "boss_spawned")))) {
        return false;
      }
      $.boss = R.copy(c.f.raid_event_fetch_boss());
      if (R.bool(!R.bool($.boss))) {
        return false;
      }
      R.child(R.slot($, "state"), "boss_turns").value = R.add(c.f.intval(R.at($.state, "boss_turns")), 1);
      if (R.bool(!R.bool(!R.bool(R.lookup($.state, "boss_charging"))))) {
        $.remaining = R.copy(c.f.max(0, (R.num(c.f.intval(R.at($.state, "boss_charge_remaining"))) - R.num(1))));
        R.child(R.slot($, "state"), "boss_charge_remaining").value = R.copy($.remaining);
        R.child(R.child(R.slot($, "state"), "boss"), "charge_remaining").value = R.copy($.remaining);
        c.f.raid_event_prepare_clbpara(R.slot($, "boss"));
        R.child(R.child(R.child(R.slot($, "boss"), "clbpara"), "raid"), "charge_remaining").value = R.copy($.remaining);
        if (R.bool((R.cmp($.remaining, 0) > 0))) {
          if (R.bool(c.f.function_exists("player_save"))) {
            c.f.player_save($.boss);
          }
          $.charge_label = R.copy(c.f.raid_event_location_label(R.at($.boss, "pls")));
          if (R.bool(c.f.function_exists("addnews"))) {
            c.f.addnews($.now, "raid_boss_charge", $.charge_label, $.remaining);
          }
          if (R.bool(c.f.function_exists("systemputchat"))) {
            c.f.systemputchat($.now, "raid_bird_charge", (R.str((R.str((R.str((R.str("⟪010759⟫") + R.str($.charge_label))) + R.str("⟪010760⟫ "))) + R.str($.remaining))) + R.str(" ⟪010761⟫")));
          }
          c.f.raid_event_save_state();
          return "charging";
        }
        $.wipe_pls = R.copy(c.f.intval(R.at($.boss, "pls")));
        c.f.raid_event_finish_charging(R.slot($, "boss"));
        c.f.raid_boss_map_wipe($.wipe_pls, R.slot($, "current_data"), $.boss);
        c.f.raid_event_save_state();
        return "wipe";
      }
      $.players = R.copy(c.f.raid_event_fetch_living_players(R.slot($, "current_data")));
      $.high_rate = R.copy(c.f.intval(c.f.raid_event_cfg("boss", "target_highest_rp_rate", 70)));
      $.target = R.copy(c.f.raid_choose_boss_target($.players, $.high_rate));
      $.graph = R.copy(c.f.raid_get_config("route_graph"));
      $.sanctuaries = R.copy((R.bool(c.f.function_exists("raid_get_sanctuary_locations")) ? c.f.raid_get_sanctuary_locations() : R.record()));
      $.from = R.copy(c.f.intval(R.at($.boss, "pls")));
      $.to = R.copy($.from);
      $.moved = false;
      if (R.bool(!R.bool(!R.bool($.target)))) {
        R.child(R.slot($, "state"), "boss_target_pid").value = R.copy(c.f.intval(R.at($.target, "pid")));
        R.child(R.slot($, "state"), "target_name").value = R.copy((R.bool((R.lookup($.target, "name") != null)) ? R.at($.target, "name") : ""));
        R.child(R.child(R.slot($, "state"), "boss"), "target_pid").value = R.copy(R.at($.state, "boss_target_pid"));
        R.child(R.child(R.slot($, "state"), "boss"), "target_name").value = R.copy(R.at($.state, "target_name"));
        $.to = R.copy(c.f.raid_next_route_step($.from, c.f.intval(R.at($.target, "pls")), $.graph, $.sanctuaries));
      } else {
        R.child(R.slot($, "state"), "boss_target_pid").value = 0;
        R.child(R.slot($, "state"), "target_name").value = "";
        R.child(R.child(R.slot($, "state"), "boss"), "target_pid").value = 0;
        R.child(R.child(R.slot($, "state"), "boss"), "target_name").value = "";
        $.neighbours = R.copy((R.bool((R.bool((R.lookup($.graph, $.from) != null)) && R.bool(c.f.is_array(R.at($.graph, $.from))))) ? R.at($.graph, $.from) : R.record()));
        $.source_pls = R.copy(c.f.intval(c.f.raid_event_cfg("pve", "source_location", 121)));
        $.neighbours = R.copy(c.f.array_values(c.f.array_diff(c.f.array_map("intval", $.neighbours), c.f.array_merge(R.list([R.copy($.source_pls)]), $.sanctuaries))));
        if (R.bool(!R.bool(!R.bool($.neighbours)))) {
          $.to = R.copy(c.f.intval(R.at($.neighbours, c.f.array_rand($.neighbours))));
        }
      }
      $.source_pls = R.copy(c.f.intval(c.f.raid_event_cfg("pve", "source_location", 121)));
      if (R.bool((R.bool((R.bool(!R.eq($.to, $.from, true)) && R.bool(!R.eq($.to, $.source_pls, true)))) && R.bool(!R.bool(c.f.in_array($.to, $.sanctuaries, true)))))) {
        $.from_label = R.copy(c.f.raid_event_location_label($.from));
        $.to_label = R.copy(c.f.raid_event_location_label($.to));
        R.child(R.slot($, "boss"), "pls").value = R.copy($.to);
        R.child(R.slot($, "state"), "boss_pls").value = R.copy($.to);
        R.child(R.child(R.slot($, "state"), "boss"), "pls").value = R.copy($.to);
        $.moved = true;
        if (R.bool(c.f.function_exists("player_save"))) {
          c.f.player_save($.boss);
        }
        if (R.bool(c.f.function_exists("addnews"))) {
          c.f.addnews($.now, "raid_boss_move", $.to_label, R.at($.state, "target_name"), $.from_label);
        }
        if (R.bool(c.f.function_exists("systemputchat"))) {
          c.f.systemputchat($.now, "raid_bird_move", (R.str((R.str((R.str((R.str("⟪010762⟫") + R.str($.from_label))) + R.str("⟪010763⟫"))) + R.str($.to_label))) + R.str("】！")));
        }
      }
      if (R.bool($.moved)) {
        c.f.raid_event_try_start_charging(R.slot($, "boss"));
      }
      c.f.raid_event_save_state();
      return (R.bool($.moved) ? "moved" : "wait");
      return null;
    } finally { R.release($); }
  });
  c.declare("raid_record_valid_action", function rule_raid_record_valid_action(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data","command"], [0]);
    if (_args.length <= 1) $.command = "";
    try {
      $.action_cfg = R.copy(c.f.raid_get_config("action"));
      $.counted = R.copy((R.bool((R.bool((R.lookup($.action_cfg, "counted_commands") != null)) && R.bool(c.f.is_array(R.at($.action_cfg, "counted_commands"))))) ? R.at($.action_cfg, "counted_commands") : R.list(["move", "search"])));
      if (R.bool((R.bool(!R.eq($.command, "", true)) && R.bool(!R.bool(c.f.in_array($.command, $.counted, true)))))) {
        return false;
      }
      if (R.bool(!R.eq(c.f.intval((R.bool((R.lookup($.data, "type") != null)) ? R.at($.data, "type") : 0)), 0, true))) {
        return false;
      }
      if (R.bool((R.bool((R.lookup($.data, "pass") != null)) && R.bool(R.eq(R.at($.data, "pass"), "bot", true))))) {
        return false;
      }
      c.f.raid_init_player_state(R.slot($, "data"));
      R.alias(R.slot($, "state"), c.f.raid_event_state());
      if (R.bool(!R.bool(R.lookup($.state, "boss_spawned")))) {
        $.threshold = R.copy(c.f.max(1, c.f.intval((R.bool((R.lookup($.action_cfg, "spawn_actions_per_player") != null)) ? R.at($.action_cfg, "spawn_actions_per_player") : 10))));
        R.child(R.child(R.child(R.slot($, "data"), "clbpara"), "raid"), "trigger_actions").value = R.add(c.f.intval(R.at(R.at(R.at($.data, "clbpara"), "raid"), "trigger_actions")), 1);
        if (R.bool((R.cmp(R.at(R.at(R.at($.data, "clbpara"), "raid"), "trigger_actions"), $.threshold) >= 0))) {
          return (R.bool((R.cmp(c.f.raid_spawn_boss(R.slot($, "data")), 0) > 0)) ? "spawned" : false);
        }
        return "counted";
      }
      $.threshold = R.copy((R.bool(c.f.function_exists("raid_get_boss_action_threshold")) ? c.f.raid_get_boss_action_threshold($.data) : c.f.max(1, c.f.intval((R.bool((R.lookup($.action_cfg, "boss_action_threshold") != null)) ? R.at($.action_cfg, "boss_action_threshold") : 3)))));
      R.child(R.slot($, "state"), "boss_action_counter").value = R.add(c.f.intval(R.at($.state, "boss_action_counter")), 1);
      if (R.bool((R.cmp(R.at($.state, "boss_action_counter"), $.threshold) < 0))) {
        c.f.raid_event_save_state();
        return "counted";
      }
      R.child(R.slot($, "state"), "boss_action_counter").value = 0;
      $.result = R.copy(c.f.raid_boss_take_turn(R.slot($, "data")));
      c.f.raid_event_save_state();
      return $.result;
      return null;
    } finally { R.release($); }
  });
  c.declare("raid_event_is_seal_part_item", function rule_raid_event_is_seal_part_item(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["item"]);
    return (R.bool(c.f.function_exists("raid_get_part_id_from_item")) && R.bool(!R.eq(c.f.raid_get_part_id_from_item($.item), "", true)));
    return null;
  });
  c.declare("raid_event_clear_ground", function rule_raid_event_clear_ground(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["pls","destroy_parts"]);
    if (_args.length <= 1) $.destroy_parts = false;
    try {
      R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
      R.alias(R.slot($, "tablepre"), R.slot(c.globals, "tablepre"));
      $.pls = R.copy(c.f.intval($.pls));
      if (R.bool($.destroy_parts)) {
        $.db.query(("DELETE FROM " + R.str($.tablepre) + "mapitem WHERE pls='" + R.str($.pls) + "'"));
      } else {
        $.result = R.copy($.db.query(("SELECT * FROM " + R.str($.tablepre) + "mapitem WHERE pls='" + R.str($.pls) + "'")));
        _loop5: while (R.bool(($.item = R.copy($.db.fetch_array($.result))))) {
          c.tick();
          if (R.bool(c.f.raid_event_is_seal_part_item($.item))) {
            continue _loop5;
          }
          $.iid = R.copy(c.f.intval(R.at($.item, "iid")));
          $.db.query(("DELETE FROM " + R.str($.tablepre) + "mapitem WHERE iid='" + R.str($.iid) + "'"));
        }
      }
      $.db.query(("DELETE FROM " + R.str($.tablepre) + "maptrap WHERE pls='" + R.str($.pls) + "'"));
      return null;
    } finally { R.release($); }
  });
  c.declare("raid_destroy_body", function rule_raid_destroy_body(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data","move_off_map"], [0]);
    if (_args.length <= 1) $.move_off_map = true;
    try {
      $.equips = R.list(["wep", "wep2", "arb", "arh", "ara", "arf", "art"]);
      const _loop6Source = $.equips;
      _loop6: for (const _loop6Key of R.keys(_loop6Source)) {
        c.tick();
        $.slot = R.copy(_loop6Source[_loop6Key]);
        R.child(R.slot($, "data"), $.slot).value = "";
        R.child(R.slot($, "data"), (R.str($.slot) + R.str("k"))).value = "";
        R.child(R.slot($, "data"), (R.str($.slot) + R.str("e"))).value = 0;
        R.child(R.slot($, "data"), (R.str($.slot) + R.str("s"))).value = 0;
        R.child(R.slot($, "data"), (R.str($.slot) + R.str("sk"))).value = "";
        R.child(R.slot($, "data"), (R.str($.slot) + R.str("para"))).value = "";
      }
      _loop7: for (($.i = 0); R.bool(((R.cmp($.i, 6) <= 0))); R.increment(R.slot($, "i"), 1, true)) {
        c.tick();
        c.f.raid_clear_item_slot(R.slot($, "data"), $.i);
      }
      R.child(R.slot($, "data"), "money").value = 0;
      R.child(R.slot($, "data"), "action").value = "";
      R.child(R.slot($, "data"), "bid").value = 0;
      c.f.raid_event_prepare_clbpara(R.slot($, "data"));
      R.child(R.child(R.child(R.slot($, "data"), "clbpara"), "raid"), "score").value = 0;
      R.child(R.child(R.child(R.slot($, "data"), "clbpara"), "raid"), "stored_items").value = R.record();
      R.child(R.child(R.child(R.slot($, "data"), "clbpara"), "raid"), "stash_destroyed").value = 1;
      if (R.bool(!R.bool(!R.bool(R.lookup(R.lookup(R.lookup($.data, "clbpara", true), "raid_tl", true), "pouch"))))) {
        R.child(R.child(R.child(R.slot($, "data"), "clbpara"), "raid_tl"), "pouch").value = R.record();
      }
      if (R.bool($.move_off_map)) {
        R.child(R.slot($, "data"), "pls").value = 254;
      }
      return null;
    } finally { R.release($); }
  });
  c.declare("raid_event_kill_wipe_victim", function rule_raid_event_kill_wipe_victim(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["boss","victim","leave_corpse"], [0,1]);
    try {
      R.alias(R.slot($, "now"), R.slot(c.globals, "now"));
      R.alias(R.slot($, "alivenum"), R.slot(c.globals, "alivenum"));
      R.alias(R.slot($, "deathnum"), R.slot(c.globals, "deathnum"));
      $.is_player = R.eq(c.f.intval((R.bool((R.lookup($.victim, "type") != null)) ? R.at($.victim, "type") : 0)), 0, true);
      c.f.raid_event_prepare_clbpara(R.slot($, "victim"));
      if (R.bool(c.f.function_exists("pre_kill_events"))) {
        if (R.bool(!R.bool(R.lookup($.boss, "wep_name")))) {
          R.child(R.slot($, "boss"), "wep_name").value = R.copy((R.bool((R.lookup($.boss, "wep") != null)) ? R.at($.boss, "wep") : "⟪010764⟫"));
        }
        c.f.pre_kill_events(R.slot($, "boss"), R.slot($, "victim"), 1, c.f.intval(c.f.raid_event_cfg("boss", R.list(["map_wipe_state"]), 62)));
      } else if (R.bool(c.f.function_exists("addnews"))) {
        c.f.addnews($.now, "raid_bird_wipe_kill", R.at($.victim, "name"), R.at($.victim, "type"), R.at($.boss, "name"));
      }
      R.child(R.slot($, "victim"), "hp").value = 0;
      R.child(R.slot($, "victim"), "state").value = R.copy(c.f.intval(c.f.raid_event_cfg("boss", R.list(["map_wipe_state"]), 62)));
      R.child(R.slot($, "victim"), "bid").value = R.copy(c.f.intval((R.bool((R.lookup($.boss, "pid") != null)) ? R.at($.boss, "pid") : 0)));
      R.child(R.slot($, "victim"), "action").value = "";
      R.child(R.slot($, "victim"), "endtime").value = R.copy($.now);
      R.child(R.slot($, "victim"), "deathtime").value = R.copy($.now);
      R.child(R.child(R.child(R.slot($, "victim"), "clbpara"), "raid"), "bird_wipe").value = 1;
      if (R.bool($.is_player)) {
        $.alivenum = R.copy(c.f.max(0, (R.num(c.f.intval($.alivenum)) - R.num(1))));
        $.deathnum = R.add(c.f.intval($.deathnum), 1);
      } else {
        R.child(R.child(R.child(R.slot($, "victim"), "clbpara"), "raid"), "exclude_deathnum").value = 1;
        R.alias(R.slot($, "state"), c.f.raid_event_state());
        R.child(R.slot($, "state"), "npc_wipe_deaths").value = R.add(c.f.intval(R.at($.state, "npc_wipe_deaths")), 1);
      }
      if (R.bool(!R.bool($.leave_corpse))) {
        if (R.bool(c.f.function_exists("raid_recover_seal_parts_from_player"))) {
          c.f.raid_recover_seal_parts_from_player(R.slot($, "victim"), "wipe_no_corpse", c.f.intval(R.at($.victim, "pls")));
        }
        c.f.raid_destroy_body(R.slot($, "victim"), true);
      } else if (R.bool((R.bool(!R.bool(!R.bool(R.lookup(R.lookup(R.lookup($.victim, "clbpara", true), "raid_tl", true), "pouch")))) && R.bool(c.f.is_array(R.at(R.at(R.at($.victim, "clbpara"), "raid_tl"), "pouch")))))) {
        const _loop8Source = R.at(R.at(R.at($.victim, "clbpara"), "raid_tl"), "pouch");
        _loop8: for (const _loop8Key of R.keys(_loop8Source)) {
          c.tick();
          $.pouch_item = R.copy(_loop8Source[_loop8Key]);
          if (R.bool(!R.bool(c.f.raid_is_item_present($.pouch_item)))) {
            continue _loop8;
          }
          _loop9: for (($.s = 1); R.bool(((R.cmp($.s, 6) <= 0))); R.increment(R.slot($, "s"), 1, true)) {
            c.tick();
            if (R.bool(!R.bool(c.f.raid_is_item_present(c.f.raid_get_item_from_slot($.victim, $.s))))) {
              R.child(R.slot($, "victim"), (R.str("itm") + R.str($.s))).value = R.copy(R.at($.pouch_item, "itm"));
              R.child(R.slot($, "victim"), (R.str("itmk") + R.str($.s))).value = R.copy(R.at($.pouch_item, "itmk"));
              R.child(R.slot($, "victim"), (R.str("itme") + R.str($.s))).value = R.copy(R.at($.pouch_item, "itme"));
              R.child(R.slot($, "victim"), (R.str("itms") + R.str($.s))).value = R.copy(R.at($.pouch_item, "itms"));
              R.child(R.slot($, "victim"), (R.str("itmsk") + R.str($.s))).value = R.copy(R.at($.pouch_item, "itmsk"));
              R.child(R.slot($, "victim"), (R.str("itmpara") + R.str($.s))).value = R.copy((R.bool((R.lookup($.pouch_item, "itmpara") != null)) ? R.at($.pouch_item, "itmpara") : ""));
              break _loop9;
            }
          }
        }
        R.child(R.child(R.child(R.slot($, "victim"), "clbpara"), "raid_tl"), "pouch").value = R.record();
      }
      if (R.bool(c.f.function_exists("player_save"))) {
        c.f.player_save($.victim);
      }
      return null;
    } finally { R.release($); }
  });
  c.declare("raid_event_cleanup_old_corpse", function rule_raid_event_cleanup_old_corpse(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["corpse","leave_corpse"], [0]);
    try {
      if (R.bool($.leave_corpse)) {
        return null;
      }
      if (R.bool(c.f.function_exists("raid_recover_seal_parts_from_player"))) {
        c.f.raid_recover_seal_parts_from_player(R.slot($, "corpse"), "old_corpse_wipe", c.f.intval(R.at($.corpse, "pls")));
      }
      c.f.raid_destroy_body(R.slot($, "corpse"), true);
      if (R.bool(c.f.function_exists("player_save"))) {
        c.f.player_save($.corpse);
      }
      return null;
    } finally { R.release($); }
  });
  c.declare("raid_boss_map_wipe", function rule_raid_boss_map_wipe(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["pls","current_data","boss_data"], [1]);
    if (_args.length <= 1) $.current_data = null;
    if (_args.length <= 2) $.boss_data = null;
    try {
      R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
      R.alias(R.slot($, "tablepre"), R.slot(c.globals, "tablepre"));
      R.alias(R.slot($, "now"), R.slot(c.globals, "now"));
      R.alias(R.slot($, "alivenum"), R.slot(c.globals, "alivenum"));
      R.alias(R.slot($, "gamestate"), R.slot(c.globals, "gamestate"));
      $.pls = R.copy(c.f.intval($.pls));
      $.source_pls = R.copy(c.f.intval(c.f.raid_event_cfg("pve", "source_location", 121)));
      if (R.bool(R.eq($.pls, $.source_pls, true))) {
        return R.dict(["players", 0, "npcs", 0]);
      }
      $.boss = R.copy((R.bool(c.f.is_array($.boss_data)) ? $.boss_data : c.f.raid_event_fetch_boss()));
      if (R.bool(!R.bool($.boss))) {
        return R.dict(["players", 0, "npcs", 0]);
      }
      $.boss_pid = R.copy(c.f.intval((R.bool((R.lookup($.boss, "pid") != null)) ? R.at($.boss, "pid") : 0)));
      $.current_pid = R.copy((R.bool(c.f.is_array($.current_data)) ? c.f.intval((R.bool((R.lookup($.current_data, "pid") != null)) ? R.at($.current_data, "pid") : 0)) : 0));
      $.destroy_parts = R.bool(c.f.raid_event_cfg("boss", R.list(["destroy_seal_parts_on_wipe"]), false));
      if (R.bool(c.f.function_exists("raid_handle_seal_parts_on_wipe"))) {
        c.f.raid_handle_seal_parts_on_wipe($.pls, R.slot($, "current_data"));
      }
      c.f.raid_event_clear_ground($.pls, $.destroy_parts);
      $.leave_players = R.bool(c.f.raid_event_cfg("boss", R.list(["leave_player_corpses_on_wipe", "leave_player_corpses"]), true));
      $.leave_npcs = R.bool(c.f.raid_event_cfg("boss", R.list(["leave_npc_corpses_on_wipe", "leave_npc_corpses"]), true));
      $.counts = R.dict(["players", 0, "npcs", 0]);
      $.victims = R.record();
      $.result = R.copy($.db.query(("SELECT * FROM " + R.str($.tablepre) + "players WHERE pls='" + R.str($.pls) + "'")));
      _loop10: while (R.bool(($.row = R.copy($.db.fetch_array($.result))))) {
        c.tick();
        $.pid = R.copy(c.f.intval(R.at($.row, "pid")));
        if (R.bool((R.bool(R.eq($.pid, $.boss_pid, true)) || R.bool((R.bool((R.cmp($.current_pid, 0) > 0)) && R.bool(R.eq($.pid, $.current_pid, true))))))) {
          continue _loop10;
        }
        R.child(R.slot($, "victims")).value = R.copy($.row);
      }
      if (R.bool((R.bool((R.cmp($.current_pid, 0) > 0)) && R.bool(R.eq(c.f.intval((R.bool((R.lookup($.current_data, "pls") != null)) ? R.at($.current_data, "pls") : (-R.num(1)))), $.pls, true))))) {
        R.alias(R.child(R.slot($, "victims")), R.slot($, "current_data"));
      }
      const _loop11Source = $.victims;
      _loop11: for (const _loop11Key of R.keys(_loop11Source)) {
        c.tick();
        R.alias(R.slot($, "victim"), R.slot(_loop11Source, _loop11Key));
        if (R.bool(c.f.raid_event_is_boss($.victim))) {
          continue _loop11;
        }
        if (R.bool(c.f.raid_event_is_container($.victim))) {
          if (R.bool((R.cmp(c.f.intval((R.bool((R.lookup($.victim, "hp") != null)) ? R.at($.victim, "hp") : 0)), 0) <= 0))) {
            c.f.raid_destroy_body(R.slot($, "victim"), true);
            if (R.bool(c.f.function_exists("player_save"))) {
              c.f.player_save($.victim);
            }
          }
          continue _loop11;
        }
        $.is_player = R.eq(c.f.intval((R.bool((R.lookup($.victim, "type") != null)) ? R.at($.victim, "type") : 0)), 0, true);
        $.leave = R.copy((R.bool($.is_player) ? $.leave_players : $.leave_npcs));
        if (R.bool((R.cmp(c.f.intval((R.bool((R.lookup($.victim, "hp") != null)) ? R.at($.victim, "hp") : 0)), 0) <= 0))) {
          c.f.raid_event_cleanup_old_corpse(R.slot($, "victim"), $.leave);
          continue _loop11;
        }
        c.f.raid_event_kill_wipe_victim(R.slot($, "boss"), R.slot($, "victim"), $.leave);
        if (R.bool($.is_player)) {
          R.increment(R.child(R.slot($, "counts"), "players"), 1, true);
        } else {
          R.increment(R.child(R.slot($, "counts"), "npcs"), 1, true);
        }
      }
      R.remove($, "victim");
      R.alias(R.slot($, "ev_state"), c.f.raid_event_state());
      R.child(R.slot($, "ev_state"), "boss_wipes").value = R.add(c.f.intval(R.at($.ev_state, "boss_wipes")), 1);
      c.f.raid_event_save_state();
      if (R.bool(c.f.function_exists("raid_reconcile_seal_parts"))) {
        c.f.raid_reconcile_seal_parts(R.slot($, "current_data"));
      }
      $.wipe_label = R.copy(c.f.raid_event_location_label($.pls));
      if (R.bool(c.f.function_exists("addnews"))) {
        c.f.addnews($.now, "raid_boss_wipe", $.wipe_label, R.at($.counts, "players"), R.at($.counts, "npcs"));
      }
      if (R.bool(c.f.function_exists("systemputchat"))) {
        c.f.systemputchat($.now, "raid_bird_wipe", (R.str((R.str("⟪010765⟫") + R.str($.wipe_label))) + R.str("⟪010766⟫")));
      }
      $.result = R.copy($.db.query(("SELECT pid FROM " + R.str($.tablepre) + "players WHERE hp>0 AND type=0")));
      $.alivenum = R.copy($.db.num_rows($.result));
      if (R.bool(c.f.function_exists("save_gameinfo"))) {
        c.f.save_gameinfo();
      }
      $.no_humans = R.copy((R.bool(c.f.function_exists("raid_should_end_for_no_humans")) ? c.f.raid_should_end_for_no_humans($.alivenum, $.current_data) : (R.cmp($.alivenum, 0) <= 0)));
      if (R.bool((R.bool((R.bool($.no_humans) && R.bool((R.cmp(c.f.intval((R.bool(($.gamestate != null)) ? $.gamestate : 0)), 10) >= 0)))) && R.bool(c.f.function_exists("gameover"))))) {
        c.f.gameover($.now, "end1");
      }
      return $.counts;
      return null;
    } finally { R.release($); }
  });
  c.declare("raid_handle_boss_dispersed", function rule_raid_handle_boss_dispersed(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["boss","from_pls"], [0]);
    if (_args.length <= 1) $.from_pls = (-R.num(1));
    try {
      R.alias(R.slot($, "now"), R.slot(c.globals, "now"));
      if (R.bool(!R.bool(c.f.raid_event_is_boss($.boss)))) {
        return false;
      }
      R.alias(R.slot($, "state"), c.f.raid_event_state());
      $.new_pls = R.copy(c.f.intval((R.bool((R.lookup($.boss, "pls") != null)) ? R.at($.boss, "pls") : (-R.num(1)))));
      $.was_charging = (R.bool(!R.bool(!R.bool(R.lookup($.state, "boss_charging")))) || R.bool(!R.bool(!R.bool(R.lookup(R.lookup(R.lookup($.boss, "clbpara", true), "raid", true), "charging")))));
      R.child(R.slot($, "state"), "boss_spawned").value = 1;
      R.child(R.slot($, "state"), "boss_pid").value = R.copy(c.f.intval((R.bool((R.lookup($.boss, "pid") != null)) ? R.at($.boss, "pid") : R.at($.state, "boss_pid"))));
      R.child(R.slot($, "state"), "boss_pls").value = R.copy($.new_pls);
      R.child(R.child(R.slot($, "state"), "boss"), "pid").value = R.copy(R.at($.state, "boss_pid"));
      R.child(R.child(R.slot($, "state"), "boss"), "pls").value = R.copy($.new_pls);
      if (R.bool($.was_charging)) {
        c.f.raid_event_finish_charging(R.slot($, "boss"));
      }
      c.f.raid_event_save_state();
      $.from_label = R.copy((R.bool((R.cmp($.from_pls, 0) >= 0)) ? c.f.raid_event_location_label($.from_pls) : "⟪010767⟫"));
      $.to_label = R.copy(c.f.raid_event_location_label($.new_pls));
      if (R.bool(c.f.function_exists("addnews"))) {
        c.f.addnews($.now, "raid_boss_dispersed", $.from_label, $.to_label, (R.bool($.was_charging) ? 1 : 0));
      }
      if (R.bool(c.f.function_exists("systemputchat"))) {
        $.msg = R.copy((R.bool($.was_charging) ? (R.str((R.str((R.str((R.str("⟪010768⟫") + R.str($.from_label))) + R.str("⟪010769⟫"))) + R.str($.to_label))) + R.str("】！")) : (R.str((R.str((R.str((R.str("⟪010770⟫") + R.str($.from_label))) + R.str("⟪010769⟫"))) + R.str($.to_label))) + R.str("】！"))));
        c.f.systemputchat($.now, "raid_bird_move", $.msg);
      }
      return true;
      return null;
    } finally { R.release($); }
  });
  c.declare("raid_handle_boss_direct_kill", function rule_raid_handle_boss_direct_kill(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["boss","victim","active"], [0,1]);
    if (_args.length <= 2) $.active = 0;
    try {
      R.alias(R.slot($, "now"), R.slot(c.globals, "now"));
      if (R.bool(!R.bool(c.f.raid_event_is_boss($.boss)))) {
        return false;
      }
      c.f.raid_event_prepare_clbpara(R.slot($, "victim"));
      R.child(R.child(R.child(R.slot($, "victim"), "clbpara"), "raid"), "bird_direct_hit").value = 1;
      R.child(R.slot($, "victim"), "state").value = R.copy(c.f.intval(c.f.raid_event_cfg("boss", R.list(["direct_hit_state"]), 61)));
      R.child(R.slot($, "victim"), "hp").value = 0;
      R.child(R.slot($, "victim"), "action").value = "";
      R.child(R.slot($, "victim"), "bid").value = R.copy(c.f.intval((R.bool((R.lookup($.boss, "pid") != null)) ? R.at($.boss, "pid") : 0)));
      R.child(R.slot($, "victim"), "endtime").value = R.copy($.now);
      R.child(R.slot($, "victim"), "deathtime").value = R.copy($.now);
      if (R.bool(c.f.function_exists("raid_recover_seal_parts_from_player"))) {
        c.f.raid_recover_seal_parts_from_player(R.slot($, "victim"), "bird_direct_hit", c.f.intval((R.bool((R.lookup($.victim, "pls") != null)) ? R.at($.victim, "pls") : 0)));
      }
      c.f.raid_destroy_body(R.slot($, "victim"), true);
      if (R.bool(c.f.function_exists("raid_reconcile_seal_parts"))) {
        c.f.raid_reconcile_seal_parts(R.slot($, "victim"));
      }
      return true;
      return null;
    } finally { R.release($); }
  });
  c.declare("raid_correct_deathnum", function rule_raid_correct_deathnum(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["raw_deathnum"]);
    if (_args.length <= 0) $.raw_deathnum = null;
    try {
      R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
      R.alias(R.slot($, "tablepre"), R.slot(c.globals, "tablepre"));
      R.alias(R.slot($, "deathnum"), R.slot(c.globals, "deathnum"));
      $.raw = R.copy((R.bool(R.eq($.raw_deathnum, null, true)) ? c.f.intval((R.bool(($.deathnum != null)) ? $.deathnum : 0)) : c.f.intval($.raw_deathnum)));
      if (R.bool((R.bool(!R.bool(($.db != null))) || R.bool(!R.bool(($.tablepre != null)))))) {
        return c.f.max(0, $.raw);
      }
      $.excluded = 0;
      $.result = R.copy($.db.query(("SELECT clbpara FROM " + R.str($.tablepre) + "players WHERE type<>0 AND (hp<=0 OR state>=10)")));
      _loop12: while (R.bool(($.row = R.copy($.db.fetch_array($.result))))) {
        c.tick();
        $.para = R.copy((R.bool(c.f.function_exists("get_clbpara")) ? c.f.get_clbpara(R.at($.row, "clbpara")) : c.f.raid_decode_itempara(R.at($.row, "clbpara"))));
        if (R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.para, "raid", true), "exclude_deathnum"))))) {
          R.increment(R.slot($, "excluded"), 1, true);
        }
      }
      $.corrected = R.copy(c.f.max(0, (R.num($.raw) - R.num($.excluded))));
      if (R.bool(R.eq($.raw_deathnum, null, true))) {
        $.deathnum = R.copy($.corrected);
      }
      return $.corrected;
      return null;
    } finally { R.release($); }
  });
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  return 1;
}
