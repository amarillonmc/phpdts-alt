// BUFFALO · include/game/aievent_minion.func.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  c.declare("ai93_cfg", function rule_ai93_cfg(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["key"]);
    try {
      R.alias(R.slot($, "ai93cfg"), R.slot(c.globals, "ai93cfg"));
      if (R.bool(!R.bool(($.ai93cfg != null)))) {
        $.ai93cfg = c.include(c.f.config("ai93cfg", 1), $, false, false);
      }
      return R.at($.ai93cfg, $.key);
      return null;
    } finally { R.release($); }
  });
  c.declare("ai93_enabled", function rule_ai93_enabled(..._args) {
    const $ = R.bindArgs(R.scope(), _args, []);
    try {
      R.alias(R.slot($, "groomid"), R.slot(c.globals, "groomid"));
      if (R.bool((R.bool(!R.bool(($.groomid != null))) || R.bool(!R.bool(c.f.function_exists("get_current_ruleset_id")))))) {
        return false;
      }
      $.ruleset = R.copy(c.f.get_current_ruleset_id());
      return (R.bool(R.eq($.ruleset, "YELLOWKNIFE", true)) || R.bool((R.bool(R.eq(c.f.intval($.groomid), 0, true)) && R.bool(!R.bool($.ruleset)))));
      return null;
    } finally { R.release($); }
  });
  c.declare("ai93_state", function rule_ai93_state(..._args) {
    const $ = R.bindArgs(R.scope(), _args, []);
    try {
      R.alias(R.slot($, "gamevars"), R.slot(c.globals, "gamevars"));
      if (R.bool(!R.bool(R.lookup($.gamevars, "ai93")))) {
        R.child(R.slot($, "gamevars"), "ai93").value = R.record();
      }
      R.modify(R.child(R.slot($, "gamevars"), "ai93"), "+", R.dict([
        "unlocked", R.list([0, 0, 0, 0, 0]),
        "pending", R.record(),
        "drip_cnt", 0,
        "wth_cnt", 0,
        "trash_cnt", 0,
        "last_wth_by_player", 0,
        "caller_pid", 0,
        "sing_cnt", 0,
        "chicken_cnt", 0,
        "alerts", R.record()
      ]));
      return R.child(R.slot($, "gamevars"), "ai93");
      return null;
    } finally { R.release($); }
  });
  c.declare("ai93_trigger", function rule_ai93_trigger(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["branch","data","weather_changed"]);
    if (_args.length <= 1) $.data = null;
    if (_args.length <= 2) $.weather_changed = false;
    try {
      R.alias(R.slot($, "pdata"), R.slot(c.globals, "pdata"));
      R.alias(R.slot($, "now"), R.slot(c.globals, "now"));
      if (R.bool(R.eq($.data, null, true))) {
        $.data = R.copy($.pdata);
      }
      if (R.bool((R.bool((R.bool((R.bool(!R.bool(c.f.ai93_enabled())) || R.bool(!R.bool(R.lookup($.data, "pid"))))) || R.bool(!R.bool(!R.bool(R.lookup($.data, "type")))))) || R.bool((R.cmp(R.at($.data, "hp"), 0) <= 0))))) {
        return null;
      }
      R.alias(R.slot($, "state"), c.f.ai93_state());
      $.changed = false;
      if (R.bool((R.bool(!R.bool(R.lookup(R.lookup($.state, "unlocked", true), $.branch))) && R.bool(!R.bool(c.f.in_array($.branch, R.at($.state, "pending"))))))) {
        R.child(R.child(R.slot($, "state"), "pending")).value = R.copy($.branch);
        $.changed = true;
      }
      if (R.bool($.weather_changed)) {
        R.child(R.slot($, "state"), "last_wth_by_player").value = R.copy($.now);
        $.changed = true;
      }
      if (R.bool($.changed)) {
        c.f.save_gameinfo();
      }
      return null;
    } finally { R.release($); }
  });
  c.declare("ai93_branch", function rule_ai93_branch(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["npc"]);
    try {
      if (R.bool(!R.eq(R.at($.npc, "type"), 93))) {
        return (-R.num(1));
      }
      $.para = R.copy(c.f.get_clbpara(R.at($.npc, "clbpara")));
      if (R.bool(!R.bool(!R.bool(R.lookup($.para, "quest_id"))))) {
        return (-R.num(1));
      }
      R.alias(R.slot($, "names"), c.localStatic("ai93_branch", "names", () => null));
      if (R.bool(R.eq($.names, null, true))) {
        $.names = R.record();
        $.info = R.copy(c.f.get_addnpcinfo());
        _loop1: for (($.sub = 0); R.bool(((R.cmp($.sub, 25) < 0))); R.increment(R.slot($, "sub"), 1, true)) {
          c.tick();
          if (R.bool((R.lookup(R.lookup(R.lookup(R.lookup($.info, 93, true), "sub", true), $.sub, true), "name") != null))) {
            R.child(R.slot($, "names"), R.at(R.at(R.at(R.at($.info, 93), "sub"), $.sub), "name")).value = R.copy(c.f.intdiv($.sub, 5));
          }
        }
      }
      return (R.bool((R.lookup($.names, R.at($.npc, "name")) != null)) ? R.at($.names, R.at($.npc, "name")) : (-R.num(1)));
      return null;
    } finally { R.release($); }
  });
  c.declare("ai93_safe_plslist", function rule_ai93_safe_plslist(..._args) {
    const $ = R.bindArgs(R.scope(), _args, []);
    try {
      R.alias(R.slot($, "areawarn"), R.slot(c.globals, "areawarn"));
      R.alias(R.slot($, "arealist"), R.slot(c.globals, "arealist"));
      R.alias(R.slot($, "areanum"), R.slot(c.globals, "areanum"));
      R.alias(R.slot($, "areaadd"), R.slot(c.globals, "areaadd"));
      R.alias(R.slot($, "hack"), R.slot(c.globals, "hack"));
      R.alias(R.slot($, "gamevars"), R.slot(c.globals, "gamevars"));
      if (R.bool(!R.bool(c.f.function_exists("get_safe_plslist")))) {
        c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game.func.php")), $, true, false);
      }
      $.safe = R.copy(c.f.get_safe_plslist());
      if (R.bool((R.bool(!R.bool(!R.bool($.areawarn))) && R.bool(!R.bool($.hack))))) {
        $.safe = R.copy(c.f.array_diff($.safe, c.f.array_slice($.arealist, R.add($.areanum, 1), $.areaadd)));
      }
      if (R.bool((R.bool(!R.bool(!R.bool(R.lookup($.gamevars, "sunisshining")))) && R.bool(c.f.is_array(R.at($.gamevars, "sunisshining")))))) {
        $.safe = R.copy(c.f.array_diff($.safe, c.f.array_map("intval", c.f.array_keys(R.at($.gamevars, "sunisshining")))));
      }
      return $.safe;
      return null;
    } finally { R.release($); }
  });
  c.declare("ai93_chat", function rule_ai93_chat(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["name","line","values"]);
    if (_args.length <= 2) $.values = R.record();
    try {
      R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
      R.alias(R.slot($, "tablepre"), R.slot(c.globals, "tablepre"));
      R.alias(R.slot($, "now"), R.slot(c.globals, "now"));
      R.alias(R.slot($, "database"), R.slot(c.globals, "database"));
      R.alias(R.slot($, "pool"), c.localStatic("ai93_chat", "pool", () => R.dict([
        "drip_in", R.list(["⟪r00233⟫[pls]⟪r99999⟫", "⟪r00234⟫[pls]⟪r99999⟫", "⟪r00235⟫[pls]⟪r99999⟫"]),
        "b0_loot", R.list(["⟪r00236⟫[pls]⟪r00000⟫[itm]⟪r99999⟫", "⟪r00237⟫[pls]⟪r00000⟫[itm]⟪r99999⟫"]),
        "b0_spot", R.list(["⟪r00238⟫[pls]⟪r00000⟫[plyr]⟪r00000⟫[status]⟪r99999⟫", "⟪r00239⟫[plyr]⟪r00000⟫[pls]⟪r00000⟫[status]⟪r99999⟫"]),
        "b1_weather", R.list(["⟪r00240⟫[wth]⟪r99999⟫", "⟪r00241⟫[wth]⟪r99999⟫"]),
        "b1_corpse", R.list(["⟪r00242⟫[pls]⟪r99999⟫"]),
        "b2_art", R.list(["⟪r00243⟫[pls]⟪r00000⟫[itm]⟪r99999⟫", "⟪r00244⟫[itm]⟪r00000⟫[pls]⟪r99999⟫"]),
        "b3_move_trash", R.list(["⟪r00245⟫[pls]⟪r00000⟫[plyr]⟪r99999⟫", "⟪r00246⟫[pls]⟪r99999⟫"]),
        "b3_cook", R.list(["⟪r00247⟫[pls]⟪r99999⟫", "⟪r00248⟫[pls]⟪r99999⟫"]),
        "b4_buff", R.list(["⟪r00249⟫[pls]⟪r99999⟫"]),
        "b4_hitrun", R.list(["⟪r00250⟫[plyr]⟪r00000⟫[pls]⟪r00000⟫[newpls]⟪r99999⟫", "⟪r00251⟫[plyr]⟪r00000⟫[pls]⟪r99999⟫"]),
        "blame_caller", R.list(["⟪r00252⟫[caller]⟪r00000⟫[caller]⟪r99999⟫", "⟪r00253⟫[caller]⟪r00000⟫[pls]⟪r99999⟫"]),
        "enc_flee", R.list(["⟪r00254⟫[pls]⟪r00000⟫[newpls]⟪r99999⟫"]),
        "enc_strike", R.list(["⟪r00255⟫[plyr]⟪r00000⟫[pls]⟪r99999⟫"]),
        "enc_spot", R.list(["⟪r00256⟫[plyr]⟪r00000⟫[pls]⟪r99999⟫"]),
        "react_flee", R.list(["⟪r00257⟫[pls]⟪r00000⟫[newpls]⟪r99999⟫"]),
        "react_special", R.list(["⟪r00258⟫[plyr]⟪r00000⟫[pls]⟪r99999⟫"]),
        "injury_rest", R.list(["⟪r00259⟫[pls]⟪r99999⟫"]),
        "injury_food", R.list(["⟪r00260⟫[pls]⟪r00000⟫[itm]⟪r99999⟫"]),
        "injury_empty", R.list(["⟪019095⟫"]),
        "injury_rage", R.list(["⟪r00261⟫[pls]⟪r99999⟫"]),
        "idol_sing", R.list(["⟪r00262⟫[pls]⟪r00000⟫[song]⟪r99999⟫"]),
        "chicken_warning", R.list(["⟪r00263⟫[pls]⟪r99999⟫"]),
        "chicken_song", R.list(["⟪r00264⟫[pls]⟪r99999⟫"]),
        "group_alert", R.list(["⟪r00265⟫[pls]⟪r99999⟫"]),
        "group_flee", R.list(["⟪r00266⟫[pls]⟪r99999⟫"]),
        "group_follow", R.list(["⟪r00267⟫[pls]⟪r99999⟫"]),
        "group_call", R.list(["⟪r00268⟫[pls]⟪r99999⟫"]),
        "group_loss", R.list(["⟪019109⟫"])
      ])));
      if (R.bool((R.lookup($.pool, $.line) != null))) {
        $.line = R.copy(R.at(R.at($.pool, $.line), c.f.array_rand(R.at($.pool, $.line))));
      }
      $.chat = R.dict([
        "type", 2,
        "time", R.copy($.now),
        "send", R.copy(c.f.htmlspecialchars((R.str((R.str("【") + R.str($.name))) + R.str("】")), c.constant("ENT_QUOTES"), "UTF-8")),
        "recv", "",
        "msg", R.copy(c.f.strtr($.line, $.values))
      ]);
      if (R.bool(R.eq($.database, "mysql", true))) {
        R.child(R.slot($, "chat"), "send").value = R.copy(c.f.mysql_real_escape_string(R.at($.chat, "send")));
        R.child(R.slot($, "chat"), "msg").value = R.copy(c.f.mysql_real_escape_string(R.at($.chat, "msg")));
      }
      $.db.array_insert((R.str($.tablepre) + R.str("chat")), $.chat);
      return null;
    } finally { R.release($); }
  });
  c.declare("ai93_drop", function rule_ai93_drop(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["pls","itm","itmk","itme","itms","owner","inf"]);
    if (_args.length <= 2) $.itmk = "X";
    if (_args.length <= 3) $.itme = 1;
    if (_args.length <= 4) $.itms = 1;
    if (_args.length <= 5) $.owner = 0;
    if (_args.length <= 6) $.inf = "";
    try {
      R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
      R.alias(R.slot($, "tablepre"), R.slot(c.globals, "tablepre"));
      R.alias(R.slot($, "state"), c.f.ai93_state());
      if (R.bool((R.cmp(R.at($.state, "trash_cnt"), c.f.ai93_cfg("trash_max")) >= 0))) {
        return false;
      }
      $.para = R.copy((R.bool(R.eq($.inf, "", true)) ? "" : c.f.json_encode(R.dict(["ai93_inf", R.copy($.inf)]), c.constant("JSON_UNESCAPED_UNICODE"))));
      $.db.array_insert((R.str($.tablepre) + R.str((R.bool(R.eq($.itmk, "TO", true)) ? "maptrap" : "mapitem"))), R.dict([
        "itm", R.copy($.itm),
        "itmk", R.copy($.itmk),
        "itme", R.copy($.itme),
        "itms", R.copy($.itms),
        "itmsk", R.copy((R.bool($.owner) ? c.f.intval($.owner) : "")),
        "itmpara", R.copy($.para),
        "pls", R.copy(c.f.intval($.pls))
      ]));
      R.increment(R.child(R.slot($, "state"), "trash_cnt"), 1, true);
      c.f.save_gameinfo();
      return true;
      return null;
    } finally { R.release($); }
  });
  c.declare("ai93_move_trash", function rule_ai93_move_trash(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["pls"]);
    try {
      R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
      R.alias(R.slot($, "tablepre"), R.slot(c.globals, "tablepre"));
      $.pls = R.copy(c.f.intval($.pls));
      $.result = R.copy($.db.query(("SELECT iid FROM " + R.str($.tablepre) + "mapitem WHERE itmk='X' ORDER BY (pls=" + R.str($.pls) + "), RAND() LIMIT 1")));
      $.item = R.copy($.db.fetch_array($.result));
      if (R.bool(!R.bool($.item))) {
        return false;
      }
      $.iid = R.copy(c.f.intval(R.at($.item, "iid")));
      $.db.array_update((R.str($.tablepre) + R.str("mapitem")), R.dict(["pls", R.copy($.pls)]), ("iid=" + R.str($.iid)));
      return true;
      return null;
    } finally { R.release($); }
  });
  c.declare("ai93_players", function rule_ai93_players(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["current"]);
    try {
      R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
      R.alias(R.slot($, "tablepre"), R.slot(c.globals, "tablepre"));
      $.result = R.copy($.db.query(("SELECT pid,name,pls,hp,mhp,rp,inf FROM " + R.str($.tablepre) + "players WHERE type=0 AND hp>0")));
      $.players = R.record();
      _loop2: while (R.bool(($.p = R.copy($.db.fetch_array($.result))))) {
        c.tick();
        R.child(R.slot($, "players"), R.at($.p, "pid")).value = R.copy($.p);
      }
      if (R.bool(!R.bool(!R.bool(R.lookup($.current, "pid"))))) {
        R.remove($.players, R.at($.current, "pid"));
        if (R.bool((R.bool((R.cmp(R.at($.current, "hp"), 0) > 0)) && R.bool(!R.bool(R.at($.current, "type")))))) {
          R.child(R.slot($, "players"), R.at($.current, "pid")).value = R.copy($.current);
        }
      }
      return $.players;
      return null;
    } finally { R.release($); }
  });
  c.declare("aievent_minion", function rule_aievent_minion(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["rate","data"], [1]);
    try {
      R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
      R.alias(R.slot($, "tablepre"), R.slot(c.globals, "tablepre"));
      R.alias(R.slot($, "now"), R.slot(c.globals, "now"));
      R.alias(R.slot($, "starttime"), R.slot(c.globals, "starttime"));
      R.alias(R.slot($, "plsinfo"), R.slot(c.globals, "plsinfo"));
      R.alias(R.slot($, "aidata"), R.slot(c.globals, "aidata"));
      R.alias(R.slot($, "ai93_moves"), R.slot(c.globals, "ai93_moves"));
      $.ai93_moves = 0;
      if (R.bool((R.bool((R.bool(!R.bool(c.f.ai93_enabled())) || R.bool(R.at($.data, "type")))) || R.bool((R.cmp(R.at($.data, "hp"), 0) <= 0))))) {
        return null;
      }
      if (R.bool((R.bool((R.cmp(R.at($.data, "killnum"), 15) >= 0)) || R.bool((R.cmp(R.at($.data, "rp"), 180) >= 0))))) {
        c.f.ai93_trigger(0, $.data);
      }
      if (R.bool((R.cmp(c.f.strlen(R.at($.data, "inf")), 2) >= 0))) {
        c.f.ai93_trigger(4, $.data);
      }
      if (R.bool((R.cmp(c.f.rand(0, 99), $.rate) >= 0))) {
        return null;
      }
      $.safe = R.copy(c.f.ai93_safe_plslist());
      if (R.bool(!R.bool($.safe))) {
        return null;
      }
      R.alias(R.slot($, "state"), c.f.ai93_state());
      $.entrances = R.list([R.list(["⟦n00059⟧", "⟪019110⟫"]), R.list(["⟦n00066⟧", "⟪019111⟫"]), R.list(["⟦n00071⟧", "⟪019112⟫"]), R.list(["⟦n00077⟧", "⟪019113⟫"]), R.list(["⟦n00081⟧", "⟪019114⟫"])]);
      c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/system.func.php")), $, true, false);
      $.batch = false;
      const _loop3Source = R.at($.state, "pending");
      _loop3: for (const _loop3Key of R.keys(_loop3Source)) {
        c.tick();
        $.branch = R.copy(_loop3Source[_loop3Key]);
        if (R.bool((R.bool(!R.bool((R.lookup($.entrances, $.branch) != null))) || R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.state, "unlocked", true), $.branch))))))) {
          continue _loop3;
        }
        $.batch_ids = R.record();
        _loop4: for (($.sub = (R.num($.branch) * R.num(5))); R.bool(((R.cmp($.sub, R.add((R.num($.branch) * R.num(5)), 5)) < 0))); R.increment(R.slot($, "sub"), 1, true)) {
          c.tick();
          $.batch_ids = R.copy(c.f.array_merge($.batch_ids, c.f.addnpc(93, $.sub, 3)));
        }
        c.f.ai93_group_create($.batch_ids);
        R.child(R.child(R.slot($, "state"), "unlocked"), $.branch).value = 1;
        c.f.ai93_chat(R.at(R.at($.entrances, $.branch), 0), R.at(R.at($.entrances, $.branch), 1));
        $.batch = true;
      }
      if (R.bool(R.at($.state, "pending"))) {
        R.child(R.slot($, "state"), "pending").value = R.record();
        c.f.save_gameinfo();
      }
      if (R.bool((R.bool((R.bool((R.bool(!R.bool($.batch)) && R.bool((R.cmp((R.num($.now) - R.num($.starttime)), c.f.ai93_cfg("drip_delay")) > 0)))) && R.bool((R.cmp(R.at($.state, "drip_cnt"), c.f.ai93_cfg("drip_max")) < 0)))) && R.bool((R.cmp(c.f.rand(0, 99), c.f.ai93_cfg("drip_chance")) < 0))))) {
        $.subs = R.record();
        _loop5: for (($.b = 0); R.bool(((R.cmp($.b, 5) < 0))); R.increment(R.slot($, "b"), 1, true)) {
          c.tick();
          if (R.bool(!R.bool(R.lookup(R.lookup($.state, "unlocked", true), $.b)))) {
            $.subs = R.copy(c.f.array_merge($.subs, c.f.range((R.num($.b) * R.num(5)), R.add((R.num($.b) * R.num(5)), 4))));
          }
        }
        if (R.bool(!R.bool($.subs))) {
          $.subs = R.copy(c.f.range(0, 24));
        }
        $.ids = R.copy(c.f.addnpc(93, R.at($.subs, c.f.array_rand($.subs)), 1));
        if (R.bool(!R.bool(!R.bool($.ids)))) {
          R.increment(R.child(R.slot($, "state"), "drip_cnt"), 1, true);
          c.f.save_gameinfo();
          $.npc = R.copy(c.f.fetch_playerdata_by_pid(R.at($.ids, 0)));
          c.f.ai93_chat(R.at($.npc, "name"), "drip_in", R.dict(["[pls]", R.copy(R.at($.plsinfo, R.at($.npc, "pls")))]));
        }
      }
      c.f.ai93_group_tick();
      $.result = R.copy($.db.query(("SELECT pid,name,type,clbpara FROM " + R.str($.tablepre) + "players WHERE type=93 AND hp>0 AND bid=0")));
      $.ids = R.record();
      _loop6: while (R.bool(($.npc = R.copy($.db.fetch_array($.result))))) {
        c.tick();
        if (R.bool((R.cmp(c.f.ai93_branch($.npc), 0) >= 0))) {
          R.child(R.slot($, "ids")).value = R.copy(R.at($.npc, "pid"));
        }
      }
      c.f.shuffle(R.slot($, "ids"));
      const _loop7Source = c.f.array_slice($.ids, 0, c.f.rand(c.f.ai93_cfg("tick_act_min"), c.f.ai93_cfg("tick_act_max")));
      _loop7: for (const _loop7Key of R.keys(_loop7Source)) {
        c.tick();
        $.id = R.copy(_loop7Source[_loop7Key]);
        $.npc = R.copy(c.f.fetch_playerdata_by_pid($.id));
        if (R.bool((R.bool($.npc) && R.bool((R.cmp(R.at($.npc, "hp"), 0) > 0))))) {
          c.f.ai93_act(R.slot($, "npc"), R.slot($, "data"));
        }
      }
      $.pls = R.copy(c.f.intval(R.at($.data, "pls")));
      $.result = R.copy($.db.query(("SELECT pid,name,type,clbpara FROM " + R.str($.tablepre) + "players WHERE type=93 AND hp>0 AND bid=0 AND pls=" + R.str($.pls))));
      $.here = R.record();
      _loop8: while (R.bool(($.npc = R.copy($.db.fetch_array($.result))))) {
        c.tick();
        if (R.bool((R.cmp(c.f.ai93_branch($.npc), 0) >= 0))) {
          R.child(R.slot($, "here")).value = R.copy(R.at($.npc, "pid"));
        }
      }
      c.f.shuffle(R.slot($, "here"));
      const _loop9Source = c.f.array_slice($.here, 0, 2);
      _loop9: for (const _loop9Key of R.keys(_loop9Source)) {
        c.tick();
        $.id = R.copy(_loop9Source[_loop9Key]);
        $.npc = R.copy(c.f.fetch_playerdata_by_pid($.id));
        if (R.bool($.npc)) {
          c.f.ai93_encounter(R.slot($, "npc"), R.slot($, "data"));
        }
        if (R.bool(!R.bool(!R.bool(R.lookup($.aidata, "ai_first_strike"))))) {
          break _loop9;
        }
      }
      return null;
    } finally { R.release($); }
  });
  c.declare("ai93_act", function rule_ai93_act(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["npc","current"], [0,1]);
    try {
      let _jump = null;
      _flow: while (true) {
        c.tick();
        if (!_jump) {
          R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
          R.alias(R.slot($, "tablepre"), R.slot(c.globals, "tablepre"));
          R.alias(R.slot($, "now"), R.slot(c.globals, "now"));
          R.alias(R.slot($, "corpseprotect"), R.slot(c.globals, "corpseprotect"));
          R.alias(R.slot($, "weather"), R.slot(c.globals, "weather"));
          R.alias(R.slot($, "plsinfo"), R.slot(c.globals, "plsinfo"));
          R.alias(R.slot($, "wthinfo"), R.slot(c.globals, "wthinfo"));
          R.alias(R.slot($, "exdmginf"), R.slot(c.globals, "exdmginf"));
          if (R.bool((R.bool((R.bool(!R.bool(c.f.ai93_enabled())) || R.bool((R.cmp(R.at($.npc, "hp"), 0) <= 0)))) || R.bool(!R.bool(!R.bool(R.lookup($.npc, "bid"))))))) {
            return null;
          }
          $.branch = R.copy(c.f.ai93_branch($.npc));
          $.safe = R.copy(c.f.ai93_safe_plslist());
          if (R.bool((R.bool((R.cmp($.branch, 0) < 0)) || R.bool(!R.bool($.safe))))) {
            return null;
          }
          R.child(R.slot($, "npc"), "clbpara").value = R.copy(c.f.get_clbpara(R.at($.npc, "clbpara")));
          $.oldpls = R.copy(R.at($.npc, "pls"));
          if (R.bool(!R.bool(c.f.in_array(R.at($.npc, "pls"), $.safe)))) {
            R.child(R.slot($, "npc"), "pls").value = R.copy(R.at($.safe, c.f.array_rand($.safe)));
          }
          $.npls = R.copy(c.f.intval(R.at($.npc, "pls")));
          R.alias(R.slot($, "state"), c.f.ai93_state());
          if (R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.npc, "clbpara", true), "resting"))))) {
            $.occupied = R.copy(c.f.array_column(c.f.ai93_players($.current), "pls"));
            if (R.bool((R.bool((R.cmp(R.at($.npc, "hp"), R.at($.npc, "mhp")) < 0)) && R.bool(!R.bool(c.f.in_array($.npls, $.occupied)))))) {
              R.child(R.slot($, "npc"), "hp").value = R.copy(c.f.min(R.at($.npc, "mhp"), R.add(R.at($.npc, "hp"), c.f.round((R.num(R.at($.npc, "mhp")) * R.num(0.2))))));
              R.child(R.child(R.slot($, "npc"), "clbpara"), "resting").value = R.copy((R.bool((R.cmp(R.at($.npc, "hp"), R.at($.npc, "mhp")) < 0)) ? 1 : 0));
              _jump = "ai93_act_finish"; continue _flow;
            }
            R.child(R.child(R.slot($, "npc"), "clbpara"), "resting").value = 0;
          }
          if (R.bool((R.bool((R.cmp(R.at($.npc, "hp"), c.f.round(R.arithmetic((R.num(R.at($.npc, "mhp")) * R.num(c.f.ai93_cfg("injury_threshold"))), "/", 100))) <= 0)) && R.bool((R.cmp(c.f.rand(0, 99), c.f.ai93_cfg("injury_chance")) < 0))))) {
            c.f.ai93_injury(R.slot($, "npc"), $.current);
            _jump = "ai93_act_finish"; continue _flow;
          }
          $.roll = R.copy(c.f.rand(0, 99));
          $.values = R.dict(["[pls]", R.copy(R.at($.plsinfo, $.npls))]);
          R.alias(R.slot($, "trash"), c.localStatic("ai93_act", "trash", () => R.dict([
            "art", R.list(["⟦i03234⟧", "⟦i03235⟧", "⟦i03236⟧", "⟦i03237⟧", "⟦i03238⟧", "⟦i03239⟧", "⟦i03240⟧", "⟦i03241⟧", "⟦i03242⟧", "⟦i03243⟧"]),
            "maid", R.list(["⟦i03244⟧", "⟦i03245⟧", "⟦i03246⟧", "⟦i03247⟧", "⟦i03248⟧", "⟦i03249⟧", "⟦i03250⟧", "⟦i03251⟧"]),
            "idol", R.list(["⟦i03252⟧", "⟦i03253⟧", "⟦i03254⟧", "⟦i03255⟧"])
          ])));
          if (R.bool(R.eq($.branch, 0, true))) {
            if (R.bool((R.cmp($.roll, 40) < 0))) {
              $.slot = 0;
              _loop10: for (($.i = 1); R.bool(((R.cmp($.i, 4) <= 0))); R.increment(R.slot($, "i"), 1, true)) {
                c.tick();
                if (R.bool(!R.bool(R.lookup($.npc, (R.str("itms") + R.str($.i)))))) {
                  $.slot = R.copy($.i);
                  break _loop10;
                }
              }
              if (R.bool($.slot)) {
                $.result = R.copy($.db.query(("SELECT * FROM " + R.str($.tablepre) + "mapitem WHERE pls=" + R.str($.npls) + " ORDER BY RAND()")));
                _loop11: while (R.bool(($.item = R.copy($.db.fetch_array($.result))))) {
                  c.tick();
                  if (R.bool((R.bool(!R.bool(c.f.preg_match("/^(W|D|A|H)/", R.at($.item, "itmk")))) || R.bool(!R.bool(R.lookup($.item, "itms")))))) {
                    continue _loop11;
                  }
                  if (R.bool(c.objects.has(R.at($.item, "itm"), "protectedDrop"))) {
                    continue _loop11;
                  }
                  const _loop12Source = R.list(["itm", "itmk", "itme", "itms", "itmsk", "itmpara"]);
                  _loop12: for (const _loop12Key of R.keys(_loop12Source)) {
                    c.tick();
                    $.field = R.copy(_loop12Source[_loop12Key]);
                    R.child(R.slot($, "npc"), (R.str($.field) + R.str($.slot))).value = R.copy(R.at($.item, $.field));
                  }
                  $.iid = R.copy(c.f.intval(R.at($.item, "iid")));
                  $.db.query(("DELETE FROM " + R.str($.tablepre) + "mapitem WHERE iid=" + R.str($.iid)));
                  c.f.ai93_chat(R.at($.npc, "name"), "b0_loot", R.add($.values, R.dict(["[itm]", R.copy(R.at($.item, "itm"))])));
                  break _loop11;
                }
              }
            } else if (R.bool((R.cmp($.roll, 70) < 0))) {
              R.modify(R.child(R.slot($, "npc"), "wepe"), "+", 20);
              R.modify(R.child(R.slot($, "npc"), "att"), "+", 15);
              R.modify(R.child(R.slot($, "npc"), "money"), "+", 380);
              if (R.bool((R.cmp(c.f.rand(0, 99), 25) < 0))) {
                c.f.ai93_chat("⟦n00060⟧", "⟪r00269⟫[pls]⟪r99999⟫", $.values);
              }
            } else {
              $.players = R.copy(c.f.ai93_players($.current));
              $.targets = R.copy(c.f.array_filter($.players, (() => {
                const _captured = R.scope();
                _captured.npls = R.copy($.npls);
                return function rule_closure_include_game_aievent_minion_func_php_291(..._args) {
                  const $ = R.bindArgs(_captured, _args, ["p"]);
                  return R.eq(R.at($.p, "pls"), $.npls);
                  return null;
                };
              })()));
              if (R.bool(!R.bool($.targets))) {
                $.targets = R.copy(c.f.array_filter($.players, function rule_closure_include_game_aievent_minion_func_php_292(..._args) {
                  const $ = R.bindArgs(R.scope(), _args, ["p"]);
                  return (R.cmp(R.at($.p, "rp"), 180) >= 0);
                  return null;
                }));
              }
              if (R.bool($.targets)) {
                $.p = R.copy(R.at($.targets, c.f.array_rand($.targets)));
                $.status = R.record();
                const _loop13Source = c.f.str_split(R.at($.p, "inf"));
                _loop13: for (const _loop13Key of R.keys(_loop13Source)) {
                  c.tick();
                  $.inf = R.copy(_loop13Source[_loop13Key]);
                  if (R.bool((R.lookup($.exdmginf, $.inf) != null))) {
                    R.child(R.slot($, "status")).value = R.copy(R.at($.exdmginf, $.inf));
                  }
                }
                c.f.ai93_chat((R.bool(c.f.rand(0, 1)) ? "⟦n00061⟧" : "⟦n00063⟧"), "b0_spot", R.dict([
                  "[pls]", R.copy((R.lookup($.plsinfo, R.at($.p, "pls"), true) ?? "⟪019139⟫")),
                  "[plyr]", R.copy(R.at($.p, "name")),
                  "[status]", (R.str((R.str((R.str((R.str((R.str("⟪001280⟫") + R.str(R.at($.p, "hp")))) + R.str("/"))) + R.str(R.at($.p, "mhp")))) + R.str("，"))) + R.str((R.bool($.status) ? c.f.implode("、", $.status) : "⟪019140⟫")))
                ]));
              }
            }
          } else if (R.bool(R.eq($.branch, 1, true))) {
            $.recent = (R.bool((R.bool((R.cmp(R.at($.state, "last_wth_by_player"), 0) > 0)) && R.bool((R.cmp($.now, R.at($.state, "last_wth_by_player")) >= 0)))) && R.bool((R.cmp((R.num($.now) - R.num(R.at($.state, "last_wth_by_player"))), 90) <= 0)));
            if (R.bool((R.bool((R.bool($.recent) && R.bool((R.cmp(R.at($.state, "wth_cnt"), c.f.ai93_cfg("weather_cap_recent")) < 0)))) || R.bool((R.bool((R.bool(!R.bool($.recent)) && R.bool((R.cmp(R.at($.state, "wth_cnt"), c.f.ai93_cfg("weather_cap_normal")) < 0)))) && R.bool((R.cmp(c.f.rand(0, 99), c.f.ai93_cfg("weather_chance")) < 0))))))) {
              $.weathers = R.copy(c.f.array_values(c.f.array_diff(R.list([8, 9, 17]), R.list([R.copy($.weather)]))));
              $.weather = R.copy(R.at($.weathers, c.f.array_rand($.weathers)));
              R.increment(R.child(R.slot($, "state"), "wth_cnt"), 1, true);
              c.f.save_gameinfo();
              c.f.ai93_chat(R.at($.npc, "name"), "b1_weather", R.dict(["[wth]", R.copy(R.at($.wthinfo, $.weather))]));
            } else if (R.bool((R.cmp($.roll, 35) < 0))) {
              $.cutoff = R.copy(c.f.intval((R.num($.now) - R.num($.corpseprotect))));
              $.has_loot = R.list(["money>0"]);
              const _loop14Source = R.list(["wep", "wep2", "arb"]);
              _loop14: for (const _loop14Key of R.keys(_loop14Source)) {
                c.tick();
                $.slot = R.copy(_loop14Source[_loop14Key]);
                R.child(R.slot($, "has_loot")).value = ("(" + R.str($.slot) + "s NOT IN ('','0') AND " + R.str($.slot) + "e>0)");
              }
              const _loop15Source = R.list(["arhs", "aras", "arfs", "arts", "itms0", "itms1", "itms2", "itms3", "itms4", "itms5", "itms6"]);
              _loop15: for (const _loop15Key of R.keys(_loop15Source)) {
                c.tick();
                $.field = R.copy(_loop15Source[_loop15Key]);
                R.child(R.slot($, "has_loot")).value = (R.str($.field) + " NOT IN ('','0')");
              }
              $.result = R.copy($.db.query((R.str((R.str(("SELECT pid FROM " + R.str($.tablepre) + "players WHERE pls=" + R.str($.npls) + " AND hp<=0 AND endtime<=" + R.str($.cutoff) + " AND (")) + R.str(c.f.implode(" OR ", $.has_loot)))) + R.str(") LIMIT 5"))));
              $.cleared = R.dict(["money", 0]);
              const _loop16Source = R.list(["wep", "wep2", "arb", "arh", "ara", "arf", "art"]);
              _loop16: for (const _loop16Key of R.keys(_loop16Source)) {
                c.tick();
                $.slot = R.copy(_loop16Source[_loop16Key]);
                const _loop17Source = R.list(["", "k", "sk", "para"]);
                _loop17: for (const _loop17Key of R.keys(_loop17Source)) {
                  c.tick();
                  $.suffix = R.copy(_loop17Source[_loop17Key]);
                  R.child(R.slot($, "cleared"), (R.str($.slot) + R.str($.suffix))).value = "";
                }
                R.child(R.slot($, "cleared"), (R.str($.slot) + R.str("e"))).value = R.copy((R.child(R.slot($, "cleared"), (R.str($.slot) + R.str("s"))).value = 0));
              }
              _loop18: for (($.i = 0); R.bool(((R.cmp($.i, 6) <= 0))); R.increment(R.slot($, "i"), 1, true)) {
                c.tick();
                const _loop19Source = R.list(["itm", "itmk", "itmsk", "itmpara"]);
                _loop19: for (const _loop19Key of R.keys(_loop19Source)) {
                  c.tick();
                  $.field = R.copy(_loop19Source[_loop19Key]);
                  R.child(R.slot($, "cleared"), (R.str($.field) + R.str($.i))).value = "";
                }
                R.child(R.slot($, "cleared"), (R.str("itme") + R.str($.i))).value = R.copy((R.child(R.slot($, "cleared"), (R.str("itms") + R.str($.i))).value = 0));
              }
              $.count = 0;
              _loop20: while (R.bool(($.corpse = R.copy($.db.fetch_array($.result))))) {
                c.tick();
                $.id = R.copy(c.f.intval(R.at($.corpse, "pid")));
                $.db.array_update((R.str($.tablepre) + R.str("players")), $.cleared, ("pid=" + R.str($.id)));
                R.increment(R.slot($, "count"), 1, true);
              }
              if (R.bool($.count)) {
                R.modify(R.child(R.slot($, "npc"), "mhp"), "+", (R.num(150) * R.num($.count)));
                R.modify(R.child(R.slot($, "npc"), "hp"), "+", (R.num(150) * R.num($.count)));
                R.modify(R.child(R.slot($, "npc"), "att"), "+", (R.num(25) * R.num($.count)));
                c.f.ai93_chat(R.at($.npc, "name"), "b1_corpse", $.values);
              }
            } else if (R.bool((R.cmp($.roll, 80) < 0))) {
              R.child(R.slot($, "npc"), "pls").value = R.copy(R.at($.safe, c.f.array_rand($.safe)));
              if (R.bool((R.cmp(c.f.rand(0, 99), c.f.ai93_cfg("idol_trash_chance")) < 0))) {
                c.f.ai93_drop(R.at($.npc, "pls"), R.at(R.at($.trash, "idol"), c.f.array_rand(R.at($.trash, "idol"))));
              } else {
                c.f.ai93_drop(R.at($.npc, "pls"), "⟦i03256⟧", "HB", 150, 2);
              }
            } else {
              c.f.ai93_sing(R.slot($, "npc"), R.slot($, "current"));
            }
          } else if (R.bool(R.eq($.branch, 2, true))) {
            if (R.bool((R.cmp($.roll, 50) < 0))) {
              if (R.bool((R.cmp(R.at($.state, "trash_cnt"), c.f.ai93_cfg("trash_max")) < 0))) {
                $.count = R.copy(c.f.rand(1, 2));
                _loop21: for (($.i = 0); R.bool(((R.cmp($.i, $.count) < 0))); R.increment(R.slot($, "i"), 1, true)) {
                  c.tick();
                  $.item = R.copy(R.at(R.at($.trash, "art"), c.f.array_rand(R.at($.trash, "art"))));
                  if (R.bool(c.f.ai93_drop($.npls, $.item))) {
                    c.f.ai93_chat(R.at($.npc, "name"), "b2_art", R.add($.values, R.dict(["[itm]", R.copy($.item)])));
                  }
                }
              } else {
                c.f.ai93_move_trash(c.f.intval(R.at($.current, "pls")));
              }
            } else if (R.bool((R.cmp($.roll, 80) < 0))) {
              R.child(R.slot($, "npc"), "hp").value = R.copy(R.at($.npc, "mhp"));
              R.modify(R.child(R.slot($, "npc"), "def"), "+", 30);
              R.modify(R.child(R.slot($, "npc"), "wepe"), "+", 15);
              $.result = R.copy($.db.query(("SELECT pid FROM " + R.str($.tablepre) + "players WHERE type=93 AND hp>0 AND pls=" + R.str($.npls))));
              _loop22: while (R.bool(($.row = R.copy($.db.fetch_array($.result))))) {
                c.tick();
                if (R.bool(R.eq(R.at($.row, "pid"), R.at($.npc, "pid")))) {
                  continue _loop22;
                }
                $.ally = R.copy(c.f.fetch_playerdata_by_pid(R.at($.row, "pid")));
                if (R.bool((R.bool(!R.bool($.ally)) || R.bool((R.cmp(c.f.ai93_branch($.ally), 0) < 0))))) {
                  continue _loop22;
                }
                R.child(R.slot($, "ally"), "hp").value = R.copy(R.at($.ally, "mhp"));
                R.modify(R.child(R.slot($, "ally"), "def"), "+", 30);
                R.modify(R.child(R.slot($, "ally"), "wepe"), "+", 15);
                c.f.player_save($.ally);
              }
            } else {
              R.child(R.slot($, "npc"), "pose").value = 4;
              R.child(R.slot($, "npc"), "tactic").value = 3;
            }
          } else if (R.bool(R.eq($.branch, 3, true))) {
            if (R.bool((R.cmp($.roll, 40) < 0))) {
              $.players = R.copy(c.f.array_filter(c.f.ai93_players($.current), (() => {
                const _captured = R.scope();
                _captured.safe = R.copy($.safe);
                return function rule_closure_include_game_aievent_minion_func_php_371(..._args) {
                  const $ = R.bindArgs(_captured, _args, ["p"]);
                  return c.f.in_array(R.at($.p, "pls"), $.safe);
                  return null;
                };
              })()));
              $.p = R.copy((R.bool($.players) ? R.at($.players, c.f.array_rand($.players)) : R.dict(["pls", R.copy($.npls), "name", "⟪019142⟫"])));
              if (R.bool(c.f.ai93_move_trash(R.at($.p, "pls")))) {
                c.f.ai93_chat("⟦n00077⟧", "b3_move_trash", R.dict(["[pls]", R.copy(R.at($.plsinfo, R.at($.p, "pls"))), "[plyr]", R.copy(R.at($.p, "name"))]));
              } else {
                _loop23: for (($.i = 0); R.bool(((R.cmp($.i, 2) < 0))); R.increment(R.slot($, "i"), 1, true)) {
                  c.tick();
                  c.f.ai93_drop($.npls, R.at(R.at($.trash, "maid"), c.f.array_rand(R.at($.trash, "maid"))));
                }
              }
            } else if (R.bool((R.cmp($.roll, 70) < 0))) {
              $.result = R.copy($.db.query(("SELECT iid,itmk FROM " + R.str($.tablepre) + "mapitem WHERE pls=" + R.str($.npls) + " AND itmk IN ('HH','HS','HB') ORDER BY RAND() LIMIT 1")));
              $.item = R.copy($.db.fetch_array($.result));
              if (R.bool($.item)) {
                $.iid = R.copy(c.f.intval(R.at($.item, "iid")));
                $.db.array_update((R.str($.tablepre) + R.str("mapitem")), R.dict(["itmk", (R.str("P") + R.str(c.f.substr(R.at($.item, "itmk"), 1))), "itmsk", R.copy(c.f.intval(R.at($.npc, "pid")))]), ("iid=" + R.str($.iid)));
                $.placed = true;
              } else {
                $.placed = R.copy(c.f.ai93_drop($.npls, (R.bool(c.f.rand(0, 1)) ? "⟦i03257⟧" : "⟦i00306⟧"), "PB2", 120, 1, R.at($.npc, "pid")));
              }
              if (R.bool($.placed)) {
                c.f.ai93_chat("⟦n00075⟧", "b3_cook", $.values);
              }
            } else {
              $.traps = R.dict(["i", R.list(["⟦i03258⟧", 35]), "u", R.list(["⟦i03259⟧", 45]), "e", R.list(["⟦i03260⟧", 40]), "p", R.list(["⟦i03261⟧", 30]), "w", R.list(["⟦i03262⟧", 25])]);
              $.inf = R.copy(c.f.array_rand($.traps));
              c.f.ai93_drop($.npls, R.at(R.at($.traps, $.inf), 0), "TO", R.at(R.at($.traps, $.inf), 1), 1, R.at($.npc, "pid"), $.inf);
            }
          } else {
            if (R.bool((R.cmp($.roll, 60) < 0))) {
              R.child(R.slot($, "npc"), "att").value = R.copy(c.f.min(4294967295, c.f.round((R.num(R.at($.npc, "att")) * R.num(1.18)))));
              R.child(R.slot($, "npc"), "def").value = R.copy(c.f.min(4294967295, c.f.round((R.num(R.at($.npc, "def")) * R.num(1.15)))));
              R.child(R.slot($, "npc"), "wp").value = R.copy(c.f.min(65535, c.f.round((R.num(R.at($.npc, "wp")) * R.num(1.2)))));
              R.child(R.slot($, "npc"), "hp").value = R.copy(c.f.max(1, (R.num(R.at($.npc, "hp")) - R.num(30))));
              R.child(R.child(R.slot($, "npc"), "clbpara"), "ai_needles").value = R.add((R.lookup(R.lookup($.npc, "clbpara", true), "ai_needles", true) ?? 0), 1);
              c.f.ai93_chat(R.at($.npc, "name"), (R.bool((R.cmp(R.at(R.at($.npc, "clbpara"), "ai_needles"), 4) > 0)) ? "⟪r00270⟫[pls]⟪r99999⟫" : "b4_buff"), $.values);
            } else {
              $.players = R.copy(c.f.array_filter(c.f.ai93_players($.current), (() => {
                const _captured = R.scope();
                _captured.safe = R.copy($.safe);
                return function rule_closure_include_game_aievent_minion_func_php_407(..._args) {
                  const $ = R.bindArgs(_captured, _args, ["p"]);
                  return c.f.in_array(R.at($.p, "pls"), $.safe);
                  return null;
                };
              })()));
              R.child(R.slot($, "npc"), "pls").value = R.copy((R.bool($.players) ? R.at(R.at($.players, c.f.array_rand($.players)), "pls") : R.at($.safe, c.f.array_rand($.safe))));
              R.child(R.slot($, "npc"), "pose").value = 2;
            }
          }
        }
        if (_jump === "ai93_act_finish") _jump = null;
        if (!_jump) {
          if (R.bool((R.bool(R.eq((R.lookup(R.lookup($.npc, "clbpara", true), "role", true) ?? ""), "leader", true)) && R.bool(!R.eq($.oldpls, R.at($.npc, "pls")))))) {
            c.f.ai93_group_move($.npc, R.at($.npc, "pls"), "follow");
          }
          R.modify(R.child(R.slot($, "npc"), "money"), "+", 200);
          R.child(R.child(R.slot($, "npc"), "clbpara"), "ai_acts").value = R.add((R.lookup(R.lookup($.npc, "clbpara", true), "ai_acts", true) ?? 0), 1);
          if (R.bool(c.f.preg_match("/^C[iuepw]$/", R.at($.npc, "itmk5")))) {
            R.increment(R.child(R.slot($, "npc"), "itms5"), 1, true);
          }
          c.f.player_save($.npc);
          if (R.bool((R.bool(!R.bool(!R.bool(R.lookup($.state, "caller_pid")))) && R.bool((R.cmp(c.f.rand(0, 99), c.f.ai93_cfg("caller_chance")) < 0))))) {
            $.result = R.copy($.db.query((R.str((R.str(("SELECT name FROM " + R.str($.tablepre) + "players WHERE pid=")) + R.str(c.f.intval(R.at($.state, "caller_pid"))))) + R.str(" AND type=0"))));
            $.caller = R.copy($.db.fetch_array($.result));
            if (R.bool($.caller)) {
              c.f.ai93_chat(R.at($.npc, "name"), "blame_caller", R.dict(["[caller]", R.copy(R.at($.caller, "name")), "[pls]", R.copy(R.at($.plsinfo, R.at($.npc, "pls")))]));
            }
          }
        }
        if (_jump) throw Error("Missing target "+_jump);
        break;
      }
      return null;
    } finally { R.release($); }
  });
  c.declare("ai93_group_create", function rule_ai93_group_create(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["ids"]);
    if (R.bool(!R.bool(c.f.ai93_enabled()))) {
      return null;
    }
    $.groups = R.record();
    const _loop24Source = $.ids;
    _loop24: for (const _loop24Key of R.keys(_loop24Source)) {
      c.tick();
      $.id = R.copy(_loop24Source[_loop24Key]);
      $.npc = R.copy(c.f.fetch_playerdata_by_pid($.id));
      if (R.bool(!R.bool($.npc))) {
        continue _loop24;
      }
      $.branch = R.copy(c.f.ai93_branch($.npc));
      if (R.bool((R.bool((R.cmp($.branch, 0) >= 0)) && R.bool((R.cmp($.branch, 4) < 0))))) {
        R.child(R.child(R.slot($, "groups"), $.branch)).value = R.copy($.npc);
      }
    }
    $.names = R.list(["⟦n00059⟧", "⟦n00066⟧", "⟦n00071⟧"]);
    const _loop25Source = $.groups;
    _loop25: for (const _loop25Key of R.keys(_loop25Source)) {
      c.tick();
      $.grp = _loop25Key;
      $.members = R.copy(_loop25Source[_loop25Key]);
      $.leaders = R.record();
      const _loop26Source = $.members;
      _loop26: for (const _loop26Key of R.keys(_loop26Source)) {
        c.tick();
        $.npc = R.copy(_loop26Source[_loop26Key]);
        if (R.bool((R.bool((R.lookup($.names, $.grp) != null)) && R.bool(R.eq(R.at($.npc, "name"), R.at($.names, $.grp), true))))) {
          R.child(R.slot($, "leaders")).value = R.copy(R.at($.npc, "pid"));
        }
      }
      $.leader = R.copy((R.bool($.leaders) ? R.at($.leaders, c.f.array_rand($.leaders)) : 0));
      const _loop27Source = $.members;
      _loop27: for (const _loop27Key of R.keys(_loop27Source)) {
        c.tick();
        $.npc = R.copy(_loop27Source[_loop27Key]);
        R.child(R.slot($, "npc"), "clbpara").value = R.copy(c.f.get_clbpara(R.at($.npc, "clbpara")));
        R.child(R.child(R.slot($, "npc"), "clbpara"), "grp").value = R.copy($.grp);
        R.child(R.child(R.slot($, "npc"), "clbpara"), "role").value = R.copy((R.bool(!R.bool($.leader)) ? "buddy" : (R.bool(R.eq(R.at($.npc, "pid"), $.leader)) ? "leader" : "follower")));
        R.child(R.child(R.slot($, "npc"), "clbpara"), "leader_pid").value = R.copy((R.bool(R.eq(R.at($.npc, "pid"), $.leader)) ? 0 : $.leader));
        c.f.player_save($.npc);
      }
    }
    return null;
  });
  c.declare("ai93_group_alert", function rule_ai93_group_alert(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["npc"]);
    try {
      R.alias(R.slot($, "now"), R.slot(c.globals, "now"));
      if (R.bool((R.bool(!R.bool(c.f.ai93_enabled())) || R.bool((R.cmp(c.f.ai93_branch($.npc), 0) < 0))))) {
        return null;
      }
      $.para = R.copy(c.f.get_clbpara(R.at($.npc, "clbpara")));
      if (R.bool((R.bool((R.bool(!R.bool((R.lookup($.para, "grp") != null))) || R.bool((R.cmp(R.at($.para, "grp"), 0) < 0)))) || R.bool((R.cmp(R.at($.para, "grp"), 4) >= 0))))) {
        return null;
      }
      R.alias(R.slot($, "state"), c.f.ai93_state());
      $.grp = R.copy(c.f.intval(R.at($.para, "grp")));
      R.child(R.child(R.slot($, "state"), "alerts"), $.grp).value = R.dict(["grp", R.copy($.grp), "pls", R.copy(c.f.intval(R.at($.npc, "pls"))), "time", R.copy($.now)]);
      c.f.save_gameinfo();
      return null;
    } finally { R.release($); }
  });
  c.declare("ai93_group_move", function rule_ai93_group_move(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["source","dest","kind","oldpls","exclude"]);
    if (_args.length <= 3) $.oldpls = null;
    if (_args.length <= 4) $.exclude = R.record();
    try {
      R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
      R.alias(R.slot($, "tablepre"), R.slot(c.globals, "tablepre"));
      R.alias(R.slot($, "ai93_moves"), R.slot(c.globals, "ai93_moves"));
      R.alias(R.slot($, "plsinfo"), R.slot(c.globals, "plsinfo"));
      if (R.bool(!R.bool(($.ai93_moves != null)))) {
        $.ai93_moves = 0;
      }
      if (R.bool((R.bool((R.bool(!R.bool(c.f.ai93_enabled())) || R.bool((R.cmp($.ai93_moves, c.f.ai93_cfg("migrate_max")) >= 0)))) || R.bool(!R.bool(c.f.in_array($.dest, c.f.ai93_safe_plslist())))))) {
        return null;
      }
      $.para = R.copy(c.f.get_clbpara(R.at($.source, "clbpara")));
      $.grp = R.copy((R.bool(R.eq($.kind, "call", true)) ? c.f.ai93_branch($.source) : (R.lookup($.para, "grp", true) ?? (-R.num(1)))));
      if (R.bool((R.bool((R.cmp($.grp, 0) < 0)) || R.bool((R.cmp($.grp, 4) >= 0))))) {
        return null;
      }
      $.result = R.copy($.db.query(("SELECT pid,name,type,clbpara,pls FROM " + R.str($.tablepre) + "players WHERE type=93 AND hp>0 AND bid=0")));
      $.members = R.record();
      _loop28: while (R.bool(($.row = R.copy($.db.fetch_array($.result))))) {
        c.tick();
        R.child(R.slot($, "members")).value = R.copy($.row);
      }
      c.f.shuffle(R.slot($, "members"));
      $.count = 0;
      const _loop29Source = $.members;
      _loop29: for (const _loop29Key of R.keys(_loop29Source)) {
        c.tick();
        $.ally = R.copy(_loop29Source[_loop29Key]);
        $.id = R.copy(R.at($.ally, "pid"));
        if (R.bool((R.bool(R.eq($.id, (R.lookup($.source, "pid", true) ?? 0))) || R.bool(c.f.in_array($.id, $.exclude))))) {
          continue _loop29;
        }
        if (R.bool((R.bool(!R.eq(c.f.ai93_branch($.ally), $.grp, true)) || R.bool(R.eq(R.at($.ally, "pls"), $.dest))))) {
          continue _loop29;
        }
        $.ap = R.copy(c.f.get_clbpara(R.at($.ally, "clbpara")));
        if (R.bool((R.bool(!R.eq($.kind, "call", true)) && R.bool(!R.eq((R.lookup($.ap, "grp", true) ?? (-R.num(1))), $.grp))))) {
          continue _loop29;
        }
        if (R.bool((R.bool(R.eq($.kind, "flee", true)) && R.bool(!R.eq(R.at($.ally, "pls"), $.oldpls))))) {
          continue _loop29;
        }
        if (R.bool((R.bool(R.eq($.kind, "follow", true)) && R.bool((R.bool(!R.eq((R.lookup($.ap, "role", true) ?? ""), "follower", true)) || R.bool(!R.eq((R.lookup($.ap, "leader_pid", true) ?? 0), R.at($.source, "pid")))))))) {
          continue _loop29;
        }
        if (R.bool((R.bool(R.eq($.kind, "alert", true)) && R.bool((R.bool(!R.eq((R.lookup($.ap, "role", true) ?? ""), "follower", true)) || R.bool(!R.bool(R.lookup($.ap, "leader_pid")))))))) {
          continue _loop29;
        }
        $.ally = R.copy(c.f.fetch_playerdata_by_pid($.id));
        R.child(R.slot($, "ally"), "pls").value = R.copy(c.f.intval($.dest));
        c.f.player_save($.ally);
        $.speaker = R.copy(R.at($.ally, "name"));
        R.increment(R.slot($, "count"), 1, true);
        R.increment(R.slot($, "ai93_moves"), 1, true);
        if (R.bool((R.cmp($.ai93_moves, c.f.ai93_cfg("migrate_max")) >= 0))) {
          break _loop29;
        }
      }
      if (R.bool($.count)) {
        c.f.ai93_chat($.speaker, (R.str("group_") + R.str($.kind)), R.dict(["[pls]", R.copy(R.at($.plsinfo, $.dest))]));
      }
      return null;
    } finally { R.release($); }
  });
  c.declare("ai93_enrage", function rule_ai93_enrage(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["npc"], [0]);
    try {
      R.child(R.slot($, "npc"), "att").value = R.copy(c.f.min(4294967295, c.f.round((R.num(R.at($.npc, "att")) * R.num(1.15)))));
      R.child(R.slot($, "npc"), "def").value = R.copy(c.f.min(4294967295, c.f.round((R.num(R.at($.npc, "def")) * R.num(1.1)))));
      R.child(R.slot($, "npc"), "pose").value = 2;
      R.child(R.slot($, "npc"), "tactic").value = 1;
      return null;
    } finally { R.release($); }
  });
  c.declare("ai93_group_tick", function rule_ai93_group_tick(..._args) {
    const $ = R.bindArgs(R.scope(), _args, []);
    try {
      R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
      R.alias(R.slot($, "tablepre"), R.slot(c.globals, "tablepre"));
      if (R.bool(!R.bool(c.f.ai93_enabled()))) {
        return null;
      }
      $.result = R.copy($.db.query(("SELECT pid,name,type,clbpara FROM " + R.str($.tablepre) + "players WHERE type=93 AND hp>0")));
      $.leaders = R.copy(($.announced = R.record()));
      _loop30: while (R.bool(($.npc = R.copy($.db.fetch_array($.result))))) {
        c.tick();
        if (R.bool((R.cmp(c.f.ai93_branch($.npc), 0) < 0))) {
          continue _loop30;
        }
        R.child(R.slot($, "npc"), "clbpara").value = R.copy(c.f.get_clbpara(R.at($.npc, "clbpara")));
        $.leader = R.copy((R.lookup(R.lookup($.npc, "clbpara", true), "leader_pid", true) ?? 0));
        if (R.bool((R.bool(!R.bool($.leader)) || R.bool(!R.eq((R.lookup(R.lookup($.npc, "clbpara", true), "role", true) ?? ""), "follower", true))))) {
          continue _loop30;
        }
        if (R.bool(!R.bool(c.f.array_key_exists($.leader, $.leaders)))) {
          R.child(R.slot($, "leaders"), $.leader).value = R.copy(c.f.fetch_playerdata_by_pid($.leader));
        }
        if (R.bool((R.bool(R.at($.leaders, $.leader)) && R.bool((R.cmp(R.at(R.at($.leaders, $.leader), "hp"), 0) > 0))))) {
          continue _loop30;
        }
        $.npc = R.copy(c.f.fetch_playerdata_by_pid(R.at($.npc, "pid")));
        R.child(R.slot($, "npc"), "clbpara").value = R.copy(c.f.get_clbpara(R.at($.npc, "clbpara")));
        c.f.ai93_enrage(R.slot($, "npc"));
        R.remove(R.at($.npc, "clbpara"), "leader_pid");
        R.child(R.child(R.slot($, "npc"), "clbpara"), "role").value = "buddy";
        c.f.player_save($.npc);
        if (R.bool(!R.bool(R.lookup($.announced, $.leader)))) {
          c.f.ai93_chat(R.at($.npc, "name"), "group_loss");
        }
        R.child(R.slot($, "announced"), $.leader).value = true;
      }
      R.alias(R.slot($, "state"), c.f.ai93_state());
      const _loop31Source = R.at($.state, "alerts");
      _loop31: for (const _loop31Key of R.keys(_loop31Source)) {
        c.tick();
        $.alert = R.copy(_loop31Source[_loop31Key]);
        c.f.ai93_group_move(R.dict(["clbpara", R.dict(["grp", R.copy(R.at($.alert, "grp"))])]), R.at($.alert, "pls"), "alert");
      }
      if (R.bool(R.at($.state, "alerts"))) {
        R.child(R.slot($, "state"), "alerts").value = R.record();
        c.f.save_gameinfo();
      }
      return null;
    } finally { R.release($); }
  });
  c.declare("ai93_stance_reaction", function rule_ai93_stance_reaction(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["npc","branch"], [0]);
    try {
      $.stance = R.list([R.list([1, 2]), R.list([2, 1]), R.list([4, 3]), R.list([1, 3]), R.list([2, 1])]);
      R.child(R.slot($, "npc"), "pose").value = R.copy(R.at(R.at($.stance, $.branch), 0));
      R.child(R.slot($, "npc"), "tactic").value = R.copy(R.at(R.at($.stance, $.branch), 1));
      return null;
    } finally { R.release($); }
  });
  c.declare("ai93_flee_reaction", function rule_ai93_flee_reaction(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["npc","line","exclude"], [0]);
    if (_args.length <= 1) $.line = "enc_flee";
    if (_args.length <= 2) $.exclude = R.record();
    try {
      R.alias(R.slot($, "plsinfo"), R.slot(c.globals, "plsinfo"));
      $.old = R.copy(R.at($.npc, "pls"));
      $.safe = R.copy(c.f.array_diff(c.f.ai93_safe_plslist(), R.list([R.copy($.old)])));
      if (R.bool(!R.bool($.safe))) {
        return false;
      }
      R.child(R.slot($, "npc"), "pls").value = R.copy(R.at($.safe, c.f.array_rand($.safe)));
      R.child(R.slot($, "npc"), "pose").value = 0;
      R.child(R.slot($, "npc"), "tactic").value = 4;
      c.f.ai93_chat(R.at($.npc, "name"), $.line, R.dict(["[pls]", R.copy(R.at($.plsinfo, $.old)), "[newpls]", R.copy(R.at($.plsinfo, R.at($.npc, "pls")))]));
      c.f.ai93_group_move($.npc, R.at($.npc, "pls"), "flee", $.old, $.exclude);
      return true;
      return null;
    } finally { R.release($); }
  });
  c.declare("ai93_element", function rule_ai93_element(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["npc"]);
    $.inf = R.copy(c.f.substr(R.at($.npc, "wepsk"), 0, 1));
    if (R.bool(c.f.in_array($.inf, R.list(["i", "u", "e", "p", "w"])))) {
      return $.inf;
    }
    $.info = R.copy(c.f.get_addnpcinfo());
    _loop32: for (($.sub = 0); R.bool(((R.cmp($.sub, 25) < 0))); R.increment(R.slot($, "sub"), 1, true)) {
      c.tick();
      if (R.bool(R.eq(R.at(R.at(R.at(R.at($.info, 93), "sub"), $.sub), "name"), R.at($.npc, "name"), true))) {
        return c.f.substr(R.at(R.at(R.at(R.at($.info, 93), "sub"), $.sub), "wepsk"), 0, 1);
      }
    }
    return "";
    return null;
  });
  c.declare("ai93_special_reaction", function rule_ai93_special_reaction(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["npc","branch","current"], [0,2]);
    try {
      R.alias(R.slot($, "plsinfo"), R.slot(c.globals, "plsinfo"));
      $.values = R.dict(["[plyr]", R.copy(R.at($.current, "name")), "[pls]", R.copy(R.at($.plsinfo, R.at($.npc, "pls")))]);
      if (R.bool(!R.eq($.branch, 2, true))) {
        c.f.ai93_chat(R.at($.npc, "name"), "enc_spot", $.values);
      }
      if (R.bool((R.bool(R.eq($.branch, 0, true)) && R.bool((R.cmp(c.f.rand(0, 99), c.f.ai93_cfg("act_chance_five")) < 0))))) {
        c.f.ai93_group_move($.npc, R.at($.npc, "pls"), "call");
      } else if (R.bool((R.bool(R.eq($.branch, 1, true)) && R.bool((R.cmp(c.f.rand(0, 99), c.f.ai93_cfg("act_chance_idol")) < 0))))) {
        c.f.ai93_sing(R.slot($, "npc"), R.slot($, "current"));
      } else if (R.bool((R.bool(R.eq($.branch, 2, true)) || R.bool((R.bool(R.eq($.branch, 3, true)) && R.bool((R.cmp(c.f.rand(0, 99), c.f.ai93_cfg("act_chance_maid")) < 0))))))) {
        c.f.ai93_drop(R.at($.npc, "pls"), "⟦i03263⟧", "TO", 40, 1, R.at($.npc, "pid"), c.f.ai93_element($.npc));
      }
      return null;
    } finally { R.release($); }
  });
  c.declare("ai93_encounter", function rule_ai93_encounter(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["npc","data"], [0,1]);
    try {
      R.alias(R.slot($, "now"), R.slot(c.globals, "now"));
      R.alias(R.slot($, "aidata"), R.slot(c.globals, "aidata"));
      R.alias(R.slot($, "hospitals"), R.slot(c.globals, "hospitals"));
      R.alias(R.slot($, "plsinfo"), R.slot(c.globals, "plsinfo"));
      if (R.bool((R.bool((R.bool((R.bool((R.bool((R.bool((R.bool(!R.bool(c.f.ai93_enabled())) || R.bool((R.cmp(R.at($.npc, "hp"), 0) <= 0)))) || R.bool(!R.bool(!R.bool(R.lookup($.npc, "bid")))))) || R.bool(R.at($.data, "type")))) || R.bool((R.cmp(R.at($.data, "hp"), 0) <= 0)))) || R.bool(!R.eq(R.at($.npc, "pls"), R.at($.data, "pls"))))) || R.bool(!R.eq(R.at($.npc, "horizon"), R.at($.data, "horizon")))))) {
        return null;
      }
      $.branch = R.copy(c.f.ai93_branch($.npc));
      if (R.bool((R.cmp($.branch, 0) < 0))) {
        return null;
      }
      R.child(R.slot($, "npc"), "clbpara").value = R.copy(c.f.get_clbpara(R.at($.npc, "clbpara")));
      if (R.bool((R.bool((R.lookup(R.lookup($.npc, "clbpara", true), "last_react") != null)) && R.bool((R.cmp((R.num($.now) - R.num(R.at(R.at($.npc, "clbpara"), "last_react"))), c.f.ai93_cfg("react_cooldown")) < 0))))) {
        return null;
      }
      $.weights = R.list([R.list([15, 10, 25, 30, 5]), R.list([15, 15, 30, 15, 3]), R.list([20, 15, 25, 20, 5]), R.list([20, 20, 20, 20, 5]), R.list([5, 10, 10, 25, 45])]);
      $.w = R.copy(R.at($.weights, $.branch));
      $.roll = R.copy(c.f.rand(0, 99));
      $.sum = R.copy(R.at($.w, 0));
      $.strike = false;
      if (R.bool((R.cmp($.roll, $.sum) < 0))) {

      } else if (R.bool((R.cmp($.roll, R.modify(R.slot($, "sum"), "+", R.at($.w, 1))) < 0))) {
        c.f.ai93_flee_reaction(R.slot($, "npc"));
      } else if (R.bool((R.cmp($.roll, R.modify(R.slot($, "sum"), "+", R.at($.w, 2))) < 0))) {

      } else if (R.bool((R.cmp($.roll, R.modify(R.slot($, "sum"), "+", R.at($.w, 3))) < 0))) {
        c.f.ai93_stance_reaction(R.slot($, "npc"), $.branch);
      } else if (R.bool((R.cmp($.roll, R.modify(R.slot($, "sum"), "+", R.at($.w, 4))) < 0))) {
        if (R.bool((R.bool(!R.bool(c.f.in_array(R.at($.data, "pls"), $.hospitals))) && R.bool(!R.bool(c.f.is_array($.aidata)))))) {
          R.child(R.slot($, "npc"), "pose").value = 2;
          R.child(R.slot($, "npc"), "tactic").value = 1;
          $.strike = true;
          c.f.ai93_chat(R.at($.npc, "name"), "enc_strike", R.dict(["[plyr]", R.copy(R.at($.data, "name")), "[pls]", R.copy(R.at($.plsinfo, R.at($.npc, "pls")))]));
        }
      } else {
        c.f.ai93_special_reaction(R.slot($, "npc"), $.branch, R.slot($, "data"));
      }
      R.child(R.child(R.slot($, "npc"), "clbpara"), "last_react").value = R.copy($.now);
      c.f.player_save($.npc);
      if (R.bool($.strike)) {
        $.aidata = R.copy($.npc);
        R.child(R.slot($, "aidata"), "ai_first_strike").value = true;
      }
      return null;
    } finally { R.release($); }
  });
  c.declare("ai93_react", function rule_ai93_react(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["pa","pd"], [0,1]);
    try {
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      R.alias(R.slot($, "plsinfo"), R.slot(c.globals, "plsinfo"));
      if (R.bool((R.bool((R.bool(!R.eq(R.at($.pa, "type"), 93)) && R.bool(!R.eq(R.at($.pd, "type"), 93)))) || R.bool(!R.bool(c.f.ai93_enabled()))))) {
        return false;
      }
      if (R.bool((R.bool((R.bool((R.cmp(R.at($.pa, "hp"), 0) <= 0)) || R.bool((R.cmp(R.at($.pd, "hp"), 0) <= 0)))) || R.bool(!R.eq(R.at($.pa, "pls"), R.at($.pd, "pls")))))) {
        return false;
      }
      c.f.ai93_group_alert($.pd);
      if (R.bool((R.cmp(c.f.ai93_branch($.pd), 0) >= 0))) {
        R.alias(R.slot($, "npc"), R.slot($, "pd"));
        R.alias(R.slot($, "other"), R.slot($, "pa"));
      } else if (R.bool((R.cmp(c.f.ai93_branch($.pa), 0) >= 0))) {
        R.alias(R.slot($, "npc"), R.slot($, "pa"));
        R.alias(R.slot($, "other"), R.slot($, "pd"));
      } else {
        return false;
      }
      $.branch = R.copy(c.f.ai93_branch($.npc));
      if (R.bool(R.eq($.branch, 4, true))) {
        return false;
      }
      $.weights = R.list([R.list([30, 25, 30]), R.list([40, 20, 20]), R.list([20, 15, 45]), R.list([25, 25, 25])]);
      $.w = R.copy(R.at($.weights, $.branch));
      $.roll = R.copy(c.f.rand(0, 99));
      R.child(R.slot($, "npc"), "clbpara").value = R.copy(c.f.get_clbpara(R.at($.npc, "clbpara")));
      R.child(R.child(R.slot($, "npc"), "clbpara"), "resting").value = 0;
      $.nm = R.copy(c.f.htmlspecialchars(R.at($.npc, "name"), c.constant("ENT_QUOTES"), "UTF-8"));
      if (R.bool((R.cmp($.roll, R.at($.w, 0)) < 0))) {
        if (R.bool(!R.bool(c.f.ai93_flee_reaction(R.slot($, "npc"), "react_flee", R.list([R.copy(R.at($.other, "pid"))]))))) {
          return false;
        }
        R.child(R.slot($, "pa"), "action").value = R.copy((R.child(R.slot($, "pd"), "action").value = ""));
        R.child(R.slot($, "pa"), "bid").value = R.copy((R.child(R.slot($, "pd"), "bid").value = 0));
        R.remove($.pa, "coveratk_flag");
        R.remove($.pd, "coveratk_flag");
        R.modify(R.slot($, "log"), ".", (R.str((R.str("<span class=\"yellow\">") + R.str($.nm))) + R.str("⟪019152⟫</span><br>")));
        return true;
      } else if (R.bool((R.cmp($.roll, R.add(R.at($.w, 0), R.at($.w, 1))) < 0))) {
        if (R.bool(!R.bool(R.lookup($.npc, "ai93_panic_done")))) {
          R.child(R.slot($, "npc"), "ai93_panic_done").value = true;
          R.child(R.slot($, "npc"), "att").value = R.copy(c.f.max(80, c.f.round((R.num(R.at($.npc, "att")) * R.num(0.85)))));
          R.child(R.slot($, "npc"), "def").value = R.copy(c.f.max(100, c.f.round((R.num(R.at($.npc, "def")) * R.num(0.85)))));
          R.child(R.slot($, "npc"), "tactic").value = 4;
          R.modify(R.slot($, "log"), ".", (R.str((R.str("<span class=\"yellow\">") + R.str($.nm))) + R.str("⟪019153⟫</span><br>")));
        }
      } else if (R.bool((R.cmp($.roll, R.add(R.add(R.at($.w, 0), R.at($.w, 1)), R.at($.w, 2))) < 0))) {
        c.f.ai93_stance_reaction(R.slot($, "npc"), $.branch);
        R.modify(R.slot($, "log"), ".", (R.str((R.str("<span class=\"yellow\">") + R.str($.nm))) + R.str("⟪019154⟫</span><br>")));
      } else {
        c.f.ai93_chat(R.at($.npc, "name"), "react_special", R.dict(["[plyr]", R.copy(R.at($.other, "name")), "[pls]", R.copy(R.at($.plsinfo, R.at($.npc, "pls")))]));
        c.f.ai93_drop(R.at($.npc, "pls"), "⟦i03264⟧", "TO", 40, 1, R.at($.npc, "pid"), c.f.ai93_element($.npc));
      }
      return false;
      return null;
    } finally { R.release($); }
  });
  c.declare("ai93_injury", function rule_ai93_injury(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["npc","current"], [0]);
    try {
      R.alias(R.slot($, "hospitals"), R.slot(c.globals, "hospitals"));
      R.alias(R.slot($, "plsinfo"), R.slot(c.globals, "plsinfo"));
      $.branch = R.copy(c.f.ai93_branch($.npc));
      if (R.bool((R.cmp($.branch, 0) < 0))) {
        return null;
      }
      R.child(R.slot($, "npc"), "clbpara").value = R.copy(c.f.get_clbpara(R.at($.npc, "clbpara")));
      R.child(R.child(R.slot($, "npc"), "clbpara"), "resting").value = 0;
      $.roll = R.copy(c.f.rand(0, 99));
      $.weights = R.list([R.list([40, 30]), R.list([50, 20]), R.list([20, 20]), R.list([30, 40]), R.list([20, 20])]);
      $.rest = R.copy((R.bool(R.eq($.branch, 4, true)) ? (R.cmp($.roll, 80) >= 0) : (R.cmp($.roll, R.at(R.at($.weights, $.branch), 0)) < 0)));
      $.food = R.copy((R.bool(R.eq($.branch, 4, true)) ? (R.bool((R.cmp($.roll, 60) >= 0)) && R.bool((R.cmp($.roll, 80) < 0))) : (R.bool((R.cmp($.roll, R.at(R.at($.weights, $.branch), 0)) >= 0)) && R.bool((R.cmp($.roll, c.f.array_sum(R.at($.weights, $.branch))) < 0)))));
      if (R.bool($.rest)) {
        $.quiet = R.copy(c.f.array_diff(c.f.ai93_safe_plslist(), c.f.array_column(c.f.ai93_players($.current), "pls")));
        $.hospital = R.copy((R.bool(R.eq($.branch, 4, true)) ? R.record() : c.f.array_intersect($.quiet, $.hospitals)));
        $.dest = R.copy(((_v) => R.bool(_v) ? _v : $.quiet)($.hospital));
        if (R.bool(!R.bool($.dest))) {
          return null;
        }
        R.child(R.slot($, "npc"), "pls").value = R.copy(R.at($.dest, c.f.array_rand($.dest)));
        R.child(R.slot($, "npc"), "hp").value = R.copy(c.f.min(R.at($.npc, "mhp"), R.add(R.at($.npc, "hp"), c.f.round((R.num(R.at($.npc, "mhp")) * R.num(0.4))))));
        R.child(R.child(R.slot($, "npc"), "clbpara"), "resting").value = R.copy((R.bool((R.cmp(R.at($.npc, "hp"), R.at($.npc, "mhp")) < 0)) ? 1 : 0));
        c.f.ai93_chat(R.at($.npc, "name"), "injury_rest", R.dict(["[pls]", R.copy(R.at($.plsinfo, R.at($.npc, "pls")))]));
      } else if (R.bool($.food)) {
        _loop33: for (($.i = 1); R.bool(((R.cmp($.i, 6) <= 0))); R.increment(R.slot($, "i"), 1, true)) {
          c.tick();
          if (R.bool((R.bool(!R.bool(R.lookup($.npc, (R.str("itms") + R.str($.i))))) || R.bool(!R.bool(c.f.in_array(R.at($.npc, (R.str("itmk") + R.str($.i))), R.list(["HH", "HS", "HB"]))))))) {
            continue _loop33;
          }
          R.child(R.slot($, "npc"), "hp").value = R.copy(c.f.min(R.at($.npc, "mhp"), R.add(R.at($.npc, "hp"), R.at($.npc, (R.str("itme") + R.str($.i))))));
          c.f.ai93_chat(R.at($.npc, "name"), "injury_food", R.dict(["[pls]", R.copy(R.at($.plsinfo, R.at($.npc, "pls"))), "[itm]", R.copy(R.at($.npc, (R.str("itm") + R.str($.i))))]));
          const _loop34Source = R.list(["itm", "itmk", "itmsk", "itmpara"]);
          _loop34: for (const _loop34Key of R.keys(_loop34Source)) {
            c.tick();
            $.field = R.copy(_loop34Source[_loop34Key]);
            R.child(R.slot($, "npc"), (R.str($.field) + R.str($.i))).value = "";
          }
          R.child(R.slot($, "npc"), (R.str("itme") + R.str($.i))).value = R.copy((R.child(R.slot($, "npc"), (R.str("itms") + R.str($.i))).value = 0));
          return null;
        }
        c.f.ai93_chat(R.at($.npc, "name"), "injury_empty");
      } else {
        c.f.ai93_enrage(R.slot($, "npc"));
        c.f.ai93_chat(R.at($.npc, "name"), "injury_rage", R.dict(["[pls]", R.copy(R.at($.plsinfo, R.at($.npc, "pls")))]));
      }
      return null;
    } finally { R.release($); }
  });
  c.declare("ai93_sing", function rule_ai93_sing(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["npc","current"], [0,1]);
    if (_args.length <= 1) $.current = null;
    try {
      R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
      R.alias(R.slot($, "tablepre"), R.slot(c.globals, "tablepre"));
      R.alias(R.slot($, "now"), R.slot(c.globals, "now"));
      R.alias(R.slot($, "plsinfo"), R.slot(c.globals, "plsinfo"));
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      if (R.bool((R.bool((R.bool(!R.bool(c.f.ai93_enabled())) || R.bool((R.cmp(R.at($.npc, "hp"), 0) <= 0)))) || R.bool(!R.eq(c.f.ai93_branch($.npc), 1, true))))) {
        return false;
      }
      $.audience = R.copy(c.f.array_filter(c.f.ai93_players($.current), (() => {
        const _captured = R.scope();
        _captured.npc = R.copy($.npc);
        return function rule_closure_include_game_aievent_minion_func_php_689(..._args) {
          const $ = R.bindArgs(_captured, _args, ["p"]);
          return R.eq(R.at($.p, "pls"), R.at($.npc, "pls"));
          return null;
        };
      })()));
      if (R.bool(!R.bool($.audience))) {
        return false;
      }
      R.alias(R.slot($, "state"), c.f.ai93_state());
      R.child(R.slot($, "npc"), "clbpara").value = R.copy(c.f.get_clbpara(R.at($.npc, "clbpara")));
      $.chicken = (R.bool((R.bool((R.bool((R.bool(R.eq(c.f.date("w", $.now), 4)) && R.bool(R.eq(c.f.date("H", $.now), 18)))) && R.bool((R.cmp(R.at($.state, "chicken_cnt"), c.f.ai93_cfg("chicken_max")) < 0)))) && R.bool((R.bool(!R.bool((R.lookup(R.lookup($.npc, "clbpara", true), "last_chicken") != null))) || R.bool((R.cmp((R.num($.now) - R.num(R.at(R.at($.npc, "clbpara"), "last_chicken"))), c.f.ai93_cfg("chicken_cooldown")) >= 0)))))) && R.bool((R.cmp(c.f.rand(0, 99), c.f.ai93_cfg("chicken_chance")) < 0)));
      if (R.bool((R.bool(!R.bool($.chicken)) && R.bool((R.bool((R.cmp(R.at($.state, "sing_cnt"), c.f.ai93_cfg("sing_max")) >= 0)) || R.bool((R.bool((R.lookup(R.lookup($.npc, "clbpara", true), "last_sing") != null)) && R.bool((R.cmp((R.num($.now) - R.num(R.at(R.at($.npc, "clbpara"), "last_sing"))), c.f.ai93_cfg("sing_cooldown")) < 0))))))))) {
        return false;
      }
      $.song = R.copy((R.bool($.chicken) ? "⟦s00004⟧" : (R.bool(c.f.rand(0, 1)) ? "⟦s00002⟧" : "⟦s00001⟧")));
      $.field = R.copy((R.bool(R.eq($.song, "⟦s00002⟧", true)) ? "att" : "def"));
      $.ids = R.copy(c.f.array_keys($.audience));
      if (R.bool($.chicken)) {
        c.f.ai93_chat(R.at($.npc, "name"), "chicken_warning", R.dict(["[pls]", R.copy(R.at($.plsinfo, R.at($.npc, "pls")))]));
        if (R.bool((R.bool($.current) && R.bool((R.lookup($.audience, R.at($.current, "pid")) != null))))) {
          R.modify(R.slot($, "log"), ".", "<span class=\"yellow\">⟪019156⟫</span><br>");
        }
      } else {
        $.result = R.copy($.db.query((R.str(("SELECT pid,name,type,clbpara FROM " + R.str($.tablepre) + "players WHERE type=93 AND hp>0 AND pls=")) + R.str(c.f.intval(R.at($.npc, "pls"))))));
        _loop35: while (R.bool(($.row = R.copy($.db.fetch_array($.result))))) {
          c.tick();
          if (R.bool((R.cmp(c.f.ai93_branch($.row), 0) >= 0))) {
            R.child(R.slot($, "ids")).value = R.copy(R.at($.row, "pid"));
          }
        }
        R.child(R.slot($, "ids")).value = R.copy(R.at($.npc, "pid"));
      }
      const _loop36Source = c.f.array_unique($.ids);
      _loop36: for (const _loop36Key of R.keys(_loop36Source)) {
        c.tick();
        $.id = R.copy(_loop36Source[_loop36Key]);
        R.remove($, "target");
        if (R.bool(R.eq($.id, R.at($.npc, "pid")))) {
          R.alias(R.slot($, "target"), R.slot($, "npc"));
        } else if (R.bool((R.bool($.current) && R.bool(R.eq($.id, R.at($.current, "pid")))))) {
          R.alias(R.slot($, "target"), R.slot($, "current"));
        } else {
          $.target = R.copy(c.f.fetch_playerdata_by_pid($.id));
        }
        if (R.bool((R.bool((R.bool(!R.bool($.target)) || R.bool((R.cmp(R.at($.target, "hp"), 0) <= 0)))) || R.bool(!R.eq(R.at($.target, "pls"), R.at($.npc, "pls")))))) {
          continue _loop36;
        }
        if (R.bool($.chicken)) {
          R.child(R.slot($, "target"), "wep").value = "⟦i02595⟧";
          R.child(R.slot($, "target"), "wepk").value = "WC";
          R.child(R.slot($, "target"), "wepe").value = R.copy((R.child(R.slot($, "target"), "weps").value = 55));
          R.child(R.slot($, "target"), "wepsk").value = "z";
          R.child(R.slot($, "target"), "weppara").value = "";
        } else {
          R.child(R.slot($, "target"), $.field).value = R.copy(c.f.min(4294967295, R.add(R.at($.target, $.field), 30)));
        }
        c.f.player_save($.target);
      }
      R.remove($, "target");
      R.child(R.child(R.slot($, "npc"), "clbpara"), (R.bool($.chicken) ? "last_chicken" : "last_sing")).value = R.copy($.now);
      R.increment(R.child(R.slot($, "state"), (R.bool($.chicken) ? "chicken_cnt" : "sing_cnt")), 1, true);
      c.f.player_save($.npc);
      c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/song.inc.php")), $, true, false);
      c.f.song_echo_place($.song, (R.bool($.chicken) ? 10 : 60), R.at($.npc, "pls"));
      c.f.ai93_chat(R.at($.npc, "name"), (R.bool($.chicken) ? "chicken_song" : "idol_sing"), R.dict(["[song]", R.copy($.song), "[pls]", R.copy(R.at($.plsinfo, R.at($.npc, "pls")))]));
      c.f.addnews($.now, "song", R.at($.npc, "name"), R.at($.plsinfo, R.at($.npc, "pls")), $.song, (R.lookup($.npc, "nick", true) ?? 0));
      return true;
      return null;
    } finally { R.release($); }
  });
  c.declare("ai93_hitrun", function rule_ai93_hitrun(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["pa","pd"], [0,1]);
    try {
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      R.alias(R.slot($, "plsinfo"), R.slot(c.globals, "plsinfo"));
      if (R.bool((R.bool((R.bool(!R.eq(R.at($.pa, "type"), 93)) && R.bool(!R.eq(R.at($.pd, "type"), 93)))) || R.bool(!R.bool(c.f.ai93_enabled()))))) {
        return false;
      }
      if (R.bool((R.bool((R.bool((R.cmp(R.at($.pa, "hp"), 0) <= 0)) || R.bool((R.cmp(R.at($.pd, "hp"), 0) <= 0)))) || R.bool(!R.eq(R.at($.pa, "pls"), R.at($.pd, "pls")))))) {
        return false;
      }
      if (R.bool(R.eq(c.f.ai93_branch($.pa), 4, true))) {
        R.alias(R.slot($, "npc"), R.slot($, "pa"));
        R.alias(R.slot($, "other"), R.slot($, "pd"));
      } else if (R.bool(R.eq(c.f.ai93_branch($.pd), 4, true))) {
        R.alias(R.slot($, "npc"), R.slot($, "pd"));
        R.alias(R.slot($, "other"), R.slot($, "pa"));
      } else {
        return false;
      }
      c.f.ai93_group_alert($.pd);
      $.old = R.copy(c.f.intval(R.at($.npc, "pls")));
      $.safe = R.copy(c.f.array_diff(c.f.ai93_safe_plslist(), R.list([R.copy($.old)])));
      if (R.bool(!R.bool($.safe))) {
        return false;
      }
      R.child(R.slot($, "npc"), "pls").value = R.copy(R.at($.safe, c.f.array_rand($.safe)));
      R.child(R.slot($, "pa"), "action").value = R.copy((R.child(R.slot($, "pd"), "action").value = ""));
      R.child(R.slot($, "pa"), "bid").value = R.copy((R.child(R.slot($, "pd"), "bid").value = 0));
      R.remove($.pa, "coveratk_flag");
      R.remove($.pd, "coveratk_flag");
      $.inf = R.copy(c.f.ai93_element($.npc));
      $.placed = (R.bool(c.f.in_array($.inf, R.list(["i", "u", "e", "p", "w"]))) && R.bool(c.f.ai93_drop($.old, "⟦i03265⟧", "TO", 45, 1, R.at($.npc, "pid"), $.inf)));
      $.nm = R.copy(c.f.htmlspecialchars(R.at($.npc, "name"), c.constant("ENT_QUOTES"), "UTF-8"));
      R.modify(R.slot($, "log"), ".", (R.str((R.str((R.str((R.str("<span class=\"lime\">") + R.str($.nm))) + R.str("⟪019158⟫"))) + R.str((R.bool($.placed) ? "⟪019159⟫" : "⟪025707⟫")))) + R.str("⟪019160⟫</span><br>")));
      c.f.ai93_chat(R.at($.npc, "name"), "b4_hitrun", R.dict(["[plyr]", R.copy(R.at($.other, "name")), "[pls]", R.copy(R.at($.plsinfo, $.old)), "[newpls]", R.copy(R.at($.plsinfo, R.at($.npc, "pls")))]));
      return true;
      return null;
    } finally { R.release($); }
  });
  let _jump = null;
  _flow: while (true) {
    c.tick();
    if (!_jump) {
      if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
        c.exit("Access Denied");
      }
    }
    if (_jump) throw Error("Missing target "+_jump);
    break;
  }
  return 1;
}
