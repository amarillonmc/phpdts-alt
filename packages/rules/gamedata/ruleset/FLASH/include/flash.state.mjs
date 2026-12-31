import {event} from "../../../../../engine/events.mjs"
// BUFFALO · gamedata/ruleset/FLASH/include/flash.state.php · f9b507c
import * as R from "../../../../../engine/values.mjs"

export default function run(c, $) {
  c.declare("flash_state", function rule_flash_state(..._args) {
    const $ = R.bindArgs(R.scope(), _args, []);
    return R.dict([
      "csrf", R.copy(c.f.bin2hex(c.f.random_bytes(24))),
      "revision", 0,
      "deaths", 0,
      "pending", false,
      "result", "",
      "reason", "",
      "finished", 0,
      "jojo_deaths", 0,
      "jojo_missing", false,
      "fed", 0,
      "food_buff", 0,
      "stance", "attack",
      "target", 0,
      "snare", 0,
      "gate_opened", false,
      "scouted", R.record(),
      "parcel", R.record(),
      "death_places", R.record(),
      "events", R.record(),
      "erosion", 0,
      "eroded_actions", 0,
      "path", false,
      "clues", R.record(),
      "actions", 0,
      "clicks", 0,
      "stage_clicks", 0,
      "stage_max", 0,
      "last_place", 0,
      "idle_at", R.copy(R.at(c.globals, "now")),
      "scene", R.dict(["title", "⟪010075⟫", "text", "⟪010076⟫"])
    ]);
    return null;
  });
  c.declare("flash_stats", function rule_flash_stats(..._args) {
    const $ = R.bindArgs(R.scope(), _args, []);
    return R.list(["mhp", "msp", "att", "def", "lvl", "exp", "wp", "wk", "wg", "wc", "wd", "wf", "skills", "skillpoint", "ss", "mss"]);
    return null;
  });
  c.declare("flash_limit_stats", function rule_flash_limit_stats(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["p"], [0]);
    try {
      R.child(R.slot($, "p"), "lvl").value = R.copy(c.f.min(255, c.f.max(0, R.int(R.at($.p, "lvl")))));
      const _loop1Source = R.list(["exp", "skillpoint", "skills", "wp", "wk", "wg", "wc", "wd", "wf", "ss", "mss"]);
      _loop1: for (const _loop1Key of R.keys(_loop1Source)) {
        c.tick();
        $.key = R.copy(_loop1Source[_loop1Key]);
        if (R.bool((R.lookup($.p, $.key) != null))) {
          R.child(R.slot($, "p"), $.key).value = R.copy(c.f.min(65535, c.f.max(0, R.int(R.at($.p, $.key)))));
        }
      }
      return null;
    } finally { R.release($); }
  });
  c.declare("flash_baseline", function rule_flash_baseline(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["p"]);
    $.wear = R.int((R.lookup(R.lookup(R.lookup($.p, "clbpara", true), "flash", true), "erosion", true) ?? 0));
    return R.dict([
      "mhp", R.copy(c.f.max(20, (R.num(R.at(c.globals, "hplimit")) - R.num($.wear)))),
      "msp", R.copy(c.f.max(60, (R.num(R.at(c.globals, "splimit")) - R.num($.wear)))),
      "att", 100,
      "def", 100,
      "lvl", 1,
      "exp", 0,
      "wp", 50,
      "wk", 50,
      "wg", 50,
      "wc", 50,
      "wd", 50,
      "wf", 50,
      "skills", 0,
      "skillpoint", 0,
      "ss", 30,
      "mss", 30
    ]);
    return null;
  });
  c.declare("flash_snapshot", function rule_flash_snapshot(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["p"]);
    $.out = R.dict([
      "stats", R.copy(c.f.array_intersect_key($.p, c.f.array_flip(c.f.flash_stats()))),
      "club", R.int((R.lookup($.p, "club", true) ?? 0)),
      "equipment", R.record(),
      "bag", R.record(),
      "skill", R.copy((R.lookup(R.lookup($.p, "clbpara", true), "skill", true) ?? R.record())),
      "skillpara", R.copy((R.lookup(R.lookup($.p, "clbpara", true), "skillpara", true) ?? R.record()))
    ]);
    const _loop2Source = c.f.get_equip_list();
    _loop2: for (const _loop2Key of R.keys(_loop2Source)) {
      c.tick();
      $.slot = R.copy(_loop2Source[_loop2Key]);
      R.child(R.child(R.slot($, "out"), "equipment"), $.slot).value = R.copy(c.f.flash_equipment($.p, $.slot));
    }
    _loop3: for (($.i = 0); R.bool(((R.cmp($.i, 6) <= 0))); R.increment(R.slot($, "i"), 1, true)) {
      c.tick();
      if (R.bool(!R.bool(!R.bool(R.lookup($.p, (R.str("itms") + R.str($.i))))))) {
        R.child(R.child(R.slot($, "out"), "bag")).value = R.copy(c.f.flash_item_at($.p, $.i));
      }
    }
    return $.out;
    return null;
  });
  c.declare("flash_mark", function rule_flash_mark(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["p","qid","reason"], [0]);
    if (_args.length <= 2) $.reason = "";
    try {
      c.f.quest_init_state(R.child(R.slot($, "p"), "clbpara"));
      if (R.bool((R.lookup(R.lookup(R.lookup(R.lookup($.p, "clbpara", true), "quest", true), "completed", true), $.qid) != null))) {
        return false;
      }
      R.child(R.child(R.child(R.child(R.slot($, "p"), "clbpara"), "quest"), "active"), $.qid).value = R.dict(["start", R.copy(R.at(c.globals, "now"))]);
      c.f.quest_complete($.qid, R.slot($, "p"), $.reason);
      return true;
      return null;
    } finally { R.release($); }
  });
  c.declare("flash_report", function rule_flash_report(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["p","key","text"], [0]);
    if (_args.length <= 2) $.text = "";
    try {
      if (R.bool(c.f.flash_mark(R.slot($, "p"), (R.str("FL_report_") + R.str($.key)), ((_v) => R.bool(_v) ? _v : c.f.flash_report_text($.key))($.text)))) {
        c.f.flash_say("⟪010077⟫");
      }
      return null;
    } finally { R.release($); }
  });
  c.declare("flash_stage", function rule_flash_stage(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["p"], [0]);
    try {
      R.alias(R.slot($, "s"), R.child(R.child(R.slot($, "p"), "clbpara"), "flash"));
      R.child(R.slot($, "s"), "stage_max").value = R.copy(c.f.max(R.at($.s, "stage_max"), R.at($.s, "stage_clicks")));
      R.child(R.slot($, "s"), "stage_clicks").value = 0;
      return null;
    } finally { R.release($); }
  });
  c.declare("flash_die", function rule_flash_die(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["p","reason","enemy","state"], [0]);
    if (_args.length <= 2) $.enemy = null;
    if (_args.length <= 3) $.state = 10;
    try {
      R.alias(R.slot($, "s"), R.child(R.child(R.slot($, "p"), "clbpara"), "flash"));
      if (R.bool((R.bool(!R.bool(!R.bool(R.lookup($.s, "result")))) || R.bool(!R.bool(!R.bool(R.lookup($.s, "pending"))))))) {
        return null;
      }
      if (R.bool((R.cmp(R.at(c.globals, "now"), R.add(R.at(R.at(R.at(c.globals, "gamevars"), "flash"), "start"), c.f.flash_cfg("seconds"))) >= 0))) {
        c.f.flash_finish(R.slot($, "p"), "lost", "timeout");
        return null;
      }
      R.child(R.slot($, "s"), "last_place").value = R.int(R.at($.p, "pls"));
      R.child(R.child(R.slot($, "s"), "death_places"), R.at($.p, "pls")).value = R.add((R.lookup(R.lookup($.s, "death_places", true), R.at($.p, "pls"), true) ?? 0), 1);
      R.increment(R.child(R.slot($, "s"), "deaths"), 1, true);
      R.child(R.child(R.slot($, "s"), "events"), "first_step").value = true;
      $.step = R.copy(R.at(c.f.flash_cfg("ban_steps"), (R.num(R.at($.s, "deaths")) - R.num(1))));
      R.child(R.temp(c.globals), "areanum").value = R.copy(c.f.min(c.f.count(R.at(R.at(R.at(c.globals, "gamevars"), "flash"), "order")), R.add(R.at(c.globals, "areanum"), $.step)));
      R.child(R.child(R.slot($, "s"), "deaths_log"), R.at($.s, "deaths")).value = R.dict(["time", R.copy(R.at(c.globals, "now")), "place", R.copy(R.at($.p, "pls")), "reason", R.copy($.reason), "text", R.copy(c.f.flash_revival_text(R.at($.s, "deaths")))]);
      R.child(R.slot($, "p"), "hp").value = 0;
      R.child(R.slot($, "p"), "state").value = R.copy($.state);
      R.child(R.slot($, "p"), "endtime").value = R.copy((R.child(R.slot($, "p"), "deathtime").value = R.copy(R.at(c.globals, "now"))));
      R.child(R.slot($, "p"), "action").value = "";
      R.child(R.slot($, "p"), "bid").value = R.copy((R.bool($.enemy) ? R.int(R.at($.enemy, "pid")) : 0));
      if (R.bool((R.cmp(R.at($.s, "deaths"), c.f.flash_cfg("revivals")) > 0))) {
        c.f.flash_finish(R.slot($, "p"), "lost", "deaths");
        return null;
      }
      c.f.flash_report(R.slot($, "p"), "first");
      $.ename = R.str((R.lookup($.enemy, "name", true) ?? $.reason));
      if (R.bool((R.bool(!R.eq(c.objects.position($.ename, "horou"), false, true)) || R.bool(R.eq($.state, 29, true))))) {
        c.f.flash_report(R.slot($, "p"), "horou");
      } else if (R.bool(!R.eq(c.objects.position($.ename, "orihime"), false, true))) {
        c.f.flash_report(R.slot($, "p"), "orihime");
      } else if (R.bool(!R.eq(c.objects.position($.ename, "saya"), false, true))) {
        c.f.flash_report(R.slot($, "p"), "saya");
      } else if (R.bool(!R.eq(c.objects.position($.ename, "faceless"), false, true))) {
        c.f.flash_report(R.slot($, "p"), "final");
      } else if (R.bool($.state===30 || c.objects.has($.reason,"button"))) {
        c.f.flash_report(R.slot($, "p"), "button");
      }
      R.child(R.slot($, "s"), "loss").value = R.copy(c.f.flash_snapshot($.p));
      R.child(R.slot($, "s"), "pending").value = true;
      R.child(R.slot($, "s"), "path").value = false;
      c.f.flash_stage(R.slot($, "p"));
      c.f.flash_say(event("flashFallen",{cause:$.reason}));
      return null;
    } finally { R.release($); }
  });
  c.declare("flash_revive", function rule_flash_revive(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["p"], [0]);
    try {
      R.alias(R.slot($, "s"), R.child(R.child(R.slot($, "p"), "clbpara"), "flash"));
      if (R.bool((R.bool((R.bool(R.at($.s, "result")) || R.bool(!R.bool(R.at($.s, "pending"))))) || R.bool((R.cmp(R.at($.p, "hp"), 0) > 0))))) {
        throw c.create("RuntimeException", ["⟪010080⟫"]);
      }
      R.child(R.slot($, "p"), "hp").value = 1;
      R.child(R.slot($, "p"), "sp").value = 0;
      R.child(R.slot($, "p"), "pls").value = 0;
      R.child(R.slot($, "p"), "pgroup").value = 0;
      R.child(R.slot($, "p"), "inf").value = "";
      R.child(R.slot($, "p"), "state").value = 0;
      R.child(R.slot($, "p"), "action").value = "";
      R.child(R.slot($, "p"), "bid").value = 0;
      c.f.flash_set_item(R.slot($, "p"), 0);
      c.f.flash_world_reset(R.slot($, "p"));
      $.step = R.copy(R.at(c.f.flash_cfg("ban_steps"), (R.num(R.at($.s, "deaths")) - R.num(1))));
      c.f.flash_story(R.slot($,"p"),event("flashAwake",{number:$.s.deaths,step:$.step,tier:c.f.flash_tier($.p)}),c.f.flash_revival_text($.s.deaths));
      return null;
    } finally { R.release($); }
  });
  c.declare("flash_keep", function rule_flash_keep(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["p","choice"], [0]);
    try {
      R.alias(R.slot($, "s"), R.child(R.child(R.slot($, "p"), "clbpara"), "flash"));
      if (R.bool((R.bool((R.bool(!R.bool(R.at($.s, "pending"))) || R.bool((R.cmp(R.at($.p, "hp"), 0) <= 0)))) || R.bool(!R.bool(c.f.in_array($.choice, R.list(["weapon", "armor", "stats"]), true)))))) {
        throw c.create("RuntimeException", ["⟪010084⟫"]);
      }
      $.old = R.copy(R.at($.s, "loss"));
      $.lost = R.dict(["stats", R.record(), "equipment", R.record(), "bag", R.record(), "skill", R.record(), "skillpara", R.record()]);
      $.base = R.copy(c.f.flash_baseline($.p));
      if (R.bool(!R.eq($.choice, "stats", true))) {
        const _loop4Source = $.base;
        _loop4: for (const _loop4Key of R.keys(_loop4Source)) {
          c.tick();
          $.key = _loop4Key;
          $.value = R.copy(_loop4Source[_loop4Key]);
          R.child(R.child(R.slot($, "lost"), "stats"), $.key).value = R.copy(c.f.max(0, (R.num((R.lookup(R.lookup($.old, "stats", true), $.key, true) ?? $.value)) - R.num($.value))));
          R.child(R.slot($, "p"), $.key).value = R.copy($.value);
        }
        R.child(R.slot($, "lost"), "skill").value = R.copy(R.at($.old, "skill"));
        R.child(R.slot($, "lost"), "skillpara").value = R.copy(R.at($.old, "skillpara"));
        R.child(R.child(R.slot($, "p"), "clbpara"), "skill").value = R.record();
        R.child(R.child(R.slot($, "p"), "clbpara"), "skillpara").value = R.record();
        if (R.bool(!R.bool(!R.bool(R.lookup($.p, "club"))))) {
          c.include((R.str(c.constant("GAME_ROOT")) + R.str("include/game/clubslct.func.php")), $, true, true);
          c.f.changeclub(R.int(R.at($.p, "club")), R.slot($, "p"));
          c.f.updateskill(R.slot($, "p"));
        }
      }
      $.uniform = R.copy((R.bool(R.eq((R.lookup($.p, "gd", true) ?? "m"), "f", true)) ? "⟦i00009⟧" : "⟦i00007⟧"));
      const _loop5Source = R.at($.old, "equipment");
      _loop5: for (const _loop5Key of R.keys(_loop5Source)) {
        c.tick();
        $.slot = _loop5Key;
        $.item = R.copy(_loop5Source[_loop5Key]);
        $.keep = R.copy((R.bool(R.eq(c.f.strpos($.slot, "wep"), 0, true)) ? R.eq($.choice, "weapon", true) : R.eq($.choice, "armor", true)));
        if (R.bool(!R.bool($.keep))) {
          if (R.bool((R.bool((R.bool(!R.bool(!R.bool(R.lookup($.item, "itms")))) && R.bool(!R.eq(R.at($.item, "itmk"), "WN", true)))) && R.bool(!R.bool(c.f.in_array(R.at($.item, "itm"), R.list(["⟦i00007⟧", "⟦i00009⟧"]), true)))))) {
            R.child(R.child(R.slot($, "lost"), "equipment"), $.slot).value = R.copy($.item);
          }
          if (R.bool(R.eq(c.f.strpos($.slot, "wep"), 0, true))) {
            c.f.flash_set_equipment(R.slot($, "p"), $.slot, c.f.flash_item("⟦i00428⟧", "WN", 0, "∞"));
          } else if (R.bool(R.eq($.slot, "arb", true))) {
            c.f.flash_set_equipment(R.slot($, "p"), "arb", c.f.flash_item($.uniform, "DB", 30, 100));
          } else {
            c.f.flash_set_equipment(R.slot($, "p"), $.slot, R.record());
          }
        }
      }
      _loop6: for (($.i = 0); R.bool(((R.cmp($.i, 6) <= 0))); R.increment(R.slot($, "i"), 1, true)) {
        c.tick();
        c.f.flash_set_item(R.slot($, "p"), $.i);
      }
      $.slot = 1;
      const _loop7Source = R.at($.old, "bag");
      _loop7: for (const _loop7Key of R.keys(_loop7Source)) {
        c.tick();
        $.item = R.copy(_loop7Source[_loop7Key]);
        if (R.bool(!R.bool(R.lookup($.item, "itms")))) {
          continue _loop7;
        }
        $.is_key = R.copy(c.f.in_array(R.at($.item, "itm"), R.list(["⟦i01733⟧", "⟦i02602⟧", "⟦i00099⟧", "⟦i00405⟧", "⟦i00408⟧", "⟦i02604⟧", "⟦i02605⟧", "⟦i02606⟧", "⟦i01714⟧", "⟦i00710⟧", "⟦i01716⟧"]), true));
        $.category = R.copy((R.bool(R.eq(c.f.strpos(R.at($.item, "itmk"), "W"), 0, true)) ? "weapon" : (R.bool(c.f.preg_match("/^[DA]/", R.at($.item, "itmk"))) ? "armor" : "")));
        if (R.bool((R.bool((R.bool($.is_key) || R.bool((R.bool(!R.eq($.category, "", true)) && R.bool(R.eq($.category, $.choice, true)))))) && R.bool((R.cmp($.slot, 6) <= 0))))) {
          c.f.flash_set_item(R.slot($, "p"), R.increment(R.slot($, "slot"), 1, true), $.item);
        } else if (R.bool(!R.bool(c.f.in_array(R.at($.item, "itm"), R.list(["⟦i00947⟧", "⟦i01930⟧"]), true)))) {
          R.child(R.child(R.slot($, "lost"), "bag")).value = R.copy($.item);
        }
      }
      $.has_loss = (R.bool((R.bool(!R.bool(!R.bool(R.lookup($.lost, "equipment")))) || R.bool(!R.bool(!R.bool(R.lookup($.lost, "bag")))))) || R.bool((R.cmp(c.f.array_sum(R.at($.lost, "stats")), 0) > 0)));
      if ($.has_loss || R.vals($.lost.skill).some(sk=>{
      if(!c.globals.cskills?.[sk])return false
      const now=$.p.clbpara
      if(!R.vals(now.skill).includes(sk))return true
      const prior=$.lost.skillpara?.[sk]
      return R.keys(prior).some(k=>c.f.is_numeric(prior[k])&&R.num(prior[k])>R.num(now.skillpara?.[sk]?.[k]))
    })) {
        $.qid = (R.str("FL_recover_") + R.str(R.at($.s, "deaths")));
        R.child(R.child(R.child(R.child(R.slot($, "p"), "clbpara"), "quest"), "active"), $.qid).value = R.dict(["accepted", true, "progress", 0, "loss", R.copy($.lost), "death", R.copy(R.at($.s, "deaths")), "need", R.add(2, R.int(c.f.floor(R.arithmetic(R.at($.s, "deaths"), "/", 2))))]);
      }
      R.remove($.s, "loss");
      R.child(R.slot($, "s"), "pending").value = false;
      R.child(R.slot($, "p"), "hp").value = R.copy(R.at($.p, "mhp"));
      R.child(R.slot($, "p"), "sp").value = R.copy(R.at($.p, "msp"));
      R.child(R.slot($, "p"), "rage").value = 0;
      R.child(R.slot($, "p"), "money").value = R.copy(c.f.max(100, R.int(c.f.floor((R.num(R.at($.p, "money")) * R.num(.5))))));
      R.child(R.slot($, "p"), "action").value = "";
      R.child(R.slot($, "p"), "bid").value = 0;
      c.f.flash_starting_supplies(R.slot($, "p"));
      R.child(R.slot($, "s"), "idle_at").value = R.copy(R.at(c.globals, "now"));
      c.f.flash_update_quests(R.slot($, "p"));
      c.f.flash_say("⟪010085⟫");
      return null;
    } finally { R.release($); }
  });
  c.declare("flash_starting_supplies", function rule_flash_starting_supplies(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["p"], [0]);
    try {
      c.f.flash_parcel_add(R.slot($, "p"), R.list([R.copy(c.f.flash_item("⟦i00947⟧", "HH", 120, 15)), R.copy(c.f.flash_item("⟦i01930⟧", "HS", 140, 15))]));
      return null;
    } finally { R.release($); }
  });
  c.declare("flash_ready", function rule_flash_ready(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["p"]);
    return (R.bool((R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.p, "clbpara", true), "flash")))) && R.bool(!R.bool(R.lookup(R.lookup(R.lookup($.p, "clbpara", true), "flash", true), "result"))))) && R.bool(!R.bool(R.lookup(R.lookup(R.lookup($.p, "clbpara", true), "flash", true), "pending"))));
    return null;
  });
  c.declare("flash_finish", function rule_flash_finish(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["p","result","reason"], [0]);
    if (_args.length <= 2) $.reason = "";
    try {
      R.alias(R.slot($, "s"), R.child(R.child(R.slot($, "p"), "clbpara"), "flash"));
      if (R.bool(R.at($.s, "result"))) {
        return null;
      }
      R.child(R.slot($, "s"), "result").value = R.copy($.result);
      R.child(R.slot($, "s"), "reason").value = R.copy($.reason);
      R.child(R.slot($, "s"), "finished").value = R.copy(R.at(c.globals, "now"));
      R.child(R.slot($, "s"), "pending").value = false;
      R.child(R.slot($, "s"), "target").value = 0;
      R.remove($.s, "reset_world");
      $.is_bad = R.copy(c.f.in_array($.result, R.list(["lost", "escape_bad"]), true));
      R.child(R.slot($, "p"), "hp").value = R.copy((R.bool($.is_bad) ? 0 : c.f.max(1, R.at($.p, "hp"))));
      R.child(R.slot($, "p"), "state").value = R.copy((R.bool(R.eq($.result, "escape_bad", true)) ? 39 : (R.bool(R.eq($.result, "lost", true)) ? c.f.max(10, R.at($.p, "state")) : 6)));
      R.child(R.slot($, "p"), "endtime").value = R.copy(R.at(c.globals, "now"));
      R.child(R.slot($, "p"), "action").value = "";
      if (R.bool(!R.bool($.is_bad))) {
        R.child(R.slot($, "p"), "bid").value = 0;
      }
      c.f.flash_stage(R.slot($, "p"));
      ((_items8) => {
        $.title = R.copy(R.at(_items8, 0));
        $.text = R.copy(R.at(_items8, 1));
        return _items8;
      })(R.copy(c.f.flash_ending_copy($.p)));
      c.f.flash_story(R.slot($, "p"), $.title, $.text);
      if (R.bool(!R.bool($.is_bad))) {
        const _loop9Source = c.f.flash_ending_extras($.p);
        _loop9: for (const _loop9Key of R.keys(_loop9Source)) {
          c.tick();
          $.etitle = _loop9Key;
          $.etext = R.copy(_loop9Source[_loop9Key]);
          c.f.flash_say((R.str((R.str($.etitle) + R.str("："))) + R.str($.etext)));
        }
      }
      return null;
    } finally { R.release($); }
  });
  c.declare("flash_award_account", function rule_flash_award_account(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["p"]);
    try {
      R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
      R.alias(R.slot($, "gtablepre"), R.slot(c.globals, "gtablepre"));
      R.alias(R.slot($, "gamevars"), R.slot(c.globals, "gamevars"));
      if (R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.gamevars, "flash", true), "account_settled"))))) {
        return null;
      }
      $.s = R.copy((R.lookup(R.lookup($.p, "clbpara", true), "flash", true) ?? R.record()));
      $.res = R.copy((R.lookup($.s, "result", true) ?? ""));
      if (R.bool(R.eq($.res, "", true))) {
        return null;
      }
      R.child(R.child(R.slot($, "gamevars"), "flash"), "account_settled").value = 1;
      c.f.save_gameinfo();
      $.username = R.str((R.lookup($.p, "name", true) ?? ""));
      if (R.bool(R.eq($.username, "", true))) {
        return null;
      }
      $.who = (R.str((R.str("X'") + R.str(c.f.bin2hex($.username)))) + R.str("'"));
      $.won = R.copy(c.f.in_array($.res, R.list(["normal", "true", "easter"]), true));
      $.win_credits = R.copy((R.bool($.won) ? R.int((R.lookup(c.f.flash_cfg("credits_win"), $.res, true) ?? 0)) : 0));
      _loop10: for (($.retry = 0); R.bool(((R.cmp($.retry, 6) < 0))); R.increment(R.slot($, "retry"), 1, true)) {
        c.tick();
        $.q = R.copy($.db.query(("SELECT credits, credits2, validgames, wingames, achrev, nicksrev FROM " + R.str($.gtablepre) + "users WHERE username=" + R.str($.who))));
        $.u = R.copy($.db.fetch_array($.q));
        if (R.bool(!R.bool($.u))) {
          return null;
        }
        $.raw_ach = R.str((R.lookup($.u, "achrev", true) ?? ""));
        $.raw_nicks = R.str((R.lookup($.u, "nicksrev", true) ?? ""));
        $.ach = R.copy(c.f.json_decode($.raw_ach, true));
        if (R.bool(!R.bool(c.f.is_array($.ach)))) {
          $.ach = R.record();
        }
        $.titles = R.copy(c.f.json_decode($.raw_nicks, true));
        if (R.bool((R.bool((R.bool(!R.bool(c.f.is_array($.titles))) || R.bool(!R.bool(R.lookup($.titles, "nicks"))))) || R.bool(!R.bool(c.f.is_array(R.at($.titles, "nicks"))))))) {
          $.titles = R.dict(["nicks", R.list([0])]);
        }
        $.bonus_c1 = 0;
        $.bonus_c2 = R.copy($.win_credits);
        $.unlock_ach = R.record();
        if (R.bool(R.eq($.res, "normal", true))) {
          R.child(R.slot($, "unlock_ach")).value = 658;
        } else if (R.bool(R.eq($.res, "true", true))) {
          R.child(R.slot($, "unlock_ach")).value = 658;
          R.child(R.slot($, "unlock_ach")).value = 659;
        } else if (R.bool(R.eq($.res, "easter", true))) {
          R.child(R.slot($, "unlock_ach")).value = 660;
        }
        $.meta = R.dict([
          658, R.dict(["c1", 100, "c2", 30, "titles", R.list([9341])]),
          659, R.dict(["c1", 300, "c2", 80, "titles", R.list([9342, 9343])]),
          660, R.dict(["c1", 200, "c2", 77, "titles", R.list([9344])])
        ]);
        const _loop11Source = $.unlock_ach;
        _loop11: for (const _loop11Key of R.keys(_loop11Source)) {
          c.tick();
          $.aid = R.copy(_loop11Source[_loop11Key]);
          R.child(R.child(R.slot($, "ach"), $.aid), "v").value = R.add(R.int((R.lookup(R.lookup($.ach, $.aid, true), "v", true) ?? 0)), 1);
          if (R.bool((R.bool(!R.bool(R.lookup(R.lookup($.ach, $.aid, true), "l"))) || R.bool((R.cmp(R.int(R.at(R.at($.ach, $.aid), "l")), 1) < 0))))) {
            R.child(R.child(R.slot($, "ach"), $.aid), "l").value = 1;
            R.modify(R.slot($, "bonus_c1"), "+", R.at(R.at($.meta, $.aid), "c1"));
            R.modify(R.slot($, "bonus_c2"), "+", R.at(R.at($.meta, $.aid), "c2"));
          }
          const _loop12Source = R.at(R.at($.meta, $.aid), "titles");
          _loop12: for (const _loop12Key of R.keys(_loop12Source)) {
            c.tick();
            $.tid = R.copy(_loop12Source[_loop12Key]);
            if (R.bool(!R.bool(c.f.in_array($.tid, R.at($.titles, "nicks"))))) {
              R.child(R.child(R.slot($, "titles"), "nicks")).value = R.copy($.tid);
            }
          }
        }
        $.ach_hex = (R.str((R.str("X'") + R.str(c.f.bin2hex(c.f.json_encode($.ach, c.constant("JSON_UNESCAPED_UNICODE")))))) + R.str("'"));
        $.nicks_hex = (R.str((R.str("X'") + R.str(c.f.bin2hex(c.f.json_encode($.titles, c.constant("JSON_UNESCAPED_UNICODE")))))) + R.str("'"));
        $.win_inc = R.copy((R.bool($.won) ? 1 : 0));
        $.db.query((R.str((R.str((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users\n            SET credits = credits + " + R.str($.bonus_c1) + ",\n                credits2 = credits2 + " + R.str($.bonus_c2) + ",\n                validgames = validgames + 1,\n                wingames = wingames + " + R.str($.win_inc) + ",\n                achrev = " + R.str($.ach_hex) + ",\n                nicksrev = " + R.str($.nicks_hex) + "\n            WHERE username=" + R.str($.who) + "\n              AND BINARY COALESCE(achrev,'')=X'")) + R.str(c.f.bin2hex($.raw_ach)))) + R.str("'\n              AND BINARY COALESCE(nicksrev,'')=X'"))) + R.str(c.f.bin2hex($.raw_nicks)))) + R.str("'")));
        if (R.bool($.db.affected_rows())) {
          return null;
        }
      }
      return null;
    } finally { R.release($); }
  });
  c.declare("flash_tick", function rule_flash_tick(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["p"], [0]);
    try {
      c.f.flash_sync_arealist();
      if (R.bool((R.bool(!R.bool(R.lookup(R.lookup(R.lookup($.p, "clbpara", true), "flash", true), "result"))) && R.bool((R.cmp(R.at(c.globals, "now"), R.add(R.at(R.at(R.at(c.globals, "gamevars"), "flash"), "start"), c.f.flash_cfg("seconds"))) >= 0))))) {
        c.f.flash_finish(R.slot($, "p"), "lost", "timeout");
      }
      if (R.bool(!R.bool(!R.bool(R.lookup(R.lookup(R.lookup($.p, "clbpara", true), "flash", true), "reset_world"))))) {
        c.f.flash_world_reset(R.slot($, "p"));
      }
      R.alias(R.slot($, "s"), R.child(R.child(R.slot($, "p"), "clbpara"), "flash"));
      if (R.bool((R.bool((R.bool(!R.bool((R.lookup($.s, "idle_at") != null))) || R.bool(!R.bool(c.f.flash_ready($.p))))) || R.bool((R.cmp(R.at($.p, "hp"), 0) <= 0))))) {
        R.child(R.slot($, "s"), "idle_at").value = R.copy(R.at(c.globals, "now"));
      } else {
        $.ticks = R.int(c.f.floor(R.arithmetic(c.f.max(0, (R.num(R.at(c.globals, "now")) - R.num(R.at($.s, "idle_at")))), "/", c.f.flash_cfg("idle_seconds"))));
        if (R.bool($.ticks)) {
          R.child(R.slot($, "p"), "hp").value = R.copy(c.f.min(R.at($.p, "mhp"), R.add(R.at($.p, "hp"), (R.num($.ticks) * R.num(c.f.flash_cfg("idle_hp"))))));
          R.child(R.slot($, "p"), "sp").value = R.copy(c.f.min(R.at($.p, "msp"), R.add(R.at($.p, "sp"), (R.num($.ticks) * R.num(c.f.flash_cfg("idle_sp"))))));
          R.modify(R.child(R.slot($, "s"), "idle_at"), "+", (R.num($.ticks) * R.num(c.f.flash_cfg("idle_seconds"))));
        }
      }
      c.f.flash_update_quests(R.slot($, "p"));
      return null;
    } finally { R.release($); }
  });
  c.declare("flash_settle", function rule_flash_settle(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["p"], [0]);
    try {
      R.alias(R.slot($, "gamestate"), R.slot(c.globals, "gamestate"));
      c.f.flash_tick(R.slot($, "p"));
      c.f.flash_limit_stats(R.slot($, "p"));
      c.f.player_save($.p);
      c.f.save_gameinfo();
      if (R.bool(!R.bool(!R.bool(R.lookup(R.lookup(R.lookup($.p, "clbpara", true), "flash", true), "result"))))) {
        c.f.flash_award_account($.p);
        if (R.bool((R.bool((R.cmp($.gamestate, 10) >= 0)) && R.bool(c.f.function_exists("gameover"))))) {
          $.result = R.copy(R.at(R.at(R.at($.p, "clbpara"), "flash"), "result"));
          $.news_map = R.dict(["lost", "end1", "escape_bad", "end6", "normal", "end3", "true", "end5", "easter", "end7"]);
          $.winner = R.copy((R.bool(c.f.in_array($.result, R.list(["lost", "escape_bad"]), true)) ? "" : R.at($.p, "name")));
          c.f.gameover(R.at(c.globals, "now"), (R.lookup($.news_map, $.result, true) ?? "end3"), $.winner);
        }
      }
      return null;
    } finally { R.release($); }
  });
  c.declare("flash_pay", function rule_flash_pay(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["p","cost"], [0]);
    try {
      if (R.bool((R.cmp(R.at($.p, "sp"), $.cost) < 0))) {
        throw c.create("RuntimeException", ["⟪010086⟫"]);
      }
      R.child(R.child(R.child(R.slot($, "p"), "clbpara"), "flash"), "idle_at").value = R.copy(R.at(c.globals, "now"));
      R.modify(R.child(R.slot($, "p"), "sp"), "-", $.cost);
      R.modify(R.child(R.child(R.child(R.slot($, "p"), "clbpara"), "flash"), "actions"), "+", c.f.max(1, R.int(c.f.round(R.arithmetic($.cost, "/", 15)))));
      return null;
    } finally { R.release($); }
  });
  c.declare("flash_erosion", function rule_flash_erosion(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["p","search"], [0]);
    if (_args.length <= 1) $.search = false;
    try {
      R.alias(R.slot($, "s"), R.child(R.child(R.slot($, "p"), "clbpara"), "flash"));
      if (R.bool(!R.bool(c.f.in_array(R.int(R.at($.p, "pls")), c.f.flash_closed(), true)))) {
        return null;
      }
      R.modify(R.child(R.slot($, "p"), "hp"), "-", c.f.max(1, R.int(c.f.ceil((R.num(R.at($.p, "hp")) * R.num(c.f.flash_cfg("erosion_hp")))))));
      R.modify(R.child(R.slot($, "s"), "erosion"), "+", c.f.flash_cfg("erosion_max"));
      R.increment(R.child(R.slot($, "s"), "eroded_actions"), 1, true);
      R.child(R.slot($, "p"), "mhp").value = R.copy(c.f.max(20, (R.num(R.at($.p, "mhp")) - R.num(c.f.flash_cfg("erosion_max")))));
      R.child(R.slot($, "p"), "msp").value = R.copy(c.f.max(60, (R.num(R.at($.p, "msp")) - R.num(c.f.flash_cfg("erosion_max")))));
      R.child(R.slot($, "p"), "hp").value = R.copy(c.f.min(R.at($.p, "hp"), R.at($.p, "mhp")));
      R.child(R.slot($, "p"), "sp").value = R.copy(c.f.min(R.at($.p, "sp"), R.at($.p, "msp")));
      if (R.bool((R.cmp(R.at($.s, "eroded_actions"), 3) >= 0))) {
        $.inf = R.copy((R.bool(R.arithmetic(R.at($.s, "eroded_actions"), "%", 2)) ? "u" : "w"));
        if (R.bool(R.eq(c.f.strpos(R.at($.p, "inf"), $.inf), false, true))) {
          R.modify(R.child(R.slot($, "p"), "inf"), ".", $.inf);
        }
      }
      c.f.flash_say("⟪010087⟫");
      if (R.bool($.search)) {
        R.child(R.child(R.slot($, "s"), "clues"), R.at($.p, "pls")).value = R.copy(c.f.min(c.f.flash_cfg("clue_searches"), R.add((R.lookup(R.lookup($.s, "clues", true), R.at($.p, "pls"), true) ?? 0), 1)));
        $.clue = "⟪010088⟫";
        if (R.bool((R.bool(R.eq(R.at(R.at($.s, "clues"), R.at($.p, "pls")), c.f.flash_cfg("clue_searches"), true)) && R.bool(c.f.flash_mark(R.slot($, "p"), (R.str("FL_clue_") + R.str(R.at($.p, "pls"))), $.clue))))) {
          c.f.flash_story(R.slot($, "p"), "⟪010089⟫", $.clue);
        }
      }
      if (R.bool((R.cmp(R.at($.p, "hp"), 0) <= 0))) {
        c.f.flash_die(R.slot($, "p"), "⟪010090⟫");
      }
      return null;
    } finally { R.release($); }
  });
  c.declare("flash_progress_recovery", function rule_flash_progress_recovery(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["p","count"], [0]);
    if (_args.length <= 1) $.count = 1;
    try {
      c.f.quest_init_state(R.child(R.slot($, "p"), "clbpara"));
      const _loop13Source = R.at(R.at(R.at($.p, "clbpara"), "quest"), "active");
      _loop13: for (const _loop13Key of R.keys(_loop13Source)) {
        c.tick();
        $.qid = _loop13Key;
        R.alias(R.slot($, "q"), R.slot(_loop13Source, _loop13Key));
        if (R.bool((R.bool(R.eq(c.f.strpos($.qid, "FL_recover_"), 0, true)) && R.bool(!R.bool(!R.bool(R.lookup($.q, "accepted"))))))) {
          R.child(R.slot($, "q"), "progress").value = R.copy(c.f.min(R.at($.q, "need"), R.add((R.lookup($.q, "progress", true) ?? 0), $.count)));
        }
      }
      R.remove($, "q");
      return null;
    } finally { R.release($); }
  });
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  return 1;
}
