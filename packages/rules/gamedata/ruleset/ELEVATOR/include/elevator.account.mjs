// BUFFALO · gamedata/ruleset/ELEVATOR/include/elevator.account.php · f9b507c
import * as R from "../../../../../engine/values.mjs"

export default function run(c, $) {
  c.declare("elevator_reward", function rule_elevator_reward(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["s"]);
    if (R.bool(R.eq((R.lookup($.s, "result", true) ?? ""), "quit", true))) {
      return 2;
    }
    if (R.bool(!R.bool(!R.bool(R.lookup($.s, "vote_escape"))))) {
      return 10;
    }
    if (R.bool(R.eq((R.lookup($.s, "phase", true) ?? "finite"), "endless", true))) {
      return c.f.min(30, R.add(8, c.f.max(0, (R.num(R.int(R.at($.s, "deepest"))) - R.num(8)))));
    }
    if (R.bool(R.eq(R.at($.s, "result"), "escape", true))) {
      $.f = R.copy(c.f.abs(R.int(R.at($.s, "escape_floor"))));
      $.reward = R.copy((R.bool((R.cmp($.f, 7) >= 0)) ? 12 : (R.bool((R.cmp($.f, 5) >= 0)) ? 8 : 5)));
      return R.add($.reward, (R.bool((R.bool(!R.bool(!R.bool(R.lookup($.s, "solo")))) && R.bool(R.eq($.f, 7, true)))) ? 3 : 0));
    }
    return R.add(2, c.f.max(0, (R.num(R.int(R.at($.s, "deepest"))) - R.num(1))));
    return null;
  });
  c.declare("elevator_record_result", function rule_elevator_record_result(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["p"]);
    try {
      R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
      R.alias(R.slot($, "gtablepre"), R.slot(c.globals, "gtablepre"));
      R.alias(R.slot($, "groomid"), R.slot(c.globals, "groomid"));
      R.alias(R.slot($, "gamevars"), R.slot(c.globals, "gamevars"));
      $.s = R.copy(R.at(R.at($.p, "clbpara"), "elevator"));
      if (R.bool(!R.bool(R.lookup($.s, "result")))) {
        return null;
      }
      $.round = R.copy(c.f.elevator_sql(R.at(R.at($.gamevars, "elevator"), "round")));
      $.user = R.copy(c.f.elevator_sql(R.at($.p, "name")));
      $.reward = R.copy(c.f.elevator_reward($.s));
      $.details = R.dict([
        "rides", R.copy(R.at($.s, "rides")),
        "cats", R.copy(R.at($.s, "cats")),
        "attic", !R.bool(!R.bool(R.lookup($.s, "attic"))),
        "fireseed", !R.bool(!R.bool(R.lookup($.s, "fireseed"))),
        "endless", !R.bool(!R.bool(R.lookup($.s, "endless"))),
        "perfect", !R.bool(!R.bool(R.lookup($.s, "perfect_riddle"))),
        "fragments", R.copy(c.f.count(R.at($.s, "fragments"))),
        "refused", !R.bool(!R.bool(R.lookup($.s, "refused"))),
        "endpoint", !R.bool(!R.bool(R.lookup($.s, "endpoint"))),
        "up", R.copy((R.lookup($.s, "up_depth", true) ?? 0)),
        "down", R.copy((R.lookup($.s, "down_depth", true) ?? 0)),
        "floor", R.copy(R.at($.s, "escape_floor"))
      ]);
      $.json = R.copy(c.f.elevator_sql(c.f.json_encode($.details, c.constant("JSON_UNESCAPED_UNICODE"))));
      $.result = R.copy(c.f.elevator_sql(R.at($.s, "result")));
      $.phase = R.copy(c.f.elevator_sql(R.at($.s, "phase")));
      $.dir = R.int((R.lookup(R.lookup($.gamevars, "elevator", true), "endless_dir", true) ?? 0));
      $.db.query((R.str((R.str((R.str((R.str((R.str((R.str((R.str((R.str(("INSERT IGNORE INTO " + R.str($.gtablepre) + "elevator_results (round_id,username,roomid,result,phase,direction,depth,depth_time,finished_at,reward,details)\n        VALUES (" + R.str($.round) + "," + R.str($.user) + ",")) + R.str(R.int($.groomid)))) + R.str(("," + R.str($.result) + "," + R.str($.phase) + "," + R.str($.dir) + ",")))) + R.str(R.int(R.at($.s, "deepest"))))) + R.str(","))) + R.str(R.int(R.at($.s, "depth_time"))))) + R.str(","))) + R.str(R.int(R.at($.s, "finished_at"))))) + R.str(("," + R.str($.reward) + "," + R.str($.json) + ")"))));
      $.q = R.copy($.db.query(("SELECT * FROM " + R.str($.gtablepre) + "elevator_results WHERE round_id=" + R.str($.round) + " AND username=" + R.str($.user))));
      $.record = R.copy($.db.fetch_array($.q));
      if (R.bool((R.bool(!R.bool($.record)) || R.bool(R.at($.record, "paid"))))) {
        return null;
      }
      $.q = R.copy($.db.query(("SELECT achrev,nicksrev FROM " + R.str($.gtablepre) + "users WHERE username=" + R.str($.user))));
      $.account = R.copy($.db.fetch_array($.q));
      if (R.bool(!R.bool($.account))) {
        return null;
      }
      $.ach = R.copy(c.f.elevator_decode(R.at($.account, "achrev")));
      $.titles = R.copy(c.f.elevator_decode(R.at($.account, "nicksrev")));
      if (R.bool(!R.bool(R.lookup($.titles, "nicks")))) {
        R.child(R.slot($, "titles"), "nicks").value = R.list([0]);
      }
      $.totals = R.dict(["games", 0, "rides", 0, "cats", 0, "up", 0, "down", 0, "depth", 0]);
      $.q = R.copy($.db.query(("SELECT depth,details FROM " + R.str($.gtablepre) + "elevator_results WHERE username=" + R.str($.user))));
      _loop1: while (R.bool(($.r = R.copy($.db.fetch_array($.q))))) {
        c.tick();
        $.d = R.copy(c.f.elevator_decode(R.at($.r, "details")));
        R.increment(R.child(R.slot($, "totals"), "games"), 1, true);
        R.modify(R.child(R.slot($, "totals"), "rides"), "+", (R.lookup($.d, "rides", true) ?? 0));
        R.modify(R.child(R.slot($, "totals"), "cats"), "+", (R.lookup($.d, "cats", true) ?? 0));
        const _loop2Source = R.list(["attic", "fireseed", "endless", "perfect", "fragments", "refused", "endpoint", "up", "down"]);
        _loop2: for (const _loop2Key of R.keys(_loop2Source)) {
          c.tick();
          $.key = R.copy(_loop2Source[_loop2Key]);
          R.child(R.slot($, "totals"), $.key).value = R.copy(c.f.max((R.lookup($.totals, $.key, true) ?? 0), (R.lookup($.d, $.key, true) ?? 0)));
        }
        R.child(R.slot($, "totals"), "depth").value = R.copy(c.f.max(R.at($.totals, "depth"), R.int(R.at($.r, "depth"))));
      }
      $.values = R.list([
        R.copy(R.at($.totals, "games")),
        R.copy(R.at($.totals, "attic")),
        R.copy(R.at($.totals, "fireseed")),
        R.copy(R.at($.totals, "endless")),
        R.copy(R.at($.totals, "depth")),
        R.copy(R.at($.totals, "perfect")),
        R.copy(R.at($.totals, "fragments")),
        R.copy(R.at($.totals, "rides")),
        R.copy(R.at($.totals, "cats")),
        R.copy(R.at($.totals, "refused"))
      ]);
      $.thresholds = R.list([1, 1, 1, 1, 15, 1, 3, 100, 10, 1]);
      $.bonuses = R.list([10, 20, 20, 30, 50, 77, 30, 100, 30, 50]);
      $.bonus = 0;
      const _loop3Source = $.values;
      _loop3: for (const _loop3Key of R.keys(_loop3Source)) {
        c.tick();
        $.i = _loop3Key;
        $.value = R.copy(_loop3Source[_loop3Key]);
        $.id = R.add(620, $.i);
        R.child(R.child(R.slot($, "ach"), $.id), "v").value = R.copy($.value);
        if (R.bool((R.bool((R.cmp($.value, R.at($.thresholds, $.i)) >= 0)) && R.bool(!R.bool(R.lookup(R.lookup($.ach, $.id, true), "l")))))) {
          R.child(R.child(R.slot($, "ach"), $.id), "l").value = 1;
          R.modify(R.slot($, "bonus"), "+", R.at($.bonuses, $.i));
        } else if (R.bool(!R.bool((R.lookup(R.lookup($.ach, $.id, true), "l") != null)))) {
          R.child(R.child(R.slot($, "ach"), $.id), "l").value = 0;
        }
      }
      const _loop4Source = R.dict([
        9201, (R.cmp(R.at($.totals, "games"), 10) >= 0),
        9202, !R.bool(!R.bool(R.lookup($.totals, "endpoint"))),
        9203, !R.bool(!R.bool(R.lookup($.totals, "perfect"))),
        9204, (R.cmp(R.at($.totals, "down"), 10) >= 0),
        9205, (R.cmp(R.at($.totals, "up"), 5) >= 0)
      ]);
      _loop4: for (const _loop4Key of R.keys(_loop4Source)) {
        c.tick();
        $.id = _loop4Key;
        $.ok = R.copy(_loop4Source[_loop4Key]);
        if (R.bool((R.bool($.ok) && R.bool(!R.bool(c.f.in_array($.id, R.at($.titles, "nicks"))))))) {
          R.child(R.child(R.slot($, "titles"), "nicks")).value = R.copy($.id);
        }
      }
      $.achsql = R.copy(c.f.elevator_sql(c.f.json_encode($.ach, c.constant("JSON_UNESCAPED_UNICODE"))));
      $.titlesql = R.copy(c.f.elevator_sql(c.f.json_encode($.titles, c.constant("JSON_UNESCAPED_UNICODE"))));
      $.won = R.copy((R.bool(R.eq(R.at($.s, "result"), "escape", true)) ? 1 : 0));
      $.db.query(("UPDATE " + R.str($.gtablepre) + "users u JOIN " + R.str($.gtablepre) + "elevator_results r ON r.username=u.username\n        SET u.credits2=u.credits2+r.reward+" + R.str($.bonus) + ",u.validgames=u.validgames+1,u.wingames=u.wingames+" + R.str($.won) + ",\n        u.achrev=" + R.str($.achsql) + ",u.nicksrev=" + R.str($.titlesql) + ",r.paid=1\n        WHERE r.round_id=" + R.str($.round) + " AND r.username=" + R.str($.user) + " AND r.paid=0"));
      return null;
    } finally { R.release($); }
  });
  c.declare("elevator_authorized", function rule_elevator_authorized(..._args) {
    const $ = R.bindArgs(R.scope(), _args, []);
    try {
      R.alias(R.slot($, "udata"), R.slot(c.globals, "udata"));
      R.alias(R.slot($, "cuser"), R.slot(c.globals, "cuser"));
      R.alias(R.slot($, "cpass"), R.slot(c.globals, "cpass"));
      if (R.bool((R.bool((R.bool((R.bool((R.bool((R.bool(!R.bool($.udata)) || R.bool(!R.bool($.cuser)))) || R.bool(!R.bool($.cpass)))) || R.bool(!R.eq(R.at($.udata, "username"), $.cuser, true)))) || R.bool(!R.bool(c.f.hash_equals(R.str(R.at($.udata, "password")), R.str($.cpass)))))) || R.bool((R.cmp(R.at($.udata, "groupid"), 0) <= 0))))) {
        throw c.create("RuntimeException", ["⟪007825⟫"]);
      }
      return $.udata;
      return null;
    } finally { R.release($); }
  });
  c.declare("elevator_join_csrf", function rule_elevator_join_csrf(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["user","e"]);
    return c.f.hash_hmac("sha256", (R.str((R.str((R.str("ELEVATOR:") + R.str(R.at($.e, "round")))) + R.str(":"))) + R.str(R.at($.user, "username"))), R.str(R.at($.user, "password")));
    return null;
  });
  c.declare("elevator_join", function rule_elevator_join(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["user","club","at"]);
    try {
      R.alias(R.slot($, "gamevars"), R.slot(c.globals, "gamevars"));
      R.alias(R.slot($, "gamestate"), R.slot(c.globals, "gamestate"));
      R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
      R.alias(R.slot($, "tablepre"), R.slot(c.globals, "tablepre"));
      R.alias(R.slot($, "validnum"), R.slot(c.globals, "validnum"));
      R.alias(R.slot($, "alivenum"), R.slot(c.globals, "alivenum"));
      R.alias(R.slot($, "e"), R.child(R.slot($, "gamevars"), "elevator"));
      if (R.bool((R.bool((R.bool((R.bool((R.cmp($.gamestate, 20) < 0)) || R.bool(!R.eq(R.at($.e, "phase"), "finite", true)))) || R.bool(R.eq(R.at($.e, "state"), "ended", true)))) || R.bool((R.cmp($.at, R.add(R.at($.e, "start_time"), c.f.elevator_config("join_window"))) >= 0))))) {
        throw c.create("RuntimeException", ["⟪007826⟫"]);
      }
      if (R.bool(!R.bool(c.f.in_array($.club, R.list([1, 2, 3, 4, 5, 9]), true)))) {
        throw c.create("RuntimeException", ["⟪007827⟫"]);
      }
      $.all = R.copy(c.f.elevator_read_players());
      const _loop5Source = $.all;
      _loop5: for (const _loop5Key of R.keys(_loop5Source)) {
        c.tick();
        $.p = R.copy(_loop5Source[_loop5Key]);
        if (R.bool(R.eq(R.at($.p, "name"), R.at($.user, "username"), true))) {
          throw c.create("RuntimeException", ["⟪007828⟫"]);
        }
      }
      if (R.bool((R.cmp(R.at($.e, "joined"), c.f.elevator_config("max_players")) >= 0))) {
        throw c.create("RuntimeException", ["⟪007829⟫"]);
      }
      $.floor = R.copy((R.bool(R.eq(R.at($.e, "state"), "travel", true)) ? R.at(R.at(R.at($.e, "route"), 0), "floor") : R.at($.e, "floor")));
      c.f.elevator_materialize_floor(R.slot($, "e"), $.floor, $.at);
      $.p = R.copy(c.f.create_dummy_playerdata());
      $.p = R.copy(c.f.array_merge($.p, R.dict([
        "name", R.copy(R.at($.user, "username")),
        "pass", R.copy(R.at($.user, "password")),
        "type", 0,
        "gd", R.copy((R.bool(c.f.in_array((R.lookup($.user, "gender", true) ?? ""), R.list(["m", "f"]))) ? R.at($.user, "gender") : "m")),
        "icon", R.copy((R.lookup($.user, "icon", true) ?? 0)),
        "sNo", R.add(R.at($.e, "joined"), 1),
        "validtime", R.copy($.at),
        "endtime", R.copy($.at),
        "mhp", 400,
        "hp", 400,
        "msp", 400,
        "sp", 400,
        "att", 100,
        "def", 100,
        "money", 300,
        "lvl", 1,
        "exp", 0,
        "pose", 1,
        "tactic", 2,
        "club", 0,
        "itmnumlimit", 6
      ])));
      const _loop6Source = R.list(["wp", "wk", "wg", "wc", "wd", "wf"]);
      _loop6: for (const _loop6Key of R.keys(_loop6Source)) {
        c.tick();
        $.k = R.copy(_loop6Source[_loop6Key]);
        R.child(R.slot($, "p"), $.k).value = 30;
      }
      R.child(R.slot($, "p"), "clbpara").value = R.dict([
        "elevator", R.copy(c.f.elevator_player_state($.floor, $.at)),
        "skill", R.record(),
        "skillpara", R.record(),
        "bgmbook", R.record(),
        "randver1", R.copy(c.f.mt_rand(0, 255)),
        "randver2", R.copy(c.f.mt_rand(0, 255)),
        "charge1", 0,
        "charge2", 0,
        "charge3", 0,
        "charge4", 0
      ]);
      c.include((R.str(c.constant("GAME_ROOT")) + R.str("include/game/clubslct.func.php")), $, true, true);
      c.f.changeclub($.club, R.slot($, "p"));
      $.kind = R.copy(R.at(R.dict([1, "WP", 2, "WK", 3, "WC", 4, "WG", 5, "WD", 9, "WF"]), $.club));
      R.child(R.slot($, "p"), "wep").value = R.at(R.dict([1,"⟦i03273⟧",2,"⟦i03274⟧",3,"⟦i03275⟧",4,"⟦i03276⟧",5,"⟦i03277⟧",9,"⟦i03278⟧"]),$.club);
      R.child(R.slot($, "p"), "wepk").value = R.copy($.kind);
      R.child(R.slot($, "p"), "wepe").value = 60;
      R.child(R.slot($, "p"), "weps").value = R.copy((R.bool(R.eq($.club, 4, true)) ? 90 : 60));
      R.child(R.slot($, "p"), "wepsk").value = "";
      R.child(R.slot($, "p"), "wep2").value = "⟦i00428⟧";
      R.child(R.slot($, "p"), "wep2k").value = "WN";
      R.child(R.slot($, "p"), "wep2e").value = 0;
      R.child(R.slot($, "p"), "wep2s").value = "∞";
      R.child(R.slot($, "p"), "arb").value = "⟦i02580⟧";
      R.child(R.slot($, "p"), "arbk").value = "DB";
      R.child(R.slot($, "p"), "arbe").value = 25;
      R.child(R.slot($, "p"), "arbs").value = 60;
      c.f.elevator_set_slot(R.slot($, "p"), 1, R.dict(["itm", "⟦i02581⟧", "itmk", "HH", "itme", 120, "itms", 8]));
      c.f.elevator_set_slot(R.slot($, "p"), 2, R.dict(["itm", "⟦i02582⟧", "itmk", "HS", "itme", 140, "itms", 8]));
      c.f.elevator_set_slot(R.slot($, "p"), 3, c.f.elevator_item(c.f.elevator_item_id("⟦i02585⟧"), R.at($.e, "round")));
      c.f.elevator_entrance(R.slot($, "p"), $.floor, $.at, true);
      $.row = R.copy(c.f.player_format_with_db_structure($.p));
      R.remove($.row, "pid");
      $.db.array_insert((R.str($.tablepre) + R.str("players")), $.row);
      R.child(R.slot($, "p"), "pid").value = R.int($.db.insert_id());
      R.increment(R.child(R.slot($, "e"), "joined"), 1, true);
      R.increment(R.slot($, "validnum"), 1, true);
      R.increment(R.slot($, "alivenum"), 1, true);
      c.f.save_gameinfo();
      return $.p;
      return null;
    } finally { R.release($); }
  });
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  return 1;
}
