import {raidPart} from "../../../../../engine/raid.mjs"
import {event} from "../../../../../engine/events.mjs"
// BUFFALO · gamedata/ruleset/RAIDCAGEDBIRD/include/raid.routes.php · f9b507c
import * as R from "../../../../../engine/values.mjs"

export default function run(c, $) {
  c.declare("raid_routes_state", function rule_raid_routes_state(..._args) {
    const $ = R.bindArgs(R.scope(), _args, []);
    try {
      R.alias(R.slot($, "gamevars"), R.slot(c.globals, "gamevars"));
      if (R.bool((R.bool(!R.bool(($.gamevars != null))) || R.bool(!R.bool(c.f.is_array($.gamevars)))))) {
        $.gamevars = R.record();
      }
      if (R.bool((R.bool(!R.bool(R.lookup($.gamevars, "raid"))) || R.bool(!R.bool(c.f.is_array(R.at($.gamevars, "raid"))))))) {
        R.child(R.slot($, "gamevars"), "raid").value = R.record();
      }
      R.alias(R.slot($, "state"), R.child(R.slot($, "gamevars"), "raid"));
      if (R.bool(!R.bool((R.lookup($.state, "progress") != null)))) {
        R.child(R.slot($, "state"), "progress").value = R.copy((R.bool((R.lookup($.state, "pve_progress") != null)) ? c.f.intval(R.at($.state, "pve_progress")) : 0));
      }
      if (R.bool((R.bool((R.bool(!R.bool(R.lookup($.state, "material"))) && R.bool(!R.bool(!R.bool(R.lookup($.state, "pve_material")))))) && R.bool(c.f.is_array(R.at($.state, "pve_material")))))) {
        R.child(R.slot($, "state"), "material").value = R.copy(R.at($.state, "pve_material"));
      }
      if (R.bool((R.bool((R.bool(!R.bool(R.lookup($.state, "parts"))) && R.bool(!R.bool(!R.bool(R.lookup($.state, "seal_parts")))))) && R.bool(c.f.is_array(R.at($.state, "seal_parts")))))) {
        R.child(R.slot($, "state"), "parts").value = R.copy(R.at($.state, "seal_parts"));
      }
      if (R.bool((R.bool(!R.bool(R.lookup($.state, "parts"))) || R.bool(!R.bool(c.f.is_array(R.at($.state, "parts"))))))) {
        R.child(R.slot($, "state"), "parts").value = R.record();
      }
      if (R.bool(!R.bool((R.lookup($.state, "parts_released") != null)))) {
        R.child(R.slot($, "state"), "parts_released").value = !R.bool(!R.bool(R.lookup($.state, "parts")));
      }
      if (R.bool(!R.bool((R.lookup($.state, "victory_complete") != null)))) {
        R.child(R.slot($, "state"), "victory_complete").value = false;
      }
      return R.slot($, "state");
      return null;
    } finally { R.release($); }
  });
  c.declare("raid_routes_save_state", function rule_raid_routes_save_state(..._args) {
    const $ = R.bindArgs(R.scope(), _args, []);
    try {
      R.alias(R.slot($, "state"), c.f.raid_routes_state());
      R.child(R.slot($, "state"), "pve_progress").value = R.copy(c.f.intval(R.at($.state, "progress")));
      R.child(R.slot($, "state"), "pve_material").value = R.copy((R.bool((R.lookup($.state, "material") != null)) ? R.at($.state, "material") : R.record()));
      R.child(R.slot($, "state"), "seal_parts").value = R.copy((R.bool((R.lookup($.state, "parts") != null)) ? R.at($.state, "parts") : R.record()));
      if (R.bool(c.f.function_exists("raid_event_save_state"))) {
        c.f.raid_event_save_state();
      } else if (R.bool(c.f.function_exists("save_gameinfo"))) {
        c.f.save_gameinfo();
      }
      return null;
    } finally { R.release($); }
  });
  c.declare("raid_routes_decode_clbpara", function rule_raid_routes_decode_clbpara(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data"], [0]);
    try {
      if (R.bool((R.bool(!R.bool((R.lookup($.data, "clbpara") != null))) || R.bool(!R.bool(c.f.is_array(R.at($.data, "clbpara"))))))) {
        R.child(R.slot($, "data"), "clbpara").value = R.copy((R.bool(c.f.function_exists("get_clbpara")) ? c.f.get_clbpara((R.bool((R.lookup($.data, "clbpara") != null)) ? R.at($.data, "clbpara") : "")) : c.f.raid_decode_itempara((R.bool((R.lookup($.data, "clbpara") != null)) ? R.at($.data, "clbpara") : ""))));
      }
      if (R.bool(!R.bool(c.f.is_array(R.at($.data, "clbpara"))))) {
        R.child(R.slot($, "data"), "clbpara").value = R.record();
      }
      c.f.raid_init_player_state(R.slot($, "data"));
      return null;
    } finally { R.release($); }
  });
  c.declare("raid_routes_location_name", function rule_raid_routes_location_name(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["pls","pgroup"]);
    if (_args.length <= 1) $.pgroup = 0;
    try {
      R.alias(R.slot($, "plsinfo"), R.slot(c.globals, "plsinfo"));
      R.alias(R.slot($, "hplsinfo"), R.slot(c.globals, "hplsinfo"));
      $.pls = R.copy(c.f.intval($.pls));
      $.pgroup = R.copy(c.f.intval($.pgroup));
      if (R.bool((R.lookup($.plsinfo, $.pls) != null))) {
        return R.at($.plsinfo, $.pls);
      }
      if (R.bool((R.lookup(R.lookup($.hplsinfo, $.pgroup, true), $.pls) != null))) {
        return R.at(R.at($.hplsinfo, $.pgroup), $.pls);
      }
      const _loop1Source = R.asArray($.hplsinfo);
      _loop1: for (const _loop1Key of R.keys(_loop1Source)) {
        c.tick();
        $.locations = R.copy(_loop1Source[_loop1Key]);
        if (R.bool((R.lookup($.locations, $.pls) != null))) {
          return R.at($.locations, $.pls);
        }
      }
      return (R.str("⟪010771⟫") + R.str($.pls));
      return null;
    } finally { R.release($); }
  });
  c.declare("raid_routes_location_is_safe", function rule_raid_routes_location_is_safe(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["pls"]);
    try {
      R.alias(R.slot($, "arealist"), R.slot(c.globals, "arealist"));
      R.alias(R.slot($, "areanum"), R.slot(c.globals, "areanum"));
      R.alias(R.slot($, "hack"), R.slot(c.globals, "hack"));
      R.alias(R.slot($, "plsinfo"), R.slot(c.globals, "plsinfo"));
      $.pls = R.copy(c.f.intval($.pls));
      $.pve = R.copy(c.f.raid_get_config("pve"));
      if (R.bool(R.eq($.pls, c.f.intval((R.bool((R.lookup($.pve, "source_location") != null)) ? R.at($.pve, "source_location") : 121)), true))) {
        return true;
      }
      if (R.bool(!R.bool((R.lookup($.plsinfo, $.pls) != null)))) {
        return false;
      }
      if (R.bool(!R.bool(!R.bool($.hack)))) {
        return true;
      }
      $.banned = R.copy(c.f.array_slice(R.asArray($.arealist), 0, c.f.max(0, R.add(c.f.intval($.areanum), 1))));
      const _loop2Source = $.banned;
      _loop2: for (const _loop2Key of R.keys(_loop2Source)) {
        c.tick();
        $.value = R.copy(_loop2Source[_loop2Key]);
        if (R.bool(R.eq(c.f.intval($.value), $.pls, true))) {
          return false;
        }
      }
      return true;
      return null;
    } finally { R.release($); }
  });
  c.declare("raid_routes_safe_locations", function rule_raid_routes_safe_locations(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["exclude"]);
    if (_args.length <= 0) $.exclude = R.record();
    $.cfg = R.copy(c.f.raid_get_config());
    $.locations = R.copy((R.bool((R.bool(!R.bool(!R.bool(R.lookup($.cfg, "safe_locations")))) && R.bool(c.f.is_array(R.at($.cfg, "safe_locations"))))) ? R.at($.cfg, "safe_locations") : R.record()));
    $.excluded = R.record();
    const _loop3Source = R.asArray($.exclude);
    _loop3: for (const _loop3Key of R.keys(_loop3Source)) {
      c.tick();
      $.value = R.copy(_loop3Source[_loop3Key]);
      R.child(R.slot($, "excluded"), c.f.intval($.value)).value = true;
    }
    $.result = R.record();
    const _loop4Source = $.locations;
    _loop4: for (const _loop4Key of R.keys(_loop4Source)) {
      c.tick();
      $.pls = R.copy(_loop4Source[_loop4Key]);
      $.pls = R.copy(c.f.intval($.pls));
      if (R.bool((R.bool(!R.bool((R.lookup($.excluded, $.pls) != null))) && R.bool(c.f.raid_routes_location_is_safe($.pls))))) {
        R.child(R.slot($, "result")).value = R.copy($.pls);
      }
    }
    return c.f.array_values(c.f.array_unique($.result));
    return null;
  });
  c.declare("raid_routes_pick_location", function rule_raid_routes_pick_location(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["exclude"]);
    if (_args.length <= 0) $.exclude = R.record();
    $.locations = R.copy(c.f.raid_routes_safe_locations($.exclude));
    if (R.bool(!R.bool($.locations))) {
      $.pve = R.copy(c.f.raid_get_config("pve"));
      return (R.bool((R.lookup($.pve, "source_location") != null)) ? c.f.intval(R.at($.pve, "source_location")) : 121);
    }
    return c.f.intval(R.at($.locations, c.f.array_rand($.locations)));
    return null;
  });
  c.declare("raid_can_use_route_command", function rule_raid_can_use_route_command(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data","allow_corpse"]);
    if (_args.length <= 1) $.allow_corpse = false;
    try {
      R.alias(R.slot($, "mode"), R.slot(c.globals, "mode"));
      R.alias(R.slot($, "action"), R.slot(c.globals, "action"));
      R.alias(R.slot($, "bid"), R.slot(c.globals, "bid"));
      if (R.bool(!R.eq(c.f.intval((R.bool((R.lookup($.data, "type") != null)) ? R.at($.data, "type") : 0)), 0, true))) {
        return false;
      }
      if (R.bool((R.cmp(c.f.intval((R.bool((R.lookup($.data, "hp") != null)) ? R.at($.data, "hp") : 0)), 0) <= 0))) {
        return false;
      }
      if (R.bool((R.cmp(c.f.intval((R.bool((R.lookup($.data, "state") != null)) ? R.at($.data, "state") : 0)), 10) >= 0))) {
        return false;
      }
      if (R.bool((R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.data, "clbpara", true), "noskip_dialogue")))) || R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.data, "clbpara", true), "dialogue"))))))) {
        return false;
      }
      if (R.bool($.allow_corpse)) {
        return (R.bool((R.bool(R.eq($.mode, "corpse", true)) || R.bool(R.eq($.action, "corpse", true)))) || R.bool(R.eq($.action, "pacorpse", true)));
      }
      if (R.bool((R.bool((R.bool(($.mode != null)) && R.bool(!R.eq($.mode, "", true)))) && R.bool(!R.eq($.mode, "command", true))))) {
        return false;
      }
      if (R.bool((R.bool(!R.bool(!R.bool($.action))) || R.bool(!R.bool(!R.bool($.bid)))))) {
        return false;
      }
      return true;
      return null;
    } finally { R.release($); }
  });
  c.declare("raid_routes_log", function rule_raid_routes_log(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["message","class"]);
    if (_args.length <= 1) $.class = "yellow";
    try {
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      R.modify(R.slot($, "log"), ".", (R.str((R.str((R.str((R.str("<span class=\"") + R.str(c.f.raid_html($.class)))) + R.str("\">"))) + R.str(c.f.raid_html($.message)))) + R.str("</span><br>")));
      return null;
    } finally { R.release($); }
  });
  c.declare("raid_grant_achievement_stage_reward", function rule_raid_grant_achievement_stage_reward(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["achievement","stage_idx","username"]);
    try {
      R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
      R.alias(R.slot($, "gtablepre"), R.slot(c.globals, "gtablepre"));
      if (R.bool((R.bool(!R.bool(c.f.is_array($.achievement))) || R.bool(R.eq($.username, "", true))))) {
        return null;
      }
      if (R.bool((R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.achievement, "title", true), $.stage_idx)))) && R.bool(c.f.function_exists("get_title"))))) {
        c.f.get_title(R.at(R.at($.achievement, "title"), $.stage_idx), $.username);
      }
      $.credit1 = R.copy((R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.achievement, "c1", true), $.stage_idx)))) ? c.f.intval(R.at(R.at($.achievement, "c1"), $.stage_idx)) : 0));
      $.credit2 = R.copy((R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.achievement, "c2", true), $.stage_idx)))) ? c.f.intval(R.at(R.at($.achievement, "c2"), $.stage_idx)) : 0));
      $.username_sql = R.copy(c.f.raid_mysql_string_literal($.username));
      if (R.bool((R.bool($.credit1) && R.bool(($.db != null && $.gtablepre != null))))) {
        $.db.query(("UPDATE " + R.str($.gtablepre) + "users SET credits=credits+" + R.str($.credit1) + " WHERE username=" + R.str($.username_sql)));
      }
      if (R.bool((R.bool((R.bool($.credit2) && R.bool(($.db != null && $.gtablepre != null)))) && R.bool(c.f.function_exists("wheelchair_award_credits2"))))) {
        c.f.wheelchair_award_credits2($.username, $.credit2);
      }
      return null;
    } finally { R.release($); }
  });
  c.declare("raid_award_score_achievement", function rule_raid_award_score_achievement(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["username","score"]);
    $.username = R.str($.username);
    if (R.bool(R.eq($.username, "", true))) {
      return 0;
    }
    if (R.bool(c.f.function_exists("race_account_name"))) {
      $.username = R.copy(c.f.race_account_name($.username));
    }
    $.scoring = R.copy(c.f.raid_get_config("scoring"));
    $.achievement_id = R.copy((R.bool((R.lookup($.scoring, "achievement_id") != null)) ? c.f.intval(R.at($.scoring, "achievement_id")) : 611));
    $.cap = R.copy((R.bool((R.lookup($.scoring, "achievement_value_cap") != null)) ? c.f.intval(R.at($.scoring, "achievement_value_cap")) : 99999999));
    $.score = R.copy(c.f.max(0, c.f.min($.cap, c.f.intval($.score))));
    c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/achievement.func.php")), $, true, false);
    $.raw_level = R.copy((R.bool(c.f.function_exists("check_achievement_rev")) ? c.f.intval(c.f.check_achievement_rev($.achievement_id, $.username)) : 0));
    $.old_score = R.copy((R.bool(c.f.function_exists("fetch_achievement_rev")) ? c.f.intval(c.f.fetch_achievement_rev($.achievement_id, $.username)) : 0));
    $.best_score = R.copy(c.f.max($.old_score, $.score));
    if (R.bool((R.bool(c.f.function_exists("update_achievement_rev")) && R.bool(!R.eq($.best_score, $.old_score, true))))) {
      c.f.update_achievement_rev($.achievement_id, $.username, $.best_score);
    }
    $.achievement = R.copy((R.bool(c.f.function_exists("get_achlist")) ? c.f.get_achlist($.achievement_id) : R.record()));
    $.max_lvl = R.copy(c.f.max(1, c.f.intval((R.bool((R.lookup($.achievement, "lvl") != null)) ? R.at($.achievement, "lvl") : 3))));
    $.thresholds = R.copy((R.bool((R.bool(!R.bool(!R.bool(R.lookup($.scoring, "achievement_stage_thresholds")))) && R.bool(c.f.is_array(R.at($.scoring, "achievement_stage_thresholds"))))) ? c.f.array_values(R.at($.scoring, "achievement_stage_thresholds")) : R.list([1, 50000, 150000])));
    if (R.bool(R.eq($.max_lvl, 1, true))) {
      $.thresholds = R.list([1]);
    }
    $.cur_stage = R.copy((R.bool(R.eq($.raw_level, 999, true)) ? $.max_lvl : c.f.max(0, c.f.min($.max_lvl, $.raw_level))));
    if (R.bool((R.bool((R.bool((R.bool((R.cmp($.cur_stage, 1) >= 0)) && R.bool((R.cmp($.best_score, 1) >= 0)))) && R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.achievement, "title", true), 0)))))) && R.bool(c.f.function_exists("get_title"))))) {
      c.f.get_title(R.at(R.at($.achievement, "title"), 0), $.username);
    }
    _loop5: while (R.bool((R.cmp($.cur_stage, $.max_lvl) < 0))) {
      c.tick();
      $.need = R.copy((R.bool((R.lookup($.thresholds, $.cur_stage) != null)) ? c.f.intval(R.at($.thresholds, $.cur_stage)) : 1));
      if (R.bool((R.cmp($.best_score, $.need) < 0))) {
        break _loop5;
      }
      c.f.raid_grant_achievement_stage_reward($.achievement, $.cur_stage, $.username);
      R.increment(R.slot($, "cur_stage"), 1, true);
      if (R.bool(c.f.function_exists("done_achievement_rev"))) {
        c.f.done_achievement_rev($.achievement_id, (R.bool((R.cmp($.cur_stage, $.max_lvl) >= 0)) ? 999 : $.cur_stage), $.username);
      }
    }
    return $.best_score;
    return null;
  });
  c.declare("raid_unlock_single_achievement", function rule_raid_unlock_single_achievement(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["aid","username","progress_val"]);
    if (_args.length <= 2) $.progress_val = 1;
    $.aid = R.copy(c.f.intval($.aid));
    $.username = R.str($.username);
    if (R.bool((R.bool((R.cmp($.aid, 0) <= 0)) || R.bool(R.eq($.username, "", true))))) {
      return false;
    }
    if (R.bool(c.f.function_exists("race_account_name"))) {
      $.username = R.copy(c.f.race_account_name($.username));
    }
    c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/achievement.func.php")), $, true, false);
    $.old_v = R.copy((R.bool(c.f.function_exists("fetch_achievement_rev")) ? c.f.intval(c.f.fetch_achievement_rev($.aid, $.username)) : 0));
    $.new_v = R.copy(c.f.max($.old_v, c.f.intval($.progress_val)));
    if (R.bool((R.bool(c.f.function_exists("update_achievement_rev")) && R.bool((R.bool(!R.eq($.new_v, $.old_v, true)) || R.bool(R.eq($.aid, 674, true))))))) {
      c.f.update_achievement_rev($.aid, $.username, $.new_v, R.eq($.aid, 674, true));
    }
    $.done = R.copy((R.bool(c.f.function_exists("check_achievement_rev")) ? c.f.intval(c.f.check_achievement_rev($.aid, $.username)) : 0));
    if (R.bool($.done)) {
      return false;
    }
    $.achievement = R.copy((R.bool(c.f.function_exists("get_achlist")) ? c.f.get_achlist($.aid) : R.record()));
    c.f.raid_grant_achievement_stage_reward($.achievement, 0, $.username);
    if (R.bool(c.f.function_exists("done_achievement_rev"))) {
      c.f.done_achievement_rev($.aid, 999, $.username);
    }
    return true;
    return null;
  });
  c.declare("raid_settle_achievements", function rule_raid_settle_achievements(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data","final_score","is_pve_win"], [0]);
    if (_args.length <= 2) $.is_pve_win = false;
    try {
      if (R.bool((R.bool(!R.bool(c.f.is_array($.data))) || R.bool(c.f.raid_is_bot_player($.data))))) {
        return 0;
      }
      if (R.bool(!R.eq(c.f.intval((R.bool((R.lookup($.data, "type") != null)) ? R.at($.data, "type") : 0)), 0, true))) {
        return 0;
      }
      $.username = R.copy((R.bool((R.lookup($.data, "name") != null)) ? R.str(R.at($.data, "name")) : ""));
      if (R.bool(R.eq($.username, "", true))) {
        return 0;
      }
      c.f.raid_routes_decode_clbpara(R.slot($, "data"));
      R.alias(R.slot($, "rstate"), R.child(R.child(R.slot($, "data"), "clbpara"), "raid"));
      $.final_score = R.copy(c.f.max(0, c.f.intval($.final_score)));
      $.best = R.copy(c.f.raid_award_score_achievement($.username, $.final_score));
      $.special_cnt = R.copy(c.f.intval((R.bool((R.lookup($.rstate, "special_stashed") != null)) ? R.at($.rstate, "special_stashed") : 0)));
      if (R.bool((R.bool((R.cmp($.special_cnt, 2) >= 0)) && R.bool((R.bool((R.cmp($.final_score, 0) > 0)) || R.bool($.is_pve_win)))))) {
        c.f.raid_unlock_single_achievement(670, $.username, $.special_cnt);
      }
      $.inherited = R.copy(c.f.intval((R.bool((R.lookup($.rstate, "corpse_inherited_score") != null)) ? R.at($.rstate, "corpse_inherited_score") : 0)));
      if (R.bool((R.bool((R.cmp($.inherited, 20000) >= 0)) && R.bool((R.bool((R.cmp($.final_score, 0) > 0)) || R.bool($.is_pve_win)))))) {
        c.f.raid_unlock_single_achievement(671, $.username, $.inherited);
      }
      $.peak_rp = R.copy(c.f.max(c.f.intval((R.bool((R.lookup($.data, "rp") != null)) ? R.at($.data, "rp") : 0)), c.f.intval((R.bool((R.lookup($.rstate, "peak_rp") != null)) ? R.at($.rstate, "peak_rp") : 0))));
      if (R.bool((R.bool((R.bool(!R.bool(!R.bool(R.lookup($.rstate, "escaped_charging_map")))) && R.bool((R.cmp($.peak_rp, 150) >= 0)))) && R.bool((R.bool((R.cmp($.final_score, 0) > 0)) || R.bool($.is_pve_win)))))) {
        c.f.raid_unlock_single_achievement(672, $.username, 1);
      }
      $.contrib = R.copy(c.f.intval((R.bool((R.lookup($.rstate, "pve_contribution") != null)) ? R.at($.rstate, "pve_contribution") : 0)));
      $.deployed = R.copy(c.f.intval((R.bool((R.lookup($.rstate, "parts_deployed") != null)) ? R.at($.rstate, "parts_deployed") : 0)));
      if (R.bool((R.bool($.is_pve_win) && R.bool((R.bool((R.cmp($.contrib, 15000) >= 0)) || R.bool((R.cmp($.deployed, 1) >= 0))))))) {
        c.f.raid_unlock_single_achievement(673, $.username, 1);
      }
      $.ev_state = R.copy((R.bool(c.f.function_exists("raid_event_state")) ? R.value(c.f.raid_event_state()) : R.value(c.f.raid_routes_state())));
      $.wipes = R.copy(c.f.intval((R.bool((R.lookup($.ev_state, "boss_wipes") != null)) ? R.at($.ev_state, "boss_wipes") : 0)));
      if (R.bool((R.bool((R.cmp($.wipes, 2) >= 0)) && R.bool((R.cmp($.final_score, 100000) >= 0))))) {
        c.f.raid_unlock_single_achievement(674, $.username, $.final_score);
      }
      return $.best;
      return null;
    } finally { R.release($); }
  });
  c.declare("raid_apply_rp_gain", function rule_raid_apply_rp_gain(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data","rp_delta","emit_hint"], [0]);
    if (_args.length <= 2) $.emit_hint = true;
    try {
      $.rp_delta = R.copy(c.f.intval($.rp_delta));
      if (R.bool((R.bool((R.cmp($.rp_delta, 0) <= 0)) || R.bool(!R.bool(c.f.is_array($.data)))))) {
        return 0;
      }
      if (R.bool(c.f.function_exists("rpup_rev"))) {
        c.f.rpup_rev(R.slot($, "data"), $.rp_delta);
      } else {
        R.child(R.slot($, "data"), "rp").value = R.add(c.f.intval((R.bool((R.lookup($.data, "rp") != null)) ? R.at($.data, "rp") : 0)), $.rp_delta);
      }
      c.f.raid_routes_decode_clbpara(R.slot($, "data"));
      $.cur_rp = R.copy(c.f.intval((R.bool((R.lookup($.data, "rp") != null)) ? R.at($.data, "rp") : 0)));
      if (R.bool((R.cmp($.cur_rp, c.f.intval((R.bool((R.lookup(R.lookup(R.lookup($.data, "clbpara", true), "raid", true), "peak_rp") != null)) ? R.at(R.at(R.at($.data, "clbpara"), "raid"), "peak_rp") : 0))) > 0))) {
        R.child(R.child(R.child(R.slot($, "data"), "clbpara"), "raid"), "peak_rp").value = R.copy($.cur_rp);
      }
      if (R.bool((R.bool($.emit_hint) && R.bool((R.cmp($.rp_delta, 25) >= 0))))) {
        c.f.raid_routes_log("⟪010772⟫", "yellow");
      }
      return $.rp_delta;
      return null;
    } finally { R.release($); }
  });
  c.declare("raid_record_stashed_item_entry", function rule_raid_record_stashed_item_entry(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data","item"], [0]);
    try {
      $.score = R.copy(c.f.raid_calculate_item_score($.item, true));
      $.is_treasure = R.copy((R.bool(c.f.raid_is_treasure_item($.item)) ? 1 : 0));
      $.rarity = R.copy(c.f.raid_get_treasure_rarity($.item));
      $.entry = R.dict([
        "name", R.str(R.at($.item, "itm")),
        "kind", R.str(R.at($.item, "itmk")),
        "effect", R.copy(R.at($.item, "itme")),
        "durability", R.copy(R.at($.item, "itms")),
        "attributes", R.str(R.at($.item, "itmsk")),
        "score", R.copy(c.f.intval($.score)),
        "treasure", R.copy($.is_treasure)
      ]);
      R.child(R.child(R.child(R.child(R.slot($, "data"), "clbpara"), "raid"), "stored_items")).value = R.copy($.entry);
      R.modify(R.child(R.child(R.child(R.slot($, "data"), "clbpara"), "raid"), "score"), "+", c.f.intval($.score));
      if (R.bool((R.cmp($.rarity, 5) >= 0))) {
        R.child(R.child(R.child(R.slot($, "data"), "clbpara"), "raid"), "special_stashed").value = R.add(c.f.intval((R.bool((R.lookup(R.lookup(R.lookup($.data, "clbpara", true), "raid", true), "special_stashed") != null)) ? R.at(R.at(R.at($.data, "clbpara"), "raid"), "special_stashed") : 0)), 1);
      }
      return R.dict(["entry", R.copy($.entry), "score", R.copy(c.f.intval($.score)), "rarity", R.copy($.rarity)]);
      return null;
    } finally { R.release($); }
  });
  c.declare("raid_auto_stash_carried_treasures", function rule_raid_auto_stash_carried_treasures(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data"], [0]);
    try {
      c.f.raid_routes_decode_clbpara(R.slot($, "data"));
      $.auto_count = 0;
      $.auto_score = 0;
      _loop6: for (($.i = 0); R.bool(((R.cmp($.i, 6) <= 0))); R.increment(R.slot($, "i"), 1, true)) {
        c.tick();
        $.item = R.copy(c.f.raid_get_item_from_slot($.data, $.i));
        if (R.bool((R.bool((R.bool(!R.bool(c.f.raid_is_item_present($.item))) || R.bool(c.f.raid_is_protected_item($.item)))) || R.bool(!R.bool(c.f.raid_is_treasure_item($.item)))))) {
          continue _loop6;
        }
        $.res = R.copy(c.f.raid_record_stashed_item_entry(R.slot($, "data"), $.item));
        c.f.raid_clear_item_slot(R.slot($, "data"), $.i);
        R.increment(R.slot($, "auto_count"), 1, true);
        R.modify(R.slot($, "auto_score"), "+", R.at($.res, "score"));
      }
      if (R.bool((R.bool(!R.bool(!R.bool(R.lookup(R.lookup(R.lookup($.data, "clbpara", true), "raid_tl", true), "pouch")))) && R.bool(c.f.is_array(R.at(R.at(R.at($.data, "clbpara"), "raid_tl"), "pouch")))))) {
        $.rem_pouch = R.record();
        const _loop7Source = R.at(R.at(R.at($.data, "clbpara"), "raid_tl"), "pouch");
        _loop7: for (const _loop7Key of R.keys(_loop7Source)) {
          c.tick();
          $.p_item = R.copy(_loop7Source[_loop7Key]);
          if (R.bool((R.bool((R.bool(c.f.raid_is_item_present($.p_item)) && R.bool(!R.bool(c.f.raid_is_protected_item($.p_item))))) && R.bool(c.f.raid_is_treasure_item($.p_item))))) {
            $.res = R.copy(c.f.raid_record_stashed_item_entry(R.slot($, "data"), $.p_item));
            R.increment(R.slot($, "auto_count"), 1, true);
            R.modify(R.slot($, "auto_score"), "+", R.at($.res, "score"));
          } else {
            R.child(R.slot($, "rem_pouch")).value = R.copy($.p_item);
          }
        }
        R.child(R.child(R.child(R.slot($, "data"), "clbpara"), "raid_tl"), "pouch").value = R.copy($.rem_pouch);
      }
      if (R.bool((R.cmp($.auto_count, 0) > 0))) {
        c.f.raid_routes_log(event("banked",{count:$.auto_count,score:$.auto_score}),"lime");
      }
      return $.auto_score;
      return null;
    } finally { R.release($); }
  });
  c.declare("raid_store_item", function rule_raid_store_item(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data","slot"], [0]);
    try {
      $.slot = R.copy(c.f.intval($.slot));
      c.f.raid_routes_decode_clbpara(R.slot($, "data"));
      if (R.bool((R.bool((R.bool(!R.bool(c.f.raid_can_use_route_command($.data))) || R.bool((R.cmp($.slot, 0) < 0)))) || R.bool((R.cmp($.slot, 6) > 0))))) {
        c.f.raid_routes_log("⟪010776⟫", "red");
        return false;
      }
      $.item = R.copy(c.f.raid_get_item_from_slot($.data, $.slot));
      if (R.bool(!R.bool(c.f.raid_is_item_present($.item)))) {
        c.f.raid_routes_log("⟪010777⟫", "red");
        return false;
      }
      $.pve = R.copy(c.f.raid_get_config("pve"));
      $.warp_name = R.copy((R.bool((R.lookup($.pve, "warp_item_name") != null)) ? R.at($.pve, "warp_item_name") : "⟦i02623⟧"));
      if (R.bool((R.bool(c.f.raid_is_protected_item($.item)) || R.bool(R.eq(R.at($.item, "itm"), $.warp_name, true))))) {
        c.f.raid_routes_log("⟪010778⟫", "red");
        return false;
      }
      $.scoring = R.copy(c.f.raid_get_config("scoring"));
      $.shop_mult = R.copy((R.bool((R.lookup($.scoring, "shop_item_score_multiplier") != null)) ? c.f.floatval(R.at($.scoring, "shop_item_score_multiplier")) : 0.0));
      if (R.bool((R.bool(c.f.raid_is_shop_item($.item)) && R.bool((R.cmp($.shop_mult, 0.0) <= 0))))) {
        c.f.raid_routes_log("⟪010779⟫", "yellow");
        return false;
      }
      $.res = R.copy(c.f.raid_record_stashed_item_entry(R.slot($, "data"), $.item));
      $.entry = R.copy(R.at($.res, "entry"));
      $.score = R.copy(R.at($.res, "score"));
      $.rarity = R.copy(R.at($.res, "rarity"));
      c.f.raid_clear_item_slot(R.slot($, "data"), $.slot);
      c.f.raid_routes_log((R.str((R.str((R.str((R.str("⟪010780⟫") + R.str(R.at($.entry, "name")))) + R.str("⟪010781⟫ "))) + R.str($.score))) + R.str(" ⟪010775⟫")), "lime");
      $.rp_cfg = R.copy(c.f.raid_get_config("rp"));
      $.per_1k = R.copy((R.bool((R.lookup($.rp_cfg, "stash_rp_per_1000_score") != null)) ? c.f.intval(R.at($.rp_cfg, "stash_rp_per_1000_score")) : 5));
      $.sp_bonus = R.copy((R.bool((R.bool((R.cmp($.rarity, 5) >= 0)) && R.bool((R.lookup($.rp_cfg, "special_treasure_bonus_rp") != null)))) ? c.f.intval(R.at($.rp_cfg, "special_treasure_bonus_rp")) : 0));
      $.rp_gain = R.add((R.bool((R.cmp($.per_1k, 0) > 0)) ? (R.num(c.f.intval(c.f.floor(R.arithmetic($.score, "/", 1000)))) * R.num($.per_1k)) : 0), c.f.max(0, $.sp_bonus));
      if (R.bool((R.cmp($.rp_gain, 0) > 0))) {
        c.f.raid_apply_rp_gain(R.slot($, "data"), $.rp_gain, true);
      }
      c.f.raid_sync_tasks(R.slot($, "data"), false);
      return true;
      return null;
    } finally { R.release($); }
  });
  c.declare("raid_routes_clear_extracted_body", function rule_raid_routes_clear_extracted_body(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data"], [0]);
    try {
      R.alias(R.slot($, "nosta"), R.slot(c.globals, "nosta"));
      R.alias(R.slot($, "now"), R.slot(c.globals, "now"));
      const _loop8Source = R.list(["wep", "wep2", "arb", "arh", "ara", "arf", "art"]);
      _loop8: for (const _loop8Key of R.keys(_loop8Source)) {
        c.tick();
        $.equip = R.copy(_loop8Source[_loop8Key]);
        R.child(R.slot($, "data"), $.equip).value = R.copy((R.bool(R.eq($.equip, "wep", true)) ? "⟦i00428⟧" : ""));
        R.child(R.slot($, "data"), (R.str($.equip) + R.str("k"))).value = R.copy((R.bool(R.eq($.equip, "wep", true)) ? "WN" : ""));
        R.child(R.slot($, "data"), (R.str($.equip) + R.str("e"))).value = 0;
        R.child(R.slot($, "data"), (R.str($.equip) + R.str("s"))).value = R.copy((R.bool(R.eq($.equip, "wep", true)) ? $.nosta : 0));
        R.child(R.slot($, "data"), (R.str($.equip) + R.str("sk"))).value = "";
        if (R.bool(c.f.array_key_exists((R.str($.equip) + R.str("para")), $.data))) {
          R.child(R.slot($, "data"), (R.str($.equip) + R.str("para"))).value = "";
        }
      }
      _loop9: for (($.i = 0); R.bool(((R.cmp($.i, 6) <= 0))); R.increment(R.slot($, "i"), 1, true)) {
        c.tick();
        c.f.raid_clear_item_slot(R.slot($, "data"), $.i);
      }
      if (R.bool(!R.bool(!R.bool(R.lookup(R.lookup(R.lookup($.data, "clbpara", true), "raid_tl", true), "pouch"))))) {
        R.child(R.child(R.child(R.slot($, "data"), "clbpara"), "raid_tl"), "pouch").value = R.record();
      }
      $.states = R.copy(c.f.raid_get_config("states"));
      R.child(R.slot($, "data"), "hp").value = 0;
      R.child(R.slot($, "data"), "state").value = R.copy((R.bool((R.lookup($.states, "extraction") != null)) ? c.f.intval(R.at($.states, "extraction")) : 63));
      R.child(R.slot($, "data"), "pls").value = 254;
      R.child(R.slot($, "data"), "pgroup").value = 0;
      R.child(R.slot($, "data"), "money").value = 0;
      R.child(R.slot($, "data"), "bid").value = 0;
      R.child(R.slot($, "data"), "action").value = "";
      R.child(R.slot($, "data"), "endtime").value = R.copy((R.bool(($.now != null)) ? $.now : c.f.time()));
      return null;
    } finally { R.release($); }
  });
  c.declare("raid_extract_player", function rule_raid_extract_player(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data"], [0]);
    try {
      R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
      R.alias(R.slot($, "tablepre"), R.slot(c.globals, "tablepre"));
      R.alias(R.slot($, "now"), R.slot(c.globals, "now"));
      c.f.raid_routes_decode_clbpara(R.slot($, "data"));
      if (R.bool(!R.bool(c.f.raid_can_use_route_command($.data)))) {
        c.f.raid_routes_log("⟪010782⟫", "red");
        return false;
      }
      $.part_ids = R.record();
      _loop10: for (($.i = 0); R.bool(((R.cmp($.i, 6) <= 0))); R.increment(R.slot($, "i"), 1, true)) {
        c.tick();
        $.part_id = R.copy(c.f.raid_get_part_id_from_item(c.f.raid_get_item_from_slot($.data, $.i)));
        if (R.bool(!R.eq($.part_id, "", true))) {
          R.child(R.slot($, "part_ids")).value = R.copy($.part_id);
        }
      }
      const _loop11Source = c.f.array_unique($.part_ids);
      _loop11: for (const _loop11Key of R.keys(_loop11Source)) {
        c.tick();
        $.part_id = R.copy(_loop11Source[_loop11Key]);
        c.f.raid_retransmit_seal_part($.part_id, R.list([R.copy(c.f.intval(R.at($.data, "pls")))]), R.slot($, "data"), "⟪010783⟫");
      }
      c.f.raid_auto_stash_carried_treasures(R.slot($, "data"));
      $.final_score = R.copy(c.f.intval(R.at(R.at(R.at($.data, "clbpara"), "raid"), "score")));
      R.child(R.child(R.child(R.slot($, "data"), "clbpara"), "raid"), "final_score").value = R.copy($.final_score);
      R.child(R.child(R.child(R.slot($, "data"), "clbpara"), "raid"), "extracted").value = 1;
      c.f.raid_settle_achievements(R.slot($, "data"), $.final_score, false);
      c.f.raid_routes_clear_extracted_body(R.slot($, "data"));
      if (R.bool(c.f.function_exists("addnews"))) {
        c.f.addnews($.now, "raid_extract", R.at($.data, "name"), $.final_score);
      }
      c.f.raid_routes_log((R.str((R.str("⟪010784⟫ ") + R.str($.final_score))) + R.str(" ⟪010775⟫")), "lime");
      if (R.bool((R.cmp($.final_score, 0) > 0))) {
        c.f.raid_routes_log("⟪010785⟫", "cyan");
      } else {
        c.f.raid_routes_log("⟪010786⟫", "cyan");
      }
      if (R.bool(c.f.function_exists("player_save"))) {
        c.f.player_save($.data);
      }
      if (R.bool(c.f.function_exists("save_gameinfo"))) {
        c.f.save_gameinfo();
      }
      if (R.bool((R.bool(($.db != null && $.tablepre != null)) && R.bool(c.f.function_exists("gameover"))))) {
        if (R.bool(c.f.raid_should_end_for_no_humans(null, $.data))) {
          c.f.gameover($.now, "end1");
        }
      }
      return true;
      return null;
    } finally { R.release($); }
  });
  c.declare("raid_claim_corpse_ledger", function rule_raid_claim_corpse_ledger(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data","corpse_pid"], [0]);
    if (_args.length <= 1) $.corpse_pid = 0;
    try {
      R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
      R.alias(R.slot($, "tablepre"), R.slot(c.globals, "tablepre"));
      R.alias(R.slot($, "bid"), R.slot(c.globals, "bid"));
      c.f.raid_routes_decode_clbpara(R.slot($, "data"));
      if (R.bool(!R.bool(c.f.raid_can_use_route_command($.data, true)))) {
        c.f.raid_routes_log("⟪010787⟫", "red");
        return false;
      }
      $.corpse_pid = R.copy(c.f.intval((R.bool($.corpse_pid) ? $.corpse_pid : $.bid)));
      if (R.bool((R.bool((R.cmp($.corpse_pid, 0) <= 0)) || R.bool(R.eq($.corpse_pid, c.f.intval(R.at($.data, "pid")), true))))) {
        c.f.raid_routes_log("⟪010788⟫", "red");
        return false;
      }
      $.result = R.copy($.db.query(("SELECT * FROM " + R.str($.tablepre) + "players WHERE pid='" + R.str($.corpse_pid) + "' AND hp<=0 LIMIT 1")));
      if (R.bool(!R.bool($.db.num_rows($.result)))) {
        c.f.raid_routes_log("⟪010789⟫", "red");
        return false;
      }
      $.corpse = R.copy($.db.fetch_array($.result));
      $.corpse_clbpara_raw = R.copy((R.bool((R.lookup($.corpse, "clbpara") != null)) ? R.str(R.at($.corpse, "clbpara")) : ""));
      c.f.raid_routes_decode_clbpara(R.slot($, "corpse"));
      if (R.bool((R.bool(!R.eq(c.f.intval(R.at($.corpse, "pls")), c.f.intval(R.at($.data, "pls")), true)) || R.bool(R.eq(c.f.intval(R.at($.corpse, "state")), 63, true))))) {
        c.f.raid_routes_log("⟪010790⟫", "red");
        return false;
      }
      R.alias(R.slot($, "ledger"), R.child(R.child(R.slot($, "corpse"), "clbpara"), "raid"));
      if (R.bool((R.bool(!R.bool(!R.bool(R.lookup($.ledger, "ledger_claimed")))) || R.bool((R.bool(!R.bool(R.lookup($.ledger, "score"))) && R.bool(!R.bool(R.lookup($.ledger, "stored_items")))))))) {
        c.f.raid_routes_log("⟪010791⟫", "red");
        return false;
      }
      $.finder_pid = R.copy(c.f.intval(R.at($.data, "pid")));
      $.finder_result = R.copy($.db.query(("SELECT clbpara FROM " + R.str($.tablepre) + "players WHERE pid='" + R.str($.finder_pid) + "' LIMIT 1")));
      if (R.bool(!R.bool($.db.num_rows($.finder_result)))) {
        c.f.raid_routes_log("⟪010792⟫", "red");
        return false;
      }
      $.finder_row = R.copy($.db.fetch_array($.finder_result));
      $.finder_clbpara_raw = R.copy((R.bool((R.lookup($.finder_row, "clbpara") != null)) ? R.str(R.at($.finder_row, "clbpara")) : ""));
      $.score = R.copy(c.f.intval(R.at($.ledger, "score")));
      $.items = R.copy((R.bool((R.bool(!R.bool(!R.bool(R.lookup($.ledger, "stored_items")))) && R.bool(c.f.is_array(R.at($.ledger, "stored_items"))))) ? R.at($.ledger, "stored_items") : R.record()));
      R.child(R.slot($, "ledger"), "score").value = 0;
      R.child(R.slot($, "ledger"), "stored_items").value = R.record();
      R.child(R.slot($, "ledger"), "ledger_claimed").value = 1;
      $.finder_clbpara_new = R.copy(R.at($.data, "clbpara"));
      R.modify(R.child(R.child(R.slot($, "finder_clbpara_new"), "raid"), "score"), "+", $.score);
      R.child(R.child(R.slot($, "finder_clbpara_new"), "raid"), "corpse_inherited_score").value = R.add(c.f.intval((R.bool((R.lookup(R.lookup($.finder_clbpara_new, "raid", true), "corpse_inherited_score") != null)) ? R.at(R.at($.finder_clbpara_new, "raid"), "corpse_inherited_score") : 0)), $.score);
      R.child(R.child(R.slot($, "finder_clbpara_new"), "raid"), "stored_items").value = R.copy(c.f.array_merge(R.at(R.at($.finder_clbpara_new, "raid"), "stored_items"), $.items));
      $.corpse_old_para_sql = R.copy(c.f.raid_mysql_string_literal($.corpse_clbpara_raw));
      $.corpse_new_para_sql = R.copy(c.f.raid_mysql_string_literal(c.f.raid_encode_itempara(R.at($.corpse, "clbpara"))));
      $.finder_old_para_sql = R.copy(c.f.raid_mysql_string_literal($.finder_clbpara_raw));
      $.finder_new_para_sql = R.copy(c.f.raid_mysql_string_literal(c.f.raid_encode_itempara($.finder_clbpara_new)));
      $.finder_pls = R.copy(c.f.intval(R.at($.data, "pls")));
      $.db.query((R.str((R.str((R.str((R.str((R.str((R.str(("UPDATE " + R.str($.tablepre) + "players AS corpse ")) + R.str(("INNER JOIN " + R.str($.tablepre) + "players AS finder ON finder.pid='" + R.str($.finder_pid) + "' ")))) + R.str(("SET corpse.clbpara=" + R.str($.corpse_new_para_sql) + ", finder.clbpara=" + R.str($.finder_new_para_sql) + " ")))) + R.str(("WHERE corpse.pid='" + R.str($.corpse_pid) + "' AND corpse.hp<=0 AND corpse.state<>63 AND corpse.pls='" + R.str($.finder_pls) + "' ")))) + R.str(("AND BINARY COALESCE(corpse.clbpara,'')=" + R.str($.corpse_old_para_sql) + " ")))) + R.str(("AND finder.type=0 AND finder.hp>0 AND finder.state<10 AND finder.pls='" + R.str($.finder_pls) + "' ")))) + R.str(("AND BINARY COALESCE(finder.clbpara,'')=" + R.str($.finder_old_para_sql)))));
      $.affected_rows = R.copy(c.f.intval($.db.affected_rows()));
      if (R.bool(!R.eq($.affected_rows, 2, true))) {
        c.f.raid_routes_log("⟪010793⟫", "red");
        return false;
      }
      R.child(R.slot($, "data"), "clbpara").value = R.copy($.finder_clbpara_new);
      c.f.raid_routes_log(event("claimed",{score:$.score,count:c.f.count($.items)}),"lime");
      $.rp_cfg = R.copy(c.f.raid_get_config("rp"));
      $.corpse_rp_rate = R.copy((R.bool((R.lookup($.rp_cfg, "corpse_ledger_rp_per_1000_score") != null)) ? c.f.intval(R.at($.rp_cfg, "corpse_ledger_rp_per_1000_score")) : 8));
      if (R.bool((R.bool((R.cmp($.corpse_rp_rate, 0) > 0)) && R.bool((R.cmp($.score, 1000) >= 0))))) {
        c.f.raid_apply_rp_gain(R.slot($, "data"), (R.num(c.f.intval(c.f.floor(R.arithmetic($.score, "/", 1000)))) * R.num($.corpse_rp_rate)), true);
      }
      c.f.raid_sync_tasks(R.slot($, "data"), false);
      return true;
      return null;
    } finally { R.release($); }
  });
  c.declare("raid_routes_build_treasure_candidate", function rule_raid_routes_build_treasure_candidate(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["special"]);
    if (_args.length <= 0) $.special = false;
    if (R.bool(c.f.function_exists("raid_generate_treasure_item"))) {
      return c.f.raid_generate_treasure_item((R.bool($.special) ? "special" : "normal"));
    }
    $.treasure = R.copy(c.f.raid_get_config("treasure"));
    $.kind = R.copy((R.bool((R.lookup($.treasure, "item_kind") != null)) ? R.at($.treasure, "item_kind") : "RAIDT"));
    if (R.bool((R.bool($.special) && R.bool(!R.bool(!R.bool(R.lookup($.treasure, "special"))))))) {
      $.cfg = R.copy(R.at(R.at($.treasure, "special"), c.f.array_rand(R.at($.treasure, "special"))));
      $.sp_para = R.dict(["raid_treasure", R.dict(["rarity", R.copy(c.f.intval(R.at($.cfg, "rarity"))), "value", R.copy(c.f.intval(R.at($.cfg, "value"))), "special", 1])]);
      if (R.bool(!R.bool(!R.bool(R.lookup($.cfg, "lore"))))) {
        R.child(R.slot($, "sp_para"), "lore").value = R.copy(c.f.trim(R.str(R.at($.cfg, "lore"))));
      }
      return R.dict([
        "itm", R.copy(R.at($.cfg, "name")),
        "itmk", R.copy($.kind),
        "itme", R.copy(c.f.intval(R.at($.cfg, "rarity"))),
        "itms", 1,
        "itmsk", R.copy((R.bool((R.lookup($.treasure, "item_special") != null)) ? R.at($.treasure, "item_special") : "Z")),
        "itmpara", R.copy(c.f.raid_encode_itempara($.sp_para))
      ]);
    }
    $.normal = R.copy((R.bool((R.lookup($.treasure, "normal") != null)) ? R.at($.treasure, "normal") : R.record()));
    $.prefix = R.copy((R.bool(!R.bool(!R.bool(R.lookup($.normal, "prefixes")))) ? R.at(R.at($.normal, "prefixes"), c.f.array_rand(R.at($.normal, "prefixes"))) : ""));
    $.name = R.copy((R.bool(!R.bool(!R.bool(R.lookup($.normal, "names")))) ? R.at(R.at($.normal, "names"), c.f.array_rand(R.at($.normal, "names"))) : "⟪010797⟫"));
    $.suffix = R.copy((R.bool(!R.bool(!R.bool(R.lookup($.normal, "suffixes")))) ? R.at(R.at($.normal, "suffixes"), c.f.array_rand(R.at($.normal, "suffixes"))) : ""));
    $.rarity_range = R.copy((R.bool((R.lookup($.normal, "rarity_range") != null)) ? R.at($.normal, "rarity_range") : R.list([1, 4])));
    $.value_range = R.copy((R.bool((R.lookup($.normal, "value_range") != null)) ? R.at($.normal, "value_range") : R.list([300, 6000])));
    $.rarity = R.copy(c.f.rand(c.f.intval(R.at($.rarity_range, 0)), c.f.intval(R.at($.rarity_range, 1))));
    $.value = R.copy(c.f.rand(c.f.intval(R.at($.value_range, 0)), c.f.intval(R.at($.value_range, 1))));
    return R.dict([
      "itm", (R.str((R.str($.prefix) + R.str($.name))) + R.str($.suffix)),
      "itmk", R.copy($.kind),
      "itme", R.copy($.rarity),
      "itms", 1,
      "itmsk", "",
      "itmpara", R.copy(c.f.raid_encode_itempara(R.dict(["raid_treasure", R.dict(["rarity", R.copy($.rarity), "value", R.copy($.value)])])))
    ]);
    return null;
  });
  c.declare("raid_is_pve_material", function rule_raid_is_pve_material(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["item","material"]);
    if (_args.length <= 1) $.material = null;
    try {
      if (R.bool(R.eq($.material, null, true))) {
        R.alias(R.slot($, "state"), c.f.raid_routes_state());
        $.material = R.copy((R.bool((R.lookup($.state, "material") != null)) ? R.at($.state, "material") : R.record()));
      }
      if (R.bool((R.bool(!R.bool(R.lookup($.material, "itm"))) || R.bool(!R.bool(R.lookup($.item, "itm")))))) {
        return false;
      }
      if (R.bool(!R.eq(R.str(R.at($.item, "itm")), R.str(R.at($.material, "itm")), true))) {
        return false;
      }
      if (R.bool((R.bool(!R.bool(!R.bool(R.lookup($.material, "itmk")))) && R.bool(!R.eq(R.str(R.at($.item, "itmk")), R.str(R.at($.material, "itmk")), true))))) {
        return false;
      }
      return true;
      return null;
    } finally { R.release($); }
  });
  c.declare("raid_is_stackable_pve_material", function rule_raid_is_stackable_pve_material(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["item"]);
    try {
      R.alias(R.slot($, "nosta"), R.slot(c.globals, "nosta"));
      if (R.bool(c.f.raid_is_treasure_item($.item))) {
        return false;
      }
      $.itms = R.copy((R.bool((R.lookup($.item, "itms") != null)) ? R.at($.item, "itms") : 0));
      if (R.bool((R.bool((R.bool(R.eq($.itms, $.nosta, true)) || R.bool(R.eq($.itms, R.str($.nosta), true)))) || R.bool((R.cmp(c.f.intval($.itms), 1) <= 0))))) {
        return false;
      }
      $.kind = R.copy((R.bool((R.lookup($.item, "itmk") != null)) ? R.str(R.at($.item, "itmk")) : ""));
      return R.bool(c.f.preg_match("/^(WC|WD|WF|Y|B|C|TN|GA|GB|H|P|V|M)/", $.kind));
      return null;
    } finally { R.release($); }
  });
  c.declare("raid_pve_unit_score", function rule_raid_pve_unit_score(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["item"]);
    $.para = R.copy(c.f.raid_decode_itempara((R.bool((R.lookup($.item, "itmpara") != null)) ? R.at($.item, "itmpara") : "")));
    if (R.bool(!R.bool(!R.bool(R.lookup($.para, "raid_pve_supply_value"))))) {
      return c.f.max(1, c.f.intval(R.at($.para, "raid_pve_supply_value")));
    }
    if (R.bool(c.f.raid_is_stackable_pve_material($.item))) {
      $.unit = R.copy($.item);
      R.child(R.slot($, "unit"), "itms").value = 1;
      return c.f.max(1, c.f.raid_calculate_item_score($.unit, true));
    }
    return c.f.max(1, c.f.raid_calculate_item_score($.item, true));
    return null;
  });
  c.declare("raid_pve_item_score", function rule_raid_pve_item_score(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["item"]);
    if (R.bool(c.f.raid_is_stackable_pve_material($.item))) {
      return (R.num(c.f.raid_pve_unit_score($.item)) * R.num(c.f.max(1, c.f.intval(R.at($.item, "itms")))));
    }
    $.para = R.copy(c.f.raid_decode_itempara((R.bool((R.lookup($.item, "itmpara") != null)) ? R.at($.item, "itmpara") : "")));
    if (R.bool(!R.bool(!R.bool(R.lookup($.para, "raid_pve_supply_value"))))) {
      return c.f.max(1, c.f.intval(R.at($.para, "raid_pve_supply_value")));
    }
    return c.f.raid_calculate_item_score($.item, true);
    return null;
  });
  c.declare("raid_ensure_pve_material_supply", function rule_raid_ensure_pve_material_supply(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["current_data","announce"]);
    if (_args.length <= 0) $.current_data = null;
    if (_args.length <= 1) $.announce = false;
    try {
      R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
      R.alias(R.slot($, "tablepre"), R.slot(c.globals, "tablepre"));
      R.alias(R.slot($, "now"), R.slot(c.globals, "now"));
      if (R.bool(!R.bool(($.db != null && $.tablepre != null)))) {
        return 0;
      }
      R.alias(R.slot($, "state"), c.f.raid_routes_state());
      if (R.bool((R.bool(!R.bool(!R.bool(R.lookup($.state, "parts_released")))) || R.bool(!R.bool(R.lookup(R.lookup($.state, "material", true), "itm")))))) {
        return 0;
      }
      $.pve = R.copy(c.f.raid_get_config("pve"));
      $.target = R.copy((R.bool((R.lookup($.pve, "data_target") != null)) ? c.f.intval(R.at($.pve, "data_target")) : 50000));
      $.progress = R.copy(c.f.intval((R.bool((R.lookup($.state, "progress") != null)) ? R.at($.state, "progress") : 0)));
      if (R.bool((R.cmp($.progress, $.target) >= 0))) {
        return 0;
      }
      $.margin = R.copy((R.bool((R.lookup($.pve, "material_supply_margin") != null)) ? c.f.floatval(R.at($.pve, "material_supply_margin")) : 1.25));
      $.need = R.copy(c.f.max(1, c.f.intval(c.f.ceil((R.num((R.num($.target) - R.num($.progress))) * R.num($.margin))))));
      $.material = R.copy(R.at($.state, "material"));
      $.current_value = 0;
      $.result = R.copy($.db.query(("SELECT * FROM " + R.str($.tablepre) + "mapitem WHERE itms<>'0'")));
      _loop12: while (R.bool(($.item = R.copy($.db.fetch_array($.result))))) {
        c.tick();
        if (R.bool(!R.bool(c.f.raid_routes_location_is_safe(c.f.intval(R.at($.item, "pls")))))) {
          continue _loop12;
        }
        if (R.bool(c.f.raid_is_pve_material($.item, $.material))) {
          R.modify(R.slot($, "current_value"), "+", c.f.raid_pve_item_score($.item));
        }
      }
      $.current_pid = R.copy((R.bool(c.f.is_array($.current_data)) ? c.f.intval((R.bool((R.lookup($.current_data, "pid") != null)) ? R.at($.current_data, "pid") : 0)) : 0));
      $.p_res = R.copy($.db.query(("SELECT * FROM " + R.str($.tablepre) + "players WHERE type=0 AND hp>0")));
      _loop13: while (R.bool(($.prow = R.copy($.db.fetch_array($.p_res))))) {
        c.tick();
        if (R.bool((R.bool((R.cmp($.current_pid, 0) > 0)) && R.bool(R.eq(c.f.intval(R.at($.prow, "pid")), $.current_pid, true))))) {
          continue _loop13;
        }
        if (R.bool(c.f.raid_is_bot_player($.prow))) {
          continue _loop13;
        }
        _loop14: for (($.s = 0); R.bool(((R.cmp($.s, 6) <= 0))); R.increment(R.slot($, "s"), 1, true)) {
          c.tick();
          $.held = R.copy(c.f.raid_get_item_from_slot($.prow, $.s));
          if (R.bool((R.bool(c.f.raid_is_item_present($.held)) && R.bool(c.f.raid_is_pve_material($.held, $.material))))) {
            R.modify(R.slot($, "current_value"), "+", c.f.raid_pve_item_score($.held));
          }
        }
      }
      if (R.bool((R.bool((R.bool((R.bool((R.cmp($.current_pid, 0) > 0)) && R.bool(R.eq(c.f.intval((R.bool((R.lookup($.current_data, "type") != null)) ? R.at($.current_data, "type") : 0)), 0, true)))) && R.bool(!R.bool(c.f.raid_is_bot_player($.current_data))))) && R.bool((R.cmp(c.f.intval((R.bool((R.lookup($.current_data, "hp") != null)) ? R.at($.current_data, "hp") : 0)), 0) > 0))))) {
        _loop15: for (($.s = 0); R.bool(((R.cmp($.s, 6) <= 0))); R.increment(R.slot($, "s"), 1, true)) {
          c.tick();
          $.held = R.copy(c.f.raid_get_item_from_slot($.current_data, $.s));
          if (R.bool((R.bool(c.f.raid_is_item_present($.held)) && R.bool(c.f.raid_is_pve_material($.held, $.material))))) {
            R.modify(R.slot($, "current_value"), "+", c.f.raid_pve_item_score($.held));
          }
        }
      }
      if (R.bool((R.cmp($.current_value, $.need) >= 0))) {
        return 0;
      }
      $.full_need = R.copy(c.f.max($.target, c.f.intval(c.f.ceil((R.num($.target) * R.num($.margin))))));
      $.per_supply = R.copy(c.f.max(500, c.f.intval(c.f.ceil(R.arithmetic($.full_need, "/", 24)))));
      $.spawned = 0;
      _loop16: while (R.bool((R.cmp($.current_value, $.need) < 0))) {
        c.tick();
        $.supply = R.copy($.material);
        if (R.bool(c.f.raid_is_stackable_pve_material($.supply))) {
          R.child(R.slot($, "supply"), "itms").value = 1;
        }
        $.para = R.copy(c.f.raid_decode_itempara((R.bool((R.lookup($.supply, "itmpara") != null)) ? R.at($.supply, "itmpara") : "")));
        if (R.bool(!R.bool(c.f.raid_is_treasure_item($.supply)))) {
          R.child(R.slot($, "para"), "raid_pve_supply_value").value = R.copy($.per_supply);
        }
        R.child(R.slot($, "supply"), "itmpara").value = R.copy(c.f.raid_encode_itempara($.para));
        R.child(R.slot($, "supply"), "pls").value = R.copy(c.f.raid_routes_pick_location());
        $.db.array_insert((R.str($.tablepre) + "mapitem"), R.dict([
          "itm", R.copy(R.at($.supply, "itm")),
          "itmk", R.copy(R.at($.supply, "itmk")),
          "itme", R.copy(R.at($.supply, "itme")),
          "itms", R.copy(R.at($.supply, "itms")),
          "itmsk", R.copy(R.at($.supply, "itmsk")),
          "itmpara", R.copy(R.at($.supply, "itmpara")),
          "pls", R.copy(R.at($.supply, "pls"))
        ]));
        R.modify(R.slot($, "current_value"), "+", c.f.raid_pve_item_score($.supply));
        R.increment(R.slot($, "spawned"), 1, true);
      }
      if (R.bool((R.bool((R.bool($.announce) && R.bool((R.cmp($.spawned, 0) > 0)))) && R.bool(c.f.function_exists("systemputchat"))))) {
        c.f.systemputchat($.now, "raid_pve_supply", "⟪010798⟫");
      }
      return $.spawned;
      return null;
    } finally { R.release($); }
  });
  c.declare("raid_get_pve_material_hint_locations", function rule_raid_get_pve_material_hint_locations(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["limit"]);
    if (_args.length <= 0) $.limit = 3;
    try {
      R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
      R.alias(R.slot($, "tablepre"), R.slot(c.globals, "tablepre"));
      if (R.bool(!R.bool(($.db != null && $.tablepre != null)))) {
        return R.record();
      }
      R.alias(R.slot($, "state"), c.f.raid_routes_state());
      if (R.bool(!R.bool(R.lookup(R.lookup($.state, "material", true), "itm")))) {
        return R.record();
      }
      $.material = R.copy(R.at($.state, "material"));
      $.by_pls = R.record();
      $.result = R.copy($.db.query(("SELECT * FROM " + R.str($.tablepre) + "mapitem WHERE itms<>'0'")));
      _loop17: while (R.bool(($.item = R.copy($.db.fetch_array($.result))))) {
        c.tick();
        $.pls = R.copy(c.f.intval(R.at($.item, "pls")));
        if (R.bool(!R.bool(c.f.raid_routes_location_is_safe($.pls)))) {
          continue _loop17;
        }
        if (R.bool(!R.bool(c.f.raid_is_pve_material($.item, $.material)))) {
          continue _loop17;
        }
        if (R.bool(!R.bool((R.lookup($.by_pls, $.pls) != null)))) {
          R.child(R.slot($, "by_pls"), $.pls).value = 0;
        }
        R.modify(R.child(R.slot($, "by_pls"), $.pls), "+", c.f.max(1, c.f.raid_pve_item_score($.item)));
      }
      if (R.bool(!R.bool($.by_pls))) {
        return R.record();
      }
      c.f.arsort(R.slot($, "by_pls"), c.constant("SORT_NUMERIC"));
      $.names = R.record();
      const _loop18Source = c.f.array_slice(c.f.array_keys($.by_pls), 0, c.f.max(1, c.f.intval($.limit)));
      _loop18: for (const _loop18Key of R.keys(_loop18Source)) {
        c.tick();
        $.pls = R.copy(_loop18Source[_loop18Key]);
        R.child(R.slot($, "names")).value = (R.str((R.str("【") + R.str(c.f.raid_routes_location_name(c.f.intval($.pls))))) + R.str("】"));
      }
      return $.names;
      return null;
    } finally { R.release($); }
  });
  c.declare("raid_initialize_pve_route", function rule_raid_initialize_pve_route(..._args) {
    const $ = R.bindArgs(R.scope(), _args, []);
    try {
      R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
      R.alias(R.slot($, "tablepre"), R.slot(c.globals, "tablepre"));
      R.alias(R.slot($, "state"), c.f.raid_routes_state());
      if (R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.state, "material", true), "itm"))))) {
        return R.at($.state, "material");
      }
      $.pve = R.copy(c.f.raid_get_config("pve"));
      $.target = R.copy((R.bool((R.lookup($.pve, "data_target") != null)) ? c.f.intval(R.at($.pve, "data_target")) : 50000));
      $.margin = R.copy((R.bool((R.lookup($.pve, "material_supply_margin") != null)) ? c.f.floatval(R.at($.pve, "material_supply_margin")) : 1.25));
      $.disabled = R.copy(c.f.raid_get_config());
      $.disabled_names = R.copy((R.bool((R.lookup($.disabled, "disabled_route_items") != null)) ? R.at($.disabled, "disabled_route_items") : R.record()));
      $.sources = R.copy((R.bool((R.bool(!R.bool(!R.bool(R.lookup($.pve, "material_sources")))) && R.bool(c.f.is_array(R.at($.pve, "material_sources"))))) ? R.at($.pve, "material_sources") : R.list(["mapitem", "normal_treasure", "special_treasure"])));
      $.candidates = R.record();
      if (R.bool((R.bool(c.f.in_array("mapitem", $.sources, true)) && R.bool(($.db != null && $.tablepre != null))))) {
        $.result = R.copy($.db.query(("SELECT * FROM " + R.str($.tablepre) + "mapitem WHERE itms<>'0' AND pls<100")));
        _loop19: while (R.bool(($.item = R.copy($.db.fetch_array($.result))))) {
          c.tick();
          if (R.bool((R.bool((R.bool(!R.bool(R.lookup($.item, "itm"))) || R.bool(!R.bool(R.lookup($.item, "itmk"))))) || R.bool(R.eq(c.f.strpos(R.at($.item, "itmk"), "T"), 0, true))))) {
            continue _loop19;
          }
          if (R.bool((R.bool(c.f.in_array(R.at($.item, "itm"), $.disabled_names, true)) || R.bool(c.f.raid_is_protected_item($.item))))) {
            continue _loop19;
          }
          $.key = (R.str((R.str(R.at($.item, "itm")) + R.str("|"))) + R.str(R.at($.item, "itmk")));
          if (R.bool(!R.bool((R.lookup($.candidates, $.key) != null)))) {
            R.child(R.slot($, "candidates"), $.key).value = R.copy($.item);
          }
        }
      }
      $.treasure_candidates = R.record();
      if (R.bool(c.f.in_array("special_treasure", $.sources, true))) {
        R.child(R.slot($, "treasure_candidates")).value = R.copy(c.f.raid_routes_build_treasure_candidate(true));
      }
      if (R.bool(c.f.in_array("normal_treasure", $.sources, true))) {
        _loop20: for (($.i = 0); R.bool(((R.cmp($.i, 3) < 0))); R.increment(R.slot($, "i"), 1, true)) {
          c.tick();
          R.child(R.slot($, "treasure_candidates")).value = R.copy(c.f.raid_routes_build_treasure_candidate(false));
        }
      }
      const _loop21Source = $.treasure_candidates;
      _loop21: for (const _loop21Key of R.keys(_loop21Source)) {
        c.tick();
        $.candidate = R.copy(_loop21Source[_loop21Key]);
        R.child(R.slot($, "candidates"), (R.str((R.str(R.at($.candidate, "itm")) + R.str("|"))) + R.str(R.at($.candidate, "itmk")))).value = R.copy($.candidate);
      }
      if (R.bool(!R.bool($.candidates))) {
        R.child(R.slot($, "candidates"), "fallback").value = R.copy(c.f.raid_routes_build_treasure_candidate(true));
      }
      $.material = R.copy(R.at($.candidates, c.f.array_rand($.candidates)));
      R.remove($.material, "iid");
      R.remove($.material, "pls");
      R.child(R.slot($, "material"), "name").value = R.copy(R.at($.material, "itm"));
      R.child(R.slot($, "state"), "material").value = R.copy($.material);
      R.child(R.slot($, "state"), "progress").value = 0;
      R.child(R.slot($, "state"), "parts").value = R.record();
      R.child(R.slot($, "state"), "parts_released").value = false;
      R.child(R.slot($, "state"), "victory_complete").value = false;
      if (R.bool(($.db != null && $.tablepre != null))) {
        c.f.raid_ensure_pve_material_supply(null, false);
      }
      c.f.raid_routes_save_state();
      return R.at($.state, "material");
      return null;
    } finally { R.release($); }
  });
  c.declare("raid_convert_material_slot", function rule_raid_convert_material_slot(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data","slot"], [0]);
    try {
      $.slot = R.copy(c.f.intval($.slot));
      c.f.raid_routes_decode_clbpara(R.slot($, "data"));
      $.pve = R.copy(c.f.raid_get_config("pve"));
      $.source = R.copy((R.bool((R.lookup($.pve, "source_location") != null)) ? c.f.intval(R.at($.pve, "source_location")) : 121));
      if (R.bool((R.bool(!R.bool(c.f.raid_can_use_route_command($.data))) || R.bool(!R.eq(c.f.intval(R.at($.data, "pls")), $.source, true))))) {
        c.f.raid_routes_log("⟪010799⟫", "red");
        return false;
      }
      R.alias(R.slot($, "state"), c.f.raid_routes_state());
      if (R.bool(!R.bool(R.lookup($.state, "material")))) {
        c.f.raid_initialize_pve_route();
      }
      $.item = R.copy(c.f.raid_get_item_from_slot($.data, $.slot));
      if (R.bool((R.bool(!R.bool(c.f.raid_is_item_present($.item))) || R.bool(c.f.raid_is_protected_item($.item))))) {
        c.f.raid_routes_log("⟪010800⟫", "red");
        return false;
      }
      $.target = R.copy((R.bool((R.lookup($.pve, "data_target") != null)) ? c.f.intval(R.at($.pve, "data_target")) : 50000));
      $.is_designated = R.copy(c.f.raid_is_pve_material($.item, R.at($.state, "material")));
      $.allow_treasure = !R.bool(!R.bool(R.lookup($.pve, "allow_treasure_conversion")));
      $.treasure_rate = R.copy((R.bool((R.lookup($.pve, "treasure_conversion_rate") != null)) ? c.f.floatval(R.at($.pve, "treasure_conversion_rate")) : 0.6));
      if (R.bool(!R.bool($.is_designated))) {
        if (R.bool((R.bool(!R.bool($.allow_treasure)) || R.bool(!R.bool(c.f.raid_is_treasure_item($.item)))))) {
          c.f.raid_routes_log("⟪010800⟫", "red");
          return false;
        }
        $.value = R.copy(c.f.max(1, c.f.intval(c.f.round((R.num(c.f.raid_calculate_item_score($.item, true)) * R.num(c.f.max(0.01, $.treasure_rate)))))));
        c.f.raid_clear_item_slot(R.slot($, "data"), $.slot);
      } else if (R.bool(c.f.raid_is_stackable_pve_material($.item))) {
        $.unit_val = R.copy(c.f.raid_pve_unit_score($.item));
        $.need_left = R.copy(c.f.max(1, (R.num($.target) - R.num(c.f.intval(R.at($.state, "progress"))))));
        $.total_units = R.copy(c.f.max(1, c.f.intval(R.at($.item, "itms"))));
        $.consume_units = R.copy(c.f.min($.total_units, c.f.max(1, c.f.intval(c.f.ceil(R.arithmetic($.need_left, "/", $.unit_val))))));
        $.value = (R.num($.consume_units) * R.num($.unit_val));
        if (R.bool((R.cmp($.consume_units, $.total_units) < 0))) {
          R.child(R.slot($, "data"), (R.str("itms") + R.str($.slot))).value = (R.num($.total_units) - R.num($.consume_units));
        } else {
          c.f.raid_clear_item_slot(R.slot($, "data"), $.slot);
        }
      } else {
        $.value = R.copy(c.f.raid_pve_item_score($.item));
        c.f.raid_clear_item_slot(R.slot($, "data"), $.slot);
      }
      R.child(R.slot($, "state"), "progress").value = R.copy(c.f.min($.target, R.add(c.f.intval(R.at($.state, "progress")), $.value)));
      R.modify(R.child(R.child(R.child(R.slot($, "data"), "clbpara"), "raid"), "pve_contribution"), "+", $.value);
      c.f.raid_routes_log((R.str((R.str((R.str((R.str("「") + R.str(R.at($.item, "itm")))) + R.str("⟪010801⟫ "))) + R.str($.value))) + R.str(" ⟪010802⟫")), "lime");
      if (R.bool((R.bool((R.cmp(c.f.intval(R.at($.state, "progress")), $.target) >= 0)) && R.bool(!R.bool(R.lookup($.state, "parts_released")))))) {
        c.f.raid_release_seal_parts();
      }
      c.f.raid_routes_save_state();
      c.f.raid_sync_tasks(R.slot($, "data"), false);
      return true;
      return null;
    } finally { R.release($); }
  });
  c.declare("raid_configured_seal_parts", function rule_raid_configured_seal_parts(..._args) {
    const $ = R.bindArgs(R.scope(), _args, []);
    $.pve = R.copy(c.f.raid_get_config("pve"));
    $.result = R.record();
    const _loop22Source = R.asArray((R.bool((R.lookup($.pve, "parts") != null)) ? R.at($.pve, "parts") : R.record()));
    _loop22: for (const _loop22Key of R.keys(_loop22Source)) {
      c.tick();
      $.index = _loop22Key;
      $.part = R.copy(_loop22Source[_loop22Key]);
      $.id = R.copy((R.bool(!R.bool(!R.bool(R.lookup($.part, "id")))) ? R.str(R.at($.part, "id")) : (R.str("part_") + R.str(R.add($.index, 1)))));
      R.child(R.slot($, "part"), "id").value = R.copy($.id);
      R.child(R.slot($, "result"), $.id).value = R.copy($.part);
    }
    return $.result;
    return null;
  });
  c.declare("raid_insert_seal_part", function rule_raid_insert_seal_part(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["part_id","pls"]);
    try {
      R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
      R.alias(R.slot($, "tablepre"), R.slot(c.globals, "tablepre"));
      $.parts = R.copy(c.f.raid_configured_seal_parts());
      if (R.bool((R.bool(!R.bool(R.lookup($.parts, $.part_id))) || R.bool(!R.bool(($.db != null && $.tablepre != null)))))) {
        return false;
      }
      $.part = R.copy(R.at($.parts, $.part_id));
      $.para = R.dict(["raid_part", R.dict(["id", R.copy($.part_id)]), "raid_protected", 1]);
      $.db.array_insert((R.str($.tablepre) + "mapitem"), R.dict([
        "itm", R.copy(R.at($.part, "name")),
        "itmk", R.copy((R.bool((R.lookup($.part, "itmk") != null)) ? R.at($.part, "itmk") : "Y")),
        "itme", R.copy((R.bool((R.lookup($.part, "itme") != null)) ? R.at($.part, "itme") : 1)),
        "itms", R.copy((R.bool((R.lookup($.part, "itms") != null)) ? R.at($.part, "itms") : 1)),
        "itmsk", R.copy((R.bool((R.lookup($.part, "itmsk") != null)) ? R.at($.part, "itmsk") : "Z")),
        "itmpara", R.copy(c.f.raid_encode_itempara($.para)),
        "pls", R.copy(c.f.intval($.pls))
      ]));
      return true;
      return null;
    } finally { R.release($); }
  });
  c.declare("raid_release_seal_parts", function rule_raid_release_seal_parts(..._args) {
    const $ = R.bindArgs(R.scope(), _args, []);
    try {
      R.alias(R.slot($, "now"), R.slot(c.globals, "now"));
      R.alias(R.slot($, "state"), c.f.raid_routes_state());
      if (R.bool(!R.bool(!R.bool(R.lookup($.state, "parts_released"))))) {
        return false;
      }
      $.configured = R.copy(c.f.raid_configured_seal_parts());
      if (R.bool(!R.bool($.configured))) {
        return false;
      }
      $.used_pickups = R.record();
      $.used_deploys = R.record();
      R.child(R.slot($, "state"), "parts").value = R.record();
      const _loop23Source = $.configured;
      _loop23: for (const _loop23Key of R.keys(_loop23Source)) {
        c.tick();
        $.part_id = _loop23Key;
        $.part = R.copy(_loop23Source[_loop23Key]);
        $.pickup = R.copy(c.f.raid_routes_pick_location($.used_pickups));
        R.child(R.slot($, "used_pickups")).value = R.copy($.pickup);
        $.deploy = R.copy(c.f.raid_routes_pick_location(c.f.array_merge($.used_deploys, R.list([R.copy($.pickup)]))));
        R.child(R.slot($, "used_deploys")).value = R.copy($.deploy);
        R.child(R.child(R.slot($, "state"), "parts"), $.part_id).value = R.dict([
          "id", R.copy($.part_id),
          "name", R.copy(R.at($.part, "name")),
          "pickup", R.copy($.pickup),
          "deploy", R.copy($.deploy),
          "deployed", false,
          "status", "ground",
          "map", R.copy($.pickup),
          "holder_pid", 0,
          "holder_name", ""
        ]);
        c.f.raid_insert_seal_part($.part_id, $.pickup);
      }
      R.child(R.slot($, "state"), "parts_released").value = true;
      if (R.bool(c.f.function_exists("addnews"))) {
        c.f.addnews($.now, "raid_pve_ready", c.f.count(R.at($.state, "parts")));
      }
      $.part_coords = R.record();
      const _loop24Source = R.at($.state, "parts");
      _loop24: for (const _loop24Key of R.keys(_loop24Source)) {
        c.tick();
        $.pinfo = R.copy(_loop24Source[_loop24Key]);
        R.child(R.slot($, "part_coords")).value = (R.str((R.str((R.str(R.at($.pinfo, "name")) + R.str("→【"))) + R.str(c.f.raid_routes_location_name(R.at($.pinfo, "pickup"))))) + R.str("】"));
      }
      $.coord_summary = R.copy((R.bool(!R.bool(!R.bool($.part_coords))) ? (R.str((R.str("（") + R.str(c.f.implode(event("list"), $.part_coords)))) + R.str("）")) : ""));
      c.f.raid_routes_log((R.str((R.str("⟪010803⟫") + R.str($.coord_summary))) + R.str("⟪010804⟫")), "evergreen");
      if (R.bool(c.f.function_exists("systemputchat"))) {
        c.f.systemputchat($.now, "raid_pve_ready", "⟪010805⟫");
      }
      c.f.raid_routes_save_state();
      return true;
      return null;
    } finally { R.release($); }
  });
  c.declare("raid_remove_all_part_copies", function rule_raid_remove_all_part_copies(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["part_id","current_data"], [1]);
    if (_args.length <= 1) $.current_data = null;
    try {
      R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
      R.alias(R.slot($, "tablepre"), R.slot(c.globals, "tablepre"));
      if (R.bool((R.bool(($.current_data != null)) && R.bool(c.f.is_array($.current_data))))) {
        _loop25: for (($.i = 0); R.bool(((R.cmp($.i, 6) <= 0))); R.increment(R.slot($, "i"), 1, true)) {
          c.tick();
          if (R.bool(R.eq(c.f.raid_get_part_id_from_item(c.f.raid_get_item_from_slot($.current_data, $.i)), $.part_id, true))) {
            c.f.raid_clear_item_slot(R.slot($, "current_data"), $.i);
          }
        }
      }
      if (R.bool(!R.bool(($.db != null && $.tablepre != null)))) {
        return null;
      }
      $.map_result = R.copy($.db.query(("SELECT * FROM " + R.str($.tablepre) + "mapitem WHERE itmpara LIKE '%raid_part%'")));
      _loop26: while (R.bool(($.item = R.copy($.db.fetch_array($.map_result))))) {
        c.tick();
        if (R.bool(R.eq(c.f.raid_get_part_id_from_item($.item), $.part_id, true))) {
          $.db.query((R.str((R.str(("DELETE FROM " + R.str($.tablepre) + "mapitem WHERE iid='")) + R.str(c.f.intval(R.at($.item, "iid"))))) + R.str("'")));
        }
      }
      $.players = R.copy($.db.query(("SELECT * FROM " + R.str($.tablepre) + "players")));
      _loop27: while (R.bool(($.player = R.copy($.db.fetch_array($.players))))) {
        c.tick();
        if (R.bool((R.bool((R.lookup($.current_data, "pid") != null)) && R.bool(R.eq(c.f.intval(R.at($.player, "pid")), c.f.intval(R.at($.current_data, "pid")), true))))) {
          continue _loop27;
        }
        $.updates = R.record();
        _loop28: for (($.i = 0); R.bool(((R.cmp($.i, 6) <= 0))); R.increment(R.slot($, "i"), 1, true)) {
          c.tick();
          if (R.bool(R.eq(c.f.raid_get_part_id_from_item(c.f.raid_get_item_from_slot($.player, $.i)), $.part_id, true))) {
            R.child(R.slot($, "updates"), (R.str("itm") + R.str($.i))).value = "";
            R.child(R.slot($, "updates"), (R.str("itmk") + R.str($.i))).value = "";
            R.child(R.slot($, "updates"), (R.str("itme") + R.str($.i))).value = 0;
            R.child(R.slot($, "updates"), (R.str("itms") + R.str($.i))).value = 0;
            R.child(R.slot($, "updates"), (R.str("itmsk") + R.str($.i))).value = "";
            R.child(R.slot($, "updates"), (R.str("itmpara") + R.str($.i))).value = "";
          }
        }
        if (R.bool(!R.bool(!R.bool($.updates)))) {
          $.db.array_update((R.str($.tablepre) + "players"), $.updates, (R.str((R.str("pid='") + R.str(c.f.intval(R.at($.player, "pid"))))) + R.str("'")));
        }
      }
      return null;
    } finally { R.release($); }
  });
  c.declare("raid_retransmit_seal_part", function rule_raid_retransmit_seal_part(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["part_id","exclude","current_data","reason"], [2]);
    if (_args.length <= 1) $.exclude = R.record();
    if (_args.length <= 2) $.current_data = null;
    if (_args.length <= 3) $.reason = "";
    try {
      R.alias(R.slot($, "state"), c.f.raid_routes_state());
      $.configured = R.copy(c.f.raid_configured_seal_parts());
      if (R.bool(!R.bool(R.lookup($.configured, $.part_id)))) {
        return false;
      }
      c.f.raid_remove_all_part_copies($.part_id, R.slot($, "current_data"));
      $.other_locations = R.asArray($.exclude);
      const _loop29Source = R.at($.state, "parts");
      _loop29: for (const _loop29Key of R.keys(_loop29Source)) {
        c.tick();
        $.id = _loop29Key;
        $.part_state = R.copy(_loop29Source[_loop29Key]);
        if (R.bool((R.bool((R.bool(!R.eq($.id, $.part_id, true)) && R.bool(!R.bool(R.lookup($.part_state, "deployed"))))) && R.bool((R.lookup($.part_state, "map") != null))))) {
          R.child(R.slot($, "other_locations")).value = R.copy(c.f.intval(R.at($.part_state, "map")));
        }
      }
      $.pickup = R.copy(c.f.raid_routes_pick_location($.other_locations));
      c.f.raid_insert_seal_part($.part_id, $.pickup);
      if (R.bool(!R.bool(R.lookup(R.lookup($.state, "parts", true), $.part_id)))) {
        R.child(R.child(R.slot($, "state"), "parts"), $.part_id).value = R.dict(["id", R.copy($.part_id), "name", R.copy(R.at(R.at($.configured, $.part_id), "name"))]);
      }
      R.alias(R.slot($, "part"), R.child(R.child(R.slot($, "state"), "parts"), $.part_id));
      R.child(R.slot($, "part"), "pickup").value = R.copy($.pickup);
      R.child(R.slot($, "part"), "map").value = R.copy($.pickup);
      R.child(R.slot($, "part"), "status").value = "ground";
      R.child(R.slot($, "part"), "deployed").value = false;
      R.child(R.slot($, "part"), "holder_pid").value = 0;
      R.child(R.slot($, "part"), "holder_name").value = "";
      if (R.bool(!R.eq($.reason, "", true))) {
        c.f.raid_routes_log((R.str((R.str((R.str((R.str((R.str(R.at($.part, "name")) + R.str("⟪007650⟫"))) + R.str($.reason))) + R.str("⟪010806⟫"))) + R.str(c.f.raid_routes_location_name($.pickup)))) + R.str("。")), "cyan");
      }
      return true;
      return null;
    } finally { R.release($); }
  });
  c.declare("raid_recover_seal_parts_from_player", function rule_raid_recover_seal_parts_from_player(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["player","reason","exclude_pls"], [0]);
    if (_args.length <= 1) $.reason = "⟪010807⟫";
    if (_args.length <= 2) $.exclude_pls = (-R.num(1));
    try {
      $.part_ids = R.record();
      _loop30: for (($.i = 0); R.bool(((R.cmp($.i, 6) <= 0))); R.increment(R.slot($, "i"), 1, true)) {
        c.tick();
        $.part_id = R.copy(c.f.raid_get_part_id_from_item(c.f.raid_get_item_from_slot($.player, $.i)));
        if (R.bool(!R.eq($.part_id, "", true))) {
          R.child(R.slot($, "part_ids"), $.part_id).value = true;
        }
      }
      const _loop31Source = c.f.array_keys($.part_ids);
      _loop31: for (const _loop31Key of R.keys(_loop31Source)) {
        c.tick();
        $.part_id = R.copy(_loop31Source[_loop31Key]);
        $.exclude = R.copy((R.bool((R.cmp(c.f.intval($.exclude_pls), 0) >= 0)) ? R.list([R.copy(c.f.intval($.exclude_pls))]) : R.record()));
        c.f.raid_retransmit_seal_part($.part_id, $.exclude, R.slot($, "player"), $.reason);
      }
      if (R.bool(!R.bool(!R.bool($.part_ids)))) {
        c.f.raid_routes_save_state();
      }
      return c.f.array_keys($.part_ids);
      return null;
    } finally { R.release($); }
  });
  c.declare("raid_reconcile_seal_parts", function rule_raid_reconcile_seal_parts(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["current_data"], [0]);
    if (_args.length <= 0) $.current_data = null;
    try {
      R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
      R.alias(R.slot($, "tablepre"), R.slot(c.globals, "tablepre"));
      R.alias(R.slot($, "state"), c.f.raid_routes_state());
      if (R.bool(!R.bool(($.db != null && $.tablepre != null)))) {
        return null;
      }
      if (R.bool(!R.bool(R.lookup($.state, "parts_released")))) {
        c.f.raid_ensure_pve_material_supply($.current_data, true);
        return null;
      }
      if (R.bool(!R.bool(R.lookup($.state, "parts")))) {
        return null;
      }
      $.pve = R.copy(c.f.raid_get_config("pve"));
      $.configured = R.copy(c.f.raid_configured_seal_parts());
      $.found = R.record();
      $.used_deploys = R.record();
      const _loop32Source = R.at($.state, "parts");
      _loop32: for (const _loop32Key of R.keys(_loop32Source)) {
        c.tick();
        $.id = _loop32Key;
        R.alias(R.slot($, "part"), R.slot(_loop32Source, _loop32Key));
        if (R.bool(!R.bool(!R.bool(R.lookup($.part, "deployed"))))) {
          R.child(R.slot($, "used_deploys")).value = R.copy(c.f.intval(R.at($.part, "deploy")));
          continue _loop32;
        }
        if (R.bool((R.bool(!R.bool(R.lookup($.part, "deploy"))) || R.bool(!R.bool(c.f.raid_routes_location_is_safe(R.at($.part, "deploy"))))))) {
          R.child(R.slot($, "part"), "deploy").value = R.copy(c.f.raid_routes_pick_location($.used_deploys));
        }
        R.child(R.slot($, "used_deploys")).value = R.copy(c.f.intval(R.at($.part, "deploy")));
      }
      R.remove($, "part");
      $.players = R.copy($.db.query(("SELECT * FROM " + R.str($.tablepre) + "players")));
      _loop33: while (R.bool(($.player = R.copy($.db.fetch_array($.players))))) {
        c.tick();
        if (R.bool((R.bool((R.lookup($.current_data, "pid") != null)) && R.bool(R.eq(c.f.intval(R.at($.player, "pid")), c.f.intval(R.at($.current_data, "pid")), true))))) {
          continue _loop33;
        }
        _loop34: for (($.i = 0); R.bool(((R.cmp($.i, 6) <= 0))); R.increment(R.slot($, "i"), 1, true)) {
          c.tick();
          $.part_id = R.copy(c.f.raid_get_part_id_from_item(c.f.raid_get_item_from_slot($.player, $.i)));
          if (R.bool((R.bool(R.eq($.part_id, "", true)) || R.bool((R.lookup($.found, $.part_id) != null))))) {
            continue _loop34;
          }
          R.child(R.slot($, "found"), $.part_id).value = R.dict([
            "status", R.copy((R.bool((R.cmp(c.f.intval(R.at($.player, "hp")), 0) > 0)) ? "held" : "corpse")),
            "holder_pid", R.copy(c.f.intval(R.at($.player, "pid"))),
            "holder_name", R.copy((R.bool(!R.bool(!R.bool(R.lookup($.player, "nick")))) ? R.at($.player, "nick") : R.at($.player, "name"))),
            "map", R.copy(c.f.intval(R.at($.player, "pls"))),
            "pgroup", R.copy(c.f.intval(R.at($.player, "pgroup"))),
            "state", R.copy(c.f.intval(R.at($.player, "state"))),
            "hp", R.copy(c.f.intval(R.at($.player, "hp")))
          ]);
        }
      }
      if (R.bool((R.bool(($.current_data != null)) && R.bool(c.f.is_array($.current_data))))) {
        _loop35: for (($.i = 0); R.bool(((R.cmp($.i, 6) <= 0))); R.increment(R.slot($, "i"), 1, true)) {
          c.tick();
          $.part_id = R.copy(c.f.raid_get_part_id_from_item(c.f.raid_get_item_from_slot($.current_data, $.i)));
          if (R.bool(R.eq($.part_id, "", true))) {
            continue _loop35;
          }
          R.child(R.slot($, "found"), $.part_id).value = R.dict([
            "status", R.copy((R.bool((R.cmp(c.f.intval(R.at($.current_data, "hp")), 0) > 0)) ? "held" : "corpse")),
            "holder_pid", R.copy(c.f.intval(R.at($.current_data, "pid"))),
            "holder_name", R.copy((R.bool(!R.bool(!R.bool(R.lookup($.current_data, "nick")))) ? R.at($.current_data, "nick") : R.at($.current_data, "name"))),
            "map", R.copy(c.f.intval(R.at($.current_data, "pls"))),
            "pgroup", R.copy(c.f.intval(R.at($.current_data, "pgroup"))),
            "state", R.copy(c.f.intval(R.at($.current_data, "state"))),
            "hp", R.copy(c.f.intval(R.at($.current_data, "hp")))
          ]);
        }
      }
      $.map_result = R.copy($.db.query(("SELECT * FROM " + R.str($.tablepre) + "mapitem WHERE itmpara LIKE '%raid_part%'")));
      _loop36: while (R.bool(($.item = R.copy($.db.fetch_array($.map_result))))) {
        c.tick();
        $.part_id = R.copy(c.f.raid_get_part_id_from_item($.item));
        if (R.bool((R.bool(!R.eq($.part_id, "", true)) && R.bool(!R.bool((R.lookup($.found, $.part_id) != null)))))) {
          R.child(R.slot($, "found"), $.part_id).value = R.dict(["status", "ground", "map", R.copy(c.f.intval(R.at($.item, "pls"))), "iid", R.copy(c.f.intval(R.at($.item, "iid")))]);
        }
      }
      const _loop37Source = $.configured;
      _loop37: for (const _loop37Key of R.keys(_loop37Source)) {
        c.tick();
        $.part_id = _loop37Key;
        $.definition = R.copy(_loop37Source[_loop37Key]);
        if (R.bool(!R.bool(!R.bool(R.lookup(R.lookup(R.lookup($.state, "parts", true), $.part_id, true), "deployed"))))) {
          continue _loop37;
        }
        $.recover = false;
        if (R.bool(!R.bool(R.lookup($.found, $.part_id)))) {
          $.recover = true;
        } else {
          $.location = R.copy(R.at($.found, $.part_id));
          if (R.bool((R.bool(R.eq(R.at($.location, "status"), "held", true)) || R.bool(R.eq(R.at($.location, "status"), "corpse", true))))) {
            if (R.bool((R.bool(R.eq(c.f.intval(R.at($.location, "state")), 63, true)) || R.bool(R.eq(c.f.intval(R.at($.location, "map")), 254, true))))) {
              $.recover = true;
            }
            if (R.bool((R.bool((R.bool(R.eq(R.at($.location, "status"), "corpse", true)) && R.bool(!R.bool(c.f.raid_routes_location_is_safe(R.at($.location, "map")))))) && R.bool(!R.bool(!R.bool(R.lookup($.pve, "retransmit_on_forbidden_zone_cleanup"))))))) {
              $.recover = true;
            }
          } else if (R.bool((R.bool(!R.bool(c.f.raid_routes_location_is_safe(R.at($.location, "map")))) && R.bool(!R.bool(!R.bool(R.lookup($.pve, "retransmit_on_forbidden_zone_cleanup"))))))) {
            $.recover = true;
          }
        }
        if (R.bool($.recover)) {
          c.f.raid_retransmit_seal_part($.part_id, R.record(), R.slot($, "current_data"), "⟪010808⟫");
          R.child(R.slot($, "found"), $.part_id).value = R.copy(R.at(R.at($.state, "parts"), $.part_id));
        }
        R.child(R.child(R.slot($, "state"), "parts"), $.part_id).value = R.copy(c.f.array_merge(R.at(R.at($.state, "parts"), $.part_id), R.at($.found, $.part_id)));
      }
      c.f.raid_routes_save_state();
      return null;
    } finally { R.release($); }
  });
  c.declare("raid_handle_seal_parts_on_wipe", function rule_raid_handle_seal_parts_on_wipe(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["pls","current_data"], [1]);
    if (_args.length <= 1) $.current_data = null;
    try {
      R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
      R.alias(R.slot($, "tablepre"), R.slot(c.globals, "tablepre"));
      $.pls = R.copy(c.f.intval($.pls));
      R.alias(R.slot($, "state"), c.f.raid_routes_state());
      if (R.bool((R.bool((R.bool(!R.bool(R.lookup($.state, "parts_released"))) || R.bool(!R.bool(R.lookup($.state, "parts"))))) || R.bool(!R.bool(($.db != null && $.tablepre != null)))))) {
        return null;
      }
      $.boss = R.copy(c.f.raid_get_config("boss"));
      $.destroy = !R.bool(!R.bool(R.lookup($.boss, "destroy_seal_parts_on_wipe")));
      if (R.bool(!R.bool($.destroy))) {
        return null;
      }
      $.affected = R.record();
      $.map_result = R.copy($.db.query(("SELECT * FROM " + R.str($.tablepre) + "mapitem WHERE pls='" + R.str($.pls) + "' AND itmpara LIKE '%raid_part%'")));
      _loop38: while (R.bool(($.item = R.copy($.db.fetch_array($.map_result))))) {
        c.tick();
        $.part_id = R.copy(c.f.raid_get_part_id_from_item($.item));
        if (R.bool(R.eq($.part_id, "", true))) {
          continue _loop38;
        }
        $.db.query((R.str((R.str(("DELETE FROM " + R.str($.tablepre) + "mapitem WHERE iid='")) + R.str(c.f.intval(R.at($.item, "iid"))))) + R.str("'")));
        R.child(R.slot($, "affected"), $.part_id).value = true;
      }
      $.players = R.copy($.db.query(("SELECT * FROM " + R.str($.tablepre) + "players WHERE pls='" + R.str($.pls) + "'")));
      _loop39: while (R.bool(($.player = R.copy($.db.fetch_array($.players))))) {
        c.tick();
        _loop40: for (($.i = 0); R.bool(((R.cmp($.i, 6) <= 0))); R.increment(R.slot($, "i"), 1, true)) {
          c.tick();
          $.part_id = R.copy(c.f.raid_get_part_id_from_item(c.f.raid_get_item_from_slot($.player, $.i)));
          if (R.bool(!R.eq($.part_id, "", true))) {
            R.child(R.slot($, "affected"), $.part_id).value = true;
          }
        }
      }
      if (R.bool((R.bool(($.current_data != null)) && R.bool(R.eq(c.f.intval(R.at($.current_data, "pls")), $.pls, true))))) {
        _loop41: for (($.i = 0); R.bool(((R.cmp($.i, 6) <= 0))); R.increment(R.slot($, "i"), 1, true)) {
          c.tick();
          $.part_id = R.copy(c.f.raid_get_part_id_from_item(c.f.raid_get_item_from_slot($.current_data, $.i)));
          if (R.bool(!R.eq($.part_id, "", true))) {
            R.child(R.slot($, "affected"), $.part_id).value = true;
          }
        }
      }
      const _loop42Source = R.at($.state, "parts");
      _loop42: for (const _loop42Key of R.keys(_loop42Source)) {
        c.tick();
        $.part_id = _loop42Key;
        R.alias(R.slot($, "part"), R.slot(_loop42Source, _loop42Key));
        if (R.bool((R.bool(!R.bool(!R.bool(R.lookup($.part, "deployed")))) && R.bool(R.eq(c.f.intval(R.at($.part, "deploy")), $.pls, true))))) {
          R.child(R.slot($, "part"), "deployed").value = false;
          R.child(R.slot($, "affected"), $.part_id).value = true;
        }
      }
      R.remove($, "part");
      const _loop43Source = c.f.array_keys($.affected);
      _loop43: for (const _loop43Key of R.keys(_loop43Source)) {
        c.tick();
        $.part_id = R.copy(_loop43Source[_loop43Key]);
        c.f.raid_retransmit_seal_part($.part_id, R.list([R.copy($.pls)]), R.slot($, "current_data"), "⟪010809⟫");
      }
      c.f.raid_routes_save_state();
      return null;
    } finally { R.release($); }
  });
  c.declare("raid_use_seal_part", function rule_raid_use_seal_part(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data","slot","item"], [0]);
    if (_args.length <= 2) $.item = null;
    try {
      R.alias(R.slot($, "now"), R.slot(c.globals, "now"));
      c.f.raid_routes_decode_clbpara(R.slot($, "data"));
      $.slot = R.copy(c.f.intval($.slot));
      if (R.bool(R.eq($.item, null, true))) {
        $.item = R.copy(c.f.raid_get_item_from_slot($.data, $.slot));
      }
      $.part_id = R.copy(c.f.raid_get_part_id_from_item($.item));
      if (R.bool(R.eq($.part_id, "", true))) {
        return false;
      }
      if (R.bool(!R.bool(c.f.raid_can_use_route_command($.data)))) {
        c.f.raid_routes_log("⟪010810⟫", "red");
        return true;
      }
      R.alias(R.slot($, "state"), c.f.raid_routes_state());
      if (R.bool((R.bool(!R.bool(R.lookup(R.lookup($.state, "parts", true), $.part_id))) || R.bool(!R.bool(!R.bool(R.lookup(R.lookup(R.lookup($.state, "parts", true), $.part_id, true), "deployed"))))))) {
        c.f.raid_clear_item_slot(R.slot($, "data"), $.slot);
        c.f.raid_routes_log("⟪010811⟫", "red");
        return true;
      }
      R.alias(R.slot($, "part"), R.child(R.child(R.slot($, "state"), "parts"), $.part_id));
      if (R.bool(!R.eq(c.f.intval(R.at($.data, "pls")), c.f.intval(R.at($.part, "deploy")), true))) {
        c.f.raid_routes_log((R.str((R.str((R.str(R.at($.part, "name")) + R.str("⟪010812⟫"))) + R.str(c.f.raid_routes_location_name(R.at($.part, "deploy"))))) + R.str("⟪010813⟫")), "red");
        return true;
      }
      c.f.raid_clear_item_slot(R.slot($, "data"), $.slot);
      R.child(R.slot($, "part"), "deployed").value = true;
      R.child(R.slot($, "part"), "status").value = "deployed";
      R.child(R.slot($, "part"), "map").value = R.copy(c.f.intval(R.at($.part, "deploy")));
      R.child(R.slot($, "part"), "holder_pid").value = 0;
      R.child(R.slot($, "part"), "holder_name").value = "";
      R.child(R.child(R.child(R.slot($, "data"), "clbpara"), "raid"), "parts_deployed").value = R.add(c.f.intval((R.bool((R.lookup(R.lookup(R.lookup($.data, "clbpara", true), "raid", true), "parts_deployed") != null)) ? R.at(R.at(R.at($.data, "clbpara"), "raid"), "parts_deployed") : 0)), 1);
      c.f.raid_routes_log((R.str(R.at($.part, "name")) + R.str("⟪010814⟫")), "lime");
      c.f.raid_routes_save_state();
      $.deployed_count = 0;
      $.total_parts = R.copy(c.f.count(R.at($.state, "parts")));
      $.remaining_part = null;
      const _loop44Source = R.at($.state, "parts");
      _loop44: for (const _loop44Key of R.keys(_loop44Source)) {
        c.tick();
        $.part_state = R.copy(_loop44Source[_loop44Key]);
        if (R.bool(!R.bool(!R.bool(R.lookup($.part_state, "deployed"))))) {
          R.increment(R.slot($, "deployed_count"), 1, true);
        } else if (R.bool(R.eq($.remaining_part, null, true))) {
          $.remaining_part = R.copy($.part_state);
        }
      }
      $.all_deployed = (R.bool((R.cmp($.total_parts, 0) > 0)) && R.bool((R.cmp($.deployed_count, $.total_parts) >= 0)));
      if (R.bool($.all_deployed)) {
        c.f.raid_finish_pve_victory(R.slot($, "data"));
      } else {
        $.deploy_loc_name = R.copy(c.f.raid_routes_location_name(R.at($.part, "deploy")));
        if (R.bool(R.eq($.deployed_count, 1, true))) {
          c.f.raid_routes_log((R.str((R.str((R.str((R.str("⟪010815⟫") + R.str($.deploy_loc_name))) + R.str("⟪010816⟫1/"))) + R.str($.total_parts))) + R.str("⟪010817⟫")), "cyan");
        } else {
          $.rem_hint = R.copy((R.bool(c.f.is_array($.remaining_part)) ? (R.str((R.str((R.str((R.str("⟪010818⟫") + R.str(R.at($.remaining_part, "name")))) + R.str("⟪010819⟫"))) + R.str(c.f.raid_routes_location_name(R.at($.remaining_part, "deploy"))))) + R.str("】，")) : ""));
          c.f.raid_routes_log((R.str((R.str((R.str((R.str((R.str((R.str("⟪010820⟫") + R.str($.deployed_count))) + R.str("/"))) + R.str($.total_parts))) + R.str("⟪010821⟫"))) + R.str($.rem_hint))) + R.str("⟪010822⟫")), "evergreen");
        }
        if (R.bool(c.f.function_exists("systemputchat"))) {
          c.f.systemputchat($.now, "raid_part_deploy", (R.str((R.str((R.str((R.str((R.str((R.str((R.str((R.str("⟪010823⟫") + R.str(R.at($.part, "name")))) + R.str("⟪010824⟫"))) + R.str($.deploy_loc_name))) + R.str("⟪010825⟫"))) + R.str($.deployed_count))) + R.str("/"))) + R.str($.total_parts))) + R.str("）。")));
        }
        c.f.raid_sync_tasks(R.slot($, "data"), false);
      }
      return true;
      return null;
    } finally { R.release($); }
  });
  c.declare("raid_find_part_slot", function rule_raid_find_part_slot(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data","part_id"]);
    _loop45: for (($.i = 0); R.bool(((R.cmp($.i, 6) <= 0))); R.increment(R.slot($, "i"), 1, true)) {
      c.tick();
      if (R.bool(R.eq(c.f.raid_get_part_id_from_item(c.f.raid_get_item_from_slot($.data, $.i)), $.part_id, true))) {
        return $.i;
      }
    }
    return (-R.num(1));
    return null;
  });
  c.declare("raid_finish_pve_victory", function rule_raid_finish_pve_victory(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["deployer"], [0]);
    try {
      R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
      R.alias(R.slot($, "tablepre"), R.slot(c.globals, "tablepre"));
      R.alias(R.slot($, "now"), R.slot(c.globals, "now"));
      R.alias(R.slot($, "state"), c.f.raid_routes_state());
      if (R.bool(!R.bool(!R.bool(R.lookup($.state, "victory_complete"))))) {
        return false;
      }
      R.child(R.slot($, "state"), "victory_complete").value = true;
      c.f.raid_routes_decode_clbpara(R.slot($, "deployer"));
      $.team_id = R.copy((R.bool((R.lookup($.deployer, "teamID") != null)) ? R.str(R.at($.deployer, "teamID")) : ""));
      $.candidates = R.record();
      if (R.bool(R.eq($.team_id, "", true))) {
        R.child(R.slot($, "candidates"), c.f.intval(R.at($.deployer, "pid"))).value = R.copy($.deployer);
      } else {
        $.team_sql = R.copy(c.f.raid_mysql_string_literal($.team_id));
        $.result = R.copy($.db.query(("SELECT * FROM " + R.str($.tablepre) + "players WHERE type=0 AND hp>0 AND state<10 AND teamID=" + R.str($.team_sql) + " ORDER BY pid")));
        _loop46: while (R.bool(($.player = R.copy($.db.fetch_array($.result))))) {
          c.tick();
          c.f.raid_routes_decode_clbpara(R.slot($, "player"));
          R.child(R.slot($, "candidates"), c.f.intval(R.at($.player, "pid"))).value = R.copy($.player);
        }
        R.child(R.slot($, "candidates"), c.f.intval(R.at($.deployer, "pid"))).value = R.copy($.deployer);
      }
      $.ordered = R.add(R.dict([c.f.intval(R.at($.deployer, "pid")), R.copy($.deployer)]), $.candidates);
      $.seen_ips = R.record();
      $.winner_names = R.record();
      $.winner_pids = R.record();
      const _loop47Source = $.ordered;
      _loop47: for (const _loop47Key of R.keys(_loop47Source)) {
        c.tick();
        $.pid = _loop47Key;
        $.player = R.copy(_loop47Source[_loop47Key]);
        if (R.bool(c.f.raid_is_bot_player($.player))) {
          continue _loop47;
        }
        if (R.bool((R.bool((R.bool((R.cmp(c.f.intval(R.at($.player, "hp")), 0) <= 0)) || R.bool((R.cmp(c.f.intval(R.at($.player, "state")), 10) >= 0)))) || R.bool(R.eq(c.f.intval(R.at($.player, "state")), 63, true))))) {
          continue _loop47;
        }
        $.ip = R.copy((R.bool((R.lookup($.player, "ip") != null)) ? c.f.trim(R.str(R.at($.player, "ip"))) : ""));
        if (R.bool((R.bool(!R.eq($.ip, "", true)) && R.bool((R.lookup($.seen_ips, $.ip) != null))))) {
          continue _loop47;
        }
        if (R.bool(!R.eq($.ip, "", true))) {
          R.child(R.slot($, "seen_ips"), $.ip).value = true;
        }
        c.f.raid_routes_decode_clbpara(R.slot($, "player"));
        c.f.raid_auto_stash_carried_treasures(R.slot($, "player"));
        $.final_score = R.copy(c.f.raid_calculate_pve_reward(c.f.intval(R.at(R.at(R.at($.player, "clbpara"), "raid"), "score")), c.f.intval((R.bool((R.lookup(R.lookup(R.lookup($.player, "clbpara", true), "raid", true), "pve_contribution") != null)) ? R.at(R.at(R.at($.player, "clbpara"), "raid"), "pve_contribution") : 0)), c.f.intval((R.bool((R.lookup(R.lookup(R.lookup($.player, "clbpara", true), "raid", true), "parts_deployed") != null)) ? R.at(R.at(R.at($.player, "clbpara"), "raid"), "parts_deployed") : 0))));
        R.child(R.child(R.child(R.slot($, "player"), "clbpara"), "raid"), "final_score").value = R.copy($.final_score);
        R.child(R.child(R.child(R.slot($, "player"), "clbpara"), "raid"), "pve_winner").value = 1;
        R.child(R.slot($, "player"), "state").value = R.copy((R.bool(!R.eq($.team_id, "", true)) ? 6 : 5));
        c.f.raid_settle_achievements(R.slot($, "player"), $.final_score, true);
        if (R.bool(R.eq(c.f.intval($.pid), c.f.intval(R.at($.deployer, "pid")), true))) {
          $.deployer = R.copy($.player);
        }
        if (R.bool(c.f.function_exists("player_save"))) {
          c.f.player_save($.player);
        }
        R.child(R.slot($, "winner_names")).value = R.copy(R.at($.player, "name"));
        R.child(R.slot($, "winner_pids")).value = R.copy(c.f.intval($.pid));
      }
      R.child(R.slot($, "state"), "winner_names").value = R.copy($.winner_names);
      R.child(R.slot($, "state"), "winner_pids").value = R.copy($.winner_pids);
      R.child(R.slot($, "state"), "winners").value = R.copy($.winner_names);
      R.child(R.slot($, "state"), "winning_team").value = R.copy($.team_id);
      R.child(R.slot($, "state"), "final_deployer").value = R.copy(R.at($.deployer, "name"));
      c.f.raid_routes_save_state();
      if (R.bool(c.f.function_exists("gameover"))) {
        c.f.gameover($.now, "end8", R.at($.deployer, "name"));
      }
      return true;
      return null;
    } finally { R.release($); }
  });
  c.declare("raid_use_warp_beacon", function rule_raid_use_warp_beacon(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data","slot","item"], [0]);
    if (_args.length <= 2) $.item = null;
    try {
      c.f.raid_routes_decode_clbpara(R.slot($, "data"));
      if (R.bool(R.eq($.item, null, true))) {
        $.item = R.copy(c.f.raid_get_item_from_slot($.data, $.slot));
      }
      $.pve = R.copy(c.f.raid_get_config("pve"));
      $.warp_name = R.copy((R.bool((R.lookup($.pve, "warp_item_name") != null)) ? R.at($.pve, "warp_item_name") : "⟦i02623⟧"));
      if (R.bool((R.bool(!R.bool(R.lookup($.item, "itm"))) || R.bool(!R.eq(R.at($.item, "itm"), $.warp_name, true))))) {
        return false;
      }
      $.source = R.copy((R.bool((R.lookup($.pve, "source_location") != null)) ? c.f.intval(R.at($.pve, "source_location")) : 121));
      $.hidden_group = R.copy((R.bool((R.lookup($.pve, "hidden_group") != null)) ? c.f.intval(R.at($.pve, "hidden_group")) : 3));
      if (R.bool((R.bool(R.eq(c.f.intval(R.at($.data, "pls")), $.source, true)) && R.bool(R.eq(c.f.intval(R.at($.data, "pgroup")), $.hidden_group, true))))) {
        $.return = R.copy((R.bool(!R.bool(!R.bool(R.lookup(R.lookup(R.lookup($.data, "clbpara", true), "raid", true), "warp_return")))) ? R.at(R.at(R.at($.data, "clbpara"), "raid"), "warp_return") : R.record()));
        $.return_pls = R.copy((R.bool((R.lookup($.return, "pls") != null)) ? c.f.intval(R.at($.return, "pls")) : c.f.raid_routes_pick_location()));
        if (R.bool(!R.bool(c.f.raid_routes_location_is_safe($.return_pls)))) {
          $.return_pls = R.copy(c.f.raid_routes_pick_location());
        }
        R.child(R.slot($, "data"), "pls").value = R.copy($.return_pls);
        R.child(R.slot($, "data"), "pgroup").value = 0;
        c.f.raid_routes_log((R.str((R.str("⟪010826⟫") + R.str(c.f.raid_routes_location_name($.return_pls)))) + R.str("。")), "cyan");
      } else {
        $.forbid_with_parts = (R.bool(!R.bool((R.lookup($.pve, "forbid_warp_with_seal_parts") != null))) || R.bool(!R.bool(!R.bool(R.lookup($.pve, "forbid_warp_with_seal_parts")))));
        if (R.bool($.forbid_with_parts)) {
          _loop48: for (($.i = 0); R.bool(((R.cmp($.i, 6) <= 0))); R.increment(R.slot($, "i"), 1, true)) {
            c.tick();
            if (R.bool(!R.eq(c.f.raid_get_part_id_from_item(c.f.raid_get_item_from_slot($.data, $.i)), "", true))) {
              c.f.raid_routes_log("⟪010827⟫", "red");
              return true;
            }
          }
        }
        $.forbid_local_charge = (R.bool(!R.bool((R.lookup($.pve, "forbid_warp_during_local_charge") != null))) || R.bool(!R.bool(!R.bool(R.lookup($.pve, "forbid_warp_during_local_charge")))));
        if (R.bool($.forbid_local_charge)) {
          $.ev = R.copy((R.bool(c.f.function_exists("raid_event_state")) ? R.value(c.f.raid_event_state()) : R.value(c.f.raid_routes_state())));
          $.charging = (R.bool(!R.bool(!R.bool(R.lookup($.ev, "boss_charging")))) || R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.ev, "boss", true), "charging")))));
          $.boss_pls = R.copy((R.bool((R.lookup($.ev, "boss_pls") != null)) ? c.f.intval(R.at($.ev, "boss_pls")) : (R.bool((R.lookup(R.lookup($.ev, "boss", true), "pls") != null)) ? c.f.intval(R.at(R.at($.ev, "boss"), "pls")) : (-R.num(1)))));
          if (R.bool((R.bool((R.bool($.charging) && R.bool(R.eq(c.f.intval((R.bool((R.lookup($.data, "pgroup") != null)) ? R.at($.data, "pgroup") : 0)), 0, true)))) && R.bool(R.eq(c.f.intval(R.at($.data, "pls")), $.boss_pls, true))))) {
            c.f.raid_routes_log("⟪010828⟫", "red");
            return true;
          }
        }
        R.child(R.child(R.child(R.slot($, "data"), "clbpara"), "raid"), "warp_return").value = R.dict(["pls", R.copy(c.f.intval(R.at($.data, "pls"))), "pgroup", R.copy(c.f.intval((R.bool((R.lookup($.data, "pgroup") != null)) ? R.at($.data, "pgroup") : 0)))]);
        R.child(R.slot($, "data"), "pls").value = R.copy($.source);
        R.child(R.slot($, "data"), "pgroup").value = R.copy($.hidden_group);
        c.f.raid_routes_log("⟪010829⟫", "cyan");
        if (R.bool(!R.bool(R.lookup(R.lookup(R.lookup($.data, "clbpara", true), "raid", true), "visited_source")))) {
          R.child(R.child(R.child(R.slot($, "data"), "clbpara"), "raid"), "visited_source").value = 1;
          c.f.raid_routes_log("⟪010830⟫", "evergreen");
        }
      }
      return true;
      return null;
    } finally { R.release($); }
  });
  c.declare("raid_handle_route_itemuse", function rule_raid_handle_route_itemuse(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data","slot","item"], [0]);
    try {
      if (R.bool(c.f.raid_use_warp_beacon(R.slot($, "data"), $.slot, $.item))) {
        return true;
      }
      if (R.bool(!R.eq(c.f.raid_get_part_id_from_item($.item), "", true))) {
        return c.f.raid_use_seal_part(R.slot($, "data"), $.slot, $.item);
      }
      return false;
      return null;
    } finally { R.release($); }
  });
  c.declare("raid_handle_route_command", function rule_raid_handle_route_command(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data","command"], [0]);
    try {
      R.alias(R.slot($, "bid"), R.slot(c.globals, "bid"));
      if (R.bool(c.f.preg_match("/^raid_store_([0-6])$/", $.command, R.slot($, "match")))) {
        c.f.raid_store_item(R.slot($, "data"), c.f.intval(R.at($.match, 1)));
        return true;
      }
      if (R.bool(R.eq($.command, "raid_extract", true))) {
        c.f.raid_extract_player(R.slot($, "data"));
        return true;
      }
      if (R.bool(c.f.preg_match("/^raid_convert_([0-6])$/", $.command, R.slot($, "match")))) {
        c.f.raid_convert_material_slot(R.slot($, "data"), c.f.intval(R.at($.match, 1)));
        return true;
      }
      if (R.bool(R.eq($.command, "raid_claim_corpse", true))) {
        c.f.raid_claim_corpse_ledger(R.slot($, "data"), (R.bool(($.bid != null)) ? c.f.intval($.bid) : 0));
        return true;
      }
      if (R.bool(c.f.preg_match("/^raid_deploy_([a-zA-Z0-9_\\-]+)$/", $.command, R.slot($, "match")))) {
        $.slot = R.copy(c.f.raid_find_part_slot($.data, R.at($.match, 1)));
        if (R.bool((R.cmp($.slot, 0) < 0))) {
          c.f.raid_routes_log("⟪010831⟫", "red");
        } else {
          c.f.raid_use_seal_part(R.slot($, "data"), $.slot);
        }
        return true;
      }
      return null;
      return null;
    } finally { R.release($); }
  });
  c.declare("raid_panel_boss_status", function rule_raid_panel_boss_status(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data"]);
    try {
      R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
      R.alias(R.slot($, "tablepre"), R.slot(c.globals, "tablepre"));
      R.alias(R.slot($, "state"), c.f.raid_routes_state());
      $.action_cfg = R.copy(c.f.raid_get_config("action"));
      $.boss = R.copy((R.bool((R.bool(!R.bool(!R.bool(R.lookup($.state, "boss")))) && R.bool(c.f.is_array(R.at($.state, "boss"))))) ? R.at($.state, "boss") : R.record()));
      $.spawned = (R.bool(!R.bool(!R.bool(R.lookup($.state, "boss_spawned")))) || R.bool(!R.bool(!R.bool(R.lookup($.boss, "spawned")))));
      $.boss_pls = R.copy((R.bool((R.lookup($.state, "boss_pls") != null)) ? c.f.intval(R.at($.state, "boss_pls")) : (R.bool((R.lookup($.boss, "pls") != null)) ? c.f.intval(R.at($.boss, "pls")) : (-R.num(1)))));
      if (R.bool((R.bool((R.bool($.spawned) && R.bool((R.cmp($.boss_pls, 0) < 0)))) && R.bool(($.db != null && $.tablepre != null))))) {
        $.result = R.copy($.db.query(("SELECT pls FROM " + R.str($.tablepre) + "players WHERE type=94 AND hp>0 LIMIT 1")));
        if (R.bool($.db.num_rows($.result))) {
          $.boss_pls = R.copy(c.f.intval($.db.result($.result, 0)));
        }
      }
      if (R.bool(!R.bool($.spawned))) {
        $.actions = R.copy(c.f.intval((R.bool((R.lookup(R.lookup(R.lookup($.data, "clbpara", true), "raid", true), "trigger_actions") != null)) ? R.at(R.at(R.at($.data, "clbpara"), "raid"), "trigger_actions") : 0)));
        $.spawn_threshold = R.copy(c.f.max(1, c.f.intval((R.bool((R.lookup($.action_cfg, "spawn_actions_per_player") != null)) ? R.at($.action_cfg, "spawn_actions_per_player") : 10))));
        return R.dict([
          "progress", R.copy(c.f.min($.spawn_threshold, $.actions)),
          "max", R.copy($.spawn_threshold),
          "desc", event("countdown",{actions:$.actions,threshold:$.spawn_threshold})
        ]);
      }
      $.charging = (R.bool(!R.bool(!R.bool(R.lookup($.state, "boss_charging")))) || R.bool(!R.bool(!R.bool(R.lookup($.boss, "charging")))));
      $.remaining = R.copy((R.bool((R.lookup($.state, "boss_charge_remaining") != null)) ? c.f.intval(R.at($.state, "boss_charge_remaining")) : c.f.intval((R.bool((R.lookup($.boss, "charge_remaining") != null)) ? R.at($.boss, "charge_remaining") : 0))));
      $.counter = R.copy((R.bool((R.lookup($.state, "boss_action_counter") != null)) ? c.f.intval(R.at($.state, "boss_action_counter")) : c.f.intval((R.bool((R.lookup($.boss, "action_counter") != null)) ? R.at($.boss, "action_counter") : 0))));
      $.target = R.copy((R.bool((R.bool((R.lookup($.state, "target_name") != null)) && R.bool(!R.eq(R.at($.state, "target_name"), "", true)))) ? R.at($.state, "target_name") : (R.bool((R.lookup($.state, "boss_target_name") != null)) ? R.at($.state, "boss_target_name") : (R.bool((R.lookup($.boss, "target_name") != null)) ? R.at($.boss, "target_name") : "⟪010834⟫"))));
      $.desc = event("target",{place:c.f.raid_routes_location_name($.boss_pls),target:$.target,progress:$.counter});
      if (R.bool($.charging)) {
        $.desc += $.remaining===1?event("lastAction"):event("charging",{count:$.remaining});
      }
      $.action_threshold = R.copy((R.bool(c.f.function_exists("raid_get_boss_action_threshold")) ? c.f.raid_get_boss_action_threshold($.data) : c.f.max(1, c.f.intval((R.bool((R.lookup($.action_cfg, "boss_action_threshold") != null)) ? R.at($.action_cfg, "boss_action_threshold") : 3)))));
      return R.dict(["progress", R.copy($.counter), "max", R.copy($.action_threshold), "desc", R.copy($.desc)]);
      return null;
    } finally { R.release($); }
  });
  c.declare("raid_sync_tasks", function rule_raid_sync_tasks(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data","reconcile"], [0]);
    if (_args.length <= 1) $.reconcile = true;
    try {
      c.f.raid_routes_decode_clbpara(R.slot($, "data"));
      if (R.bool($.reconcile)) {
        c.f.raid_reconcile_seal_parts(R.slot($, "data"));
      }
      R.alias(R.slot($, "state"), c.f.raid_routes_state());
      $.pve = R.copy(c.f.raid_get_config("pve"));
      $.tasks = R.record();
      $.boss_view = R.copy(c.f.raid_panel_boss_status($.data));
      R.child(R.slot($, "tasks"), "raid_bird").value = R.dict([
        "title", "⟪010840⟫",
        "step_desc", R.copy(R.at($.boss_view, "desc")),
        "progress", R.copy(R.at($.boss_view, "progress")),
        "progress_max", R.copy(R.at($.boss_view, "max")),
        "actions", R.record()
      ]);
      $.stored = R.record();
      const _loop49Source = R.at(R.at(R.at($.data, "clbpara"), "raid"), "stored_items");
      _loop49: for (const _loop49Key of R.keys(_loop49Source)) {
        c.tick();
        $.entry = R.copy(_loop49Source[_loop49Key]);
        R.child(R.slot($,"stored")).value = event("stash",{item:$.entry.name,points:$.entry.score});
      }
      $.pvp_actions = R.record();
      $.route_available = R.copy(c.f.raid_can_use_route_command($.data));
      $.warp_name = R.copy((R.bool((R.lookup($.pve, "warp_item_name") != null)) ? R.at($.pve, "warp_item_name") : "⟦i02623⟧"));
      $.scoring_cfg = R.copy(c.f.raid_get_config("scoring"));
      $.shop_mult = R.copy((R.bool((R.lookup($.scoring_cfg, "shop_item_score_multiplier") != null)) ? c.f.floatval(R.at($.scoring_cfg, "shop_item_score_multiplier")) : 0.0));
      _loop50: for (($.i = 0); R.bool(((R.cmp($.i, 6) <= 0))); R.increment(R.slot($, "i"), 1, true)) {
        c.tick();
        $.item = R.copy(c.f.raid_get_item_from_slot($.data, $.i));
        if (R.bool((R.bool((R.bool(!R.bool(c.f.raid_is_item_present($.item))) || R.bool(c.f.raid_is_protected_item($.item)))) || R.bool(R.eq(R.at($.item, "itm"), $.warp_name, true))))) {
          continue _loop50;
        }
        if (R.bool((R.bool(c.f.raid_is_shop_item($.item)) && R.bool((R.cmp($.shop_mult, 0.0) <= 0))))) {
          continue _loop50;
        }
        R.child(R.slot($, "pvp_actions"), (R.str("store_") + R.str($.i))).value = R.dict(["label", (R.str("⟪010842⟫") + R.str(R.at($.item, "itm"))), "command", (R.str("raid_store_") + R.str($.i)), "disabled", !R.bool($.route_available)]);
      }
      R.child(R.slot($, "pvp_actions"), "extract").value = R.dict(["label", "⟪010843⟫", "command", "raid_extract", "disabled", !R.bool($.route_available)]);
      R.child(R.slot($, "tasks"), "raid_pvp").value = R.dict([
        "title", "⟪010844⟫",
        "step_desc", (R.str((R.str((R.str("⟪010845⟫") + R.str(c.f.intval(R.at(R.at(R.at($.data, "clbpara"), "raid"), "score"))))) + R.str("⟪010846⟫"))) + R.str((R.bool(!R.bool($.stored)) ? "⟦v00005⟧" : c.f.implode(event("list"), $.stored)))),
        "progress", R.copy(c.f.intval(R.at(R.at(R.at($.data, "clbpara"), "raid"), "score"))),
        "progress_max", 0,
        "actions", R.copy($.pvp_actions)
      ]);
      $.material = R.copy((R.bool((R.lookup($.state, "material") != null)) ? R.at($.state, "material") : R.record()));
      $.target = R.copy((R.bool((R.lookup($.pve, "data_target") != null)) ? c.f.intval(R.at($.pve, "data_target")) : 50000));
      $.source = R.copy((R.bool((R.lookup($.pve, "source_location") != null)) ? c.f.intval(R.at($.pve, "source_location")) : 121));
      $.allow_treasure = !R.bool(!R.bool(R.lookup($.pve, "allow_treasure_conversion")));
      $.pve_actions = R.record();
      if (R.bool((R.bool(R.eq(c.f.intval(R.at($.data, "pls")), $.source, true)) && R.bool((R.cmp(c.f.intval(R.at($.state, "progress")), $.target) < 0))))) {
        _loop51: for (($.i = 0); R.bool(((R.cmp($.i, 6) <= 0))); R.increment(R.slot($, "i"), 1, true)) {
          c.tick();
          $.item = R.copy(c.f.raid_get_item_from_slot($.data, $.i));
          if (R.bool((R.bool(!R.bool(c.f.raid_is_item_present($.item))) || R.bool(c.f.raid_is_protected_item($.item))))) {
            continue _loop51;
          }
          if (R.bool(c.f.raid_is_pve_material($.item, $.material))) {
            R.child(R.slot($, "pve_actions"), (R.str("convert_") + R.str($.i))).value = R.dict(["label", (R.str("⟪010847⟫") + R.str(R.at($.item, "itm"))), "command", (R.str("raid_convert_") + R.str($.i)), "disabled", !R.bool($.route_available)]);
          } else if (R.bool((R.bool($.allow_treasure) && R.bool(c.f.raid_is_treasure_item($.item))))) {
            R.child(R.slot($, "pve_actions"), (R.str("convert_") + R.str($.i))).value = R.dict(["label", (R.str("⟪010848⟫") + R.str(R.at($.item, "itm"))), "command", (R.str("raid_convert_") + R.str($.i)), "disabled", !R.bool($.route_available)]);
          }
        }
      }
      $.pve_desc = (R.str((R.str("⟪010849⟫") + R.str((R.bool(!R.bool(!R.bool(R.lookup($.material, "itm")))) ? R.at($.material, "itm") : "⟪010850⟫")))) + R.str("⟪010851⟫"));
      if (R.bool((R.bool((R.bool(!R.bool(R.lookup($.state, "parts_released"))) && R.bool((R.cmp(c.f.intval(R.at($.state, "progress")), $.target) < 0)))) && R.bool(!R.bool(!R.bool(R.lookup($.material, "itm"))))))) {
        $.hint_locs = R.copy(c.f.raid_get_pve_material_hint_locations(3));
        if (R.bool(!R.bool(!R.bool($.hint_locs)))) {
          R.modify(R.slot($, "pve_desc"), ".", (R.str((R.str(" ⟪010852⟫") + R.str(c.f.implode(event("list"), $.hint_locs)))) + R.str("⟪010853⟫")));
        } else if (R.bool(c.f.raid_is_treasure_item($.material))) {
          R.modify(R.slot($, "pve_desc"), ".", " ⟪010854⟫");
        }
      }
      R.child(R.slot($, "tasks"), "raid_pve").value = R.dict(["title", "⟪010855⟫", "step_desc", R.copy($.pve_desc), "progress", R.copy(c.f.intval(R.at($.state, "progress"))), "progress_max", R.copy($.target), "actions", R.copy($.pve_actions)]);
      if (R.bool(!R.bool(!R.bool(R.lookup($.state, "parts_released"))))) {
        $.part_lines = R.record();
        $.part_actions = R.record();
        const _loop52Source = R.at($.state, "parts");
        _loop52: for (const _loop52Key of R.keys(_loop52Source)) {
          c.tick();
          $.part_id = _loop52Key;
          $.part = R.copy(_loop52Source[_loop52Key]);
          $.deploy_name = R.copy(c.f.raid_routes_location_name((R.bool((R.lookup($.part, "deploy") != null)) ? R.at($.part, "deploy") : 0)));
          R.child(R.slot($,"part_lines")).value=raidPart(c.f,$.part,$.deploy_name);
          $.slot = R.copy(c.f.raid_find_part_slot($.data, $.part_id));
          if (R.bool((R.cmp($.slot, 0) >= 0))) {
            R.child(R.slot($, "part_actions"), (R.str("deploy_") + R.str($.part_id))).value = R.dict([
              "label", event("deploy",{part:R.str($.part.name)}),
              "command", (R.str("raid_deploy_") + R.str($.part_id)),
              "disabled", (R.bool(!R.bool($.route_available)) || R.bool(!R.eq(c.f.intval(R.at($.data, "pls")), c.f.intval(R.at($.part, "deploy")), true)))
            ]);
          }
        }
        $.deployed = 0;
        const _loop53Source = R.at($.state, "parts");
        _loop53: for (const _loop53Key of R.keys(_loop53Source)) {
          c.tick();
          $.part = R.copy(_loop53Source[_loop53Key]);
          if (R.bool(!R.bool(!R.bool(R.lookup($.part, "deployed"))))) {
            R.increment(R.slot($, "deployed"), 1, true);
          }
        }
        R.child(R.slot($, "tasks"), "raid_parts").value = R.dict([
          "title", "⟪010862⟫",
          "step_desc", R.copy(c.f.implode(event("separator"), $.part_lines)),
          "progress", R.copy($.deployed),
          "progress_max", R.copy(c.f.count(R.at($.state, "parts"))),
          "actions", R.copy($.part_actions)
        ]);
      }
      R.child(R.child(R.child(R.slot($, "data"), "clbpara"), "raid"), "tasks").value = R.copy($.tasks);
      return $.tasks;
      return null;
    } finally { R.release($); }
  });
  c.declare("raid_sync_task_panel", function rule_raid_sync_task_panel(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data","reconcile"], [0]);
    if (_args.length <= 1) $.reconcile = false;
    try {
      return c.f.raid_sync_tasks(R.slot($, "data"), $.reconcile);
      return null;
    } finally { R.release($); }
  });
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  return 1;
}
