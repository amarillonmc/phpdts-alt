import {raidNews} from "../../../../../engine/raid.mjs"
// BUFFALO · gamedata/ruleset/RAIDCAGEDBIRD/include/ruleset.func.php · f9b507c
import * as R from "../../../../../engine/values.mjs"

export default function run(c, $) {
  c.declare("raid_mark_direct_execution", function rule_raid_mark_direct_execution(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["pa","pd"], [0,1]);
    try {
      c.f.raid_init_player_state(R.slot($, "pd"));
      $.states = R.copy(c.f.raid_get_config("states"));
      $.death_state = R.copy(c.f.intval((R.bool((R.lookup($.states, "direct_hit") != null)) ? R.at($.states, "direct_hit") : 61)));
      R.child(R.child(R.child(R.slot($, "pd"), "clbpara"), "raid"), "bird_direct_hit").value = 1;
      R.child(R.child(R.child(R.slot($, "pd"), "clbpara"), "raid"), "bird_direct_attacker").value = R.copy(c.f.intval((R.bool((R.lookup($.pa, "pid") != null)) ? R.at($.pa, "pid") : 0)));
      R.child(R.slot($, "pd"), "gg_flag").value = R.copy($.death_state);
      return c.f.max(1000000000, R.add(R.add(c.f.intval((R.bool((R.lookup($.pd, "hp") != null)) ? R.at($.pd, "hp") : 0)), c.f.intval((R.bool((R.lookup($.pd, "mhp") != null)) ? R.at($.pd, "mhp") : 0))), 1));
      return null;
    } finally { R.release($); }
  });
  c.declare("raid_restore_cagedbird_shell", function rule_raid_restore_cagedbird_shell(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data"], [0]);
    try {
      R.child(R.slot($, "data"), "hp").value = R.copy(c.f.max(1, c.f.intval((R.bool((R.lookup($.data, "mhp") != null)) ? R.at($.data, "mhp") : 1))));
      R.child(R.slot($, "data"), "sp").value = R.copy(c.f.max(1, c.f.intval((R.bool((R.lookup($.data, "msp") != null)) ? R.at($.data, "msp") : 1))));
      R.child(R.slot($, "data"), "state").value = 0;
      R.child(R.slot($, "data"), "bid").value = 0;
      R.child(R.slot($, "data"), "action").value = "";
      return null;
    } finally { R.release($); }
  });
  c.declare("ruleset_damage_immunity_hook", function rule_ruleset_damage_immunity_hook(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data","source","damage"], [0]);
    try {
      return (R.bool(c.f.raid_is_boss($.data)) ? 0 : null);
      return null;
    } finally { R.release($); }
  });
  c.declare("ruleset_natural_death_hook", function rule_ruleset_natural_death_hook(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data","death","kname","ktype","annex"], [0]);
    if (_args.length <= 2) $.kname = "";
    if (_args.length <= 3) $.ktype = 0;
    if (_args.length <= 4) $.annex = "";
    try {
      if (R.bool(!R.bool(c.f.raid_is_boss($.data)))) {
        return null;
      }
      c.f.raid_restore_cagedbird_shell(R.slot($, "data"));
      return true;
      return null;
    } finally { R.release($); }
  });
  c.declare("ruleset_pre_kill_cancel_hook", function rule_ruleset_pre_kill_cancel_hook(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["pa","pd","active","death"], [0,1]);
    try {
      return (R.bool(c.f.raid_is_boss($.pd)) ? true : null);
      return null;
    } finally { R.release($); }
  });
  c.declare("ruleset_get_fix_damage_hook", function rule_ruleset_get_fix_damage_hook(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["pa","pd","active"], [0,1]);
    try {
      if (R.bool(c.f.raid_is_boss($.pd))) {
        return 0;
      }
      if (R.bool((R.bool(c.f.raid_is_boss($.pa)) && R.bool(R.eq(c.f.intval((R.bool((R.lookup($.pd, "type") != null)) ? R.at($.pd, "type") : 0)), 0, true))))) {
        return c.f.raid_mark_direct_execution(R.slot($, "pa"), R.slot($, "pd"));
      }
      return null;
      return null;
    } finally { R.release($); }
  });
  c.declare("ruleset_final_damage_fix_hook", function rule_ruleset_final_damage_fix_hook(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["pa","pd","active","final_damage"], [0,1]);
    try {
      if (R.bool(c.f.raid_is_boss($.pd))) {
        return 0;
      }
      if (R.bool((R.bool(c.f.raid_is_boss($.pa)) && R.bool(R.eq(c.f.intval((R.bool((R.lookup($.pd, "type") != null)) ? R.at($.pd, "type") : 0)), 0, true))))) {
        return c.f.raid_mark_direct_execution(R.slot($, "pa"), R.slot($, "pd"));
      }
      return null;
      return null;
    } finally { R.release($); }
  });
  c.declare("ruleset_revive_process_hook", function rule_ruleset_revive_process_hook(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["pa","pd","active"], [0,1]);
    try {
      if (R.bool(c.f.raid_is_boss($.pd))) {
        c.f.raid_restore_cagedbird_shell(R.slot($, "pd"));
        return 1;
      }
      $.clbpara = R.copy((R.bool((R.lookup($.pd, "clbpara") != null)) ? R.at($.pd, "clbpara") : R.record()));
      if (R.bool((R.bool(!R.bool(c.f.is_array($.clbpara))) && R.bool(c.f.function_exists("get_clbpara"))))) {
        $.clbpara = R.copy(c.f.get_clbpara($.clbpara));
      }
      if (R.bool((R.bool(c.f.raid_is_boss($.pa)) && R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.clbpara, "raid", true), "bird_direct_hit"))))))) {
        return 0;
      }
      return null;
      return null;
    } finally { R.release($); }
  });
  c.declare("ruleset_command_request_begin_hook", function rule_ruleset_command_request_begin_hook(..._args) {
    const $ = R.bindArgs(R.scope(), _args, []);
    return c.f.raid_acquire_command_lock();
    return null;
  });
  c.declare("raid_track_charging_exposure", function rule_raid_track_charging_exposure(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data","pre_pls","pre_pgroup"], [0]);
    if (_args.length <= 1) $.pre_pls = null;
    if (_args.length <= 2) $.pre_pgroup = null;
    try {
      if (R.bool((R.bool(!R.bool(c.f.is_array($.data))) || R.bool(c.f.raid_is_bot_player($.data))))) {
        return null;
      }
      if (R.bool((R.bool(!R.eq(c.f.intval((R.bool((R.lookup($.data, "type") != null)) ? R.at($.data, "type") : 0)), 0, true)) || R.bool((R.cmp(c.f.intval((R.bool((R.lookup($.data, "hp") != null)) ? R.at($.data, "hp") : 0)), 0) <= 0))))) {
        return null;
      }
      c.f.raid_init_player_state(R.slot($, "data"));
      $.ev = R.copy((R.bool(c.f.function_exists("raid_event_state")) ? R.value(c.f.raid_event_state()) : R.record()));
      $.charging = (R.bool(!R.bool(!R.bool(R.lookup($.ev, "boss_charging")))) || R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.ev, "boss", true), "charging")))));
      $.boss_pls = R.copy((R.bool((R.lookup($.ev, "boss_pls") != null)) ? c.f.intval(R.at($.ev, "boss_pls")) : (R.bool((R.lookup(R.lookup($.ev, "boss", true), "pls") != null)) ? c.f.intval(R.at(R.at($.ev, "boss"), "pls")) : (-R.num(1)))));
      if (R.bool((R.bool(!R.bool($.charging)) || R.bool((R.cmp($.boss_pls, 0) < 0))))) {
        return null;
      }
      $.cur_pls = R.copy(c.f.intval((R.bool((R.lookup($.data, "pls") != null)) ? R.at($.data, "pls") : (-R.num(1)))));
      $.cur_pgroup = R.copy(c.f.intval((R.bool((R.lookup($.data, "pgroup") != null)) ? R.at($.data, "pgroup") : 0)));
      R.alias(R.slot($, "visited"), R.child(R.child(R.child(R.slot($, "data"), "clbpara"), "raid"), "charging_maps_visited"));
      if (R.bool(!R.bool(c.f.is_array($.visited)))) {
        $.visited = R.record();
      }
      if (R.bool((R.bool(R.eq($.cur_pgroup, 0, true)) && R.bool(R.eq($.cur_pls, $.boss_pls, true))))) {
        if (R.bool((R.bool(!R.bool(c.f.in_array($.boss_pls, $.visited, true))) && R.bool((R.cmp(c.f.count($.visited), 8) < 0))))) {
          R.child(R.slot($, "visited")).value = R.copy($.boss_pls);
        }
      }
      if (R.bool((R.bool((R.bool(!R.eq($.pre_pls, null, true)) && R.bool(R.eq(c.f.intval($.pre_pgroup), 0, true)))) && R.bool(R.eq(c.f.intval($.pre_pls), $.boss_pls, true))))) {
        if (R.bool((R.bool(!R.bool(c.f.in_array($.boss_pls, $.visited, true))) && R.bool((R.cmp(c.f.count($.visited), 8) < 0))))) {
          R.child(R.slot($, "visited")).value = R.copy($.boss_pls);
        }
        if (R.bool((R.bool(R.eq($.cur_pgroup, 0, true)) && R.bool(!R.eq($.cur_pls, $.boss_pls, true))))) {
          R.child(R.child(R.child(R.slot($, "data"), "clbpara"), "raid"), "escaped_charging_map").value = 1;
        }
      }
      return null;
    } finally { R.release($); }
  });
  c.declare("ruleset_command_prepare_hook", function rule_ruleset_command_prepare_hook(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data","command"], [0]);
    try {
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      if (R.bool(!R.bool(c.f.raid_acquire_command_lock()))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"red\">⟪010863⟫</span><br>");
        return false;
      }
      c.f.raid_init_player_state(R.slot($, "data"));
      R.child(R.child(R.child(R.slot($, "data"), "clbpara"), "raid"), "_pre_pls").value = R.copy(c.f.intval((R.bool((R.lookup($.data, "pls") != null)) ? R.at($.data, "pls") : (-R.num(1)))));
      R.child(R.child(R.child(R.slot($, "data"), "clbpara"), "raid"), "_pre_pgroup").value = R.copy(c.f.intval((R.bool((R.lookup($.data, "pgroup") != null)) ? R.at($.data, "pgroup") : 0)));
      c.f.raid_track_charging_exposure(R.slot($, "data"));
      R.remove(R.at(R.at($.data, "clbpara"), "raid"), "eligible_action");
      R.remove(R.at(R.at($.data, "clbpara"), "raid"), "completed_action");
      if (R.bool(c.f.function_exists("raid_handle_route_command"))) {
        $.handled = R.copy(c.f.raid_handle_route_command(R.slot($, "data"), $.command));
        if (R.bool(R.eq($.handled, true, true))) {
          return false;
        }
      }
      if (R.bool((R.bool((R.bool((R.bool(R.eq($.command, "move", true)) || R.bool(R.eq($.command, "search", true)))) && R.bool(R.eq(c.f.intval((R.bool((R.lookup($.data, "type") != null)) ? R.at($.data, "type") : 0)), 0, true)))) && R.bool((R.bool(!R.bool((R.lookup($.data, "pass") != null))) || R.bool(!R.eq(R.at($.data, "pass"), "bot", true))))))) {
        R.child(R.child(R.child(R.slot($, "data"), "clbpara"), "raid"), "eligible_action").value = R.copy($.command);
      }
      return true;
      return null;
    } finally { R.release($); }
  });
  c.declare("ruleset_move_search_success_hook", function rule_ruleset_move_search_success_hook(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data","command","forced_transport"], [0]);
    if (_args.length <= 2) $.forced_transport = false;
    try {
      c.f.raid_init_player_state(R.slot($, "data"));
      if (R.bool($.forced_transport)) {
        return null;
      }
      $.eligible = R.copy((R.bool((R.lookup(R.lookup(R.lookup($.data, "clbpara", true), "raid", true), "eligible_action") != null)) ? R.at(R.at(R.at($.data, "clbpara"), "raid"), "eligible_action") : ""));
      if (R.bool(R.eq($.eligible, $.command, true))) {
        R.child(R.child(R.child(R.slot($, "data"), "clbpara"), "raid"), "completed_action").value = R.copy($.command);
      }
      return null;
    } finally { R.release($); }
  });
  c.declare("ruleset_command_end_hook", function rule_ruleset_command_end_hook(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data","command"], [0]);
    try {
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      if (R.bool((R.bool(!R.bool(c.f.raid_command_lock_is_held())) && R.bool(!R.bool(c.f.raid_acquire_command_lock()))))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"red\">⟪010864⟫</span><br>");
        return null;
      }
      c.f.raid_init_player_state(R.slot($, "data"));
      $.pre_pls = R.copy((R.bool((R.lookup(R.lookup(R.lookup($.data, "clbpara", true), "raid", true), "_pre_pls") != null)) ? c.f.intval(R.at(R.at(R.at($.data, "clbpara"), "raid"), "_pre_pls")) : null));
      $.pre_pgroup = R.copy((R.bool((R.lookup(R.lookup(R.lookup($.data, "clbpara", true), "raid", true), "_pre_pgroup") != null)) ? c.f.intval(R.at(R.at(R.at($.data, "clbpara"), "raid"), "_pre_pgroup")) : null));
      R.remove(R.at(R.at($.data, "clbpara"), "raid"), "_pre_pls");
      R.remove(R.at(R.at($.data, "clbpara"), "raid"), "_pre_pgroup");
      c.f.raid_track_charging_exposure(R.slot($, "data"), $.pre_pls, $.pre_pgroup);
      $.completed = R.copy((R.bool((R.lookup(R.lookup(R.lookup($.data, "clbpara", true), "raid", true), "completed_action") != null)) ? R.at(R.at(R.at($.data, "clbpara"), "raid"), "completed_action") : ""));
      R.remove(R.at(R.at($.data, "clbpara"), "raid"), "eligible_action");
      R.remove(R.at(R.at($.data, "clbpara"), "raid"), "completed_action");
      if (R.bool((R.bool((R.bool(R.eq($.completed, "move", true)) || R.bool(R.eq($.completed, "search", true)))) && R.bool(c.f.function_exists("raid_record_valid_action"))))) {
        c.f.raid_record_valid_action(R.slot($, "data"), $.completed);
        c.f.raid_track_charging_exposure(R.slot($, "data"));
      }
      if (R.bool(c.f.function_exists("raid_reconcile_seal_parts"))) {
        c.f.raid_reconcile_seal_parts(R.slot($, "data"));
      }
      if (R.bool(c.f.function_exists("raid_sync_tasks"))) {
        c.f.raid_sync_tasks(R.slot($, "data"), false);
      }
      return null;
    } finally { R.release($); }
  });
  c.declare("ruleset_command_request_end_hook", function rule_ruleset_command_request_end_hook(..._args) {
    const $ = R.bindArgs(R.scope(), _args, []);
    c.f.raid_release_command_lock();
    return null;
  });
  c.declare("ruleset_command_post_save_hook", function rule_ruleset_command_post_save_hook(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data","command"], [0]);
    try {
      R.alias(R.slot($, "now"), R.slot(c.globals, "now"));
      R.alias(R.slot($, "gamestate"), R.slot(c.globals, "gamestate"));
      if (R.bool((R.bool((R.bool((R.bool((R.cmp(c.f.intval((R.bool(($.gamestate != null)) ? $.gamestate : 0)), 10) >= 0)) && R.bool(c.f.function_exists("raid_should_end_for_no_humans")))) && R.bool(c.f.raid_should_end_for_no_humans(null, $.data)))) && R.bool(c.f.function_exists("gameover"))))) {
        c.f.gameover($.now, "end1");
      }
      c.f.ruleset_command_request_end_hook();
      return null;
    } finally { R.release($); }
  });
  c.declare("ruleset_round_init_hook", function rule_ruleset_round_init_hook(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["mode"]);
    if (R.bool((R.bool((R.bool((R.bool(R.arithmetic($.mode, "&", 1)) && R.bool(R.arithmetic($.mode, "&", 16)))) && R.bool(R.arithmetic($.mode, "&", 32)))) && R.bool(c.f.function_exists("raid_event_initialize_round"))))) {
      c.f.raid_event_initialize_round();
      if (R.bool(c.f.function_exists("raid_initialize_pve_route"))) {
        c.f.raid_initialize_pve_route();
      }
    }
    return null;
  });
  c.declare("ruleset_should_randomize_npc", function rule_ruleset_should_randomize_npc(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["configured_pls"]);
    return R.eq(c.f.intval($.configured_pls), 99, true);
    return null;
  });
  c.declare("ruleset_get_random_npc_location", function rule_ruleset_get_random_npc_location(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["map_count"]);
    if (_args.length <= 0) $.map_count = 0;
    $.safe = R.copy(c.f.raid_get_config("safe_locations"));
    if (R.bool(!R.bool($.safe))) {
      $.safe = R.list([1]);
    }
    return c.f.intval(R.at($.safe, c.f.array_rand($.safe)));
    return null;
  });
  c.declare("ruleset_force_player_initiative_hook", function rule_ruleset_force_player_initiative_hook(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["enemy","player"]);
    if (_args.length <= 1) $.player = R.record();
    $.containers = R.copy(c.f.raid_get_config("containers"));
    return (R.bool((R.bool(c.f.raid_is_container($.enemy)) && R.bool(!R.bool(!R.bool(R.lookup($.containers, "passive")))))) ? true : null);
    return null;
  });
  c.declare("ruleset_npc_help_filter_hook", function rule_ruleset_npc_help_filter_hook(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["npcinfo","npcdescription"], [0,1]);
    try {
      if (R.bool((R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.npcinfo, 93, true), "asub")))) && R.bool(c.f.is_array(R.at(R.at($.npcinfo, 93), "asub")))))) {
        R.child(R.child(R.slot($, "npcinfo"), 93), "asub").value = R.copy(c.f.array_slice(R.at(R.at($.npcinfo, 93), "asub"), 0, 4, true));
      }
      if (R.bool((R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.npcdescription, 93, true), "sub")))) && R.bool(c.f.is_array(R.at(R.at($.npcdescription, 93), "sub")))))) {
        $.descriptions = R.copy(R.at(R.at($.npcdescription, 93), "sub"));
        $.containers = R.copy(c.f.raid_get_config("containers"));
        $.total = R.copy(c.f.max(0, c.f.intval((R.bool((R.lookup($.containers, "count") != null)) ? R.at($.containers, "count") : 48))));
        $.base = R.copy(c.f.intval(c.f.floor(R.arithmetic($.total, "/", 4))));
        $.remainder = R.arithmetic($.total, "%", 4);
        const _loop1Source = $.descriptions;
        _loop1: for (const _loop1Key of R.keys(_loop1Source)) {
          c.tick();
          $.sub_id = _loop1Key;
          R.alias(R.slot($, "description"), R.slot(_loop1Source, _loop1Key));
          $.sub_id = R.copy(c.f.intval($.sub_id));
          R.child(R.slot($, "description"), "count").value = R.add($.base, (R.bool((R.bool((R.cmp($.sub_id, 0) > 0)) && R.bool((R.cmp($.sub_id, $.remainder) <= 0)))) ? 1 : 0));
        }
        R.remove($, "description");
        R.child(R.child(R.slot($, "npcdescription"), 93), "sub").value = R.copy($.descriptions);
        R.child(R.child(R.slot($, "npcdescription"), 93), "asub").value = R.copy($.descriptions);
      }
      return null;
    } finally { R.release($); }
  });
  c.declare("ruleset_death_page_copy_hook", function rule_ruleset_death_page_copy_hook(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["state"]);
    $.states = R.copy(c.f.raid_get_config("states"));
    $.extraction = R.copy((R.bool((R.lookup($.states, "extraction") != null)) ? c.f.intval(R.at($.states, "extraction")) : 63));
    if (R.bool(!R.eq(c.f.intval($.state), $.extraction, true))) {
      return null;
    }
    return R.dict(["time_label", "⟪010865⟫", "status", "⟪010866⟫", "button", "⟪010867⟫"]);
    return null;
  });
  c.declare("ruleset_player_init_hook", function rule_ruleset_player_init_hook(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data"], [0]);
    try {
      c.f.raid_init_player_state(R.slot($, "data"));
      c.f.raid_track_charging_exposure(R.slot($, "data"));
      $.had_lock = R.copy(c.f.raid_command_lock_is_held());
      $.can_reconcile = (R.bool($.had_lock) || R.bool(c.f.raid_acquire_command_lock()));
      if (R.bool((R.bool($.can_reconcile) && R.bool(c.f.function_exists("raid_reconcile_seal_parts"))))) {
        if (R.bool($.had_lock)) {
          c.f.raid_reconcile_seal_parts(R.slot($, "data"));
        } else {
          c.f.raid_reconcile_seal_parts();
        }
      }
      if (R.bool((R.bool(!R.bool($.had_lock)) && R.bool($.can_reconcile)))) {
        c.f.raid_release_command_lock();
      }
      if (R.bool(c.f.function_exists("raid_sync_tasks"))) {
        c.f.raid_sync_tasks(R.slot($, "data"), false);
      }
      return null;
    } finally { R.release($); }
  });
  c.declare("ruleset_itemuse_hook", function rule_ruleset_itemuse_hook(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data","slot","item"], [0]);
    try {
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      R.alias(R.slot($, "mode"), R.slot(c.globals, "mode"));
      $.cfg = R.copy(c.f.raid_get_config());
      if (R.bool((R.bool(!R.bool(!R.bool(R.lookup($.cfg, "disabled_route_items")))) && R.bool(c.f.in_array((R.bool((R.lookup($.item, "itm") != null)) ? R.at($.item, "itm") : ""), R.at($.cfg, "disabled_route_items"), true))))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"red\">⟪010868⟫</span><br>");
        $.mode = "command";
        return true;
      }
      if (R.bool(c.f.function_exists("raid_handle_route_itemuse"))) {
        return R.eq(c.f.raid_handle_route_itemuse(R.slot($, "data"), c.f.intval($.slot), $.item), true, true);
      }
      return false;
      return null;
    } finally { R.release($); }
  });
  c.declare("ruleset_shop_buy_hook", function rule_ruleset_shop_buy_hook(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data","iteminfo","bnum"], [0,1]);
    if (_args.length <= 2) $.bnum = 1;
    try {
      $.para = R.copy(c.f.raid_decode_itempara((R.bool((R.lookup($.data, "itmpara0") != null)) ? R.at($.data, "itmpara0") : "")));
      R.child(R.slot($, "para"), "raid_shop").value = 1;
      R.child(R.slot($, "data"), "itmpara0").value = R.copy(c.f.raid_encode_itempara($.para));
      return null;
    } finally { R.release($); }
  });
  c.declare("ruleset_killer_rp_hook", function rule_ruleset_killer_rp_hook(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["pa","pd","active"], [0,1]);
    try {
      if (R.bool(!R.bool(c.f.raid_is_container($.pd)))) {
        return null;
      }
      $.rp_cfg = R.copy(c.f.raid_get_config("rp"));
      return (R.bool((R.lookup($.rp_cfg, "container_kill_rp") != null)) ? c.f.max(0, c.f.intval(R.at($.rp_cfg, "container_kill_rp"))) : 5);
      return null;
    } finally { R.release($); }
  });
  c.declare("ruleset_itemget_hook", function rule_ruleset_itemget_hook(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data"], [0]);
    try {
      R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
      R.alias(R.slot($, "tablepre"), R.slot(c.globals, "tablepre"));
      if (R.bool(c.f.raid_is_bot_player($.data))) {
        _loop2: for (($.s = 0); R.bool(((R.cmp($.s, 6) <= 0))); R.increment(R.slot($, "s"), 1, true)) {
          c.tick();
          $.item = R.copy(c.f.raid_get_item_from_slot($.data, $.s));
          if (R.bool(R.eq(c.f.raid_get_part_id_from_item($.item), "", true))) {
            continue _loop2;
          }
          if (R.bool(($.db != null && $.tablepre != null))) {
            $.db.array_insert((R.str($.tablepre) + "mapitem"), R.dict([
              "itm", R.copy(R.at($.item, "itm")),
              "itmk", R.copy(R.at($.item, "itmk")),
              "itme", R.copy(R.at($.item, "itme")),
              "itms", R.copy(R.at($.item, "itms")),
              "itmsk", R.copy(R.at($.item, "itmsk")),
              "itmpara", R.copy(R.at($.item, "itmpara")),
              "pls", R.copy(c.f.intval((R.bool((R.lookup($.data, "pls") != null)) ? R.at($.data, "pls") : 1)))
            ]));
          }
          c.f.raid_clear_item_slot(R.slot($, "data"), $.s);
        }
        return null;
      }
      if (R.bool(c.f.function_exists("raid_reconcile_seal_parts"))) {
        c.f.raid_reconcile_seal_parts(R.slot($, "data"));
      }
      if (R.bool(c.f.function_exists("raid_sync_tasks"))) {
        c.f.raid_sync_tasks(R.slot($, "data"), false);
      }
      return null;
    } finally { R.release($); }
  });
  c.declare("ruleset_player_kill_hook", function rule_ruleset_player_kill_hook(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["pa","pd","active"], [0,1]);
    try {
      if (R.bool((R.bool(c.f.raid_is_container($.pd)) && R.bool(c.f.function_exists("raid_handle_container_kill"))))) {
        c.f.raid_handle_container_kill(R.slot($, "pa"), R.slot($, "pd"), $.active);
      }
      if (R.bool(c.f.raid_is_boss($.pa))) {
        $.clbpara = R.copy((R.bool((R.lookup($.pd, "clbpara") != null)) ? R.at($.pd, "clbpara") : R.record()));
        if (R.bool((R.bool(!R.bool(c.f.is_array($.clbpara))) && R.bool(c.f.function_exists("get_clbpara"))))) {
          $.clbpara = R.copy(c.f.get_clbpara($.clbpara));
        }
        if (R.bool((R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.clbpara, "raid", true), "bird_direct_hit")))) && R.bool(c.f.function_exists("raid_handle_boss_direct_kill"))))) {
          c.f.raid_handle_boss_direct_kill(R.slot($, "pa"), R.slot($, "pd"), $.active);
        }
      }
      return null;
    } finally { R.release($); }
  });
  c.declare("ruleset_corpse_has_extra_loot", function rule_ruleset_corpse_has_extra_loot(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["corpse","finder"]);
    if (_args.length <= 1) $.finder = R.record();
    return c.f.raid_player_has_stash($.corpse);
    return null;
  });
  c.declare("ruleset_should_auto_gameover", function rule_ruleset_should_auto_gameover(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["alivenum","context"]);
    if (_args.length <= 1) $.context = "";
    if (R.bool(c.f.function_exists("raid_should_end_for_no_humans"))) {
      return c.f.raid_should_end_for_no_humans($.alivenum);
    }
    return (R.cmp(c.f.intval($.alivenum), 0) <= 0);
    return null;
  });
  c.declare("ruleset_auto_gameover_mode_hook", function rule_ruleset_auto_gameover_mode_hook(..._args) {
    const $ = R.bindArgs(R.scope(), _args, []);
    if (R.bool((R.bool(c.f.function_exists("raid_should_end_for_no_humans")) && R.bool(c.f.raid_should_end_for_no_humans())))) {
      return "end1";
    }
    return null;
    return null;
  });
  c.declare("ruleset_adjust_deathnum_hook", function rule_ruleset_adjust_deathnum_hook(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["deathnum"]);
    return (R.bool(c.f.function_exists("raid_correct_deathnum")) ? c.f.raid_correct_deathnum($.deathnum) : $.deathnum);
    return null;
  });
  c.declare("ruleset_get_team_winners_hook", function rule_ruleset_get_team_winners_hook(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["winmode","winner_data"]);
    try {
      R.alias(R.slot($, "gamevars"), R.slot(c.globals, "gamevars"));
      if (R.bool(!R.eq(c.f.intval($.winmode), 8, true))) {
        return null;
      }
      return (R.bool((R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.gamevars, "raid", true), "winner_names")))) && R.bool(c.f.is_array(R.at(R.at($.gamevars, "raid"), "winner_names"))))) ? c.f.array_values(R.at(R.at($.gamevars, "raid"), "winner_names")) : R.list([R.copy((R.bool((R.lookup($.winner_data, "name") != null)) ? R.at($.winner_data, "name") : ""))]));
      return null;
    } finally { R.release($); }
  });
  c.declare("ruleset_format_news_hook", function rule_ruleset_format_news_hook(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["news","time","a","b","c","d","e"]);
    if (_args.length <= 2) $.a = "";
    if (_args.length <= 3) $.b = "";
    if (_args.length <= 4) $.c = "";
    if (_args.length <= 5) $.d = "";
    if (_args.length <= 6) $.e = "";
    return raidNews(c.f,$.news,$.time,$.a,$.b,$.c);
    return null;
  });
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  c.include((R.str("/gamedata/ruleset/RAIDCAGEDBIRD/include") + R.str("/raid.core.php")), $, true, true);
  if (R.bool(c.f.file_exists((R.str("/gamedata/ruleset/RAIDCAGEDBIRD/include") + R.str("/raid.event.php"))))) {
    c.include((R.str("/gamedata/ruleset/RAIDCAGEDBIRD/include") + R.str("/raid.event.php")), $, true, true);
  }
  if (R.bool(c.f.file_exists((R.str("/gamedata/ruleset/RAIDCAGEDBIRD/include") + R.str("/raid.routes.php"))))) {
    c.include((R.str("/gamedata/ruleset/RAIDCAGEDBIRD/include") + R.str("/raid.routes.php")), $, true, true);
  }
  if (R.bool(c.f.file_exists((R.str("/gamedata/ruleset/RAIDCAGEDBIRD/include") + R.str("/raid.container.php"))))) {
    c.include((R.str("/gamedata/ruleset/RAIDCAGEDBIRD/include") + R.str("/raid.container.php")), $, true, true);
  }
  return 1;
}
