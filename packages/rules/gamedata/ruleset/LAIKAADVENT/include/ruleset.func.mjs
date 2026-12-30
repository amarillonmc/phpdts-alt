// BUFFALO · gamedata/ruleset/LAIKAADVENT/include/ruleset.func.php · f9b507c
import * as R from "../../../../../engine/values.mjs"

export default function run(c, $) {
  c.declare("laika_get_config", function rule_laika_get_config(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["section"]);
    if (_args.length <= 0) $.section = "";
    try {
      R.alias(R.slot($, "laika_mode_config"), R.slot(c.globals, "laika_mode_config"));
      if (R.bool((R.bool(!R.bool($.laika_mode_config)) || R.bool(!R.bool(c.f.is_array($.laika_mode_config)))))) {
        return R.record();
      }
      if (R.bool(!R.eq($.section, "", true))) {
        return (R.bool((R.bool((R.lookup($.laika_mode_config, $.section) != null)) && R.bool(c.f.is_array(R.at($.laika_mode_config, $.section))))) ? R.at($.laika_mode_config, $.section) : R.record());
      }
      return $.laika_mode_config;
      return null;
    } finally { R.release($); }
  });
  c.declare("laika_html", function rule_laika_html(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["value"]);
    return c.f.htmlspecialchars(R.str($.value), c.constant("ENT_QUOTES"), "UTF-8");
    return null;
  });
  c.declare("laika_pick_copy", function rule_laika_pick_copy(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["key","seed","fallback"]);
    if (_args.length <= 1) $.seed = 0;
    if (_args.length <= 2) $.fallback = "";
    $.copy = R.copy(c.f.laika_get_config("copy"));
    if (R.bool((R.bool(!R.bool(R.lookup($.copy, $.key))) || R.bool(!R.bool(c.f.is_array(R.at($.copy, $.key))))))) {
      return $.fallback;
    }
    $.list = R.copy(c.f.array_values(R.at($.copy, $.key)));
    $.cnt = R.copy(c.f.count($.list));
    if (R.bool((R.cmp($.cnt, 0) <= 0))) {
      return $.fallback;
    }
    $.idx = R.arithmetic(c.f.abs(c.f.intval($.seed)), "%", $.cnt);
    return R.at($.list, $.idx);
    return null;
  });
  c.declare("laika_acquire_command_lock", function rule_laika_acquire_command_lock(..._args) {
    const $ = R.bindArgs(R.scope(), _args, []);
    try {
      R.alias(R.slot($, "laika_command_lock_handle"), R.slot(c.globals, "laika_command_lock_handle"));
      if (R.bool(c.f.is_resource($.laika_command_lock_handle))) {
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
      $.laika_command_lock_handle = R.copy($.handle);
      if (R.bool(c.f.function_exists("load_gameinfo"))) {
        c.f.load_gameinfo();
      }
      return true;
      return null;
    } finally { R.release($); }
  });
  c.declare("laika_command_lock_is_held", function rule_laika_command_lock_is_held(..._args) {
    const $ = R.bindArgs(R.scope(), _args, []);
    try {
      R.alias(R.slot($, "laika_command_lock_handle"), R.slot(c.globals, "laika_command_lock_handle"));
      return c.f.is_resource($.laika_command_lock_handle);
      return null;
    } finally { R.release($); }
  });
  c.declare("laika_release_command_lock", function rule_laika_release_command_lock(..._args) {
    const $ = R.bindArgs(R.scope(), _args, []);
    try {
      R.alias(R.slot($, "laika_command_lock_handle"), R.slot(c.globals, "laika_command_lock_handle"));
      if (R.bool(!R.bool(c.f.is_resource($.laika_command_lock_handle)))) {
        return null;
      }
      c.f.flock($.laika_command_lock_handle, c.constant("LOCK_UN"));
      c.f.fclose($.laika_command_lock_handle);
      $.laika_command_lock_handle = null;
      return null;
    } finally { R.release($); }
  });
  c.declare("laika_init_state", function rule_laika_init_state(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data"], [0]);
    try {
      $.cfg = R.copy(c.f.laika_get_config("blessing"));
      if (R.bool((R.bool(!R.bool((R.lookup($.data, "clbpara") != null))) || R.bool(!R.bool(c.f.is_array(R.at($.data, "clbpara"))))))) {
        R.child(R.slot($, "data"), "clbpara").value = R.copy(c.f.get_clbpara((R.bool((R.lookup($.data, "clbpara") != null)) ? R.at($.data, "clbpara") : R.record())));
      }
      if (R.bool((R.bool(!R.bool(R.lookup(R.lookup($.data, "clbpara", true), "laika"))) || R.bool(!R.bool(c.f.is_array(R.at(R.at($.data, "clbpara"), "laika"))))))) {
        R.child(R.child(R.slot($, "data"), "clbpara"), "laika").value = R.record();
      }
      R.alias(R.slot($, "state"), R.child(R.child(R.slot($, "data"), "clbpara"), "laika"));
      if (R.bool((R.bool(!R.bool(R.lookup($.state, "version"))) || R.bool((R.cmp(c.f.intval(R.at($.state, "version")), 2) < 0))))) {
        R.child(R.slot($, "state"), "version").value = 2;
      }
      if (R.bool(!R.bool((R.lookup($.state, "actions") != null)))) {
        R.child(R.slot($, "state"), "actions").value = 0;
      }
      if (R.bool(!R.bool((R.lookup($.state, "npc_tax_points") != null)))) {
        R.child(R.slot($, "state"), "npc_tax_points").value = R.copy((R.bool((R.lookup($.state, "npc_tax_count") != null)) ? (R.num(c.f.intval(R.at($.state, "npc_tax_count"))) * R.num(3)) : 0));
      }
      if (R.bool(!R.bool((R.lookup($.state, "npc_tax_count") != null)))) {
        R.child(R.slot($, "state"), "npc_tax_count").value = 0;
      }
      if (R.bool((R.bool(!R.bool(R.lookup($.state, "thresholds"))) || R.bool(!R.bool(c.f.is_array(R.at($.state, "thresholds"))))))) {
        R.child(R.slot($, "state"), "thresholds").value = R.record();
      }
      if (R.bool((R.bool(!R.bool(R.lookup($.state, "tax_conditions"))) || R.bool(!R.bool(c.f.is_array(R.at($.state, "tax_conditions"))))))) {
        R.child(R.slot($, "state"), "tax_conditions").value = R.record();
      }
      if (R.bool(!R.bool((R.lookup($.state, "rerolls_left") != null)))) {
        $.base_rerolls = R.copy((R.bool((R.lookup($.cfg, "initial_rerolls") != null)) ? c.f.max(0, c.f.intval(R.at($.cfg, "initial_rerolls"))) : 2));
        if (R.bool((R.bool((R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.data, "clbpara", true), "skill")))) && R.bool(c.f.is_array(R.at(R.at($.data, "clbpara"), "skill"))))) && R.bool(c.f.in_array("tl_laika_axiom", R.at(R.at($.data, "clbpara"), "skill"), true))))) {
          R.modify(R.slot($, "base_rerolls"), "+", (R.bool((R.lookup($.cfg, "axiom_title_bonus_rerolls") != null)) ? c.f.max(0, c.f.intval(R.at($.cfg, "axiom_title_bonus_rerolls"))) : 1));
        }
        R.child(R.slot($, "state"), "rerolls_left").value = R.copy($.base_rerolls);
      }
      if (R.bool((R.bool(!R.bool(R.lookup($.state, "stats"))) || R.bool(!R.bool(c.f.is_array(R.at($.state, "stats"))))))) {
        R.child(R.slot($, "state"), "stats").value = R.record();
      }
      const _loop1Source = R.list(["tax_paid", "tax_refused", "blessings_taken", "boss_killed_with_blessing"]);
      _loop1: for (const _loop1Key of R.keys(_loop1Source)) {
        c.tick();
        $.skey = R.copy(_loop1Source[_loop1Key]);
        if (R.bool(!R.bool((R.lookup(R.lookup($.state, "stats", true), $.skey) != null)))) {
          R.child(R.child(R.slot($, "state"), "stats"), $.skey).value = 0;
        }
      }
      if (R.bool(!R.bool((R.lookup($.state, "next_blessing") != null)))) {
        $.min_actions = R.copy(c.f.max(1, c.f.intval((R.bool((R.lookup($.cfg, "first_offer_min_actions") != null)) ? R.at($.cfg, "first_offer_min_actions") : 1))));
        $.max_actions = R.copy(c.f.max($.min_actions, c.f.intval((R.bool((R.lookup($.cfg, "first_offer_max_actions") != null)) ? R.at($.cfg, "first_offer_max_actions") : $.min_actions))));
        R.child(R.slot($, "state"), "next_blessing").value = R.copy(c.f.rand($.min_actions, $.max_actions));
      }
      if (R.bool((R.bool(!R.bool(R.lookup($.state, "progress_snapshot"))) || R.bool(!R.bool(c.f.is_array(R.at($.state, "progress_snapshot"))))))) {
        R.child(R.slot($, "state"), "progress_snapshot").value = R.copy(c.f.laika_collect_progress_snapshot($.data));
      }
      return null;
    } finally { R.release($); }
  });
  c.declare("laika_has_active_blessing", function rule_laika_has_active_blessing(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data","blessing_id"]);
    if (_args.length <= 1) $.blessing_id = "";
    $.c = R.copy((R.bool((R.bool((R.lookup($.data, "clbpara") != null)) && R.bool(c.f.is_array(R.at($.data, "clbpara"))))) ? R.at($.data, "clbpara") : c.f.get_clbpara((R.bool((R.lookup($.data, "clbpara") != null)) ? R.at($.data, "clbpara") : R.record()))));
    if (R.bool((R.bool(!R.bool(R.lookup(R.lookup($.c, "laika", true), "blessing"))) || R.bool(!R.bool(c.f.is_array(R.at(R.at($.c, "laika"), "blessing"))))))) {
      return false;
    }
    $.bl = R.copy(R.at(R.at($.c, "laika"), "blessing"));
    if (R.bool((R.cmp(c.f.intval((R.bool((R.lookup($.bl, "remaining") != null)) ? R.at($.bl, "remaining") : 0)), 0) <= 0))) {
      return false;
    }
    if (R.bool(!R.eq($.blessing_id, "", true))) {
      return (R.bool((R.lookup($.bl, "id") != null)) && R.bool(R.eq(R.at($.bl, "id"), $.blessing_id, true)));
    }
    return !R.bool(!R.bool(R.lookup($.bl, "id")));
    return null;
  });
  c.declare("laika_has_active_debuff", function rule_laika_has_active_debuff(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data","debuff_id"]);
    if (R.bool(!R.bool(c.f.laika_has_active_blessing($.data)))) {
      return false;
    }
    $.c = R.copy((R.bool(c.f.is_array(R.at($.data, "clbpara"))) ? R.at($.data, "clbpara") : c.f.get_clbpara(R.at($.data, "clbpara"))));
    return (R.bool((R.lookup(R.lookup(R.lookup($.c, "laika", true), "blessing", true), "debuff_id") != null)) && R.bool(R.eq(R.at(R.at(R.at($.c, "laika"), "blessing"), "debuff_id"), $.debuff_id, true)));
    return null;
  });
  c.declare("laika_get_best_mastery", function rule_laika_get_best_mastery(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data","best_field"], [1]);
    if (_args.length <= 1) $.best_field = null;
    try {
      $.fields = R.list(["wp", "wk", "wg", "wc", "wd", "wf"]);
      $.best_field = "wp";
      $.best = R.copy((R.bool((R.lookup($.data, "wp") != null)) ? c.f.intval(R.at($.data, "wp")) : 0));
      const _loop2Source = $.fields;
      _loop2: for (const _loop2Key of R.keys(_loop2Source)) {
        c.tick();
        $.field = R.copy(_loop2Source[_loop2Key]);
        if (R.bool((R.bool((R.lookup($.data, $.field) != null)) && R.bool((R.cmp(c.f.intval(R.at($.data, $.field)), $.best) > 0))))) {
          $.best = R.copy(c.f.intval(R.at($.data, $.field)));
          $.best_field = R.copy($.field);
        }
      }
      return $.best;
      return null;
    } finally { R.release($); }
  });
  c.declare("laika_get_current_wep_skill_field", function rule_laika_get_current_wep_skill_field(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data"]);
    $.wepk = R.copy((R.bool((R.lookup($.data, "wepk") != null)) ? R.str(R.at($.data, "wepk")) : "WN"));
    $.kind = R.copy((R.bool((R.cmp(c.f.strlen($.wepk), 2) >= 0)) ? c.f.substr($.wepk, 1, 1) : "N"));
    $.map = R.dict(["N", "wp", "P", "wp", "K", "wk", "G", "wg", "J", "wg", "C", "wc", "B", "wc", "D", "wd", "F", "wf"]);
    return (R.bool((R.lookup($.map, $.kind) != null)) ? R.at($.map, $.kind) : "wp");
    return null;
  });
  c.declare("laika_collect_progress_snapshot", function rule_laika_collect_progress_snapshot(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data"]);
    $.snapshot = R.record();
    $.fields = c.table("LAIKAADVENT/extra/ruleset.func","fields");
    const _loop3Source = $.fields;
    _loop3: for (const _loop3Key of R.keys(_loop3Source)) {
      c.tick();
      $.field = R.copy(_loop3Source[_loop3Key]);
      if (R.bool((R.lookup($.data, $.field) != null))) {
        R.child(R.slot($, "snapshot"), $.field).value = R.copy(R.at($.data, $.field));
      }
    }
    if (R.bool((R.bool(!R.bool(!R.bool(R.lookup($.data, "clbpara")))) && R.bool(c.f.is_array(R.at($.data, "clbpara")))))) {
      $.tax_cfg = R.copy(c.f.laika_get_config("tax"));
      R.child(R.slot($, "snapshot"), "_clbpara").value = R.record();
      $.keys = R.copy((R.bool((R.bool(!R.bool(!R.bool(R.lookup($.tax_cfg, "rollback_clbpara_keys")))) && R.bool(c.f.is_array(R.at($.tax_cfg, "rollback_clbpara_keys"))))) ? R.at($.tax_cfg, "rollback_clbpara_keys") : R.list(["achvars", "quest", "skillpara"])));
      const _loop4Source = $.keys;
      _loop4: for (const _loop4Key of R.keys(_loop4Source)) {
        c.tick();
        $.key = R.copy(_loop4Source[_loop4Key]);
        R.child(R.child(R.slot($, "snapshot"), "_clbpara"), $.key).value = R.copy((R.bool(c.f.array_key_exists($.key, R.at($.data, "clbpara"))) ? R.at(R.at($.data, "clbpara"), $.key) : null));
      }
    }
    return $.snapshot;
    return null;
  });
  c.declare("laika_restore_progress_snapshot", function rule_laika_restore_progress_snapshot(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data","snapshot"], [0]);
    try {
      if (R.bool(!R.bool(c.f.is_array($.snapshot)))) {
        return null;
      }
      const _loop5Source = $.snapshot;
      _loop5: for (const _loop5Key of R.keys(_loop5Source)) {
        c.tick();
        $.field = _loop5Key;
        $.value = R.copy(_loop5Source[_loop5Key]);
        if (R.bool(R.eq($.field, "_clbpara"))) {
          continue _loop5;
        }
        if (R.bool(c.f.array_key_exists($.field, $.data))) {
          R.child(R.slot($, "data"), $.field).value = R.copy($.value);
        }
      }
      if (R.bool((R.lookup($.data, "mhp") != null && R.lookup($.data, "hp") != null))) {
        R.child(R.slot($, "data"), "hp").value = R.copy(c.f.min(c.f.intval(R.at($.data, "hp")), c.f.intval(R.at($.data, "mhp"))));
      }
      if (R.bool((R.lookup($.data, "msp") != null && R.lookup($.data, "sp") != null))) {
        R.child(R.slot($, "data"), "sp").value = R.copy(c.f.min(c.f.intval(R.at($.data, "sp")), c.f.intval(R.at($.data, "msp"))));
      }
      if (R.bool((R.bool((R.lookup($.snapshot, "_clbpara") != null)) && R.bool(c.f.is_array(R.at($.snapshot, "_clbpara")))))) {
        const _loop6Source = R.at($.snapshot, "_clbpara");
        _loop6: for (const _loop6Key of R.keys(_loop6Source)) {
          c.tick();
          $.key = _loop6Key;
          $.value = R.copy(_loop6Source[_loop6Key]);
          if (R.bool(R.eq($.value, null, true))) {
            R.remove(R.at($.data, "clbpara"), $.key);
          } else {
            R.child(R.child(R.slot($, "data"), "clbpara"), $.key).value = R.copy($.value);
          }
        }
      }
      return null;
    } finally { R.release($); }
  });
  c.declare("laika_has_pending_event", function rule_laika_has_pending_event(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data"]);
    return !R.bool(!R.bool(R.lookup(R.lookup(R.lookup($.data, "clbpara", true), "laika", true), "pending")));
    return null;
  });
  c.declare("laika_set_dialogue", function rule_laika_set_dialogue(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data","dialogue_id","noskip"], [0]);
    if (_args.length <= 2) $.noskip = true;
    try {
      R.child(R.child(R.slot($, "data"), "clbpara"), "dialogue").value = R.copy($.dialogue_id);
      if (R.bool($.noskip)) {
        R.child(R.child(R.slot($, "data"), "clbpara"), "noskip_dialogue").value = 1;
      }
      return null;
    } finally { R.release($); }
  });
  c.declare("laika_clear_dialogue", function rule_laika_clear_dialogue(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data"], [0]);
    try {
      R.remove(R.at($.data, "clbpara"), "dialogue");
      R.remove(R.at($.data, "clbpara"), "noskip_dialogue");
      return null;
    } finally { R.release($); }
  });
  c.declare("laika_restore_pending_dialogue", function rule_laika_restore_pending_dialogue(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data"], [0]);
    try {
      if (R.bool(!R.bool(R.lookup(R.lookup(R.lookup(R.lookup($.data, "clbpara", true), "laika", true), "pending", true), "type")))) {
        return false;
      }
      $.pending_type = R.copy(R.at(R.at(R.at(R.at($.data, "clbpara"), "laika"), "pending"), "type"));
      if (R.bool((R.bool(!R.eq($.pending_type, "tax")) && R.bool(!R.eq($.pending_type, "blessing"))))) {
        return false;
      }
      $.dialogue_id = R.copy((R.bool(R.eq($.pending_type, "tax")) ? "laika_tax" : "laika_blessing"));
      if (R.bool((R.bool((R.bool(!R.bool(R.lookup(R.lookup($.data, "clbpara", true), "noskip_dialogue"))) || R.bool(!R.bool(R.lookup(R.lookup($.data, "clbpara", true), "dialogue"))))) || R.bool(!R.eq(R.at(R.at($.data, "clbpara"), "dialogue"), $.dialogue_id))))) {
        c.f.laika_set_dialogue(R.slot($, "data"), $.dialogue_id, true);
        return true;
      }
      return false;
      return null;
    } finally { R.release($); }
  });
  c.declare("laika_parse_dialogue_choice", function rule_laika_parse_dialogue_choice(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["command","dialogue_id","choice"], [2]);
    try {
      $.choice = (-R.num(1));
      $.pattern = (R.str((R.str("/^dialogue_choice ") + R.str(c.f.preg_quote($.dialogue_id, "/")))) + R.str(" (0|[1-9][0-9]*)$/"));
      if (R.bool((R.bool(!R.bool(c.f.is_string($.command))) || R.bool(!R.bool(c.f.preg_match($.pattern, $.command, R.slot($, "matches"))))))) {
        return false;
      }
      $.choice = R.copy(c.f.intval(R.at($.matches, 1)));
      return true;
      return null;
    } finally { R.release($); }
  });
  c.declare("laika_generate_blessing_duration", function rule_laika_generate_blessing_duration(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["randomize"]);
    if (_args.length <= 0) $.randomize = true;
    $.cfg = R.copy(c.f.laika_get_config("blessing"));
    $.min_actions = R.copy(c.f.max(1, c.f.intval((R.bool((R.lookup($.cfg, "duration_min_actions") != null)) ? R.at($.cfg, "duration_min_actions") : 1))));
    $.max_actions = R.copy(c.f.max($.min_actions, c.f.intval((R.bool((R.lookup($.cfg, "duration_max_actions") != null)) ? R.at($.cfg, "duration_max_actions") : $.min_actions))));
    return (R.bool($.randomize) ? c.f.rand($.min_actions, $.max_actions) : $.min_actions);
    return null;
  });
  c.declare("laika_generate_blessing_interval", function rule_laika_generate_blessing_interval(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["randomize"]);
    if (_args.length <= 0) $.randomize = true;
    $.cfg = R.copy(c.f.laika_get_config("blessing"));
    $.min_actions = R.copy(c.f.max(1, c.f.intval((R.bool((R.lookup($.cfg, "offer_min_actions") != null)) ? R.at($.cfg, "offer_min_actions") : 1))));
    $.max_actions = R.copy(c.f.max($.min_actions, c.f.intval((R.bool((R.lookup($.cfg, "offer_max_actions") != null)) ? R.at($.cfg, "offer_max_actions") : $.min_actions))));
    return (R.bool($.randomize) ? c.f.rand($.min_actions, $.max_actions) : $.min_actions);
    return null;
  });
  c.declare("laika_generate_blessing_offers", function rule_laika_generate_blessing_offers(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["randomize","exclude_ids"]);
    if (_args.length <= 0) $.randomize = true;
    if (_args.length <= 1) $.exclude_ids = R.record();
    $.cfg = R.copy(c.f.laika_get_config("blessing"));
    $.pool = R.copy((R.bool((R.bool(!R.bool(!R.bool(R.lookup($.cfg, "pool")))) && R.bool(c.f.is_array(R.at($.cfg, "pool"))))) ? R.at($.cfg, "pool") : R.record()));
    $.debuff_pool = R.copy((R.bool((R.bool(!R.bool(!R.bool(R.lookup($.cfg, "debuff_pool")))) && R.bool(c.f.is_array(R.at($.cfg, "debuff_pool"))))) ? R.at($.cfg, "debuff_pool") : R.record()));
    if (R.bool(!R.bool($.pool))) {
      return R.record();
    }
    $.all_keys = R.copy(c.f.array_keys($.pool));
    $.preferred_keys = R.copy(c.f.array_values(c.f.array_diff($.all_keys, (R.bool(c.f.is_array($.exclude_ids)) ? $.exclude_ids : R.record()))));
    $.fallback_keys = R.copy(c.f.array_values(c.f.array_intersect($.all_keys, (R.bool(c.f.is_array($.exclude_ids)) ? $.exclude_ids : R.record()))));
    if (R.bool($.randomize)) {
      c.f.shuffle(R.slot($, "preferred_keys"));
      c.f.shuffle(R.slot($, "fallback_keys"));
    }
    $.ordered_keys = R.copy(c.f.array_merge($.preferred_keys, $.fallback_keys));
    $.offer_count = R.copy(c.f.min(c.f.max(0, c.f.intval((R.bool((R.lookup($.cfg, "offer_count") != null)) ? R.at($.cfg, "offer_count") : 3))), c.f.count($.ordered_keys)));
    $.default_duration = R.copy(c.f.laika_generate_blessing_duration($.randomize));
    $.offers = R.record();
    _loop7: for (($.i = 0); R.bool(((R.cmp($.i, $.offer_count) < 0))); R.increment(R.slot($, "i"), 1, true)) {
      c.tick();
      $.offer_id = R.copy(R.at($.ordered_keys, $.i));
      if (R.bool((R.bool(!R.bool(R.lookup($.pool, $.offer_id))) || R.bool(!R.bool(c.f.is_array(R.at($.pool, $.offer_id))))))) {
        continue _loop7;
      }
      $.raw = R.copy(R.at($.pool, $.offer_id));
      $.offer = R.copy($.raw);
      R.child(R.slot($, "offer"), "id").value = R.copy($.offer_id);
      if (R.bool((R.bool(!R.bool(R.lookup($.offer, "duration"))) || R.bool((R.cmp(c.f.intval(R.at($.offer, "duration")), 1) < 0))))) {
        R.child(R.slot($, "offer"), "duration").value = R.copy($.default_duration);
      }
      if (R.bool(!R.bool(R.lookup($.offer, "debuff_id")))) {
        $.allowed = R.copy((R.bool((R.bool(!R.bool(!R.bool(R.lookup($.raw, "allowed_debuffs")))) && R.bool(c.f.is_array(R.at($.raw, "allowed_debuffs"))))) ? c.f.array_values(c.f.array_filter(R.at($.raw, "allowed_debuffs"), (() => {
          const _captured = R.scope();
          _captured.debuff_pool = R.copy($.debuff_pool);
          return function rule_closure_gamedata_ruleset_LAIKAADVENT_include_ruleset_func_php_295(..._args) {
            const $ = R.bindArgs(_captured, _args, ["did"]);
            return (R.lookup($.debuff_pool, $.did) != null);
            return null;
          };
        })())) : c.f.array_keys($.debuff_pool)));
        if (R.bool(!R.bool(!R.bool($.allowed)))) {
          $.picked_did = R.copy((R.bool($.randomize) ? R.at($.allowed, c.f.array_rand($.allowed)) : R.at($.allowed, 0)));
          R.child(R.slot($, "offer"), "debuff_id").value = R.copy($.picked_did);
          R.child(R.slot($, "offer"), "debuff_name").value = R.copy(R.at(R.at($.debuff_pool, $.picked_did), "name"));
          R.child(R.slot($, "offer"), "debuff_desc").value = R.copy(R.at(R.at($.debuff_pool, $.picked_did), "desc"));
          if (R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.debuff_pool, $.picked_did, true), "comment"))))) {
            R.child(R.slot($, "offer"), "debuff_comment").value = R.copy(R.at(R.at($.debuff_pool, $.picked_did), "comment"));
          }
        } else {
          R.child(R.slot($, "offer"), "debuff_id").value = "";
          R.child(R.slot($, "offer"), "debuff_name").value = "⟪010311⟫";
          R.child(R.slot($, "offer"), "debuff_desc").value = R.copy((R.bool((R.lookup($.offer, "debuff_desc") != null)) ? R.at($.offer, "debuff_desc") : "⟪010312⟫"));
        }
      }
      R.child(R.slot($, "offers")).value = R.copy($.offer);
    }
    return $.offers;
    return null;
  });
  c.declare("laika_get_blessing_choice_map", function rule_laika_get_blessing_choice_map(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data"]);
    $.offers = R.copy((R.bool((R.bool(!R.bool(!R.bool(R.lookup(R.lookup(R.lookup(R.lookup($.data, "clbpara", true), "laika", true), "pending", true), "offers")))) && R.bool(c.f.is_array(R.at(R.at(R.at(R.at($.data, "clbpara"), "laika"), "pending"), "offers"))))) ? R.at(R.at(R.at(R.at($.data, "clbpara"), "laika"), "pending"), "offers") : R.record()));
    $.offer_count = R.copy(c.f.count($.offers));
    $.rerolls_left = R.copy((R.bool((R.lookup(R.lookup(R.lookup($.data, "clbpara", true), "laika", true), "rerolls_left") != null)) ? c.f.intval(R.at(R.at(R.at($.data, "clbpara"), "laika"), "rerolls_left")) : 0));
    $.reroll_idx = R.copy((R.bool((R.cmp($.rerolls_left, 0) > 0)) ? $.offer_count : (-R.num(1))));
    $.skip_idx = R.copy((R.bool((R.cmp($.rerolls_left, 0) > 0)) ? R.add($.offer_count, 1) : $.offer_count));
    $.max_idx = R.copy((R.bool((R.cmp($.offer_count, 0) > 0)) ? $.skip_idx : (-R.num(1))));
    return R.dict(["offer_count", R.copy($.offer_count), "reroll_idx", R.copy($.reroll_idx), "skip_idx", R.copy($.skip_idx), "max_idx", R.copy($.max_idx)]);
    return null;
  });
  c.declare("laika_get_pending_tax_demands", function rule_laika_get_pending_tax_demands(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["pending"]);
    if (R.bool((R.bool(!R.bool(!R.bool(R.lookup($.pending, "demands")))) && R.bool(c.f.is_array(R.at($.pending, "demands")))))) {
      return c.f.array_values(R.at($.pending, "demands"));
    }
    if (R.bool((R.bool(!R.bool(!R.bool(R.lookup($.pending, "demand")))) && R.bool(c.f.is_array(R.at($.pending, "demand")))))) {
      return R.list([R.copy(R.at($.pending, "demand"))]);
    }
    return R.record();
    return null;
  });
  c.declare("laika_restore_pending_blessing", function rule_laika_restore_pending_blessing(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data","changed"], [0,1]);
    if (_args.length <= 1) $.changed = null;
    try {
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      $.changed = false;
      if (R.bool((R.bool(!R.bool(R.lookup(R.lookup(R.lookup(R.lookup($.data, "clbpara", true), "laika", true), "pending", true), "type"))) || R.bool(!R.eq(R.at(R.at(R.at(R.at($.data, "clbpara"), "laika"), "pending"), "type"), "blessing"))))) {
        return false;
      }
      R.alias(R.slot($, "pending"), R.child(R.child(R.child(R.slot($, "data"), "clbpara"), "laika"), "pending"));
      if (R.bool((R.bool(!R.bool(R.lookup($.pending, "offers"))) || R.bool(!R.bool(c.f.is_array(R.at($.pending, "offers"))))))) {
        R.child(R.slot($, "pending"), "offers").value = R.copy(c.f.laika_generate_blessing_offers(false));
        $.changed = true;
        if (R.bool(!R.bool(R.lookup($.pending, "offers")))) {
          R.remove(R.at(R.at($.data, "clbpara"), "laika"), "pending");
          if (R.bool((R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.data, "clbpara", true), "dialogue")))) && R.bool(R.eq(R.at(R.at($.data, "clbpara"), "dialogue"), "laika_blessing"))))) {
            c.f.laika_clear_dialogue(R.slot($, "data"));
          }
          R.modify(R.slot($, "log"), ".", "<span class=\"red\">⟪010313⟫</span><br>");
          return false;
        }
        R.alias(R.slot($, "state"), R.child(R.child(R.slot($, "data"), "clbpara"), "laika"));
        if (R.bool((R.cmp(c.f.intval(R.at($.state, "next_blessing")), c.f.intval(R.at($.state, "actions"))) <= 0))) {
          R.child(R.slot($, "state"), "next_blessing").value = R.add(c.f.intval(R.at($.state, "actions")), c.f.laika_generate_blessing_interval(false));
        }
        R.modify(R.slot($, "log"), ".", "<span class=\"yellow\">⟪010314⟫</span><br>");
      }
      if (R.bool((R.bool(!R.bool(R.lookup($.pending, "duration"))) || R.bool((R.cmp(c.f.intval(R.at($.pending, "duration")), 1) < 0))))) {
        R.child(R.slot($, "pending"), "duration").value = R.copy(c.f.laika_generate_blessing_duration(false));
        $.changed = true;
      }
      $.cfg = R.copy(c.f.laika_get_config("blessing"));
      $.debuff_pool = R.copy((R.bool((R.bool(!R.bool(!R.bool(R.lookup($.cfg, "debuff_pool")))) && R.bool(c.f.is_array(R.at($.cfg, "debuff_pool"))))) ? R.at($.cfg, "debuff_pool") : R.record()));
      const _loop8Source = R.at($.pending, "offers");
      _loop8: for (const _loop8Key of R.keys(_loop8Source)) {
        c.tick();
        $.idx = _loop8Key;
        $.offer = R.copy(_loop8Source[_loop8Key]);
        if (R.bool((R.bool((R.bool(!R.bool(R.lookup($.offer, "debuff_id"))) && R.bool(!R.bool(R.lookup($.offer, "changes"))))) && R.bool(!R.bool(!R.bool($.debuff_pool)))))) {
          $.allowed = R.copy((R.bool((R.bool(!R.bool(!R.bool(R.lookup($.offer, "allowed_debuffs")))) && R.bool(c.f.is_array(R.at($.offer, "allowed_debuffs"))))) ? R.at($.offer, "allowed_debuffs") : c.f.array_keys($.debuff_pool)));
          $.did = R.copy(R.at($.allowed, 0));
          if (R.bool((R.lookup($.debuff_pool, $.did) != null))) {
            R.child(R.child(R.child(R.slot($, "pending"), "offers"), $.idx), "debuff_id").value = R.copy($.did);
            R.child(R.child(R.child(R.slot($, "pending"), "offers"), $.idx), "debuff_name").value = R.copy(R.at(R.at($.debuff_pool, $.did), "name"));
            R.child(R.child(R.child(R.slot($, "pending"), "offers"), $.idx), "debuff_desc").value = R.copy(R.at(R.at($.debuff_pool, $.did), "desc"));
            if (R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.debuff_pool, $.did, true), "comment"))))) {
              R.child(R.child(R.child(R.slot($, "pending"), "offers"), $.idx), "debuff_comment").value = R.copy(R.at(R.at($.debuff_pool, $.did), "comment"));
            }
            $.changed = true;
          }
        }
      }
      return true;
      return null;
    } finally { R.release($); }
  });
  c.declare("laika_install_dynamic_dialogue", function rule_laika_install_dynamic_dialogue(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data"], [0]);
    try {
      R.alias(R.slot($, "dialogues"), R.slot(c.globals, "dialogues"));
      R.alias(R.slot($, "dialogue_branch"), R.slot(c.globals, "dialogue_branch"));
      R.alias(R.slot($, "dialogue_log"), R.slot(c.globals, "dialogue_log"));
      c.f.laika_init_state(R.slot($, "data"));
      R.alias(R.slot($, "state"), R.child(R.child(R.slot($, "data"), "clbpara"), "laika"));
      $.blessing_state_changed = false;
      $.seed = R.add(c.f.intval(R.at($.state, "actions")), c.f.intval((R.bool((R.lookup($.data, "pid") != null)) ? R.at($.data, "pid") : 0)));
      if (R.bool((R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.state, "pending", true), "type")))) && R.bool(R.eq(R.at(R.at($.state, "pending"), "type"), "tax"))))) {
        $.pending = R.copy(R.at($.state, "pending"));
        $.demands = R.copy(c.f.laika_get_pending_tax_demands($.pending));
        $.intro = R.copy(c.f.laika_pick_copy("tax_intro", $.seed, "⟪010315⟫<br>⟪010316⟫"));
        $.demand_lines = R.record();
        $.branches = R.record();
        const _loop9Source = $.demands;
        _loop9: for (const _loop9Key of R.keys(_loop9Source)) {
          c.tick();
          $.d_idx = _loop9Key;
          $.demand = R.copy(_loop9Source[_loop9Key]);
          $.label_no = R.add($.d_idx, 1);
          R.child(R.slot($, "demand_lines")).value = (R.str((R.str((R.str("⟪010317⟫ ") + R.str($.label_no))) + R.str("】"))) + R.str(c.f.laika_html(R.at($.demand, "description"))));
          R.child(R.slot($, "branches")).value = R.copy((R.bool((R.lookup($.demand, "button") != null)) ? c.f.laika_html(R.at($.demand, "button")) : (R.str((R.str((R.str("⟪010318⟫ ") + R.str($.label_no))) + R.str("："))) + R.str(c.f.laika_html(R.at($.demand, "description"))))));
        }
        R.child(R.slot($, "branches")).value = "⟪010319⟫";
        R.child(R.slot($, "dialogues"), "laika_tax").value = R.list([
          (R.str("<span class=\"yellow b\">⟪010320⟫</span><br><br>") + R.str($.intro)),
          (R.str((R.str("⟪010321⟫<br><br><span class=\"lime\">") + R.str(c.f.laika_html(R.at($.pending, "description"))))) + R.str("</span>")),
          (R.str((R.str("<span class=\"red b\">⟪010322⟫</span><br>") + R.str(c.f.implode("<br>", $.demand_lines)))) + R.str("<br><br>⟪010323⟫"))
        ]);
        R.child(R.slot($, "dialogue_branch"), "laika_tax").value = R.copy($.branches);
        R.child(R.slot($, "dialogue_log"), "laika_tax").value = "";
      }
      if (R.bool((R.bool((R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.state, "pending", true), "type")))) && R.bool(R.eq(R.at(R.at($.state, "pending"), "type"), "blessing")))) && R.bool(c.f.laika_restore_pending_blessing(R.slot($, "data"), R.slot($, "blessing_state_changed")))))) {
        $.pending = R.copy(R.at($.state, "pending"));
        $.bcfg = R.copy(c.f.laika_get_config("blessing"));
        $.intro = R.copy(c.f.laika_pick_copy("blessing_intro", $.seed, "<span class=\"lime b\">⟪010324⟫</span><br><br>⟪010325⟫"));
        R.child(R.slot($, "dialogues"), "laika_blessing").value = R.list([R.copy($.intro), "⟪010326⟫<br><br>⟪010327⟫"]);
        R.child(R.slot($, "dialogue_branch"), "laika_blessing").value = R.record();
        const _loop10Source = R.at($.pending, "offers");
        _loop10: for (const _loop10Key of R.keys(_loop10Source)) {
          c.tick();
          $.offer = R.copy(_loop10Source[_loop10Key]);
          R.child(R.child(R.slot($, "dialogue_branch"), "laika_blessing")).value = (R.str((R.str((R.str(c.f.laika_html(R.at($.offer, "choice"))) + R.str("⟪026052⟫"))) + R.str(c.f.laika_html(R.at($.offer, "buff_desc"))))) + R.str("⟪026051⟫"));
        }
        $.rerolls_left = R.copy(c.f.intval((R.bool((R.lookup($.state, "rerolls_left") != null)) ? R.at($.state, "rerolls_left") : 0)));
        if (R.bool((R.cmp($.rerolls_left, 0) > 0))) {
          R.child(R.child(R.slot($, "dialogue_branch"), "laika_blessing")).value = (R.str((R.str("⟪010328⟫ ") + R.str($.rerolls_left))) + R.str(" ⟪010329⟫"));
        }
        $.sp_cost = R.copy(c.f.intval((R.bool((R.lookup($.bcfg, "skip_sp_cost") != null)) ? R.at($.bcfg, "skip_sp_cost") : 60)));
        $.money_cost = R.copy(c.f.intval((R.bool((R.lookup($.bcfg, "skip_money_cost") != null)) ? R.at($.bcfg, "skip_money_cost") : 300)));
        R.child(R.child(R.slot($, "dialogue_branch"), "laika_blessing")).value = (R.str((R.str((R.str((R.str("⟪010330⟫ ") + R.str($.sp_cost))) + R.str(" ⟪010331⟫ "))) + R.str($.money_cost))) + R.str(" ⟪010332⟫"));
        R.child(R.slot($, "dialogue_log"), "laika_blessing").value = "";
      }
      if (R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.state, "cog", true), "active"))))) {
        $.cog = R.copy(R.at($.state, "cog"));
        $.cog_cfg = R.copy(c.f.laika_get_config("cog"));
        $.route_key = R.copy((R.bool((R.lookup($.cog, "route") != null)) ? R.str(R.at($.cog, "route")) : ""));
        $.verdict = R.copy((R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.cog_cfg, "route_verdicts", true), $.route_key)))) ? (R.str((R.str("<br><br><span class=\"clan\">") + R.str(c.f.laika_html(R.at(R.at($.cog_cfg, "route_verdicts"), $.route_key))))) + R.str("</span>")) : ""));
        $.team_text = R.copy((R.bool((R.bool(!R.bool(!R.bool(R.lookup($.cog, "member_pids")))) && R.bool((R.cmp(c.f.count(R.at($.cog, "member_pids")), 1) > 0)))) ? "⟪010333⟫" : "⟪010334⟫"));
        $.cog_pages = R.list([
          "<span class=\"red b\">【⟦m00016⟧】</span><br><br>⟪010335⟫",
          (R.str("⟪010336⟫") + R.str($.verdict)),
          (R.str((R.str((R.str((R.str((R.str((R.str("<span class=\"yellow\">⟪010337⟫") + R.str(c.f.laika_html(R.at($.cog, "route_name"))))) + R.str("</span><br><span class=\"yellow\">⟪010338⟫"))) + R.str(c.f.intval(R.at($.cog, "budget"))))) + R.str("</span><br><br>"))) + R.str($.team_text))) + R.str("<br>⟪010339⟫"))
        ]);
        R.child(R.slot($, "dialogues"), "laika_cog_start").value = R.copy($.cog_pages);
        if (R.bool((R.bool((R.bool((R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.data, "clbpara", true), "dialogue")))) && R.bool(R.eq(R.at(R.at($.data, "clbpara"), "dialogue"), "thiphase", true)))) && R.bool(!R.bool(!R.bool(R.lookup($.dialogues, "thiphase")))))) && R.bool(c.f.is_array(R.at($.dialogues, "thiphase")))))) {
          c.attachGearPages(R.at($.dialogues,"thiphase"),$.cog_pages);
        }
      }
      return $.blessing_state_changed;
      return null;
    } finally { R.release($); }
  });
  c.declare("laika_is_effective_action", function rule_laika_is_effective_action(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["command","data"]);
    try {
      R.alias(R.slot($, "mode"), R.slot(c.globals, "mode"));
      R.alias(R.slot($, "sp_cmd"), R.slot(c.globals, "sp_cmd"));
      R.alias(R.slot($, "moveto"), R.slot(c.globals, "moveto"));
      if (R.bool((R.bool(!R.bool(c.f.is_string($.command))) || R.bool(R.eq($.command, "", true))))) {
        return false;
      }
      if (R.bool((R.bool(R.eq(c.f.strpos($.command, "dialogue_choice"), 0, true)) || R.bool(R.eq(c.f.strpos($.command, "end_dialogue"), 0, true))))) {
        return false;
      }
      if (R.bool(c.f.in_array($.command, R.list(["menu", "back"]), true))) {
        return false;
      }
      if (R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.data, "clbpara", true), "noskip_dialogue"))))) {
        return false;
      }
      if (R.bool(c.f.in_array($.command, R.list(["chase", "pchase", "dfight", "cover"]), true))) {
        return true;
      }
      if (R.bool(c.f.in_array($.mode, R.list(["combat", "revcombat", "corpse", "senditem"]), true))) {
        return true;
      }
      if (R.bool((R.bool(R.eq($.command, "move")) || R.bool(R.eq($.command, "search"))))) {
        return c.f.laika_can_start_move_search($.command, $.data, (R.bool(($.moveto != null)) ? $.moveto : 99));
      }
      if (R.bool(c.f.in_array($.command, R.list(["fishing", "song", "itemget", "itemmix", "elementmix", "itemencase", "quest_accept", "quest_cancel", "fireseed_recruit"]), true))) {
        return true;
      }
      if (R.bool(c.f.preg_match("/^itm([0-6])$/", $.command, R.slot($, "item_match")))) {
        $.slot = R.copy(R.at($.item_match, 1));
        return (R.bool(!R.bool(!R.bool(R.lookup($.data, (R.str("itm") + R.str($.slot)))))) && R.bool(!R.bool(!R.bool(R.lookup($.data, (R.str("itms") + R.str($.slot)))))));
      }
      if (R.bool(c.f.preg_match("/^rest[0-9]*$/", $.command))) {
        R.alias(R.slot($, "pls"), R.slot(c.globals, "pls"));
        R.alias(R.slot($, "hospitals"), R.slot(c.globals, "hospitals"));
        if (R.bool((R.bool((R.bool(R.eq($.command, "rest3")) && R.bool(($.hospitals != null)))) && R.bool(!R.bool(c.f.in_array($.pls, $.hospitals)))))) {
          return false;
        }
        return true;
      }
      if (R.bool(R.eq(c.f.strpos($.command, "actskill_"), 0, true))) {
        return true;
      }
      if (R.bool((R.bool(R.eq($.command, "special")) && R.bool(!R.bool(!R.bool($.sp_cmd)))))) {
        $.effective_specials = R.list([
          "sp_word",
          "sp_adtsk",
          "sp_trapadtskselected",
          "sp_extract_trait_selected",
          "sp_add_trait_selected",
          "sp_consume_trait_selected",
          "sp_weapon",
          "sp_pickpocket_selected",
          "sp_fireseed_deploy",
          "sp_fireseed_getitem",
          "sp_fireseed_enhance"
        ]);
        return c.f.in_array($.sp_cmd, $.effective_specials, true);
      }
      if (R.bool((R.bool(R.eq($.mode, "sp_pbomb")) && R.bool(R.eq($.command, "YES"))))) {
        return true;
      }
      return false;
      return null;
    } finally { R.release($); }
  });
  c.declare("laika_can_start_move_search", function rule_laika_can_start_move_search(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["command","data","moveto"]);
    try {
      R.alias(R.slot($, "plsinfo"), R.slot(c.globals, "plsinfo"));
      R.alias(R.slot($, "hplsinfo"), R.slot(c.globals, "hplsinfo"));
      R.alias(R.slot($, "arealist"), R.slot(c.globals, "arealist"));
      R.alias(R.slot($, "areanum"), R.slot(c.globals, "areanum"));
      R.alias(R.slot($, "hack"), R.slot(c.globals, "hack"));
      R.alias(R.slot($, "movesp"), R.slot(c.globals, "movesp"));
      R.alias(R.slot($, "movehp"), R.slot(c.globals, "movehp"));
      R.alias(R.slot($, "inf_move_sp"), R.slot(c.globals, "inf_move_sp"));
      $.pls = R.copy((R.bool((R.lookup($.data, "pls") != null)) ? R.at($.data, "pls") : 0));
      $.pgroup = R.copy((R.bool((R.lookup($.data, "pgroup") != null)) ? R.at($.data, "pgroup") : 0));
      $.in_hidden_area = (R.bool(!R.bool((R.lookup($.plsinfo, $.pls) != null))) && R.bool((R.lookup($.hplsinfo, $.pgroup) != null)));
      if (R.bool(R.eq($.command, "move"))) {
        if (R.bool(R.eq($.moveto, "main", true))) {
          return false;
        }
        if (R.bool(R.eq(R.int($.pls), R.int($.moveto), true))) {
          return false;
        }
        if (R.bool($.in_hidden_area)) {
          if (R.bool(!R.bool(c.f.array_key_exists($.moveto, R.at($.hplsinfo, $.pgroup))))) {
            return false;
          }
        } else {
          $.plsnum = R.copy(c.f.count($.plsinfo));
          if (R.bool((R.bool((R.bool((R.bool(!R.bool(c.f.is_numeric($.moveto))) || R.bool(!R.bool(c.f.array_key_exists(R.int($.moveto), $.plsinfo))))) || R.bool((R.cmp(R.int($.moveto), 0) < 0)))) || R.bool((R.cmp(R.int($.moveto), $.plsnum) >= 0))))) {
            return false;
          }
          if (R.bool((R.bool((R.cmp(c.f.array_search(R.int($.moveto), $.arealist), $.areanum) <= 0)) && R.bool(!R.bool($.hack))))) {
            return false;
          }
        }
      } else if (R.bool((R.bool((R.bool(!R.bool($.in_hidden_area)) && R.bool((R.cmp(c.f.array_search($.pls, $.arealist), $.areanum) <= 0)))) && R.bool(!R.bool($.hack))))) {
        return false;
      }
      if (R.bool((R.bool((R.bool(R.eq($.command, "move")) && R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.data, "clbpara", true), "skill")))))) && R.bool(c.f.in_array("npc_flying", R.at(R.at($.data, "clbpara"), "skill")))))) {
        return true;
      }
      $.costsp = R.copy(c.f.intval($.movesp));
      if (R.bool((R.bool((R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.data, "clbpara", true), "skill")))) && R.bool(c.f.in_array("npc_wrelease", R.at(R.at($.data, "clbpara"), "skill"))))) && R.bool(!R.bool(!R.bool(R.lookup(R.lookup(R.lookup(R.lookup($.data, "clbpara", true), "skillpara", true), "npc_wrelease", true), "active"))))))) {
        R.modify(R.slot($, "costsp"), "*", (R.bool((R.lookup(R.lookup(R.lookup(R.lookup($.data, "clbpara", true), "skillpara", true), "npc_wrelease", true), "level") != null)) ? c.f.intval(R.at(R.at(R.at(R.at($.data, "clbpara"), "skillpara"), "npc_wrelease"), "level")) : 2));
      }
      if (R.bool((R.bool(!R.bool(!R.bool(R.lookup($.data, "inf")))) && R.bool(c.f.is_array($.inf_move_sp))))) {
        const _loop12Source = $.inf_move_sp;
        _loop12: for (const _loop12Key of R.keys(_loop12Source)) {
          c.tick();
          $.injury = _loop12Key;
          $.cost = R.copy(_loop12Source[_loop12Key]);
          if (R.bool(!R.eq(c.f.strpos(R.at($.data, "inf"), $.injury), false, true))) {
            R.modify(R.slot($, "costsp"), "+", c.f.intval($.cost));
          }
        }
      }
      if (R.bool((R.bool((R.lookup($.data, "club") != null)) && R.bool(R.eq(c.f.intval(R.at($.data, "club")), 6))))) {
        $.level = R.copy((R.bool((R.lookup($.data, "lvl") != null)) ? c.f.intval(R.at($.data, "lvl")) : 0));
        R.modify(R.slot($, "costsp"), "-", (R.bool((R.cmp($.level, 20) >= 0)) ? 14 : R.add(10, c.f.floor(R.arithmetic($.level, "/", 5)))));
      }
      $.horizon = R.copy((R.bool((R.lookup($.data, "horizon") != null)) ? c.f.intval(R.at($.data, "horizon")) : 0));
      $.primary = R.copy((R.bool(R.eq($.horizon, 1)) ? "hp" : "sp"));
      $.secondary = R.copy((R.bool(R.eq($.horizon, 1)) ? "sp" : "hp"));
      $.primary_value = R.copy((R.bool((R.lookup($.data, $.primary) != null)) ? c.f.intval(R.at($.data, $.primary)) : 0));
      $.secondary_value = R.copy((R.bool((R.lookup($.data, $.secondary) != null)) ? c.f.intval(R.at($.data, $.secondary)) : 0));
      return (R.bool((R.cmp($.primary_value, $.costsp) > 0)) || R.bool((R.cmp($.secondary_value, c.f.round((R.num($.costsp) * R.num(c.f.floatval($.movehp))))) > 0)));
      return null;
    } finally { R.release($); }
  });
  c.declare("ruleset_attribute_value_hook", function rule_ruleset_attribute_value_hook(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["p","attr","val"]);
    if (R.bool((R.bool(!R.bool(!R.bool(R.lookup($.p, "type")))) || R.bool(!R.bool(c.f.laika_has_active_blessing($.p)))))) {
      return $.val;
    }
    $.c = R.copy((R.bool(c.f.is_array(R.at($.p, "clbpara"))) ? R.at($.p, "clbpara") : c.f.get_clbpara(R.at($.p, "clbpara"))));
    $.bl = R.copy(R.at(R.at($.c, "laika"), "blessing"));
    $.bid = R.copy((R.bool((R.lookup($.bl, "id") != null)) ? R.at($.bl, "id") : ""));
    $.did = R.copy((R.bool((R.lookup($.bl, "debuff_id") != null)) ? R.at($.bl, "debuff_id") : ""));
    if (R.bool(R.eq($.attr, "att", true))) {
      $.mult = 1.0;
      if (R.bool(R.eq($.bid, "roche_limit", true))) {
        R.modify(R.slot($, "mult"), "*", 1.35);
      }
      if (R.bool(R.eq($.bid, "blue_shift", true))) {
        R.modify(R.slot($, "mult"), "*", 1.45);
      }
      if (R.bool((R.bool(R.eq($.bid, "retrograde_cog", true)) && R.bool(!R.bool(!R.bool(R.lookup($.bl, "unactivated_cog_bonus"))))))) {
        R.modify(R.slot($, "mult"), "*", 1.30);
      }
      if (R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.bl, "legacy_changes", true), "att"))))) {
        R.modify(R.slot($, "mult"), "*", c.f.max(0.1, R.add(1, R.arithmetic(c.f.intval(R.at(R.at($.bl, "legacy_changes"), "att")), "/", 100))));
      }
      return c.f.max(1, c.f.intval(c.f.round((R.num($.val) * R.num($.mult)))));
    }
    if (R.bool(R.eq($.attr, "def", true))) {
      $.mult = 1.0;
      if (R.bool(R.eq($.bid, "blue_shift", true))) {
        R.modify(R.slot($, "mult"), "*", 1.45);
      }
      if (R.bool((R.bool(R.eq($.bid, "retrograde_cog", true)) && R.bool(!R.bool(!R.bool(R.lookup($.bl, "unactivated_cog_bonus"))))))) {
        R.modify(R.slot($, "mult"), "*", 1.30);
      }
      if (R.bool(R.eq($.did, "armor_collapse", true))) {
        R.modify(R.slot($, "mult"), "*", 0.55);
      }
      if (R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.bl, "legacy_changes", true), "def"))))) {
        R.modify(R.slot($, "mult"), "*", c.f.max(0.1, R.add(1, R.arithmetic(c.f.intval(R.at(R.at($.bl, "legacy_changes"), "def")), "/", 100))));
      }
      return c.f.max(0.01, c.f.round((R.num($.val) * R.num($.mult))));
    }
    if (R.bool(R.eq($.attr, "hit", true))) {
      if (R.bool(R.eq($.bid, "blue_shift", true))) {
        R.modify(R.slot($, "val"), "+", 25);
      }
      if (R.bool(R.eq($.did, "blind_fire", true))) {
        $.val = R.copy(c.f.max(35, (R.num($.val) - R.num(22))));
      }
      return $.val;
    }
    return $.val;
    return null;
  });
  c.declare("ruleset_force_player_initiative_hook", function rule_ruleset_force_player_initiative_hook(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["edata","data"]);
    if (R.bool((R.bool(!R.bool(!R.bool(R.lookup($.data, "type")))) || R.bool(!R.bool(c.f.laika_has_active_blessing($.data)))))) {
      return null;
    }
    if (R.bool((R.bool(c.f.laika_has_active_blessing($.data, "roche_limit")) && R.bool(!R.bool(c.f.laika_has_active_debuff($.data, "exposed_orbit")))))) {
      return true;
    }
    if (R.bool((R.bool(c.f.laika_has_active_debuff($.data, "exposed_orbit")) && R.bool((R.cmp(c.f.rand(1, 100), 35) <= 0))))) {
      return false;
    }
    return null;
    return null;
  });
  c.declare("ruleset_attack_damage_hook", function rule_ruleset_attack_damage_hook(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["pa","pd","active","damage"], [0,1]);
    try {
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      R.alias(R.slot($, "nosta"), R.slot(c.globals, "nosta"));
      $.damage = R.copy(c.f.max(0, c.f.intval($.damage)));
      if (R.bool((R.bool(!R.bool(R.lookup($.pa, "type"))) && R.bool(c.f.laika_has_active_blessing($.pa))))) {
        $.pa_c = R.copy((R.bool(c.f.is_array(R.at($.pa, "clbpara"))) ? R.at($.pa, "clbpara") : c.f.get_clbpara(R.at($.pa, "clbpara"))));
        $.bl = R.copy(R.at(R.at($.pa_c, "laika"), "blessing"));
        $.bid = R.copy((R.bool((R.lookup($.bl, "id") != null)) ? R.at($.bl, "id") : ""));
        $.did = R.copy((R.bool((R.lookup($.bl, "debuff_id") != null)) ? R.at($.bl, "debuff_id") : ""));
        if (R.bool(R.eq($.bid, "supernova", true))) {
          $.damage = R.copy(c.f.intval(c.f.round((R.num($.damage) * R.num(1.75)))));
        } else if (R.bool((R.bool(R.eq($.bid, "gravity_assist", true)) && R.bool((R.cmp(c.f.intval((R.bool((R.lookup($.pd, "mhp") != null)) ? R.at($.pd, "mhp") : 0)), c.f.intval((R.bool((R.lookup($.pa, "mhp") != null)) ? R.at($.pa, "mhp") : 0))) > 0))))) {
          $.damage = R.copy(c.f.intval(c.f.round((R.num($.damage) * R.num(1.90)))));
          if (R.bool((R.cmp($.damage, 0) > 0))) {
            R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪010340⟫ 190%⟪025704⟫</span><br>");
          }
        } else if (R.bool(R.eq($.bid, "quantum_superposition", true))) {
          $.q_pct = R.copy(c.f.rand(50, 260));
          $.damage = R.copy(c.f.intval(c.f.round((R.num($.damage) * R.num(R.arithmetic($.q_pct, "/", 100))))));
          if (R.bool((R.cmp($.damage, 0) > 0))) {
            $.q_cls = R.copy((R.bool((R.cmp($.q_pct, 100) >= 0)) ? "lime" : "yellow"));
            R.modify(R.slot($, "log"), ".", (R.str((R.str((R.str((R.str("<span class=\"") + R.str($.q_cls))) + R.str("\">⟪010341⟫ "))) + R.str($.q_pct))) + R.str("%⟪025704⟫</span><br>")));
          }
        }
        if (R.bool(R.eq($.bid, "pulsar", true))) {
          $.best_sk = R.copy(c.f.laika_get_best_mastery($.pa));
          $.star_dmg = R.copy(c.f.min(1200, c.f.max(60, R.add((R.num(c.f.intval((R.bool((R.lookup($.pa, "lvl") != null)) ? R.at($.pa, "lvl") : 1))) * R.num(22)), c.f.intval(c.f.round((R.num($.best_sk) * R.num(0.6))))))));
          R.modify(R.slot($, "damage"), "+", $.star_dmg);
          R.modify(R.slot($, "log"), ".", (R.str((R.str("<span class=\"clan\">⟪010342⟫ ") + R.str($.star_dmg))) + R.str(" ⟪010343⟫</span><br>")));
        }
        if (R.bool(R.eq($.did, "thrust_decay", true))) {
          $.damage = R.copy(c.f.intval(c.f.round((R.num($.damage) * R.num(0.65)))));
        } else if (R.bool((R.bool(R.eq($.did, "bully_giant", true)) && R.bool((R.cmp(c.f.intval((R.bool((R.lookup($.pd, "mhp") != null)) ? R.at($.pd, "mhp") : 0)), c.f.intval((R.bool((R.lookup($.pa, "mhp") != null)) ? R.at($.pa, "mhp") : 0))) <= 0))))) {
          $.damage = R.copy(c.f.intval(c.f.round((R.num($.damage) * R.num(0.55)))));
        }
        if (R.bool((R.bool((R.bool(R.eq($.did, "recoil_burn", true)) && R.bool((R.cmp($.damage, 0) > 0)))) && R.bool((R.cmp(c.f.intval((R.bool((R.lookup($.pa, "hp") != null)) ? R.at($.pa, "hp") : 0)), 1) > 0))))) {
          $.burn = R.copy(c.f.max(1, c.f.intval(c.f.ceil((R.num(c.f.max(1, c.f.intval(R.at($.pa, "mhp")))) * R.num(0.07))))));
          R.child(R.slot($, "pa"), "hp").value = R.copy(c.f.max(1, (R.num(c.f.intval(R.at($.pa, "hp"))) - R.num($.burn))));
          if (R.bool((R.bool((R.bool((R.bool(!R.bool(!R.bool(R.lookup($.pa, "weps")))) && R.bool(!R.eq(R.at($.pa, "weps"), $.nosta, true)))) && R.bool(c.f.is_numeric(R.at($.pa, "weps"))))) && R.bool((R.cmp(c.f.intval(R.at($.pa, "weps")), 1) > 0))))) {
            R.child(R.slot($, "pa"), "weps").value = (R.num(c.f.intval(R.at($.pa, "weps"))) - R.num(1));
          }
          R.modify(R.slot($, "log"), ".", (R.str((R.str("<span class=\"red\">⟪010344⟫ ") + R.str($.burn))) + R.str(" ⟪010345⟫</span><br>")));
        }
      }
      if (R.bool((R.bool(!R.bool(R.lookup($.pd, "type"))) && R.bool(c.f.laika_has_active_blessing($.pd))))) {
        $.pd_c = R.copy((R.bool(c.f.is_array(R.at($.pd, "clbpara"))) ? R.at($.pd, "clbpara") : c.f.get_clbpara(R.at($.pd, "clbpara"))));
        $.bl = R.copy(R.at(R.at($.pd_c, "laika"), "blessing"));
        $.bid = R.copy((R.bool((R.lookup($.bl, "id") != null)) ? R.at($.bl, "id") : ""));
        $.did = R.copy((R.bool((R.lookup($.bl, "debuff_id") != null)) ? R.at($.bl, "debuff_id") : ""));
        if (R.bool(R.eq($.bid, "event_horizon", true))) {
          $.damage = R.copy(c.f.intval(c.f.round((R.num($.damage) * R.num(0.45)))));
        }
        if (R.bool(R.eq($.did, "no_escape", true))) {
          $.damage = R.copy(c.f.intval(c.f.round((R.num($.damage) * R.num(1.20)))));
        } else if (R.bool(R.eq($.did, "quantum_fragile", true))) {
          $.q_pct = R.copy(c.f.rand(70, 190));
          $.damage = R.copy(c.f.intval(c.f.round((R.num($.damage) * R.num(R.arithmetic($.q_pct, "/", 100))))));
          if (R.bool((R.cmp($.damage, 0) > 0))) {
            $.q_cls = R.copy((R.bool((R.cmp($.q_pct, 100) <= 0)) ? "clan" : "red"));
            R.modify(R.slot($, "log"), ".", (R.str((R.str((R.str((R.str("<span class=\"") + R.str($.q_cls))) + R.str("\">⟪010346⟫ "))) + R.str($.q_pct))) + R.str("%⟪025704⟫</span><br>")));
          }
        }
      }
      return c.f.max(0, $.damage);
      return null;
    } finally { R.release($); }
  });
  c.declare("ruleset_damage_immunity_hook", function rule_ruleset_damage_immunity_hook(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data","source","damage"], [0]);
    try {
      if (R.bool((R.bool(!R.bool(!R.bool(R.lookup($.data, "type")))) || R.bool(!R.bool(c.f.laika_has_active_blessing($.data)))))) {
        return $.damage;
      }
      $.damage = R.copy(c.f.max(0, c.f.intval($.damage)));
      if (R.bool(c.f.laika_has_active_blessing($.data, "lagrange_point"))) {
        return 0;
      }
      if (R.bool(c.f.laika_has_active_blessing($.data, "event_horizon"))) {
        $.damage = R.copy(c.f.intval(c.f.round((R.num($.damage) * R.num(0.45)))));
      }
      if (R.bool(c.f.laika_has_active_debuff($.data, "exposed_orbit"))) {
        $.damage = R.copy(c.f.intval(c.f.round((R.num($.damage) * R.num(1.80)))));
      }
      return c.f.max(0, $.damage);
      return null;
    } finally { R.release($); }
  });
  c.declare("ruleset_move_search_success_hook", function rule_ruleset_move_search_success_hook(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data","act","ok"], [0]);
    try {
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      if (R.bool((R.bool((R.bool(!R.bool($.ok)) || R.bool(!R.bool(!R.bool(R.lookup($.data, "type")))))) || R.bool((R.cmp(c.f.intval((R.bool((R.lookup($.data, "hp") != null)) ? R.at($.data, "hp") : 0)), 0) <= 0))))) {
        return null;
      }
      if (R.bool(!R.bool(c.f.laika_has_active_blessing($.data)))) {
        return null;
      }
      c.f.laika_init_state(R.slot($, "data"));
      R.alias(R.slot($, "state"), R.child(R.child(R.slot($, "data"), "clbpara"), "laika"));
      if (R.bool((R.bool(R.eq($.act, "move", true)) && R.bool(c.f.laika_has_active_blessing($.data, "warp_drive"))))) {
        if (R.bool((R.bool((R.bool(!R.bool(!R.bool(R.lookup($.state, "_pre_action")))) && R.bool((R.lookup(R.lookup($.state, "_pre_action", true), "sp") != null)))) && R.bool((R.cmp(c.f.intval(R.at(R.at($.state, "_pre_action"), "sp")), c.f.intval(R.at($.data, "sp"))) > 0))))) {
          R.child(R.slot($, "data"), "sp").value = R.copy(c.f.min(c.f.intval(R.at($.data, "msp")), c.f.intval(R.at(R.at($.state, "_pre_action"), "sp"))));
        }
        $.hp_heal = R.copy(c.f.max(1, c.f.intval(c.f.round((R.num(c.f.max(1, c.f.intval(R.at($.data, "mhp")))) * R.num(0.05))))));
        $.sp_heal = R.copy(c.f.max(1, c.f.intval(c.f.round((R.num(c.f.max(1, c.f.intval(R.at($.data, "msp")))) * R.num(0.05))))));
        R.child(R.slot($, "data"), "hp").value = R.copy(c.f.min(c.f.intval(R.at($.data, "mhp")), R.add(c.f.intval(R.at($.data, "hp")), $.hp_heal)));
        R.child(R.slot($, "data"), "sp").value = R.copy(c.f.min(c.f.intval(R.at($.data, "msp")), R.add(c.f.intval(R.at($.data, "sp")), $.sp_heal)));
        R.modify(R.slot($, "log"), ".", (R.str((R.str((R.str((R.str("<span class=\"lime\">⟪010347⟫ ") + R.str($.hp_heal))) + R.str(" ⟪010348⟫ "))) + R.str($.sp_heal))) + R.str(" ⟪010349⟫</span><br>")));
      }
      if (R.bool(R.eq($.act, "search", true))) {
        if (R.bool((R.bool(c.f.laika_has_active_blessing($.data, "deep_survey")) && R.bool((R.cmp(c.f.rand(1, 100), 45) <= 0))))) {
          $.equip_targets = R.record();
          if (R.bool((R.bool(!R.bool(!R.bool(R.lookup($.data, "wep")))) && R.bool((R.cmp(c.f.intval((R.bool((R.lookup($.data, "wepe") != null)) ? R.at($.data, "wepe") : 0)), 0) > 0))))) {
            R.child(R.slot($, "equip_targets")).value = "wep";
          }
          if (R.bool((R.bool(!R.bool(!R.bool(R.lookup($.data, "arb")))) && R.bool((R.cmp(c.f.intval((R.bool((R.lookup($.data, "arbe") != null)) ? R.at($.data, "arbe") : 0)), 0) > 0))))) {
            R.child(R.slot($, "equip_targets")).value = "arb";
          }
          if (R.bool((R.bool(!R.bool(!R.bool($.equip_targets))) && R.bool(R.eq(c.f.rand(0, 1), 1, true))))) {
            $.slot = R.copy(R.at($.equip_targets, c.f.array_rand($.equip_targets)));
            $.boost = R.copy(c.f.rand(10, 18));
            R.child(R.slot($, "data"), (R.str($.slot) + R.str("e"))).value = R.add(c.f.intval(R.at($.data, (R.str($.slot) + R.str("e")))), $.boost);
            R.modify(R.slot($, "log"), ".", (R.str((R.str((R.str((R.str("<span class=\"lime\">⟪010350⟫ ") + R.str(c.f.laika_html(R.at($.data, $.slot))))) + R.str(" ⟪010351⟫ "))) + R.str($.boost))) + R.str(" ⟪010352⟫</span><br>")));
          } else {
            $.gain = R.copy(c.f.rand(250, 500));
            R.child(R.slot($, "data"), "money").value = R.add(c.f.intval(R.at($.data, "money")), $.gain);
            R.modify(R.slot($, "log"), ".", (R.str((R.str("<span class=\"lime\">⟪010353⟫ ") + R.str($.gain))) + R.str(" ⟪010354⟫</span><br>")));
          }
        }
        if (R.bool(c.f.laika_has_active_debuff($.data, "heavy_search"))) {
          $.extra = 25;
          if (R.bool((R.cmp(c.f.intval(R.at($.data, "sp")), $.extra) >= 0))) {
            R.child(R.slot($, "data"), "sp").value = (R.num(c.f.intval(R.at($.data, "sp"))) - R.num($.extra));
          } else {
            $.deficit = (R.num($.extra) - R.num(c.f.intval(R.at($.data, "sp"))));
            R.child(R.slot($, "data"), "sp").value = 0;
            R.child(R.slot($, "data"), "hp").value = R.copy(c.f.max(1, (R.num(c.f.intval(R.at($.data, "hp"))) - R.num($.deficit))));
          }
          R.modify(R.slot($, "log"), ".", "<span class=\"red\">⟪010355⟫</span><br>");
        }
      }
      return null;
    } finally { R.release($); }
  });
  c.declare("ruleset_battle_finish_hook", function rule_ruleset_battle_finish_hook(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["pa","pd"], [0,1]);
    try {
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      if (R.bool((R.bool((R.bool((R.bool((R.bool(!R.bool(!R.bool(R.lookup($.pd, "type")))) && R.bool(R.eq(c.f.intval(R.at($.pd, "type")), 12, true)))) && R.bool((R.lookup($.pd, "name") != null)))) && R.bool(R.eq(R.at($.pd, "name"), "⟦n00094⟧", true)))) && R.bool(!R.bool(R.lookup($.pa, "type")))))) {
        c.f.laika_try_cog_checkpoint(R.slot($, "pa"), "darkforce", "df_evo", 20, "⟪010356⟫");
      } else if (R.bool((R.bool((R.bool((R.bool((R.bool(!R.bool(!R.bool(R.lookup($.pa, "type")))) && R.bool(R.eq(c.f.intval(R.at($.pa, "type")), 12, true)))) && R.bool((R.lookup($.pa, "name") != null)))) && R.bool(R.eq(R.at($.pa, "name"), "⟦n00094⟧", true)))) && R.bool(!R.bool(R.lookup($.pd, "type")))))) {
        c.f.laika_try_cog_checkpoint(R.slot($, "pd"), "darkforce", "df_evo", 20, "⟪010356⟫");
      }
      $.sides = R.dict([null, R.slot($, "pa"), null, R.slot($, "pd")]);
      const _loop13Source = $.sides;
      _loop13: for (const _loop13Key of R.keys(_loop13Source)) {
        c.tick();
        $.idx = _loop13Key;
        R.alias(R.slot($, "side"), R.slot(_loop13Source, _loop13Key));
        if (R.bool((R.bool(!R.bool(!R.bool(R.lookup($.side, "type")))) || R.bool((R.cmp(c.f.intval((R.bool((R.lookup($.side, "hp") != null)) ? R.at($.side, "hp") : 0)), 0) <= 0))))) {
          continue _loop13;
        }
        if (R.bool(!R.bool(c.f.laika_has_active_blessing($.side)))) {
          continue _loop13;
        }
        c.f.laika_init_state(R.slot($, "side"));
        if (R.bool(c.f.laika_has_active_blessing($.side, "nucleosynthesis"))) {
          $.sk_field = R.copy(c.f.laika_get_current_wep_skill_field($.side));
          R.child(R.slot($, "side"), $.sk_field).value = R.add(c.f.intval((R.bool((R.lookup($.side, $.sk_field) != null)) ? R.at($.side, $.sk_field) : 0)), 10);
          R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪010357⟫</span><br>");
        }
        if (R.bool(c.f.laika_has_active_debuff($.side, "wealth_reclaim"))) {
          R.child(R.slot($, "side"), "rp").value = R.add(c.f.intval((R.bool((R.lookup($.side, "rp") != null)) ? R.at($.side, "rp") : 0)), 35);
          R.modify(R.slot($, "log"), ".", "<span class=\"red\">⟪010358⟫</span><br>");
        }
        if (R.bool((R.bool((R.bool(R.eq($.idx, 0, true)) && R.bool(c.f.laika_has_active_debuff($.side, "peace_pact")))) && R.bool(!R.bool(!R.bool(R.lookup(R.lookup(R.lookup($.side, "clbpara", true), "laika", true), "_initiated_attack"))))))) {
          R.child(R.child(R.child(R.slot($, "side"), "clbpara"), "laika"), "_break_peace_pact").value = 1;
        }
      }
      R.remove($, "side");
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
    if (R.bool(R.eq($.news, "laika_star_mark", true))) {
      return (R.str((R.str((R.str((R.str((R.str((R.str((R.str("<li>") + R.str(c.f.date("⟪007136⟫", c.f.intval($.time))))) + R.str("，<span class=\"clan\">⟪010359⟫ "))) + R.str(c.f.laika_html($.a)))) + R.str(" ⟪010360⟫ "))) + R.str(c.f.laika_html($.b)))) + R.str(" ⟪010361⟫</span><br>"))) + R.str("\n"));
    }
    return null;
    return null;
  });
  c.declare("laika_broadcast_location", function rule_laika_broadcast_location(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data"]);
    try {
      R.alias(R.slot($, "now"), R.slot(c.globals, "now"));
      R.alias(R.slot($, "plsinfo"), R.slot(c.globals, "plsinfo"));
      R.alias(R.slot($, "hplsinfo"), R.slot(c.globals, "hplsinfo"));
      if (R.bool(!R.bool(c.f.function_exists("addnews")))) {
        return null;
      }
      $.pls = R.copy((R.bool((R.lookup($.data, "pls") != null)) ? c.f.intval(R.at($.data, "pls")) : 0));
      $.pgroup = R.copy((R.bool((R.lookup($.data, "pgroup") != null)) ? c.f.intval(R.at($.data, "pgroup")) : 0));
      $.place = R.copy((R.bool((R.lookup(R.lookup($.hplsinfo, $.pgroup, true), $.pls) != null)) ? R.at(R.at($.hplsinfo, $.pgroup), $.pls) : (R.bool((R.lookup($.plsinfo, $.pls) != null)) ? R.at($.plsinfo, $.pls) : (R.str("#") + R.str($.pls)))));
      c.f.addnews((R.bool(($.now != null)) ? $.now : c.f.time()), "laika_star_mark", (R.bool((R.lookup($.data, "name") != null)) ? R.at($.data, "name") : "⟪010362⟫"), $.place);
      return null;
    } finally { R.release($); }
  });
  c.declare("ruleset_itemuse_hook", function rule_ruleset_itemuse_hook(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data","itmn","item_snapshot"], [0]);
    if (_args.length <= 2) $.item_snapshot = R.record();
    try {
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      c.f.laika_init_state(R.slot($, "data"));
      R.alias(R.slot($, "state"), R.child(R.child(R.slot($, "data"), "clbpara"), "laika"));
      $.cog_cfg = R.copy(c.f.laika_get_config("cog"));
      $.item_name = R.copy((R.bool((R.lookup($.item_snapshot, "itm") != null)) ? R.at($.item_snapshot, "itm") : (R.bool((R.lookup($.data, (R.str("itm") + R.str($.itmn))) != null)) ? R.at($.data, (R.str("itm") + R.str($.itmn))) : "")));
      if (R.bool((R.bool(R.eq($.item_name, R.at($.cog_cfg, "warning_item"))) && R.bool(!R.bool(R.lookup($.state, "pc_warned")))))) {
        R.child(R.slot($, "state"), "pc_warned").value = 1;
        c.f.laika_set_dialogue(R.slot($, "data"), "laika_pc_warning", true);
        R.modify(R.slot($, "log"), ".", "<span class=\"grey\">⟪010363⟫</span><br>");
      }
      if (R.bool((R.lookup(R.lookup($.cog_cfg, "trigger_items", true), $.item_name) != null))) {
        c.f.laika_activate_cog(R.slot($, "data"), $.item_name);
      }
      if (R.bool(c.f.in_array($.item_name, R.list(["⟦i00405⟧", "⟦i01714⟧", "⟦i00710⟧"]), true))) {
        R.child(R.child(R.temp(c.globals), "laika_live_pdata_cache"), R.at($.data, "name")).value = R.copy($.data);
        if (R.bool((R.bool(c.f.function_exists("player_save")) && R.bool(!R.bool(!R.bool(R.lookup($.data, "pid"))))))) {
          c.f.player_save($.data);
        }
      }
      return null;
    } finally { R.release($); }
  });
  c.declare("ruleset_itemget_hook", function rule_ruleset_itemget_hook(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data"], [0]);
    try {
      c.f.laika_init_state(R.slot($, "data"));
      $.tax_cfg = R.copy(c.f.laika_get_config("tax"));
      $.item_name = R.copy((R.bool((R.lookup($.data, "itm0") != null)) ? R.at($.data, "itm0") : ""));
      if (R.bool((R.bool(R.eq($.item_name, "", true)) || R.bool(!R.bool(c.f.in_array($.item_name, R.at($.tax_cfg, "important_items"), true)))))) {
        return null;
      }
      if (R.bool(c.f.laika_has_pending_event($.data))) {
        return null;
      }
      if (R.bool((R.bool(!R.bool(R.lookup(R.lookup(R.lookup($.data, "clbpara", true), "laika", true), "item_candidates"))) || R.bool(!R.bool(c.f.is_array(R.at(R.at(R.at($.data, "clbpara"), "laika"), "item_candidates"))))))) {
        R.child(R.child(R.child(R.slot($, "data"), "clbpara"), "laika"), "item_candidates").value = R.record();
      }
      R.child(R.child(R.child(R.child(R.slot($, "data"), "clbpara"), "laika"), "item_candidates")).value = R.dict([
        "name", R.copy($.item_name),
        "before_count", R.copy(c.f.laika_count_inventory_item($.data, $.item_name)),
        "amount", R.copy((R.bool((R.bool((R.lookup($.data, "itms0") != null)) && R.bool(c.f.is_numeric(R.at($.data, "itms0"))))) ? c.f.max(1, c.f.intval(R.at($.data, "itms0"))) : 1))
      ]);
      return null;
    } finally { R.release($); }
  });
  c.declare("laika_get_npc_tax_points", function rule_laika_get_npc_tax_points(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["npc"]);
    $.tax_cfg = R.copy(c.f.laika_get_config("tax"));
    $.type = R.copy(c.f.intval((R.bool((R.lookup($.npc, "type") != null)) ? R.at($.npc, "type") : 0)));
    if (R.bool((R.cmp($.type, 0) <= 0))) {
      return 0;
    }
    if (R.bool((R.bool(!R.bool(!R.bool(R.lookup($.tax_cfg, "excluded_npc_types")))) && R.bool(c.f.in_array($.type, R.at($.tax_cfg, "excluded_npc_types"), true))))) {
      return 0;
    }
    $.npc_clb = R.copy(c.f.get_clbpara((R.bool((R.lookup($.npc, "clbpara") != null)) ? R.at($.npc, "clbpara") : R.record())));
    if (R.bool((R.bool(!R.bool(!R.bool(R.lookup($.tax_cfg, "exclude_quest_npcs")))) && R.bool(!R.bool(!R.bool(R.lookup($.npc_clb, "quest_id"))))))) {
      return 0;
    }
    if (R.bool(c.f.laika_npc_has_external_death_side_effects($.npc))) {
      return 0;
    }
    if (R.bool((R.lookup(R.lookup($.tax_cfg, "npc_type_points", true), $.type) != null))) {
      return c.f.max(0, c.f.intval(R.at(R.at($.tax_cfg, "npc_type_points"), $.type)));
    }
    return (R.bool((R.lookup($.tax_cfg, "default_npc_points") != null)) ? c.f.max(0, c.f.intval(R.at($.tax_cfg, "default_npc_points"))) : 5);
    return null;
  });
  c.declare("ruleset_player_kill_hook", function rule_ruleset_player_kill_hook(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["pa","pd","active"], [0,1]);
    try {
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      R.alias(R.slot($, "gamevars"), R.slot(c.globals, "gamevars"));
      if (R.bool((R.bool(!R.bool(!R.bool(R.lookup($.pa, "type")))) || R.bool(!R.bool(R.lookup($.pd, "type")))))) {
        return null;
      }
      c.f.laika_init_state(R.slot($, "pa"));
      R.child(R.slot($, "pd"), "clbpara").value = R.copy(c.f.get_clbpara((R.bool((R.lookup($.pd, "clbpara") != null)) ? R.at($.pd, "clbpara") : R.record())));
      $.npc_type = R.copy(c.f.intval(R.at($.pd, "type")));
      if (R.bool((R.bool(c.f.laika_has_active_blessing($.pa)) && R.bool(c.f.in_array($.npc_type, R.list([7, 12, 19, 21]), true))))) {
        R.child(R.child(R.child(R.child(R.slot($, "pa"), "clbpara"), "laika"), "stats"), "boss_killed_with_blessing").value = 1;
      }
      if (R.bool((R.bool(c.f.laika_has_active_blessing($.pa, "nucleosynthesis")) && R.bool(R.eq($.npc_type, 92, true))))) {
        $.upgraded = R.record();
        if (R.bool((R.bool(!R.bool(!R.bool(R.lookup($.pa, "wep")))) && R.bool((R.cmp(c.f.intval((R.bool((R.lookup($.pa, "wepe") != null)) ? R.at($.pa, "wepe") : 0)), 0) > 0))))) {
          R.child(R.slot($, "pa"), "wepe").value = R.add(c.f.intval(R.at($.pa, "wepe")), 12);
          R.child(R.slot($, "upgraded")).value = (R.str(c.f.laika_html(R.at($.pa, "wep"))) + R.str("+12"));
        }
        if (R.bool((R.bool(!R.bool(!R.bool(R.lookup($.pa, "arb")))) && R.bool((R.cmp(c.f.intval((R.bool((R.lookup($.pa, "arbe") != null)) ? R.at($.pa, "arbe") : 0)), 0) > 0))))) {
          R.child(R.slot($, "pa"), "arbe").value = R.add(c.f.intval(R.at($.pa, "arbe")), 12);
          R.child(R.slot($, "upgraded")).value = (R.str(c.f.laika_html(R.at($.pa, "arb"))) + R.str("+12"));
        }
        if (R.bool(!R.bool(!R.bool($.upgraded)))) {
          R.modify(R.slot($, "log"), ".", (R.str((R.str("<span class=\"lime\">⟪010364⟫") + R.str(c.f.implode("、", $.upgraded)))) + R.str("⟪026051⟫⟪025704⟫</span><br>")));
        }
      }
      if (R.bool(c.f.laika_has_active_debuff($.pa, "coordinate_broadcast"))) {
        c.f.laika_broadcast_location($.pa);
      }
      $.cog_cfg = R.copy(c.f.laika_get_config("cog"));
      $.cp_cfg = R.copy((R.bool((R.lookup($.cog_cfg, "checkpoints") != null)) ? R.at($.cog_cfg, "checkpoints") : R.record()));
      if (R.bool(R.eq($.npc_type, 7, true))) {
        $.max_exec = R.copy((R.bool((R.lookup($.cp_cfg, "executor_max_kills") != null)) ? c.f.intval(R.at($.cp_cfg, "executor_max_kills")) : 3));
        $.rebate = R.copy((R.bool((R.lookup($.cp_cfg, "executor_kill_rebate") != null)) ? c.f.intval(R.at($.cp_cfg, "executor_kill_rebate")) : 15));
        _loop14: for (($.ek = 1); R.bool(((R.cmp($.ek, $.max_exec) <= 0))); R.increment(R.slot($, "ek"), 1, true)) {
          c.tick();
          if (R.bool(c.f.laika_try_cog_checkpoint(R.slot($, "pa"), "executor", (R.str("exec_") + R.str($.ek)), $.rebate, "⟪010365⟫"))) {
            break _loop14;
          }
        }
      } else if (R.bool(R.eq($.npc_type, 19, true))) {
        $.rebate = R.copy((R.bool((R.lookup($.cp_cfg, "redblue_half_rebate") != null)) ? c.f.intval(R.at($.cp_cfg, "redblue_half_rebate")) : 25));
        c.f.laika_try_cog_checkpoint(R.slot($, "pa"), "redblue", "rb_half", $.rebate, "⟪010366⟫");
      }
      if (R.bool(c.f.laika_has_active_blessing($.pa, "axiom_eclipse"))) {
        return null;
      }
      $.pts = R.copy(c.f.laika_get_npc_tax_points($.pd));
      if (R.bool((R.cmp($.pts, 0) <= 0))) {
        return null;
      }
      if (R.bool(c.f.laika_has_pending_event($.pa))) {
        return null;
      }
      $.tax_cfg = R.copy(c.f.laika_get_config("tax"));
      $.threshold = R.copy(c.f.max(1, c.f.intval((R.bool((R.lookup($.tax_cfg, "npc_point_threshold") != null)) ? R.at($.tax_cfg, "npc_point_threshold") : 15))));
      $.points_before = R.copy(c.f.intval(R.at(R.at(R.at($.pa, "clbpara"), "laika"), "npc_tax_points")));
      $.new_points = R.add($.points_before, $.pts);
      if (R.bool((R.cmp($.new_points, $.threshold) < 0))) {
        R.child(R.child(R.child(R.slot($, "pa"), "clbpara"), "laika"), "npc_tax_points").value = R.copy($.new_points);
        return null;
      }
      R.child(R.child(R.child(R.slot($, "pa"), "clbpara"), "laika"), "npc_tax_points").value = (R.num($.new_points) - R.num($.threshold));
      $.rollback = R.dict([
        "kind", "npc",
        "npc_pid", R.copy(c.f.intval(R.at($.pd, "pid"))),
        "npc_type", R.copy($.npc_type),
        "npc_name", R.copy(R.at($.pd, "name")),
        "mhp", R.copy(c.f.max(1, c.f.intval(R.at($.pd, "mhp")))),
        "msp", R.copy(c.f.max(0, c.f.intval(R.at($.pd, "msp")))),
        "npc_rage", R.copy((R.bool((R.lookup($.pd, "rage") != null)) ? c.f.intval(R.at($.pd, "rage")) : 0)),
        "npc_clbpara", R.copy(R.at($.pd, "clbpara")),
        "npc_inventory", R.copy(c.f.laika_collect_npc_inventory_snapshot($.pd)),
        "sanmadead_existed", (R.lookup($.gamevars, "sanmadead") != null),
        "sanmadead_before", R.copy((R.bool((R.lookup($.gamevars, "sanmadead") != null)) ? R.at($.gamevars, "sanmadead") : null)),
        "npc_tax_points_before", R.copy($.points_before),
        "progress_snapshot", R.copy(R.at(R.at(R.at($.pa, "clbpara"), "laika"), "progress_snapshot"))
      ]);
      $.description = (R.str((R.str((R.str((R.str((R.str((R.str("⟪010367⟫ ") + R.str(R.at($.pd, "name")))) + R.str("⟪010368⟫ "))) + R.str($.new_points))) + R.str(" / "))) + R.str($.threshold))) + R.str("）。"));
      if (R.bool(c.f.laika_schedule_tax(R.slot($, "pa"), "ordinary_npc", $.description, $.rollback, "ordinary"))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"yellow\">⟪010369⟫</span><br>");
      }
      return null;
    } finally { R.release($); }
  });
  c.declare("laika_collect_npc_inventory_snapshot", function rule_laika_collect_npc_inventory_snapshot(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["npc"]);
    $.snapshot = R.record();
    const _loop15Source = R.list(["wep", "wep2", "arb", "arh", "ara", "arf", "art"]);
    _loop15: for (const _loop15Key of R.keys(_loop15Source)) {
      c.tick();
      $.slot = R.copy(_loop15Source[_loop15Key]);
      const _loop16Source = R.list(["", "k", "e", "s", "sk", "para"]);
      _loop16: for (const _loop16Key of R.keys(_loop16Source)) {
        c.tick();
        $.suffix = R.copy(_loop16Source[_loop16Key]);
        $.field = (R.str($.slot) + R.str($.suffix));
        if (R.bool(c.f.array_key_exists($.field, $.npc))) {
          R.child(R.slot($, "snapshot"), $.field).value = R.copy(R.at($.npc, $.field));
        }
      }
    }
    _loop17: for (($.i = 1); R.bool(((R.cmp($.i, 6) <= 0))); R.increment(R.slot($, "i"), 1, true)) {
      c.tick();
      const _loop18Source = R.list(["itm", "itmk", "itme", "itms", "itmsk", "itmpara"]);
      _loop18: for (const _loop18Key of R.keys(_loop18Source)) {
        c.tick();
        $.prefix = R.copy(_loop18Source[_loop18Key]);
        $.field = (R.str($.prefix) + R.str($.i));
        if (R.bool(c.f.array_key_exists($.field, $.npc))) {
          R.child(R.slot($, "snapshot"), $.field).value = R.copy(R.at($.npc, $.field));
        }
      }
    }
    return $.snapshot;
    return null;
  });
  c.declare("laika_npc_has_external_death_side_effects", function rule_laika_npc_has_external_death_side_effects(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["npc"]);
    if (R.bool((R.bool((R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.npc, "clbpara", true), "post")))) || R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.npc, "clbpara", true), "oid")))))) || R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.npc, "clbpara", true), "zombieoid"))))))) {
      return true;
    }
    if (R.bool((R.bool((R.bool((R.bool(!R.bool(!R.bool(R.lookup($.npc, "wep2e")))) && R.bool(!R.bool(!R.bool(R.lookup($.npc, "wep2sk")))))) && R.bool(c.f.function_exists("get_itmsk_array")))) && R.bool(c.f.in_array("z", c.f.get_itmsk_array(R.at($.npc, "wep2sk"))))))) {
      return true;
    }
    return false;
    return null;
  });
  c.declare("ruleset_command_request_begin_hook", function rule_ruleset_command_request_begin_hook(..._args) {
    const $ = R.bindArgs(R.scope(), _args, []);
    return c.f.laika_acquire_command_lock();
    return null;
  });
  c.declare("ruleset_command_request_end_hook", function rule_ruleset_command_request_end_hook(..._args) {
    const $ = R.bindArgs(R.scope(), _args, []);
    c.f.laika_release_command_lock();
    return null;
  });
  c.declare("ruleset_command_post_save_hook", function rule_ruleset_command_post_save_hook(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data","command"], [0]);
    try {
      c.f.ruleset_command_request_end_hook();
      return null;
    } finally { R.release($); }
  });
  c.declare("laika_capture_pre_action_snapshot", function rule_laika_capture_pre_action_snapshot(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data","command"]);
    try {
      R.alias(R.slot($, "mode"), R.slot(c.globals, "mode"));
      $.snap = R.dict([
        "command", R.copy($.command),
        "mode", R.copy((R.bool(($.mode != null)) ? R.str($.mode) : "")),
        "hp", R.copy((R.bool((R.lookup($.data, "hp") != null)) ? c.f.intval(R.at($.data, "hp")) : 0)),
        "sp", R.copy((R.bool((R.lookup($.data, "sp") != null)) ? c.f.intval(R.at($.data, "sp")) : 0)),
        "money", R.copy((R.bool((R.lookup($.data, "money") != null)) ? c.f.intval(R.at($.data, "money")) : 0)),
        "exp", R.copy((R.bool((R.lookup($.data, "exp") != null)) ? c.f.intval(R.at($.data, "exp")) : 0)),
        "ss", R.copy((R.bool((R.lookup($.data, "ss") != null)) ? c.f.intval(R.at($.data, "ss")) : 0)),
        "mss", R.copy((R.bool((R.lookup($.data, "mss") != null)) ? c.f.intval(R.at($.data, "mss")) : 0)),
        "att", R.copy((R.bool((R.lookup($.data, "att") != null)) ? c.f.intval(R.at($.data, "att")) : 0)),
        "def", R.copy((R.bool((R.lookup($.data, "def") != null)) ? c.f.intval(R.at($.data, "def")) : 0)),
        "wepe", R.copy((R.bool((R.lookup($.data, "wepe") != null)) ? c.f.intval(R.at($.data, "wepe")) : 0)),
        "arbe", R.copy((R.bool((R.lookup($.data, "arbe") != null)) ? c.f.intval(R.at($.data, "arbe")) : 0)),
        "arhe", R.copy((R.bool((R.lookup($.data, "arhe") != null)) ? c.f.intval(R.at($.data, "arhe")) : 0)),
        "arae", R.copy((R.bool((R.lookup($.data, "arae") != null)) ? c.f.intval(R.at($.data, "arae")) : 0)),
        "arfe", R.copy((R.bool((R.lookup($.data, "arfe") != null)) ? c.f.intval(R.at($.data, "arfe")) : 0)),
        "mastery", R.record(),
        "equip_dur", R.record(),
        "elec_dur", R.record(),
        "used_itm", "",
        "used_itmk", ""
      ]);
      const _loop19Source = R.list(["wp", "wk", "wg", "wc", "wd", "wf"]);
      _loop19: for (const _loop19Key of R.keys(_loop19Source)) {
        c.tick();
        $.mf = R.copy(_loop19Source[_loop19Key]);
        R.child(R.child(R.slot($, "snap"), "mastery"), $.mf).value = R.copy((R.bool((R.lookup($.data, $.mf) != null)) ? c.f.intval(R.at($.data, $.mf)) : 0));
      }
      const _loop20Source = R.list(["wep", "arb", "arh", "ara", "arf", "art"]);
      _loop20: for (const _loop20Key of R.keys(_loop20Source)) {
        c.tick();
        $.eq = R.copy(_loop20Source[_loop20Key]);
        if (R.bool((R.bool((R.bool((R.bool(!R.bool(!R.bool(R.lookup($.data, $.eq)))) && R.bool((R.lookup($.data, (R.str($.eq) + R.str("s"))) != null)))) && R.bool(c.f.is_numeric(R.at($.data, (R.str($.eq) + R.str("s"))))))) && R.bool((R.cmp(c.f.intval(R.at($.data, (R.str($.eq) + R.str("s")))), 0) > 0))))) {
          R.child(R.child(R.slot($, "snap"), "equip_dur"), $.eq).value = R.dict(["name", R.copy(R.at($.data, $.eq)), "s", R.copy(c.f.intval(R.at($.data, (R.str($.eq) + R.str("s")))))]);
        }
      }
      _loop21: for (($.i = 1); R.bool(((R.cmp($.i, 6) <= 0))); R.increment(R.slot($, "i"), 1, true)) {
        c.tick();
        $.ik = R.copy((R.bool((R.lookup($.data, (R.str("itmk") + R.str($.i))) != null)) ? R.str(R.at($.data, (R.str("itmk") + R.str($.i)))) : ""));
        if (R.bool((R.bool((R.bool((R.bool((R.bool(!R.bool(!R.bool(R.lookup($.data, (R.str("itm") + R.str($.i)))))) && R.bool((R.bool(R.eq(c.f.strpos($.ik, "EE"), 0, true)) || R.bool(R.eq(c.f.strpos($.ik, "ER"), 0, true)))))) && R.bool((R.lookup($.data, (R.str("itms") + R.str($.i))) != null)))) && R.bool(c.f.is_numeric(R.at($.data, (R.str("itms") + R.str($.i))))))) && R.bool((R.cmp(c.f.intval(R.at($.data, (R.str("itms") + R.str($.i)))), 0) > 0))))) {
          R.child(R.child(R.slot($, "snap"), "elec_dur"), $.i).value = R.dict(["name", R.copy(R.at($.data, (R.str("itm") + R.str($.i)))), "s", R.copy(c.f.intval(R.at($.data, (R.str("itms") + R.str($.i)))))]);
        }
      }
      if (R.bool(c.f.preg_match("/^itm([0-6])$/", $.command, R.slot($, "m")))) {
        $.sl = R.copy(R.at($.m, 1));
        R.child(R.slot($, "snap"), "used_itm").value = R.copy((R.bool((R.lookup($.data, (R.str("itm") + R.str($.sl))) != null)) ? R.str(R.at($.data, (R.str("itm") + R.str($.sl)))) : ""));
        R.child(R.slot($, "snap"), "used_itmk").value = R.copy((R.bool((R.lookup($.data, (R.str("itmk") + R.str($.sl))) != null)) ? R.str(R.at($.data, (R.str("itmk") + R.str($.sl)))) : ""));
      }
      return $.snap;
      return null;
    } finally { R.release($); }
  });
  c.declare("ruleset_command_prepare_hook", function rule_ruleset_command_prepare_hook(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data","command"], [0]);
    try {
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      R.alias(R.slot($, "mode"), R.slot(c.globals, "mode"));
      c.f.laika_init_state(R.slot($, "data"));
      c.f.laika_install_dynamic_dialogue(R.slot($, "data"));
      c.f.laika_restore_pending_dialogue(R.slot($, "data"));
      c.f.laika_inherit_team_cog(R.slot($, "data"));
      if (R.bool(!R.bool(!R.bool(R.lookup(R.lookup(R.lookup(R.lookup($.data, "clbpara", true), "laika", true), "pending", true), "type"))))) {
        $.pending_type = R.copy(R.at(R.at(R.at(R.at($.data, "clbpara"), "laika"), "pending"), "type"));
        if (R.bool((R.bool(R.eq($.pending_type, "tax")) || R.bool(R.eq($.pending_type, "blessing"))))) {
          $.pending_dialogue = R.copy((R.bool(R.eq($.pending_type, "tax")) ? "laika_tax" : "laika_blessing"));
          $.choice = (-R.num(1));
          $.valid_choice = R.copy(c.f.laika_parse_dialogue_choice($.command, $.pending_dialogue, R.slot($, "choice")));
          if (R.bool((R.bool($.valid_choice) && R.bool(R.eq($.pending_type, "tax"))))) {
            $.demands = R.copy(c.f.laika_get_pending_tax_demands(R.at(R.at(R.at($.data, "clbpara"), "laika"), "pending")));
            $.valid_choice = (R.bool((R.cmp($.choice, 0) >= 0)) && R.bool((R.cmp($.choice, c.f.count($.demands)) <= 0)));
          } else if (R.bool((R.bool($.valid_choice) && R.bool(R.eq($.pending_type, "blessing"))))) {
            $.cmap = R.copy(c.f.laika_get_blessing_choice_map($.data));
            $.valid_choice = (R.bool((R.cmp($.choice, 0) >= 0)) && R.bool((R.cmp($.choice, R.at($.cmap, "max_idx")) <= 0)));
          }
          if (R.bool(!R.bool($.valid_choice))) {
            c.f.laika_restore_pending_dialogue(R.slot($, "data"));
            c.f.laika_install_dynamic_dialogue(R.slot($, "data"));
            R.modify(R.slot($, "log"), ".", "<span class=\"yellow\">⟪010370⟫</span><br>");
            return false;
          }
        }
      }
      if (R.bool((R.bool((R.bool(c.f.in_array((R.bool(($.mode != null)) ? $.mode : ""), R.list(["combat", "revcombat"]), true)) && R.bool(R.eq($.command, "back", true)))) && R.bool(c.f.laika_has_active_debuff($.data, "no_escape"))))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"red\">⟪010371⟫</span><br>");
        return false;
      }
      if (R.bool((R.bool((R.bool((R.bool(R.eq($.command, "move")) || R.bool(R.eq($.command, "search")))) && R.bool(c.f.laika_can_start_move_search($.command, $.data, (R.bool((R.lookup(c.globals, "moveto") != null)) ? R.at(c.globals, "moveto") : 99))))) && R.bool(!R.bool(!R.bool(R.lookup(R.lookup(R.lookup(R.lookup($.data, "clbpara", true), "laika", true), "cog", true), "active"))))))) {
        $.projected_data = R.copy(c.f.laika_project_next_cog_effects($.data));
        if (R.bool(!R.bool(c.f.laika_can_start_move_search($.command, $.projected_data, (R.bool((R.lookup(c.globals, "moveto") != null)) ? R.at(c.globals, "moveto") : 99))))) {
          R.modify(R.slot($, "log"), ".", "<span class=\"red\">⟪010372⟫</span><br>");
          return false;
        }
      }
      if (R.bool(!R.bool(c.f.laika_is_effective_action($.command, $.data)))) {
        return true;
      }
      R.alias(R.slot($, "state"), R.child(R.child(R.slot($, "data"), "clbpara"), "laika"));
      R.increment(R.child(R.slot($, "state"), "actions"), 1, true);
      R.child(R.slot($, "state"), "action_in_progress").value = 1;
      R.child(R.slot($, "state"), "important_items_before").value = R.copy(c.f.laika_collect_important_item_counts($.data));
      R.child(R.slot($, "state"), "_pre_action").value = R.copy(c.f.laika_capture_pre_action_snapshot($.data, $.command));
      if (R.bool((R.bool((R.bool(c.f.in_array((R.bool(($.mode != null)) ? $.mode : ""), R.list(["combat", "revcombat"]), true)) && R.bool(!R.eq($.command, "back", true)))) || R.bool(c.f.in_array($.command, R.list(["chase", "pchase", "dfight", "cover"]), true))))) {
        R.child(R.slot($, "state"), "_initiated_attack").value = 1;
      } else {
        R.remove($.state, "_initiated_attack");
      }
      if (R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.state, "cog", true), "active"))))) {
        $.should_step_cog = true;
        if (R.bool(c.f.laika_has_active_blessing($.data, "retrograde_cog"))) {
          R.child(R.slot($, "state"), "cog_half_step").value = R.copy((R.bool(!R.bool(R.lookup($.state, "cog_half_step"))) ? 1 : 0));
          if (R.bool(!R.bool(!R.bool(R.lookup($.state, "cog_half_step"))))) {
            $.should_step_cog = false;
          }
        }
        if (R.bool($.should_step_cog)) {
          $.new_progress = R.copy(c.f.laika_advance_cog_progress(R.slot($, "data")));
          R.child(R.child(R.slot($, "state"), "cog"), "applied_progress").value = R.copy(c.f.laika_apply_cog_single_step(R.slot($, "data"), $.new_progress));
          if (R.bool((R.cmp(c.f.intval(R.at($.data, "hp")), 0) <= 0))) {
            R.modify(R.slot($, "log"), ".", "<span class=\"red b\">⟪010373⟫</span><br>");
            R.remove($.state, "action_in_progress");
            R.remove($.state, "_pre_action");
            R.remove($.state, "_initiated_attack");
            c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/state.func.php")), $, true, false);
            c.f.death("event", "", 0, "⟦m00016⟧", R.slot($, "data"));
            return false;
          }
        }
      }
      R.child(R.slot($, "state"), "progress_snapshot").value = R.copy(c.f.laika_collect_progress_snapshot($.data));
      if (R.bool(!R.bool(!R.bool(R.lookup($.data, "name"))))) {
        R.child(R.child(R.temp(c.globals), "laika_live_pdata_cache"), R.at($.data, "name")).value = R.copy($.data);
      }
      return true;
      return null;
    } finally { R.release($); }
  });
  c.declare("laika_project_next_cog_effects", function rule_laika_project_next_cog_effects(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data"]);
    if (R.bool((R.bool(c.f.laika_has_active_blessing($.data, "retrograde_cog")) && R.bool(!R.bool(R.lookup(R.lookup(R.lookup($.data, "clbpara", true), "laika", true), "cog_half_step")))))) {
      return $.data;
    }
    $.projected = R.copy($.data);
    $.cfg = R.copy(c.f.laika_get_config("cog"));
    $.cog = R.copy(R.at(R.at(R.at($.data, "clbpara"), "laika"), "cog"));
    $.budget = R.copy(c.f.max(1, c.f.intval(R.at($.cog, "budget"))));
    $.next_step = R.copy((R.bool((R.lookup($.cog, "progress") != null)) ? R.add(c.f.intval(R.at($.cog, "progress")), 1) : 1));
    $.stage = R.copy(c.f.laika_get_cog_stage($.next_step, $.budget));
    if (R.bool((R.bool((R.cmp($.stage, 0) > 0)) && R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.cfg, "effects", true), $.stage))))))) {
      c.f.laika_apply_cog_effect(R.slot($, "projected"), R.at(R.at($.cfg, "effects"), $.stage));
    }
    return $.projected;
    return null;
  });
  c.declare("laika_apply_post_action_blessing_effects", function rule_laika_apply_post_action_blessing_effects(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data","pre"], [0]);
    try {
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      R.alias(R.slot($, "nosta"), R.slot(c.globals, "nosta"));
      if (R.bool((R.bool((R.bool(!R.bool(c.f.is_array($.pre))) || R.bool((R.cmp(c.f.intval(R.at($.data, "hp")), 0) <= 0)))) || R.bool(!R.bool(c.f.laika_has_active_blessing($.data)))))) {
        return null;
      }
      R.alias(R.slot($, "state"), R.child(R.child(R.slot($, "data"), "clbpara"), "laika"));
      if (R.bool(c.f.laika_has_active_blessing($.data, "zero_point"))) {
        $.restored_names = R.record();
        const _loop22Source = R.at($.pre, "equip_dur");
        _loop22: for (const _loop22Key of R.keys(_loop22Source)) {
          c.tick();
          $.eq = _loop22Key;
          $.info = R.copy(_loop22Source[_loop22Key]);
          if (R.bool((R.bool((R.bool((R.bool((R.bool((R.bool(!R.bool(!R.bool(R.lookup($.data, $.eq)))) && R.bool(R.eq(R.at($.data, $.eq), R.at($.info, "name"), true)))) && R.bool((R.lookup($.data, (R.str($.eq) + R.str("s"))) != null)))) && R.bool(!R.eq(R.at($.data, (R.str($.eq) + R.str("s"))), $.nosta, true)))) && R.bool(c.f.is_numeric(R.at($.data, (R.str($.eq) + R.str("s"))))))) && R.bool((R.cmp(c.f.intval(R.at($.data, (R.str($.eq) + R.str("s")))), c.f.intval(R.at($.info, "s"))) < 0))))) {
            R.child(R.slot($, "data"), (R.str($.eq) + R.str("s"))).value = R.copy(c.f.intval(R.at($.info, "s")));
            R.child(R.slot($, "restored_names")).value = R.copy(c.f.laika_html(R.at($.info, "name")));
          }
        }
        const _loop23Source = R.at($.pre, "elec_dur");
        _loop23: for (const _loop23Key of R.keys(_loop23Source)) {
          c.tick();
          $.sl = _loop23Key;
          $.info = R.copy(_loop23Source[_loop23Key]);
          if (R.bool((R.bool((R.bool((R.bool((R.bool(!R.bool(!R.bool(R.lookup($.data, (R.str("itm") + R.str($.sl)))))) && R.bool(R.eq(R.at($.data, (R.str("itm") + R.str($.sl))), R.at($.info, "name"), true)))) && R.bool((R.lookup($.data, (R.str("itms") + R.str($.sl))) != null)))) && R.bool(c.f.is_numeric(R.at($.data, (R.str("itms") + R.str($.sl))))))) && R.bool((R.cmp(c.f.intval(R.at($.data, (R.str("itms") + R.str($.sl)))), c.f.intval(R.at($.info, "s"))) < 0))))) {
            R.child(R.slot($, "data"), (R.str("itms") + R.str($.sl))).value = R.copy(c.f.intval(R.at($.info, "s")));
            R.child(R.slot($, "restored_names")).value = R.copy(c.f.laika_html(R.at($.info, "name")));
          }
        }
        if (R.bool(!R.bool(!R.bool($.restored_names)))) {
          R.modify(R.slot($, "log"), ".", (R.str((R.str("<span class=\"lime\">⟪010374⟫") + R.str(c.f.implode("、", c.f.array_unique($.restored_names))))) + R.str("⟪010375⟫</span><br>")));
        }
      }
      if (R.bool((R.bool((R.bool(c.f.laika_has_active_debuff($.data, "half_supply")) && R.bool(!R.eq(R.at($.pre, "used_itmk"), "", true)))) && R.bool(R.eq(c.f.strpos(R.at($.pre, "used_itmk"), "H"), 0, true))))) {
        $.cut_parts = R.record();
        if (R.bool((R.cmp(c.f.intval(R.at($.data, "hp")), c.f.intval(R.at($.pre, "hp"))) > 0))) {
          $.gain = (R.num(c.f.intval(R.at($.data, "hp"))) - R.num(c.f.intval(R.at($.pre, "hp"))));
          $.cut = R.copy(c.f.intval(c.f.floor((R.num($.gain) * R.num(0.5)))));
          if (R.bool((R.cmp($.cut, 0) > 0))) {
            R.modify(R.child(R.slot($, "data"), "hp"), "-", $.cut);
            R.child(R.slot($, "cut_parts")).value = (R.str($.cut) + R.str(" ⟪010376⟫"));
          }
        }
        if (R.bool((R.cmp(c.f.intval(R.at($.data, "sp")), c.f.intval(R.at($.pre, "sp"))) > 0))) {
          $.gain = (R.num(c.f.intval(R.at($.data, "sp"))) - R.num(c.f.intval(R.at($.pre, "sp"))));
          $.cut = R.copy(c.f.intval(c.f.floor((R.num($.gain) * R.num(0.5)))));
          if (R.bool((R.cmp($.cut, 0) > 0))) {
            R.modify(R.child(R.slot($, "data"), "sp"), "-", $.cut);
            R.child(R.slot($, "cut_parts")).value = (R.str($.cut) + R.str(" ⟪007017⟫"));
          }
        }
        if (R.bool(!R.bool(!R.bool($.cut_parts)))) {
          R.modify(R.slot($, "log"), ".", (R.str((R.str("<span class=\"red\">⟪010377⟫ ") + R.str(c.f.implode("、", $.cut_parts)))) + R.str("⟪026051⟫⟪025703⟫</span><br>")));
        }
      }
      if (R.bool(c.f.laika_has_active_blessing($.data, "nebula_plenty"))) {
        if (R.bool((R.bool(c.f.in_array(R.at($.pre, "mode"), R.list(["combat", "revcombat", "corpse"]), true)) && R.bool((R.cmp(c.f.intval(R.at($.data, "money")), c.f.intval(R.at($.pre, "money"))) > 0))))) {
          $.extra = R.copy(c.f.intval(c.f.round((R.num((R.num(c.f.intval(R.at($.data, "money"))) - R.num(c.f.intval(R.at($.pre, "money"))))) * R.num(1.5)))));
          if (R.bool((R.cmp($.extra, 0) > 0))) {
            R.child(R.slot($, "data"), "money").value = R.add(c.f.intval(R.at($.data, "money")), $.extra);
            R.modify(R.slot($, "log"), ".", (R.str((R.str("<span class=\"lime\">⟪010378⟫ ") + R.str($.extra))) + R.str(" ⟪010354⟫</span><br>")));
          }
        }
        $.is_enhance_tool = (R.bool(!R.eq(R.at($.pre, "used_itm"), "", true)) && R.bool((R.bool((R.bool((R.bool(!R.eq(c.objects.position(R.at($.pre, "used_itm"), "whetstone"), false, true)) || R.bool(!R.eq(c.objects.position(R.at($.pre, "used_itm"), "nail"), false, true)))) || R.bool(!R.eq(c.objects.position(R.at($.pre, "used_itm"), "sewingKit"), false, true)))) || R.bool(R.eq(c.f.strpos(R.at($.pre, "used_itmk"), "V"), 0, true)))));
        if (R.bool($.is_enhance_tool)) {
          const _loop24Source = R.list(["wepe", "arbe", "arhe", "arae", "arfe", "att", "def"]);
          _loop24: for (const _loop24Key of R.keys(_loop24Source)) {
            c.tick();
            $.ef = R.copy(_loop24Source[_loop24Key]);
            if (R.bool((R.bool((R.lookup($.data, $.ef) != null && R.lookup($.pre, $.ef) != null)) && R.bool((R.cmp(c.f.intval(R.at($.data, $.ef)), c.f.intval(R.at($.pre, $.ef))) > 0))))) {
              $.bonus = R.copy(c.f.max(1, c.f.intval(c.f.round((R.num((R.num(c.f.intval(R.at($.data, $.ef))) - R.num(c.f.intval(R.at($.pre, $.ef))))) * R.num(0.5))))));
              R.child(R.slot($, "data"), $.ef).value = R.add(c.f.intval(R.at($.data, $.ef)), $.bonus);
            }
          }
          const _loop25Source = R.list(["wp", "wk", "wg", "wc", "wd", "wf"]);
          _loop25: for (const _loop25Key of R.keys(_loop25Source)) {
            c.tick();
            $.mf = R.copy(_loop25Source[_loop25Key]);
            if (R.bool((R.bool((R.lookup($.data, $.mf) != null && R.lookup(R.lookup($.pre, "mastery", true), $.mf) != null)) && R.bool((R.cmp(c.f.intval(R.at($.data, $.mf)), c.f.intval(R.at(R.at($.pre, "mastery"), $.mf))) > 0))))) {
              $.bonus = R.copy(c.f.max(1, c.f.intval(c.f.round((R.num((R.num(c.f.intval(R.at($.data, $.mf))) - R.num(c.f.intval(R.at(R.at($.pre, "mastery"), $.mf))))) * R.num(0.5))))));
              R.child(R.slot($, "data"), $.mf).value = R.add(c.f.intval(R.at($.data, $.mf)), $.bonus);
            }
          }
          R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪010379⟫</span><br>");
        }
      }
      if (R.bool((R.bool(c.f.laika_has_active_blessing($.data, "gravity_assist")) && R.bool((R.bool(c.f.in_array(R.at($.pre, "mode"), R.list(["combat", "revcombat"]), true)) || R.bool((R.cmp(c.f.intval(R.at($.data, "exp")), c.f.intval(R.at($.pre, "exp"))) > 0))))))) {
        $.exp_bonus = 0;
        $.sk_bonus = 0;
        if (R.bool((R.cmp(c.f.intval(R.at($.data, "exp")), c.f.intval(R.at($.pre, "exp"))) > 0))) {
          $.exp_bonus = (R.num(c.f.intval(R.at($.data, "exp"))) - R.num(c.f.intval(R.at($.pre, "exp"))));
          R.child(R.slot($, "data"), "exp").value = R.add(c.f.intval(R.at($.data, "exp")), $.exp_bonus);
        }
        const _loop26Source = R.list(["wp", "wk", "wg", "wc", "wd", "wf"]);
        _loop26: for (const _loop26Key of R.keys(_loop26Source)) {
          c.tick();
          $.mf = R.copy(_loop26Source[_loop26Key]);
          if (R.bool((R.bool((R.lookup($.data, $.mf) != null && R.lookup(R.lookup($.pre, "mastery", true), $.mf) != null)) && R.bool((R.cmp(c.f.intval(R.at($.data, $.mf)), c.f.intval(R.at(R.at($.pre, "mastery"), $.mf))) > 0))))) {
            $.delta_m = (R.num(c.f.intval(R.at($.data, $.mf))) - R.num(c.f.intval(R.at(R.at($.pre, "mastery"), $.mf))));
            R.child(R.slot($, "data"), $.mf).value = R.add(c.f.intval(R.at($.data, $.mf)), $.delta_m);
            R.modify(R.slot($, "sk_bonus"), "+", $.delta_m);
          }
        }
        if (R.bool((R.bool((R.cmp($.exp_bonus, 0) > 0)) || R.bool((R.cmp($.sk_bonus, 0) > 0))))) {
          $.ga_parts = R.record();
          if (R.bool((R.cmp($.exp_bonus, 0) > 0))) {
            R.child(R.slot($, "ga_parts")).value = (R.str("⟪010380⟫") + R.str($.exp_bonus));
          }
          if (R.bool((R.cmp($.sk_bonus, 0) > 0))) {
            R.child(R.slot($, "ga_parts")).value = (R.str("⟪010381⟫") + R.str($.sk_bonus));
          }
          R.modify(R.slot($, "log"), ".", (R.str((R.str("<span class=\"lime\">⟪010382⟫ ") + R.str(c.f.implode("、", $.ga_parts)))) + R.str("⟪025704⟫</span><br>")));
        }
      }
      if (R.bool(c.f.laika_has_active_blessing($.data, "lagrange_point"))) {
        if (R.bool((R.bool(!R.bool(!R.bool(R.lookup($.data, "inf")))) && R.bool(c.f.is_string(R.at($.data, "inf")))))) {
          R.child(R.slot($, "data"), "inf").value = R.copy(c.f.substr(R.at($.data, "inf"), 1));
          R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪010383⟫</span><br>");
        }
        if (R.bool((R.bool(R.eq(c.f.strpos(R.at($.pre, "command"), "rest"), 0, true)) || R.bool(R.eq(R.at($.pre, "mode"), "rest", true))))) {
          if (R.bool((R.cmp(c.f.intval(R.at($.data, "hp")), c.f.intval(R.at($.pre, "hp"))) > 0))) {
            $.add = R.copy(c.f.intval(c.f.round((R.num((R.num(c.f.intval(R.at($.data, "hp"))) - R.num(c.f.intval(R.at($.pre, "hp"))))) * R.num(1.5)))));
            R.child(R.slot($, "data"), "hp").value = R.copy(c.f.min(c.f.intval(R.at($.data, "mhp")), R.add(c.f.intval(R.at($.data, "hp")), $.add)));
          }
          if (R.bool((R.cmp(c.f.intval(R.at($.data, "sp")), c.f.intval(R.at($.pre, "sp"))) > 0))) {
            $.add = R.copy(c.f.intval(c.f.round((R.num((R.num(c.f.intval(R.at($.data, "sp"))) - R.num(c.f.intval(R.at($.pre, "sp"))))) * R.num(1.5)))));
            R.child(R.slot($, "data"), "sp").value = R.copy(c.f.min(c.f.intval(R.at($.data, "msp")), R.add(c.f.intval(R.at($.data, "sp")), $.add)));
          }
        }
      }
      if (R.bool(R.eq(R.at($.pre, "command"), "song", true))) {
        if (R.bool(c.f.laika_has_active_blessing($.data, "musica_universalis"))) {
          if (R.bool((R.cmp(c.f.intval(R.at($.pre, "sp")), c.f.intval(R.at($.data, "sp"))) > 0))) {
            $.refund = R.copy(c.f.intval(c.f.round((R.num((R.num(c.f.intval(R.at($.pre, "sp"))) - R.num(c.f.intval(R.at($.data, "sp"))))) * R.num(0.5)))));
            R.child(R.slot($, "data"), "sp").value = R.copy(c.f.min(c.f.intval(R.at($.data, "msp")), R.add(c.f.intval(R.at($.data, "sp")), $.refund)));
          }
          if (R.bool((R.bool((R.lookup($.data, "mss") != null && R.lookup($.pre, "mss") != null)) && R.bool((R.cmp(c.f.intval(R.at($.data, "mss")), c.f.intval(R.at($.pre, "mss"))) > 0))))) {
            R.child(R.slot($, "data"), "mss").value = R.add(c.f.intval(R.at($.data, "mss")), (R.num(c.f.intval(R.at($.data, "mss"))) - R.num(c.f.intval(R.at($.pre, "mss")))));
          }
          if (R.bool((R.bool((R.lookup($.data, "ss") != null && R.lookup($.pre, "ss") != null)) && R.bool((R.cmp(c.f.intval(R.at($.data, "ss")), c.f.intval(R.at($.pre, "ss"))) > 0))))) {
            R.child(R.slot($, "data"), "ss").value = R.add(c.f.intval(R.at($.data, "ss")), (R.num(c.f.intval(R.at($.data, "ss"))) - R.num(c.f.intval(R.at($.pre, "ss")))));
            if (R.bool((R.lookup($.data, "mss") != null))) {
              R.child(R.slot($, "data"), "mss").value = R.copy(c.f.max(c.f.intval(R.at($.data, "mss")), c.f.intval(R.at($.data, "ss"))));
            }
          }
          $.heal = R.copy(c.f.max(1, c.f.intval(c.f.round((R.num(c.f.max(1, c.f.intval(R.at($.data, "mhp")))) * R.num(0.12))))));
          R.child(R.slot($, "data"), "hp").value = R.copy(c.f.min(c.f.intval(R.at($.data, "mhp")), R.add(c.f.intval(R.at($.data, "hp")), $.heal)));
          R.modify(R.slot($, "log"), ".", (R.str((R.str("<span class=\"lime\">⟪010384⟫ ") + R.str($.heal))) + R.str(" ⟪010385⟫</span><br>")));
        }
        if (R.bool(c.f.laika_has_active_debuff($.data, "coordinate_broadcast"))) {
          c.f.laika_broadcast_location($.data);
        }
      }
      if (R.bool((R.bool((R.bool(!R.bool(!R.bool(R.lookup($.state, "_break_peace_pact")))) || R.bool(!R.bool(!R.bool(R.lookup($.state, "_initiated_attack")))))) && R.bool(c.f.laika_has_active_debuff($.data, "peace_pact"))))) {
        $.bname = R.copy(R.at(R.at($.state, "blessing"), "name"));
        R.remove($.state, "blessing");
        R.remove($.state, "_break_peace_pact");
        R.child(R.slot($, "data"), "sp").value = R.copy(c.f.intval(c.f.floor((R.num(c.f.max(0, c.f.intval(R.at($.data, "sp")))) * R.num(0.5)))));
        R.modify(R.slot($, "log"), ".", (R.str((R.str("<span class=\"red\">⟪010386⟫") + R.str(c.f.laika_html($.bname)))) + R.str("⟪010387⟫</span><br>")));
      }
      R.remove($.state, "_break_peace_pact");
      return null;
    } finally { R.release($); }
  });
  c.declare("ruleset_command_end_hook", function rule_ruleset_command_end_hook(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data","command"], [0]);
    try {
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      c.f.laika_init_state(R.slot($, "data"));
      R.alias(R.slot($, "state"), R.child(R.child(R.slot($, "data"), "clbpara"), "laika"));
      $.choice = (-R.num(1));
      if (R.bool(c.f.laika_parse_dialogue_choice($.command, "laika_tax", R.slot($, "choice")))) {
        c.f.laika_resolve_tax(R.slot($, "data"), $.choice);
      } else if (R.bool(c.f.laika_parse_dialogue_choice($.command, "laika_blessing", R.slot($, "choice")))) {
        c.f.laika_resolve_blessing(R.slot($, "data"), $.choice);
      }
      $.did_action = !R.bool(!R.bool(R.lookup($.state, "action_in_progress")));
      $.pre_action = R.copy((R.bool((R.lookup($.state, "_pre_action") != null)) ? R.at($.state, "_pre_action") : null));
      R.remove($.state, "action_in_progress");
      R.remove($.state, "_pre_action");
      if (R.bool((R.bool($.did_action) && R.bool((R.cmp(c.f.intval(R.at($.data, "hp")), 0) > 0))))) {
        c.f.laika_apply_post_action_blessing_effects(R.slot($, "data"), $.pre_action);
      }
      R.remove($.state, "_initiated_attack");
      if (R.bool($.did_action)) {
        c.f.laika_queue_important_item_gains(R.slot($, "data"), (R.bool((R.lookup($.state, "important_items_before") != null)) ? R.at($.state, "important_items_before") : R.record()));
      }
      R.remove($.state, "important_items_before");
      if (R.bool((R.bool($.did_action) && R.bool((R.cmp(c.f.intval(R.at($.data, "hp")), 0) > 0))))) {
        c.f.laika_tick_blessing(R.slot($, "data"));
        c.f.laika_tick_tax_conditions(R.slot($, "data"));
      }
      if (R.bool((R.bool((R.bool((R.cmp(c.f.intval(R.at($.data, "hp")), 0) > 0)) && R.bool(!R.bool(c.f.laika_has_pending_event($.data))))) && R.bool(!R.bool(R.lookup(R.lookup($.data, "clbpara", true), "dialogue")))))) {
        c.f.laika_process_item_candidate(R.slot($, "data"));
      }
      if (R.bool((R.bool((R.bool((R.bool($.did_action) && R.bool((R.cmp(c.f.intval(R.at($.data, "hp")), 0) > 0)))) && R.bool(!R.bool(c.f.laika_has_pending_event($.data))))) && R.bool(!R.bool(R.lookup(R.lookup($.data, "clbpara", true), "dialogue")))))) {
        c.f.laika_check_stat_thresholds(R.slot($, "data"));
      }
      if (R.bool((R.bool((R.bool((R.bool($.did_action) && R.bool((R.cmp(c.f.intval(R.at($.data, "hp")), 0) > 0)))) && R.bool(!R.bool(c.f.laika_has_pending_event($.data))))) && R.bool(!R.bool(R.lookup(R.lookup($.data, "clbpara", true), "dialogue")))))) {
        c.f.laika_maybe_offer_blessing(R.slot($, "data"));
      }
      if (R.bool((R.bool((R.cmp(c.f.intval(R.at($.data, "hp")), 0) <= 0)) && R.bool(!R.bool(!R.bool(R.lookup($.state, "tax_condition_death"))))))) {
        R.remove($.state, "tax_condition_death");
        R.modify(R.slot($, "log"), ".", "<span class=\"red\">⟪010388⟫</span><br>");
        c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/state.func.php")), $, true, false);
        c.f.death("event", "", 0, "⟪010389⟫", R.slot($, "data"));
      }
      if (R.bool(!R.bool(c.f.laika_has_pending_event($.data)))) {
        R.child(R.slot($, "state"), "progress_snapshot").value = R.copy(c.f.laika_collect_progress_snapshot($.data));
      }
      c.f.laika_install_dynamic_dialogue(R.slot($, "data"));
      c.f.laika_restore_pending_dialogue(R.slot($, "data"));
      if (R.bool(!R.bool(!R.bool(R.lookup($.data, "name"))))) {
        R.child(R.child(R.temp(c.globals), "laika_live_pdata_cache"), R.at($.data, "name")).value = R.copy($.data);
      }
      return null;
    } finally { R.release($); }
  });
  c.declare("ruleset_game_render_hook", function rule_ruleset_game_render_hook(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data"], [0]);
    try {
      if (R.bool(!R.bool(c.f.laika_has_pending_event($.data)))) {
        return false;
      }
      $.changed = R.copy(c.f.laika_install_dynamic_dialogue(R.slot($, "data")));
      if (R.bool(c.f.laika_restore_pending_dialogue(R.slot($, "data")))) {
        $.changed = true;
      }
      return $.changed;
      return null;
    } finally { R.release($); }
  });
  c.declare("laika_activate_cog", function rule_laika_activate_cog(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data","item_name"], [0]);
    try {
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
      R.alias(R.slot($, "tablepre"), R.slot(c.globals, "tablepre"));
      R.alias(R.slot($, "now"), R.slot(c.globals, "now"));
      c.f.laika_init_state(R.slot($, "data"));
      $.cfg = R.copy(c.f.laika_get_config("cog"));
      if (R.bool(!R.bool(R.lookup(R.lookup($.cfg, "trigger_items", true), $.item_name)))) {
        return false;
      }
      R.alias(R.slot($, "state"), R.child(R.child(R.slot($, "data"), "clbpara"), "laika"));
      if (R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.state, "cog", true), "active"))))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"grey\">⟪010390⟫</span><br>");
        return false;
      }
      $.trigger = R.copy(R.at(R.at($.cfg, "trigger_items"), $.item_name));
      $.team_key = R.copy((R.bool(!R.bool(!R.bool(R.lookup($.data, "teamID")))) ? R.at($.data, "teamID") : ""));
      $.member_pids = R.list([R.copy(c.f.intval(R.at($.data, "pid")))]);
      $.member_rows = R.record();
      if (R.bool((R.bool((R.bool((R.bool(!R.eq($.team_key, "", true)) && R.bool(($.db != null)))) && R.bool(($.tablepre != null)))) && R.bool(c.f.method_exists($.db, "query"))))) {
        $.safe_team = R.copy(c.f.gstrfilter($.team_key));
        $.result = R.copy($.db.query(("SELECT pid,clbpara FROM " + R.str($.tablepre) + "players WHERE teamID='" + R.str($.safe_team) + "' AND type=0")));
        _loop27: while (R.bool(($.row = R.copy($.db.fetch_array($.result))))) {
          c.tick();
          $.member_pid = R.copy(c.f.intval(R.at($.row, "pid")));
          if (R.bool(R.eq($.member_pid, c.f.intval(R.at($.data, "pid"))))) {
            continue _loop27;
          }
          $.member_clbpara = R.copy(c.f.get_clbpara(R.at($.row, "clbpara")));
          if (R.bool(!R.bool(!R.bool(R.lookup(R.lookup(R.lookup($.member_clbpara, "laika", true), "cog", true), "active"))))) {
            continue _loop27;
          }
          R.child(R.slot($, "member_pids")).value = R.copy($.member_pid);
          R.child(R.slot($, "member_rows")).value = R.dict(["pid", R.copy($.member_pid), "clbpara", R.copy($.member_clbpara)]);
        }
      }
      $.member_pids = R.copy(c.f.array_values(c.f.array_unique($.member_pids)));
      c.f.sort(R.slot($, "member_pids"), c.constant("SORT_NUMERIC"));
      $.max_scale_members = R.copy((R.bool((R.lookup($.cfg, "team_scale_max_members") != null)) ? c.f.max(1, c.f.intval(R.at($.cfg, "team_scale_max_members"))) : 4));
      $.scale_per_extra = R.copy((R.bool((R.lookup($.cfg, "team_scale_per_extra_member") != null)) ? c.f.floatval(R.at($.cfg, "team_scale_per_extra_member")) : 0.5));
      $.effective_members = R.copy(c.f.min($.max_scale_members, c.f.max(1, c.f.count($.member_pids))));
      $.scaled_budget = R.copy(c.f.intval(c.f.round((R.num(c.f.intval(R.at($.trigger, "budget"))) * R.num(R.add(1, (R.num($.scale_per_extra) * R.num((R.num($.effective_members) - R.num(1))))))))));
      $.cog_time = R.copy((R.bool(($.now != null)) ? c.f.intval($.now) : c.f.time()));
      R.child(R.slot($, "state"), "cog").value = R.dict([
        "active", 1,
        "cog_id", (R.str((R.str((R.str((R.str(c.f.intval(R.at($.data, "pid"))) + R.str("-"))) + R.str($.cog_time))) + R.str("-"))) + R.str(c.f.rand(1000, 9999))),
        "route", R.copy(R.at($.trigger, "route")),
        "route_name", R.copy(R.at($.trigger, "name")),
        "budget", R.copy(c.f.max(1, $.scaled_budget)),
        "progress", 0,
        "applied_progress", 0,
        "stage", 0,
        "team_key", R.copy($.team_key),
        "member_pids", R.copy($.member_pids),
        "trigger_item", R.copy($.item_name),
        "checkpoints", R.record()
      ]);
      if (R.bool((R.bool(($.db != null)) && R.bool(($.tablepre != null))))) {
        const _loop28Source = $.member_rows;
        _loop28: for (const _loop28Key of R.keys(_loop28Source)) {
          c.tick();
          $.member = R.copy(_loop28Source[_loop28Key]);
          $.member_clbpara = R.copy(R.at($.member, "clbpara"));
          if (R.bool((R.bool(!R.bool(R.lookup($.member_clbpara, "laika"))) || R.bool(!R.bool(c.f.is_array(R.at($.member_clbpara, "laika"))))))) {
            R.child(R.slot($, "member_clbpara"), "laika").value = R.record();
          }
          R.child(R.child(R.slot($, "member_clbpara"), "laika"), "cog").value = R.copy(R.at($.state, "cog"));
          R.child(R.slot($, "member_clbpara"), "dialogue").value = "laika_cog_start";
          R.child(R.slot($, "member_clbpara"), "noskip_dialogue").value = 1;
          $.db.array_update((R.str($.tablepre) + "players"), R.dict(["clbpara", R.copy(c.f.json_encode($.member_clbpara, c.constant("JSON_UNESCAPED_UNICODE")))]), (R.str((R.str("pid='") + R.str(R.at($.member, "pid")))) + R.str("'")));
        }
      }
      c.f.laika_set_dialogue(R.slot($, "data"), "laika_cog_start", true);
      R.modify(R.slot($, "log"), ".", (R.str((R.str((R.str((R.str("<span class=\"red b\">⟪010391⟫") + R.str(c.f.laika_html(R.at($.trigger, "name"))))) + R.str("⟪010392⟫"))) + R.str(R.at(R.at($.state, "cog"), "budget")))) + R.str("⟪026051⟫⟪025703⟫</span><br>")));
      if (R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.cfg, "route_verdicts", true), R.at($.trigger, "route")))))) {
        R.modify(R.slot($, "log"), ".", (R.str((R.str("<span class=\"clan\">⟪010393⟫") + R.str(c.f.laika_html(R.at(R.at($.cfg, "route_verdicts"), R.at($.trigger, "route")))))) + R.str("</span><br>")));
      }
      c.f.laika_install_dynamic_dialogue(R.slot($, "data"));
      return true;
      return null;
    } finally { R.release($); }
  });
  c.declare("laika_inherit_team_cog", function rule_laika_inherit_team_cog(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data"], [0]);
    try {
      R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
      R.alias(R.slot($, "tablepre"), R.slot(c.globals, "tablepre"));
      if (R.bool((R.bool(!R.bool(!R.bool(R.lookup(R.lookup(R.lookup(R.lookup($.data, "clbpara", true), "laika", true), "cog", true), "active")))) || R.bool(!R.bool(R.lookup($.data, "teamID")))))) {
        return null;
      }
      if (R.bool((R.bool((R.bool(!R.bool(($.db != null))) || R.bool(!R.bool(($.tablepre != null))))) || R.bool(!R.bool(c.f.method_exists($.db, "query")))))) {
        return null;
      }
      $.safe_team = R.copy(c.f.gstrfilter(R.at($.data, "teamID")));
      $.result = R.copy($.db.query(("SELECT clbpara FROM " + R.str($.tablepre) + "players WHERE teamID='" + R.str($.safe_team) + "' AND type=0")));
      $.best = R.record();
      _loop29: while (R.bool(($.row = R.copy($.db.fetch_array($.result))))) {
        c.tick();
        $.member_clbpara = R.copy(c.f.get_clbpara(R.at($.row, "clbpara")));
        if (R.bool(!R.bool(R.lookup(R.lookup(R.lookup($.member_clbpara, "laika", true), "cog", true), "active")))) {
          continue _loop29;
        }
        $.candidate = R.copy(R.at(R.at($.member_clbpara, "laika"), "cog"));
        if (R.bool((R.bool(!R.bool(R.lookup($.candidate, "member_pids"))) || R.bool(!R.bool(c.f.in_array(c.f.intval(R.at($.data, "pid")), R.at($.candidate, "member_pids"))))))) {
          continue _loop29;
        }
        if (R.bool((R.bool(!R.bool($.best)) || R.bool((R.cmp(c.f.intval(R.at($.candidate, "progress")), c.f.intval(R.at($.best, "progress"))) > 0))))) {
          $.best = R.copy($.candidate);
        }
      }
      if (R.bool(!R.bool(!R.bool($.best)))) {
        R.child(R.slot($, "best"), "applied_progress").value = R.copy(c.f.intval(R.at($.best, "progress")));
        R.child(R.child(R.child(R.slot($, "data"), "clbpara"), "laika"), "cog").value = R.copy($.best);
        c.f.laika_set_dialogue(R.slot($, "data"), "laika_cog_start", true);
      }
      return null;
    } finally { R.release($); }
  });
  c.declare("laika_advance_cog_progress", function rule_laika_advance_cog_progress(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data"], [0]);
    try {
      R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
      R.alias(R.slot($, "tablepre"), R.slot(c.globals, "tablepre"));
      R.alias(R.slot($, "cog"), R.child(R.child(R.child(R.slot($, "data"), "clbpara"), "laika"), "cog"));
      $.current = R.copy((R.bool((R.lookup($.cog, "progress") != null)) ? c.f.intval(R.at($.cog, "progress")) : 0));
      $.checkpoints = R.copy((R.bool((R.bool(!R.bool(!R.bool(R.lookup($.cog, "checkpoints")))) && R.bool(c.f.is_array(R.at($.cog, "checkpoints"))))) ? R.at($.cog, "checkpoints") : R.record()));
      $.member_pids = R.copy((R.bool(!R.bool(!R.bool(R.lookup($.cog, "member_pids")))) ? c.f.array_map("intval", R.at($.cog, "member_pids")) : R.list([R.copy(c.f.intval(R.at($.data, "pid")))])));
      $.member_pids = R.copy(c.f.array_values(c.f.array_unique(c.f.array_filter($.member_pids))));
      if (R.bool((R.bool((R.bool((R.bool((R.cmp(c.f.count($.member_pids), 1) <= 0)) || R.bool(!R.bool(($.db != null))))) || R.bool(!R.bool(($.tablepre != null))))) || R.bool(!R.bool(c.f.method_exists($.db, "query")))))) {
        R.child(R.slot($, "cog"), "progress").value = R.add($.current, 1);
        return R.at($.cog, "progress");
      }
      $.pid_list = R.copy(c.f.implode(",", $.member_pids));
      $.result = R.copy($.db.query(("SELECT pid,clbpara FROM " + R.str($.tablepre) + "players WHERE pid IN (" + R.str($.pid_list) + ") AND type=0")));
      $.members = R.record();
      $.max_progress = R.copy($.current);
      _loop30: while (R.bool(($.row = R.copy($.db.fetch_array($.result))))) {
        c.tick();
        $.member_clbpara = R.copy(c.f.get_clbpara(R.at($.row, "clbpara")));
        if (R.bool((R.bool(!R.bool(!R.bool(R.lookup(R.lookup(R.lookup($.member_clbpara, "laika", true), "cog", true), "active")))) && R.bool(c.f.laika_is_same_cog(R.at(R.at($.member_clbpara, "laika"), "cog"), $.cog))))) {
          $.max_progress = R.copy(c.f.max($.max_progress, c.f.intval(R.at(R.at(R.at($.member_clbpara, "laika"), "cog"), "progress"))));
          if (R.bool((R.bool(!R.bool(!R.bool(R.lookup(R.lookup(R.lookup($.member_clbpara, "laika", true), "cog", true), "checkpoints")))) && R.bool(c.f.is_array(R.at(R.at(R.at($.member_clbpara, "laika"), "cog"), "checkpoints")))))) {
            $.checkpoints = R.copy(c.f.array_merge($.checkpoints, R.at(R.at(R.at($.member_clbpara, "laika"), "cog"), "checkpoints")));
          }
        }
        R.child(R.slot($, "members")).value = R.dict(["pid", R.copy(c.f.intval(R.at($.row, "pid"))), "clbpara", R.copy($.member_clbpara)]);
      }
      $.new_progress = R.add($.max_progress, 1);
      R.child(R.slot($, "cog"), "progress").value = R.copy($.new_progress);
      R.child(R.slot($, "cog"), "checkpoints").value = R.copy($.checkpoints);
      const _loop31Source = $.members;
      _loop31: for (const _loop31Key of R.keys(_loop31Source)) {
        c.tick();
        $.member = R.copy(_loop31Source[_loop31Key]);
        if (R.bool(R.eq(R.at($.member, "pid"), c.f.intval(R.at($.data, "pid"))))) {
          continue _loop31;
        }
        $.member_clbpara = R.copy(R.at($.member, "clbpara"));
        if (R.bool((R.bool(!R.bool(R.lookup($.member_clbpara, "laika"))) || R.bool(!R.bool(c.f.is_array(R.at($.member_clbpara, "laika"))))))) {
          R.child(R.slot($, "member_clbpara"), "laika").value = R.record();
        }
        if (R.bool(!R.bool(R.lookup(R.lookup(R.lookup($.member_clbpara, "laika", true), "cog", true), "active")))) {
          R.child(R.child(R.slot($, "member_clbpara"), "laika"), "cog").value = R.copy($.cog);
          R.child(R.child(R.child(R.slot($, "member_clbpara"), "laika"), "cog"), "applied_progress").value = R.copy($.new_progress);
          R.child(R.slot($, "member_clbpara"), "dialogue").value = "laika_cog_start";
          R.child(R.slot($, "member_clbpara"), "noskip_dialogue").value = 1;
        } else if (R.bool(c.f.laika_is_same_cog(R.at(R.at($.member_clbpara, "laika"), "cog"), $.cog))) {
          R.child(R.child(R.child(R.slot($, "member_clbpara"), "laika"), "cog"), "progress").value = R.copy($.new_progress);
          R.child(R.child(R.child(R.slot($, "member_clbpara"), "laika"), "cog"), "checkpoints").value = R.copy($.checkpoints);
        } else {
          continue _loop31;
        }
        $.db.array_update((R.str($.tablepre) + "players"), R.dict(["clbpara", R.copy(c.f.json_encode($.member_clbpara, c.constant("JSON_UNESCAPED_UNICODE")))]), (R.str((R.str("pid='") + R.str(R.at($.member, "pid")))) + R.str("'")));
      }
      return $.new_progress;
      return null;
    } finally { R.release($); }
  });
  c.declare("laika_rebate_cog_progress", function rule_laika_rebate_cog_progress(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data","rebate","reason_text","checkpoint_key"], [0]);
    if (_args.length <= 2) $.reason_text = "";
    if (_args.length <= 3) $.checkpoint_key = "";
    try {
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
      R.alias(R.slot($, "tablepre"), R.slot(c.globals, "tablepre"));
      if (R.bool(!R.bool(R.lookup(R.lookup(R.lookup(R.lookup($.data, "clbpara", true), "laika", true), "cog", true), "active")))) {
        return false;
      }
      $.rebate = R.copy(c.f.max(0, c.f.intval($.rebate)));
      if (R.bool((R.cmp($.rebate, 0) <= 0))) {
        return false;
      }
      R.alias(R.slot($, "cog"), R.child(R.child(R.child(R.slot($, "data"), "clbpara"), "laika"), "cog"));
      if (R.bool((R.bool(!R.bool(R.lookup($.cog, "checkpoints"))) || R.bool(!R.bool(c.f.is_array(R.at($.cog, "checkpoints"))))))) {
        R.child(R.slot($, "cog"), "checkpoints").value = R.record();
      }
      if (R.bool((R.bool(!R.eq($.checkpoint_key, "", true)) && R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.cog, "checkpoints", true), $.checkpoint_key))))))) {
        return false;
      }
      $.current = R.copy((R.bool((R.lookup($.cog, "progress") != null)) ? c.f.intval(R.at($.cog, "progress")) : 0));
      $.checkpoints = R.copy(R.at($.cog, "checkpoints"));
      $.member_pids = R.copy((R.bool(!R.bool(!R.bool(R.lookup($.cog, "member_pids")))) ? c.f.array_map("intval", R.at($.cog, "member_pids")) : R.list([R.copy(c.f.intval(R.at($.data, "pid")))])));
      $.member_pids = R.copy(c.f.array_values(c.f.array_unique(c.f.array_filter($.member_pids))));
      $.members = R.record();
      if (R.bool((R.bool((R.bool((R.bool((R.cmp(c.f.count($.member_pids), 1) > 0)) && R.bool(($.db != null)))) && R.bool(($.tablepre != null)))) && R.bool(c.f.method_exists($.db, "query"))))) {
        $.pid_list = R.copy(c.f.implode(",", $.member_pids));
        $.result = R.copy($.db.query(("SELECT pid,clbpara FROM " + R.str($.tablepre) + "players WHERE pid IN (" + R.str($.pid_list) + ") AND type=0")));
        _loop32: while (R.bool(($.row = R.copy($.db.fetch_array($.result))))) {
          c.tick();
          $.member_clbpara = R.copy(c.f.get_clbpara(R.at($.row, "clbpara")));
          if (R.bool((R.bool(!R.bool(!R.bool(R.lookup(R.lookup(R.lookup($.member_clbpara, "laika", true), "cog", true), "active")))) && R.bool(c.f.laika_is_same_cog(R.at(R.at($.member_clbpara, "laika"), "cog"), $.cog))))) {
            $.current = R.copy(c.f.max($.current, c.f.intval(R.at(R.at(R.at($.member_clbpara, "laika"), "cog"), "progress"))));
            if (R.bool((R.bool(!R.bool(!R.bool(R.lookup(R.lookup(R.lookup($.member_clbpara, "laika", true), "cog", true), "checkpoints")))) && R.bool(c.f.is_array(R.at(R.at(R.at($.member_clbpara, "laika"), "cog"), "checkpoints")))))) {
              $.checkpoints = R.copy(c.f.array_merge($.checkpoints, R.at(R.at(R.at($.member_clbpara, "laika"), "cog"), "checkpoints")));
            }
          }
          R.child(R.slot($, "members")).value = R.dict(["pid", R.copy(c.f.intval(R.at($.row, "pid"))), "clbpara", R.copy($.member_clbpara)]);
        }
        if (R.bool((R.bool(!R.eq($.checkpoint_key, "", true)) && R.bool(!R.bool(!R.bool(R.lookup($.checkpoints, $.checkpoint_key))))))) {
          R.child(R.slot($, "cog"), "checkpoints").value = R.copy($.checkpoints);
          return false;
        }
      }
      if (R.bool(!R.eq($.checkpoint_key, "", true))) {
        R.child(R.slot($, "checkpoints"), $.checkpoint_key).value = 1;
      }
      $.new_progress = R.copy(c.f.max(0, (R.num($.current) - R.num($.rebate))));
      $.budget = R.copy(c.f.max(1, c.f.intval(R.at($.cog, "budget"))));
      $.new_stage = R.copy(c.f.laika_get_cog_stage($.new_progress, $.budget));
      R.child(R.slot($, "cog"), "progress").value = R.copy($.new_progress);
      R.child(R.slot($, "cog"), "applied_progress").value = R.copy($.new_progress);
      R.child(R.slot($, "cog"), "stage").value = R.copy($.new_stage);
      R.child(R.slot($, "cog"), "checkpoints").value = R.copy($.checkpoints);
      const _loop33Source = $.members;
      _loop33: for (const _loop33Key of R.keys(_loop33Source)) {
        c.tick();
        $.member = R.copy(_loop33Source[_loop33Key]);
        if (R.bool(R.eq(R.at($.member, "pid"), c.f.intval(R.at($.data, "pid"))))) {
          continue _loop33;
        }
        $.member_clbpara = R.copy(R.at($.member, "clbpara"));
        if (R.bool((R.bool(!R.bool(!R.bool(R.lookup(R.lookup(R.lookup($.member_clbpara, "laika", true), "cog", true), "active")))) && R.bool(c.f.laika_is_same_cog(R.at(R.at($.member_clbpara, "laika"), "cog"), $.cog))))) {
          R.child(R.child(R.child(R.slot($, "member_clbpara"), "laika"), "cog"), "progress").value = R.copy($.new_progress);
          R.child(R.child(R.child(R.slot($, "member_clbpara"), "laika"), "cog"), "applied_progress").value = R.copy($.new_progress);
          R.child(R.child(R.child(R.slot($, "member_clbpara"), "laika"), "cog"), "stage").value = R.copy($.new_stage);
          R.child(R.child(R.child(R.slot($, "member_clbpara"), "laika"), "cog"), "checkpoints").value = R.copy($.checkpoints);
          $.db.array_update((R.str($.tablepre) + "players"), R.dict(["clbpara", R.copy(c.f.json_encode($.member_clbpara, c.constant("JSON_UNESCAPED_UNICODE")))]), (R.str((R.str("pid='") + R.str(R.at($.member, "pid")))) + R.str("'")));
        }
      }
      if (R.bool(!R.eq($.reason_text, "", true))) {
        R.modify(R.slot($, "log"), ".", (R.str((R.str((R.str((R.str((R.str((R.str("<span class=\"lime\">⟪010394⟫") + R.str(c.f.laika_html($.reason_text)))) + R.str("⟪010395⟫ "))) + R.str($.new_progress))) + R.str(" / "))) + R.str($.budget))) + R.str("⟪025703⟫</span><br>")));
      }
      return true;
      return null;
    } finally { R.release($); }
  });
  c.declare("laika_try_cog_checkpoint", function rule_laika_try_cog_checkpoint(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data","expected_route","checkpoint_key","rebate","label"], [0]);
    try {
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      if (R.bool(!R.bool(R.lookup(R.lookup(R.lookup(R.lookup($.data, "clbpara", true), "laika", true), "cog", true), "active")))) {
        return false;
      }
      $.route = R.copy((R.bool((R.lookup(R.lookup(R.lookup(R.lookup($.data, "clbpara", true), "laika", true), "cog", true), "route") != null)) ? R.at(R.at(R.at(R.at($.data, "clbpara"), "laika"), "cog"), "route") : ""));
      if (R.bool(!R.eq($.route, $.expected_route, true))) {
        return false;
      }
      $.ok = R.copy(c.f.laika_rebate_cog_progress(R.slot($, "data"), $.rebate, (R.str((R.str((R.str($.label) + R.str("⟪010396⟫"))) + R.str(c.f.intval($.rebate)))) + R.str("）")), $.checkpoint_key));
      if (R.bool($.ok)) {
        $.cog_cfg = R.copy(c.f.laika_get_config("cog"));
        if (R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.cog_cfg, "anneal_verdicts", true), $.expected_route))))) {
          R.modify(R.slot($, "log"), ".", (R.str((R.str("<span class=\"clan\">⟪010393⟫") + R.str(c.f.laika_html(R.at(R.at($.cog_cfg, "anneal_verdicts"), $.expected_route))))) + R.str("</span><br>")));
        }
      }
      return $.ok;
      return null;
    } finally { R.release($); }
  });
  c.declare("laika_is_same_cog", function rule_laika_is_same_cog(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["left","right"]);
    if (R.bool((R.bool(!R.bool(!R.bool(R.lookup($.left, "cog_id")))) && R.bool(!R.bool(!R.bool(R.lookup($.right, "cog_id"))))))) {
      return R.eq(R.at($.left, "cog_id"), R.at($.right, "cog_id"), true);
    }
    return (R.bool((R.bool((R.bool(!R.bool(!R.bool(R.lookup($.left, "trigger_item")))) && R.bool(!R.bool(!R.bool(R.lookup($.right, "trigger_item")))))) && R.bool(R.eq(R.at($.left, "trigger_item"), R.at($.right, "trigger_item"), true)))) && R.bool(R.eq(c.f.intval(R.at($.left, "budget")), c.f.intval(R.at($.right, "budget")), true)));
    return null;
  });
  c.declare("laika_get_cog_stage", function rule_laika_get_cog_stage(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["progress","budget"]);
    if (R.bool((R.cmp(c.f.intval($.progress), 0) <= 0))) {
      return 0;
    }
    $.cfg = R.copy(c.f.laika_get_config("cog"));
    $.percent = R.copy((R.bool((R.cmp($.budget, 0) > 0)) ? R.arithmetic((R.num($.progress) * R.num(100)), "/", $.budget) : 100));
    $.stage = 0;
    const _loop34Source = R.at($.cfg, "stage_percentages");
    _loop34: for (const _loop34Key of R.keys(_loop34Source)) {
      c.tick();
      $.candidate = _loop34Key;
      $.required = R.copy(_loop34Source[_loop34Key]);
      if (R.bool((R.cmp($.percent, $.required) >= 0))) {
        $.stage = R.copy(c.f.intval($.candidate));
      }
    }
    return $.stage;
    return null;
  });
  c.declare("laika_apply_cog_single_step", function rule_laika_apply_cog_single_step(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data","step"], [0]);
    try {
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      $.cfg = R.copy(c.f.laika_get_config("cog"));
      R.alias(R.slot($, "cog"), R.child(R.child(R.child(R.slot($, "data"), "clbpara"), "laika"), "cog"));
      $.budget = R.copy(c.f.max(1, c.f.intval(R.at($.cog, "budget"))));
      $.old_stage = R.copy((R.bool((R.lookup($.cog, "stage") != null)) ? c.f.intval(R.at($.cog, "stage")) : 0));
      $.step = R.copy(c.f.max(1, c.f.intval($.step)));
      $.stage = R.copy(c.f.laika_get_cog_stage($.step, $.budget));
      $.eroded = R.record();
      if (R.bool((R.bool((R.cmp($.stage, 0) > 0)) && R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.cfg, "effects", true), $.stage))))))) {
        c.f.laika_apply_cog_effect(R.slot($, "data"), R.at(R.at($.cfg, "effects"), $.stage), R.slot($, "eroded"));
      }
      if (R.bool((R.cmp(c.f.intval(R.at($.data, "hp")), 0) > 0))) {
        R.child(R.slot($, "cog"), "stage").value = R.copy($.stage);
        if (R.bool((R.bool((R.cmp($.stage, $.old_stage) > 0)) && R.bool((R.lookup(R.lookup($.cfg, "stage_text", true), $.stage) != null))))) {
          R.modify(R.slot($, "log"), ".", (R.str((R.str("<span class=\"red\">") + R.str(c.f.laika_html(R.at(R.at($.cfg, "stage_text"), $.stage))))) + R.str("</span><br>")));
        } else if (R.bool(R.eq(R.arithmetic($.step, "%", 10), 0))) {
          R.modify(R.slot($, "log"), ".", (R.str((R.str((R.str((R.str("<span class=\"grey\">⟪010397⟫") + R.str($.step))) + R.str(" / "))) + R.str($.budget))) + R.str("⟪025703⟫</span><br>")));
        }
        if (R.bool((R.bool((R.cmp($.stage, 2) >= 0)) && R.bool(!R.bool(!R.bool($.eroded)))))) {
          R.modify(R.slot($, "log"), ".", (R.str((R.str((R.str((R.str("<span class=\"red\">⟪010398⟫·⟪010399⟫ ") + R.str($.stage))) + R.str("⟪010400⟫"))) + R.str(c.f.implode("、", $.eroded)))) + R.str("⟪026051⟫⟪025703⟫</span><br>")));
        }
      }
      return $.step;
      return null;
    } finally { R.release($); }
  });
  c.declare("laika_apply_cog_range", function rule_laika_apply_cog_range(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data","from","to"], [0]);
    try {
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      if (R.bool((R.cmp($.to, $.from) < 0))) {
        return (R.num(c.f.intval($.from)) - R.num(1));
      }
      $.cfg = R.copy(c.f.laika_get_config("cog"));
      R.alias(R.slot($, "cog"), R.child(R.child(R.child(R.slot($, "data"), "clbpara"), "laika"), "cog"));
      $.budget = R.copy(c.f.max(1, c.f.intval(R.at($.cog, "budget"))));
      $.old_stage = R.copy((R.bool((R.lookup($.cog, "stage") != null)) ? c.f.intval(R.at($.cog, "stage")) : 0));
      $.from = R.copy(c.f.max(1, c.f.intval($.from)));
      $.to = R.copy(c.f.min(c.f.intval($.to), R.add(R.add($.from, $.budget), 100)));
      $.last_step = (R.num($.from) - R.num(1));
      _loop35: for (($.step = R.copy($.from)); R.bool(((R.cmp($.step, $.to) <= 0))); R.increment(R.slot($, "step"), 1, true)) {
        c.tick();
        $.stage = R.copy(c.f.laika_get_cog_stage($.step, $.budget));
        if (R.bool((R.bool((R.cmp($.stage, 0) <= 0)) || R.bool(!R.bool(R.lookup(R.lookup($.cfg, "effects", true), $.stage)))))) {
          continue _loop35;
        }
        c.f.laika_apply_cog_effect(R.slot($, "data"), R.at(R.at($.cfg, "effects"), $.stage));
        $.last_step = R.copy($.step);
        if (R.bool((R.cmp(c.f.intval(R.at($.data, "hp")), 0) <= 0))) {
          break _loop35;
        }
        R.child(R.slot($, "cog"), "stage").value = R.copy($.stage);
      }
      if (R.bool((R.bool((R.cmp(c.f.intval(R.at($.cog, "stage")), $.old_stage) > 0)) && R.bool((R.lookup(R.lookup($.cfg, "stage_text", true), R.at($.cog, "stage")) != null))))) {
        R.modify(R.slot($, "log"), ".", (R.str((R.str("<span class=\"red\">") + R.str(c.f.laika_html(R.at(R.at($.cfg, "stage_text"), R.at($.cog, "stage")))))) + R.str("</span><br>")));
      } else if (R.bool(R.eq(R.arithmetic($.to, "%", 10), 0))) {
        R.modify(R.slot($, "log"), ".", (R.str((R.str((R.str((R.str("<span class=\"grey\">⟪010397⟫") + R.str($.to))) + R.str(" / "))) + R.str($.budget))) + R.str("⟪025703⟫</span><br>")));
      }
      return $.last_step;
      return null;
    } finally { R.release($); }
  });
  c.declare("laika_apply_cog_effect", function rule_laika_apply_cog_effect(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data","effect","eroded"], [0,2]);
    if (_args.length <= 2) $.eroded = null;
    try {
      $.mhp = R.copy(c.f.max(1, c.f.intval(R.at($.data, "mhp"))));
      $.msp = R.copy(c.f.max(1, c.f.intval(R.at($.data, "msp"))));
      $.eroded = R.record();
      if (R.bool(!R.bool(!R.bool(R.lookup($.effect, "hp_loss_percent"))))) {
        R.modify(R.child(R.slot($, "data"), "hp"), "-", c.f.max(1, c.f.intval(c.f.ceil(R.arithmetic((R.num($.mhp) * R.num(R.at($.effect, "hp_loss_percent"))), "/", 100)))));
      }
      if (R.bool(!R.bool(!R.bool(R.lookup($.effect, "sp_loss_percent"))))) {
        R.child(R.slot($, "data"), "sp").value = R.copy(c.f.max(0, (R.num(c.f.intval(R.at($.data, "sp"))) - R.num(c.f.max(1, c.f.intval(c.f.ceil(R.arithmetic((R.num($.msp) * R.num(R.at($.effect, "sp_loss_percent"))), "/", 100))))))));
      }
      if (R.bool(!R.bool(!R.bool(R.lookup($.effect, "att_decay_percent"))))) {
        $.old_att = R.copy(c.f.intval(R.at($.data, "att")));
        R.child(R.slot($, "data"), "att").value = R.copy(c.f.max(1, (R.num($.old_att) - R.num(c.f.max(1, c.f.intval(c.f.ceil(R.arithmetic((R.num(c.f.max(1, $.old_att)) * R.num(R.at($.effect, "att_decay_percent"))), "/", 100))))))));
        if (R.bool((R.cmp($.old_att, R.at($.data, "att")) > 0))) {
          R.child(R.slot($, "eroded")).value = (R.str("⟪010401⟫") + R.str((R.num($.old_att) - R.num(R.at($.data, "att")))));
        }
      }
      if (R.bool(!R.bool(!R.bool(R.lookup($.effect, "def_decay_percent"))))) {
        $.old_def = R.copy(c.f.intval(R.at($.data, "def")));
        R.child(R.slot($, "data"), "def").value = R.copy(c.f.max(1, (R.num($.old_def) - R.num(c.f.max(1, c.f.intval(c.f.ceil(R.arithmetic((R.num(c.f.max(1, $.old_def)) * R.num(R.at($.effect, "def_decay_percent"))), "/", 100))))))));
        if (R.bool((R.cmp($.old_def, R.at($.data, "def")) > 0))) {
          R.child(R.slot($, "eroded")).value = (R.str("⟪010402⟫") + R.str((R.num($.old_def) - R.num(R.at($.data, "def")))));
        }
      }
      if (R.bool(!R.bool(!R.bool(R.lookup($.effect, "max_decay_percent"))))) {
        $.old_mhp = R.copy(c.f.intval(R.at($.data, "mhp")));
        $.old_msp = R.copy(c.f.intval(R.at($.data, "msp")));
        R.child(R.slot($, "data"), "mhp").value = R.copy(c.f.max(1, (R.num($.old_mhp) - R.num(c.f.max(1, c.f.intval(c.f.ceil(R.arithmetic((R.num(c.f.max(1, $.old_mhp)) * R.num(R.at($.effect, "max_decay_percent"))), "/", 100))))))));
        R.child(R.slot($, "data"), "msp").value = R.copy(c.f.max(1, (R.num($.old_msp) - R.num(c.f.max(1, c.f.intval(c.f.ceil(R.arithmetic((R.num(c.f.max(1, $.old_msp)) * R.num(R.at($.effect, "max_decay_percent"))), "/", 100))))))));
        if (R.bool((R.cmp($.old_mhp, R.at($.data, "mhp")) > 0))) {
          R.child(R.slot($, "eroded")).value = (R.str("⟪010403⟫") + R.str((R.num($.old_mhp) - R.num(R.at($.data, "mhp")))));
        }
        if (R.bool((R.cmp($.old_msp, R.at($.data, "msp")) > 0))) {
          R.child(R.slot($, "eroded")).value = (R.str("⟪010404⟫") + R.str((R.num($.old_msp) - R.num(R.at($.data, "msp")))));
        }
        R.child(R.slot($, "data"), "hp").value = R.copy(c.f.min(c.f.intval(R.at($.data, "hp")), c.f.intval(R.at($.data, "mhp"))));
        R.child(R.slot($, "data"), "sp").value = R.copy(c.f.min(c.f.intval(R.at($.data, "sp")), c.f.intval(R.at($.data, "msp"))));
      }
      return null;
    } finally { R.release($); }
  });
  c.declare("laika_process_item_candidate", function rule_laika_process_item_candidate(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data"], [0]);
    try {
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      if (R.bool(!R.bool(R.lookup(R.lookup(R.lookup($.data, "clbpara", true), "laika", true), "item_candidates")))) {
        return false;
      }
      $.candidate = R.copy(c.f.array_shift(R.child(R.child(R.child(R.slot($, "data"), "clbpara"), "laika"), "item_candidates")));
      $.after_count = R.copy(c.f.laika_count_inventory_item($.data, R.at($.candidate, "name")));
      $.gained = (R.num($.after_count) - R.num(c.f.intval(R.at($.candidate, "before_count"))));
      if (R.bool((R.cmp($.gained, 0) <= 0))) {
        if (R.bool((R.bool(!R.bool(!R.bool(R.lookup($.data, "itm0")))) && R.bool(R.eq(R.at($.data, "itm0"), R.at($.candidate, "name")))))) {
          c.f.array_unshift(R.child(R.child(R.child(R.slot($, "data"), "clbpara"), "laika"), "item_candidates"), $.candidate);
          return false;
        }
        return false;
      }
      if (R.bool(c.f.laika_has_active_blessing($.data, "axiom_eclipse"))) {
        R.modify(R.slot($, "log"), ".", (R.str((R.str("<span class=\"lime\">⟪010405⟫") + R.str(c.f.laika_html(R.at($.candidate, "name"))))) + R.str("⟪010406⟫</span><br>")));
        return false;
      }
      $.rollback = R.dict(["kind", "item", "item_name", R.copy(R.at($.candidate, "name")), "amount", R.copy(c.f.max(1, $.gained))]);
      return c.f.laika_schedule_tax(R.slot($, "data"), "important_item", (R.str((R.str("⟪010407⟫") + R.str(R.at($.candidate, "name")))) + R.str("”。")), $.rollback, "important");
      return null;
    } finally { R.release($); }
  });
  c.declare("laika_check_stat_thresholds", function rule_laika_check_stat_thresholds(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data"], [0]);
    try {
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      $.cfg = R.copy(c.f.laika_get_config("tax"));
      R.alias(R.slot($, "state"), R.child(R.child(R.slot($, "data"), "clbpara"), "laika"));
      $.eclipse = R.copy(c.f.laika_has_active_blessing($.data, "axiom_eclipse"));
      const _loop36Source = R.at($.cfg, "stat_thresholds");
      _loop36: for (const _loop36Key of R.keys(_loop36Source)) {
        c.tick();
        $.stat = _loop36Key;
        $.thresholds = R.copy(_loop36Source[_loop36Key]);
        $.stat_info = R.copy(c.f.laika_get_threshold_stat($.data, $.stat));
        $.crossed_keys = R.record();
        $.lowest_crossed = null;
        $.highest_crossed = null;
        const _loop37Source = $.thresholds;
        _loop37: for (const _loop37Key of R.keys(_loop37Source)) {
          c.tick();
          $.threshold = R.copy(_loop37Source[_loop37Key]);
          $.tval = R.copy(c.f.intval($.threshold));
          $.key = (R.str((R.str($.stat) + R.str(":"))) + R.str($.tval));
          if (R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.state, "thresholds", true), $.key))))) {
            continue _loop37;
          }
          if (R.bool((R.cmp(R.at($.stat_info, "value"), $.tval) <= 0))) {
            continue _loop37;
          }
          R.child(R.slot($, "crossed_keys")).value = R.copy($.key);
          if (R.bool((R.bool(R.eq($.lowest_crossed, null, true)) || R.bool((R.cmp($.tval, $.lowest_crossed) < 0))))) {
            $.lowest_crossed = R.copy($.tval);
          }
          if (R.bool((R.bool(R.eq($.highest_crossed, null, true)) || R.bool((R.cmp($.tval, $.highest_crossed) > 0))))) {
            $.highest_crossed = R.copy($.tval);
          }
        }
        if (R.bool(!R.bool($.crossed_keys))) {
          continue _loop36;
        }
        if (R.bool($.eclipse)) {
          const _loop38Source = $.crossed_keys;
          _loop38: for (const _loop38Key of R.keys(_loop38Source)) {
            c.tick();
            $.ck = R.copy(_loop38Source[_loop38Key]);
            R.child(R.child(R.slot($, "state"), "thresholds"), $.ck).value = 1;
          }
          R.modify(R.slot($, "log"), ".", (R.str((R.str((R.str((R.str("<span class=\"lime\">⟪010408⟫") + R.str(R.at(R.at($.cfg, "stat_labels"), $.stat)))) + R.str("⟪010409⟫ "))) + R.str($.highest_crossed))) + R.str("⟪025703⟫</span><br>")));
          continue _loop36;
        }
        $.rollback = R.dict([
          "kind", "threshold",
          "key", (R.str((R.str($.stat) + R.str(":"))) + R.str($.highest_crossed)),
          "keys", R.copy($.crossed_keys),
          "stat", R.copy($.stat),
          "field", R.copy(R.at($.stat_info, "field")),
          "threshold", R.copy(c.f.intval($.lowest_crossed))
        ]);
        return c.f.laika_schedule_tax(R.slot($, "data"), "stat_threshold", (R.str((R.str((R.str((R.str("⟪001792⟫") + R.str(R.at(R.at($.cfg, "stat_labels"), $.stat)))) + R.str("⟪010410⟫ "))) + R.str($.highest_crossed))) + R.str("。")), $.rollback, "threshold");
      }
      return false;
      return null;
    } finally { R.release($); }
  });
  c.declare("laika_get_threshold_stat", function rule_laika_get_threshold_stat(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data","stat"]);
    if (R.bool(R.eq($.stat, "mastery"))) {
      $.best_field = "wp";
      $.best = R.copy(c.f.laika_get_best_mastery($.data, R.slot($, "best_field")));
      return R.dict(["value", R.copy($.best), "field", R.copy($.best_field)]);
    }
    if (R.bool(R.eq($.stat, "weapon_power"))) {
      return R.dict(["value", R.copy((R.bool((R.lookup($.data, "wepe") != null)) ? c.f.intval(R.at($.data, "wepe")) : 0)), "field", "wepe"]);
    }
    if (R.bool(R.eq($.stat, "armor_power"))) {
      $.total = R.add(R.add(R.add(c.f.intval((R.bool((R.lookup($.data, "arbe") != null)) ? R.at($.data, "arbe") : 0)), c.f.intval((R.bool((R.lookup($.data, "arhe") != null)) ? R.at($.data, "arhe") : 0))), c.f.intval((R.bool((R.lookup($.data, "arae") != null)) ? R.at($.data, "arae") : 0))), c.f.intval((R.bool((R.lookup($.data, "arfe") != null)) ? R.at($.data, "arfe") : 0)));
      return R.dict(["value", R.copy($.total), "field", "armor_power"]);
    }
    return R.dict(["value", R.copy((R.bool((R.lookup($.data, $.stat) != null)) ? c.f.intval(R.at($.data, $.stat)) : 0)), "field", R.copy($.stat)]);
    return null;
  });
  c.declare("laika_schedule_tax", function rule_laika_schedule_tax(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data","source","description","rollback","severity"], [0]);
    try {
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      c.f.laika_init_state(R.slot($, "data"));
      if (R.bool(c.f.laika_has_pending_event($.data))) {
        return false;
      }
      $.demands = R.copy(c.f.laika_generate_tax_demands($.data, $.severity));
      R.child(R.child(R.child(R.slot($, "data"), "clbpara"), "laika"), "pending").value = R.dict(["type", "tax", "source", R.copy($.source), "description", R.copy($.description), "rollback", R.copy($.rollback), "demands", R.copy($.demands), "demand", R.copy(R.at($.demands, 0))]);
      c.f.laika_set_dialogue(R.slot($, "data"), "laika_tax", true);
      R.modify(R.slot($, "log"), ".", "<span class=\"yellow b\">⟪010411⟫</span><br>");
      c.f.laika_install_dynamic_dialogue(R.slot($, "data"));
      return true;
      return null;
    } finally { R.release($); }
  });
  c.declare("laika_generate_tax_demands", function rule_laika_generate_tax_demands(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data","severity"]);
    $.cfg = R.copy(c.f.laika_get_config("tax"));
    $.rate = R.copy((R.bool((R.lookup(R.lookup($.cfg, "severity_rates", true), $.severity) != null)) ? c.f.intval(R.at(R.at($.cfg, "severity_rates"), $.severity)) : 10));
    $.demands = R.record();
    $.stat_candidates = R.copy(c.f.laika_get_tax_stat_candidates($.data, $.rate));
    if (R.bool(!R.bool(!R.bool($.stat_candidates)))) {
      $.sc = R.copy(R.at($.stat_candidates, c.f.array_rand($.stat_candidates)));
      R.child(R.slot($, "demands")).value = R.dict([
        "type", "stat",
        "field", R.copy(R.at($.sc, "field")),
        "name", R.copy(R.at($.sc, "name")),
        "amount", R.copy(R.at($.sc, "amount")),
        "floor", R.copy(R.at($.sc, "floor")),
        "description", (R.str((R.str((R.str((R.str("⟪010412⟫ ") + R.str(c.f.intval(R.at($.sc, "amount"))))) + R.str(" "))) + R.str(R.at($.sc, "name")))) + R.str("⟪025703⟫")),
        "button", (R.str((R.str((R.str((R.str("⟪010413⟫") + R.str(c.f.intval(R.at($.sc, "amount"))))) + R.str(" "))) + R.str(R.at($.sc, "name")))) + R.str("⟪026051⟫"))
      ]);
    }
    $.item_candidates = R.copy(c.f.laika_get_tax_item_candidates($.data));
    if (R.bool(!R.bool(!R.bool($.item_candidates)))) {
      $.ic = R.copy(R.at($.item_candidates, c.f.array_rand($.item_candidates)));
      R.child(R.slot($, "demands")).value = R.dict([
        "type", "item",
        "slot", R.copy(R.at($.ic, "slot")),
        "name", R.copy(R.at($.ic, "name")),
        "description", (R.str((R.str("⟪010414⟫ ") + R.str(R.at($.ic, "name")))) + R.str("⟪025703⟫")),
        "button", (R.str((R.str("⟪010415⟫") + R.str(R.at($.ic, "name")))) + R.str("⟪026051⟫"))
      ]);
    }
    $.condition_key = R.copy(c.f.array_rand(R.at($.cfg, "conditions")));
    $.condition = R.copy(R.at(R.at($.cfg, "conditions"), $.condition_key));
    $.loss_desc = R.record();
    if (R.bool(!R.bool(!R.bool(R.lookup($.condition, "hp_loss_percent"))))) {
      R.child(R.slot($, "loss_desc")).value = (R.str((R.str("⟪010416⟫") + R.str(R.at($.condition, "hp_loss_percent")))) + R.str("⟪026090⟫"));
    }
    if (R.bool(!R.bool(!R.bool(R.lookup($.condition, "sp_loss_percent"))))) {
      R.child(R.slot($, "loss_desc")).value = (R.str((R.str("⟪010416⟫") + R.str(R.at($.condition, "sp_loss_percent")))) + R.str("⟪026091⟫"));
    }
    R.child(R.slot($, "demands")).value = R.dict([
      "type", "condition",
      "condition_key", R.copy($.condition_key),
      "condition", R.copy($.condition),
      "description", (R.str((R.str((R.str((R.str((R.str((R.str("⟪010418⟫") + R.str(R.at($.condition, "name")))) + R.str("⟪010419⟫"))) + R.str(c.f.intval(R.at($.condition, "actions"))))) + R.str("⟪010420⟫"))) + R.str(c.f.implode("⟪025707⟫", $.loss_desc)))) + R.str("⟪025703⟫")),
      "button", (R.str((R.str((R.str((R.str("⟪010421⟫") + R.str(R.at($.condition, "name")))) + R.str(" · "))) + R.str(c.f.intval(R.at($.condition, "actions"))))) + R.str("⟪010422⟫"))
    ]);
    return $.demands;
    return null;
  });
  c.declare("laika_get_tax_stat_candidates", function rule_laika_get_tax_stat_candidates(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data","rate"]);
    $.cfg = R.copy(c.f.laika_get_config("tax"));
    $.candidates = R.record();
    const _loop39Source = R.at($.cfg, "stat_pool");
    _loop39: for (const _loop39Key of R.keys(_loop39Source)) {
      c.tick();
      $.field = _loop39Key;
      $.info = R.copy(_loop39Source[_loop39Key]);
      if (R.bool((R.bool(!R.bool((R.lookup($.data, $.field) != null))) || R.bool(!R.bool(c.f.is_numeric(R.at($.data, $.field))))))) {
        continue _loop39;
      }
      $.value = R.copy(c.f.intval(R.at($.data, $.field)));
      $.floor = R.copy(c.f.intval(R.at($.info, "floor")));
      if (R.bool((R.cmp($.value, $.floor) <= 0))) {
        continue _loop39;
      }
      $.amount = R.copy(c.f.max(1, c.f.intval(c.f.ceil(R.arithmetic((R.num($.value) * R.num($.rate)), "/", 100)))));
      $.amount = R.copy(c.f.min($.amount, (R.num($.value) - R.num($.floor))));
      if (R.bool((R.cmp($.amount, 0) <= 0))) {
        continue _loop39;
      }
      R.child(R.slot($, "candidates")).value = R.dict(["field", R.copy($.field), "name", R.copy(R.at($.info, "name")), "amount", R.copy($.amount), "floor", R.copy($.floor)]);
    }
    return $.candidates;
    return null;
  });
  c.declare("laika_get_tax_item_candidates", function rule_laika_get_tax_item_candidates(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data"]);
    $.cfg = R.copy(c.f.laika_get_config("tax"));
    $.preferred = R.record();
    _loop40: for (($.i = 1); R.bool(((R.cmp($.i, 6) <= 0))); R.increment(R.slot($, "i"), 1, true)) {
      c.tick();
      $.slot = (R.str("itm") + R.str($.i));
      if (R.bool((R.bool(!R.bool(R.lookup($.data, $.slot))) || R.bool(!R.bool(R.lookup($.data, (R.str("itms") + R.str($.i)))))))) {
        continue _loop40;
      }
      if (R.bool(c.f.in_array(R.at($.data, $.slot), R.at($.cfg, "protected_items"), true))) {
        continue _loop40;
      }
      R.child(R.slot($, "preferred")).value = R.dict(["slot", R.copy($.slot), "name", R.copy(R.at($.data, $.slot))]);
    }
    const _loop41Source = R.list(["wep2", "art"]);
    _loop41: for (const _loop41Key of R.keys(_loop41Source)) {
      c.tick();
      $.slot = R.copy(_loop41Source[_loop41Key]);
      if (R.bool((R.bool(!R.bool(R.lookup($.data, $.slot))) || R.bool(!R.bool(R.lookup($.data, (R.str($.slot) + R.str("s")))))))) {
        continue _loop41;
      }
      if (R.bool(c.f.in_array(R.at($.data, $.slot), R.at($.cfg, "protected_items"), true))) {
        continue _loop41;
      }
      R.child(R.slot($, "preferred")).value = R.dict(["slot", R.copy($.slot), "name", R.copy(R.at($.data, $.slot))]);
    }
    if (R.bool(!R.bool(!R.bool($.preferred)))) {
      return $.preferred;
    }
    $.fallback = R.record();
    const _loop42Source = R.list(["wep", "arb", "arh", "ara", "arf"]);
    _loop42: for (const _loop42Key of R.keys(_loop42Source)) {
      c.tick();
      $.slot = R.copy(_loop42Source[_loop42Key]);
      if (R.bool((R.bool(!R.bool(R.lookup($.data, $.slot))) || R.bool(!R.bool(R.lookup($.data, (R.str($.slot) + R.str("s")))))))) {
        continue _loop42;
      }
      if (R.bool(c.f.in_array(R.at($.data, $.slot), R.at($.cfg, "protected_items"), true))) {
        continue _loop42;
      }
      R.child(R.slot($, "fallback")).value = R.dict(["slot", R.copy($.slot), "name", R.copy(R.at($.data, $.slot))]);
    }
    return $.fallback;
    return null;
  });
  c.declare("laika_resolve_tax", function rule_laika_resolve_tax(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data","choice"], [0]);
    try {
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      if (R.bool((R.bool(!R.bool(R.lookup(R.lookup(R.lookup(R.lookup($.data, "clbpara", true), "laika", true), "pending", true), "type"))) || R.bool(!R.eq(R.at(R.at(R.at(R.at($.data, "clbpara"), "laika"), "pending"), "type"), "tax"))))) {
        return false;
      }
      $.pending = R.copy(R.at(R.at(R.at($.data, "clbpara"), "laika"), "pending"));
      $.demands = R.copy(c.f.laika_get_pending_tax_demands($.pending));
      $.refuse_idx = R.copy(c.f.count($.demands));
      $.paid = false;
      if (R.bool((R.bool((R.bool((R.cmp($.choice, 0) >= 0)) && R.bool((R.cmp($.choice, $.refuse_idx) < 0)))) && R.bool((R.lookup($.demands, $.choice) != null))))) {
        $.paid = R.copy(c.f.laika_apply_tax_demand(R.slot($, "data"), R.at($.demands, $.choice)));
        if (R.bool($.paid)) {
          if (R.bool(R.eq(R.at(R.at($.pending, "rollback"), "kind"), "threshold"))) {
            $.keys = R.copy((R.bool((R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.pending, "rollback", true), "keys")))) && R.bool(c.f.is_array(R.at(R.at($.pending, "rollback"), "keys"))))) ? R.at(R.at($.pending, "rollback"), "keys") : R.list([R.copy(R.at(R.at($.pending, "rollback"), "key"))])));
            const _loop43Source = $.keys;
            _loop43: for (const _loop43Key of R.keys(_loop43Source)) {
              c.tick();
              $.k = R.copy(_loop43Source[_loop43Key]);
              R.child(R.child(R.child(R.child(R.slot($, "data"), "clbpara"), "laika"), "thresholds"), $.k).value = 1;
            }
          }
          R.child(R.child(R.child(R.child(R.slot($, "data"), "clbpara"), "laika"), "stats"), "tax_paid").value = R.add(c.f.intval(R.at(R.at(R.at(R.at($.data, "clbpara"), "laika"), "stats"), "tax_paid")), 1);
          $.chosen_demand = R.copy(R.at($.demands, $.choice));
          if (R.bool(R.eq(R.at($.chosen_demand, "type"), "stat", true))) {
            if (R.bool(c.f.in_array(R.at($.chosen_demand, "field"), R.list(["mhp", "msp"]), true))) {
              R.modify(R.slot($, "log"), ".", (R.str((R.str((R.str((R.str("<span class=\"lime\">⟪010423⟫ ") + R.str(c.f.intval(R.at($.chosen_demand, "amount"))))) + R.str(" ⟪000340⟫"))) + R.str(c.f.laika_html(R.at($.chosen_demand, "name"))))) + R.str("⟪010424⟫</span><br>")));
            } else {
              R.modify(R.slot($, "log"), ".", (R.str((R.str((R.str((R.str("<span class=\"lime\">⟪010425⟫ ") + R.str(c.f.intval(R.at($.chosen_demand, "amount"))))) + R.str(" ⟪000340⟫"))) + R.str(c.f.laika_html(R.at($.chosen_demand, "name"))))) + R.str("⟪010426⟫</span><br>")));
            }
          } else if (R.bool(R.eq(R.at($.chosen_demand, "type"), "item", true))) {
            R.modify(R.slot($, "log"), ".", (R.str((R.str("<span class=\"lime\">⟪010427⟫") + R.str(c.f.laika_html(R.at($.chosen_demand, "name"))))) + R.str("⟪010428⟫</span><br>")));
          } else if (R.bool(R.eq(R.at($.chosen_demand, "type"), "condition", true))) {
            $.cname = R.copy((R.bool((R.lookup(R.lookup($.chosen_demand, "condition", true), "name") != null)) ? R.at(R.at($.chosen_demand, "condition"), "name") : "⟪010429⟫"));
            $.cacts = R.copy((R.bool((R.lookup(R.lookup($.chosen_demand, "condition", true), "actions") != null)) ? c.f.intval(R.at(R.at($.chosen_demand, "condition"), "actions")) : 0));
            R.modify(R.slot($, "log"), ".", (R.str((R.str((R.str((R.str("<span class=\"lime\">⟪010430⟫") + R.str(c.f.laika_html($.cname)))) + R.str("⟪010431⟫ "))) + R.str($.cacts))) + R.str(" ⟪010432⟫</span><br>")));
          } else {
            R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪010433⟫</span><br>");
          }
        } else {
          R.modify(R.slot($, "log"), ".", "<span class=\"red\">⟪010434⟫</span><br>");
        }
      }
      if (R.bool(!R.bool($.paid))) {
        c.f.laika_rollback_progress(R.slot($, "data"), R.at($.pending, "rollback"));
        R.child(R.child(R.child(R.child(R.slot($, "data"), "clbpara"), "laika"), "stats"), "tax_refused").value = R.add(c.f.intval(R.at(R.at(R.at(R.at($.data, "clbpara"), "laika"), "stats"), "tax_refused")), 1);
        $.seed = R.add(c.f.intval(R.at(R.at(R.at($.data, "clbpara"), "laika"), "actions")), c.f.intval(R.at(R.at(R.at(R.at($.data, "clbpara"), "laika"), "stats"), "tax_refused")));
        $.refuse_msg = R.copy(c.f.laika_pick_copy("tax_refuse_log", $.seed, "⟪010435⟫"));
        R.modify(R.slot($, "log"), ".", (R.str((R.str("<span class=\"red\">") + R.str(c.f.laika_html($.refuse_msg)))) + R.str("</span><br>")));
      }
      R.remove(R.at(R.at($.data, "clbpara"), "laika"), "pending");
      c.f.laika_clear_dialogue(R.slot($, "data"));
      return $.paid;
      return null;
    } finally { R.release($); }
  });
  c.declare("laika_apply_tax_demand", function rule_laika_apply_tax_demand(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data","demand"], [0]);
    try {
      if (R.bool(R.eq(R.at($.demand, "type"), "stat"))) {
        $.field = R.copy(R.at($.demand, "field"));
        if (R.bool((R.bool(!R.bool((R.lookup($.data, $.field) != null))) || R.bool((R.cmp((R.num(c.f.intval(R.at($.data, $.field))) - R.num(c.f.intval(R.at($.demand, "amount")))), c.f.intval(R.at($.demand, "floor"))) < 0))))) {
          return false;
        }
        R.child(R.slot($, "data"), $.field).value = (R.num(c.f.intval(R.at($.data, $.field))) - R.num(c.f.intval(R.at($.demand, "amount"))));
        if (R.bool(R.eq($.field, "mhp"))) {
          R.child(R.slot($, "data"), "hp").value = R.copy(c.f.min(c.f.intval(R.at($.data, "hp")), c.f.intval(R.at($.data, "mhp"))));
        }
        if (R.bool(R.eq($.field, "msp"))) {
          R.child(R.slot($, "data"), "sp").value = R.copy(c.f.min(c.f.intval(R.at($.data, "sp")), c.f.intval(R.at($.data, "msp"))));
        }
        return true;
      }
      if (R.bool(R.eq(R.at($.demand, "type"), "item"))) {
        $.slot = R.copy(R.at($.demand, "slot"));
        if (R.bool((R.bool(!R.bool(R.lookup($.data, $.slot))) || R.bool(!R.eq(R.at($.data, $.slot), R.at($.demand, "name")))))) {
          return false;
        }
        c.f.laika_destroy_slot(R.slot($, "data"), $.slot);
        return true;
      }
      if (R.bool(R.eq(R.at($.demand, "type"), "condition"))) {
        $.condition = R.copy(R.at($.demand, "condition"));
        R.child(R.slot($, "condition"), "key").value = R.copy(R.at($.demand, "condition_key"));
        R.child(R.child(R.child(R.child(R.slot($, "data"), "clbpara"), "laika"), "tax_conditions")).value = R.copy($.condition);
        return true;
      }
      return false;
      return null;
    } finally { R.release($); }
  });
  c.declare("laika_rollback_armor_power", function rule_laika_rollback_armor_power(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data","limit"], [0]);
    try {
      $.slots = R.list(["arbe", "arhe", "arae", "arfe"]);
      $.total = 0;
      const _loop44Source = $.slots;
      _loop44: for (const _loop44Key of R.keys(_loop44Source)) {
        c.tick();
        $.ef = R.copy(_loop44Source[_loop44Key]);
        R.modify(R.slot($, "total"), "+", (R.bool((R.lookup($.data, $.ef) != null)) ? c.f.max(0, c.f.intval(R.at($.data, $.ef))) : 0));
      }
      $.excess = (R.num($.total) - R.num(c.f.max(0, c.f.intval($.limit))));
      _loop45: while (R.bool((R.cmp($.excess, 0) > 0))) {
        c.tick();
        $.best_slot = "";
        $.best_val = 1;
        const _loop46Source = $.slots;
        _loop46: for (const _loop46Key of R.keys(_loop46Source)) {
          c.tick();
          $.ef = R.copy(_loop46Source[_loop46Key]);
          $.v = R.copy((R.bool((R.lookup($.data, $.ef) != null)) ? c.f.intval(R.at($.data, $.ef)) : 0));
          if (R.bool((R.cmp($.v, $.best_val) > 0))) {
            $.best_val = R.copy($.v);
            $.best_slot = R.copy($.ef);
          }
        }
        if (R.bool(R.eq($.best_slot, "", true))) {
          break _loop45;
        }
        $.cut = R.copy(c.f.min($.excess, (R.num($.best_val) - R.num(1))));
        R.child(R.slot($, "data"), $.best_slot).value = (R.num($.best_val) - R.num($.cut));
        R.modify(R.slot($, "excess"), "-", $.cut);
      }
      return null;
    } finally { R.release($); }
  });
  c.declare("laika_rollback_progress", function rule_laika_rollback_progress(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data","rollback"], [0]);
    try {
      R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
      R.alias(R.slot($, "tablepre"), R.slot(c.globals, "tablepre"));
      R.alias(R.slot($, "deathnum"), R.slot(c.globals, "deathnum"));
      R.alias(R.slot($, "gamevars"), R.slot(c.globals, "gamevars"));
      if (R.bool(R.eq(R.at($.rollback, "kind"), "npc"))) {
        if (R.bool((R.bool(($.db != null)) && R.bool(($.tablepre != null))))) {
          $.npc_update = R.dict([
            "hp", R.copy(c.f.intval(R.at($.rollback, "mhp"))),
            "sp", R.copy(c.f.intval(R.at($.rollback, "msp"))),
            "rage", R.copy(c.f.intval(R.at($.rollback, "npc_rage"))),
            "state", 0,
            "bid", 0,
            "endtime", 0,
            "deathtime", 0,
            "action", "",
            "clbpara", R.copy(c.f.json_encode(R.at($.rollback, "npc_clbpara"), c.constant("JSON_UNESCAPED_UNICODE")))
          ]);
          if (R.bool((R.bool(!R.bool(!R.bool(R.lookup($.rollback, "npc_inventory")))) && R.bool(c.f.is_array(R.at($.rollback, "npc_inventory")))))) {
            $.npc_update = R.copy(c.f.array_merge($.npc_update, R.at($.rollback, "npc_inventory")));
          }
          $.db.array_update((R.str($.tablepre) + "players"), $.npc_update, (R.str((R.str("pid='") + R.str(c.f.intval(R.at($.rollback, "npc_pid"))))) + R.str("' AND type<>'0'")));
        }
        if (R.bool(R.eq(c.f.intval(R.at($.rollback, "npc_type")), 15))) {
          if (R.bool(!R.bool(!R.bool(R.lookup($.rollback, "sanmadead_existed"))))) {
            R.child(R.slot($, "gamevars"), "sanmadead").value = R.copy(R.at($.rollback, "sanmadead_before"));
          } else {
            R.remove($.gamevars, "sanmadead");
          }
        }
        if (R.bool(($.deathnum != null))) {
          $.deathnum = R.copy(c.f.max(0, (R.num(c.f.intval($.deathnum)) - R.num(1))));
        }
        if (R.bool(c.f.function_exists("save_gameinfo"))) {
          c.f.save_gameinfo();
        }
        c.f.laika_restore_progress_snapshot(R.slot($, "data"), R.at($.rollback, "progress_snapshot"));
        if (R.bool((R.lookup($.rollback, "npc_tax_points_before") != null))) {
          R.child(R.child(R.child(R.slot($, "data"), "clbpara"), "laika"), "npc_tax_points").value = R.copy(c.f.intval(R.at($.rollback, "npc_tax_points_before")));
        } else if (R.bool((R.lookup($.rollback, "npc_tax_count_before") != null))) {
          R.child(R.child(R.child(R.slot($, "data"), "clbpara"), "laika"), "npc_tax_count").value = R.copy(c.f.intval(R.at($.rollback, "npc_tax_count_before")));
          R.child(R.child(R.child(R.slot($, "data"), "clbpara"), "laika"), "npc_tax_points").value = (R.num(c.f.intval(R.at($.rollback, "npc_tax_count_before"))) * R.num(3));
        }
        return null;
      }
      if (R.bool(R.eq(R.at($.rollback, "kind"), "item"))) {
        c.f.laika_remove_inventory_item(R.slot($, "data"), R.at($.rollback, "item_name"), c.f.intval(R.at($.rollback, "amount")));
        return null;
      }
      if (R.bool(R.eq(R.at($.rollback, "kind"), "threshold"))) {
        $.field = R.copy(R.at($.rollback, "field"));
        if (R.bool(R.eq($.field, "armor_power", true))) {
          c.f.laika_rollback_armor_power(R.slot($, "data"), c.f.intval(R.at($.rollback, "threshold")));
          return null;
        }
        if (R.bool((R.lookup($.data, $.field) != null))) {
          R.child(R.slot($, "data"), $.field).value = R.copy(c.f.min(c.f.intval(R.at($.data, $.field)), c.f.intval(R.at($.rollback, "threshold"))));
        }
        if (R.bool(R.eq($.field, "mhp"))) {
          R.child(R.slot($, "data"), "hp").value = R.copy(c.f.min(c.f.intval(R.at($.data, "hp")), c.f.intval(R.at($.data, "mhp"))));
        }
        if (R.bool(R.eq($.field, "msp"))) {
          R.child(R.slot($, "data"), "sp").value = R.copy(c.f.min(c.f.intval(R.at($.data, "sp")), c.f.intval(R.at($.data, "msp"))));
        }
      }
      return null;
    } finally { R.release($); }
  });
  c.declare("laika_tick_tax_conditions", function rule_laika_tick_tax_conditions(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data"], [0]);
    try {
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      if (R.bool(!R.bool(R.lookup(R.lookup(R.lookup($.data, "clbpara", true), "laika", true), "tax_conditions")))) {
        return null;
      }
      $.remaining_conditions = R.record();
      $.expired_names = R.record();
      $.total_hp_loss = 0;
      $.total_sp_loss = 0;
      const _loop47Source = R.at(R.at(R.at($.data, "clbpara"), "laika"), "tax_conditions");
      _loop47: for (const _loop47Key of R.keys(_loop47Source)) {
        c.tick();
        $.condition = R.copy(_loop47Source[_loop47Key]);
        if (R.bool(!R.bool(!R.bool(R.lookup($.condition, "hp_loss_percent"))))) {
          $.hl = R.copy(c.f.max(1, c.f.intval(c.f.ceil(R.arithmetic((R.num(c.f.max(1, R.at($.data, "mhp"))) * R.num(R.at($.condition, "hp_loss_percent"))), "/", 100)))));
          R.modify(R.child(R.slot($, "data"), "hp"), "-", $.hl);
          R.modify(R.slot($, "total_hp_loss"), "+", $.hl);
        }
        if (R.bool(!R.bool(!R.bool(R.lookup($.condition, "sp_loss_percent"))))) {
          $.sl = R.copy(c.f.max(1, c.f.intval(c.f.ceil(R.arithmetic((R.num(c.f.max(1, R.at($.data, "msp"))) * R.num(R.at($.condition, "sp_loss_percent"))), "/", 100)))));
          $.before_sp = R.copy(c.f.intval(R.at($.data, "sp")));
          R.child(R.slot($, "data"), "sp").value = R.copy(c.f.max(0, (R.num($.before_sp) - R.num($.sl))));
          R.modify(R.slot($, "total_sp_loss"), "+", (R.num($.before_sp) - R.num(c.f.intval(R.at($.data, "sp")))));
        }
        R.child(R.slot($, "condition"), "actions").value = (R.num(c.f.intval(R.at($.condition, "actions"))) - R.num(1));
        if (R.bool((R.cmp(R.at($.condition, "actions"), 0) > 0))) {
          R.child(R.slot($, "remaining_conditions")).value = R.copy($.condition);
        } else if (R.bool(!R.bool(!R.bool(R.lookup($.condition, "name"))))) {
          R.child(R.slot($, "expired_names")).value = R.copy(R.at($.condition, "name"));
        }
      }
      R.child(R.child(R.child(R.slot($, "data"), "clbpara"), "laika"), "tax_conditions").value = R.copy($.remaining_conditions);
      if (R.bool((R.bool((R.cmp($.total_hp_loss, 0) > 0)) || R.bool((R.cmp($.total_sp_loss, 0) > 0))))) {
        $.parts = R.record();
        if (R.bool((R.cmp($.total_hp_loss, 0) > 0))) {
          R.child(R.slot($, "parts")).value = (R.str($.total_hp_loss) + R.str(" ⟪010376⟫"));
        }
        if (R.bool((R.cmp($.total_sp_loss, 0) > 0))) {
          R.child(R.slot($, "parts")).value = (R.str($.total_sp_loss) + R.str(" ⟪007017⟫"));
        }
        R.modify(R.slot($, "log"), ".", (R.str((R.str("<span class=\"grey\">⟪010436⟫ ") + R.str(c.f.implode("、", $.parts)))) + R.str("⟪025703⟫</span><br>")));
      }
      if (R.bool((R.bool(!R.bool(!R.bool($.expired_names))) && R.bool((R.cmp(c.f.intval(R.at($.data, "hp")), 0) > 0))))) {
        R.modify(R.slot($, "log"), ".", (R.str((R.str("<span class=\"lime\">⟪010437⟫") + R.str(c.f.laika_html(c.f.implode("】、【", c.f.array_unique($.expired_names)))))) + R.str("⟪010438⟫</span><br>")));
      }
      if (R.bool((R.cmp(c.f.intval(R.at($.data, "hp")), 0) <= 0))) {
        R.child(R.child(R.child(R.slot($, "data"), "clbpara"), "laika"), "tax_condition_death").value = 1;
      }
      return null;
    } finally { R.release($); }
  });
  c.declare("laika_maybe_offer_blessing", function rule_laika_maybe_offer_blessing(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data"], [0]);
    try {
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      R.alias(R.slot($, "state"), R.child(R.child(R.slot($, "data"), "clbpara"), "laika"));
      if (R.bool((R.bool(!R.bool(!R.bool(R.lookup($.state, "blessing")))) || R.bool((R.cmp(c.f.intval(R.at($.state, "actions")), c.f.intval(R.at($.state, "next_blessing"))) < 0))))) {
        return false;
      }
      $.offers = R.copy(c.f.laika_generate_blessing_offers());
      if (R.bool(!R.bool($.offers))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"red\">⟪010439⟫</span><br>");
        return false;
      }
      $.duration = R.copy(c.f.laika_generate_blessing_duration());
      R.child(R.slot($, "state"), "pending").value = R.dict(["type", "blessing", "offers", R.copy($.offers), "duration", R.copy($.duration)]);
      R.child(R.slot($, "state"), "next_blessing").value = R.add(c.f.intval(R.at($.state, "actions")), c.f.laika_generate_blessing_interval());
      c.f.laika_set_dialogue(R.slot($, "data"), "laika_blessing", true);
      R.modify(R.slot($, "log"), ".", "<span class=\"lime b\">⟪010259⟫</span><br>");
      c.f.laika_install_dynamic_dialogue(R.slot($, "data"));
      return true;
      return null;
    } finally { R.release($); }
  });
  c.declare("laika_resolve_blessing", function rule_laika_resolve_blessing(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data","choice"], [0]);
    try {
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      if (R.bool((R.bool(!R.bool(R.lookup(R.lookup(R.lookup(R.lookup($.data, "clbpara", true), "laika", true), "pending", true), "type"))) || R.bool(!R.eq(R.at(R.at(R.at(R.at($.data, "clbpara"), "laika"), "pending"), "type"), "blessing"))))) {
        return false;
      }
      if (R.bool(!R.bool(c.f.laika_restore_pending_blessing(R.slot($, "data"))))) {
        return false;
      }
      R.alias(R.slot($, "state"), R.child(R.child(R.slot($, "data"), "clbpara"), "laika"));
      $.pending = R.copy(R.at($.state, "pending"));
      $.cmap = R.copy(c.f.laika_get_blessing_choice_map($.data));
      $.cfg = R.copy(c.f.laika_get_config("blessing"));
      if (R.bool((R.bool((R.cmp(R.at($.cmap, "reroll_idx"), 0) >= 0)) && R.bool(R.eq($.choice, R.at($.cmap, "reroll_idx"), true))))) {
        if (R.bool((R.cmp(c.f.intval(R.at($.state, "rerolls_left")), 0) <= 0))) {
          return false;
        }
        $.exclude = R.record();
        const _loop48Source = R.at($.pending, "offers");
        _loop48: for (const _loop48Key of R.keys(_loop48Source)) {
          c.tick();
          $.old_offer = R.copy(_loop48Source[_loop48Key]);
          if (R.bool(!R.bool(!R.bool(R.lookup($.old_offer, "id"))))) {
            R.child(R.slot($, "exclude")).value = R.copy(R.at($.old_offer, "id"));
          }
        }
        R.child(R.slot($, "state"), "rerolls_left").value = (R.num(c.f.intval(R.at($.state, "rerolls_left"))) - R.num(1));
        $.new_offers = R.copy(c.f.laika_generate_blessing_offers(true, $.exclude));
        if (R.bool(!R.bool(!R.bool($.new_offers)))) {
          R.child(R.child(R.slot($, "state"), "pending"), "offers").value = R.copy($.new_offers);
          R.child(R.child(R.slot($, "state"), "pending"), "duration").value = R.copy(c.f.laika_generate_blessing_duration());
        }
        c.f.laika_set_dialogue(R.slot($, "data"), "laika_blessing", true);
        c.f.laika_install_dynamic_dialogue(R.slot($, "data"));
        R.modify(R.slot($, "log"), ".", (R.str((R.str("<span class=\"clan\">⟪010440⟫ ") + R.str(R.at($.state, "rerolls_left")))) + R.str(" ⟪002913⟫</span><br>")));
        return true;
      }
      if (R.bool(R.eq($.choice, R.at($.cmap, "skip_idx"), true))) {
        $.sp_cost = R.copy(c.f.intval((R.bool((R.lookup($.cfg, "skip_sp_cost") != null)) ? R.at($.cfg, "skip_sp_cost") : 60)));
        $.money_cost = R.copy(c.f.intval((R.bool((R.lookup($.cfg, "skip_money_cost") != null)) ? R.at($.cfg, "skip_money_cost") : 300)));
        if (R.bool((R.cmp(c.f.intval(R.at($.data, "sp")), $.sp_cost) > 0))) {
          R.child(R.slot($, "data"), "sp").value = (R.num(c.f.intval(R.at($.data, "sp"))) - R.num($.sp_cost));
          R.remove($.state, "pending");
          c.f.laika_clear_dialogue(R.slot($, "data"));
          R.modify(R.slot($, "log"), ".", (R.str((R.str("<span class=\"grey\">⟪010441⟫ ") + R.str($.sp_cost))) + R.str(" ⟪010442⟫</span><br>")));
          return true;
        }
        if (R.bool((R.cmp(c.f.intval(R.at($.data, "money")), $.money_cost) >= 0))) {
          R.child(R.slot($, "data"), "money").value = (R.num(c.f.intval(R.at($.data, "money"))) - R.num($.money_cost));
          R.remove($.state, "pending");
          c.f.laika_clear_dialogue(R.slot($, "data"));
          R.modify(R.slot($, "log"), ".", (R.str((R.str("<span class=\"grey\">⟪010443⟫ ") + R.str($.money_cost))) + R.str(" ⟪010444⟫</span><br>")));
          return true;
        }
        c.f.laika_set_dialogue(R.slot($, "data"), "laika_blessing", true);
        c.f.laika_install_dynamic_dialogue(R.slot($, "data"));
        R.modify(R.slot($, "log"), ".", "<span class=\"red\">⟪010445⟫</span><br>");
        return false;
      }
      if (R.bool(!R.bool((R.lookup(R.lookup($.pending, "offers", true), $.choice) != null)))) {
        return false;
      }
      $.offer = R.copy(R.at(R.at($.pending, "offers"), $.choice));
      $.duration = R.copy((R.bool(!R.bool(!R.bool(R.lookup($.offer, "duration")))) ? c.f.intval(R.at($.offer, "duration")) : c.f.intval(R.at($.pending, "duration"))));
      $.unactivated_cog_bonus = 0;
      if (R.bool((R.bool((R.lookup($.offer, "id") != null)) && R.bool(R.eq(R.at($.offer, "id"), "retrograde_cog", true))))) {
        if (R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.state, "cog", true), "active"))))) {
          c.f.laika_rebate_cog_progress(R.slot($, "data"), 12, "⟪010446⟫");
        } else {
          R.child(R.slot($, "data"), "money").value = R.add(c.f.intval(R.at($.data, "money")), 800);
          R.child(R.slot($, "data"), "exp").value = R.add(c.f.intval(R.at($.data, "exp")), 120);
          $.unactivated_cog_bonus = 1;
          R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪010447⟫</span><br>");
        }
      }
      $.blessing_entry = R.dict([
        "id", R.copy((R.bool((R.lookup($.offer, "id") != null)) ? R.at($.offer, "id") : "legacy")),
        "name", R.copy((R.bool((R.lookup($.offer, "name") != null)) ? R.at($.offer, "name") : "⟪010448⟫")),
        "remaining", R.copy(c.f.max(1, $.duration)),
        "buff_desc", R.copy((R.bool((R.lookup($.offer, "buff_desc") != null)) ? R.at($.offer, "buff_desc") : "")),
        "debuff_id", R.copy((R.bool((R.lookup($.offer, "debuff_id") != null)) ? R.at($.offer, "debuff_id") : "")),
        "debuff_name", R.copy((R.bool((R.lookup($.offer, "debuff_name") != null)) ? R.at($.offer, "debuff_name") : "⟪010449⟫")),
        "debuff_desc", R.copy((R.bool((R.lookup($.offer, "debuff_desc") != null)) ? R.at($.offer, "debuff_desc") : "")),
        "unactivated_cog_bonus", R.copy($.unactivated_cog_bonus)
      ]);
      if (R.bool((R.bool(!R.bool(!R.bool(R.lookup($.offer, "changes")))) && R.bool(c.f.is_array(R.at($.offer, "changes")))))) {
        R.child(R.slot($, "blessing_entry"), "legacy_changes").value = R.copy(R.at($.offer, "changes"));
      }
      R.child(R.slot($, "state"), "blessing").value = R.copy($.blessing_entry);
      R.child(R.child(R.slot($, "state"), "stats"), "blessings_taken").value = R.add(c.f.intval(R.at(R.at($.state, "stats"), "blessings_taken")), 1);
      R.remove($.state, "pending");
      R.remove($.state, "cog_half_step");
      c.f.laika_clear_dialogue(R.slot($, "data"));
      R.modify(R.slot($, "log"), ".", (R.str((R.str((R.str((R.str((R.str((R.str("<span class=\"lime\">【") + R.str(c.f.laika_html(R.at($.blessing_entry, "name"))))) + R.str("】"))) + R.str(c.f.laika_html(R.at($.blessing_entry, "buff_desc"))))) + R.str("⟪010450⟫ "))) + R.str(R.at($.blessing_entry, "remaining")))) + R.str(" ⟪010451⟫</span><br>")));
      R.modify(R.slot($, "log"), ".", (R.str((R.str((R.str((R.str("<span class=\"red\">⟪010452⟫") + R.str(c.f.laika_html(R.at($.blessing_entry, "debuff_name"))))) + R.str("】⟪025705⟫"))) + R.str(c.f.laika_html(R.at($.blessing_entry, "debuff_desc"))))) + R.str("⟪025703⟫</span><br>")));
      $.debuff_comment = R.copy((R.bool(!R.bool(!R.bool(R.lookup($.offer, "debuff_comment")))) ? R.str(R.at($.offer, "debuff_comment")) : (R.bool(!R.bool(!R.bool(R.lookup(R.lookup(R.lookup($.cfg, "debuff_pool", true), R.at($.blessing_entry, "debuff_id"), true), "comment")))) ? R.str(R.at(R.at(R.at($.cfg, "debuff_pool"), R.at($.blessing_entry, "debuff_id")), "comment")) : "")));
      if (R.bool(!R.eq($.debuff_comment, "", true))) {
        R.modify(R.slot($, "log"), ".", (R.str((R.str("<span class=\"clan\">⟪010393⟫") + R.str(c.f.laika_html($.debuff_comment)))) + R.str("</span><br>")));
      }
      return true;
      return null;
    } finally { R.release($); }
  });
  c.declare("laika_tick_blessing", function rule_laika_tick_blessing(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data"], [0]);
    try {
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      if (R.bool(!R.bool(R.lookup(R.lookup(R.lookup($.data, "clbpara", true), "laika", true), "blessing")))) {
        return null;
      }
      R.alias(R.slot($, "blessing"), R.child(R.child(R.child(R.slot($, "data"), "clbpara"), "laika"), "blessing"));
      R.child(R.slot($, "blessing"), "remaining").value = (R.num(c.f.intval(R.at($.blessing, "remaining"))) - R.num(1));
      if (R.bool((R.cmp(R.at($.blessing, "remaining"), 0) > 0))) {
        return null;
      }
      if (R.bool((R.bool(!R.bool(!R.bool(R.lookup($.blessing, "deltas")))) && R.bool(c.f.is_array(R.at($.blessing, "deltas")))))) {
        const _loop49Source = R.at($.blessing, "deltas");
        _loop49: for (const _loop49Key of R.keys(_loop49Source)) {
          c.tick();
          $.field = _loop49Key;
          $.delta = R.copy(_loop49Source[_loop49Key]);
          if (R.bool(!R.bool((R.lookup($.data, $.field) != null)))) {
            continue _loop49;
          }
          R.child(R.slot($, "data"), $.field).value = R.copy(c.f.max(1, (R.num(c.f.intval(R.at($.data, $.field))) - R.num(c.f.intval($.delta)))));
        }
        if (R.bool((R.lookup($.data, "mhp") != null))) {
          R.child(R.slot($, "data"), "hp").value = R.copy(c.f.min(c.f.intval(R.at($.data, "hp")), c.f.intval(R.at($.data, "mhp"))));
        }
        if (R.bool((R.lookup($.data, "msp") != null))) {
          R.child(R.slot($, "data"), "sp").value = R.copy(c.f.min(c.f.intval(R.at($.data, "sp")), c.f.intval(R.at($.data, "msp"))));
        }
      }
      if (R.bool((R.bool((R.lookup($.blessing, "debuff_id") != null)) && R.bool(R.eq(R.at($.blessing, "debuff_id"), "wealth_reclaim", true))))) {
        $.reclaim = R.copy(c.f.intval(c.f.floor((R.num(c.f.max(0, c.f.intval(R.at($.data, "money")))) * R.num(0.40)))));
        if (R.bool((R.cmp($.reclaim, 0) > 0))) {
          R.child(R.slot($, "data"), "money").value = R.copy(c.f.max(0, (R.num(c.f.intval(R.at($.data, "money"))) - R.num($.reclaim))));
          R.modify(R.slot($, "log"), ".", (R.str((R.str("<span class=\"red\">⟪010453⟫ ") + R.str($.reclaim))) + R.str(" ⟪007138⟫</span><br>")));
        }
      }
      R.modify(R.slot($, "log"), ".", (R.str((R.str("<span class=\"grey\">") + R.str(c.f.laika_html(R.at($.blessing, "name"))))) + R.str("⟪010454⟫</span><br>")));
      R.remove(R.at(R.at($.data, "clbpara"), "laika"), "blessing");
      R.remove(R.at(R.at($.data, "clbpara"), "laika"), "cog_half_step");
      return null;
    } finally { R.release($); }
  });
  c.declare("laika_count_inventory_item", function rule_laika_count_inventory_item(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data","item_name"]);
    $.count = 0;
    _loop50: for (($.i = 1); R.bool(((R.cmp($.i, 6) <= 0))); R.increment(R.slot($, "i"), 1, true)) {
      c.tick();
      if (R.bool((R.bool((R.bool(!R.bool(!R.bool(R.lookup($.data, (R.str("itm") + R.str($.i)))))) && R.bool(R.eq(R.at($.data, (R.str("itm") + R.str($.i))), $.item_name)))) && R.bool(!R.bool(!R.bool(R.lookup($.data, (R.str("itms") + R.str($.i))))))))) {
        R.modify(R.slot($, "count"), "+", (R.bool(c.f.is_numeric(R.at($.data, (R.str("itms") + R.str($.i))))) ? c.f.intval(R.at($.data, (R.str("itms") + R.str($.i)))) : 1));
      }
    }
    return $.count;
    return null;
  });
  c.declare("laika_collect_important_item_counts", function rule_laika_collect_important_item_counts(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data"]);
    $.cfg = R.copy(c.f.laika_get_config("tax"));
    $.counts = R.record();
    const _loop51Source = R.at($.cfg, "important_items");
    _loop51: for (const _loop51Key of R.keys(_loop51Source)) {
      c.tick();
      $.item_name = R.copy(_loop51Source[_loop51Key]);
      $.count = R.copy(c.f.laika_count_inventory_item($.data, $.item_name));
      if (R.bool((R.cmp($.count, 0) > 0))) {
        R.child(R.slot($, "counts"), $.item_name).value = R.copy($.count);
      }
    }
    return $.counts;
    return null;
  });
  c.declare("laika_queue_important_item_gains", function rule_laika_queue_important_item_gains(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data","before_counts"], [0]);
    try {
      $.cfg = R.copy(c.f.laika_get_config("tax"));
      $.cog_cfg = R.copy(c.f.laika_get_config("cog"));
      $.dis_items = R.copy((R.bool((R.bool((R.lookup(R.lookup($.cog_cfg, "checkpoints", true), "dissociation_items") != null)) && R.bool(c.f.is_array(R.at(R.at($.cog_cfg, "checkpoints"), "dissociation_items"))))) ? R.at(R.at($.cog_cfg, "checkpoints"), "dissociation_items") : R.record()));
      if (R.bool((R.bool(!R.bool(R.lookup(R.lookup(R.lookup($.data, "clbpara", true), "laika", true), "item_candidates"))) || R.bool(!R.bool(c.f.is_array(R.at(R.at(R.at($.data, "clbpara"), "laika"), "item_candidates"))))))) {
        R.child(R.child(R.child(R.slot($, "data"), "clbpara"), "laika"), "item_candidates").value = R.record();
      }
      const _loop52Source = R.at($.cfg, "important_items");
      _loop52: for (const _loop52Key of R.keys(_loop52Source)) {
        c.tick();
        $.item_name = R.copy(_loop52Source[_loop52Key]);
        $.before = R.copy((R.bool((R.lookup($.before_counts, $.item_name) != null)) ? c.f.intval(R.at($.before_counts, $.item_name)) : 0));
        $.after = R.copy(c.f.laika_count_inventory_item($.data, $.item_name));
        if (R.bool((R.cmp($.after, $.before) <= 0))) {
          continue _loop52;
        }
        if (R.bool((R.lookup($.dis_items, $.item_name) != null))) {
          c.f.laika_try_cog_checkpoint(R.slot($, "data"), "dissociation", R.at(R.at($.dis_items, $.item_name), "key"), c.f.intval(R.at(R.at($.dis_items, $.item_name), "rebate")), (R.str((R.str("⟪010455⟫") + R.str($.item_name))) + R.str("”")));
        }
        $.already_queued = 0;
        const _loop53Source = R.at(R.at(R.at($.data, "clbpara"), "laika"), "item_candidates");
        _loop53: for (const _loop53Key of R.keys(_loop53Source)) {
          c.tick();
          $.candidate = R.copy(_loop53Source[_loop53Key]);
          if (R.bool(R.eq(R.at($.candidate, "name"), $.item_name))) {
            R.modify(R.slot($, "already_queued"), "+", c.f.max(1, c.f.intval(R.at($.candidate, "amount"))));
          }
        }
        $.gained = (R.num($.after) - R.num($.before));
        if (R.bool((R.cmp($.already_queued, $.gained) >= 0))) {
          continue _loop52;
        }
        R.child(R.child(R.child(R.child(R.slot($, "data"), "clbpara"), "laika"), "item_candidates")).value = R.dict(["name", R.copy($.item_name), "before_count", R.add($.before, $.already_queued), "amount", (R.num($.gained) - R.num($.already_queued))]);
      }
      return null;
    } finally { R.release($); }
  });
  c.declare("laika_remove_inventory_item", function rule_laika_remove_inventory_item(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data","item_name","amount"], [0]);
    try {
      $.remaining = R.copy(c.f.max(1, c.f.intval($.amount)));
      _loop54: for (($.i = 1); R.bool(((R.bool((R.cmp($.i, 6) <= 0)) && R.bool((R.cmp($.remaining, 0) > 0))))); R.increment(R.slot($, "i"), 1, true)) {
        c.tick();
        if (R.bool((R.bool((R.bool(!R.bool(R.lookup($.data, (R.str("itm") + R.str($.i))))) || R.bool(!R.eq(R.at($.data, (R.str("itm") + R.str($.i))), $.item_name)))) || R.bool(!R.bool(R.lookup($.data, (R.str("itms") + R.str($.i)))))))) {
          continue _loop54;
        }
        $.uses = R.copy((R.bool(c.f.is_numeric(R.at($.data, (R.str("itms") + R.str($.i))))) ? c.f.intval(R.at($.data, (R.str("itms") + R.str($.i)))) : 1));
        if (R.bool((R.cmp($.uses, $.remaining) > 0))) {
          R.child(R.slot($, "data"), (R.str("itms") + R.str($.i))).value = (R.num($.uses) - R.num($.remaining));
          $.remaining = 0;
        } else {
          R.modify(R.slot($, "remaining"), "-", $.uses);
          c.f.laika_destroy_slot(R.slot($, "data"), (R.str("itm") + R.str($.i)));
        }
      }
      return null;
    } finally { R.release($); }
  });
  c.declare("laika_destroy_slot", function rule_laika_destroy_slot(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data","slot"], [0]);
    try {
      if (R.bool(R.eq(c.f.strpos($.slot, "itm"), 0, true))) {
        $.index = R.copy(c.f.substr($.slot, 3));
        R.child(R.slot($, "data"), (R.str("itm") + R.str($.index))).value = "";
        R.child(R.slot($, "data"), (R.str("itmk") + R.str($.index))).value = "";
        R.child(R.slot($, "data"), (R.str("itme") + R.str($.index))).value = 0;
        R.child(R.slot($, "data"), (R.str("itms") + R.str($.index))).value = 0;
        R.child(R.slot($, "data"), (R.str("itmsk") + R.str($.index))).value = "";
        if (R.bool((R.lookup($.data, (R.str("itmpara") + R.str($.index))) != null))) {
          R.child(R.slot($, "data"), (R.str("itmpara") + R.str($.index))).value = "";
        }
        return null;
      }
      R.child(R.slot($, "data"), $.slot).value = "";
      R.child(R.slot($, "data"), (R.str($.slot) + R.str("k"))).value = "";
      R.child(R.slot($, "data"), (R.str($.slot) + R.str("e"))).value = 0;
      R.child(R.slot($, "data"), (R.str($.slot) + R.str("s"))).value = 0;
      R.child(R.slot($, "data"), (R.str($.slot) + R.str("sk"))).value = "";
      if (R.bool((R.lookup($.data, (R.str($.slot) + R.str("para"))) != null))) {
        R.child(R.slot($, "data"), (R.str($.slot) + R.str("para"))).value = "";
      }
      return null;
    } finally { R.release($); }
  });
  c.declare("laika_find_important_item", function rule_laika_find_important_item(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data"]);
    $.cfg = R.copy(c.f.laika_get_config("tax"));
    const _loop55Source = R.list(["wep", "wep2", "arb", "arh", "ara", "arf", "art"]);
    _loop55: for (const _loop55Key of R.keys(_loop55Source)) {
      c.tick();
      $.slot = R.copy(_loop55Source[_loop55Key]);
      if (R.bool((R.bool(!R.bool(!R.bool(R.lookup($.data, $.slot)))) && R.bool(c.f.in_array(R.at($.data, $.slot), R.at($.cfg, "important_items"), true))))) {
        return R.at($.data, $.slot);
      }
    }
    _loop56: for (($.i = 0); R.bool(((R.cmp($.i, 6) <= 0))); R.increment(R.slot($, "i"), 1, true)) {
      c.tick();
      if (R.bool((R.bool(!R.bool(!R.bool(R.lookup($.data, (R.str("itm") + R.str($.i)))))) && R.bool(c.f.in_array(R.at($.data, (R.str("itm") + R.str($.i))), R.at($.cfg, "important_items"), true))))) {
        return R.at($.data, (R.str("itm") + R.str($.i)));
      }
    }
    return "";
    return null;
  });
  c.declare("laika_settle_player_achievements", function rule_laika_settle_player_achievements(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["account_name","winmode","player_row"]);
    try {
      R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
      R.alias(R.slot($, "gtablepre"), R.slot(c.globals, "gtablepre"));
      R.alias(R.slot($, "titles_list"), R.slot(c.globals, "titles_list"));
      if (R.bool((R.bool((R.bool((R.bool(!R.bool(c.f.is_string($.account_name))) || R.bool(R.eq($.account_name, "", true)))) || R.bool(!R.bool(($.db != null))))) || R.bool(!R.bool(($.gtablepre != null)))))) {
        return null;
      }
      if (R.bool(!R.bool(c.f.in_array(c.f.intval($.winmode), R.list([2, 3, 7]), true)))) {
        return null;
      }
      if (R.bool(!R.bool(c.f.method_exists($.db, "query")))) {
        return null;
      }
      if (R.bool((R.bool(!R.bool((R.lookup($.titles_list, 9381) != null))) && R.bool(c.f.file_exists((R.str(c.constant("GAME_ROOT")) + R.str("./gamedata/cache/laika_titles.php"))))))) {
        c.include((R.str(c.constant("GAME_ROOT")) + R.str("./gamedata/cache/laika_titles.php")), $, false, false);
      }
      $.clb = R.copy(c.f.get_clbpara((R.bool((R.lookup($.player_row, "clbpara") != null)) ? R.at($.player_row, "clbpara") : R.record())));
      $.lk = R.copy((R.bool((R.bool((R.lookup($.clb, "laika") != null)) && R.bool(c.f.is_array(R.at($.clb, "laika"))))) ? R.at($.clb, "laika") : R.record()));
      $.stats = R.copy((R.bool((R.bool((R.lookup($.lk, "stats") != null)) && R.bool(c.f.is_array(R.at($.lk, "stats"))))) ? R.at($.lk, "stats") : R.record()));
      $.cog = R.copy((R.bool((R.bool((R.lookup($.lk, "cog") != null)) && R.bool(c.f.is_array(R.at($.lk, "cog"))))) ? R.at($.lk, "cog") : R.record()));
      $.who_hex = (R.str((R.str("X'") + R.str(c.f.bin2hex($.account_name)))) + R.str("'"));
      $.q = R.copy($.db.query(("SELECT credits,credits2,achrev,nicksrev FROM " + R.str($.gtablepre) + "users WHERE username=" + R.str($.who_hex))));
      if (R.bool((R.bool(!R.bool($.q)) || R.bool(!R.bool($.db.num_rows($.q)))))) {
        return null;
      }
      $.u = R.copy($.db.fetch_array($.q));
      $.raw_ach = R.copy((R.bool((R.lookup($.u, "achrev") != null)) ? R.str(R.at($.u, "achrev")) : ""));
      $.raw_nicks = R.copy((R.bool((R.lookup($.u, "nicksrev") != null)) ? R.str(R.at($.u, "nicksrev")) : ""));
      $.ach = R.copy(c.f.json_decode($.raw_ach, true));
      if (R.bool(!R.bool(c.f.is_array($.ach)))) {
        $.ach = R.record();
      }
      $.nicks = R.copy(c.f.json_decode($.raw_nicks, true));
      if (R.bool((R.bool((R.bool(!R.bool(c.f.is_array($.nicks))) || R.bool(!R.bool((R.lookup($.nicks, "nicks") != null))))) || R.bool(!R.bool(c.f.is_array(R.at($.nicks, "nicks"))))))) {
        $.nicks = R.dict(["nicks", R.list([0])]);
      }
      $.c1_add = 0;
      $.c2_add = 0;
      $.changed = false;
      $.unlock_simple = (() => {
        const _captured = R.scope();
        R.alias(R.slot(_captured, "ach"), R.slot($, "ach"));
        R.alias(R.slot(_captured, "nicks"), R.slot($, "nicks"));
        R.alias(R.slot(_captured, "c1_add"), R.slot($, "c1_add"));
        R.alias(R.slot(_captured, "c2_add"), R.slot($, "c2_add"));
        R.alias(R.slot(_captured, "changed"), R.slot($, "changed"));
        return function rule_closure_gamedata_ruleset_LAIKAADVENT_include_ruleset_func_php_2488(..._args) {
          const $ = R.bindArgs(_captured, _args, ["aid","title_id","c1","c2"]);
          $.prev_v = R.copy((R.bool((R.bool((R.lookup(R.lookup($.ach, $.aid, true), "v") != null)) && R.bool(c.f.is_numeric(R.at(R.at($.ach, $.aid), "v"))))) ? c.f.intval(R.at(R.at($.ach, $.aid), "v")) : 0));
          R.child(R.child(R.slot($, "ach"), $.aid), "v").value = R.add($.prev_v, 1);
          $.changed = true;
          if (R.bool(!R.bool(R.lookup(R.lookup($.ach, $.aid, true), "l")))) {
            R.child(R.child(R.slot($, "ach"), $.aid), "l").value = 1;
            R.modify(R.slot($, "c1_add"), "+", $.c1);
            R.modify(R.slot($, "c2_add"), "+", $.c2);
          }
          if (R.bool((R.bool((R.cmp($.title_id, 0) > 0)) && R.bool(!R.bool(c.f.in_array($.title_id, R.at($.nicks, "nicks"))))))) {
            R.child(R.child(R.slot($, "nicks"), "nicks")).value = R.copy($.title_id);
          }
          return null;
        };
      })();
      if (R.bool((R.cmp(c.f.intval((R.bool((R.lookup($.stats, "tax_paid") != null)) ? R.at($.stats, "tax_paid") : 0)), 5) >= 0))) {
        c.invoke($.unlock_simple, [665, 9381, 100, 30]);
      }
      $.has_end_blessing = (R.bool(c.f.laika_has_active_blessing($.player_row)) || R.bool(!R.bool(!R.bool(R.lookup($.stats, "boss_killed_with_blessing")))));
      if (R.bool((R.bool((R.cmp(c.f.intval((R.bool((R.lookup($.stats, "blessings_taken") != null)) ? R.at($.stats, "blessings_taken") : 0)), 4) >= 0)) && R.bool($.has_end_blessing)))) {
        c.invoke($.unlock_simple, [666, 9382, 150, 45]);
      }
      if (R.bool((R.bool(c.f.in_array(c.f.intval($.winmode), R.list([3, 7]), true)) && R.bool(!R.bool(!R.bool(R.lookup($.cog, "active"))))))) {
        $.budget = R.copy(c.f.intval((R.bool((R.lookup($.cog, "budget") != null)) ? R.at($.cog, "budget") : 0)));
        $.progress = R.copy(c.f.intval((R.bool((R.lookup($.cog, "progress") != null)) ? R.at($.cog, "progress") : 0)));
        if (R.bool((R.bool((R.cmp($.budget, 0) > 0)) && R.bool((R.cmp((R.num($.progress) * R.num(100)), (R.num($.budget) * R.num(65))) < 0))))) {
          c.invoke($.unlock_simple, [667, 9383, 200, 60]);
        }
        $.route = R.copy((R.bool((R.lookup($.cog, "route") != null)) ? R.str(R.at($.cog, "route")) : ""));
        if (R.bool(!R.eq($.route, "", true))) {
          $.routes = R.record();
          if (R.bool((R.bool((R.lookup(R.lookup($.ach, 668, true), "routes") != null)) && R.bool(c.f.is_array(R.at(R.at($.ach, 668), "routes")))))) {
            $.routes = R.copy(R.at(R.at($.ach, 668), "routes"));
          } else if (R.bool((R.bool((R.lookup(R.lookup($.ach, 668, true), "v") != null)) && R.bool(c.f.is_array(R.at(R.at($.ach, 668), "v")))))) {
            $.routes = R.copy(R.at(R.at($.ach, 668), "v"));
          }
          if (R.bool(!R.bool(c.f.in_array($.route, $.routes, true)))) {
            R.child(R.slot($, "routes")).value = R.copy($.route);
            $.changed = true;
          }
          $.routes = R.copy(c.f.array_values(c.f.array_unique($.routes)));
          R.child(R.child(R.slot($, "ach"), 668), "routes").value = R.copy($.routes);
          R.child(R.child(R.slot($, "ach"), 668), "v").value = R.copy(c.f.count($.routes));
          if (R.bool((R.cmp(c.f.count($.routes), 2) >= 0))) {
            if (R.bool(!R.bool(R.lookup(R.lookup($.ach, 668, true), "l")))) {
              R.child(R.child(R.slot($, "ach"), 668), "l").value = 1;
              R.modify(R.slot($, "c1_add"), "+", 350);
              R.modify(R.slot($, "c2_add"), "+", 100);
              $.changed = true;
            }
            if (R.bool(!R.bool(c.f.in_array(9384, R.at($.nicks, "nicks"))))) {
              R.child(R.child(R.slot($, "nicks"), "nicks")).value = 9384;
              $.changed = true;
            }
          }
        }
      }
      if (R.bool((R.cmp(c.f.intval((R.bool((R.lookup($.stats, "tax_refused") != null)) ? R.at($.stats, "tax_refused") : 0)), 3) >= 0))) {
        c.invoke($.unlock_simple, [669, 9385, 200, 66]);
      }
      if (R.bool(!R.bool($.changed))) {
        return null;
      }
      $.ach_hex = (R.str((R.str("X'") + R.str(c.f.bin2hex(c.f.json_encode($.ach, c.constant("JSON_UNESCAPED_UNICODE")))))) + R.str("'"));
      $.nicks_hex = (R.str((R.str("X'") + R.str(c.f.bin2hex(c.f.json_encode($.nicks, c.constant("JSON_UNESCAPED_UNICODE")))))) + R.str("'"));
      $.new_credits = R.add(c.f.intval((R.bool((R.lookup($.u, "credits") != null)) ? R.at($.u, "credits") : 0)), $.c1_add);
      $.db.query(("UPDATE " + R.str($.gtablepre) + "users SET credits=" + R.str($.new_credits) + ",achrev=" + R.str($.ach_hex) + ",nicksrev=" + R.str($.nicks_hex) + " WHERE username=" + R.str($.who_hex)));
      if (R.bool((R.cmp($.c2_add, 0) > 0))) {
        if (R.bool(c.f.function_exists("wheelchair_award_credits2"))) {
          c.f.wheelchair_award_credits2($.account_name, $.c2_add);
        } else {
          $.db.query(("UPDATE " + R.str($.gtablepre) + "users SET credits2=credits2+" + R.str($.c2_add) + " WHERE username=" + R.str($.who_hex)));
        }
      }
      return null;
    } finally { R.release($); }
  });
  c.declare("ruleset_end_achievement_hook", function rule_ruleset_end_achievement_hook(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["winner","winmode","pdata"]);
    try {
      R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
      R.alias(R.slot($, "tablepre"), R.slot(c.globals, "tablepre"));
      if (R.bool((R.bool(!R.bool(c.f.in_array(c.f.intval($.winmode), R.list([2, 3, 7]), true))) || R.bool(!R.bool($.pdata))))) {
        return false;
      }
      $.rows = R.record();
      $.main_row = R.copy($.pdata);
      if (R.bool((R.bool(!R.bool(!R.bool(R.lookup($.pdata, "name")))) && R.bool(!R.bool(!R.bool(R.lookup(R.lookup(c.globals, "laika_live_pdata_cache", true), R.at($.pdata, "name")))))))) {
        $.main_row = R.copy(R.at(R.at(c.globals, "laika_live_pdata_cache"), R.at($.pdata, "name")));
      }
      R.child(R.slot($, "rows")).value = R.copy($.main_row);
      if (R.bool((R.bool((R.bool((R.bool((R.bool(c.f.in_array(c.f.intval($.winmode), R.list([3, 7]), true)) && R.bool(!R.bool(!R.bool(R.lookup($.pdata, "teamMate")))))) && R.bool(($.db != null)))) && R.bool(($.tablepre != null)))) && R.bool(c.f.method_exists($.db, "query"))))) {
        $.mates = R.copy(c.f.explode("+", R.str(R.at($.pdata, "teamMate"))));
        const _loop57Source = $.mates;
        _loop57: for (const _loop57Key of R.keys(_loop57Source)) {
          c.tick();
          $.mname = R.copy(_loop57Source[_loop57Key]);
          $.mname = R.copy(c.f.trim($.mname));
          if (R.bool((R.bool(R.eq($.mname, "", true)) || R.bool(R.eq($.mname, R.at($.pdata, "name"), true))))) {
            continue _loop57;
          }
          if (R.bool(!R.bool(!R.bool(R.lookup(R.lookup(c.globals, "laika_live_pdata_cache", true), $.mname))))) {
            $.mrow = R.copy(R.at(R.at(c.globals, "laika_live_pdata_cache"), $.mname));
            if (R.bool((R.cmp(c.f.intval((R.bool((R.lookup($.mrow, "hp") != null)) ? R.at($.mrow, "hp") : 0)), 0) > 0))) {
              R.child(R.slot($, "rows")).value = R.copy($.mrow);
            }
            continue _loop57;
          }
          $.mhex = (R.str((R.str("X'") + R.str(c.f.bin2hex($.mname)))) + R.str("'"));
          $.res = R.copy($.db.query(("SELECT * FROM " + R.str($.tablepre) + "players WHERE name=" + R.str($.mhex) + " AND type=0")));
          if (R.bool((R.bool($.res) && R.bool($.db.num_rows($.res))))) {
            $.mrow = R.copy($.db.fetch_array($.res));
            if (R.bool((R.cmp(c.f.intval((R.bool((R.lookup($.mrow, "hp") != null)) ? R.at($.mrow, "hp") : 0)), 0) > 0))) {
              R.child(R.slot($, "rows")).value = R.copy($.mrow);
            }
          }
        }
      }
      $.settled_accounts = R.record();
      const _loop58Source = $.rows;
      _loop58: for (const _loop58Key of R.keys(_loop58Source)) {
        c.tick();
        $.row = R.copy(_loop58Source[_loop58Key]);
        $.acct = R.copy((R.bool(c.f.function_exists("ending_routes_achievement_account")) ? c.f.ending_routes_achievement_account($.row, (R.bool((R.lookup($.row, "name") != null)) ? R.at($.row, "name") : "")) : (R.bool(c.f.function_exists("race_account_name")) ? c.f.race_account_name((R.bool((R.lookup($.row, "name") != null)) ? R.at($.row, "name") : "")) : (R.bool((R.lookup($.row, "name") != null)) ? R.at($.row, "name") : ""))));
        if (R.bool((R.bool(R.eq($.acct, "", true)) || R.bool((R.lookup($.settled_accounts, $.acct) != null))))) {
          continue _loop58;
        }
        R.child(R.slot($, "settled_accounts"), $.acct).value = 1;
        c.f.laika_settle_player_achievements($.acct, $.winmode, $.row);
      }
      return false;
      return null;
    } finally { R.release($); }
  });
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  c.include((R.str(c.constant("GAME_ROOT")) + R.str("./gamedata/ruleset/LAIKAADVENT/laika_1.php")), $, true, true);
  return 1;
}
