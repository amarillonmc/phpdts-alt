// BUFFALO · include/game/achievement_routes.func.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  c.declare("ending_routes_achievement_enabled", function rule_ending_routes_achievement_enabled(..._args) {
    const $ = R.bindArgs(R.scope(), _args, []);
    try {
      if (R.bool(c.f.function_exists("ending_routes_enabled"))) {
        return c.f.ending_routes_enabled();
      }
      R.alias(R.slot($, "ending_routes_v2"), R.slot(c.globals, "ending_routes_v2"));
      R.alias(R.slot($, "club_skills"), R.slot(c.globals, "club_skills"));
      return (R.bool(!R.bool(!R.bool($.ending_routes_v2))) && R.bool((R.bool(!R.bool(($.club_skills != null))) || R.bool($.club_skills))));
      return null;
    } finally { R.release($); }
  });
  c.declare("ending_routes_achievement_account", function rule_ending_routes_achievement_account(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data","fallback"]);
    if (_args.length <= 1) $.fallback = "";
    $.para = R.copy((R.bool((R.lookup($.data, "clbpara") != null)) ? R.at($.data, "clbpara") : R.record()));
    if (R.bool(!R.bool(c.f.is_array($.para)))) {
      $.para = R.copy(c.f.json_decode($.para, true));
    }
    return (R.bool(!R.bool(!R.bool(R.lookup($.para, "ai_master")))) ? R.at($.para, "ai_master") : (R.bool((R.lookup($.data, "name") != null)) ? R.at($.data, "name") : $.fallback));
    return null;
  });
  c.declare("ending_routes_award_achievement", function rule_ending_routes_award_achievement(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["id","account","mark"]);
    if (_args.length <= 2) $.mark = 1;
    try {
      R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
      R.alias(R.slot($, "gtablepre"), R.slot(c.globals, "gtablepre"));
      $.id = R.int($.id);
      if (R.bool((R.bool((R.bool((R.cmp($.id, 630) < 0)) || R.bool((R.cmp($.id, 657) > 0)))) || R.bool(R.eq($.account, "", true))))) {
        return false;
      }
      $.who = (R.str((R.str("X'") + R.str(c.f.bin2hex(R.str($.account))))) + R.str("'"));
      _loop1: for (($.retry = 0); R.bool(((R.cmp($.retry, 8) < 0))); R.increment(R.slot($, "retry"), 1, true)) {
        c.tick();
        $.result = R.copy($.db.query(("SELECT achrev FROM " + R.str($.gtablepre) + "users WHERE username=" + R.str($.who))));
        $.row = R.copy($.db.fetch_array($.result));
        if (R.bool(!R.bool($.row))) {
          return false;
        }
        $.raw = R.str(R.at($.row, "achrev"));
        $.ach = R.copy(c.f.json_decode($.raw, true));
        if (R.bool(!R.bool(c.f.is_array($.ach)))) {
          $.ach = R.record();
        }
        if (R.bool((R.bool(R.eq($.id, 631)) || R.bool(R.eq($.id, 633))))) {
          $.level = !R.bool(R.lookup(R.lookup($.ach, $.id, true), "l"));
          if (R.bool(!R.bool(c.f.showcase_achievement_hit(R.child(R.slot($, "ach"), $.id), $.id)))) {
            return false;
          }
          R.child(R.child(R.slot($, "ach"), $.id), "l").value = 1;
        } else {
          if (R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.ach, $.id, true), "l"))))) {
            return false;
          }
          $.progress = R.copy((R.bool(R.eq($.id, 649)) ? R.arithmetic(R.int((R.lookup(R.lookup($.ach, $.id, true), "v", true) ?? 0)), "|", R.arithmetic(R.int($.mark), "&", 3)) : 1));
          $.level = R.copy((R.bool((R.bool(!R.eq($.id, 649)) || R.bool(R.eq($.progress, 3)))) ? 1 : 0));
          if (R.bool((R.bool((R.lookup($.ach, $.id) != null)) && R.bool(R.eq(R.at($.ach, $.id), R.dict(["v", R.copy($.progress), "l", R.copy($.level)])))))) {
            return false;
          }
          R.child(R.slot($, "ach"), $.id).value = R.dict(["v", R.copy($.progress), "l", R.copy($.level)]);
        }
        $.encoded = R.copy(c.f.json_encode($.ach));
        if (R.bool(R.eq($.encoded, false, true))) {
          return false;
        }
        $.db.query((R.str((R.str((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET achrev=X'")) + R.str(c.f.bin2hex($.encoded)))) + R.str(("' WHERE username=" + R.str($.who) + " AND BINARY COALESCE(achrev,'')=X'")))) + R.str(c.f.bin2hex($.raw)))) + R.str("'")));
        if (R.bool($.db.affected_rows())) {
          return R.bool($.level);
        }
      }
      return false;
      return null;
    } finally { R.release($); }
  });
  c.declare("ending_routes_check_kill_achievement", function rule_ending_routes_check_kill_achievement(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["pa","pd"]);
    if (R.bool((R.bool(!R.bool(c.f.ending_routes_achievement_enabled())) || R.bool(!R.bool(!R.bool(R.lookup($.pa, "type"))))))) {
      return null;
    }
    $.para = R.copy((R.lookup($.pd, "clbpara", true) ?? R.record()));
    if (R.bool(!R.bool(c.f.is_array($.para)))) {
      $.para = R.copy(c.f.json_decode($.para, true));
    }
    if (R.bool(!R.bool((R.lookup($.para, "er_sub") != null)))) {
      return null;
    }
    $.sub = R.int(R.at($.para, "er_sub"));
    $.type = R.int(R.at($.pd, "type"));
    $.id = 0;
    if (R.bool((R.bool((R.bool(R.eq($.type, 34)) && R.bool((R.cmp($.sub, 0) >= 0)))) && R.bool((R.cmp($.sub, 8) < 0))))) {
      $.id = R.add(634, $.sub);
    } else if (R.bool((R.bool((R.bool(R.eq($.type, 37)) && R.bool((R.cmp($.sub, 0) >= 0)))) && R.bool((R.cmp($.sub, 7) < 0))))) {
      $.id = R.add(642, $.sub);
    } else if (R.bool((R.bool((R.bool(R.eq($.type, 39)) && R.bool((R.cmp($.sub, 0) >= 0)))) && R.bool((R.cmp($.sub, 8) < 0))))) {
      $.id = R.add(650, $.sub);
    } else if (R.bool((R.bool((R.bool(R.eq($.type, 35)) && R.bool((R.cmp($.sub, 0) >= 0)))) && R.bool((R.cmp($.sub, 2) < 0))))) {
      $.id = 649;
    }
    if (R.bool($.id)) {
      c.f.ending_routes_award_achievement($.id, c.f.ending_routes_achievement_account($.pa), (R.bool(R.eq($.id, 649)) ? R.arithmetic(1, "<<", $.sub) : 1));
    }
    return null;
  });
  c.declare("ending_routes_check_end_achievement", function rule_ending_routes_check_end_achievement(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["who","mode","data"]);
    try {
      R.alias(R.slot($, "gamevars"), R.slot(c.globals, "gamevars"));
      if (R.bool(!R.bool(c.f.ending_routes_achievement_enabled()))) {
        return false;
      }
      $.route = R.copy((R.lookup($.gamevars, "ending_subroute", true) ?? ""));
      $.routes = R.dict(["jiejin_v", R.list([3, 630]), "jiejin_Zv", R.list([3, 631]), "jieli_phantom", R.list([7, 632]), "jieli_true", R.list([7, 633])]);
      if (R.bool((R.bool(!R.bool((R.lookup($.routes, $.route) != null))) || R.bool(!R.eq(R.int($.mode), R.at(R.at($.routes, $.route), 0), true))))) {
        return false;
      }
      c.f.ending_routes_award_achievement(R.at(R.at($.routes, $.route), 1), c.f.ending_routes_achievement_account($.data, $.who));
      return true;
      return null;
    } finally { R.release($); }
  });
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  c.include((R.str("/include/game") + R.str("/showcase_achievement.func.php")), $, true, true);
  return 1;
}
