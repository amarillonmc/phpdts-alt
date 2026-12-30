// BUFFALO · gamedata/ruleset/RAIDCAGEDBIRD/include/raid.core.php · f9b507c
import * as R from "../../../../../engine/values.mjs"

export default function run(c, $) {
  c.declare("raid_get_config", function rule_raid_get_config(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["section"]);
    if (_args.length <= 0) $.section = "";
    try {
      R.alias(R.slot($, "config_cache"), c.localStatic("raid_get_config", "config_cache", () => null));
      R.alias(R.slot($, "gamecfg"), R.slot(c.globals, "gamecfg"));
      if (R.bool(R.eq($.config_cache, null, true))) {
        $.raid_mode_config = R.record();
        $.config_file = R.copy((R.bool(c.f.function_exists("config")) ? c.f.config("raid", (R.bool(($.gamecfg != null)) ? $.gamecfg : 1)) : (R.str(c.constant("GAME_ROOT")) + R.str("gamedata/ruleset/RAIDCAGEDBIRD/cache/raid_1.php"))));
        if (R.bool(c.f.file_exists($.config_file))) {
          c.include($.config_file, $, false, false);
        }
        $.config_cache = R.copy((R.bool(c.f.is_array($.raid_mode_config)) ? $.raid_mode_config : R.record()));
      }
      if (R.bool(R.eq($.section, "", true))) {
        return $.config_cache;
      }
      return (R.bool((R.bool((R.lookup($.config_cache, $.section) != null)) && R.bool(c.f.is_array(R.at($.config_cache, $.section))))) ? R.at($.config_cache, $.section) : R.record());
      return null;
    } finally { R.release($); }
  });
  c.declare("raid_html", function rule_raid_html(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["value"]);
    return c.f.htmlspecialchars(R.str($.value), c.constant("ENT_QUOTES"), "UTF-8");
    return null;
  });
  c.declare("raid_acquire_command_lock", function rule_raid_acquire_command_lock(..._args) {
    const $ = R.bindArgs(R.scope(), _args, []);
    try {
      R.alias(R.slot($, "raid_command_lock_handle"), R.slot(c.globals, "raid_command_lock_handle"));
      if (R.bool(c.f.is_resource($.raid_command_lock_handle))) {
        return true;
      }
      if (R.bool(!R.bool(c.f.defined("GAME_ROOT")))) {
        return false;
      }
      $.handle = R.copy(c.f.fopen((R.str(c.constant("GAME_ROOT")) + R.str("./gamedata/process.lock")), "ab"));
      if (R.bool((R.bool(!R.bool($.handle)) || R.bool(!R.bool(c.f.flock($.handle, c.constant("LOCK_EX"))))))) {
        if (R.bool($.handle)) {
          c.f.fclose($.handle);
        }
        return false;
      }
      $.raid_command_lock_handle = R.copy($.handle);
      if (R.bool(c.f.function_exists("load_gameinfo"))) {
        c.f.load_gameinfo();
      }
      return true;
      return null;
    } finally { R.release($); }
  });
  c.declare("raid_command_lock_is_held", function rule_raid_command_lock_is_held(..._args) {
    const $ = R.bindArgs(R.scope(), _args, []);
    try {
      R.alias(R.slot($, "raid_command_lock_handle"), R.slot(c.globals, "raid_command_lock_handle"));
      return c.f.is_resource($.raid_command_lock_handle);
      return null;
    } finally { R.release($); }
  });
  c.declare("raid_release_command_lock", function rule_raid_release_command_lock(..._args) {
    const $ = R.bindArgs(R.scope(), _args, []);
    try {
      R.alias(R.slot($, "raid_command_lock_handle"), R.slot(c.globals, "raid_command_lock_handle"));
      if (R.bool(!R.bool(c.f.is_resource($.raid_command_lock_handle)))) {
        return null;
      }
      c.f.flock($.raid_command_lock_handle, c.constant("LOCK_UN"));
      c.f.fclose($.raid_command_lock_handle);
      $.raid_command_lock_handle = null;
      return null;
    } finally { R.release($); }
  });
  c.declare("raid_mysql_string_literal", function rule_raid_mysql_string_literal(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["value"]);
    return (R.str((R.str("X'") + R.str(c.f.bin2hex(R.str($.value))))) + R.str("'"));
    return null;
  });
  c.declare("raid_decode_itempara", function rule_raid_decode_itempara(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["value"]);
    if (R.bool(c.f.is_array($.value))) {
      return $.value;
    }
    if (R.bool((R.bool(R.eq($.value, "", true)) || R.bool(R.eq($.value, null, true))))) {
      return R.record();
    }
    $.decoded = R.copy(c.f.json_decode($.value, true));
    return (R.bool(c.f.is_array($.decoded)) ? $.decoded : R.record());
    return null;
  });
  c.declare("raid_encode_itempara", function rule_raid_encode_itempara(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["value"]);
    if (R.bool(!R.bool(c.f.is_array($.value)))) {
      return "";
    }
    if (R.bool(c.f.function_exists("compatible_json_encode"))) {
      return c.f.compatible_json_encode($.value);
    }
    return c.f.json_encode($.value, c.constant("JSON_UNESCAPED_UNICODE"));
    return null;
  });
  c.declare("raid_init_player_state", function rule_raid_init_player_state(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data"], [0]);
    try {
      if (R.bool((R.bool(!R.bool((R.lookup($.data, "clbpara") != null))) || R.bool(!R.bool(c.f.is_array(R.at($.data, "clbpara"))))))) {
        R.child(R.slot($, "data"), "clbpara").value = R.copy((R.bool(c.f.function_exists("get_clbpara")) ? c.f.get_clbpara((R.bool((R.lookup($.data, "clbpara") != null)) ? R.at($.data, "clbpara") : "")) : R.record()));
      }
      if (R.bool((R.bool(!R.bool(R.lookup(R.lookup($.data, "clbpara", true), "raid"))) || R.bool(!R.bool(c.f.is_array(R.at(R.at($.data, "clbpara"), "raid"))))))) {
        R.child(R.child(R.slot($, "data"), "clbpara"), "raid").value = R.record();
      }
      R.alias(R.slot($, "state"), R.child(R.child(R.slot($, "data"), "clbpara"), "raid"));
      if (R.bool(!R.bool((R.lookup($.state, "trigger_actions") != null)))) {
        R.child(R.slot($, "state"), "trigger_actions").value = 0;
      }
      if (R.bool(!R.bool((R.lookup($.state, "score") != null)))) {
        R.child(R.slot($, "state"), "score").value = 0;
      }
      if (R.bool((R.bool(!R.bool(R.lookup($.state, "stored_items"))) || R.bool(!R.bool(c.f.is_array(R.at($.state, "stored_items"))))))) {
        R.child(R.slot($, "state"), "stored_items").value = R.record();
      }
      if (R.bool(!R.bool((R.lookup($.state, "pve_contribution") != null)))) {
        R.child(R.slot($, "state"), "pve_contribution").value = 0;
      }
      if (R.bool(!R.bool((R.lookup($.state, "special_stashed") != null)))) {
        R.child(R.slot($, "state"), "special_stashed").value = 0;
      }
      if (R.bool(!R.bool((R.lookup($.state, "corpse_inherited_score") != null)))) {
        R.child(R.slot($, "state"), "corpse_inherited_score").value = 0;
      }
      if (R.bool(!R.bool((R.lookup($.state, "parts_deployed") != null)))) {
        R.child(R.slot($, "state"), "parts_deployed").value = 0;
      }
      $.cur_rp = R.copy(c.f.intval((R.bool((R.lookup($.data, "rp") != null)) ? R.at($.data, "rp") : 0)));
      if (R.bool((R.bool(!R.bool((R.lookup($.state, "peak_rp") != null))) || R.bool((R.cmp($.cur_rp, c.f.intval(R.at($.state, "peak_rp"))) > 0))))) {
        R.child(R.slot($, "state"), "peak_rp").value = R.copy($.cur_rp);
      }
      if (R.bool((R.bool(!R.bool((R.lookup($.state, "charging_maps_visited") != null))) || R.bool(!R.bool(c.f.is_array(R.at($.state, "charging_maps_visited"))))))) {
        R.child(R.slot($, "state"), "charging_maps_visited").value = R.record();
      }
      if (R.bool(!R.bool((R.lookup($.state, "escaped_charging_map") != null)))) {
        R.child(R.slot($, "state"), "escaped_charging_map").value = 0;
      }
      if (R.bool((R.bool(!R.bool(R.lookup($.state, "tasks"))) || R.bool(!R.bool(c.f.is_array(R.at($.state, "tasks"))))))) {
        R.child(R.slot($, "state"), "tasks").value = R.record();
      }
      return $.state;
      return null;
    } finally { R.release($); }
  });
  c.declare("raid_is_boss", function rule_raid_is_boss(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data"]);
    if (R.bool(!R.bool(c.f.is_array($.data)))) {
      return false;
    }
    if (R.bool(!R.bool(!R.bool(R.lookup($.data, "skill_raid_cagedbird"))))) {
      return true;
    }
    $.clbpara = R.copy((R.bool((R.lookup($.data, "clbpara") != null)) ? R.at($.data, "clbpara") : R.record()));
    if (R.bool((R.bool(!R.bool(c.f.is_array($.clbpara))) && R.bool(c.f.function_exists("get_clbpara"))))) {
      $.clbpara = R.copy(c.f.get_clbpara($.clbpara));
    }
    if (R.bool((R.bool(!R.bool(!R.bool(R.lookup($.clbpara, "skill")))) && R.bool(c.f.in_array("raid_cagedbird", R.at($.clbpara, "skill"), true))))) {
      return true;
    }
    $.boss = R.copy(c.f.raid_get_config("boss"));
    return R.eq(c.f.intval((R.bool((R.lookup($.data, "type") != null)) ? R.at($.data, "type") : 0)), c.f.intval((R.bool((R.lookup($.boss, "type") != null)) ? R.at($.boss, "type") : 94)), true);
    return null;
  });
  c.declare("raid_is_container", function rule_raid_is_container(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data"]);
    if (R.bool(!R.bool(c.f.is_array($.data)))) {
      return false;
    }
    $.containers = R.copy(c.f.raid_get_config("containers"));
    if (R.bool(R.eq(c.f.intval((R.bool((R.lookup($.data, "type") != null)) ? R.at($.data, "type") : 0)), c.f.intval((R.bool((R.lookup($.containers, "type") != null)) ? R.at($.containers, "type") : 93)), true))) {
      return true;
    }
    $.clbpara = R.copy(c.f.raid_decode_itempara((R.bool((R.lookup($.data, "clbpara") != null)) ? R.at($.data, "clbpara") : "")));
    return !R.bool(!R.bool(R.lookup($.clbpara, "raid_container")));
    return null;
  });
  c.declare("raid_is_treasure_item", function rule_raid_is_treasure_item(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["item"]);
    $.para = R.copy(c.f.raid_decode_itempara((R.bool((R.lookup($.item, "itmpara") != null)) ? R.at($.item, "itmpara") : "")));
    if (R.bool((R.bool(!R.bool(!R.bool(R.lookup($.para, "raid_treasure")))) && R.bool(c.f.is_array(R.at($.para, "raid_treasure")))))) {
      return true;
    }
    $.cfg = R.copy(c.f.raid_get_config("treasure"));
    $.kind = R.copy((R.bool((R.lookup($.cfg, "item_kind") != null)) ? R.str(R.at($.cfg, "item_kind")) : "RAIDT"));
    return (R.bool((R.lookup($.item, "itmk") != null)) && R.bool(R.eq(R.str(R.at($.item, "itmk")), $.kind, true)));
    return null;
  });
  c.declare("raid_get_treasure_rarity", function rule_raid_get_treasure_rarity(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["item"]);
    $.para = R.copy(c.f.raid_decode_itempara((R.bool((R.lookup($.item, "itmpara") != null)) ? R.at($.item, "itmpara") : "")));
    if (R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.para, "raid_treasure", true), "rarity"))))) {
      return c.f.max(1, c.f.intval(R.at(R.at($.para, "raid_treasure"), "rarity")));
    }
    if (R.bool(c.f.raid_is_treasure_item($.item))) {
      return (R.bool((R.cmp(c.f.intval((R.bool((R.lookup($.item, "itme") != null)) ? R.at($.item, "itme") : 0)), 9000) >= 0)) ? 7 : 1);
    }
    return 0;
    return null;
  });
  c.declare("raid_is_shop_item", function rule_raid_is_shop_item(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["item"]);
    $.para = R.copy(c.f.raid_decode_itempara((R.bool((R.lookup($.item, "itmpara") != null)) ? R.at($.item, "itmpara") : "")));
    return !R.bool(!R.bool(R.lookup($.para, "raid_shop")));
    return null;
  });
  c.declare("raid_is_bot_player", function rule_raid_is_bot_player(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["player"]);
    return (R.bool((R.bool(c.f.is_array($.player)) && R.bool((R.lookup($.player, "pass") != null)))) && R.bool(R.eq(R.str(R.at($.player, "pass")), "bot", true)));
    return null;
  });
  c.declare("raid_get_sanctuary_locations", function rule_raid_get_sanctuary_locations(..._args) {
    const $ = R.bindArgs(R.scope(), _args, []);
    try {
      R.alias(R.slot($, "gamevars"), R.slot(c.globals, "gamevars"));
      if (R.bool((R.bool(!R.bool(R.lookup($.gamevars, "sunisshining"))) || R.bool(!R.bool(c.f.is_array(R.at($.gamevars, "sunisshining"))))))) {
        return R.record();
      }
      return c.f.array_values(c.f.array_unique(c.f.array_map("intval", c.f.array_keys(R.at($.gamevars, "sunisshining")))));
      return null;
    } finally { R.release($); }
  });
  c.declare("raid_count_human_players", function rule_raid_count_human_players(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["current_data"]);
    if (_args.length <= 0) $.current_data = null;
    try {
      R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
      R.alias(R.slot($, "tablepre"), R.slot(c.globals, "tablepre"));
      $.total = 0;
      $.alive = 0;
      $.current_pid = R.copy((R.bool(c.f.is_array($.current_data)) ? c.f.intval((R.bool((R.lookup($.current_data, "pid") != null)) ? R.at($.current_data, "pid") : 0)) : 0));
      $.seen_current = false;
      if (R.bool(($.db != null && $.tablepre != null))) {
        $.result = R.copy($.db.query(("SELECT pid,hp,pass,type FROM " + R.str($.tablepre) + "players WHERE type=0")));
        _loop1: while (R.bool(($.row = R.copy($.db.fetch_array($.result))))) {
          c.tick();
          if (R.bool((R.bool((R.cmp($.current_pid, 0) > 0)) && R.bool(R.eq(c.f.intval(R.at($.row, "pid")), $.current_pid, true))))) {
            $.seen_current = true;
            if (R.bool((R.bool(R.eq(c.f.intval((R.bool((R.lookup($.current_data, "type") != null)) ? R.at($.current_data, "type") : 0)), 0, true)) && R.bool(!R.bool(c.f.raid_is_bot_player($.current_data)))))) {
              R.increment(R.slot($, "total"), 1, true);
              if (R.bool((R.cmp(c.f.intval((R.bool((R.lookup($.current_data, "hp") != null)) ? R.at($.current_data, "hp") : 0)), 0) > 0))) {
                R.increment(R.slot($, "alive"), 1, true);
              }
            }
            continue _loop1;
          }
          if (R.bool(c.f.raid_is_bot_player($.row))) {
            continue _loop1;
          }
          R.increment(R.slot($, "total"), 1, true);
          if (R.bool((R.cmp(c.f.intval((R.bool((R.lookup($.row, "hp") != null)) ? R.at($.row, "hp") : 0)), 0) > 0))) {
            R.increment(R.slot($, "alive"), 1, true);
          }
        }
      }
      if (R.bool((R.bool((R.bool((R.bool(!R.bool($.seen_current)) && R.bool((R.cmp($.current_pid, 0) > 0)))) && R.bool(R.eq(c.f.intval((R.bool((R.lookup($.current_data, "type") != null)) ? R.at($.current_data, "type") : 0)), 0, true)))) && R.bool(!R.bool(c.f.raid_is_bot_player($.current_data)))))) {
        R.increment(R.slot($, "total"), 1, true);
        if (R.bool((R.cmp(c.f.intval((R.bool((R.lookup($.current_data, "hp") != null)) ? R.at($.current_data, "hp") : 0)), 0) > 0))) {
          R.increment(R.slot($, "alive"), 1, true);
        }
      }
      return R.dict(["total", R.copy($.total), "alive", R.copy($.alive)]);
      return null;
    } finally { R.release($); }
  });
  c.declare("raid_should_end_for_no_humans", function rule_raid_should_end_for_no_humans(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["fallback_alivenum","current_data"]);
    if (_args.length <= 0) $.fallback_alivenum = null;
    if (_args.length <= 1) $.current_data = null;
    try {
      R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
      R.alias(R.slot($, "tablepre"), R.slot(c.globals, "tablepre"));
      R.alias(R.slot($, "gamestate"), R.slot(c.globals, "gamestate"));
      if (R.bool(!R.bool(($.db != null && $.tablepre != null)))) {
        return (R.bool(!R.eq($.fallback_alivenum, null, true)) && R.bool((R.cmp(c.f.intval($.fallback_alivenum), 0) <= 0)));
      }
      $.counts = R.copy(c.f.raid_count_human_players($.current_data));
      if (R.bool((R.cmp(R.at($.counts, "alive"), 0) > 0))) {
        return false;
      }
      $.gs = R.copy(c.f.intval((R.bool(($.gamestate != null)) ? $.gamestate : 0)));
      if (R.bool((R.cmp(R.at($.counts, "total"), 0) > 0))) {
        return true;
      }
      return (R.cmp($.gs, 30) >= 0);
      return null;
    } finally { R.release($); }
  });
  c.declare("raid_get_boss_action_threshold", function rule_raid_get_boss_action_threshold(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["current_data"]);
    if (_args.length <= 0) $.current_data = null;
    try {
      R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
      R.alias(R.slot($, "tablepre"), R.slot(c.globals, "tablepre"));
      $.action_cfg = R.copy(c.f.raid_get_config("action"));
      $.default = R.copy(c.f.max(1, c.f.intval((R.bool((R.lookup($.action_cfg, "boss_action_threshold") != null)) ? R.at($.action_cfg, "boss_action_threshold") : 3))));
      $.tiers = R.copy((R.bool((R.bool(!R.bool(!R.bool(R.lookup($.action_cfg, "boss_action_thresholds_by_humans")))) && R.bool(c.f.is_array(R.at($.action_cfg, "boss_action_thresholds_by_humans"))))) ? R.at($.action_cfg, "boss_action_thresholds_by_humans") : R.record()));
      if (R.bool((R.bool(!R.bool($.tiers)) || R.bool(!R.bool(($.db != null && $.tablepre != null)))))) {
        return $.default;
      }
      $.counts = R.copy(c.f.raid_count_human_players($.current_data));
      if (R.bool((R.cmp(R.at($.counts, "total"), 0) <= 0))) {
        return $.default;
      }
      $.alive = R.copy(c.f.max(1, c.f.intval(R.at($.counts, "alive"))));
      c.f.ksort(R.slot($, "tiers"), c.constant("SORT_NUMERIC"));
      const _loop2Source = $.tiers;
      _loop2: for (const _loop2Key of R.keys(_loop2Source)) {
        c.tick();
        $.max_humans = _loop2Key;
        $.threshold = R.copy(_loop2Source[_loop2Key]);
        if (R.bool((R.cmp($.alive, c.f.intval($.max_humans)) <= 0))) {
          return c.f.max(1, c.f.intval($.threshold));
        }
      }
      return c.f.max(1, c.f.intval(c.f.end($.tiers)));
      return null;
    } finally { R.release($); }
  });
  c.declare("raid_get_part_id_from_item", function rule_raid_get_part_id_from_item(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["item"]);
    $.para = R.copy(c.f.raid_decode_itempara((R.bool((R.lookup($.item, "itmpara") != null)) ? R.at($.item, "itmpara") : "")));
    return (R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.para, "raid_part", true), "id")))) ? R.str(R.at(R.at($.para, "raid_part"), "id")) : "");
    return null;
  });
  c.declare("raid_get_item_from_slot", function rule_raid_get_item_from_slot(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data","slot"]);
    $.slot = R.copy(c.f.intval($.slot));
    if (R.bool((R.bool((R.cmp($.slot, 0) < 0)) || R.bool((R.cmp($.slot, 6) > 0))))) {
      return R.record();
    }
    return R.dict([
      "itm", R.copy((R.bool((R.lookup($.data, (R.str("itm") + R.str($.slot))) != null)) ? R.at($.data, (R.str("itm") + R.str($.slot))) : "")),
      "itmk", R.copy((R.bool((R.lookup($.data, (R.str("itmk") + R.str($.slot))) != null)) ? R.at($.data, (R.str("itmk") + R.str($.slot))) : "")),
      "itme", R.copy((R.bool((R.lookup($.data, (R.str("itme") + R.str($.slot))) != null)) ? R.at($.data, (R.str("itme") + R.str($.slot))) : 0)),
      "itms", R.copy((R.bool((R.lookup($.data, (R.str("itms") + R.str($.slot))) != null)) ? R.at($.data, (R.str("itms") + R.str($.slot))) : 0)),
      "itmsk", R.copy((R.bool((R.lookup($.data, (R.str("itmsk") + R.str($.slot))) != null)) ? R.at($.data, (R.str("itmsk") + R.str($.slot))) : "")),
      "itmpara", R.copy((R.bool((R.lookup($.data, (R.str("itmpara") + R.str($.slot))) != null)) ? R.at($.data, (R.str("itmpara") + R.str($.slot))) : ""))
    ]);
    return null;
  });
  c.declare("raid_clear_item_slot", function rule_raid_clear_item_slot(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data","slot"], [0]);
    try {
      $.slot = R.copy(c.f.intval($.slot));
      if (R.bool((R.bool((R.cmp($.slot, 0) < 0)) || R.bool((R.cmp($.slot, 6) > 0))))) {
        return null;
      }
      R.child(R.slot($, "data"), (R.str("itm") + R.str($.slot))).value = "";
      R.child(R.slot($, "data"), (R.str("itmk") + R.str($.slot))).value = "";
      R.child(R.slot($, "data"), (R.str("itme") + R.str($.slot))).value = 0;
      R.child(R.slot($, "data"), (R.str("itms") + R.str($.slot))).value = 0;
      R.child(R.slot($, "data"), (R.str("itmsk") + R.str($.slot))).value = "";
      R.child(R.slot($, "data"), (R.str("itmpara") + R.str($.slot))).value = "";
      return null;
    } finally { R.release($); }
  });
  c.declare("raid_is_item_present", function rule_raid_is_item_present(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["item"]);
    try {
      R.alias(R.slot($, "nosta"), R.slot(c.globals, "nosta"));
      if (R.bool((R.bool(!R.bool(R.lookup($.item, "itm"))) || R.bool(!R.bool(R.lookup($.item, "itmk")))))) {
        return false;
      }
      if (R.bool(!R.bool((R.lookup($.item, "itms") != null)))) {
        return false;
      }
      return (R.bool((R.bool(R.eq(R.at($.item, "itms"), $.nosta, true)) || R.bool(R.eq(R.at($.item, "itms"), R.str($.nosta), true)))) || R.bool((R.cmp(c.f.intval(R.at($.item, "itms")), 0) > 0)));
      return null;
    } finally { R.release($); }
  });
  c.declare("raid_is_protected_item", function rule_raid_is_protected_item(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["item"]);
    if (R.bool(!R.eq(c.f.raid_get_part_id_from_item($.item), "", true))) {
      return true;
    }
    $.pve = R.copy(c.f.raid_get_config("pve"));
    $.name = R.copy((R.bool((R.lookup($.item, "itm") != null)) ? R.at($.item, "itm") : ""));
    if (R.bool((R.bool(!R.bool(!R.bool(R.lookup($.pve, "warp_item_name")))) && R.bool(R.eq($.name, R.at($.pve, "warp_item_name"), true))))) {
      return true;
    }
    $.para = R.copy(c.f.raid_decode_itempara((R.bool((R.lookup($.item, "itmpara") != null)) ? R.at($.item, "itmpara") : "")));
    return !R.bool(!R.bool(R.lookup($.para, "raid_protected")));
    return null;
  });
  c.declare("raid_get_item_kind_rate", function rule_raid_get_item_kind_rate(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["kind","rates","default_rate"]);
    if (R.bool((R.lookup($.rates, $.kind) != null))) {
      return c.f.floatval(R.at($.rates, $.kind));
    }
    $.best_length = (-R.num(1));
    $.best_rate = R.copy($.default_rate);
    const _loop3Source = $.rates;
    _loop3: for (const _loop3Key of R.keys(_loop3Source)) {
      c.tick();
      $.prefix = _loop3Key;
      $.rate = R.copy(_loop3Source[_loop3Key]);
      if (R.bool((R.bool((R.bool(!R.eq($.prefix, "", true)) && R.bool(R.eq(c.f.strpos($.kind, $.prefix), 0, true)))) && R.bool((R.cmp(c.f.strlen($.prefix), $.best_length) > 0))))) {
        $.best_length = R.copy(c.f.strlen($.prefix));
        $.best_rate = R.copy($.rate);
      }
    }
    return c.f.floatval($.best_rate);
    return null;
  });
  c.declare("raid_calculate_item_score", function rule_raid_calculate_item_score(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["item","apply_penalty"]);
    if (_args.length <= 1) $.apply_penalty = true;
    try {
      R.alias(R.slot($, "nosta"), R.slot(c.globals, "nosta"));
      $.scoring = R.copy(c.f.raid_get_config("scoring"));
      $.para = R.copy(c.f.raid_decode_itempara((R.bool((R.lookup($.item, "itmpara") != null)) ? R.at($.item, "itmpara") : "")));
      if (R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.para, "raid_treasure", true), "value"))))) {
        return c.f.max(0, c.f.intval(R.at(R.at($.para, "raid_treasure"), "value")));
      }
      if (R.bool(c.f.raid_is_treasure_item($.item))) {
        $.name_key = R.copy((R.bool((R.lookup($.item, "itm") != null)) ? R.str(R.at($.item, "itm")) : ""));
        $.trophy_val = R.copy((R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.scoring, "trophy_values", true), $.name_key)))) ? c.f.intval(R.at(R.at($.scoring, "trophy_values"), $.name_key)) : 0));
        return c.f.max(0, c.f.max(c.f.intval((R.bool((R.lookup($.item, "itme") != null)) ? R.at($.item, "itme") : 0)), $.trophy_val));
      }
      if (R.bool((R.bool($.apply_penalty) && R.bool(c.f.raid_is_shop_item($.item))))) {
        $.shop_mult = R.copy((R.bool((R.lookup($.scoring, "shop_item_score_multiplier") != null)) ? c.f.floatval(R.at($.scoring, "shop_item_score_multiplier")) : 0.0));
        if (R.bool((R.cmp($.shop_mult, 0.0) <= 0))) {
          return 0;
        }
      }
      $.kind = R.copy((R.bool((R.lookup($.item, "itmk") != null)) ? R.str(R.at($.item, "itmk")) : ""));
      $.effect = R.copy((R.bool((R.lookup($.item, "itme") != null)) ? c.f.floatval(R.at($.item, "itme")) : 0));
      $.durability = R.copy((R.bool((R.lookup($.item, "itms") != null)) ? R.at($.item, "itms") : 0));
      if (R.bool((R.bool(R.eq($.durability, $.nosta, true)) || R.bool(R.eq($.durability, R.str($.nosta), true))))) {
        $.durability = R.copy((R.bool((R.lookup($.scoring, "infinite_durability_value") != null)) ? c.f.floatval(R.at($.scoring, "infinite_durability_value")) : 0));
      }
      $.durability = R.copy(c.f.max(0, c.f.floatval($.durability)));
      $.default_rate = R.copy((R.bool((R.lookup($.scoring, "default_kind_rate") != null)) ? c.f.floatval(R.at($.scoring, "default_kind_rate")) : 0.8));
      $.kind_rates = R.copy((R.bool((R.bool(!R.bool(!R.bool(R.lookup($.scoring, "kind_rates")))) && R.bool(c.f.is_array(R.at($.scoring, "kind_rates"))))) ? R.at($.scoring, "kind_rates") : R.record()));
      $.kind_rate = R.copy(c.f.raid_get_item_kind_rate($.kind, $.kind_rates, $.default_rate));
      $.value = (R.num($.kind_rate) * R.num(R.arithmetic(R.add($.effect, $.durability), "/", 2)));
      $.default_attribute = R.copy((R.bool((R.lookup($.scoring, "default_property_value") != null)) ? c.f.floatval(R.at($.scoring, "default_property_value")) : 50));
      $.attribute_values = R.copy((R.bool((R.bool(!R.bool(!R.bool(R.lookup($.scoring, "property_values")))) && R.bool(c.f.is_array(R.at($.scoring, "property_values"))))) ? R.at($.scoring, "property_values") : R.record()));
      $.attributes = R.copy((R.bool((R.bool((R.lookup($.item, "itmsk") != null)) && R.bool(!R.eq(R.at($.item, "itmsk"), "", true)))) ? (R.bool(c.f.function_exists("get_itmsk_array")) ? c.f.get_itmsk_array(R.at($.item, "itmsk")) : c.f.preg_split("//u", R.at($.item, "itmsk"), (-R.num(1)), c.constant("PREG_SPLIT_NO_EMPTY"))) : R.record()));
      const _loop4Source = $.attributes;
      _loop4: for (const _loop4Key of R.keys(_loop4Source)) {
        c.tick();
        $.attribute = R.copy(_loop4Source[_loop4Key]);
        $.attribute_value = R.copy((R.bool((R.lookup($.attribute_values, $.attribute) != null)) ? R.at($.attribute_values, $.attribute) : $.default_attribute));
        if (R.bool(c.f.is_array($.attribute_value))) {
          $.attribute_value = R.copy((R.bool((R.lookup($.attribute_value, $.kind) != null)) ? R.at($.attribute_value, $.kind) : (R.bool((R.lookup($.attribute_value, "default") != null)) ? R.at($.attribute_value, "default") : $.default_attribute)));
        }
        R.modify(R.slot($, "value"), "+", c.f.floatval($.attribute_value));
      }
      if (R.bool($.apply_penalty)) {
        $.penalty = R.copy((R.bool((R.lookup($.scoring, "non_treasure_penalty") != null)) ? c.f.floatval(R.at($.scoring, "non_treasure_penalty")) : 0.3));
        R.modify(R.slot($, "value"), "*", $.penalty);
        if (R.bool(c.f.raid_is_shop_item($.item))) {
          $.shop_mult = R.copy((R.bool((R.lookup($.scoring, "shop_item_score_multiplier") != null)) ? c.f.floatval(R.at($.scoring, "shop_item_score_multiplier")) : 0.0));
          R.modify(R.slot($, "value"), "*", c.f.max(0.0, $.shop_mult));
        }
      }
      $.rounding = R.copy((R.bool((R.lookup($.scoring, "rounding") != null)) ? c.f.strtolower(R.str(R.at($.scoring, "rounding"))) : "round"));
      if (R.bool(R.eq($.rounding, "floor", true))) {
        $.score = R.copy(c.f.intval(c.f.floor($.value)));
      } else if (R.bool(R.eq($.rounding, "ceil", true))) {
        $.score = R.copy(c.f.intval(c.f.ceil($.value)));
      } else {
        $.score = R.copy(c.f.intval(c.f.round($.value)));
      }
      if (R.bool((R.bool($.apply_penalty) && R.bool(!R.bool(c.f.raid_is_shop_item($.item)))))) {
        $.name_key = R.copy((R.bool((R.lookup($.item, "itm") != null)) ? R.str(R.at($.item, "itm")) : ""));
        if (R.bool((R.bool(!R.eq($.name_key, "", true)) && R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.scoring, "trophy_values", true), $.name_key))))))) {
          $.score = R.copy(c.f.max($.score, c.f.intval(R.at(R.at($.scoring, "trophy_values"), $.name_key))));
        }
      }
      $.minimum = R.copy((R.bool((R.lookup($.scoring, "minimum_score") != null)) ? c.f.intval(R.at($.scoring, "minimum_score")) : 0));
      return c.f.max($.minimum, $.score);
      return null;
    } finally { R.release($); }
  });
  c.declare("raid_calculate_pve_reward", function rule_raid_calculate_pve_reward(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["personal_score","pve_contribution","parts_deployed"]);
    if (_args.length <= 1) $.pve_contribution = 0;
    if (_args.length <= 2) $.parts_deployed = 0;
    $.cfg = R.copy(c.f.raid_get_config("pve"));
    $.contrib_rate = R.copy((R.bool((R.lookup($.cfg, "contribution_score_rate") != null)) ? c.f.floatval(R.at($.cfg, "contribution_score_rate")) : 1.0));
    $.deploy_bonus = R.copy((R.bool((R.lookup($.cfg, "part_deploy_bonus") != null)) ? c.f.intval(R.at($.cfg, "part_deploy_bonus")) : 10000));
    $.effective_base = R.add(R.add(c.f.intval($.personal_score), c.f.intval(c.f.floor((R.num(c.f.max(0, c.f.intval($.pve_contribution))) * R.num($.contrib_rate))))), (R.num(c.f.max(0, c.f.intval($.parts_deployed))) * R.num($.deploy_bonus)));
    $.reward = R.copy((R.bool((R.lookup($.cfg, "victory_score_base") != null)) ? c.f.intval(R.at($.cfg, "victory_score_base")) : 50000));
    $.multiplier = R.copy((R.bool((R.lookup($.cfg, "victory_score_multiplier") != null)) ? c.f.floatval(R.at($.cfg, "victory_score_multiplier")) : 2.0));
    return c.f.max(0, c.f.intval(c.f.round((R.num(R.add($.effective_base, $.reward)) * R.num($.multiplier)))));
    return null;
  });
  c.declare("raid_shortest_path", function rule_raid_shortest_path(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["start","target","graph","blocked_nodes"]);
    if (_args.length <= 3) $.blocked_nodes = null;
    $.start = R.copy(c.f.intval($.start));
    $.target = R.copy(c.f.intval($.target));
    if (R.bool(R.eq($.blocked_nodes, null, true))) {
      $.blocked_nodes = R.copy(c.f.raid_get_sanctuary_locations());
    }
    $.blocked = R.record();
    const _loop5Source = R.asArray($.blocked_nodes);
    _loop5: for (const _loop5Key of R.keys(_loop5Source)) {
      c.tick();
      $.bn = R.copy(_loop5Source[_loop5Key]);
      R.child(R.slot($, "blocked"), c.f.intval($.bn)).value = true;
    }
    if (R.bool((R.lookup($.blocked, $.target) != null))) {
      return R.record();
    }
    if (R.bool(R.eq($.start, $.target, true))) {
      return R.list([R.copy($.start)]);
    }
    if (R.bool((R.bool(!R.bool((R.lookup($.graph, $.start) != null))) || R.bool(!R.bool((R.lookup($.graph, $.target) != null)))))) {
      return R.record();
    }
    $.queue = R.list([R.list([R.copy($.start)])]);
    $.visited = R.dict([$.start, true]);
    _loop6: while (R.bool(!R.bool(!R.bool($.queue)))) {
      c.tick();
      $.path = R.copy(c.f.array_shift(R.slot($, "queue")));
      $.node = R.copy(c.f.intval(c.f.end($.path)));
      $.neighbours = R.copy((R.bool((R.bool((R.lookup($.graph, $.node) != null)) && R.bool(c.f.is_array(R.at($.graph, $.node))))) ? R.at($.graph, $.node) : R.record()));
      const _loop7Source = $.neighbours;
      _loop7: for (const _loop7Key of R.keys(_loop7Source)) {
        c.tick();
        $.next = R.copy(_loop7Source[_loop7Key]);
        $.next = R.copy(c.f.intval($.next));
        if (R.bool((R.bool((R.lookup($.visited, $.next) != null)) || R.bool((R.lookup($.blocked, $.next) != null))))) {
          continue _loop7;
        }
        $.next_path = R.copy($.path);
        R.child(R.slot($, "next_path")).value = R.copy($.next);
        if (R.bool(R.eq($.next, $.target, true))) {
          return $.next_path;
        }
        R.child(R.slot($, "visited"), $.next).value = true;
        R.child(R.slot($, "queue")).value = R.copy($.next_path);
      }
    }
    return R.record();
    return null;
  });
  c.declare("raid_next_route_step", function rule_raid_next_route_step(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["start","target","graph","blocked_nodes"]);
    if (_args.length <= 3) $.blocked_nodes = null;
    $.path = R.copy(c.f.raid_shortest_path($.start, $.target, $.graph, $.blocked_nodes));
    return (R.bool((R.cmp(c.f.count($.path), 2) >= 0)) ? c.f.intval(R.at($.path, 1)) : c.f.intval($.start));
    return null;
  });
  c.declare("raid_choose_boss_target", function rule_raid_choose_boss_target(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["players","high_rp_chance"]);
    if (_args.length <= 1) $.high_rp_chance = 70;
    $.sanctuaries = R.copy(c.f.raid_get_sanctuary_locations());
    $.visible = R.record();
    const _loop8Source = $.players;
    _loop8: for (const _loop8Key of R.keys(_loop8Source)) {
      c.tick();
      $.player = R.copy(_loop8Source[_loop8Key]);
      if (R.bool(c.f.raid_is_bot_player($.player))) {
        continue _loop8;
      }
      if (R.bool((R.cmp(c.f.intval((R.bool((R.lookup($.player, "hp") != null)) ? R.at($.player, "hp") : 1)), 0) <= 0))) {
        continue _loop8;
      }
      if (R.bool(!R.eq(c.f.intval((R.bool((R.lookup($.player, "pgroup") != null)) ? R.at($.player, "pgroup") : 0)), 0, true))) {
        continue _loop8;
      }
      $.p_pls = R.copy(c.f.intval((R.bool((R.lookup($.player, "pls") != null)) ? R.at($.player, "pls") : 0)));
      if (R.bool((R.bool((R.cmp($.p_pls, 100) >= 0)) || R.bool(c.f.in_array($.p_pls, $.sanctuaries, true))))) {
        continue _loop8;
      }
      R.child(R.slot($, "visible")).value = R.copy($.player);
    }
    if (R.bool(!R.bool($.visible))) {
      return R.record();
    }
    c.f.usort(R.slot($, "visible"), function rule_closure_gamedata_ruleset_RAIDCAGEDBIRD_include_raid_core_php_440(..._args) {
      const $ = R.bindArgs(R.scope(), _args, ["a","b"]);
      $.arp = R.copy(c.f.intval((R.bool((R.lookup($.a, "rp") != null)) ? R.at($.a, "rp") : 0)));
      $.brp = R.copy(c.f.intval((R.bool((R.lookup($.b, "rp") != null)) ? R.at($.b, "rp") : 0)));
      if (R.bool(R.eq($.arp, $.brp, true))) {
        return (R.num(c.f.intval(R.at($.a, "pid"))) - R.num(c.f.intval(R.at($.b, "pid"))));
      }
      return (R.bool((R.cmp($.arp, $.brp) > 0)) ? (-R.num(1)) : 1);
      return null;
    });
    $.roll = R.copy((R.bool(c.f.function_exists("diceroll")) ? c.f.diceroll(99) : c.f.rand(0, 99)));
    if (R.bool((R.cmp($.roll, c.f.intval($.high_rp_chance)) < 0))) {
      $.highest = R.copy(c.f.intval((R.bool((R.lookup(R.lookup($.visible, 0, true), "rp") != null)) ? R.at(R.at($.visible, 0), "rp") : 0)));
      $.ties = R.record();
      const _loop9Source = $.visible;
      _loop9: for (const _loop9Key of R.keys(_loop9Source)) {
        c.tick();
        $.player = R.copy(_loop9Source[_loop9Key]);
        if (R.bool(!R.eq(c.f.intval((R.bool((R.lookup($.player, "rp") != null)) ? R.at($.player, "rp") : 0)), $.highest, true))) {
          break _loop9;
        }
        R.child(R.slot($, "ties")).value = R.copy($.player);
      }
      return (R.bool(R.eq(c.f.count($.ties), 1, true)) ? R.at($.ties, 0) : R.at($.ties, c.f.array_rand($.ties)));
    }
    $.minimum = null;
    const _loop10Source = $.visible;
    _loop10: for (const _loop10Key of R.keys(_loop10Source)) {
      c.tick();
      $.player = R.copy(_loop10Source[_loop10Key]);
      $.rp = R.copy(c.f.intval((R.bool((R.lookup($.player, "rp") != null)) ? R.at($.player, "rp") : 0)));
      if (R.bool((R.bool(R.eq($.minimum, null, true)) || R.bool((R.cmp($.rp, $.minimum) < 0))))) {
        $.minimum = R.copy($.rp);
      }
    }
    $.weighted = R.record();
    $.total = 0;
    const _loop11Source = $.visible;
    _loop11: for (const _loop11Key of R.keys(_loop11Source)) {
      c.tick();
      $.player = R.copy(_loop11Source[_loop11Key]);
      $.weight = R.copy(c.f.max(1, R.add((R.num(c.f.intval((R.bool((R.lookup($.player, "rp") != null)) ? R.at($.player, "rp") : 0))) - R.num(c.f.intval($.minimum))), 1)));
      R.modify(R.slot($, "total"), "+", $.weight);
      R.child(R.slot($, "weighted")).value = R.dict(["until", R.copy($.total), "player", R.copy($.player)]);
    }
    $.pick = R.copy(c.f.rand(1, c.f.max(1, $.total)));
    const _loop12Source = $.weighted;
    _loop12: for (const _loop12Key of R.keys(_loop12Source)) {
      c.tick();
      $.entry = R.copy(_loop12Source[_loop12Key]);
      if (R.bool((R.cmp($.pick, R.at($.entry, "until")) <= 0))) {
        return R.at($.entry, "player");
      }
    }
    return R.at($.visible, 0);
    return null;
  });
  c.declare("raid_can_start_move_search", function rule_raid_can_start_move_search(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["command","data","moveto"]);
    if (_args.length <= 2) $.moveto = 99;
    try {
      R.alias(R.slot($, "plsinfo"), R.slot(c.globals, "plsinfo"));
      R.alias(R.slot($, "hplsinfo"), R.slot(c.globals, "hplsinfo"));
      R.alias(R.slot($, "arealist"), R.slot(c.globals, "arealist"));
      R.alias(R.slot($, "areanum"), R.slot(c.globals, "areanum"));
      R.alias(R.slot($, "hack"), R.slot(c.globals, "hack"));
      R.alias(R.slot($, "movesp"), R.slot(c.globals, "movesp"));
      R.alias(R.slot($, "movehp"), R.slot(c.globals, "movehp"));
      R.alias(R.slot($, "inf_move_sp"), R.slot(c.globals, "inf_move_sp"));
      if (R.bool((R.bool(!R.eq($.command, "move", true)) && R.bool(!R.eq($.command, "search", true))))) {
        return false;
      }
      if (R.bool((R.bool(!R.eq(c.f.intval((R.bool((R.lookup($.data, "type") != null)) ? R.at($.data, "type") : 0)), 0, true)) || R.bool((R.cmp(c.f.intval((R.bool((R.lookup($.data, "hp") != null)) ? R.at($.data, "hp") : 0)), 0) <= 0))))) {
        return false;
      }
      $.pls = R.copy(c.f.intval((R.bool((R.lookup($.data, "pls") != null)) ? R.at($.data, "pls") : 0)));
      $.pgroup = R.copy(c.f.intval((R.bool((R.lookup($.data, "pgroup") != null)) ? R.at($.data, "pgroup") : 0)));
      $.hidden = (R.bool(!R.bool((R.lookup($.plsinfo, $.pls) != null))) && R.bool((R.lookup($.hplsinfo, $.pgroup) != null)));
      if (R.bool(R.eq($.command, "move", true))) {
        $.moveto = R.copy(c.f.intval($.moveto));
        if (R.bool(R.eq($.pls, $.moveto, true))) {
          return false;
        }
        if (R.bool($.hidden)) {
          if (R.bool(!R.bool((R.lookup(R.lookup($.hplsinfo, $.pgroup, true), $.moveto) != null)))) {
            return false;
          }
        } else {
          if (R.bool((R.bool((R.bool(!R.bool((R.lookup($.plsinfo, $.moveto) != null))) || R.bool((R.cmp($.moveto, 0) < 0)))) || R.bool((R.cmp($.moveto, c.f.count($.plsinfo)) >= 0))))) {
            return false;
          }
          $.area_index = R.copy(c.f.array_search($.moveto, $.arealist, true));
          if (R.bool((R.bool((R.bool(!R.eq($.area_index, false, true)) && R.bool((R.cmp($.area_index, $.areanum) <= 0)))) && R.bool(!R.bool($.hack))))) {
            return false;
          }
        }
      } else if (R.bool(!R.bool($.hidden))) {
        $.area_index = R.copy(c.f.array_search($.pls, $.arealist, true));
        if (R.bool((R.bool((R.bool(!R.eq($.area_index, false, true)) && R.bool((R.cmp($.area_index, $.areanum) <= 0)))) && R.bool(!R.bool($.hack))))) {
          return false;
        }
      }
      $.cost = R.copy((R.bool(($.movesp != null)) ? c.f.intval($.movesp) : 0));
      if (R.bool((R.bool((R.bool(!R.bool(!R.bool(R.lookup($.data, "inf")))) && R.bool(!R.bool(!R.bool($.inf_move_sp))))) && R.bool(c.f.is_array($.inf_move_sp))))) {
        const _loop13Source = $.inf_move_sp;
        _loop13: for (const _loop13Key of R.keys(_loop13Source)) {
          c.tick();
          $.injury = _loop13Key;
          $.extra = R.copy(_loop13Source[_loop13Key]);
          if (R.bool(!R.eq(c.f.strpos(R.at($.data, "inf"), $.injury), false, true))) {
            R.modify(R.slot($, "cost"), "+", c.f.intval($.extra));
          }
        }
      }
      $.primary = R.copy((R.bool(R.eq(c.f.intval((R.bool((R.lookup($.data, "horizon") != null)) ? R.at($.data, "horizon") : 0)), 1, true)) ? "hp" : "sp"));
      $.secondary = R.copy((R.bool(R.eq($.primary, "hp", true)) ? "sp" : "hp"));
      $.move_hp_rate = R.copy((R.bool(($.movehp != null)) ? c.f.floatval($.movehp) : 1));
      return (R.bool((R.cmp(c.f.intval((R.bool((R.lookup($.data, $.primary) != null)) ? R.at($.data, $.primary) : 0)), $.cost) > 0)) || R.bool((R.cmp(c.f.intval((R.bool((R.lookup($.data, $.secondary) != null)) ? R.at($.data, $.secondary) : 0)), c.f.round((R.num($.cost) * R.num($.move_hp_rate)))) > 0)));
      return null;
    } finally { R.release($); }
  });
  c.declare("raid_player_has_stash", function rule_raid_player_has_stash(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data"]);
    $.clbpara = R.copy((R.bool((R.lookup($.data, "clbpara") != null)) ? R.at($.data, "clbpara") : R.record()));
    if (R.bool((R.bool(!R.bool(c.f.is_array($.clbpara))) && R.bool(c.f.function_exists("get_clbpara"))))) {
      $.clbpara = R.copy(c.f.get_clbpara($.clbpara));
    }
    return (R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.clbpara, "raid", true), "score")))) || R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.clbpara, "raid", true), "stored_items")))));
    return null;
  });
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  return 1;
}
