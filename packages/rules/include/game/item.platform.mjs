import {event} from "../../../engine/events.mjs"
// BUFFALO · include/game/item.platform.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  c.declare("platform_is_recorder_item", function rule_platform_is_recorder_item(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["itmpara"]);
    $.itmpara = R.copy(c.f.platform_to_array($.itmpara));
    return (R.bool((R.bool(!R.bool(!R.bool(R.lookup($.itmpara, "IsPlatformRecorder")))) || R.bool(!R.bool(!R.bool(R.lookup($.itmpara, "isPlatformRecorder")))))) || R.bool((R.bool(!R.bool(!R.bool(R.lookup($.itmpara, "platformPlayerMode")))) && R.bool(R.eq(c.f.strtoupper(R.at($.itmpara, "platformPlayerMode")), "CAPTURE")))));
    return null;
  });
  c.declare("item_platform", function rule_item_platform(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["itmn","data"], [1]);
    try {
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      R.alias(R.slot($, "nosta"), R.slot(c.globals, "nosta"));
      if (R.bool(!R.bool(($.data != null)))) {
        R.alias(R.slot($, "pdata"), R.slot(c.globals, "pdata"));
        R.alias(R.slot($, "data"), R.slot($, "pdata"));
      }
      $.itm_key = (R.str("itm") + R.str($.itmn));
      $.itmk_key = (R.str("itmk") + R.str($.itmn));
      $.itme_key = (R.str("itme") + R.str($.itmn));
      $.itms_key = (R.str("itms") + R.str($.itmn));
      $.itmsk_key = (R.str("itmsk") + R.str($.itmn));
      $.itmpara_key = (R.str("itmpara") + R.str($.itmn));
      if (R.bool(!R.bool(R.lookup($.data, $.itm_key)))) {
        R.modify(R.slot($, "log"), ".", "⟪019237⟫<br>");
        return null;
      }
      $.itmpara = R.copy(c.f.platform_to_array((R.bool((R.lookup($.data, $.itmpara_key) != null)) ? R.at($.data, $.itmpara_key) : R.record())));
      if (R.bool(c.f.platform_is_recorder_item($.itmpara))) {
        c.f.platform_record_current_player($.itmn, R.slot($, "data"), $.itmpara);
        return null;
      }
      if (R.bool(!R.bool(!R.bool(R.lookup(R.lookup(R.lookup($.data, "clbpara", true), "platform", true), "active"))))) {
        R.modify(R.slot($, "log"), ".", "⟪021874⟫<br>");
        return null;
      }
      $.source = R.copy(c.f.platform_resolve_source_data($.itmpara));
      if (R.bool(!R.bool(R.lookup($.source, "data")))) {
        R.modify(R.slot($, "log"), ".", "⟪021875⟫<br>");
        return null;
      }
      $.target_name = R.copy((R.bool(!R.bool(!R.bool(R.lookup($.source, "name")))) ? R.at($.source, "name") : "⟪010834⟫"));
      $.duration = R.copy(c.f.platform_get_duration($.itmpara));
      $.is_stat_persistent = R.copy(c.f.platform_bool(c.f.platform_config_value($.itmpara, R.list(["isStatPersistent", "IsStatPersistent"]), false)));
      $.project_data = R.copy(c.f.platform_filter_projectable_data(R.at($.source, "data")));
      if (R.bool((R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.data, "clbpara", true), "ex_lock")))) || R.bool((R.bool(c.f.function_exists("severe_can_horizon")) && R.bool(!R.bool(c.f.severe_can_horizon($.data)))))))) {
        R.remove($.project_data, "horizon");
      }
      if (R.bool(!R.bool($.project_data))) {
        R.modify(R.slot($, "log"), ".", "⟪021876⟫<br>");
        return null;
      }
      c.f.platform_consume_item(R.slot($, "data"), $.itmn, $.nosta);
      if (R.bool((R.cmp($.duration, 0) > 0))) {
        c.f.platform_save_state(R.slot($, "data"), $.project_data, $.target_name, $.duration, $.is_stat_persistent);
        if (R.bool(!R.bool(!R.bool(R.lookup($.itmpara, "platformHideDuration"))))) {
          R.child(R.child(R.child(R.slot($, "data"), "clbpara"), "platform"), "hide_duration").value = 1;
          R.modify(R.slot($, "log"), ".", "⟪021877⟫<br>");
        } else {
          R.modify(R.slot($,"log"),".",event("platformCapacity",{limit:'<span class="yellow">'+R.str($.duration)+'</span>'})+"<br>");
        }
      } else {
        R.modify(R.slot($, "log"), ".", "⟪021879⟫<br>");
      }
      c.f.platform_apply_data(R.slot($, "data"), $.project_data, $.target_name);
      if (R.bool((R.bool((R.bool((R.cmp($.duration, 0) > 0)) && R.bool(!R.bool(!R.bool(R.lookup($.itmpara, "platformSkills")))))) && R.bool(c.f.is_array(R.at($.itmpara, "platformSkills")))))) {
        $.allowed = R.list(["npc_overrainbow", "npc_7colour", "npc_wrelease", "npc_flying", "npc_mecstasy", "npc_perfectspy"]);
        const _loop1Source = c.f.array_intersect($.allowed, R.at($.itmpara, "platformSkills"));
        _loop1: for (const _loop1Key of R.keys(_loop1Source)) {
          c.tick();
          $.skill = R.copy(_loop1Source[_loop1Key]);
          if (R.bool(!R.bool(c.f.in_array($.skill, (R.lookup(R.lookup($.data, "clbpara", true), "skill", true) ?? R.record()), true)))) {
            c.f.getclubskill($.skill, R.child(R.slot($, "data"), "clbpara"));
            R.child(R.child(R.child(R.child(R.slot($, "data"), "clbpara"), "platform"), "added_skills")).value = R.copy($.skill);
          }
        }
      }
      R.modify(R.slot($,"log"),".",event("platformName",{target:'<span class="yellow">'+R.str($.target_name)+'</span>'})+"<br>");
      $.ibis_lines = R.dict(["⟦n00015⟧", "<span class=\"clan\">⟪021881⟫</span><br>", "⟦n00016⟧", "<span class=\"yellow\">⟪021882⟫</span><br>", "⟦n00017⟧", "<span class=\"lime\">⟪021883⟫</span><br>"]);
      if (R.bool((R.lookup($.ibis_lines, $.target_name) != null))) {
        R.modify(R.slot($, "log"), ".", R.at($.ibis_lines, $.target_name));
      }
      if (R.bool((R.bool(!R.bool(R.lookup($.data, "type"))) && R.bool(c.f.function_exists("addnews"))))) {
        R.alias(R.slot($, "now"), R.slot(c.globals, "now"));
        c.f.addnews($.now, "npcplatformusage", R.at($.data, "name"));
      }
      return null;
    } finally { R.release($); }
  });
  c.declare("platform_record_current_player", function rule_platform_record_current_player(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["itmn","data","itmpara"], [1]);
    try {
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      $.itm_key = (R.str("itm") + R.str($.itmn));
      $.itmk_key = (R.str("itmk") + R.str($.itmn));
      $.itme_key = (R.str("itme") + R.str($.itmn));
      $.itms_key = (R.str("itms") + R.str($.itmn));
      $.itmsk_key = (R.str("itmsk") + R.str($.itmn));
      $.itmpara_key = (R.str("itmpara") + R.str($.itmn));
      $.capture_data = R.copy($.data);
      R.child(R.slot($, "capture_data"), $.itm_key).value = "";
      R.child(R.slot($, "capture_data"), $.itmk_key).value = "";
      R.child(R.slot($, "capture_data"), $.itme_key).value = 0;
      R.child(R.slot($, "capture_data"), $.itms_key).value = 0;
      R.child(R.slot($, "capture_data"), $.itmsk_key).value = "";
      R.child(R.slot($, "capture_data"), $.itmpara_key).value = "";
      $.platform_data = R.copy(c.f.platform_filter_projectable_data($.capture_data));
      $.owner_name = R.copy((R.bool((R.lookup($.data, "name") != null)) ? R.at($.data, "name") : "⟪021884⟫"));
      $.generated_name = c.f.platform_config_value($.itmpara,R.list(["GeneratedItm","generatedItm"]),event("platformDevice",{owner:$.owner_name}));
      $.new_para = R.dict([
        "IsPlatformItem", 1,
        "platformPlayerMode", "REPLAY",
        "platformPlayerData", R.copy($.platform_data),
        "platformSourceName", R.copy($.owner_name),
        "isStatPersistent", R.copy(c.f.platform_bool(c.f.platform_config_value($.itmpara, R.list(["isStatPersistent", "IsStatPersistent"]), false)))
      ]);
      $.duration = R.copy(c.f.platform_get_duration($.itmpara));
      if (R.bool((R.cmp($.duration, 0) > 0))) {
        R.child(R.slot($, "new_para"), "platformTransformTime").value = R.copy($.duration);
      }
      R.child(R.slot($, "data"), $.itm_key).value = R.copy($.generated_name);
      R.child(R.slot($, "data"), $.itmk_key).value = R.copy(c.f.platform_config_value($.itmpara, R.list(["GeneratedItmk", "generatedItmk"]), "💝"));
      R.child(R.slot($, "data"), $.itme_key).value = R.copy(c.f.platform_config_value($.itmpara, R.list(["GeneratedItme", "generatedItme"]), (R.bool((R.lookup($.data, $.itme_key) != null)) ? R.at($.data, $.itme_key) : 1)));
      R.child(R.slot($, "data"), $.itms_key).value = R.copy(c.f.platform_config_value($.itmpara, R.list(["GeneratedItms", "generatedItms"]), 1));
      R.child(R.slot($, "data"), $.itmsk_key).value = R.copy(c.f.platform_config_value($.itmpara, R.list(["GeneratedItmsk", "generatedItmsk"]), (R.bool((R.lookup($.data, $.itmsk_key) != null)) ? R.at($.data, $.itmsk_key) : "")));
      R.child(R.slot($, "data"), $.itmpara_key).value = R.copy($.new_para);
      R.modify(R.slot($,"log"),".",event("platformRecorded",{item:'<span class="yellow">'+R.str($.generated_name)+'</span>'})+"<br>");
      return null;
    } finally { R.release($); }
  });
  c.declare("platform_tick", function rule_platform_tick(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data","act"], [0]);
    if (_args.length <= 1) $.act = "";
    try {
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      if (R.bool(!R.bool(($.data != null)))) {
        R.alias(R.slot($, "pdata"), R.slot(c.globals, "pdata"));
        R.alias(R.slot($, "data"), R.slot($, "pdata"));
      }
      if (R.bool((R.bool((R.bool(!R.bool(R.lookup($.data, "clbpara"))) || R.bool(!R.bool(c.f.is_array(R.at($.data, "clbpara")))))) || R.bool(!R.bool(R.lookup(R.lookup(R.lookup($.data, "clbpara", true), "platform", true), "active")))))) {
        return false;
      }
      $.state = R.copy(R.at(R.at($.data, "clbpara"), "platform"));
      if (R.bool((R.bool(!R.bool(R.lookup($.state, "duration"))) || R.bool(!R.bool(R.lookup($.state, "original")))))) {
        c.f.platform_clear_state(R.slot($, "data"));
        return false;
      }
      $.randver = R.copy((R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.data, "clbpara", true), "randver1")))) ? c.f.intval(R.at(R.at($.data, "clbpara"), "randver1")) : 10));
      $.roll_max = R.copy(c.f.max(1, c.f.intval(c.f.ceil(R.arithmetic($.randver, "/", 10)))));
      $.increase = R.copy((R.bool(!R.bool(!R.bool(R.lookup($.state, "hide_duration")))) ? 1 : c.f.rand(1, $.roll_max)));
      R.child(R.child(R.child(R.slot($, "data"), "clbpara"), "platform"), "progress").value = R.copy((R.bool((R.lookup($.state, "progress") != null)) ? R.add(R.at($.state, "progress"), $.increase) : $.increase));
      if (R.bool((R.bool(!R.bool(!R.bool(R.lookup($.state, "hide_duration")))) ? (R.cmp(R.at(R.at(R.at($.data, "clbpara"), "platform"), "progress"), R.at($.state, "duration")) >= 0) : (R.cmp(R.at(R.at(R.at($.data, "clbpara"), "platform"), "progress"), R.at($.state, "duration")) > 0)))) {
        c.f.restoreplayeroriginaldata(R.slot($, "data"));
        R.modify(R.slot($, "log"), ".", "⟪021888⟫<br>");
        return true;
      }
      return false;
      return null;
    } finally { R.release($); }
  });
  c.declare("restoreplayeroriginaldata", function rule_restoreplayeroriginaldata(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data"], [0]);
    try {
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      if (R.bool(!R.bool(($.data != null)))) {
        R.alias(R.slot($, "pdata"), R.slot(c.globals, "pdata"));
        R.alias(R.slot($, "data"), R.slot($, "pdata"));
      }
      if (R.bool((R.bool((R.bool(!R.bool(R.lookup($.data, "clbpara"))) || R.bool(!R.bool(c.f.is_array(R.at($.data, "clbpara")))))) || R.bool(!R.bool(R.lookup(R.lookup(R.lookup($.data, "clbpara", true), "platform", true), "active")))))) {
        R.modify(R.slot($, "log"), ".", "⟪021889⟫<br>");
        return false;
      }
      $.state = R.copy(R.at(R.at($.data, "clbpara"), "platform"));
      if (R.bool((R.bool(!R.bool(R.lookup($.state, "original"))) || R.bool(!R.bool(c.f.is_array(R.at($.state, "original"))))))) {
        c.f.platform_clear_state(R.slot($, "data"));
        R.modify(R.slot($, "log"), ".", "⟪021890⟫<br>");
        return false;
      }
      $.restore_data = R.copy(R.at($.state, "original"));
      if (R.bool(!R.bool(!R.bool(R.lookup($.state, "isStatPersistent"))))) {
        $.restore_data = R.copy(c.f.platform_apply_persistent_growth($.restore_data, $.data, $.state));
      }
      const _loop2Source = $.restore_data;
      _loop2: for (const _loop2Key of R.keys(_loop2Source)) {
        c.tick();
        $.field = _loop2Key;
        $.value = R.copy(_loop2Source[_loop2Key]);
        if (R.bool((R.bool(R.eq($.field, "horizon", true)) && R.bool((R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.data, "clbpara", true), "ex_lock")))) || R.bool((R.bool(c.f.function_exists("severe_can_horizon")) && R.bool(!R.bool(c.f.severe_can_horizon($.data)))))))))) {
          continue _loop2;
        }
        R.child(R.slot($, "data"), $.field).value = R.copy($.value);
      }
      c.f.platform_clear_state(R.slot($, "data"));
      R.modify(R.slot($, "log"), ".", "⟪021891⟫<br>");
      return true;
      return null;
    } finally { R.release($); }
  });
  c.declare("platform_resolve_source_data", function rule_platform_resolve_source_data(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["itmpara"]);
    try {
      R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
      R.alias(R.slot($, "tablepre"), R.slot(c.globals, "tablepre"));
      $.mode = R.copy(c.f.strtoupper(c.f.platform_config_value($.itmpara, R.list(["platformPlayerMode", "PlatformPlayerMode"]), "REPLAY")));
      $.data = R.record();
      $.name = "";
      if (R.bool(R.eq($.mode, "PID"))) {
        $.target_pid = R.copy(c.f.intval(c.f.platform_config_value($.itmpara, R.list(["targetPID", "TargetPID", "platformTargetPID"]), 0)));
        if (R.bool((R.cmp($.target_pid, 0) > 0))) {
          if (R.bool(c.f.function_exists("fetch_playerdata_by_pid"))) {
            $.data = R.copy(c.f.fetch_playerdata_by_pid($.target_pid));
          } else {
            $.result = R.copy($.db.query(("SELECT * FROM " + R.str($.tablepre) + "players WHERE pid='" + R.str($.target_pid) + "'")));
            if (R.bool($.db.num_rows($.result))) {
              $.data = R.copy($.db.fetch_array($.result));
            }
          }
        }
      } else {
        $.data = R.copy(c.f.platform_extract_replay_data($.itmpara));
      }
      if (R.bool(!R.bool(!R.bool(R.lookup($.data, "name"))))) {
        $.name = R.copy(R.at($.data, "name"));
      } else {
        $.name = R.copy(c.f.platform_config_value($.itmpara, R.list(["platformSourceName", "PlatformSourceName", "PlatformName"]), ""));
      }
      return R.dict(["data", R.copy($.data), "name", R.copy($.name)]);
      return null;
    } finally { R.release($); }
  });
  c.declare("platform_extract_replay_data", function rule_platform_extract_replay_data(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["itmpara"]);
    $.data = R.record();
    $.direct_data = R.copy(c.f.platform_config_value($.itmpara, R.list(["platformPlayerData", "PlatformPlayerData"]), R.record()));
    if (R.bool(c.f.is_array($.direct_data))) {
      $.data = R.copy($.direct_data);
    }
    const _loop3Source = c.f.platform_projectable_fields();
    _loop3: for (const _loop3Key of R.keys(_loop3Source)) {
      c.tick();
      $.field = R.copy(_loop3Source[_loop3Key]);
      $.legacy_key = (R.str("PlatformPlayer") + R.str(c.f.ucfirst($.field)));
      if (R.bool((R.lookup($.itmpara, $.legacy_key) != null))) {
        R.child(R.slot($, "data"), $.field).value = R.copy(R.at($.itmpara, $.legacy_key));
      }
    }
    return $.data;
    return null;
  });
  c.declare("extractplatformplayerdata", function rule_extractplatformplayerdata(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["itmpara"]);
    return c.f.platform_extract_replay_data(c.f.platform_to_array($.itmpara));
    return null;
  });
  c.declare("saveplayeroriginaldata", function rule_saveplayeroriginaldata(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data"], [0]);
    try {
      if (R.bool((R.bool(!R.bool(R.lookup($.data, "clbpara"))) || R.bool(!R.bool(c.f.is_array(R.at($.data, "clbpara"))))))) {
        R.child(R.slot($, "data"), "clbpara").value = R.copy(c.f.get_clbpara((R.bool((R.lookup($.data, "clbpara") != null)) ? R.at($.data, "clbpara") : R.record())));
      }
      R.child(R.child(R.child(R.slot($, "data"), "clbpara"), "platform"), "original").value = R.copy(c.f.platform_filter_projectable_data($.data));
      R.child(R.child(R.child(R.slot($, "data"), "clbpara"), "platform"), "active").value = true;
      return null;
    } finally { R.release($); }
  });
  c.declare("applyplatformdatatoplayer", function rule_applyplatformdatatoplayer(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data","platformData"], [0]);
    try {
      c.f.platform_apply_data(R.slot($, "data"), c.f.platform_filter_projectable_data($.platformData), "");
      return null;
    } finally { R.release($); }
  });
  c.declare("platform_save_state", function rule_platform_save_state(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data","project_data","target_name","duration","is_stat_persistent"], [0]);
    try {
      if (R.bool((R.bool(!R.bool(R.lookup($.data, "clbpara"))) || R.bool(!R.bool(c.f.is_array(R.at($.data, "clbpara"))))))) {
        R.child(R.slot($, "data"), "clbpara").value = R.copy(c.f.get_clbpara((R.bool((R.lookup($.data, "clbpara") != null)) ? R.at($.data, "clbpara") : R.record())));
      }
      R.child(R.child(R.slot($, "data"), "clbpara"), "platform").value = R.dict([
        "active", true,
        "targetName", R.copy($.target_name),
        "duration", R.copy(c.f.intval($.duration)),
        "progress", 0,
        "isStatPersistent", R.copy((R.bool($.is_stat_persistent) ? 1 : 0)),
        "original", R.copy(c.f.platform_filter_projectable_data($.data)),
        "startStats", R.copy(c.f.platform_collect_stats($.project_data))
      ]);
      return null;
    } finally { R.release($); }
  });
  c.declare("platform_apply_data", function rule_platform_apply_data(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data","project_data","target_name"], [0]);
    try {
      if (R.bool((R.bool(!R.bool(R.lookup($.data, "clbpara"))) || R.bool(!R.bool(c.f.is_array(R.at($.data, "clbpara"))))))) {
        R.child(R.slot($, "data"), "clbpara").value = R.copy(c.f.get_clbpara((R.bool((R.lookup($.data, "clbpara") != null)) ? R.at($.data, "clbpara") : R.record())));
      }
      const _loop4Source = c.f.platform_filter_projectable_data($.project_data);
      _loop4: for (const _loop4Key of R.keys(_loop4Source)) {
        c.tick();
        $.field = _loop4Key;
        $.value = R.copy(_loop4Source[_loop4Key]);
        R.child(R.slot($, "data"), $.field).value = R.copy($.value);
      }
      if (R.bool(!R.eq($.target_name, "", true))) {
        R.child(R.child(R.slot($, "data"), "clbpara"), "PlatformName").value = R.copy($.target_name);
      }
      return null;
    } finally { R.release($); }
  });
  c.declare("platform_apply_persistent_growth", function rule_platform_apply_persistent_growth(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["restore_data","current_data","state"]);
    $.start_stats = R.copy((R.bool((R.bool(!R.bool(!R.bool(R.lookup($.state, "startStats")))) && R.bool(c.f.is_array(R.at($.state, "startStats"))))) ? R.at($.state, "startStats") : R.record()));
    const _loop5Source = c.f.platform_persistent_stat_fields();
    _loop5: for (const _loop5Key of R.keys(_loop5Source)) {
      c.tick();
      $.field = R.copy(_loop5Source[_loop5Key]);
      $.start = R.copy((R.bool((R.lookup($.start_stats, $.field) != null)) ? c.f.intval(R.at($.start_stats, $.field)) : 0));
      $.current = R.copy((R.bool((R.lookup($.current_data, $.field) != null)) ? c.f.intval(R.at($.current_data, $.field)) : 0));
      $.growth = R.copy(c.f.max(0, (R.num($.current) - R.num($.start))));
      if (R.bool((R.cmp($.growth, 0) > 0))) {
        R.child(R.slot($, "restore_data"), $.field).value = R.copy((R.bool((R.lookup($.restore_data, $.field) != null)) ? R.add(c.f.intval(R.at($.restore_data, $.field)), $.growth) : $.growth));
      }
    }
    return $.restore_data;
    return null;
  });
  c.declare("platform_collect_stats", function rule_platform_collect_stats(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data"]);
    $.stats = R.record();
    const _loop6Source = c.f.platform_persistent_stat_fields();
    _loop6: for (const _loop6Key of R.keys(_loop6Source)) {
      c.tick();
      $.field = R.copy(_loop6Source[_loop6Key]);
      R.child(R.slot($, "stats"), $.field).value = R.copy((R.bool((R.lookup($.data, $.field) != null)) ? c.f.intval(R.at($.data, $.field)) : 0));
    }
    return $.stats;
    return null;
  });
  c.declare("platform_clear_state", function rule_platform_clear_state(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data"], [0]);
    try {
      if (R.bool((R.bool(!R.bool(R.lookup($.data, "clbpara"))) || R.bool(!R.bool(c.f.is_array(R.at($.data, "clbpara"))))))) {
        R.child(R.slot($, "data"), "clbpara").value = R.copy(c.f.get_clbpara((R.bool((R.lookup($.data, "clbpara") != null)) ? R.at($.data, "clbpara") : R.record())));
      }
      const _loop7Source = (R.lookup(R.lookup(R.lookup($.data, "clbpara", true), "platform", true), "added_skills", true) ?? R.record());
      _loop7: for (const _loop7Key of R.keys(_loop7Source)) {
        c.tick();
        $.skill = R.copy(_loop7Source[_loop7Key]);
        c.f.lostclubskill($.skill, R.child(R.slot($, "data"), "clbpara"));
      }
      R.remove(R.at($.data, "clbpara"), "platform");
      R.remove(R.at($.data, "clbpara"), "PlatformName");
      R.remove(R.at($.data, "clbpara"), "platformTransformed");
      R.remove(R.at($.data, "clbpara"), "platformTransformTime");
      const _loop8Source = c.f.array_keys(R.at($.data, "clbpara"));
      _loop8: for (const _loop8Key of R.keys(_loop8Source)) {
        c.tick();
        $.key = R.copy(_loop8Source[_loop8Key]);
        if (R.bool(R.eq(c.f.strpos($.key, "ori"), 0, true))) {
          R.remove(R.at($.data, "clbpara"), $.key);
        }
      }
      return null;
    } finally { R.release($); }
  });
  c.declare("platform_consume_item", function rule_platform_consume_item(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data","itmn","nosta"], [0]);
    try {
      $.itm_key = (R.str("itm") + R.str($.itmn));
      $.itmk_key = (R.str("itmk") + R.str($.itmn));
      $.itme_key = (R.str("itme") + R.str($.itmn));
      $.itms_key = (R.str("itms") + R.str($.itmn));
      $.itmsk_key = (R.str("itmsk") + R.str($.itmn));
      $.itmpara_key = (R.str("itmpara") + R.str($.itmn));
      if (R.bool((R.bool(!R.bool((R.lookup($.data, $.itms_key) != null))) || R.bool(R.eq(R.at($.data, $.itms_key), $.nosta))))) {
        return null;
      }
      R.increment(R.child(R.slot($, "data"), $.itms_key), -1, true);
      if (R.bool((R.cmp(R.at($.data, $.itms_key), 0) <= 0))) {
        R.child(R.slot($, "data"), $.itm_key).value = "";
        R.child(R.slot($, "data"), $.itmk_key).value = "";
        R.child(R.slot($, "data"), $.itme_key).value = 0;
        R.child(R.slot($, "data"), $.itms_key).value = 0;
        R.child(R.slot($, "data"), $.itmsk_key).value = "";
        R.child(R.slot($, "data"), $.itmpara_key).value = "";
      }
      return null;
    } finally { R.release($); }
  });
  c.declare("platform_get_duration", function rule_platform_get_duration(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["itmpara"]);
    $.duration = R.copy(c.f.platform_config_value($.itmpara, R.list(["platformTransformTime", "PlatformTransformTime"]), null));
    if (R.bool((R.bool(R.eq($.duration, null, true)) && R.bool(!R.bool(!R.bool(R.lookup($.itmpara, "PlatformChargeBaseValue"))))))) {
      $.duration = R.copy(R.at($.itmpara, "PlatformChargeBaseValue"));
    }
    if (R.bool((R.bool(R.eq($.duration, null, true)) && R.bool(!R.bool(!R.bool(R.lookup($.itmpara, "PlatformIsTimed"))))))) {
      $.duration = 100;
    }
    return c.f.max(0, c.f.intval($.duration));
    return null;
  });
  c.declare("platform_filter_projectable_data", function rule_platform_filter_projectable_data(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data"]);
    $.filtered = R.record();
    if (R.bool(!R.bool(c.f.is_array($.data)))) {
      return $.filtered;
    }
    const _loop9Source = c.f.platform_projectable_fields();
    _loop9: for (const _loop9Key of R.keys(_loop9Source)) {
      c.tick();
      $.field = R.copy(_loop9Source[_loop9Key]);
      if (R.bool(c.f.array_key_exists($.field, $.data))) {
        R.child(R.slot($, "filtered"), $.field).value = R.copy(R.at($.data, $.field));
      }
    }
    return $.filtered;
    return null;
  });
  c.declare("platform_projectable_fields", function rule_platform_projectable_fields(..._args) {
    const $ = R.bindArgs(R.scope(), _args, []);
    $.fields = R.record();
    if (R.bool(c.f.function_exists("update_db_player_structure"))) {
      $.fields = R.copy(c.f.update_db_player_structure());
    }
    if (R.bool((R.bool(!R.bool($.fields)) || R.bool(!R.bool(c.f.is_array($.fields)))))) {
      $.fields = c.table("BUFFALO/game/item.platform","fields");
    }
    return c.f.array_values(c.f.array_diff($.fields, c.f.platform_forbidden_fields()));
    return null;
  });
  c.declare("platform_forbidden_fields", function rule_platform_forbidden_fields(..._args) {
    const $ = R.bindArgs(R.scope(), _args, []);
    return R.list([
      "pid",
      "type",
      "name",
      "pass",
      "ip",
      "endtime",
      "validtime",
      "deathtime",
      "cmdnum",
      "nick",
      "nicks",
      "skillpoint",
      "skills",
      "cdsec",
      "cdmsec",
      "cdtime",
      "action",
      "bid",
      "pgroup",
      "pls",
      "state",
      "teamID",
      "teamPass",
      "teamIcon",
      "clbpara"
    ]);
    return null;
  });
  c.declare("platform_persistent_stat_fields", function rule_platform_persistent_stat_fields(..._args) {
    const $ = R.bindArgs(R.scope(), _args, []);
    return R.list(["exp", "att", "def", "wp", "wk", "wg", "wc", "wd", "wf"]);
    return null;
  });
  c.declare("platform_config_value", function rule_platform_config_value(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["arr","keys","default"]);
    if (_args.length <= 2) $.default = null;
    if (R.bool(!R.bool(c.f.is_array($.arr)))) {
      return $.default;
    }
    const _loop10Source = $.keys;
    _loop10: for (const _loop10Key of R.keys(_loop10Source)) {
      c.tick();
      $.key = R.copy(_loop10Source[_loop10Key]);
      if (R.bool(c.f.array_key_exists($.key, $.arr))) {
        return R.at($.arr, $.key);
      }
    }
    return $.default;
    return null;
  });
  c.declare("platform_to_array", function rule_platform_to_array(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["para"]);
    $.para = R.copy(c.f.get_itmpara($.para));
    return (R.bool(c.f.is_array($.para)) ? $.para : R.record());
    return null;
  });
  c.declare("platform_bool", function rule_platform_bool(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["value"]);
    if (R.bool(c.f.is_bool($.value))) {
      return $.value;
    }
    if (R.bool(c.f.is_numeric($.value))) {
      return !R.eq(c.f.intval($.value), 0);
    }
    if (R.bool(c.f.is_string($.value))) {
      return c.f.in_array(c.f.strtolower($.value), R.list(["1", "true", "yes", "on"]), true);
    }
    return !R.bool(!R.bool($.value));
    return null;
  });
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  return 1;
}
