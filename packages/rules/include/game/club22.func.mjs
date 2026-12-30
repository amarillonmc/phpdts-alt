// BUFFALO · include/game/club22.func.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  c.declare("getfireseedrealtimedata", function rule_getfireseedrealtimedata(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["fireseed_id"]);
    try {
      R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
      R.alias(R.slot($, "tablepre"), R.slot(c.globals, "tablepre"));
      $.result = R.copy($.db.query(("SELECT * FROM " + R.str($.tablepre) + "players WHERE pid='" + R.str($.fireseed_id) + "' AND type=92")));
      if (R.bool(R.eq($.db.num_rows($.result), 0))) {
        return null;
      }
      $.fireseed_data = R.copy($.db.fetch_array($.result));
      if (R.bool((R.bool((R.cmp(R.at($.fireseed_data, "hp"), 0) <= 0)) || R.bool(R.eq(R.at($.fireseed_data, "pls"), 254))))) {
        return null;
      }
      if (R.bool(!R.bool(c.f.is_array(R.at($.fireseed_data, "clbpara"))))) {
        R.child(R.slot($, "fireseed_data"), "clbpara").value = R.copy(c.f.get_clbpara(R.at($.fireseed_data, "clbpara")));
      }
      return $.fireseed_data;
      return null;
    } finally { R.release($); }
  });
  c.declare("isfireseedalive", function rule_isfireseedalive(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["fireseed_id"]);
    return !R.eq(c.f.getfireseedrealtimedata($.fireseed_id), null, true);
    return null;
  });
  c.declare("fireseedrecruit", function rule_fireseedrecruit(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["npc"]);
    try {
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      R.alias(R.slot($, "now"), R.slot(c.globals, "now"));
      R.alias(R.slot($, "fireseed_recruit_rate"), R.slot(c.globals, "fireseed_recruit_rate"));
      R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
      R.alias(R.slot($, "tablepre"), R.slot(c.globals, "tablepre"));
      if (R.bool(!R.bool(($.data != null)))) {
        R.alias(R.slot($, "pdata"), R.slot(c.globals, "pdata"));
        R.alias(R.slot($, "data"), R.slot($, "pdata"));
      }
      R.extract($, $.data, c.constant("EXTR_REFS"));
      if (R.bool(!R.eq(R.at($.npc, "type"), 92))) {
        R.modify(R.slot($, "log"), ".", "<span class='red'>⟪019269⟫</span><br>");
        return false;
      }
      if (R.bool(!R.bool(c.f.is_array(R.at($.npc, "clbpara"))))) {
        R.child(R.slot($, "npc"), "clbpara").value = R.copy(c.f.get_clbpara(R.at($.npc, "clbpara")));
      }
      if (R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.npc, "clbpara", true), "owner"))))) {
        R.modify(R.slot($, "log"), ".", "<span class='yellow'>⟪019270⟫</span><br>");
        return false;
      }
      $.recruit_dice = R.copy(c.f.rand(1, 100));
      if (R.bool((R.cmp($.recruit_dice, $.fireseed_recruit_rate) > 0))) {
        R.modify(R.slot($, "log"), ".", "<span class='yellow'>⟪019271⟫</span><br>");
        return false;
      }
      if (R.bool(!R.bool((R.lookup($.clbpara, "fireseed") != null)))) {
        R.child(R.slot($, "clbpara"), "fireseed").value = R.record();
      }
      $.fireseed_id = R.copy(R.at($.npc, "pid"));
      R.child(R.child(R.slot($, "clbpara"), "fireseed"), $.fireseed_id).value = R.dict(["level", 1, "mode", 0, "horizon", 0, "items", R.record(), "recruited_time", R.copy($.now)]);
      R.child(R.child(R.slot($, "npc"), "clbpara"), "owner").value = R.copy($.pid);
      $.db.query(("UPDATE " + R.str($.tablepre) + "players SET hp='" + R.str(R.at($.npc, "mhp")) + "', sp='" + R.str(R.at($.npc, "msp")) + "' WHERE pid='" + R.str(R.at($.npc, "pid")) + "'"));
      $.npc_clbpara = R.copy(R.at($.npc, "clbpara"));
      $.encoded_npc_clbpara = R.copy(c.f.json_encode($.npc_clbpara, c.constant("JSON_UNESCAPED_UNICODE")));
      $.db.query(("UPDATE " + R.str($.tablepre) + "players SET clbpara='" + R.str($.encoded_npc_clbpara) + "' WHERE pid='" + R.str(R.at($.npc, "pid")) + "'"));
      $.encoded_player_clbpara = R.copy(c.f.json_encode($.clbpara, c.constant("JSON_UNESCAPED_UNICODE")));
      $.db.array_update((R.str($.tablepre) + R.str("players")), R.dict(["clbpara", R.copy($.encoded_player_clbpara)]), ("pid='" + R.str($.pid) + "'"));
      R.modify(R.slot($, "log"), ".", ("<span class='lime'>⟪019272⟫" + R.str(R.at($.npc, "name")) + "」⟪025704⟫</span><br>"));
      c.f.addnews($.now, "fireseed_recruit", $.name, R.at($.npc, "name"));
      return true;
      return null;
    } finally { R.release($); }
  });
  c.declare("fireseeddeploy", function rule_fireseeddeploy(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["fireseed_id","mode","deploypls"]);
    if (_args.length <= 2) $.deploypls = 0;
    try {
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      R.alias(R.slot($, "fireseed_deploy_modes"), R.slot(c.globals, "fireseed_deploy_modes"));
      R.alias(R.slot($, "plsinfo"), R.slot(c.globals, "plsinfo"));
      R.alias(R.slot($, "deepzones"), R.slot(c.globals, "deepzones"));
      R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
      R.alias(R.slot($, "tablepre"), R.slot(c.globals, "tablepre"));
      R.alias(R.slot($, "poseinfo"), R.slot(c.globals, "poseinfo"));
      if (R.bool(!R.bool(($.data != null)))) {
        R.alias(R.slot($, "pdata"), R.slot(c.globals, "pdata"));
        R.alias(R.slot($, "data"), R.slot($, "pdata"));
      }
      R.extract($, $.data, c.constant("EXTR_REFS"));
      if (R.bool(!R.bool((R.lookup(R.lookup($.clbpara, "fireseed", true), $.fireseed_id) != null)))) {
        R.modify(R.slot($, "log"), ".", "<span class='red'>⟪019273⟫</span><br>");
        return false;
      }
      if (R.bool(!R.bool(c.f.isfireseedalive($.fireseed_id)))) {
        R.modify(R.slot($, "log"), ".", "<span class='red'>⟪019274⟫</span><br>");
        return false;
      }
      if (R.bool(!R.bool((R.lookup($.fireseed_deploy_modes, $.mode) != null)))) {
        R.modify(R.slot($, "log"), ".", "<span class='red'>⟪019275⟫</span><br>");
        return false;
      }
      $.fspls = R.copy(c.f.intval($.deploypls));
      if (R.bool((R.bool((R.bool(c.f.in_array($.fspls, $.deepzones)) || R.bool((R.cmp($.fspls, 0) < 0)))) || R.bool((R.cmp($.fspls, 100) >= 0))))) {
        R.modify(R.slot($, "log"), ".", "<span class='red'>⟪019276⟫</span><br>");
        return false;
      }
      $.pose_map = R.dict([0, 1, 1, 3, 2, 2, 3, 4]);
      $.fs_pose = R.copy(R.at($.pose_map, $.mode));
      $.db.query(("UPDATE " + R.str($.tablepre) + "players SET pls='" + R.str($.fspls) + "', pose='" + R.str($.fs_pose) + "' WHERE pid='" + R.str($.fireseed_id) + "'"));
      R.child(R.child(R.child(R.slot($, "clbpara"), "fireseed"), $.fireseed_id), "mode").value = R.copy($.mode);
      R.child(R.child(R.child(R.slot($, "clbpara"), "fireseed"), $.fireseed_id), "pls").value = R.copy($.fspls);
      R.child(R.child(R.child(R.slot($, "clbpara"), "fireseed"), $.fireseed_id), "pose").value = R.copy($.fs_pose);
      $.encoded_clbpara = R.copy(c.f.json_encode($.clbpara, c.constant("JSON_UNESCAPED_UNICODE")));
      $.db.array_update((R.str($.tablepre) + R.str("players")), R.dict(["clbpara", R.copy($.encoded_clbpara)]), ("pid='" + R.str($.pid) + "'"));
      $.mode_name = R.copy(R.at($.fireseed_deploy_modes, $.mode));
      $.location = R.copy(R.at($.plsinfo, $.fspls));
      $.pose_name = R.copy(R.at($.poseinfo, $.fs_pose));
      $.fireseed_data = R.copy(c.f.getfireseedrealtimedata($.fireseed_id));
      $.fireseed_name = R.copy((R.bool($.fireseed_data) ? R.at($.fireseed_data, "name") : "⟪016917⟫"));
      R.modify(R.slot($, "log"), ".", ("<span class='lime'>⟪019277⟫" + R.str($.fireseed_name) + "⟪019278⟫" + R.str($.mode_name) + "」⟪026052⟫" + R.str($.pose_name) + "⟪026051⟫"));
      R.modify(R.slot($, "log"), ".", ("⟪019279⟫" + R.str($.location) + "」"));
      R.modify(R.slot($, "log"), ".", "⟪025703⟫</span><br>");
      return true;
      return null;
    } finally { R.release($); }
  });
  c.declare("fireseedsearch", function rule_fireseedsearch(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["pls"]);
    try {
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      R.alias(R.slot($, "fireseed_search_rate"), R.slot(c.globals, "fireseed_search_rate"));
      R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
      R.alias(R.slot($, "tablepre"), R.slot(c.globals, "tablepre"));
      R.alias(R.slot($, "plsinfo"), R.slot(c.globals, "plsinfo"));
      if (R.bool(!R.bool(($.data != null)))) {
        R.alias(R.slot($, "pdata"), R.slot(c.globals, "pdata"));
        R.alias(R.slot($, "data"), R.slot($, "pdata"));
      }
      R.extract($, $.data, c.constant("EXTR_REFS"));
      if (R.bool(!R.bool(R.lookup($.clbpara, "fireseed")))) {
        return null;
      }
      $.search_fireseeds = R.record();
      const _loop1Source = R.at($.clbpara, "fireseed");
      _loop1: for (const _loop1Key of R.keys(_loop1Source)) {
        c.tick();
        $.fs_id = _loop1Key;
        $.fs_data = R.copy(_loop1Source[_loop1Key]);
        if (R.bool(!R.bool(c.f.isfireseedalive($.fs_id)))) {
          continue _loop1;
        }
        $.realtime_data = R.copy(c.f.getfireseedrealtimedata($.fs_id));
        if (R.bool(!R.bool($.realtime_data))) {
          continue _loop1;
        }
        $.is_search_mode = false;
        if (R.bool((R.lookup($.fs_data, "pose") != null))) {
          $.is_search_mode = R.eq(R.at($.fs_data, "pose"), 3);
        } else {
          $.is_search_mode = R.eq(R.at($.fs_data, "mode"), 1);
        }
        if (R.bool($.is_search_mode)) {
          R.child(R.slot($, "search_fireseeds"), $.fs_id).value = R.copy(c.f.array_merge($.fs_data, R.dict(["pls", R.copy(R.at($.realtime_data, "pls"))])));
        }
      }
      if (R.bool(!R.bool($.search_fireseeds))) {
        return null;
      }
      $.fireseeds_by_location = R.record();
      const _loop2Source = $.search_fireseeds;
      _loop2: for (const _loop2Key of R.keys(_loop2Source)) {
        c.tick();
        $.fs_id = _loop2Key;
        $.fs_data = R.copy(_loop2Source[_loop2Key]);
        $.location = R.copy(R.at($.fs_data, "pls"));
        if (R.bool(!R.bool((R.lookup($.fireseeds_by_location, $.location) != null)))) {
          R.child(R.slot($, "fireseeds_by_location"), $.location).value = R.record();
        }
        R.child(R.child(R.slot($, "fireseeds_by_location"), $.location), $.fs_id).value = R.copy($.fs_data);
      }
      const _loop3Source = $.fireseeds_by_location;
      _loop3: for (const _loop3Key of R.keys(_loop3Source)) {
        c.tick();
        $.location = _loop3Key;
        $.location_fireseeds = R.copy(_loop3Source[_loop3Key]);
        $.result = R.copy($.db.query(("SELECT * FROM " + R.str($.tablepre) + "mapitem WHERE pls='" + R.str($.location) + "' LIMIT 1")));
        if (R.bool(!R.bool($.db.num_rows($.result)))) {
          continue _loop3;
        }
        $.success = false;
        const _loop4Source = $.location_fireseeds;
        _loop4: for (const _loop4Key of R.keys(_loop4Source)) {
          c.tick();
          $.fs_id = _loop4Key;
          $.fs_data = R.copy(_loop4Source[_loop4Key]);
          $.search_dice = R.copy(c.f.rand(1, 100));
          $.adjusted_rate = R.add($.fireseed_search_rate, (R.num(R.at($.fs_data, "level")) * R.num(2)));
          if (R.bool((R.cmp($.search_dice, $.adjusted_rate) <= 0))) {
            $.success = true;
            $.finder_id = R.copy($.fs_id);
            break _loop4;
          }
        }
        if (R.bool(!R.bool($.success))) {
          continue _loop3;
        }
        $.item_data = R.copy($.db.fetch_array($.result));
        R.child(R.child(R.child(R.child(R.slot($, "clbpara"), "fireseed"), $.finder_id), "items")).value = R.dict([
          "itm", R.copy(R.at($.item_data, "itm")),
          "itmk", R.copy(R.at($.item_data, "itmk")),
          "itme", R.copy(R.at($.item_data, "itme")),
          "itms", R.copy(R.at($.item_data, "itms")),
          "itmsk", R.copy(R.at($.item_data, "itmsk")),
          "itmpara", R.copy((R.lookup($.item_data, "itmpara", true) ?? ""))
        ]);
        $.db.query(("DELETE FROM " + R.str($.tablepre) + "mapitem WHERE iid='" + R.str(R.at($.item_data, "iid")) + "'"));
        $.finder_data = R.copy(c.f.getfireseedrealtimedata($.finder_id));
        $.finder_name = R.copy((R.bool($.finder_data) ? R.at($.finder_data, "name") : "⟪016917⟫"));
        R.modify(R.slot($, "log"), ".", ("<span class='lime'>⟪019280⟫" + R.str($.finder_name) + "⟪019281⟫" + R.str(R.at($.plsinfo, $.location)) + "⟪019282⟫" + R.str(R.at($.item_data, "itm")) + "」⟪025704⟫</span><br>"));
      }
      if (R.bool(($.finder_id != null))) {
        $.encoded_clbpara = R.copy(c.f.json_encode($.clbpara, c.constant("JSON_UNESCAPED_UNICODE")));
        $.db.array_update((R.str($.tablepre) + R.str("players")), R.dict(["clbpara", R.copy($.encoded_clbpara)]), ("pid='" + R.str($.pid) + "'"));
      }
      return null;
    } finally { R.release($); }
  });
  c.declare("fireseeddrainnpc", function rule_fireseeddrainnpc(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["pls"]);
    try {
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      R.alias(R.slot($, "fireseed_drain_rate"), R.slot(c.globals, "fireseed_drain_rate"));
      R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
      R.alias(R.slot($, "tablepre"), R.slot(c.globals, "tablepre"));
      R.alias(R.slot($, "plsinfo"), R.slot(c.globals, "plsinfo"));
      if (R.bool(!R.bool(($.data != null)))) {
        R.alias(R.slot($, "pdata"), R.slot(c.globals, "pdata"));
        R.alias(R.slot($, "data"), R.slot($, "pdata"));
      }
      R.extract($, $.data, c.constant("EXTR_REFS"));
      if (R.bool(!R.bool(R.lookup($.clbpara, "fireseed")))) {
        return null;
      }
      $.drain_fireseeds = R.record();
      const _loop5Source = R.at($.clbpara, "fireseed");
      _loop5: for (const _loop5Key of R.keys(_loop5Source)) {
        c.tick();
        $.fs_id = _loop5Key;
        $.fs_data = R.copy(_loop5Source[_loop5Key]);
        if (R.bool(!R.bool(c.f.isfireseedalive($.fs_id)))) {
          continue _loop5;
        }
        $.realtime_data = R.copy(c.f.getfireseedrealtimedata($.fs_id));
        if (R.bool(!R.bool($.realtime_data))) {
          continue _loop5;
        }
        $.is_drain_mode = false;
        if (R.bool((R.lookup($.fs_data, "pose") != null))) {
          $.is_drain_mode = R.eq(R.at($.fs_data, "pose"), 2);
        } else {
          $.is_drain_mode = R.eq(R.at($.fs_data, "mode"), 2);
        }
        if (R.bool($.is_drain_mode)) {
          R.child(R.slot($, "drain_fireseeds"), $.fs_id).value = R.copy(c.f.array_merge($.fs_data, R.dict(["pls", R.copy(R.at($.realtime_data, "pls")), "att", R.copy(R.at($.realtime_data, "att"))])));
        }
      }
      if (R.bool(!R.bool($.drain_fireseeds))) {
        return null;
      }
      $.fireseeds_by_location = R.record();
      const _loop6Source = $.drain_fireseeds;
      _loop6: for (const _loop6Key of R.keys(_loop6Source)) {
        c.tick();
        $.fs_id = _loop6Key;
        $.fs_data = R.copy(_loop6Source[_loop6Key]);
        $.location = R.copy(R.at($.fs_data, "pls"));
        if (R.bool(!R.bool((R.lookup($.fireseeds_by_location, $.location) != null)))) {
          R.child(R.slot($, "fireseeds_by_location"), $.location).value = R.record();
        }
        R.child(R.child(R.slot($, "fireseeds_by_location"), $.location), $.fs_id).value = R.copy($.fs_data);
      }
      const _loop7Source = $.fireseeds_by_location;
      _loop7: for (const _loop7Key of R.keys(_loop7Source)) {
        c.tick();
        $.location = _loop7Key;
        $.location_fireseeds = R.copy(_loop7Source[_loop7Key]);
        $.result = R.copy($.db.query(("SELECT * FROM " + R.str($.tablepre) + "players WHERE type>0 AND hp>1 AND pls='" + R.str($.location) + "'")));
        if (R.bool(!R.bool($.db.num_rows($.result)))) {
          continue _loop7;
        }
        _loop8: while (R.bool(($.npc = R.copy($.db.fetch_array($.result))))) {
          c.tick();
          if (R.bool((R.bool((R.cmp(R.at($.npc, "def"), 10000) > 0)) || R.bool((R.bool((R.lookup(R.lookup($.npc, "clbpara", true), "skill") != null)) && R.bool((R.bool(c.f.in_array("fireseed3", R.at(R.at($.npc, "clbpara"), "skill"))) || R.bool(c.f.in_array("fireseed4", R.at(R.at($.npc, "clbpara"), "skill")))))))))) {
            continue _loop8;
          }
          if (R.bool(R.eq(R.at($.npc, "type"), 92))) {
            if (R.bool(!R.bool(c.f.is_array(R.at($.npc, "clbpara"))))) {
              R.child(R.slot($, "npc"), "clbpara").value = R.copy(c.f.get_clbpara(R.at($.npc, "clbpara")));
            }
            if (R.bool((R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.npc, "clbpara", true), "owner")))) && R.bool(R.eq(R.at(R.at($.npc, "clbpara"), "owner"), $.pid))))) {
              continue _loop8;
            }
          }
          $.success = false;
          const _loop9Source = $.location_fireseeds;
          _loop9: for (const _loop9Key of R.keys(_loop9Source)) {
            c.tick();
            $.fs_id = _loop9Key;
            $.fs_data = R.copy(_loop9Source[_loop9Key]);
            $.drain_dice = R.copy(c.f.rand(1, 100));
            $.adjusted_rate = R.add($.fireseed_drain_rate, (R.num(R.at($.fs_data, "level")) * R.num(2)));
            if (R.bool((R.cmp($.drain_dice, $.adjusted_rate) <= 0))) {
              $.success = true;
              $.drainer_id = R.copy($.fs_id);
              break _loop9;
            }
          }
          if (R.bool(!R.bool($.success))) {
            continue _loop8;
          }
          $.drain_amount = R.copy(c.f.ceil((R.num(R.at(R.at($.location_fireseeds, $.drainer_id), "att")) * R.num((R.num(R.at(R.at($.location_fireseeds, $.drainer_id), "level")) * R.num(0.5))))));
          $.new_hp = R.copy(c.f.max(1, (R.num(R.at($.npc, "hp")) - R.num($.drain_amount))));
          $.db.query(("UPDATE " + R.str($.tablepre) + "players SET hp='" + R.str($.new_hp) + "' WHERE pid='" + R.str(R.at($.npc, "pid")) + "'"));
          $.drainer_data = R.copy(c.f.getfireseedrealtimedata($.drainer_id));
          $.drainer_name = R.copy((R.bool($.drainer_data) ? R.at($.drainer_data, "name") : "⟪016917⟫"));
          R.modify(R.slot($, "log"), ".", ("<span class='lime'>⟪019280⟫" + R.str($.drainer_name) + "⟪019281⟫" + R.str(R.at($.plsinfo, $.location)) + "⟪019283⟫" + R.str(R.at($.npc, "name")) + "⟪019284⟫" + R.str($.drain_amount) + "⟪006864⟫</span><br>"));
        }
      }
      return null;
    } finally { R.release($); }
  });
  c.declare("club22_enhance_items", function rule_club22_enhance_items(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data"]);
    try {
      R.alias(R.slot($, "fireseed_enhance_multipliers"), R.slot(c.globals, "fireseed_enhance_multipliers"));
      $.items = R.record();
      _loop10: for (($.i = 1); R.bool(((R.cmp($.i, 6) <= 0))); R.increment(R.slot($, "i"), 1, true)) {
        c.tick();
        $.name = R.copy((R.lookup($.data, (R.str("itm") + R.str($.i)), true) ?? ""));
        if (R.bool((R.bool(!R.bool(R.lookup($.data, (R.str("itms") + R.str($.i))))) || R.bool(!R.bool((R.lookup($.fireseed_enhance_multipliers, $.name) != null)))))) {
          continue _loop10;
        }
        R.child(R.slot($, "items"), $.i).value = R.dict(["name", R.copy($.name), "count", R.copy(R.at($.data, (R.str("itms") + R.str($.i)))), "multiplier", R.copy(R.at($.fireseed_enhance_multipliers, $.name))]);
      }
      return $.items;
      return null;
    } finally { R.release($); }
  });
  c.declare("fireseedenhance", function rule_fireseedenhance(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["fireseed_id","item_index"]);
    try {
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      R.alias(R.slot($, "fireseed_enhance_multipliers"), R.slot(c.globals, "fireseed_enhance_multipliers"));
      R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
      R.alias(R.slot($, "tablepre"), R.slot(c.globals, "tablepre"));
      if (R.bool(!R.bool(($.data != null)))) {
        R.alias(R.slot($, "pdata"), R.slot(c.globals, "pdata"));
        R.alias(R.slot($, "data"), R.slot($, "pdata"));
      }
      R.extract($, $.data, c.constant("EXTR_REFS"));
      if (R.bool(!R.bool((R.lookup(R.lookup($.clbpara, "fireseed", true), $.fireseed_id) != null)))) {
        R.modify(R.slot($, "log"), ".", "<span class='red'>⟪019273⟫</span><br>");
        return false;
      }
      if (R.bool(!R.bool(c.f.isfireseedalive($.fireseed_id)))) {
        R.modify(R.slot($, "log"), ".", "<span class='red'>⟪019285⟫</span><br>");
        return false;
      }
      $.item_var = (R.str("itm") + R.str($.item_index));
      $.items_var = (R.str("itms") + R.str($.item_index));
      if (R.bool((R.bool((R.bool(!R.bool(c.f.preg_match("/^[1-6]$/D", R.str($.item_index)))) || R.bool(!R.bool($[R.str($.item_var)])))) || R.bool(!R.bool($[R.str($.items_var)]))))) {
        R.modify(R.slot($, "log"), ".", "<span class='red'>⟪000125⟫</span><br>");
        return false;
      }
      if (R.bool(!R.bool($.fireseed_enhance_multipliers))) {
        c.include((R.str(c.constant("GAME_ROOT")) + R.str("./gamedata/cache/club22cfg.php")), $, false, false);
      }
      $.item_name = R.copy($[R.str($.item_var)]);
      if (R.bool(!R.bool((R.lookup($.fireseed_enhance_multipliers, $.item_name) != null)))) {
        R.modify(R.slot($, "log"), ".", "<span class='red'>⟪019286⟫</span><br>");
        return false;
      }
      $.multiplier = R.copy(R.at($.fireseed_enhance_multipliers, $.item_name));
      $.fireseed_data = R.copy(c.f.getfireseedrealtimedata($.fireseed_id));
      if (R.bool(!R.bool($.fireseed_data))) {
        R.modify(R.slot($, "log"), ".", "<span class='red'>⟪019287⟫</span><br>");
        return false;
      }
      $.old_level = R.copy((R.bool((R.lookup(R.lookup(R.lookup($.clbpara, "fireseed", true), $.fireseed_id, true), "level") != null)) ? R.int(R.at(R.at(R.at($.clbpara, "fireseed"), $.fireseed_id), "level")) : 1));
      if (R.bool((R.cmp($.old_level, 0) <= 0))) {
        $.old_level = 1;
      }
      if (R.bool((R.cmp($.multiplier, $.old_level) <= 0))) {
        R.modify(R.slot($, "log"), ".", ("<span class='yellow'>⟪019288⟫" + R.str(R.at($.fireseed_data, "name")) + "⟪019289⟫" + R.str($.old_level) + "⟪019290⟫" + R.str($.item_name) + "」⟪026052⟫" + R.str($.multiplier) + "⟪019291⟫</span><br>"));
        return false;
      }
      R.child(R.child(R.child(R.slot($, "clbpara"), "fireseed"), $.fireseed_id), "level").value = R.copy($.multiplier);
      $.new_hp = R.copy(c.f.ceil(R.arithmetic((R.num(R.at($.fireseed_data, "hp")) * R.num($.multiplier)), "/", $.old_level)));
      $.new_mhp = R.copy(c.f.ceil(R.arithmetic((R.num(R.at($.fireseed_data, "mhp")) * R.num($.multiplier)), "/", $.old_level)));
      $.new_sp = R.copy(c.f.ceil(R.arithmetic((R.num(R.at($.fireseed_data, "sp")) * R.num($.multiplier)), "/", $.old_level)));
      $.new_msp = R.copy(c.f.ceil(R.arithmetic((R.num(R.at($.fireseed_data, "msp")) * R.num($.multiplier)), "/", $.old_level)));
      $.new_att = R.copy(c.f.ceil(R.arithmetic((R.num(R.at($.fireseed_data, "att")) * R.num($.multiplier)), "/", $.old_level)));
      $.new_def = R.copy(c.f.ceil(R.arithmetic((R.num(R.at($.fireseed_data, "def")) * R.num($.multiplier)), "/", $.old_level)));
      $.new_wepe = R.copy((R.bool(!R.bool(!R.bool(R.lookup($.fireseed_data, "wepe")))) ? c.f.ceil(R.arithmetic((R.num(R.at($.fireseed_data, "wepe")) * R.num($.multiplier)), "/", $.old_level)) : R.at($.fireseed_data, "wepe")));
      $.new_arbe = R.copy((R.bool(!R.bool(!R.bool(R.lookup($.fireseed_data, "arbe")))) ? c.f.ceil(R.arithmetic((R.num(R.at($.fireseed_data, "arbe")) * R.num($.multiplier)), "/", $.old_level)) : R.at($.fireseed_data, "arbe")));
      $.db.query(("UPDATE " + R.str($.tablepre) + "players SET\n        hp='" + R.str($.new_hp) + "', mhp='" + R.str($.new_mhp) + "', sp='" + R.str($.new_sp) + "', msp='" + R.str($.new_msp) + "',\n        att='" + R.str($.new_att) + "', def='" + R.str($.new_def) + "', wepe='" + R.str($.new_wepe) + "', arbe='" + R.str($.new_arbe) + "'\n        WHERE pid='" + R.str($.fireseed_id) + "'"));
      R.increment(R.slot($, R.str($.items_var)), -1, true);
      if (R.bool((R.cmp($[R.str($.items_var)], 0) <= 0))) {
        c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/itemmain.func.php")), $, true, false);
        c.f.destory_single_item(R.slot($, "data"), $.item_index);
      }
      R.modify(R.slot($, "log"), ".", ("<span class='lime'>⟪019292⟫" + R.str($.item_name) + "⟪019293⟫" + R.str(R.at($.fireseed_data, "name")) + "」⟪025704⟫</span><br>"));
      R.modify(R.slot($, "log"), ".", ("<span class='yellow'>⟪019294⟫" + R.str($.multiplier) + "⟪019295⟫</span><br>"));
      $.encoded_clbpara = R.copy(c.f.json_encode($.clbpara, c.constant("JSON_UNESCAPED_UNICODE")));
      $.db.array_update((R.str($.tablepre) + R.str("players")), R.dict(["clbpara", R.copy($.encoded_clbpara)]), ("pid='" + R.str($.pid) + "'"));
      return true;
      return null;
    } finally { R.release($); }
  });
  c.declare("fireseedfollow", function rule_fireseedfollow(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["target_pls"]);
    try {
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
      R.alias(R.slot($, "tablepre"), R.slot(c.globals, "tablepre"));
      R.alias(R.slot($, "plsinfo"), R.slot(c.globals, "plsinfo"));
      if (R.bool(!R.bool(($.data != null)))) {
        R.alias(R.slot($, "pdata"), R.slot(c.globals, "pdata"));
        R.alias(R.slot($, "data"), R.slot($, "pdata"));
      }
      R.extract($, $.data, c.constant("EXTR_REFS"));
      if (R.bool(!R.bool(R.lookup($.clbpara, "fireseed")))) {
        return null;
      }
      $.follow_fireseeds = R.record();
      const _loop11Source = R.at($.clbpara, "fireseed");
      _loop11: for (const _loop11Key of R.keys(_loop11Source)) {
        c.tick();
        $.fs_id = _loop11Key;
        $.fs_data = R.copy(_loop11Source[_loop11Key]);
        if (R.bool(!R.bool(c.f.isfireseedalive($.fs_id)))) {
          continue _loop11;
        }
        $.realtime_data = R.copy(c.f.getfireseedrealtimedata($.fs_id));
        if (R.bool(!R.bool($.realtime_data))) {
          continue _loop11;
        }
        $.is_follow_mode = false;
        if (R.bool((R.lookup($.fs_data, "pose") != null))) {
          $.is_follow_mode = R.eq(R.at($.fs_data, "pose"), 1);
        } else {
          $.is_follow_mode = R.eq(R.at($.fs_data, "mode"), 0);
        }
        if (R.bool($.is_follow_mode)) {
          R.child(R.slot($, "follow_fireseeds"), $.fs_id).value = R.copy(c.f.array_merge($.fs_data, R.dict(["pls", R.copy(R.at($.realtime_data, "pls"))])));
        }
      }
      if (R.bool(!R.bool($.follow_fireseeds))) {
        return null;
      }
      $.moved_count = 0;
      const _loop12Source = $.follow_fireseeds;
      _loop12: for (const _loop12Key of R.keys(_loop12Source)) {
        c.tick();
        $.fs_id = _loop12Key;
        $.fs_data = R.copy(_loop12Source[_loop12Key]);
        if (R.bool(R.eq(R.at($.fs_data, "pls"), $.target_pls))) {
          continue _loop12;
        }
        $.db.query(("UPDATE " + R.str($.tablepre) + "players SET pls='" + R.str($.target_pls) + "' WHERE pid='" + R.str($.fs_id) + "'"));
        R.child(R.child(R.child(R.slot($, "clbpara"), "fireseed"), $.fs_id), "pls").value = R.copy($.target_pls);
        R.increment(R.slot($, "moved_count"), 1, true);
      }
      if (R.bool((R.cmp($.moved_count, 0) > 0))) {
        $.encoded_clbpara = R.copy(c.f.json_encode($.clbpara, c.constant("JSON_UNESCAPED_UNICODE")));
        $.db.array_update((R.str($.tablepre) + R.str("players")), R.dict(["clbpara", R.copy($.encoded_clbpara)]), ("pid='" + R.str($.pid) + "'"));
        R.modify(R.slot($, "log"), ".", ("<span class='lime'>" + R.str($.moved_count) + "⟪019296⟫" + R.str(R.at($.plsinfo, $.target_pls)) + "」⟪025703⟫</span><br>"));
      }
      return null;
    } finally { R.release($); }
  });
  c.declare("fireseedbuffbonus", function rule_fireseedbuffbonus(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["base_att","base_def","data"]);
    if (_args.length <= 0) $.base_att = null;
    if (_args.length <= 1) $.base_def = null;
    if (_args.length <= 2) $.data = null;
    try {
      R.alias(R.slot($, "pdata"), R.slot(c.globals, "pdata"));
      R.alias(R.slot($, "fireseed_follow_bonus_rate"), R.slot(c.globals, "fireseed_follow_bonus_rate"));
      if (R.bool(!R.bool(($.data != null)))) {
        $.data = R.copy($.pdata);
      }
      $.clbpara = R.copy(c.f.get_clbpara(R.at($.data, "clbpara")));
      $.pls = R.copy(R.at($.data, "pls"));
      $.att_bonus = 0;
      $.def_bonus = 0;
      if (R.bool(!R.bool(R.lookup($.clbpara, "fireseed")))) {
        return R.dict(["att", R.copy($.att_bonus), "def", R.copy($.def_bonus)]);
      }
      if (R.bool(R.eq($.base_att, null, true))) {
        $.base_att = R.copy(R.at($.data, "att"));
      }
      if (R.bool(R.eq($.base_def, null, true))) {
        $.base_def = R.copy(R.at($.data, "def"));
      }
      const _loop13Source = R.at($.clbpara, "fireseed");
      _loop13: for (const _loop13Key of R.keys(_loop13Source)) {
        c.tick();
        $.fs_id = _loop13Key;
        $.fs_data = R.copy(_loop13Source[_loop13Key]);
        if (R.bool(!R.bool(c.f.isfireseedalive($.fs_id)))) {
          continue _loop13;
        }
        $.realtime_data = R.copy(c.f.getfireseedrealtimedata($.fs_id));
        if (R.bool(!R.bool($.realtime_data))) {
          continue _loop13;
        }
        $.is_follow_mode = false;
        if (R.bool((R.lookup($.fs_data, "pose") != null))) {
          $.is_follow_mode = (R.bool(R.eq(R.at($.fs_data, "pose"), 1)) && R.bool(R.eq(R.at($.realtime_data, "pls"), $.pls)));
        } else {
          $.is_follow_mode = (R.bool(R.eq(R.at($.fs_data, "mode"), 0)) && R.bool(R.eq(R.at($.realtime_data, "pls"), $.pls)));
        }
        if (R.bool($.is_follow_mode)) {
          $.bonus_percent = (R.num((R.num(1) * R.num(R.at($.fs_data, "level")))) * R.num($.fireseed_follow_bonus_rate));
          R.modify(R.slot($, "att_bonus"), "+", c.f.ceil(R.arithmetic((R.num($.base_att) * R.num($.bonus_percent)), "/", 100)));
          R.modify(R.slot($, "def_bonus"), "+", c.f.ceil(R.arithmetic((R.num($.base_def) * R.num($.bonus_percent)), "/", 100)));
        }
      }
      return R.dict(["att", R.copy($.att_bonus), "def", R.copy($.def_bonus)]);
      return null;
    } finally { R.release($); }
  });
  c.declare("hasfireseedequipment", function rule_hasfireseedequipment(..._args) {
    const $ = R.bindArgs(R.scope(), _args, []);
    try {
      if (R.bool(!R.bool(($.data != null)))) {
        R.alias(R.slot($, "pdata"), R.slot(c.globals, "pdata"));
        R.alias(R.slot($, "data"), R.slot($, "pdata"));
      }
      R.extract($, $.data, c.constant("EXTR_REFS"));
      return false;
      return null;
    } finally { R.release($); }
  });
  c.declare("club22_ember_config", function rule_club22_ember_config(..._args) {
    const $ = R.bindArgs(R.scope(), _args, []);
    try {
      R.alias(R.slot($, "club22_ember_cfg"), R.slot(c.globals, "club22_ember_cfg"));
      if (R.bool(!R.bool(($.club22_ember_cfg != null)))) {
        c.include((R.str(c.constant("GAME_ROOT")) + R.str("./gamedata/cache/club22cfg.php")), $, false, false);
        $.club22_ember_cfg = R.dict([
          "slots", R.copy((R.bool(($.fireseed_ember_slots != null)) ? $.fireseed_ember_slots : R.record())),
          "types", R.copy((R.bool(($.fireseed_ember_types != null)) ? $.fireseed_ember_types : R.record()))
        ]);
      }
      return $.club22_ember_cfg;
      return null;
    } finally { R.release($); }
  });
  c.declare("club22_ember_skill", function rule_club22_ember_skill(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data","slot","act","seed_key"], [0]);
    if (_args.length <= 2) $.act = "";
    if (_args.length <= 3) $.seed_key = "";
    try {
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      if (R.bool(!R.bool(c.f.is_array(R.at($.data, "clbpara"))))) {
        R.child(R.slot($, "data"), "clbpara").value = R.copy(c.f.get_clbpara(R.at($.data, "clbpara")));
      }
      if (R.bool((R.bool((R.bool((R.bool((R.bool((R.cmp(R.at($.data, "hp"), 0) <= 0)) || R.bool(!R.bool(!R.bool(R.lookup($.data, "type")))))) || R.bool(!R.eq(R.int(R.at($.data, "club")), 22, true)))) || R.bool(!R.bool(R.lookup(R.lookup($.data, "clbpara", true), "skill"))))) || R.bool(!R.bool(c.f.in_array("c22_ember", R.at(R.at($.data, "clbpara"), "skill"))))))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"red\">⟪019297⟫</span><br>");
        return 0;
      }
      $.cfg = R.copy(c.f.club22_ember_config());
      $.slot = R.int($.slot);
      if (R.bool(!R.bool((R.lookup(R.lookup($.cfg, "slots", true), $.slot) != null)))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"red\">⟪019298⟫</span><br>");
        return 0;
      }
      $.need_lvl = R.int(R.at(R.at($.cfg, "slots"), $.slot));
      if (R.bool((R.cmp(R.int(R.at($.data, "lvl")), $.need_lvl) < 0))) {
        R.modify(R.slot($, "log"), ".", ("<span class=\"yellow\">⟪007132⟫" + R.str($.slot) + "⟪019299⟫" + R.str($.need_lvl) + "⟪019300⟫</span><br>"));
        return 0;
      }
      $.cur = R.copy((R.bool((R.lookup(R.lookup(R.lookup(R.lookup(R.lookup($.data, "clbpara", true), "skillpara", true), "c22_ember", true), "slots", true), $.slot) != null)) ? R.at(R.at(R.at(R.at(R.at($.data, "clbpara"), "skillpara"), "c22_ember"), "slots"), $.slot) : null));
      if (R.bool((R.bool(!R.bool(c.f.is_array($.cur))) || R.bool(!R.bool(R.lookup($.cur, "type")))))) {
        if (R.bool(R.eq($.act, "harvest", true))) {
          R.modify(R.slot($, "log"), ".", "<span class=\"yellow\">⟪019301⟫</span><br>");
          return 0;
        }
        if (R.bool(!R.bool((R.lookup(R.lookup($.cfg, "types", true), $.seed_key) != null)))) {
          R.modify(R.slot($, "log"), ".", "<span class=\"red\">⟪019302⟫</span><br>");
          return 0;
        }
        $.seed_cfg = R.copy(R.at(R.at($.cfg, "types"), $.seed_key));
        $.cost = R.int(R.at($.seed_cfg, "cost"));
        if (R.bool((R.cmp(R.int(R.at($.data, "skillpoint")), $.cost) < 0))) {
          R.modify(R.slot($, "log"), ".", ("<span class=\"yellow\">⟪019303⟫" + R.str(R.at($.seed_cfg, "name")) + "⟪019304⟫" + R.str($.cost) + "⟪019305⟫</span><br>"));
          return 0;
        }
        R.modify(R.child(R.slot($, "data"), "skillpoint"), "-", $.cost);
        R.child(R.child(R.child(R.child(R.child(R.slot($, "data"), "clbpara"), "skillpara"), "c22_ember"), "slots"), $.slot).value = R.dict(["type", R.copy($.seed_key), "rem", R.int(R.at($.seed_cfg, "levels"))]);
        $.ember_glows = R.dict(["refrain", "⟪019306⟫", "love", "⟪019307⟫", "compassion", "⟪019308⟫", "obsession", "⟪019309⟫", "hope", "⟪019310⟫"]);
        $.glow = R.copy((R.bool((R.lookup($.ember_glows, $.seed_key) != null)) ? R.at($.ember_glows, $.seed_key) : ""));
        R.modify(R.slot($, "log"), ".", ("<span class=\"lime\">⟪001284⟫" + R.str($.cost) + "⟪019311⟫" + R.str($.glow) + "⟪019312⟫" + R.str($.slot) + "⟪019313⟫" + R.str(R.at($.seed_cfg, "name")) + "⟪019314⟫" + R.str(R.at($.seed_cfg, "levels")) + "⟪019315⟫</span><br>"));
        return 1;
      }
      $.rem = R.copy((R.bool((R.lookup($.cur, "rem") != null)) ? R.int(R.at($.cur, "rem")) : 0));
      $.cur_type = R.copy(R.at($.cur, "type"));
      $.cur_name = R.copy((R.bool((R.lookup(R.lookup(R.lookup($.cfg, "types", true), $.cur_type, true), "name") != null)) ? R.at(R.at(R.at($.cfg, "types"), $.cur_type), "name") : "⟪019316⟫"));
      if (R.bool((R.cmp($.rem, 0) > 0))) {
        R.modify(R.slot($, "log"), ".", ("<span class=\"yellow\">⟪007132⟫" + R.str($.slot) + "⟪019317⟫" + R.str($.cur_name) + "⟪019318⟫" + R.str($.rem) + "⟪019319⟫</span><br>"));
        return 0;
      }
      if (R.bool(!R.eq($.act, "harvest", true))) {
        R.modify(R.slot($, "log"), ".", ("<span class=\"yellow\">⟪007132⟫" + R.str($.slot) + "⟪019317⟫" + R.str($.cur_name) + "⟪019320⟫</span><br>"));
        return 0;
      }
      if (R.bool(!R.bool((R.lookup(R.lookup($.cfg, "types", true), $.cur_type) != null)))) {
        R.remove(R.at(R.at(R.at(R.at($.data, "clbpara"), "skillpara"), "c22_ember"), "slots"), $.slot);
        return 0;
      }
      _loop14: for (($.bag = 1); R.bool(((R.cmp($.bag, 6) <= 0))); R.increment(R.slot($, "bag"), 1, true)) {
        c.tick();
        if (R.bool(!R.bool(R.lookup($.data, (R.str("itms") + R.str($.bag)))))) {
          break _loop14;
        }
      }
      if (R.bool((R.cmp($.bag, 6) > 0))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"yellow\">⟪019321⟫</span><br>");
        return 0;
      }
      $.seed_cfg = R.copy(R.at(R.at($.cfg, "types"), $.cur_type));
      $.gain_logs = R.record();
      if (R.bool((R.bool(!R.bool(!R.bool(R.lookup($.seed_cfg, "mhp")))) && R.bool(!R.bool(R.lookup(R.lookup($.data, "clbpara", true), "kimi_no_hp")))))) {
        $.v = R.int(R.at($.seed_cfg, "mhp"));
        R.modify(R.child(R.slot($, "data"), "mhp"), "+", $.v);
        R.modify(R.child(R.slot($, "data"), "hp"), "+", $.v);
        R.child(R.slot($, "gain_logs")).value = ("⟪005539⟫+" + R.str($.v));
      }
      if (R.bool(!R.bool(!R.bool(R.lookup($.seed_cfg, "msp"))))) {
        $.v = R.int(R.at($.seed_cfg, "msp"));
        R.modify(R.child(R.slot($, "data"), "msp"), "+", $.v);
        R.modify(R.child(R.slot($, "data"), "sp"), "+", $.v);
        R.child(R.slot($, "gain_logs")).value = ("⟪005540⟫+" + R.str($.v));
      }
      if (R.bool(!R.bool(!R.bool(R.lookup($.seed_cfg, "att"))))) {
        $.v = R.int(R.at($.seed_cfg, "att"));
        R.modify(R.child(R.slot($, "data"), "att"), "+", $.v);
        R.child(R.slot($, "gain_logs")).value = ("⟪010456⟫+" + R.str($.v));
      }
      if (R.bool(!R.bool(!R.bool(R.lookup($.seed_cfg, "def"))))) {
        $.v = R.int(R.at($.seed_cfg, "def"));
        R.modify(R.child(R.slot($, "data"), "def"), "+", $.v);
        R.child(R.slot($, "gain_logs")).value = ("⟪010457⟫+" + R.str($.v));
      }
      if (R.bool(!R.bool(!R.bool(R.lookup($.seed_cfg, "all_prof"))))) {
        $.v = R.int(R.at($.seed_cfg, "all_prof"));
        const _loop15Source = R.list(["wp", "wk", "wg", "wc", "wd", "wf"]);
        _loop15: for (const _loop15Key of R.keys(_loop15Source)) {
          c.tick();
          $.wfld = R.copy(_loop15Source[_loop15Key]);
          R.modify(R.child(R.slot($, "data"), $.wfld), "+", $.v);
        }
        R.child(R.slot($, "gain_logs")).value = ("⟪019322⟫+" + R.str($.v));
      }
      if (R.bool((R.bool(!R.bool(!R.bool(R.lookup($.seed_cfg, "ss")))) && R.bool(!R.bool(R.lookup(R.lookup($.data, "clbpara", true), "kimi_no_ss")))))) {
        $.v = R.int(R.at($.seed_cfg, "ss"));
        R.modify(R.child(R.slot($, "data"), "mss"), "+", $.v);
        R.modify(R.child(R.slot($, "data"), "ss"), "+", $.v);
        R.child(R.slot($, "gain_logs")).value = ("⟪019323⟫+" + R.str($.v));
      }
      $.item = R.copy(R.at($.seed_cfg, "item"));
      R.child(R.slot($, "data"), (R.str("itm") + R.str($.bag))).value = R.copy(R.at($.item, "itm"));
      R.child(R.slot($, "data"), (R.str("itmk") + R.str($.bag))).value = R.copy(R.at($.item, "itmk"));
      R.child(R.slot($, "data"), (R.str("itme") + R.str($.bag))).value = R.copy(R.at($.item, "itme"));
      R.child(R.slot($, "data"), (R.str("itms") + R.str($.bag))).value = R.copy(R.at($.item, "itms"));
      R.child(R.slot($, "data"), (R.str("itmsk") + R.str($.bag))).value = R.copy(R.at($.item, "itmsk"));
      R.child(R.slot($, "data"), (R.str("itmpara") + R.str($.bag))).value = "";
      R.remove(R.at(R.at(R.at(R.at($.data, "clbpara"), "skillpara"), "c22_ember"), "slots"), $.slot);
      $.harvest_glows = R.dict(["refrain", "⟪019324⟫", "love", "⟪019325⟫", "compassion", "⟪019326⟫", "obsession", "⟪019327⟫", "hope", "⟪019328⟫"]);
      $.hglow = R.copy((R.bool((R.lookup($.harvest_glows, $.cur_type) != null)) ? R.at($.harvest_glows, $.cur_type) : ""));
      $.gain_str = R.copy((R.bool(!R.bool(!R.bool($.gain_logs))) ? (R.str(c.f.implode("，", $.gain_logs)) + R.str("⟪015430⟫")) : ""));
      R.modify(R.slot($, "log"), ".", ("<span class=\"lime\">" + R.str($.hglow) + "⟪019329⟫" + R.str($.slot) + "⟪019330⟫" + R.str(R.at($.seed_cfg, "name")) + "」⟪025705⟫" + R.str($.gain_str) + "⟪000058⟫<span class=\"yellow\">" + R.str(R.at($.item, "itm")) + "</span>⟪019331⟫</span><br>"));
      return 1;
      return null;
    } finally { R.release($); }
  });
  c.declare("club22_on_level_up", function rule_club22_on_level_up(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["pa","lvup","lvlup_log"], [0,2]);
    try {
      $.lvup = R.int($.lvup);
      if (R.bool((R.bool((R.bool((R.cmp($.lvup, 0) <= 0)) || R.bool(!R.bool(!R.bool(R.lookup($.pa, "type")))))) || R.bool(!R.eq(R.int(R.at($.pa, "club")), 22, true))))) {
        return null;
      }
      $.was_json = !R.bool(c.f.is_array(R.at($.pa, "clbpara")));
      $.clbpara = R.copy(c.f.get_clbpara(R.at($.pa, "clbpara")));
      if (R.bool((R.bool((R.bool(!R.bool(R.lookup($.clbpara, "skill"))) || R.bool(!R.bool(c.f.in_array("c22_ember", R.at($.clbpara, "skill")))))) || R.bool(!R.bool(R.lookup(R.lookup(R.lookup($.clbpara, "skillpara", true), "c22_ember", true), "slots")))))) {
        return null;
      }
      $.cfg = R.copy(c.f.club22_ember_config());
      $.matured = R.record();
      $.changed = false;
      const _loop16Source = R.at(R.at(R.at($.clbpara, "skillpara"), "c22_ember"), "slots");
      _loop16: for (const _loop16Key of R.keys(_loop16Source)) {
        c.tick();
        $.slot = _loop16Key;
        R.alias(R.slot($, "sdata"), R.slot(_loop16Source, _loop16Key));
        if (R.bool((R.bool(!R.bool(c.f.is_array($.sdata))) || R.bool(!R.bool(R.lookup($.sdata, "type")))))) {
          continue _loop16;
        }
        $.old_rem = R.copy((R.bool((R.lookup($.sdata, "rem") != null)) ? R.int(R.at($.sdata, "rem")) : 0));
        if (R.bool((R.cmp($.old_rem, 0) > 0))) {
          $.new_rem = R.copy(c.f.max(0, (R.num($.old_rem) - R.num($.lvup))));
          R.child(R.slot($, "sdata"), "rem").value = R.copy($.new_rem);
          $.changed = true;
          if (R.bool(R.eq($.new_rem, 0, true))) {
            $.sname = R.copy((R.bool((R.lookup(R.lookup(R.lookup($.cfg, "types", true), R.at($.sdata, "type"), true), "name") != null)) ? R.at(R.at(R.at($.cfg, "types"), R.at($.sdata, "type")), "name") : "⟪016681⟫"));
            R.child(R.slot($, "matured")).value = ("⟪007132⟫" + R.str($.slot) + "⟪019332⟫" + R.str($.sname) + "」");
          }
        }
      }
      R.remove($, "sdata");
      if (R.bool($.changed)) {
        R.child(R.slot($, "pa"), "clbpara").value = R.copy((R.bool($.was_json) ? c.f.json_encode($.clbpara, c.constant("JSON_UNESCAPED_UNICODE")) : $.clbpara));
      }
      if (R.bool(!R.bool(!R.bool($.matured)))) {
        R.modify(R.slot($, "lvlup_log"), ".", (R.str((R.str("<span class=\"lime\">⟪019333⟫") + R.str(c.f.implode("、", $.matured)))) + R.str("⟪019334⟫</span><br>")));
      }
      return null;
    } finally { R.release($); }
  });
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  R.alias(R.slot($, "fireseed_search_rate"), R.slot(c.globals, "fireseed_search_rate"));
  R.alias(R.slot($, "fireseed_drain_rate"), R.slot(c.globals, "fireseed_drain_rate"));
  R.alias(R.slot($, "fireseed_follow_bonus_rate"), R.slot(c.globals, "fireseed_follow_bonus_rate"));
  R.alias(R.slot($, "fireseed_recruit_rate"), R.slot(c.globals, "fireseed_recruit_rate"));
  R.alias(R.slot($, "fireseed_deploy_modes"), R.slot(c.globals, "fireseed_deploy_modes"));
  R.alias(R.slot($, "fireseed_enhance_multipliers"), R.slot(c.globals, "fireseed_enhance_multipliers"));
  c.include((R.str(c.constant("GAME_ROOT")) + R.str("./gamedata/cache/club22cfg.php")), $, true, false);
  return 1;
}
