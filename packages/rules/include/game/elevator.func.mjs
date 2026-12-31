// BUFFALO · include/game/elevator.func.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  c.declare("elevator_decode", function rule_elevator_decode(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["value"]);
    if (R.bool(c.f.is_array($.value))) {
      return $.value;
    }
    $.value = R.copy(c.f.json_decode(R.str($.value), true));
    return (R.bool(c.f.is_array($.value)) ? $.value : R.record());
    return null;
  });
  c.declare("elevator_html", function rule_elevator_html(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["value"]);
    return c.f.htmlspecialchars(R.str($.value), c.constant("ENT_QUOTES"), "UTF-8");
    return null;
  });
  c.declare("elevator_sql", function rule_elevator_sql(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["value"]);
    return (R.str((R.str("X'") + R.str(c.f.bin2hex(R.str($.value))))) + R.str("'"));
    return null;
  });
  c.declare("elevator_room", function rule_elevator_room(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["now"]);
    return R.dict([
      "on", true,
      "state", "idle",
      "floor", 1,
      "dir", 0,
      "route", R.record(),
      "reqs", R.record(),
      "door", "closed",
      "door_deadline", 0,
      "travel_end", 0,
      "phase", "finite",
      "endless_vote", null,
      "start_time", R.copy($.now),
      "limit", R.copy(c.f.elevator_config("limit_finite")),
      "event", null,
      "attention", 0,
      "stops", 0,
      "last_event_stop", (-R.num(2)),
      "last_event_time", 0,
      "last_stop", R.copy($.now),
      "last_tick", R.copy($.now),
      "unique_items", R.record(),
      "plan", R.record(),
      "news", R.record(),
      "joined", 0,
      "round", R.copy(c.f.bin2hex(c.f.random_bytes(12)))
    ]);
    return null;
  });
  c.declare("elevator_player_state", function rule_elevator_player_state(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["floor","now"]);
    return R.dict([
      "on", true,
      "in", false,
      "floor", R.copy($.floor),
      "budget", R.copy(c.f.elevator_budget($.floor)),
      "budget_start", R.copy($.now),
      "protected", true,
      "protect_until", R.add($.now, c.f.elevator_config("protection")),
      "board_req", null,
      "revive", 1,
      "deaths", 0,
      "result", null,
      "endless_opt", null,
      "last_seen", R.copy($.now),
      "seq", 0,
      "csrf", R.copy(c.f.bin2hex(c.f.random_bytes(16))),
      "floors", R.record(),
      "deepest", 0,
      "depth_time", 0,
      "rides", 0,
      "cats", 0,
      "attic", R.eq($.floor, 7, true),
      "fireseed", R.eq($.floor, (-R.num(8)), true),
      "endpoint", R.eq(c.f.abs($.floor), 7, true),
      "fragments", R.record(),
      "box", R.record(),
      "notes", R.record(),
      "pending", R.record()
    ]);
    return null;
  });
  c.declare("elevator_active", function rule_elevator_active(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["p"]);
    $.c = R.copy(c.f.elevator_decode((R.lookup($.p, "clbpara", true) ?? "")));
    return (R.bool((R.bool(!R.bool(R.lookup($.p, "type"))) && R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.c, "elevator", true), "on")))))) && R.bool(!R.bool(R.lookup(R.lookup($.c, "elevator", true), "result"))));
    return null;
  });
  c.declare("elevator_notice", function rule_elevator_notice(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["e","message","at"], [0]);
    try {
      R.child(R.child(R.slot($, "e"), "news")).value = R.dict(["time", R.copy($.at), "text", R.copy($.message)]);
      R.child(R.slot($, "e"), "news").value = R.copy(c.f.array_slice(R.at($.e, "news"), (-R.num(18))));
      return null;
    } finally { R.release($); }
  });
  c.declare("elevator_personal", function rule_elevator_personal(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["p","message"], [0]);
    try {
      R.child(R.child(R.child(R.child(R.slot($, "p"), "clbpara"), "elevator"), "messages")).value = R.copy($.message);
      R.child(R.child(R.child(R.slot($, "p"), "clbpara"), "elevator"), "messages").value = R.copy(c.f.array_slice(R.at(R.at(R.at($.p, "clbpara"), "elevator"), "messages"), (-R.num(10))));
      return null;
    } finally { R.release($); }
  });
  c.declare("elevator_lock", function rule_elevator_lock(..._args) {
    const $ = R.bindArgs(R.scope(), _args, []);
    try {
      R.alias(R.slot($, "plock"), R.slot(c.globals, "plock"));
      R.alias(R.slot($, "elevator_lock_handle"), R.slot(c.globals, "elevator_lock_handle"));
      if (R.bool((R.bool(c.f.is_resource($.plock)) || R.bool(c.f.is_resource($.elevator_lock_handle))))) {
        return true;
      }
      $.elevator_lock_handle = R.copy(c.f.fopen((R.str(c.constant("GAME_ROOT")) + R.str("gamedata/process.lock")), "ab"));
      if (R.bool((R.bool(!R.bool($.elevator_lock_handle)) || R.bool(!R.bool(c.f.flock($.elevator_lock_handle, c.constant("LOCK_EX"))))))) {
        if (R.bool(c.f.is_resource($.elevator_lock_handle))) {
          c.f.fclose($.elevator_lock_handle);
        }
        $.elevator_lock_handle = null;
        return false;
      }
      c.f.load_gameinfo();
      return true;
      return null;
    } finally { R.release($); }
  });
  c.declare("elevator_read_players", function rule_elevator_read_players(..._args) {
    const $ = R.bindArgs(R.scope(), _args, []);
    try {
      R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
      R.alias(R.slot($, "tablepre"), R.slot(c.globals, "tablepre"));
      $.all = R.record();
      $.q = R.copy($.db.query(("SELECT * FROM " + R.str($.tablepre) + "players WHERE type=0")));
      _loop1: while (R.bool(($.p = R.copy($.db.fetch_array($.q))))) {
        c.tick();
        const _loop2Source = R.list(["pid", "pls", "pgroup", "type"]);
        _loop2: for (const _loop2Key of R.keys(_loop2Source)) {
          c.tick();
          $.key = R.copy(_loop2Source[_loop2Key]);
          R.child(R.slot($, "p"), $.key).value = R.int(R.at($.p, $.key));
        }
        R.child(R.slot($, "p"), "clbpara").value = R.copy(c.f.elevator_decode(R.at($.p, "clbpara")));
        if (R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.p, "clbpara", true), "elevator"))))) {
          R.child(R.slot($, "all"), R.int(R.at($.p, "pid"))).value = R.copy($.p);
        }
      }
      return $.all;
      return null;
    } finally { R.release($); }
  });
  c.declare("elevator_save_players", function rule_elevator_save_players(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["players","before"]);
    try {
      R.alias(R.slot($, "validnum"), R.slot(c.globals, "validnum"));
      R.alias(R.slot($, "alivenum"), R.slot(c.globals, "alivenum"));
      R.alias(R.slot($, "deathnum"), R.slot(c.globals, "deathnum"));
      $.alivenum = 0;
      const _loop3Source = $.players;
      _loop3: for (const _loop3Key of R.keys(_loop3Source)) {
        c.tick();
        $.id = _loop3Key;
        $.p = R.copy(_loop3Source[_loop3Key]);
        if (R.bool(c.f.elevator_active($.p))) {
          R.increment(R.slot($, "alivenum"), 1, true);
        }
        if (R.bool((R.bool(!R.bool((R.lookup($.before, $.id) != null))) || R.bool(!R.eq(R.at($.before, $.id), $.p))))) {
          $.save = R.record();
          const _loop4Source = $.p;
          _loop4: for (const _loop4Key of R.keys(_loop4Source)) {
            c.tick();
            $.key = _loop4Key;
            $.value = R.copy(_loop4Source[_loop4Key]);
            R.child(R.slot($, "save"), $.key).value = R.copy($.value);
          }
          c.f.player_save($.save);
        }
      }
      $.validnum = R.copy(c.f.count($.players));
      $.deathnum = (R.num($.validnum) - R.num($.alivenum));
      return null;
    } finally { R.release($); }
  });
  c.declare("elevator_entrance", function rule_elevator_entrance(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["p","floor","at","protect"], [0]);
    if (_args.length <= 3) $.protect = false;
    try {
      R.alias(R.slot($, "s"), R.child(R.child(R.slot($, "p"), "clbpara"), "elevator"));
      if (R.bool(!R.eq(R.at($.s, "floor"), $.floor, true))) {
        R.child(R.child(R.child(R.slot($, "s"), "floors"), R.at($.s, "floor")), "budget").value = R.copy(R.at($.s, "budget"));
        R.child(R.slot($, "s"), "budget").value = R.copy((R.bool((R.lookup(R.lookup(R.lookup($.s, "floors", true), $.floor, true), "budget") != null)) ? R.at(R.at(R.at($.s, "floors"), $.floor), "budget") : c.f.elevator_budget($.floor)));
        R.child(R.slot($, "s"), "floor").value = R.copy($.floor);
      }
      R.child(R.slot($, "s"), "in").value = false;
      R.child(R.slot($, "s"), "budget_start").value = R.copy($.at);
      R.child(R.slot($, "s"), "board_req").value = null;
      R.child(R.slot($, "s"), "protected").value = R.copy($.protect);
      R.child(R.slot($, "s"), "protect_until").value = R.copy((R.bool($.protect) ? R.add($.at, c.f.elevator_config("protection")) : 0));
      R.child(R.slot($, "p"), "pls").value = R.copy(c.f.elevator_pls($.floor));
      R.child(R.slot($, "p"), "pgroup").value = 251;
      R.child(R.slot($, "p"), "action").value = "";
      R.child(R.slot($, "p"), "bid").value = 0;
      R.child(R.slot($, "p"), "state").value = 0;
      R.remove(R.at($.p, "clbpara"), "smeo");
      R.remove($.s, "watching");
      if (R.bool(R.eq($.floor, 7, true))) {
        R.child(R.slot($, "s"), "attic").value = true;
      }
      if (R.bool(R.eq($.floor, (-R.num(8)), true))) {
        R.child(R.slot($, "s"), "fireseed").value = true;
      }
      if (R.bool(R.eq(c.f.abs($.floor), 7, true))) {
        R.child(R.slot($, "s"), "endpoint").value = true;
      }
      if (R.bool((R.bool((R.bool(c.f.function_exists("elevator_quest_panel")) && R.bool(!R.bool(R.lookup(R.lookup(R.lookup($.s, "floors", true), $.floor, true), "quest_notice"))))) && R.bool(!R.eq($.floor, (-R.num(8)), true))))) {
        R.child(R.child(R.child(R.slot($, "s"), "floors"), $.floor), "quest_notice").value = true;
        c.f.elevator_personal(R.slot($, "p"), "⟪019870⟫");
      }
      c.f.elevator_trim_floor_memory(R.slot($, "s"));
      return null;
    } finally { R.release($); }
  });
  c.declare("elevator_trim_floor_memory", function rule_elevator_trim_floor_memory(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["s"], [0]);
    try {
      $.endless = R.record();
      const _loop5Source = R.at($.s, "floors");
      _loop5: for (const _loop5Key of R.keys(_loop5Source)) {
        c.tick();
        $.f = _loop5Key;
        $.v = R.copy(_loop5Source[_loop5Key]);
        if (R.bool((R.bool((R.cmp($.f, 7) > 0)) || R.bool((R.cmp($.f, (-R.num(8))) < 0))))) {
          R.child(R.slot($, "endless")).value = R.copy($.f);
        }
      }
      _loop6: while (R.bool((R.cmp(c.f.count($.endless), 8) > 0))) {
        c.tick();
        $.old = R.copy(c.f.array_shift(R.slot($, "endless")));
        if (R.bool(!R.eq(R.int($.old), R.at($.s, "floor"), true))) {
          R.remove(R.at($.s, "floors"), $.old);
        }
      }
      return null;
    } finally { R.release($); }
  });
  c.declare("elevator_board", function rule_elevator_board(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["p","e","at"], [0]);
    try {
      R.alias(R.slot($, "s"), R.child(R.child(R.slot($, "p"), "clbpara"), "elevator"));
      if (R.bool((R.bool((R.bool((R.bool((R.bool(!R.bool(c.f.elevator_active($.p))) || R.bool(R.at($.s, "in")))) || R.bool(!R.eq(R.at($.s, "floor"), R.at($.e, "floor"), true)))) || R.bool(!R.eq(R.at($.p, "pls"), c.f.elevator_pls(R.at($.s, "floor")), true)))) || R.bool(!R.eq(R.at($.e, "state"), "doors", true))))) {
        return false;
      }
      R.child(R.slot($, "s"), "in").value = true;
      R.child(R.slot($, "s"), "board_req").value = null;
      R.child(R.slot($, "s"), "protected").value = true;
      R.child(R.slot($, "s"), "budget_start").value = R.copy($.at);
      R.increment(R.child(R.slot($, "s"), "rides"), 1, true);
      R.child(R.slot($, "p"), "pls").value = 9000;
      R.child(R.slot($, "p"), "pgroup").value = 250;
      R.child(R.slot($, "p"), "action").value = "";
      R.child(R.slot($, "p"), "bid").value = 0;
      R.remove(R.at($.p, "clbpara"), "smeo");
      return true;
      return null;
    } finally { R.release($); }
  });
  c.declare("elevator_request", function rule_elevator_request(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["e","floor","via","pid","at"], [0]);
    try {
      if (R.bool((R.bool(c.f.in_array(R.at($.e, "state"), R.list(["hold", "ended"]), true)) || R.bool(!R.bool(c.f.in_array($.via, R.list(["cabin", "call"]), true)))))) {
        return false;
      }
      if (R.bool((R.bool((R.bool(!R.bool($.floor)) || R.bool((R.bool(R.eq(R.at($.e, "phase"), "finite", true)) && R.bool((R.bool((R.cmp($.floor, (-R.num(8))) < 0)) || R.bool((R.cmp($.floor, 7) > 0)))))))) || R.bool((R.cmp(c.f.abs($.floor), 100000) > 0))))) {
        return false;
      }
      const _loop7Source = R.at($.e, "route");
      _loop7: for (const _loop7Key of R.keys(_loop7Source)) {
        c.tick();
        $.r = R.copy(_loop7Source[_loop7Key]);
        if ($.r.floor===$.floor && !($.via==="call" && $.e.state==="closing" && $.e.floor===$.floor && !R.bool($.e.reqs))) {
          return true;
        }
      }
      const _loop8Source = R.at($.e, "reqs");
      _loop8: for (const _loop8Key of R.keys(_loop8Source)) {
        c.tick();
        $.i = _loop8Key;
        $.r = R.copy(_loop8Source[_loop8Key]);
        if (R.bool(R.eq(R.at($.r, "floor"), $.floor, true))) {
          if (R.bool((R.bool(R.eq($.via, "cabin", true)) && R.bool(R.eq(R.at($.r, "via"), "call", true))))) {
            R.child(R.slot($, "r"), "via").value = "cabin";
            R.child(R.slot($, "r"), "ts").value = R.copy($.at);
            R.child(R.slot($, "r"), "by").value = R.copy($.pid);
            c.f.array_splice(R.child(R.slot($, "e"), "reqs"), $.i, 1);
            R.child(R.child(R.slot($, "e"), "reqs")).value = R.copy($.r);
          }
          return true;
        }
      }
      if (R.bool((R.cmp(c.f.count(R.at($.e, "reqs")), 32) >= 0))) {
        return false;
      }
      R.child(R.child(R.slot($, "e"), "reqs")).value = R.dict(["floor", R.copy($.floor), "via", R.copy($.via), "by", R.copy($.pid), "ts", R.copy($.at)]);
      return true;
      return null;
    } finally { R.release($); }
  });
  c.declare("elevator_open", function rule_elevator_open(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["e","players","at"], [0,1]);
    try {
      R.child(R.slot($, "e"), "state").value = "doors";
      R.child(R.slot($, "e"), "door").value = "open";
      R.child(R.slot($, "e"), "door_deadline").value = R.add($.at, c.f.elevator_config("door_open"));
      const _loop9Source = $.players;
      _loop9: for (const _loop9Key of R.keys(_loop9Source)) {
        c.tick();
        R.alias(R.slot($, "p"), R.slot(_loop9Source, _loop9Key));
        if (R.bool(!R.bool(!R.bool(R.lookup(R.lookup(R.lookup($.p, "clbpara", true), "elevator", true), "board_req"))))) {
          c.f.elevator_board(R.slot($, "p"), $.e, $.at);
        }
        if (R.bool((R.bool(c.f.elevator_active($.p)) && R.bool(R.at(R.at(R.at($.p, "clbpara"), "elevator"), "in"))))) {
          if (R.bool(R.eq(R.at($.e, "floor"), 7, true))) {
            R.child(R.child(R.child(R.slot($, "p"), "clbpara"), "elevator"), "attic").value = true;
          }
          if (R.bool(R.eq(R.at($.e, "floor"), (-R.num(8)), true))) {
            R.child(R.child(R.child(R.slot($, "p"), "clbpara"), "elevator"), "fireseed").value = true;
          }
          if (R.bool(R.eq(c.f.abs(R.at($.e, "floor")), 7, true))) {
            R.child(R.child(R.child(R.slot($, "p"), "clbpara"), "elevator"), "endpoint").value = true;
          }
        }
      }
      R.remove($, "p");
      return null;
    } finally { R.release($); }
  });
  c.declare("elevator_depart", function rule_elevator_depart(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["e","players","at"], [0,1]);
    try {
      const _loop10Source = $.players;
      _loop10: for (const _loop10Key of R.keys(_loop10Source)) {
        c.tick();
        R.alias(R.slot($, "p"), R.slot(_loop10Source, _loop10Key));
        R.alias(R.slot($, "s"), R.child(R.child(R.slot($, "p"), "clbpara"), "elevator"));
        if (R.bool((R.bool((R.bool(c.f.elevator_active($.p)) && R.bool(!R.bool(R.at($.s, "in"))))) && R.bool(R.eq(R.at($.s, "floor"), R.at($.e, "floor"), true))))) {
          R.child(R.slot($, "s"), "protected").value = false;
          R.child(R.slot($, "s"), "protect_until").value = 0;
          R.child(R.slot($, "s"), "budget_start").value = R.copy($.at);
        }
      }
      R.remove($, "p");
      R.remove($, "s");
      R.child(R.slot($, "e"), "door").value = "closed";
      $.dest = R.copy(R.at(R.at(R.at($.e, "route"), 0), "floor"));
      R.child(R.slot($, "e"), "dir").value = R.copy((R.bool((R.cmp($.dest, R.at($.e, "floor")) > 0)) ? 1 : (-R.num(1))));
      $.delay = R.copy((R.bool(!R.bool(!R.bool(R.lookup($.e, "slow_buttons")))) ? 5 : 0));
      if (R.bool($.delay)) {
        R.increment(R.child(R.slot($, "e"), "slow_buttons"), -1, true);
      }
      R.child(R.slot($, "e"), "state").value = "travel";
      R.child(R.slot($, "e"), "travel_end").value = R.add(R.add(R.add($.at, (R.num(c.f.abs((R.num($.dest) - R.num(R.at($.e, "floor"))))) * R.num(c.f.elevator_config("travel_unit")))), $.delay), (R.lookup($.e, "pollution", true) ?? 0));
      R.child(R.slot($, "e"), "pollution").value = 0;
      return null;
    } finally { R.release($); }
  });
  c.declare("elevator_settle_player", function rule_elevator_settle_player(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["p","result","at","e","reason"], [0]);
    if (_args.length <= 4) $.reason = "";
    try {
      R.alias(R.slot($, "s"), R.child(R.child(R.slot($, "p"), "clbpara"), "elevator"));
      if (R.bool(!R.bool(!R.bool(R.lookup($.s, "result"))))) {
        return false;
      }
      R.child(R.slot($, "s"), "result").value = R.copy($.result);
      R.child(R.slot($, "s"), "finished_at").value = R.copy($.at);
      R.child(R.slot($, "s"), "reason").value = R.copy($.reason);
      R.child(R.slot($, "s"), "escape_floor").value = R.copy((R.bool(R.at($.s, "in")) ? R.at($.e, "floor") : R.at($.s, "floor")));
      R.child(R.slot($, "s"), "phase").value = R.copy(R.at($.e, "phase"));
      R.child(R.slot($, "s"), "solo").value = R.eq(R.at($.e, "joined"), 1, true);
      R.child(R.slot($, "s"), "in").value = false;
      R.child(R.slot($, "s"), "board_req").value = null;
      R.child(R.slot($, "s"), "protected").value = false;
      R.child(R.slot($, "p"), "hp").value = 0;
      R.child(R.slot($, "p"), "state").value = R.copy((R.bool(R.eq($.result, "escape", true)) ? 64 : 65));
      R.child(R.slot($, "p"), "endtime").value = R.copy($.at);
      R.child(R.slot($, "p"), "action").value = "";
      R.child(R.slot($, "p"), "bid").value = 0;
      R.child(R.slot($, "p"), "pls").value = 0;
      R.child(R.slot($, "p"), "pgroup").value = 0;
      return true;
      return null;
    } finally { R.release($); }
  });
  c.declare("elevator_death", function rule_elevator_death(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["p","at","e"], [0]);
    try {
      R.alias(R.slot($, "s"), R.child(R.child(R.slot($, "p"), "clbpara"), "elevator"));
      if (R.bool(!R.bool(!R.bool(R.lookup($.s, "result"))))) {
        return false;
      }
      R.increment(R.child(R.slot($, "s"), "deaths"), 1, true);
      if (R.bool((R.bool(c.f.function_exists("elevator_skill_revive")) && R.bool(c.f.elevator_skill_revive(R.slot($, "p"), $.at))))) {
        c.f.elevator_entrance(R.slot($, "p"), (R.bool(R.at($.s, "in")) ? R.at($.e, "floor") : R.at($.s, "floor")), $.at, true);
        return true;
      }
      if (R.bool((R.cmp(R.at($.s, "revive"), 0) > 0))) {
        R.increment(R.child(R.slot($, "s"), "revive"), -1, true);
        $.floor = R.copy((R.bool(R.at($.s, "in")) ? R.at($.e, "floor") : R.at($.s, "floor")));
        R.child(R.slot($, "p"), "hp").value = R.copy(c.f.max(1, R.int(c.f.ceil((R.num(R.at($.p, "mhp")) * R.num(.3))))));
        R.child(R.slot($, "p"), "inf").value = "";
        c.f.elevator_entrance(R.slot($, "p"), $.floor, $.at, true);
        c.f.elevator_personal(R.slot($, "p"), "⟪019871⟫");
        return true;
      }
      c.f.elevator_settle_player(R.slot($, "p"), "dead", $.at, $.e, "⟪019872⟫");
      return false;
      return null;
    } finally { R.release($); }
  });
  c.declare("elevator_budget_tick", function rule_elevator_budget_tick(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["p","from","to","e"], [0]);
    try {
      if (R.bool(!R.bool(c.f.elevator_active($.p)))) {
        return null;
      }
      R.alias(R.slot($, "s"), R.child(R.child(R.slot($, "p"), "clbpara"), "elevator"));
      if (R.bool(c.f.function_exists("elevator_bone_tick"))) {
        c.f.elevator_bone_tick(R.slot($, "p"), $.from, $.to, (R.bool(R.at($.s, "in")) || R.bool(R.eq(R.at($.s, "floor"), (-R.num(8)), true))));
      }
      if (R.bool((R.bool(R.at($.s, "in")) || R.bool(R.eq(R.at($.s, "floor"), (-R.num(8)), true))))) {
        R.child(R.slot($, "s"), "budget_start").value = R.copy($.to);
        return null;
      }
      $.until = R.copy(c.f.min($.to, R.add(R.at($.s, "last_seen"), c.f.elevator_config("presence"))));
      $.from = R.copy(c.f.max($.from, R.at($.s, "budget_start")));
      if (R.bool(R.at($.s, "protected"))) {
        if (R.bool(!R.bool(!R.bool(R.lookup($.s, "board_req"))))) {
          R.child(R.slot($, "s"), "budget_start").value = R.copy($.to);
          return null;
        }
        $.from = R.copy(c.f.max($.from, R.at($.s, "protect_until")));
        if (R.bool((R.cmp($.to, R.at($.s, "protect_until")) >= 0))) {
          R.child(R.slot($, "s"), "protected").value = false;
        }
      }
      $.rate = 1;
      if (R.bool((R.bool(c.f.function_exists("elevator_curse_level")) && R.bool((R.cmp(($.erosion = R.copy(c.f.elevator_curse_level($.p, "erosion"))), 0) > 0))))) {
        R.modify(R.slot($, "rate"), "*", R.add(1, (R.num(R.arithmetic(c.f.elevator_config("curse_erosion_rate"), "/", 100)) * R.num($.erosion))));
      }
      if (R.bool((R.bool((R.bool(c.f.function_exists("elevator_has_skill")) && R.bool(c.f.elevator_has_skill($.p, 738)))) && R.bool(R.eq((R.lookup(R.lookup(R.lookup(R.lookup($.p, "clbpara", true), "skillpara", true), "el_738", true), "gear", true) ?? 2), 3, true))))) {
        R.modify(R.slot($, "rate"), "*", c.f.elevator_skill_value(738, "budget"));
      }
      $.rate = R.copy(c.f.max(.001, $.rate));
      $.spent = (R.num(c.f.max(0, (R.num($.until) - R.num($.from)))) * R.num($.rate));
      $.excess = R.arithmetic(c.f.max(0, (R.num($.spent) - R.num(R.at($.s, "budget")))), "/", $.rate);
      R.child(R.slot($, "s"), "budget").value = R.copy(c.f.max(0, (R.num(R.at($.s, "budget")) - R.num($.spent))));
      R.child(R.slot($, "s"), "budget_start").value = R.copy($.to);
      if (R.bool($.excess)) {
        $.damage = R.add((R.num($.excess) * R.num(c.f.elevator_config("erosion"))), (R.lookup($.s, "erosion_fraction", true) ?? 0));
        $.whole = R.int(c.f.floor(R.add($.damage, 0.000001)));
        R.child(R.slot($, "s"), "erosion_fraction").value = R.copy(c.f.max(0, (R.num($.damage) - R.num($.whole))));
        R.child(R.slot($, "p"), "hp").value = R.copy(c.f.max(0, (R.num(R.at($.p, "hp")) - R.num($.whole))));
        if (R.bool(!R.bool(R.at($.p, "hp")))) {
          c.f.elevator_death(R.slot($, "p"), $.until, $.e);
        }
      }
      return null;
    } finally { R.release($); }
  });
  c.declare("elevator_vote_finish", function rule_elevator_vote_finish(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["e","players","at"], [0,1]);
    try {
      $.vote = R.copy(R.at($.e, "endless_vote"));
      $.yes = R.record();
      const _loop11Source = $.players;
      _loop11: for (const _loop11Key of R.keys(_loop11Source)) {
        c.tick();
        $.id = _loop11Key;
        $.p = R.copy(_loop11Source[_loop11Key]);
        if (R.bool((R.bool(c.f.elevator_active($.p)) && R.bool(R.eq((R.lookup(R.lookup($.vote, "opts", true), $.id, true) ?? 0), 1, true))))) {
          R.child(R.slot($, "yes")).value = R.copy($.id);
        }
      }
      const _loop12Source = $.players;
      _loop12: for (const _loop12Key of R.keys(_loop12Source)) {
        c.tick();
        $.id = _loop12Key;
        R.alias(R.slot($, "p"), R.slot(_loop12Source, _loop12Key));
        if (R.bool((R.bool(c.f.elevator_active($.p)) && R.bool(!R.bool(c.f.in_array($.id, $.yes, true)))))) {
          c.f.elevator_settle_player(R.slot($, "p"), "escape", $.at, $.e, "⟪019873⟫");
          R.child(R.child(R.child(R.slot($, "p"), "clbpara"), "elevator"), "vote_escape").value = true;
        }
      }
      R.remove($, "p");
      if (R.bool($.yes)) {
        R.child(R.slot($, "e"), "phase").value = "endless";
        R.child(R.slot($, "e"), "limit").value = R.copy(c.f.elevator_config("limit_endless"));
        R.child(R.slot($, "e"), "endless_dir").value = R.copy(R.at($.vote, "dir"));
        const _loop13Source = $.yes;
        _loop13: for (const _loop13Key of R.keys(_loop13Source)) {
          c.tick();
          $.id = R.copy(_loop13Source[_loop13Key]);
          R.child(R.child(R.child(R.child(R.slot($, "players"), $.id), "clbpara"), "elevator"), "endless").value = true;
          R.child(R.child(R.child(R.child(R.slot($, "players"), $.id), "clbpara"), "elevator"), "curses").value = R.dict(["903", 0, "904", 0, "906", 0, "erosion", 0]);
          R.child(R.child(R.child(R.child(R.slot($, "players"), $.id), "clbpara"), "elevator"), "curse_depth").value = 0;
          R.child(R.child(R.child(R.child(R.slot($, "players"), $.id), "clbpara"), "elevator"), "curse_claimed").value = 0;
          if (R.bool(!R.bool(!R.bool(R.lookup($.vote, "fireseed"))))) {
            R.child(R.child(R.child(R.child(R.slot($, "players"), $.id), "clbpara"), "elevator"), "refused").value = true;
          }
        }
        c.f.elevator_notice(R.slot($, "e"), "⟪019874⟫", $.at);
      }
      R.child(R.slot($, "e"), "endless_vote").value = null;
      return null;
    } finally { R.release($); }
  });
  c.declare("elevator_tick", function rule_elevator_tick(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["e","players","now"], [0,1]);
    try {
      if (R.bool((R.bool(!R.bool($.e)) || R.bool(R.eq(R.at($.e, "state"), "ended", true))))) {
        return null;
      }
      $.cursor = R.copy(R.at($.e, "last_tick"));
      _loop14: for (($.steps = 0); R.bool(((R.cmp($.steps, 512) < 0))); R.increment(R.slot($, "steps"), 1, true)) {
        c.tick();
        $.next = R.copy($.now);
        if (R.bool(c.f.in_array(R.at($.e, "state"), R.list(["doors", "closing"]), true))) {
          $.next = R.copy(c.f.min($.next, R.at($.e, "door_deadline")));
        }
        if (R.bool(R.eq(R.at($.e, "state"), "travel", true))) {
          $.next = R.copy(c.f.min($.next, R.at($.e, "travel_end")));
        }
        if (R.bool((R.bool(R.eq(R.at($.e, "state"), "hold", true)) && R.bool(!R.bool(!R.bool(R.lookup($.e, "event"))))))) {
          $.next = R.copy(c.f.min($.next, R.at(R.at($.e, "event"), "deadline")));
        }
        if (R.bool(R.at($.e, "endless_vote"))) {
          $.next = R.copy(c.f.min($.next, R.at(R.at($.e, "endless_vote"), "deadline")));
        }
        $.next = R.copy(c.f.max($.cursor, c.f.min($.next, R.add(R.at($.e, "start_time"), R.at($.e, "limit")))));
        const _loop15Source = $.players;
        _loop15: for (const _loop15Key of R.keys(_loop15Source)) {
          c.tick();
          R.alias(R.slot($, "p"), R.slot(_loop15Source, _loop15Key));
          c.f.elevator_budget_tick(R.slot($, "p"), $.cursor, $.next, $.e);
        }
        R.remove($, "p");
        $.cursor = R.copy($.next);
        if (R.bool((R.bool(R.at($.e, "endless_vote")) && R.bool((R.cmp($.cursor, R.at(R.at($.e, "endless_vote"), "deadline")) >= 0))))) {
          c.f.elevator_vote_finish(R.slot($, "e"), R.slot($, "players"), $.cursor);
        }
        if (R.bool((R.cmp($.cursor, R.add(R.at($.e, "start_time"), R.at($.e, "limit"))) >= 0))) {
          const _loop16Source = $.players;
          _loop16: for (const _loop16Key of R.keys(_loop16Source)) {
            c.tick();
            R.alias(R.slot($, "p"), R.slot(_loop16Source, _loop16Key));
            if (R.bool(c.f.elevator_active($.p))) {
              c.f.elevator_settle_player(R.slot($, "p"), "dead", $.cursor, $.e, "⟪019875⟫");
            }
          }
          R.remove($, "p");
          R.child(R.slot($, "e"), "state").value = "ended";
          break _loop14;
        }
        if (R.bool((R.bool(R.eq(R.at($.e, "state"), "travel", true)) && R.bool((R.cmp($.cursor, R.at($.e, "travel_end")) >= 0))))) {
          R.child(R.slot($, "e"), "floor").value = R.copy(R.at(R.at(R.at($.e, "route"), 0), "floor"));
          R.child(R.child(R.child(R.slot($, "e"), "route"), 0), "arrived").value = true;
          R.increment(R.child(R.slot($, "e"), "stops"), 1, true);
          R.child(R.slot($, "e"), "last_stop").value = R.copy($.cursor);
          R.increment(R.child(R.slot($, "e"), "attention"), 1, true);
          if (R.bool(c.f.function_exists("elevator_materialize_floor"))) {
            c.f.elevator_materialize_floor(R.slot($, "e"), R.at($.e, "floor"), $.cursor);
          }
          if (R.bool(c.f.function_exists("elevator_endless_step"))) {
            c.f.elevator_endless_step(R.slot($, "e"), R.slot($, "players"), $.cursor);
          }
          if (R.bool(c.f.function_exists("elevator_supply_delivery"))) {
            c.f.elevator_supply_delivery(R.slot($, "e"), R.at($.e, "floor"), $.cursor);
          }
          $.intrusion = (R.bool(c.f.function_exists("elevator_intrusion_arbiter")) && R.bool(c.f.elevator_intrusion_arbiter(R.slot($, "e"), R.slot($, "players"), $.cursor)));
          if (R.bool(!R.bool($.intrusion))) {
            c.f.elevator_open(R.slot($, "e"), R.slot($, "players"), $.cursor);
          }
        } else if (R.bool((R.bool(R.eq(R.at($.e, "state"), "doors", true)) && R.bool((R.cmp($.cursor, R.at($.e, "door_deadline")) >= 0))))) {
          R.child(R.slot($, "e"), "state").value = "closing";
          R.child(R.slot($, "e"), "door").value = "closing";
          R.child(R.slot($, "e"), "door_deadline").value = R.add($.cursor, c.f.elevator_config("door_close"));
        } else if (R.bool((R.bool(R.eq(R.at($.e, "state"), "closing", true)) && R.bool((R.cmp($.cursor, R.at($.e, "door_deadline")) >= 0))))) {
          if (R.bool((R.bool(!R.bool(!R.bool(R.lookup($.e, "route")))) && R.bool(!R.eq(R.at(R.at(R.at($.e, "route"), 0), "floor"), R.at($.e, "floor"), true))))) {
            c.f.elevator_depart(R.slot($, "e"), R.slot($, "players"), $.cursor);
          } else {
            R.child(R.slot($, "e"), "route").value = R.record();
            R.child(R.slot($, "e"), "state").value = "idle";
            R.child(R.slot($, "e"), "door").value = "closed";
          }
        } else if (R.bool((R.bool(R.eq(R.at($.e, "state"), "hold", true)) && R.bool((R.cmp($.cursor, R.at(R.at($.e, "event"), "deadline")) >= 0))))) {
          c.f.elevator_intrusion_tick(R.slot($, "e"), R.slot($, "players"), $.cursor);
        }
        if (R.bool((R.bool((R.bool(R.eq(R.at($.e, "state"), "idle", true)) && R.bool(!R.bool(R.at($.e, "route"))))) && R.bool(R.at($.e, "reqs"))))) {
          $.chosen = 0;
          const _loop17Source = R.at($.e, "reqs");
          _loop17: for (const _loop17Key of R.keys(_loop17Source)) {
            c.tick();
            $.i = _loop17Key;
            $.r = R.copy(_loop17Source[_loop17Key]);
            if (R.bool(R.eq(R.at($.r, "via"), "cabin", true))) {
              $.chosen = R.copy($.i);
              break _loop17;
            }
          }
          R.child(R.slot($, "e"), "route").value = R.list([R.copy(R.at(R.at($.e, "reqs"), $.chosen))]);
          c.f.array_splice(R.child(R.slot($, "e"), "reqs"), $.chosen, 1);
          if (R.bool(R.eq(R.at(R.at(R.at($.e, "route"), 0), "floor"), R.at($.e, "floor"), true))) {
            R.child(R.child(R.child(R.slot($, "e"), "route"), 0), "arrived").value = true;
            c.f.elevator_open(R.slot($, "e"), R.slot($, "players"), $.cursor);
          } else {
            c.f.elevator_open(R.slot($, "e"), R.slot($, "players"), $.cursor);
          }
        }
        if (R.bool((R.bool(R.eq(R.at($.e, "state"), "idle", true)) && R.bool((R.cmp($.cursor, R.add((R.lookup($.e, "idle_checked", true) ?? R.at($.e, "start_time")), 30)) >= 0))))) {
          R.child(R.slot($, "e"), "idle_checked").value = R.copy($.cursor);
          if (R.bool(c.f.function_exists("elevator_intrusion_arbiter"))) {
            c.f.elevator_intrusion_arbiter(R.slot($, "e"), R.slot($, "players"), $.cursor);
          }
        }
        $.active = 0;
        const _loop18Source = $.players;
        _loop18: for (const _loop18Key of R.keys(_loop18Source)) {
          c.tick();
          $.p = R.copy(_loop18Source[_loop18Key]);
          if (R.bool(c.f.elevator_active($.p))) {
            R.increment(R.slot($, "active"), 1, true);
          }
        }
        if (R.bool((R.bool($.players) && R.bool(!R.bool($.active))))) {
          R.child(R.slot($, "e"), "state").value = "ended";
          break _loop14;
        }
        if (R.bool((R.cmp($.cursor, $.now) >= 0))) {
          break _loop14;
        }
      }
      R.child(R.slot($, "e"), "last_tick").value = R.copy($.cursor);
      const _loop19Source = $.players;
      _loop19: for (const _loop19Key of R.keys(_loop19Source)) {
        c.tick();
        R.alias(R.slot($, "p"), R.slot(_loop19Source, _loop19Key));
        $.s = R.copy(R.at(R.at($.p, "clbpara"), "elevator"));
        if (R.bool(c.f.function_exists("elevator_quest_sync"))) {
          c.f.elevator_quest_sync(R.slot($, "p"), $.e);
        }
        if (R.bool((R.bool(!R.bool(!R.bool(R.lookup($.s, "trade")))) && R.bool((R.bool((R.bool((R.bool(!R.bool(R.at($.s, "in"))) || R.bool(R.eq(R.at($.e, "state"), "hold", true)))) || R.bool((R.cmp(R.at(R.at($.s, "trade"), "until"), $.now) <= 0)))) || R.bool(!R.bool(c.f.elevator_active($.p)))))))) {
          c.f.elevator_trade_cancel(R.slot($, "p"));
        }
      }
      R.remove($, "p");
      return null;
    } finally { R.release($); }
  });
  c.declare("elevator_request_tick", function rule_elevator_request_tick(..._args) {
    const $ = R.bindArgs(R.scope(), _args, []);
    try {
      R.alias(R.slot($, "gamevars"), R.slot(c.globals, "gamevars"));
      R.alias(R.slot($, "now"), R.slot(c.globals, "now"));
      R.alias(R.slot($, "gamestate"), R.slot(c.globals, "gamestate"));
      if (R.bool((R.bool(!R.bool(R.lookup($.gamevars, "elevator"))) || R.bool((R.cmp($.gamestate, 20) < 0))))) {
        return null;
      }
      $.players = R.copy(c.f.elevator_read_players());
      $.before = R.copy($.players);
      c.f.elevator_tick(R.child(R.slot($, "gamevars"), "elevator"), R.slot($, "players"), $.now);
      c.f.elevator_save_players($.players, $.before);
      const _loop20Source = $.players;
      _loop20: for (const _loop20Key of R.keys(_loop20Source)) {
        c.tick();
        $.p = R.copy(_loop20Source[_loop20Key]);
        if (R.bool(!R.bool(!R.bool(R.lookup(R.lookup(R.lookup($.p, "clbpara", true), "elevator", true), "result"))))) {
          c.f.elevator_record_result($.p);
        }
      }
      c.f.elevator_refresh_maps();
      c.f.save_gameinfo();
      if (R.bool((R.bool(R.eq(R.at(R.at($.gamevars, "elevator"), "state"), "ended", true)) && R.bool((R.cmp($.gamestate, 0) > 0))))) {
        c.f.gameover($.now, "end8", "");
      }
      return null;
    } finally { R.release($); }
  });
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  c.include((R.str(c.constant("GAME_ROOT")) + R.str("gamedata/ruleset/ELEVATOR/include/elevator.config.php")), $, true, true);
  return 1;
}
