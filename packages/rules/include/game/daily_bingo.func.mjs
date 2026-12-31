import {event} from "../../../engine/events.mjs"
// BUFFALO · include/game/daily_bingo.func.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  c.declare("daily_bingo_tasks", function rule_daily_bingo_tasks(..._args) {
    const $ = R.bindArgs(R.scope(), _args, []);
    try {
      R.alias(R.slot($, "pool"), c.localStatic("daily_bingo_tasks", "pool", () => null));
      if (R.bool(!R.bool(($.pool != null)))) {
        $.pool = c.include((R.str(c.constant("GAME_ROOT")) + R.str("gamedata/cache/daily_bingo.php")), $, false, true);
      }
      return $.pool;
      return null;
    } finally { R.release($); }
  });
  c.declare("daily_bingo_achievement", function rule_daily_bingo_achievement(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["id"]);
    try {
      R.alias(R.slot($, "ach_list"), c.localStatic("daily_bingo_achievement", "ach_list", () => null));
      if (R.bool(!R.bool(($.ach_list != null)))) {
        c.include((R.str(c.constant("GAME_ROOT")) + R.str("gamedata/cache/achievement_1.php")), $, false, false);
      }
      return R.at($.ach_list, $.id);
      return null;
    } finally { R.release($); }
  });
  c.declare("daily_bingo_draw", function rule_daily_bingo_draw(..._args) {
    const $ = R.bindArgs(R.scope(), _args, []);
    $.tiers = R.record();
    const _loop1Source = c.f.daily_bingo_tasks();
    _loop1: for (const _loop1Key of R.keys(_loop1Source)) {
      c.tick();
      $.id = _loop1Key;
      $.task = R.copy(_loop1Source[_loop1Key]);
      R.child(R.child(R.slot($, "tiers"), R.at($.task, "tier"))).value = R.copy($.id);
    }
    const _loop2Source = $.tiers;
    _loop2: for (const _loop2Key of R.keys(_loop2Source)) {
      c.tick();
      $.tier = _loop2Key;
      $.unused = R.copy(_loop2Source[_loop2Key]);
      c.f.shuffle(R.child(R.slot($, "tiers"), $.tier));
    }
    $.ids = R.record();
    const _loop3Source = R.list(["⟪002036⟫", "⟪002025⟫", "⟪002028⟫", "⟪002025⟫", "⟪002036⟫", "⟪002036⟫", "⟪002036⟫", "⟪002028⟫", "⟪002025⟫"]);
    _loop3: for (const _loop3Key of R.keys(_loop3Source)) {
      c.tick();
      $.tier = R.copy(_loop3Source[_loop3Key]);
      R.child(R.slot($, "ids")).value = R.copy(c.f.array_pop(R.child(R.slot($, "tiers"), $.tier)));
    }
    $.rows = R.copy(c.f.array_chunk($.ids, 3));
    if (R.bool(c.f.rand(0, 1))) {
      $.rows = R.copy(c.f.array_reverse($.rows));
    }
    _loop4: for (($.i = R.copy(c.f.rand(0, 3))); R.bool(((R.cmp($.i, 0) > 0))); R.increment(R.slot($, "i"), -1, true)) {
      c.tick();
      $.rows = R.copy(c.f.array_reverse($.rows));
      $.rows = R.list([R.copy(c.f.array_column($.rows, 0)), R.copy(c.f.array_column($.rows, 1)), R.copy(c.f.array_column($.rows, 2))]);
    }
    return c.f.array_merge(...R.vals($.rows));
    return null;
  });
  c.declare("daily_bingo_round", function rule_daily_bingo_round(..._args) {
    const $ = R.bindArgs(R.scope(), _args, []);
    try {
      R.alias(R.slot($, "groomid"), R.slot(c.globals, "groomid"));
      R.alias(R.slot($, "gamenum"), R.slot(c.globals, "gamenum"));
      R.alias(R.slot($, "starttime"), R.slot(c.globals, "starttime"));
      return (R.str((R.str((R.str((R.str(R.int($.groomid)) + R.str(":"))) + R.str(R.int($.gamenum)))) + R.str(":"))) + R.str(R.int($.starttime)));
      return null;
    } finally { R.release($); }
  });
  c.declare("daily_bingo_view", function rule_daily_bingo_view(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["user"]);
    try {
      R.alias(R.slot($, "now"), R.slot(c.globals, "now"));
      R.alias(R.slot($, "reset_daily_cd"), R.slot(c.globals, "reset_daily_cd"));
      $.daily = R.copy((R.lookup($.user, "daily", true) ?? ""));
      $.ach = R.copy((R.lookup($.user, "achrev", true) ?? ""));
      if (R.bool(!R.bool(c.f.is_array($.daily)))) {
        $.daily = R.copy(c.f.json_decode($.daily, true));
      }
      if (R.bool(!R.bool(c.f.is_array($.ach)))) {
        $.ach = R.copy(c.f.json_decode($.ach, true));
      }
      $.st = R.int((R.lookup($.daily, "st", true) ?? 0));
      $.reset_time = R.add($.st, ($.reset_daily_cd ?? 21600));
      if (R.bool((R.bool(!R.bool($.st)) || R.bool((R.cmp($.now, $.reset_time) >= 0))))) {
        $.reset_time = 0;
      }
      $.ids = R.copy((R.lookup($.daily, "ach", true) ?? R.record()));
      if (R.bool((R.bool((R.bool(!R.bool(c.f.is_array($.ids))) || R.bool(!R.bool(c.f.in_array(c.f.count($.ids), R.list([3, 9]), true))))) || R.bool(!R.eq(c.f.count(c.f.array_unique($.ids)), c.f.count($.ids), true))))) {
        $.ids = R.record();
      }
      $.legacy = R.eq(c.f.count($.ids), 3, true);
      $.cells = R.copy(($.lines = R.record()));
      $.line_count = 0;
      $.pool = R.copy(c.f.daily_bingo_tasks());
      const _loop5Source = $.ids;
      _loop5: for (const _loop5Key of R.keys(_loop5Source)) {
        c.tick();
        $.id = R.copy(_loop5Source[_loop5Key]);
        if (R.bool((R.bool((R.bool(!R.bool(c.f.is_numeric($.id))) || R.bool(!R.bool((R.lookup($.pool, $.id) != null))))) || R.bool((R.bool($.legacy) && R.bool((R.cmp($.id, 610) > 0))))))) {
          $.cells = R.record();
          $.legacy = false;
          break _loop5;
        }
        $.cell = R.copy(R.at($.pool, $.id));
        if (R.bool($.legacy)) {
          $.old = R.copy(c.f.daily_bingo_achievement($.id));
          R.child(R.slot($, "cell"), "c1").value = R.copy(R.at(R.at($.old, "c1"), 0));
          R.child(R.slot($, "cell"), "c2").value = R.copy(R.at(R.at($.old, "c2"), 0));
        }
        R.child(R.slot($, "cell"), "done").value = !R.bool(!R.bool(R.lookup(R.lookup($.ach, $.id, true), "l")));
        R.child(R.slot($, "cell"), "progress").value = R.copy((R.bool(R.at($.cell, "done")) ? R.at($.cell, "target") : R.int((R.lookup(R.lookup($.ach, $.id, true), "v", true) ?? 0))));
        if (R.bool((R.bool((R.bool(!R.bool(R.at($.cell, "done"))) && R.bool((R.lookup(R.lookup($.ach, $.id, true), "round") != null)))) && R.bool(!R.eq(R.at(R.at($.ach, $.id), "round"), c.f.daily_bingo_round(), true))))) {
          R.child(R.slot($, "cell"), "progress").value = 0;
        }
        R.child(R.slot($, "cell"), "near").value = 0;
        R.child(R.slot($, "cells")).value = R.copy($.cell);
      }
      if (R.bool(R.eq(c.f.count($.cells), 9, true))) {
        const _loop6Source = R.list([R.list([0, 1, 2]), R.list([3, 4, 5]), R.list([6, 7, 8]), R.list([0, 3, 6]), R.list([1, 4, 7]), R.list([2, 5, 8]), R.list([0, 4, 8]), R.list([2, 4, 6])]);
        _loop6: for (const _loop6Key of R.keys(_loop6Source)) {
          c.tick();
          $.line = R.copy(_loop6Source[_loop6Key]);
          $.missing = R.record();
          const _loop7Source = $.line;
          _loop7: for (const _loop7Key of R.keys(_loop7Source)) {
            c.tick();
            $.i = R.copy(_loop7Source[_loop7Key]);
            if (R.bool(!R.bool(R.at(R.at($.cells, $.i), "done")))) {
              R.child(R.slot($, "missing")).value = R.copy($.i);
            }
          }
          R.child(R.slot($, "lines")).value = R.dict(["cells", R.copy($.line), "done", !R.bool($.missing)]);
          if (R.bool(!R.bool($.missing))) {
            R.increment(R.slot($, "line_count"), 1, true);
          } else if (R.bool(R.eq(c.f.count($.missing), 1, true))) {
            R.increment(R.child(R.child(R.slot($, "cells"), R.at($.missing, 0)), "near"), 1, true);
          }
        }
      }
      return R.compact($, ["st", "reset_time", "legacy", "cells", "lines", "line_count"]);
      return null;
    } finally { R.release($); }
  });
  c.declare("daily_bingo_read", function rule_daily_bingo_read(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["who"]);
    try {
      R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
      R.alias(R.slot($, "gtablepre"), R.slot(c.globals, "gtablepre"));
      $.result = R.copy($.db.query((R.str((R.str(("SELECT daily,achrev,nicksrev FROM " + R.str($.gtablepre) + "users WHERE username=X'")) + R.str(c.f.bin2hex($.who)))) + R.str("'"))));
      return (R.bool($.result) ? $.db.fetch_array($.result) : false);
      return null;
    } finally { R.release($); }
  });
  c.declare("daily_bingo_write", function rule_daily_bingo_write(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["who","old","ach","set"]);
    try {
      R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
      R.alias(R.slot($, "gtablepre"), R.slot(c.globals, "gtablepre"));
      $.json = R.copy(c.f.json_encode($.ach));
      if (R.bool(R.eq($.json, false, true))) {
        return false;
      }
      R.child(R.slot($, "set")).value = (R.str((R.str("achrev=X'") + R.str(c.f.bin2hex($.json)))) + R.str("'"));
      $.where = (R.str((R.str("username=X'") + R.str(c.f.bin2hex($.who)))) + R.str("'"));
      const _loop8Source = R.list(["daily", "achrev", "nicksrev"]);
      _loop8: for (const _loop8Key of R.keys(_loop8Source)) {
        c.tick();
        $.key = R.copy(_loop8Source[_loop8Key]);
        R.modify(R.slot($, "where"), ".", (R.str((R.str((" AND BINARY COALESCE(" + R.str($.key) + ",'')=X'")) + R.str(c.f.bin2hex(R.str((R.lookup($.old, $.key, true) ?? "")))))) + R.str("'")));
      }
      return (R.bool($.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET ")) + R.str(c.f.implode(",", $.set)))) + R.str((" WHERE " + R.str($.where)))))) && R.bool(R.eq($.db.affected_rows(), 1)));
      return null;
    } finally { R.release($); }
  });
  c.declare("reset_daily_achievement", function rule_reset_daily_achievement(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["who"]);
    try {
      R.alias(R.slot($, "now"), R.slot(c.globals, "now"));
      R.alias(R.slot($, "cuser"), R.slot(c.globals, "cuser"));
      if (R.bool((R.bool(!R.bool($.who)) || R.bool(!R.eq($.who, $.cuser, true))))) {
        return false;
      }
      $.lock = R.copy(c.f.roommng_acquire_create_lock());
      if (R.bool(R.eq($.lock, false, true))) {
        return false;
      }
      try {
        _loop9: for (($.retry = 0); R.bool(((R.cmp($.retry, 3) < 0))); R.increment(R.slot($, "retry"), 1, true)) {
          c.tick();
          $.old = R.copy(c.f.daily_bingo_read($.who));
          if (R.bool((R.bool(!R.bool($.old)) || R.bool(R.at(c.f.daily_bingo_view($.old), "reset_time"))))) {
            return false;
          }
          $.ach = R.copy(c.f.json_decode(((_v) => R.bool(_v) ? _v : "{}")(R.at($.old, "achrev")), true));
          if (R.bool(!R.bool(c.f.is_array($.ach)))) {
            return false;
          }
          const _loop10Source = c.f.daily_bingo_tasks();
          _loop10: for (const _loop10Key of R.keys(_loop10Source)) {
            c.tick();
            $.id = _loop10Key;
            $.task = R.copy(_loop10Source[_loop10Key]);
            R.remove($.ach, $.id);
          }
          $.daily = R.copy(c.f.json_encode(R.dict(["st", R.copy($.now), "ach", R.copy(c.f.daily_bingo_draw())])));
          if (R.bool(c.f.daily_bingo_write($.who, $.old, $.ach, R.list([(R.str((R.str("daily=X'") + R.str(c.f.bin2hex($.daily)))) + R.str("'"))])))) {
            return true;
          }
        }
        return false;
      } finally {
        c.f.roommng_release_create_lock($.lock);
      }
      return null;
    } finally { R.release($); }
  });
  c.declare("daily_bingo_progress", function rule_daily_bingo_progress(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["cell","old","value"]);
    try {
      R.alias(R.slot($, "skillinfo"), R.slot(c.globals, "skillinfo"));
      $.id = R.copy(R.at($.cell, "id"));
      if (R.bool(R.eq($.id, 607, true))) {
        if (R.bool((R.cmp($.value, 20) < 0))) {
          return $.old;
        }
        R.child(R.slot($, "old"), "v").value = 20;
      } else if (R.bool(c.f.in_array($.id, R.list([703, 714, 717, 718]), true))) {
        $.town = (R.bool(R.eq($.id, 703, true)) || R.bool(R.eq($.id, 717, true)));
        $.part = R.copy((R.bool($.town) ? R.int($.value) : (R.lookup($.skillinfo, $.value, true) ?? $.value)));
        if (R.bool(!R.bool(c.f.in_array($.part, (R.bool($.town) ? R.list([20, 12, 18, 3]) : R.list(["wp", "wk", "wg", "wc", "wd", "wf"])), true)))) {
          return $.old;
        }
        if (R.bool(!R.eq($.id, 703, true))) {
          $.round = R.copy(c.f.daily_bingo_round());
          if (R.bool(!R.eq((R.lookup($.old, "round", true) ?? ""), $.round, true))) {
            $.old = R.dict(["round", R.copy($.round)]);
          }
        }
        R.child(R.child(R.slot($, "old"), "seen"), $.part).value = 1;
        R.child(R.slot($, "old"), "v").value = R.copy(c.f.count(R.at($.old, "seen")));
      } else {
        R.child(R.slot($, "old"), "v").value = R.add((R.lookup($.old, "v", true) ?? 0), 1);
      }
      if (R.bool((R.cmp(R.at($.old, "v"), R.at($.cell, "target")) >= 0))) {
        $.old = R.dict(["v", R.copy(R.at($.cell, "target")), "l", 1]);
      }
      return $.old;
      return null;
    } finally { R.release($); }
  });
  c.declare("daily_bingo_event", function rule_daily_bingo_event(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["p","ids","value"], [0]);
    if (_args.length <= 2) $.value = null;
    try {
      R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
      R.alias(R.slot($, "gtablepre"), R.slot(c.globals, "gtablepre"));
      R.alias(R.slot($, "udata"), R.slot(c.globals, "udata"));
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      R.alias(R.slot($, "cuser"), R.slot(c.globals, "cuser"));
      if (R.bool((R.bool((R.bool((R.bool(!R.bool(R.lookup($.p, "name"))) || R.bool(!R.bool(!R.bool(R.lookup($.p, "type")))))) || R.bool(!R.bool(($.db != null && $.gtablepre != null))))) || R.bool(!R.bool(c.f.method_exists($.db, "affected_rows")))))) {
        return 0;
      }
      $.who = R.copy(c.f.ending_routes_achievement_account($.p));
      $.ids = R.asArray($.ids);
      $.board = null;
      if (R.bool((R.bool(R.eq((R.lookup($.udata, "username", true) ?? ""), $.who, true)) && R.bool(c.f.array_key_exists("daily", $.udata))))) {
        $.board = R.copy(R.at($.udata, "daily"));
        $.assigned = R.copy((R.bool($.board) ? (R.lookup(c.f.json_decode($.board, true), "ach", true) ?? R.record()) : R.record()));
        if (R.bool((R.bool(!R.bool(c.f.is_array($.assigned))) || R.bool(!R.bool(c.f.array_intersect($.ids, $.assigned)))))) {
          return 0;
        }
      }
      _loop11: for (($.retry = 0); R.bool(((R.cmp($.retry, 3) < 0))); R.increment(R.slot($, "retry"), 1, true)) {
        c.tick();
        $.user = R.copy(c.f.daily_bingo_read($.who));
        if (R.bool((R.bool(!R.bool(R.lookup($.user, "daily"))) || R.bool((R.bool(!R.eq($.board, null, true)) && R.bool(!R.eq(R.at($.user, "daily"), $.board, true))))))) {
          return 0;
        }
        $.board = R.copy(R.at($.user, "daily"));
        $.ach = R.copy(c.f.json_decode(((_v) => R.bool(_v) ? _v : "{}")(R.at($.user, "achrev")), true));
        if (R.bool(!R.bool(c.f.is_array($.ach)))) {
          return 0;
        }
        $.view = R.copy(c.f.daily_bingo_view($.user));
        if (R.bool((R.bool(!R.bool(R.at($.view, "legacy"))) && R.bool(!R.eq(c.f.count(R.at($.view, "cells")), 9, true))))) {
          return 0;
        }
        $.changed = false;
        $.c1 = R.copy(($.c2 = 0));
        $.done = R.copy(($.set = R.record()));
        const _loop12Source = R.at($.view, "cells");
        _loop12: for (const _loop12Key of R.keys(_loop12Source)) {
          c.tick();
          $.cell = R.copy(_loop12Source[_loop12Key]);
          $.id = R.copy(R.at($.cell, "id"));
          if (R.bool((R.bool(R.at($.cell, "done")) || R.bool(!R.bool(c.f.in_array($.id, $.ids, true)))))) {
            continue _loop12;
          }
          $.old = R.copy((R.lookup($.ach, $.id, true) ?? R.record()));
          $.progress = R.copy(c.f.daily_bingo_progress($.cell, $.old, $.value));
          if (R.bool(R.eq($.old, $.progress, true))) {
            continue _loop12;
          }
          R.child(R.slot($, "ach"), $.id).value = R.copy($.progress);
          $.changed = true;
          if (R.bool(!R.bool(R.lookup($.progress, "l")))) {
            continue _loop12;
          }
          R.child(R.slot($, "done")).value = R.copy(R.at($.cell, "name"));
          R.modify(R.slot($, "c1"), "+", R.at($.cell, "c1"));
          R.modify(R.slot($, "c2"), "+", R.at($.cell, "c2"));
        }
        if (R.bool(!R.bool($.changed))) {
          return 0;
        }
        if (R.bool($.done)) {
          $.lines = (R.num(R.at(c.f.daily_bingo_view(R.dict(["daily", R.copy($.board), "achrev", R.copy($.ach)])), "line_count")) - R.num(R.at($.view, "line_count")));
          $.first = (R.bool($.lines) && R.bool(!R.bool(R.at($.view, "line_count"))));
          R.modify(R.slot($, "c1"), "+", R.add((R.num($.lines) * R.num(10)), (R.bool($.first) ? 50 : 0)));
          R.modify(R.slot($, "c2"), "+", R.add((R.num($.lines) * R.num(10)), (R.bool($.first) ? 70 : 0)));
          $.gain = R.copy(c.f.wheelchair_credit_gain($.c2, $.who, $.p));
          $.total = R.add((R.lookup(R.lookup($.ach, 600, true), "v", true) ?? 0), c.f.count($.done));
          $.level = R.int((R.lookup(R.lookup($.ach, 600, true), "l", true) ?? 0));
          $.milestone = R.copy(c.f.daily_bingo_achievement(600));
          $.extra = 0;
          $.unlock = R.record();
          const _loop13Source = R.list([1, 10, 100, 1001]);
          _loop13: for (const _loop13Key of R.keys(_loop13Source)) {
            c.tick();
            $.i = _loop13Key;
            $.target = R.copy(_loop13Source[_loop13Key]);
            if (R.bool((R.bool(!R.eq($.level, $.i, true)) || R.bool((R.cmp($.total, $.target) < 0))))) {
              continue _loop13;
            }
            R.modify(R.slot($, "c1"), "+", R.at(R.at($.milestone, "c1"), $.i));
            R.modify(R.slot($, "extra"), "+", R.at(R.at($.milestone, "c2"), $.i));
            if (R.bool(R.eq($.target, 100, true))) {
              R.child(R.slot($, "unlock")).value = 118;
            }
            if (R.bool(R.eq($.target, 1001, true))) {
              R.child(R.slot($, "unlock")).value = 119;
            }
            R.increment(R.slot($, "level"), 1, true);
          }
          R.child(R.slot($, "ach"), 600).value = R.dict(["v", R.copy($.total), "l", R.copy($.level)]);
          if (R.bool($.unlock)) {
            $.titles = R.copy(c.f.json_decode(((_v) => R.bool(_v) ? _v : "{}")(R.at($.user, "nicksrev")), true));
            if (R.bool(!R.bool(c.f.is_array($.titles)))) {
              return 0;
            }
            R.child(R.slot($, "titles"), "nicks").value = R.copy(c.f.array_values(c.f.array_unique(c.f.array_merge((R.lookup($.titles, "nicks", true) ?? R.list([0])), $.unlock))));
            R.child(R.slot($, "set")).value = (R.str((R.str("nicksrev=X'") + R.str(c.f.bin2hex(c.f.json_encode($.titles))))) + R.str("'"));
          }
          if (R.bool($.extra)) {
            R.modify(R.slot($, "gain"), "+", c.f.wheelchair_credit_gain($.extra, $.who, $.p));
          }
          R.child(R.slot($, "set")).value = ("credits=credits+" + R.str($.c1));
          R.child(R.slot($, "set")).value = ("credits2=credits2+" + R.str($.gain));
        }
        if (R.bool(!R.bool(c.f.daily_bingo_write($.who, $.user, $.ach, $.set)))) {
          continue _loop11;
        }
        if (R.bool(!R.bool($.done))) {
          return 0;
        }
        $.previous = R.copy($.log);
        const tasks=R.vals($.done).reduce((first,next)=>first?event("dailyTogether",{first,next}):next,"");
      const lines=R.int($.lines);
      const award=[event("dailyDone",{tasks})];
      if(lines)award.push(lines===1?event("dailyOneLine"):event("dailyLines",{lines}));
      if($.first)award.push(event("dailyFirst"));
      award.push(event("dailyGain",{points:$.c1,qiegao:$.gain}));
      R.modify(R.slot($, "log"), ".", '<span class="lime">'+award.join(" ")+"</span><br>");
        c.f.title_reward_daily(R.slot($, "p"), c.f.count($.done));
        if (R.bool((R.bool(($.cuser != null)) && R.bool(!R.eq($.cuser, $.who, true))))) {
          R.child(R.slot($, "p"), "logsave").value = (R.str((R.lookup($.p, "logsave", true) ?? "")) + R.str(c.f.substr($.log, c.f.strlen($.previous))));
          $.log = R.copy($.previous);
        }
        return c.f.count($.done);
      }
      return 0;
      return null;
    } finally { R.release($); }
  });
  c.declare("daily_bingo_visit", function rule_daily_bingo_visit(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["p"], [0]);
    try {
      if (R.bool((R.bool((R.bool(!R.bool(R.lookup($.p, "type"))) && R.bool(!R.bool(R.lookup($.p, "pgroup"))))) && R.bool(c.f.in_array(R.int(R.at($.p, "pls")), R.list([20, 12, 18, 3]), true))))) {
        c.f.daily_bingo_event(R.slot($, "p"), 703, R.int(R.at($.p, "pls")));
      }
      return null;
    } finally { R.release($); }
  });
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  c.include((R.str("/include/game") + R.str("/title_rewards.func.php")), $, true, true);
  c.include((R.str("/include/game") + R.str("/wheelchair.func.php")), $, true, true);
  c.include((R.str("/include/game") + R.str("/achievement_routes.func.php")), $, true, true);
  return 1;
}
