// BUFFALO · include/game/showcase_achievement.func.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  c.declare("showcase_achievement_hit", function rule_showcase_achievement_hit(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["entry","id","value"], [0]);
    if (_args.length <= 2) $.value = 1;
    try {
      R.alias(R.slot($, "groomid"), R.slot(c.globals, "groomid"));
      R.alias(R.slot($, "gamenum"), R.slot(c.globals, "gamenum"));
      R.alias(R.slot($, "starttime"), R.slot(c.globals, "starttime"));
      $.best = (R.bool(R.eq($.id, 200)) || R.bool(R.eq($.id, 674)));
      if (R.bool($.best)) {
        R.child(R.slot($, "entry"), "v").value = R.copy($.value);
      }
      if (R.bool(!R.eq($.id, 200))) {
        $.round = (R.str((R.str((R.str((R.str(R.int($.groomid)) + R.str(":"))) + R.str(R.int($.gamenum)))) + R.str(":"))) + R.str(R.int($.starttime)));
        if (R.bool(R.eq((R.lookup($.entry, "last_round", true) ?? ""), $.round, true))) {
          return false;
        }
        R.child(R.slot($, "entry"), "last_round").value = R.copy($.round);
      }
      $.key = R.copy((R.bool($.best) ? "hits" : "v"));
      R.child(R.slot($, "entry"), $.key).value = R.add(c.f.max(R.int((R.lookup($.entry, $.key, true) ?? 0)), R.int(!R.bool(!R.bool(R.lookup($.entry, "l"))))), 1);
      return true;
      return null;
    } finally { R.release($); }
  });
  c.declare("showcase_achievement_counts", function rule_showcase_achievement_counts(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["udata"]);
    try {
      R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
      R.alias(R.slot($, "gtablepre"), R.slot(c.globals, "gtablepre"));
      $.ach = R.copy((R.lookup($.udata, "achrev", true) ?? R.record()));
      if (R.bool(!R.bool(c.f.is_array($.ach)))) {
        $.ach = R.copy(((_v) => R.bool(_v) ? _v : R.record())(c.f.json_decode($.ach, true)));
      }
      $.counts = R.record();
      const _loop1Source = R.list([17, 200, 210, 505, 506, 624, 631, 633, 659, 660, 667, 669, 674]);
      _loop1: for (const _loop1Key of R.keys(_loop1Source)) {
        c.tick();
        $.id = R.copy(_loop1Source[_loop1Key]);
        $.level = R.int((R.lookup(R.lookup($.ach, $.id, true), "l", true) ?? 0));
        $.minimum = R.copy((R.bool((R.bool(R.eq($.id, 17)) && R.bool((R.cmp($.level, 2) >= 0)))) ? 7 : R.int((R.cmp($.level, 0) > 0))));
        $.key = R.copy((R.bool(c.f.in_array($.id, R.list([200, 624, 674]), true)) ? "hits" : "v"));
        R.child(R.slot($, "counts"), $.id).value = R.copy(c.f.max($.minimum, R.int((R.lookup(R.lookup($.ach, $.id, true), $.key, true) ?? 0))));
      }
      if (R.bool((R.bool((R.bool(R.at($.counts, 624)) && R.bool(($.db != null && $.gtablepre != null)))) && R.bool(!R.bool(!R.bool(R.lookup($.udata, "username"))))))) {
        $.who = (R.str((R.str("X'") + R.str(c.f.bin2hex(R.at($.udata, "username"))))) + R.str("'"));
        $.result = R.copy($.db.query(("SELECT COUNT(*) FROM " + R.str($.gtablepre) + "elevator_results WHERE username=" + R.str($.who) + " AND depth>=15 AND paid=1"), "SILENT"));
        if (R.bool($.result)) {
          R.child(R.slot($, "counts"), 624).value = R.copy(c.f.max(R.at($.counts, 624), R.int($.db.result($.result, 0))));
        }
      }
      return $.counts;
      return null;
    } finally { R.release($); }
  });
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  return 1;
}
