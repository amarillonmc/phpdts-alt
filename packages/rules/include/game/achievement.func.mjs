// BUFFALO · include/game/achievement.func.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  c.declare("init_achtabledata", function rule_init_achtabledata(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["ach"]);
    $.ach_dir = (R.str("achievement_") + R.str($.ach));
    if (R.bool(c.f.file_exists((R.str((R.str((R.str(c.constant("GAME_ROOT")) + R.str("./templates/default/"))) + R.str($.ach_dir))) + R.str(".htm"))))) {
      return R.list([R.copy($.ach_dir)]);
    } else {
      return $.ach_dir;
    }
    return null;
  });
  c.declare("print_achievement_rev", function rule_print_achievement_rev(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["ach"]);
    if (R.bool(!R.bool(!R.bool($.ach)))) {
      $.ach = R.copy(c.f.json_decode($.ach, true));
      return $.ach;
    }
    return R.record();
    return null;
  });
  c.declare("check_achievement_rev", function rule_check_achievement_rev(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["which","who"]);
    try {
      R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
      R.alias(R.slot($, "gtablepre"), R.slot(c.globals, "gtablepre"));
      $.result = R.copy($.db.query(("SELECT achrev FROM " + R.str($.gtablepre) + "users WHERE username = '" + R.str($.who) + "'")));
      $.ach = R.copy($.db.result($.result, 0));
      $.value = 0;
      if (R.bool(!R.bool(!R.bool($.ach)))) {
        $.ach = R.copy(c.f.print_achievement_rev($.ach));
        $.achlist = R.copy(c.f.get_achlist($.which));
        if (R.bool((R.lookup(R.lookup($.ach, $.which, true), "l") != null))) {
          $.value = R.copy((R.bool(R.eq(R.at(R.at($.ach, $.which), "l"), R.at($.achlist, "lvl"))) ? 999 : R.at(R.at($.ach, $.which), "l")));
        }
      }
      return $.value;
      return null;
    } finally { R.release($); }
  });
  c.declare("fetch_achievement_rev", function rule_fetch_achievement_rev(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["which","who"]);
    try {
      R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
      R.alias(R.slot($, "gtablepre"), R.slot(c.globals, "gtablepre"));
      $.result = R.copy($.db.query(("SELECT achrev FROM " + R.str($.gtablepre) + "users WHERE username = '" + R.str($.who) + "'")));
      $.ach = R.copy($.db.result($.result, 0));
      $.value = 0;
      if (R.bool(!R.bool(!R.bool($.ach)))) {
        $.ach = R.copy(c.f.print_achievement_rev($.ach));
        if (R.bool(!R.bool(R.lookup(R.lookup($.ach, $.which, true), "v")))) {
          R.child(R.child(R.slot($, "ach"), $.which), "v").value = 0;
        }
        $.value = R.copy(R.at(R.at($.ach, $.which), "v"));
        if (R.bool(!R.bool(c.f.is_array($.value)))) {
          $.value = R.copy(c.f.min(99999999, $.value));
        }
      }
      return $.value;
      return null;
    } finally { R.release($); }
  });
  c.declare("update_achievement_rev", function rule_update_achievement_rev(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["which","who","value","completed"]);
    if (_args.length <= 3) $.completed = false;
    try {
      R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
      R.alias(R.slot($, "gtablepre"), R.slot(c.globals, "gtablepre"));
      $.result = R.copy($.db.query(("SELECT achrev FROM " + R.str($.gtablepre) + "users WHERE username = '" + R.str($.who) + "'")));
      $.ach = R.copy($.db.result($.result, 0));
      $.ach = R.copy(c.f.print_achievement_rev($.ach));
      if (R.bool($.completed)) {
        c.f.showcase_achievement_hit(R.child(R.slot($, "ach"), $.which), $.which, $.value);
      } else {
        R.child(R.child(R.slot($, "ach"), $.which), "v").value = R.copy($.value);
      }
      $.ach = R.copy(c.f.json_encode($.ach));
      $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET achrev='" + R.str($.ach) + "' WHERE username='")) + R.str($.who))) + R.str("'")));
      return null;
    } finally { R.release($); }
  });
  c.declare("done_achievement_rev", function rule_done_achievement_rev(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["which","ch","who"]);
    try {
      R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
      R.alias(R.slot($, "gtablepre"), R.slot(c.globals, "gtablepre"));
      $.result = R.copy($.db.query(("SELECT achrev FROM " + R.str($.gtablepre) + "users WHERE username = '" + R.str($.who) + "'")));
      $.ach = R.copy($.db.result($.result, 0));
      $.ach = R.copy(c.f.print_achievement_rev($.ach));
      if (R.bool(R.eq($.ch, 999))) {
        $.achlist = R.copy(c.f.get_achlist($.which));
        $.ch = R.copy(R.at($.achlist, "lvl"));
      }
      R.child(R.child(R.slot($, "ach"), $.which), "l").value = R.copy($.ch);
      $.ach = R.copy(c.f.json_encode($.ach));
      $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET achrev='" + R.str($.ach) + "' WHERE username='")) + R.str($.who))) + R.str("'")));
      return null;
    } finally { R.release($); }
  });
  c.declare("reset_achievement_rev", function rule_reset_achievement_rev(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["which","who"]);
    try {
      R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
      R.alias(R.slot($, "gtablepre"), R.slot(c.globals, "gtablepre"));
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      $.result = R.copy($.db.query(("SELECT achrev FROM " + R.str($.gtablepre) + "users WHERE username = '" + R.str($.who) + "'")));
      $.ach = R.copy($.db.result($.result, 0));
      $.ach = R.copy(c.f.print_achievement_rev($.ach));
      if (R.bool(c.f.array_key_exists($.which, $.ach))) {
        R.remove($.ach, $.which);
        $.ach = R.copy(c.f.json_encode($.ach));
        $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET achrev='" + R.str($.ach) + "' WHERE username='")) + R.str($.who))) + R.str("'")));
      }
      return null;
    } finally { R.release($); }
  });
  c.declare("check_mixitem_achievement_rev", function rule_check_mixitem_achievement_rev(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["nn","item","player"], [2]);
    if (_args.length <= 2) $.player = null;
    try {
      if (R.bool($.player)) {
        $.targets = R.dict(["⟦i01551⟧", 609, "⟦i00976⟧", 712, "⟦i01475⟧", 715, "⟦i01476⟧", 715, "⟦i01493⟧", 716, "⟦i00406⟧", 719, "⟦i01624⟧", 720, "⟦i01726⟧", 720]);
        c.f.daily_bingo_event(R.slot($, "player"), (R.bool((R.lookup($.targets, $.item) != null)) ? R.list([704, R.copy(R.at($.targets, $.item))]) : 704));
      }
      if (R.bool((R.bool(c.f.function_exists("get_current_ruleset_id")) && R.bool(R.eq(c.f.get_current_ruleset_id(), "FLASH", true))))) {
        return null;
      }
      R.alias(R.slot($, "now"), R.slot(c.globals, "now"));
      R.alias(R.slot($, "validtime"), R.slot(c.globals, "validtime"));
      R.alias(R.slot($, "starttime"), R.slot(c.globals, "starttime"));
      R.alias(R.slot($, "gamecfg"), R.slot(c.globals, "gamecfg"));
      R.alias(R.slot($, "name"), R.slot(c.globals, "name"));
      R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
      R.alias(R.slot($, "gtablepre"), R.slot(c.globals, "gtablepre"));
      if (R.bool(c.f.function_exists("race_account_name"))) {
        $.nn = R.copy(c.f.race_account_name($.nn));
      }
      $.c1 = R.copy(($.c2 = R.copy(($.done = 0))));
      if (R.bool(R.eq($.item, "⟦i01551⟧"))) {
        $.timeused = (R.num($.now) - R.num($.starttime));
        $.besttime = R.int(c.f.fetch_achievement_rev(1, $.nn));
        if (R.bool((R.bool((R.cmp($.timeused, $.besttime) < 0)) || R.bool(R.eq($.besttime, 0))))) {
          c.f.update_achievement_rev(1, $.nn, $.timeused);
        }
        if (R.bool((R.bool(!R.bool(c.f.check_achievement_rev(1, $.nn))) && R.bool((R.cmp($.timeused, 300) <= 0))))) {
          c.f.done_achievement_rev(1, 999, $.nn);
          $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET credits=credits+30 WHERE username='")) + R.str($.nn))) + R.str("'")));
          c.f.wheelchair_award_credits2($.nn, 16);
          c.f.get_title("⟦t00106⟧", $.nn);
        }
      }
      if (R.bool(R.eq($.item, "⟦i01624⟧"))) {
        $.aid = 200;
        $.alvl = R.copy(c.f.check_achievement_rev($.aid, $.nn));
        $.achlist = R.copy(c.f.get_achlist($.aid));
        $.timeused = (R.num($.now) - R.num($.starttime));
        $.avars = R.copy(c.f.fetch_achievement_rev($.aid, $.nn));
        if (R.bool((R.cmp($.timeused, 900) <= 0))) {
          c.f.update_achievement_rev($.aid, $.nn, (R.bool($.avars) ? c.f.min($.avars, $.timeused) : $.timeused), true);
        } else if (R.bool((R.bool(!R.bool($.avars)) || R.bool((R.cmp($.timeused, $.avars) < 0))))) {
          c.f.update_achievement_rev($.aid, $.nn, $.timeused);
        }
        _loop1: while (R.bool((R.bool(!R.bool($.alvl)) && R.bool((R.cmp($.timeused, 900) <= 0))))) {
          c.tick();
          if (R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.achlist, "title", true), $.alvl))))) {
            c.f.get_title(R.at(R.at($.achlist, "title"), $.alvl), $.nn);
          }
          R.modify(R.slot($, "c1"), "+", R.at(R.at($.achlist, "c1"), $.alvl));
          R.modify(R.slot($, "c2"), "+", R.at(R.at($.achlist, "c2"), $.alvl));
          R.increment(R.slot($, "alvl"), 1, true);
          c.f.done_achievement_rev($.aid, $.alvl, $.nn);
        }
      }
      if (R.bool(R.eq($.item, "⟦i01633⟧"))) {
        $.aid = 201;
        $.alvl = R.copy(c.f.check_achievement_rev($.aid, $.nn));
        $.achlist = R.copy(c.f.get_achlist($.aid));
        $.timeused = (R.num($.now) - R.num($.starttime));
        $.avars = R.copy(c.f.fetch_achievement_rev($.aid, $.nn));
        if (R.bool((R.bool(!R.bool($.avars)) || R.bool((R.cmp($.timeused, $.avars) < 0))))) {
          c.f.update_achievement_rev($.aid, $.nn, $.timeused);
        }
        _loop2: while (R.bool((R.bool(!R.bool($.alvl)) && R.bool((R.cmp($.timeused, 420) <= 0))))) {
          c.tick();
          if (R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.achlist, "title", true), $.alvl))))) {
            c.f.get_title(R.at(R.at($.achlist, "title"), $.alvl), $.nn);
          }
          R.modify(R.slot($, "c1"), "+", R.at(R.at($.achlist, "c1"), $.alvl));
          R.modify(R.slot($, "c2"), "+", R.at(R.at($.achlist, "c2"), $.alvl));
          R.increment(R.slot($, "alvl"), 1, true);
          c.f.done_achievement_rev($.aid, $.alvl, $.nn);
        }
      }
      if (R.bool(R.eq($.item, "⟦i01551⟧"))) {
        c.f.update_achievement_rev(0, $.nn, R.add(R.int(c.f.fetch_achievement_rev(0, $.nn)), 1));
        if (R.bool((R.bool((R.cmp(R.int(c.f.fetch_achievement_rev(0, $.nn)), 30) >= 0)) && R.bool((R.cmp(c.f.check_achievement_rev(0, $.nn), 999) < 0))))) {
          c.f.done_achievement_rev(0, 999, $.nn);
          $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET credits=credits+700 WHERE username='")) + R.str($.nn))) + R.str("'")));
          $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET credits2=credits2 WHERE username='")) + R.str($.nn))) + R.str("'")));
          c.f.get_title("⟦t00003⟧", $.nn);
        } else if (R.bool((R.bool((R.cmp(R.int(c.f.fetch_achievement_rev(0, $.nn)), 5) >= 0)) && R.bool((R.cmp(c.f.check_achievement_rev(0, $.nn), 2) < 0))))) {
          c.f.done_achievement_rev(0, 2, $.nn);
          $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET credits=credits+200 WHERE username='")) + R.str($.nn))) + R.str("'")));
          $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET credits2=credits2 WHERE username='")) + R.str($.nn))) + R.str("'")));
          c.f.get_title("⟦t00002⟧", $.nn);
        } else if (R.bool((R.bool((R.cmp(R.int(c.f.fetch_achievement_rev(0, $.nn)), 1) >= 0)) && R.bool((R.cmp(c.f.check_achievement_rev(0, $.nn), 1) < 0))))) {
          $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET credits=credits WHERE username='")) + R.str($.nn))) + R.str("'")));
          c.f.wheelchair_award_credits2($.nn, 10);
          c.f.done_achievement_rev(0, 1, $.nn);
        }
      }
      if (R.bool(R.eq($.item, "⟦i01555⟧"))) {
        c.f.update_achievement_rev(14, $.nn, R.add(R.int(c.f.fetch_achievement_rev(14, $.nn)), 1));
        if (R.bool((R.bool((R.cmp(R.int(c.f.fetch_achievement_rev(14, $.nn)), 30) >= 0)) && R.bool((R.cmp(c.f.check_achievement_rev(14, $.nn), 999) < 0))))) {
          c.f.done_achievement_rev(14, 999, $.nn);
          $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET credits=credits+700 WHERE username='")) + R.str($.nn))) + R.str("'")));
          $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET credits2=credits2 WHERE username='")) + R.str($.nn))) + R.str("'")));
          c.f.get_title("⟦t00009⟧", $.nn);
        } else if (R.bool((R.bool((R.cmp(R.int(c.f.fetch_achievement_rev(14, $.nn)), 5) >= 0)) && R.bool((R.cmp(c.f.check_achievement_rev(14, $.nn), 2) < 0))))) {
          c.f.done_achievement_rev(14, 2, $.nn);
          $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET credits=credits+200 WHERE username='")) + R.str($.nn))) + R.str("'")));
          $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET credits2=credits2 WHERE username='")) + R.str($.nn))) + R.str("'")));
          c.f.get_title("⟦t00008⟧", $.nn);
        } else if (R.bool((R.bool((R.cmp(R.int(c.f.fetch_achievement_rev(14, $.nn)), 1) >= 0)) && R.bool((R.cmp(c.f.check_achievement_rev(14, $.nn), 1) < 0))))) {
          $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET credits=credits WHERE username='")) + R.str($.nn))) + R.str("'")));
          c.f.wheelchair_award_credits2($.nn, 10);
          c.f.done_achievement_rev(14, 1, $.nn);
        }
      }
      if (R.bool(R.eq($.item, "⟦i01553⟧"))) {
        c.f.update_achievement_rev(15, $.nn, R.add(R.int(c.f.fetch_achievement_rev(15, $.nn)), 1));
        if (R.bool((R.bool((R.cmp(R.int(c.f.fetch_achievement_rev(15, $.nn)), 30) >= 0)) && R.bool((R.cmp(c.f.check_achievement_rev(15, $.nn), 999) < 0))))) {
          c.f.done_achievement_rev(15, 999, $.nn);
          $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET credits=credits+700 WHERE username='")) + R.str($.nn))) + R.str("'")));
          $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET credits2=credits2 WHERE username='")) + R.str($.nn))) + R.str("'")));
          c.f.get_title("⟦t00011⟧", $.nn);
        } else if (R.bool((R.bool((R.cmp(R.int(c.f.fetch_achievement_rev(15, $.nn)), 5) >= 0)) && R.bool((R.cmp(c.f.check_achievement_rev(15, $.nn), 2) < 0))))) {
          c.f.done_achievement_rev(15, 2, $.nn);
          $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET credits=credits+200 WHERE username='")) + R.str($.nn))) + R.str("'")));
          $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET credits2=credits2 WHERE username='")) + R.str($.nn))) + R.str("'")));
          c.f.get_title("⟦t00010⟧", $.nn);
        } else if (R.bool((R.bool((R.cmp(R.int(c.f.fetch_achievement_rev(15, $.nn)), 1) >= 0)) && R.bool((R.cmp(c.f.check_achievement_rev(15, $.nn), 1) < 0))))) {
          $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET credits=credits WHERE username='")) + R.str($.nn))) + R.str("'")));
          c.f.wheelchair_award_credits2($.nn, 10);
          c.f.done_achievement_rev(15, 1, $.nn);
        }
      }
      if (R.bool(R.eq($.item, "⟦i01474⟧"))) {
        c.f.update_achievement_rev(33, $.nn, R.add(R.int(c.f.fetch_achievement_rev(33, $.nn)), 1));
        if (R.bool((R.bool((R.cmp(R.int(c.f.fetch_achievement_rev(33, $.nn)), 1) >= 0)) && R.bool((R.cmp(c.f.check_achievement_rev(33, $.nn), 999) < 0))))) {
          c.f.done_achievement_rev(33, 999, $.nn);
          $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET credits=credits WHERE username='")) + R.str($.nn))) + R.str("'")));
          c.f.wheelchair_award_credits2($.nn, 522);
          c.f.get_title("⟦t00099⟧", $.nn);
        }
      }
      if (R.bool(R.eq($.item, "⟦i00013⟧"))) {
        c.f.update_achievement_rev(35, $.nn, R.add(R.int(c.f.fetch_achievement_rev(35, $.nn)), 1));
        if (R.bool((R.bool((R.cmp(R.int(c.f.fetch_achievement_rev(35, $.nn)), 111) >= 0)) && R.bool((R.cmp(c.f.check_achievement_rev(35, $.nn), 999) < 0))))) {
          c.f.done_achievement_rev(35, 999, $.nn);
          $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET credits=credits+350 WHERE username='")) + R.str($.nn))) + R.str("'")));
          $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET credits2=credits2 WHERE username='")) + R.str($.nn))) + R.str("'")));
          c.f.get_title("⟦t00025⟧", $.nn);
        } else if (R.bool((R.bool((R.cmp(R.int(c.f.fetch_achievement_rev(35, $.nn)), 51) >= 0)) && R.bool((R.cmp(c.f.check_achievement_rev(35, $.nn), 2) < 0))))) {
          c.f.done_achievement_rev(35, 2, $.nn);
          $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET credits=credits+100 WHERE username='")) + R.str($.nn))) + R.str("'")));
          $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET credits2=credits2 WHERE username='")) + R.str($.nn))) + R.str("'")));
          c.f.get_title("⟦t00024⟧", $.nn);
        } else if (R.bool((R.bool((R.cmp(R.int(c.f.fetch_achievement_rev(35, $.nn)), 1) >= 0)) && R.bool((R.cmp(c.f.check_achievement_rev(35, $.nn), 1) < 0))))) {
          $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET credits=credits WHERE username='")) + R.str($.nn))) + R.str("'")));
          c.f.wheelchair_award_credits2($.nn, 10);
          c.f.done_achievement_rev(35, 1, $.nn);
        }
      }
      if (R.bool(R.eq($.item, "⟦i00014⟧"))) {
        c.f.update_achievement_rev(36, $.nn, R.add(R.int(c.f.fetch_achievement_rev(36, $.nn)), 1));
        if (R.bool((R.bool((R.cmp(R.int(c.f.fetch_achievement_rev(36, $.nn)), 111) >= 0)) && R.bool((R.cmp(c.f.check_achievement_rev(36, $.nn), 999) < 0))))) {
          c.f.done_achievement_rev(36, 999, $.nn);
          $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET credits=credits+350 WHERE username='")) + R.str($.nn))) + R.str("'")));
          $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET credits2=credits2 WHERE username='")) + R.str($.nn))) + R.str("'")));
          c.f.get_title("⟦t00027⟧", $.nn);
        } else if (R.bool((R.bool((R.cmp(R.int(c.f.fetch_achievement_rev(36, $.nn)), 51) >= 0)) && R.bool((R.cmp(c.f.check_achievement_rev(36, $.nn), 2) < 0))))) {
          c.f.done_achievement_rev(36, 2, $.nn);
          $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET credits=credits+100 WHERE username='")) + R.str($.nn))) + R.str("'")));
          $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET credits2=credits2 WHERE username='")) + R.str($.nn))) + R.str("'")));
          c.f.get_title("⟦t00026⟧", $.nn);
        } else if (R.bool((R.bool((R.cmp(R.int(c.f.fetch_achievement_rev(36, $.nn)), 1) >= 0)) && R.bool((R.cmp(c.f.check_achievement_rev(36, $.nn), 1) < 0))))) {
          $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET credits=credits WHERE username='")) + R.str($.nn))) + R.str("'")));
          c.f.wheelchair_award_credits2($.nn, 10);
          c.f.done_achievement_rev(36, 1, $.nn);
        }
      }
      if (R.bool(R.eq($.item, "⟦i01477⟧"))) {
        c.f.update_achievement_rev(37, $.nn, R.add(R.int(c.f.fetch_achievement_rev(37, $.nn)), 1));
        if (R.bool((R.bool((R.cmp(R.int(c.f.fetch_achievement_rev(37, $.nn)), 111) >= 0)) && R.bool((R.cmp(c.f.check_achievement_rev(37, $.nn), 999) < 0))))) {
          c.f.done_achievement_rev(37, 999, $.nn);
          $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET credits=credits+350 WHERE username='")) + R.str($.nn))) + R.str("'")));
          $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET credits2=credits2 WHERE username='")) + R.str($.nn))) + R.str("'")));
          c.f.get_title("⟦t00029⟧", $.nn);
        } else if (R.bool((R.bool((R.cmp(R.int(c.f.fetch_achievement_rev(37, $.nn)), 51) >= 0)) && R.bool((R.cmp(c.f.check_achievement_rev(37, $.nn), 2) < 0))))) {
          c.f.done_achievement_rev(37, 2, $.nn);
          $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET credits=credits+100 WHERE username='")) + R.str($.nn))) + R.str("'")));
          $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET credits2=credits2 WHERE username='")) + R.str($.nn))) + R.str("'")));
          c.f.get_title("⟦t00028⟧", $.nn);
        } else if (R.bool((R.bool((R.cmp(R.int(c.f.fetch_achievement_rev(37, $.nn)), 1) >= 0)) && R.bool((R.cmp(c.f.check_achievement_rev(37, $.nn), 1) < 0))))) {
          $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET credits=credits WHERE username='")) + R.str($.nn))) + R.str("'")));
          c.f.wheelchair_award_credits2($.nn, 10);
          c.f.done_achievement_rev(37, 1, $.nn);
        }
      }
      if (R.bool(R.eq($.item, "⟦i01503⟧"))) {
        c.f.update_achievement_rev(38, $.nn, R.add(R.int(c.f.fetch_achievement_rev(38, $.nn)), 1));
        if (R.bool((R.bool((R.cmp(R.int(c.f.fetch_achievement_rev(38, $.nn)), 111) >= 0)) && R.bool((R.cmp(c.f.check_achievement_rev(38, $.nn), 999) < 0))))) {
          c.f.done_achievement_rev(38, 999, $.nn);
          $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET credits=credits+350 WHERE username='")) + R.str($.nn))) + R.str("'")));
          $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET credits2=credits2 WHERE username='")) + R.str($.nn))) + R.str("'")));
          c.f.get_title("⟦t00031⟧", $.nn);
        } else if (R.bool((R.bool((R.cmp(R.int(c.f.fetch_achievement_rev(38, $.nn)), 51) >= 0)) && R.bool((R.cmp(c.f.check_achievement_rev(38, $.nn), 2) < 0))))) {
          c.f.done_achievement_rev(38, 2, $.nn);
          $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET credits=credits+100 WHERE username='")) + R.str($.nn))) + R.str("'")));
          $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET credits2=credits2 WHERE username='")) + R.str($.nn))) + R.str("'")));
          c.f.get_title("⟦t00030⟧", $.nn);
        } else if (R.bool((R.bool((R.cmp(R.int(c.f.fetch_achievement_rev(38, $.nn)), 1) >= 0)) && R.bool((R.cmp(c.f.check_achievement_rev(38, $.nn), 1) < 0))))) {
          $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET credits=credits WHERE username='")) + R.str($.nn))) + R.str("'")));
          c.f.wheelchair_award_credits2($.nn, 10);
          c.f.done_achievement_rev(38, 1, $.nn);
        }
      }
      if (R.bool(R.eq($.item, "⟦i01509⟧"))) {
        c.f.update_achievement_rev(39, $.nn, R.add(R.int(c.f.fetch_achievement_rev(39, $.nn)), 1));
        if (R.bool((R.bool((R.cmp(R.int(c.f.fetch_achievement_rev(39, $.nn)), 111) >= 0)) && R.bool((R.cmp(c.f.check_achievement_rev(39, $.nn), 999) < 0))))) {
          c.f.done_achievement_rev(39, 999, $.nn);
          $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET credits=credits+350 WHERE username='")) + R.str($.nn))) + R.str("'")));
          $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET credits2=credits2 WHERE username='")) + R.str($.nn))) + R.str("'")));
          c.f.get_title("⟦t00033⟧", $.nn);
        } else if (R.bool((R.bool((R.cmp(R.int(c.f.fetch_achievement_rev(39, $.nn)), 51) >= 0)) && R.bool((R.cmp(c.f.check_achievement_rev(39, $.nn), 2) < 0))))) {
          c.f.done_achievement_rev(39, 2, $.nn);
          $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET credits=credits+100 WHERE username='")) + R.str($.nn))) + R.str("'")));
          $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET credits2=credits2 WHERE username='")) + R.str($.nn))) + R.str("'")));
          c.f.get_title("⟦t00032⟧", $.nn);
        } else if (R.bool((R.bool((R.cmp(R.int(c.f.fetch_achievement_rev(39, $.nn)), 1) >= 0)) && R.bool((R.cmp(c.f.check_achievement_rev(39, $.nn), 1) < 0))))) {
          $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET credits=credits WHERE username='")) + R.str($.nn))) + R.str("'")));
          c.f.wheelchair_award_credits2($.nn, 10);
          c.f.done_achievement_rev(39, 1, $.nn);
        }
      }
      if (R.bool(R.eq($.item, "⟦i02154⟧"))) {
        c.f.update_achievement_rev(40, $.nn, R.add(R.int(c.f.fetch_achievement_rev(40, $.nn)), 1));
        if (R.bool((R.bool((R.cmp(R.int(c.f.fetch_achievement_rev(40, $.nn)), 111) >= 0)) && R.bool((R.cmp(c.f.check_achievement_rev(40, $.nn), 999) < 0))))) {
          c.f.done_achievement_rev(40, 999, $.nn);
          $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET credits=credits+350 WHERE username='")) + R.str($.nn))) + R.str("'")));
          $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET credits2=credits2 WHERE username='")) + R.str($.nn))) + R.str("'")));
          c.f.get_title("⟦t00035⟧", $.nn);
        } else if (R.bool((R.bool((R.cmp(R.int(c.f.fetch_achievement_rev(40, $.nn)), 51) >= 0)) && R.bool((R.cmp(c.f.check_achievement_rev(40, $.nn), 2) < 0))))) {
          c.f.done_achievement_rev(40, 2, $.nn);
          $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET credits=credits+100 WHERE username='")) + R.str($.nn))) + R.str("'")));
          $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET credits2=credits2 WHERE username='")) + R.str($.nn))) + R.str("'")));
          c.f.get_title("⟦t00034⟧", $.nn);
        } else if (R.bool((R.bool((R.cmp(R.int(c.f.fetch_achievement_rev(40, $.nn)), 1) >= 0)) && R.bool((R.cmp(c.f.check_achievement_rev(40, $.nn), 1) < 0))))) {
          $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET credits=credits WHERE username='")) + R.str($.nn))) + R.str("'")));
          c.f.wheelchair_award_credits2($.nn, 10);
          c.f.done_achievement_rev(40, 1, $.nn);
        }
      }
      if (R.bool(R.eq($.item, "⟦i01690⟧"))) {
        c.f.update_achievement_rev(41, $.nn, R.add(R.int(c.f.fetch_achievement_rev(41, $.nn)), 1));
        if (R.bool((R.bool((R.cmp(R.int(c.f.fetch_achievement_rev(41, $.nn)), 111) >= 0)) && R.bool((R.cmp(c.f.check_achievement_rev(41, $.nn), 999) < 0))))) {
          c.f.done_achievement_rev(41, 999, $.nn);
          $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET credits=credits+350 WHERE username='")) + R.str($.nn))) + R.str("'")));
          $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET credits2=credits2 WHERE username='")) + R.str($.nn))) + R.str("'")));
          c.f.get_title("⟦t00037⟧", $.nn);
        } else if (R.bool((R.bool((R.cmp(R.int(c.f.fetch_achievement_rev(41, $.nn)), 51) >= 0)) && R.bool((R.cmp(c.f.check_achievement_rev(41, $.nn), 2) < 0))))) {
          c.f.done_achievement_rev(41, 2, $.nn);
          $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET credits=credits+100 WHERE username='")) + R.str($.nn))) + R.str("'")));
          $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET credits2=credits2 WHERE username='")) + R.str($.nn))) + R.str("'")));
          c.f.get_title("⟦t00036⟧", $.nn);
        } else if (R.bool((R.bool((R.cmp(R.int(c.f.fetch_achievement_rev(41, $.nn)), 1) >= 0)) && R.bool((R.cmp(c.f.check_achievement_rev(41, $.nn), 1) < 0))))) {
          $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET credits=credits WHERE username='")) + R.str($.nn))) + R.str("'")));
          c.f.wheelchair_award_credits2($.nn, 10);
          c.f.done_achievement_rev(41, 1, $.nn);
        }
      }
      if (R.bool(R.eq($.item, "⟦i00016⟧"))) {
        c.f.update_achievement_rev(42, $.nn, R.add(R.int(c.f.fetch_achievement_rev(42, $.nn)), 1));
        if (R.bool((R.bool((R.cmp(R.int(c.f.fetch_achievement_rev(42, $.nn)), 111) >= 0)) && R.bool((R.cmp(c.f.check_achievement_rev(42, $.nn), 999) < 0))))) {
          c.f.done_achievement_rev(42, 999, $.nn);
          $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET credits=credits+350 WHERE username='")) + R.str($.nn))) + R.str("'")));
          $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET credits2=credits2 WHERE username='")) + R.str($.nn))) + R.str("'")));
          c.f.get_title("⟦t00039⟧", $.nn);
        } else if (R.bool((R.bool((R.cmp(R.int(c.f.fetch_achievement_rev(42, $.nn)), 51) >= 0)) && R.bool((R.cmp(c.f.check_achievement_rev(42, $.nn), 2) < 0))))) {
          c.f.done_achievement_rev(42, 2, $.nn);
          $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET credits=credits+100 WHERE username='")) + R.str($.nn))) + R.str("'")));
          $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET credits2=credits2 WHERE username='")) + R.str($.nn))) + R.str("'")));
          c.f.get_title("⟦t00038⟧", $.nn);
        } else if (R.bool((R.bool((R.cmp(R.int(c.f.fetch_achievement_rev(42, $.nn)), 1) >= 0)) && R.bool((R.cmp(c.f.check_achievement_rev(42, $.nn), 1) < 0))))) {
          $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET credits=credits WHERE username='")) + R.str($.nn))) + R.str("'")));
          c.f.wheelchair_award_credits2($.nn, 10);
          c.f.done_achievement_rev(42, 1, $.nn);
        }
      }
      if (R.bool(R.eq($.item, "⟦i01523⟧"))) {
        c.f.update_achievement_rev(43, $.nn, R.add(R.int(c.f.fetch_achievement_rev(43, $.nn)), 1));
        if (R.bool((R.bool((R.cmp(R.int(c.f.fetch_achievement_rev(43, $.nn)), 111) >= 0)) && R.bool((R.cmp(c.f.check_achievement_rev(43, $.nn), 999) < 0))))) {
          c.f.done_achievement_rev(43, 999, $.nn);
          $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET credits=credits+350 WHERE username='")) + R.str($.nn))) + R.str("'")));
          $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET credits2=credits2 WHERE username='")) + R.str($.nn))) + R.str("'")));
          c.f.get_title("⟦t00041⟧", $.nn);
        } else if (R.bool((R.bool((R.cmp(R.int(c.f.fetch_achievement_rev(43, $.nn)), 51) >= 0)) && R.bool((R.cmp(c.f.check_achievement_rev(43, $.nn), 2) < 0))))) {
          c.f.done_achievement_rev(43, 2, $.nn);
          $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET credits=credits+100 WHERE username='")) + R.str($.nn))) + R.str("'")));
          $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET credits2=credits2 WHERE username='")) + R.str($.nn))) + R.str("'")));
          c.f.get_title("⟦t00040⟧", $.nn);
        } else if (R.bool((R.bool((R.cmp(R.int(c.f.fetch_achievement_rev(43, $.nn)), 1) >= 0)) && R.bool((R.cmp(c.f.check_achievement_rev(43, $.nn), 1) < 0))))) {
          $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET credits=credits WHERE username='")) + R.str($.nn))) + R.str("'")));
          c.f.wheelchair_award_credits2($.nn, 10);
          c.f.done_achievement_rev(43, 1, $.nn);
        }
      }
      if (R.bool(R.eq($.item, "⟦i01534⟧"))) {
        c.f.update_achievement_rev(44, $.nn, R.add(R.int(c.f.fetch_achievement_rev(44, $.nn)), 1));
        if (R.bool((R.bool((R.cmp(R.int(c.f.fetch_achievement_rev(44, $.nn)), 111) >= 0)) && R.bool((R.cmp(c.f.check_achievement_rev(44, $.nn), 999) < 0))))) {
          c.f.done_achievement_rev(44, 999, $.nn);
          $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET credits=credits+350 WHERE username='")) + R.str($.nn))) + R.str("'")));
          $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET credits2=credits2 WHERE username='")) + R.str($.nn))) + R.str("'")));
          c.f.get_title("⟦t00043⟧", $.nn);
        } else if (R.bool((R.bool((R.cmp(R.int(c.f.fetch_achievement_rev(44, $.nn)), 51) >= 0)) && R.bool((R.cmp(c.f.check_achievement_rev(44, $.nn), 2) < 0))))) {
          c.f.done_achievement_rev(44, 2, $.nn);
          $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET credits=credits+100 WHERE username='")) + R.str($.nn))) + R.str("'")));
          $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET credits2=credits2 WHERE username='")) + R.str($.nn))) + R.str("'")));
          c.f.get_title("⟦t00042⟧", $.nn);
        } else if (R.bool((R.bool((R.cmp(R.int(c.f.fetch_achievement_rev(44, $.nn)), 1) >= 0)) && R.bool((R.cmp(c.f.check_achievement_rev(44, $.nn), 1) < 0))))) {
          $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET credits=credits WHERE username='")) + R.str($.nn))) + R.str("'")));
          c.f.wheelchair_award_credits2($.nn, 10);
          c.f.done_achievement_rev(44, 1, $.nn);
        }
      }
      if (R.bool(R.eq($.item, "⟦i01618⟧"))) {
        c.f.update_achievement_rev(45, $.nn, R.add(R.int(c.f.fetch_achievement_rev(45, $.nn)), 1));
        if (R.bool((R.bool((R.cmp(R.int(c.f.fetch_achievement_rev(45, $.nn)), 111) >= 0)) && R.bool((R.cmp(c.f.check_achievement_rev(45, $.nn), 999) < 0))))) {
          c.f.done_achievement_rev(45, 999, $.nn);
          $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET credits=credits+350 WHERE username='")) + R.str($.nn))) + R.str("'")));
          $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET credits2=credits2 WHERE username='")) + R.str($.nn))) + R.str("'")));
          c.f.get_title("⟦t00045⟧", $.nn);
        } else if (R.bool((R.bool((R.cmp(R.int(c.f.fetch_achievement_rev(45, $.nn)), 51) >= 0)) && R.bool((R.cmp(c.f.check_achievement_rev(45, $.nn), 2) < 0))))) {
          c.f.done_achievement_rev(45, 2, $.nn);
          $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET credits=credits+100 WHERE username='")) + R.str($.nn))) + R.str("'")));
          $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET credits2=credits2 WHERE username='")) + R.str($.nn))) + R.str("'")));
          c.f.get_title("⟦t00044⟧", $.nn);
        } else if (R.bool((R.bool((R.cmp(R.int(c.f.fetch_achievement_rev(45, $.nn)), 1) >= 0)) && R.bool((R.cmp(c.f.check_achievement_rev(45, $.nn), 1) < 0))))) {
          $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET credits=credits WHERE username='")) + R.str($.nn))) + R.str("'")));
          c.f.wheelchair_award_credits2($.nn, 10);
          c.f.done_achievement_rev(45, 1, $.nn);
        }
      }
      if (R.bool(R.eq($.item, "⟦i01624⟧"))) {
        c.f.update_achievement_rev(46, $.nn, R.add(R.int(c.f.fetch_achievement_rev(46, $.nn)), 1));
        if (R.bool((R.bool((R.cmp(R.int(c.f.fetch_achievement_rev(46, $.nn)), 111) >= 0)) && R.bool((R.cmp(c.f.check_achievement_rev(46, $.nn), 999) < 0))))) {
          c.f.done_achievement_rev(46, 999, $.nn);
          $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET credits=credits+350 WHERE username='")) + R.str($.nn))) + R.str("'")));
          $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET credits2=credits2 WHERE username='")) + R.str($.nn))) + R.str("'")));
          c.f.get_title("⟦t00047⟧", $.nn);
        } else if (R.bool((R.bool((R.cmp(R.int(c.f.fetch_achievement_rev(46, $.nn)), 51) >= 0)) && R.bool((R.cmp(c.f.check_achievement_rev(46, $.nn), 2) < 0))))) {
          c.f.done_achievement_rev(46, 2, $.nn);
          $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET credits=credits+100 WHERE username='")) + R.str($.nn))) + R.str("'")));
          $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET credits2=credits2 WHERE username='")) + R.str($.nn))) + R.str("'")));
          c.f.get_title("⟦t00046⟧", $.nn);
        } else if (R.bool((R.bool((R.cmp(R.int(c.f.fetch_achievement_rev(46, $.nn)), 1) >= 0)) && R.bool((R.cmp(c.f.check_achievement_rev(46, $.nn), 1) < 0))))) {
          $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET credits=credits WHERE username='")) + R.str($.nn))) + R.str("'")));
          c.f.wheelchair_award_credits2($.nn, 10);
          c.f.done_achievement_rev(46, 1, $.nn);
        }
      }
      if (R.bool(R.eq($.item, "⟦i00976⟧"))) {
        c.f.update_achievement_rev(47, $.nn, R.add(R.int(c.f.fetch_achievement_rev(47, $.nn)), 1));
        if (R.bool((R.bool((R.cmp(R.int(c.f.fetch_achievement_rev(47, $.nn)), 111) >= 0)) && R.bool((R.cmp(c.f.check_achievement_rev(47, $.nn), 999) < 0))))) {
          c.f.done_achievement_rev(47, 999, $.nn);
          $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET credits=credits+350 WHERE username='")) + R.str($.nn))) + R.str("'")));
          $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET credits2=credits2 WHERE username='")) + R.str($.nn))) + R.str("'")));
          c.f.get_title("⟦t00049⟧", $.nn);
        } else if (R.bool((R.bool((R.cmp(R.int(c.f.fetch_achievement_rev(47, $.nn)), 51) >= 0)) && R.bool((R.cmp(c.f.check_achievement_rev(47, $.nn), 2) < 0))))) {
          c.f.done_achievement_rev(47, 2, $.nn);
          $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET credits=credits+100 WHERE username='")) + R.str($.nn))) + R.str("'")));
          $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET credits2=credits2 WHERE username='")) + R.str($.nn))) + R.str("'")));
          c.f.get_title("⟦t00048⟧", $.nn);
        } else if (R.bool((R.bool((R.cmp(R.int(c.f.fetch_achievement_rev(47, $.nn)), 1) >= 0)) && R.bool((R.cmp(c.f.check_achievement_rev(47, $.nn), 1) < 0))))) {
          $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET credits=credits WHERE username='")) + R.str($.nn))) + R.str("'")));
          c.f.wheelchair_award_credits2($.nn, 10);
          c.f.done_achievement_rev(47, 1, $.nn);
        }
      }
      if (R.bool(R.eq($.item, "⟦i01493⟧"))) {
        c.f.update_achievement_rev(48, $.nn, R.add(R.int(c.f.fetch_achievement_rev(48, $.nn)), 1));
        if (R.bool((R.bool((R.cmp(R.int(c.f.fetch_achievement_rev(48, $.nn)), 111) >= 0)) && R.bool((R.cmp(c.f.check_achievement_rev(48, $.nn), 999) < 0))))) {
          c.f.done_achievement_rev(48, 999, $.nn);
          $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET credits=credits+350 WHERE username='")) + R.str($.nn))) + R.str("'")));
          $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET credits2=credits2 WHERE username='")) + R.str($.nn))) + R.str("'")));
          c.f.get_title("⟦t00051⟧", $.nn);
        } else if (R.bool((R.bool((R.cmp(R.int(c.f.fetch_achievement_rev(48, $.nn)), 51) >= 0)) && R.bool((R.cmp(c.f.check_achievement_rev(48, $.nn), 2) < 0))))) {
          c.f.done_achievement_rev(48, 2, $.nn);
          $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET credits=credits+100 WHERE username='")) + R.str($.nn))) + R.str("'")));
          $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET credits2=credits2 WHERE username='")) + R.str($.nn))) + R.str("'")));
          c.f.get_title("⟦t00050⟧", $.nn);
        } else if (R.bool((R.bool((R.cmp(R.int(c.f.fetch_achievement_rev(48, $.nn)), 1) >= 0)) && R.bool((R.cmp(c.f.check_achievement_rev(48, $.nn), 1) < 0))))) {
          $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET credits=credits WHERE username='")) + R.str($.nn))) + R.str("'")));
          c.f.wheelchair_award_credits2($.nn, 10);
          c.f.done_achievement_rev(48, 1, $.nn);
        }
      }
      if (R.bool(R.eq($.item, "⟦i01554⟧"))) {
        c.f.update_achievement_rev(49, $.nn, R.add(R.int(c.f.fetch_achievement_rev(49, $.nn)), 1));
        if (R.bool((R.bool((R.cmp(R.int(c.f.fetch_achievement_rev(49, $.nn)), 7) >= 0)) && R.bool((R.cmp(c.f.check_achievement_rev(49, $.nn), 999) < 0))))) {
          c.f.done_achievement_rev(49, 999, $.nn);
          $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET credits=credits+700 WHERE username='")) + R.str($.nn))) + R.str("'")));
          $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET credits2=credits2 WHERE username='")) + R.str($.nn))) + R.str("'")));
          c.f.get_title("⟦t00096⟧", $.nn);
        } else if (R.bool((R.bool((R.cmp(R.int(c.f.fetch_achievement_rev(49, $.nn)), 1) >= 0)) && R.bool((R.cmp(c.f.check_achievement_rev(49, $.nn), 1) < 0))))) {
          $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET credits=credits WHERE username='")) + R.str($.nn))) + R.str("'")));
          c.f.wheelchair_award_credits2($.nn, 100);
          c.f.done_achievement_rev(49, 1, $.nn);
        }
      }
      if (R.bool(R.eq($.item, "⟦i00504⟧"))) {
        c.f.update_achievement_rev(50, $.nn, R.add(R.int(c.f.fetch_achievement_rev(50, $.nn)), 1));
        if (R.bool((R.bool((R.cmp(R.int(c.f.fetch_achievement_rev(50, $.nn)), 7) >= 0)) && R.bool((R.cmp(c.f.check_achievement_rev(50, $.nn), 999) < 0))))) {
          c.f.done_achievement_rev(50, 999, $.nn);
          $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET credits=credits+700 WHERE username='")) + R.str($.nn))) + R.str("'")));
          $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET credits2=credits2 WHERE username='")) + R.str($.nn))) + R.str("'")));
          c.f.get_title("⟦t00097⟧", $.nn);
        } else if (R.bool((R.bool((R.cmp(R.int(c.f.fetch_achievement_rev(50, $.nn)), 1) >= 0)) && R.bool((R.cmp(c.f.check_achievement_rev(50, $.nn), 1) < 0))))) {
          $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET credits=credits WHERE username='")) + R.str($.nn))) + R.str("'")));
          c.f.wheelchair_award_credits2($.nn, 100);
          c.f.done_achievement_rev(50, 1, $.nn);
        }
      }
      if (R.bool(R.eq($.item, "⟦i01626⟧"))) {
        c.f.update_achievement_rev(51, $.nn, R.add(R.int(c.f.fetch_achievement_rev(51, $.nn)), 1));
        if (R.bool((R.bool((R.cmp(R.int(c.f.fetch_achievement_rev(51, $.nn)), 7) >= 0)) && R.bool((R.cmp(c.f.check_achievement_rev(51, $.nn), 999) < 0))))) {
          c.f.done_achievement_rev(51, 999, $.nn);
          $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET credits=credits+700 WHERE username='")) + R.str($.nn))) + R.str("'")));
          $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET credits2=credits2 WHERE username='")) + R.str($.nn))) + R.str("'")));
          c.f.get_title("⟦t00098⟧", $.nn);
        } else if (R.bool((R.bool((R.cmp(R.int(c.f.fetch_achievement_rev(51, $.nn)), 1) >= 0)) && R.bool((R.cmp(c.f.check_achievement_rev(51, $.nn), 1) < 0))))) {
          $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET credits=credits WHERE username='")) + R.str($.nn))) + R.str("'")));
          c.f.wheelchair_award_credits2($.nn, 100);
          c.f.done_achievement_rev(51, 1, $.nn);
        }
      }
      if (R.bool(R.eq($.item, "⟦i01675⟧"))) {
        c.f.update_achievement_rev(52, $.nn, R.add(R.int(c.f.fetch_achievement_rev(52, $.nn)), 1));
        if (R.bool((R.bool((R.cmp(R.int(c.f.fetch_achievement_rev(52, $.nn)), 7) >= 0)) && R.bool((R.cmp(c.f.check_achievement_rev(52, $.nn), 999) < 0))))) {
          c.f.done_achievement_rev(52, 999, $.nn);
          $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET credits=credits+700 WHERE username='")) + R.str($.nn))) + R.str("'")));
          $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET credits2=credits2 WHERE username='")) + R.str($.nn))) + R.str("'")));
          c.f.get_title("⟦t00122⟧", $.nn);
        } else if (R.bool((R.bool((R.cmp(R.int(c.f.fetch_achievement_rev(52, $.nn)), 1) >= 0)) && R.bool((R.cmp(c.f.check_achievement_rev(52, $.nn), 1) < 0))))) {
          $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET credits=credits WHERE username='")) + R.str($.nn))) + R.str("'")));
          c.f.wheelchair_award_credits2($.nn, 100);
          c.f.done_achievement_rev(52, 1, $.nn);
        }
      }
      if (R.bool(!R.bool(!R.bool($.c1)))) {
        $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET credits=credits+" + R.str($.c1) + " WHERE username='")) + R.str($.nn))) + R.str("'")));
      }
      if (R.bool(!R.bool(!R.bool($.c2)))) {
        c.f.wheelchair_award_credits2($.nn, $.c2);
      }
      return null;
      return null;
    } finally { R.release($); }
  });
  c.declare("check_club24_achievement", function rule_check_club24_achievement(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data"]);
    try {
      R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
      R.alias(R.slot($, "gtablepre"), R.slot(c.globals, "gtablepre"));
      R.alias(R.slot($, "titles_list"), R.slot(c.globals, "titles_list"));
      if (R.bool((R.bool((R.bool((R.bool(!R.bool($.data)) || R.bool(!R.bool((R.lookup($.data, "type") != null))))) || R.bool(!R.eq(R.at($.data, "type"), 0)))) || R.bool(!R.bool(R.lookup($.data, "name")))))) {
        return null;
      }
      $.para = R.copy(c.f.get_clbpara(R.at($.data, "clbpara")));
      if (R.bool(!R.eq((R.lookup($.para, "BGMBrand", true) ?? ""), "rixolamal", true))) {
        return null;
      }
      $.who = R.copy(c.f.ending_routes_achievement_account($.data));
      $.aid = 209;
      $.ach = R.copy(c.f.get_achlist($.aid));
      if (R.bool((R.bool((R.bool(!R.bool(R.lookup($.ach, "lvl"))) || R.bool(!R.bool((R.lookup($.titles_list, 123) != null))))) || R.bool(c.f.check_achievement_rev($.aid, $.who))))) {
        return null;
      }
      c.f.update_achievement_rev($.aid, $.who, 1);
      c.f.done_achievement_rev($.aid, 1, $.who);
      c.f.get_title(R.at(R.at($.ach, "title"), 0), $.who);
      $.c1 = R.int(R.at(R.at($.ach, "c1"), 0));
      $.c2 = R.int(R.at(R.at($.ach, "c2"), 0));
      if (R.bool($.c1)) {
        $.db.query(("UPDATE " + R.str($.gtablepre) + "users SET credits=credits+" + R.str($.c1) + " WHERE username='" + R.str($.who) + "'"));
      }
      if (R.bool($.c2)) {
        c.f.wheelchair_award_credits2($.who, $.c2);
      }
      return null;
    } finally { R.release($); }
  });
  c.declare("check_club25_achievement", function rule_check_club25_achievement(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["who","winmode","data"]);
    if (_args.length <= 2) $.data = null;
    try {
      R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
      R.alias(R.slot($, "tablepre"), R.slot(c.globals, "tablepre"));
      R.alias(R.slot($, "titles_list"), R.slot(c.globals, "titles_list"));
      if (R.bool(c.f.function_exists("race_account_name"))) {
        $.who = R.copy(c.f.race_account_name($.who));
      }
      if (R.bool((R.bool(!R.bool(c.f.in_array(R.int($.winmode), R.list([2, 3, 7]), true))) || R.bool(!R.bool((R.lookup($.titles_list, 124) != null)))))) {
        return null;
      }
      $.ach = R.copy(c.f.get_achlist(210));
      if (R.bool(!R.bool(R.lookup($.ach, "lvl")))) {
        return null;
      }
      if (R.bool(!R.bool($.data))) {
        $.escwho = R.copy(c.f.addslashes($.who));
        $.result = R.copy($.db.query(("SELECT * FROM " + R.str($.tablepre) + "players WHERE name='" + R.str($.escwho) + "' AND type=0")));
        $.data = R.copy($.db.fetch_array($.result));
      }
      if (R.bool((R.bool((R.bool((R.bool((R.bool(!R.bool($.data)) || R.bool(!R.eq(c.f.ending_routes_achievement_account($.data), $.who, true)))) || R.bool(!R.bool((R.lookup($.data, "type") != null))))) || R.bool(!R.eq(R.at($.data, "type"), 0)))) || R.bool((R.cmp(R.at($.data, "hp"), 0) <= 0))))) {
        return null;
      }
      $.para = R.copy(c.f.get_clbpara(R.at($.data, "clbpara")));
      if (R.bool((R.bool(!R.bool(R.lookup(R.lookup($.para, "achvars", true), "c25_trap_hit"))) || R.bool(!R.bool(R.lookup(R.lookup($.para, "achvars", true), "c25_food_hit")))))) {
        return null;
      }
      c.f.update_achievement_rev(210, $.who, 1, true);
      if (R.bool(c.f.check_achievement_rev(210, $.who))) {
        return null;
      }
      c.f.done_achievement_rev(210, 1, $.who);
      c.f.get_title(R.at(R.at($.ach, "title"), 0), $.who);
      return null;
    } finally { R.release($); }
  });
  c.declare("check_end_achievement_rev", function rule_check_end_achievement_rev(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["w","m","data"], [2]);
    if (_args.length <= 2) $.data = null;
    try {
      R.alias(R.slot($, "now"), R.slot(c.globals, "now"));
      R.alias(R.slot($, "validtime"), R.slot(c.globals, "validtime"));
      R.alias(R.slot($, "starttime"), R.slot(c.globals, "starttime"));
      R.alias(R.slot($, "gamecfg"), R.slot(c.globals, "gamecfg"));
      R.alias(R.slot($, "name"), R.slot(c.globals, "name"));
      R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
      R.alias(R.slot($, "gtablepre"), R.slot(c.globals, "gtablepre"));
      $.w = R.copy(c.f.ending_routes_achievement_account($.data, $.w));
      $.new_route = R.copy(c.f.ending_routes_check_end_achievement($.w, $.m, $.data));
      $.c1 = R.copy(($.c2 = 0));
      $.done = 0;
      if (R.bool((R.bool(!R.bool(!R.bool(R.lookup($.data, "clbpara")))) && R.bool(!R.bool(c.f.is_array(R.at($.data, "clbpara"))))))) {
        R.child(R.slot($, "data"), "clbpara").value = R.copy(c.f.get_clbpara(R.at($.data, "clbpara")));
      }
      c.f.check_club24_achievement($.data);
      c.f.check_club25_achievement($.w, $.m, $.data);
      if (R.bool(R.eq($.m, 2))) {
        $.aid = 16;
        $.alvl = R.copy(c.f.check_achievement_rev($.aid, $.w));
        $.achlist = R.copy(c.f.get_achlist($.aid));
        $.avars = R.add(c.f.fetch_achievement_rev($.aid, $.w), 1);
        c.f.update_achievement_rev($.aid, $.w, $.avars);
        _loop3: while (R.bool((R.bool((R.bool((R.bool(!R.bool($.alvl)) && R.bool($.avars))) || R.bool((R.bool(R.eq($.alvl, 1)) && R.bool((R.cmp($.avars, 17) >= 0)))))) || R.bool((R.bool(R.eq($.alvl, 2)) && R.bool((R.cmp($.avars, 177) >= 0))))))) {
          c.tick();
          $.done = 1;
          if (R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.achlist, "title", true), $.alvl))))) {
            c.f.get_title(R.at(R.at($.achlist, "title"), $.alvl), $.w);
          }
          R.modify(R.slot($, "c1"), "+", R.at(R.at($.achlist, "c1"), $.alvl));
          R.modify(R.slot($, "c2"), "+", R.at(R.at($.achlist, "c2"), $.alvl));
          R.increment(R.slot($, "alvl"), 1, true);
        }
        if (R.bool($.done)) {
          c.f.done_achievement_rev($.aid, $.alvl, $.w);
        }
        $.done = 0;
      }
      if (R.bool(R.eq($.m, 5))) {
        $.aid = 17;
        $.alvl = R.copy(c.f.check_achievement_rev($.aid, $.w));
        $.achlist = R.copy(c.f.get_achlist($.aid));
        $.avars = R.add(c.f.fetch_achievement_rev($.aid, $.w), 1);
        c.f.update_achievement_rev($.aid, $.w, $.avars);
        _loop4: while (R.bool((R.bool((R.bool(!R.bool($.alvl)) && R.bool($.avars))) || R.bool((R.bool(R.eq($.alvl, 1)) && R.bool((R.cmp($.avars, 7) >= 0))))))) {
          c.tick();
          $.done = 1;
          if (R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.achlist, "title", true), $.alvl))))) {
            c.f.get_title(R.at(R.at($.achlist, "title"), $.alvl), $.w);
          }
          R.modify(R.slot($, "c1"), "+", R.at(R.at($.achlist, "c1"), $.alvl));
          R.modify(R.slot($, "c2"), "+", R.at(R.at($.achlist, "c2"), $.alvl));
          R.increment(R.slot($, "alvl"), 1, true);
        }
        if (R.bool($.done)) {
          c.f.done_achievement_rev($.aid, $.alvl, $.w);
        }
        $.done = 0;
      }
      if (R.bool((R.bool(R.eq($.m, 3)) && R.bool(!R.bool($.new_route))))) {
        $.aid = 18;
        $.alvl = R.copy(c.f.check_achievement_rev($.aid, $.w));
        $.achlist = R.copy(c.f.get_achlist($.aid));
        $.avars = R.add(c.f.fetch_achievement_rev($.aid, $.w), 1);
        c.f.update_achievement_rev($.aid, $.w, $.avars);
        _loop5: while (R.bool((R.bool((R.bool((R.bool(!R.bool($.alvl)) && R.bool($.avars))) || R.bool((R.bool(R.eq($.alvl, 1)) && R.bool((R.cmp($.avars, 17) >= 0)))))) || R.bool((R.bool(R.eq($.alvl, 2)) && R.bool((R.cmp($.avars, 77) >= 0))))))) {
          c.tick();
          $.done = 1;
          if (R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.achlist, "title", true), $.alvl))))) {
            c.f.get_title(R.at(R.at($.achlist, "title"), $.alvl), $.w);
          }
          R.modify(R.slot($, "c1"), "+", R.at(R.at($.achlist, "c1"), $.alvl));
          R.modify(R.slot($, "c2"), "+", R.at(R.at($.achlist, "c2"), $.alvl));
          R.increment(R.slot($, "alvl"), 1, true);
        }
        if (R.bool($.done)) {
          c.f.done_achievement_rev($.aid, $.alvl, $.w);
        }
        $.done = 0;
      }
      if (R.bool((R.bool((R.bool(R.eq($.m, 3)) && R.bool(!R.bool($.new_route)))) && R.bool(!R.bool(!R.bool($.data)))))) {
        $.aid = 202;
        $.alvl = R.copy(c.f.check_achievement_rev($.aid, $.w));
        $.achlist = R.copy(c.f.get_achlist($.aid));
        $.timeused = (R.num($.now) - R.num($.starttime));
        $.avars = R.copy(c.f.fetch_achievement_rev($.aid, $.w));
        if (R.bool((R.bool(!R.bool($.avars)) || R.bool((R.cmp($.timeused, $.avars) < 0))))) {
          c.f.update_achievement_rev($.aid, $.w, $.timeused);
        }
        _loop6: while (R.bool((R.bool(!R.bool($.alvl)) && R.bool((R.cmp($.timeused, 1500) <= 0))))) {
          c.tick();
          $.done = 1;
          if (R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.achlist, "title", true), $.alvl))))) {
            c.f.get_title(R.at(R.at($.achlist, "title"), $.alvl), $.w);
          }
          R.modify(R.slot($, "c1"), "+", R.at(R.at($.achlist, "c1"), $.alvl));
          R.modify(R.slot($, "c2"), "+", R.at(R.at($.achlist, "c2"), $.alvl));
          R.increment(R.slot($, "alvl"), 1, true);
        }
        if (R.bool($.done)) {
          c.f.done_achievement_rev($.aid, $.alvl, $.w);
        }
        $.done = 0;
      }
      if (R.bool((R.bool((R.bool((R.bool(!R.bool(!R.bool($.data))) && R.bool(!R.bool(R.lookup(R.lookup(R.lookup($.data, "clbpara", true), "achvars", true), "immix"))))) && R.bool(!R.bool(R.lookup(R.lookup(R.lookup($.data, "clbpara", true), "achvars", true), "team"))))) && R.bool((R.bool(R.eq($.m, 3)) || R.bool(R.eq($.m, 7))))))) {
        $.aid = 206;
        $.alvl = R.copy(c.f.check_achievement_rev($.aid, $.w));
        $.achlist = R.copy(c.f.get_achlist($.aid));
        $.avars = R.add(c.f.fetch_achievement_rev($.aid, $.w), 1);
        c.f.update_achievement_rev($.aid, $.w, $.avars);
        _loop7: while (R.bool(!R.bool($.alvl))) {
          c.tick();
          $.done = 1;
          if (R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.achlist, "title", true), $.alvl))))) {
            c.f.get_title(R.at(R.at($.achlist, "title"), $.alvl), $.w);
          }
          R.modify(R.slot($, "c1"), "+", R.at(R.at($.achlist, "c1"), $.alvl));
          R.modify(R.slot($, "c2"), "+", R.at(R.at($.achlist, "c2"), $.alvl));
          R.increment(R.slot($, "alvl"), 1, true);
        }
        if (R.bool($.done)) {
          c.f.done_achievement_rev($.aid, $.alvl, $.w);
        }
        $.done = 0;
      }
      if (R.bool((R.bool((R.bool(!R.bool(!R.bool($.data))) && R.bool(!R.bool(R.lookup(R.lookup(R.lookup($.data, "clbpara", true), "achvars", true), "kill_minion"))))) && R.bool((R.bool(R.eq($.m, 3)) || R.bool(R.eq($.m, 7))))))) {
        $.aid = 207;
        $.alvl = R.copy(c.f.check_achievement_rev($.aid, $.w));
        $.achlist = R.copy(c.f.get_achlist($.aid));
        $.avars = R.add(c.f.fetch_achievement_rev($.aid, $.w), 1);
        c.f.update_achievement_rev($.aid, $.w, $.avars);
        _loop8: while (R.bool(!R.bool($.alvl))) {
          c.tick();
          $.done = 1;
          if (R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.achlist, "title", true), $.alvl))))) {
            c.f.get_title(R.at(R.at($.achlist, "title"), $.alvl), $.w);
          }
          R.modify(R.slot($, "c1"), "+", R.at(R.at($.achlist, "c1"), $.alvl));
          R.modify(R.slot($, "c2"), "+", R.at(R.at($.achlist, "c2"), $.alvl));
          R.increment(R.slot($, "alvl"), 1, true);
        }
        if (R.bool($.done)) {
          c.f.done_achievement_rev($.aid, $.alvl, $.w);
        }
        $.done = 0;
      }
      if (R.bool((R.bool(R.eq($.m, 7)) && R.bool(!R.bool($.new_route))))) {
        $.aid = 19;
        $.alvl = R.copy(c.f.check_achievement_rev($.aid, $.w));
        $.achlist = R.copy(c.f.get_achlist($.aid));
        $.avars = R.add(c.f.fetch_achievement_rev($.aid, $.w), 1);
        c.f.update_achievement_rev($.aid, $.w, $.avars);
        _loop9: while (R.bool((R.bool((R.bool((R.bool(!R.bool($.alvl)) && R.bool($.avars))) || R.bool((R.bool(R.eq($.alvl, 1)) && R.bool((R.cmp($.avars, 17) >= 0)))))) || R.bool((R.bool(R.eq($.alvl, 2)) && R.bool((R.cmp($.avars, 77) >= 0))))))) {
          c.tick();
          $.done = 1;
          if (R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.achlist, "title", true), $.alvl))))) {
            c.f.get_title(R.at(R.at($.achlist, "title"), $.alvl), $.w);
          }
          R.modify(R.slot($, "c1"), "+", R.at(R.at($.achlist, "c1"), $.alvl));
          R.modify(R.slot($, "c2"), "+", R.at(R.at($.achlist, "c2"), $.alvl));
          R.increment(R.slot($, "alvl"), 1, true);
        }
        if (R.bool($.done)) {
          c.f.done_achievement_rev($.aid, $.alvl, $.w);
        }
        $.done = 0;
      }
      if (R.bool((R.bool((R.bool(R.eq($.m, 7)) && R.bool(!R.bool($.new_route)))) && R.bool(!R.bool(!R.bool($.data)))))) {
        $.aid = 203;
        $.alvl = R.copy(c.f.check_achievement_rev($.aid, $.w));
        $.achlist = R.copy(c.f.get_achlist($.aid));
        $.timeused = (R.num($.now) - R.num($.starttime));
        $.avars = R.copy(c.f.fetch_achievement_rev($.aid, $.w));
        if (R.bool((R.bool(!R.bool($.avars)) || R.bool((R.cmp($.timeused, $.avars) < 0))))) {
          c.f.update_achievement_rev($.aid, $.w, $.timeused);
        }
        _loop10: while (R.bool((R.bool(!R.bool($.alvl)) && R.bool((R.cmp($.timeused, 3300) <= 0))))) {
          c.tick();
          $.done = 1;
          if (R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.achlist, "title", true), $.alvl))))) {
            c.f.get_title(R.at(R.at($.achlist, "title"), $.alvl), $.w);
          }
          R.modify(R.slot($, "c1"), "+", R.at(R.at($.achlist, "c1"), $.alvl));
          R.modify(R.slot($, "c2"), "+", R.at(R.at($.achlist, "c2"), $.alvl));
          R.increment(R.slot($, "alvl"), 1, true);
        }
        if (R.bool($.done)) {
          c.f.done_achievement_rev($.aid, $.alvl, $.w);
        }
        $.done = 0;
      }
      if (R.bool((R.bool(!R.bool(!R.bool($.data))) && R.bool((R.bool(R.eq($.m, 3)) || R.bool(R.eq($.m, 7))))))) {
        c.f.daily_bingo_event(R.slot($, "data"), 603);
      }
      if (R.bool(!R.bool(!R.bool($.c1)))) {
        $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET credits=credits+" + R.str($.c1) + " WHERE username='")) + R.str($.w))) + R.str("'")));
      }
      if (R.bool(!R.bool(!R.bool($.c2)))) {
        c.f.wheelchair_award_credits2($.w, $.c2);
      }
      return null;
      return null;
    } finally { R.release($); }
  });
  c.declare("check_battle_achievement_rev", function rule_check_battle_achievement_rev(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["pa","pd"], [0]);
    try {
      R.alias(R.slot($, "gamestate"), R.slot(c.globals, "gamestate"));
      R.alias(R.slot($, "gamecfg"), R.slot(c.globals, "gamecfg"));
      R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
      R.alias(R.slot($, "gtablepre"), R.slot(c.globals, "gtablepre"));
      $.is_npc = R.copy(R.at($.pd, "type"));
      $.nn = R.copy(c.f.ending_routes_achievement_account($.pa));
      $.is_tplayer = R.copy((R.bool(R.eq(R.at($.pa, "ip"), R.at($.pd, "ip"))) ? 0 : 1));
      if (R.bool($.is_npc)) {
        $.tasks = R.list([601, 714, 718]);
        if (R.bool(R.eq($.is_npc, 92))) {
          R.child(R.slot($, "tasks")).value = 605;
        }
        c.f.daily_bingo_event(R.slot($, "pa"), $.tasks, (R.lookup($.pa, "tr_weapon_kind", true) ?? null));
      } else if (R.bool((R.bool(!R.eq(R.at($.pd, "name"), $.nn)) && R.bool($.is_tplayer)))) {
        c.f.daily_bingo_event(R.slot($, "pa"), (R.bool((R.bool(R.eq(R.at($.pd, "state"), 26)) || R.bool(R.eq(R.at($.pd, "state"), 27)))) ? R.list([602, 606]) : 602));
      }
      if (R.bool((R.bool(c.f.function_exists("get_current_ruleset_id")) && R.bool(R.eq(c.f.get_current_ruleset_id(), "FLASH", true))))) {
        return null;
      }
      c.f.ending_routes_check_kill_achievement($.pa, $.pd);
      $.killname = R.copy(R.at($.pd, "name"));
      $.wp = R.copy((R.bool((R.lookup($.pa, "wep_name") != null)) ? R.at($.pa, "wep_name") : R.at($.pa, "wep")));
      $.c1 = R.copy(($.c2 = 0));
      if (R.bool((R.bool(!R.bool($.is_npc)) && R.bool(!R.eq(R.at($.pd, "name"), $.nn))))) {
        $.done = 0;
        $.aid = 2;
        $.alvl = R.copy(c.f.check_achievement_rev($.aid, $.nn));
        $.achlist = R.copy(c.f.get_achlist($.aid));
        $.avars = R.add(c.f.fetch_achievement_rev($.aid, $.nn), 1);
        c.f.update_achievement_rev($.aid, $.nn, $.avars);
        _loop11: while (R.bool((R.bool((R.bool((R.bool(!R.bool($.alvl)) && R.bool((R.cmp($.avars, 10) >= 0)))) || R.bool((R.bool(R.eq($.alvl, 1)) && R.bool((R.cmp($.avars, 100) >= 0)))))) || R.bool((R.bool(R.eq($.alvl, 2)) && R.bool((R.cmp($.avars, 1000) >= 0))))))) {
          c.tick();
          $.done = 1;
          if (R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.achlist, "title", true), $.alvl))))) {
            c.f.get_title(R.at(R.at($.achlist, "title"), $.alvl), $.nn);
          }
          R.modify(R.slot($, "c1"), "+", R.at(R.at($.achlist, "c1"), $.alvl));
          R.modify(R.slot($, "c2"), "+", R.at(R.at($.achlist, "c2"), $.alvl));
          R.increment(R.slot($, "alvl"), 1, true);
        }
        if (R.bool($.done)) {
          c.f.done_achievement_rev($.aid, $.alvl, $.nn);
        }
        $.done = 0;
        if (R.bool(!R.bool(!R.bool(R.lookup($.pd, "killnum"))))) {
          $.aid = 60;
          $.alvl = R.copy(c.f.check_achievement_rev($.aid, $.nn));
          $.achlist = R.copy(c.f.get_achlist($.aid));
          $.avars = R.add(c.f.fetch_achievement_rev($.aid, $.nn), 1);
          c.f.update_achievement_rev($.aid, $.nn, $.avars);
          _loop12: while (R.bool((R.bool((R.bool((R.bool(!R.bool($.alvl)) && R.bool((R.cmp($.avars, 1) >= 0)))) || R.bool((R.bool(R.eq($.alvl, 1)) && R.bool((R.cmp($.avars, 10) >= 0)))))) || R.bool((R.bool(R.eq($.alvl, 2)) && R.bool((R.cmp($.avars, 100) >= 0))))))) {
            c.tick();
            $.done = 1;
            if (R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.achlist, "title", true), $.alvl))))) {
              c.f.get_title(R.at(R.at($.achlist, "title"), $.alvl), $.nn);
            }
            R.modify(R.slot($, "c1"), "+", R.at(R.at($.achlist, "c1"), $.alvl));
            R.modify(R.slot($, "c2"), "+", R.at(R.at($.achlist, "c2"), $.alvl));
            R.increment(R.slot($, "alvl"), 1, true);
          }
          if (R.bool($.done)) {
            c.f.done_achievement_rev($.aid, $.alvl, $.nn);
          }
          $.done = 0;
        }
        if (R.bool(R.eq($.gamestate, 50))) {
          $.aid = 61;
          $.alvl = R.copy(c.f.check_achievement_rev($.aid, $.nn));
          $.achlist = R.copy(c.f.get_achlist($.aid));
          $.avars = R.add(c.f.fetch_achievement_rev($.aid, $.nn), 1);
          c.f.update_achievement_rev($.aid, $.nn, $.avars);
          _loop13: while (R.bool((R.bool((R.bool((R.bool(!R.bool($.alvl)) && R.bool((R.cmp($.avars, 1) >= 0)))) || R.bool((R.bool(R.eq($.alvl, 1)) && R.bool((R.cmp($.avars, 10) >= 0)))))) || R.bool((R.bool(R.eq($.alvl, 2)) && R.bool((R.cmp($.avars, 100) >= 0))))))) {
            c.tick();
            $.done = 1;
            if (R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.achlist, "title", true), $.alvl))))) {
              c.f.get_title(R.at(R.at($.achlist, "title"), $.alvl), $.nn);
            }
            R.modify(R.slot($, "c1"), "+", R.at(R.at($.achlist, "c1"), $.alvl));
            R.modify(R.slot($, "c2"), "+", R.at(R.at($.achlist, "c2"), $.alvl));
            R.increment(R.slot($, "alvl"), 1, true);
          }
          if (R.bool($.done)) {
            c.f.done_achievement_rev($.aid, $.alvl, $.nn);
          }
          $.done = 0;
        }
        if (R.bool(R.eq(R.at($.pd, "state"), 26))) {
          $.aid = 62;
          $.alvl = R.copy(c.f.check_achievement_rev($.aid, $.nn));
          $.achlist = R.copy(c.f.get_achlist($.aid));
          $.avars = R.add(c.f.fetch_achievement_rev($.aid, $.nn), 1);
          c.f.update_achievement_rev($.aid, $.nn, $.avars);
          _loop14: while (R.bool((R.bool((R.bool((R.bool(!R.bool($.alvl)) && R.bool((R.cmp($.avars, 1) >= 0)))) || R.bool((R.bool(R.eq($.alvl, 1)) && R.bool((R.cmp($.avars, 10) >= 0)))))) || R.bool((R.bool(R.eq($.alvl, 2)) && R.bool((R.cmp($.avars, 100) >= 0))))))) {
            c.tick();
            $.done = 1;
            if (R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.achlist, "title", true), $.alvl))))) {
              c.f.get_title(R.at(R.at($.achlist, "title"), $.alvl), $.nn);
            }
            R.modify(R.slot($, "c1"), "+", R.at(R.at($.achlist, "c1"), $.alvl));
            R.modify(R.slot($, "c2"), "+", R.at(R.at($.achlist, "c2"), $.alvl));
            R.increment(R.slot($, "alvl"), 1, true);
          }
          if (R.bool($.done)) {
            c.f.done_achievement_rev($.aid, $.alvl, $.nn);
          }
          $.done = 0;
        }
        if (R.bool(R.eq(R.at($.pd, "state"), 27))) {
          $.aid = 63;
          $.alvl = R.copy(c.f.check_achievement_rev($.aid, $.nn));
          $.achlist = R.copy(c.f.get_achlist($.aid));
          $.avars = R.add(c.f.fetch_achievement_rev($.aid, $.nn), 1);
          c.f.update_achievement_rev($.aid, $.nn, $.avars);
          _loop15: while (R.bool((R.bool((R.bool((R.bool(!R.bool($.alvl)) && R.bool((R.cmp($.avars, 1) >= 0)))) || R.bool((R.bool(R.eq($.alvl, 1)) && R.bool((R.cmp($.avars, 10) >= 0)))))) || R.bool((R.bool(R.eq($.alvl, 2)) && R.bool((R.cmp($.avars, 100) >= 0))))))) {
            c.tick();
            $.done = 1;
            if (R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.achlist, "title", true), $.alvl))))) {
              c.f.get_title(R.at(R.at($.achlist, "title"), $.alvl), $.nn);
            }
            R.modify(R.slot($, "c1"), "+", R.at(R.at($.achlist, "c1"), $.alvl));
            R.modify(R.slot($, "c2"), "+", R.at(R.at($.achlist, "c2"), $.alvl));
            R.increment(R.slot($, "alvl"), 1, true);
          }
          if (R.bool($.done)) {
            c.f.done_achievement_rev($.aid, $.alvl, $.nn);
          }
          $.done = 0;
        }
        if (R.bool(R.eq(R.at($.pd, "state"), 28))) {
          $.aid = 64;
          $.alvl = R.copy(c.f.check_achievement_rev($.aid, $.nn));
          $.achlist = R.copy(c.f.get_achlist($.aid));
          $.avars = R.add(c.f.fetch_achievement_rev($.aid, $.nn), 1);
          c.f.update_achievement_rev($.aid, $.nn, $.avars);
          _loop16: while (R.bool((R.bool(!R.bool($.alvl)) && R.bool((R.cmp($.avars, 1) >= 0))))) {
            c.tick();
            $.done = 1;
            if (R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.achlist, "title", true), $.alvl))))) {
              c.f.get_title(R.at(R.at($.achlist, "title"), $.alvl), $.nn);
            }
            R.modify(R.slot($, "c1"), "+", R.at(R.at($.achlist, "c1"), $.alvl));
            R.modify(R.slot($, "c2"), "+", R.at(R.at($.achlist, "c2"), $.alvl));
            R.increment(R.slot($, "alvl"), 1, true);
          }
          if (R.bool($.done)) {
            c.f.done_achievement_rev($.aid, $.alvl, $.nn);
          }
          $.done = 0;
        }
        if (R.bool(!R.bool(!R.bool(R.lookup(R.lookup(R.lookup($.pd, "clbpara", true), "achvars", true), "hack"))))) {
          $.aid = 65;
          $.alvl = R.copy(c.f.check_achievement_rev($.aid, $.nn));
          $.achlist = R.copy(c.f.get_achlist($.aid));
          $.avars = R.add(c.f.fetch_achievement_rev($.aid, $.nn), 1);
          c.f.update_achievement_rev($.aid, $.nn, $.avars);
          _loop17: while (R.bool((R.bool((R.bool((R.bool(!R.bool($.alvl)) && R.bool((R.cmp($.avars, 1) >= 0)))) || R.bool((R.bool(R.eq($.alvl, 1)) && R.bool((R.cmp($.avars, 10) >= 0)))))) || R.bool((R.bool(R.eq($.alvl, 2)) && R.bool((R.cmp($.avars, 100) >= 0))))))) {
            c.tick();
            $.done = 1;
            if (R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.achlist, "title", true), $.alvl))))) {
              c.f.get_title(R.at(R.at($.achlist, "title"), $.alvl), $.nn);
            }
            R.modify(R.slot($, "c1"), "+", R.at(R.at($.achlist, "c1"), $.alvl));
            R.modify(R.slot($, "c2"), "+", R.at(R.at($.achlist, "c2"), $.alvl));
            R.increment(R.slot($, "alvl"), 1, true);
          }
          if (R.bool($.done)) {
            c.f.done_achievement_rev($.aid, $.alvl, $.nn);
          }
          $.done = 0;
        }
        if (R.bool(!R.bool(!R.bool(R.lookup(R.lookup(R.lookup($.pd, "clbpara", true), "achvars", true), "wthchange"))))) {
          $.aid = 66;
          $.alvl = R.copy(c.f.check_achievement_rev($.aid, $.nn));
          $.achlist = R.copy(c.f.get_achlist($.aid));
          $.avars = R.add(c.f.fetch_achievement_rev($.aid, $.nn), 1);
          c.f.update_achievement_rev($.aid, $.nn, $.avars);
          _loop18: while (R.bool((R.bool((R.bool((R.bool(!R.bool($.alvl)) && R.bool((R.cmp($.avars, 1) >= 0)))) || R.bool((R.bool(R.eq($.alvl, 1)) && R.bool((R.cmp($.avars, 10) >= 0)))))) || R.bool((R.bool(R.eq($.alvl, 2)) && R.bool((R.cmp($.avars, 100) >= 0))))))) {
            c.tick();
            $.done = 1;
            if (R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.achlist, "title", true), $.alvl))))) {
              c.f.get_title(R.at(R.at($.achlist, "title"), $.alvl), $.nn);
            }
            R.modify(R.slot($, "c1"), "+", R.at(R.at($.achlist, "c1"), $.alvl));
            R.modify(R.slot($, "c2"), "+", R.at(R.at($.achlist, "c2"), $.alvl));
            R.increment(R.slot($, "alvl"), 1, true);
          }
          if (R.bool($.done)) {
            c.f.done_achievement_rev($.aid, $.alvl, $.nn);
          }
          $.done = 0;
        }
        if (R.bool((R.bool(!R.bool(!R.bool(R.lookup(R.lookup(R.lookup($.pd, "clbpara", true), "achvars", true), "thiphase")))) && R.bool($.is_tplayer)))) {
          $.aid = 67;
          $.alvl = R.copy(c.f.check_achievement_rev($.aid, $.nn));
          $.achlist = R.copy(c.f.get_achlist($.aid));
          if (R.bool(!R.bool($.alvl))) {
            $.done = 1;
            if (R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.achlist, "title", true), $.alvl))))) {
              c.f.get_title(R.at(R.at($.achlist, "title"), $.alvl), $.nn);
            }
            R.modify(R.slot($, "c1"), "+", R.at(R.at($.achlist, "c1"), $.alvl));
            R.modify(R.slot($, "c2"), "+", R.at(R.at($.achlist, "c2"), $.alvl));
            R.increment(R.slot($, "alvl"), 1, true);
          } else if (R.bool((R.cmp(R.at($.pa, "validtime"), R.at($.pd, "validtime")) >= 0))) {
            $.avars = R.add(c.f.fetch_achievement_rev($.aid, $.nn), 1);
            c.f.update_achievement_rev($.aid, $.nn, $.avars);
            _loop19: while (R.bool((R.bool((R.bool(R.eq($.alvl, 1)) && R.bool((R.cmp($.avars, 1) >= 0)))) || R.bool((R.bool(R.eq($.alvl, 2)) && R.bool((R.cmp($.avars, 13) >= 0))))))) {
              c.tick();
              $.done = 1;
              if (R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.achlist, "title", true), $.alvl))))) {
                c.f.get_title(R.at(R.at($.achlist, "title"), $.alvl), $.nn);
              }
              R.modify(R.slot($, "c1"), "+", R.at(R.at($.achlist, "c1"), $.alvl));
              R.modify(R.slot($, "c2"), "+", R.at(R.at($.achlist, "c2"), $.alvl));
              R.increment(R.slot($, "alvl"), 1, true);
            }
          }
          if (R.bool($.done)) {
            c.f.done_achievement_rev($.aid, $.alvl, $.nn);
          }
          $.done = 0;
        }
        if (R.bool((R.bool((R.bool(!R.bool(!R.bool(R.lookup(R.lookup(R.lookup($.pa, "clbpara", true), "achvars", true), "kill_n14")))) && R.bool(!R.bool(!R.bool(R.lookup(R.lookup(R.lookup($.pd, "clbpara", true), "achvars", true), "corpse_n14")))))) && R.bool($.is_tplayer)))) {
          $.aid = 68;
          $.alvl = R.copy(c.f.check_achievement_rev($.aid, $.nn));
          $.achlist = R.copy(c.f.get_achlist($.aid));
          $.avars = R.add(c.f.fetch_achievement_rev($.aid, $.nn), 1);
          c.f.update_achievement_rev($.aid, $.nn, $.avars);
          _loop20: while (R.bool((R.bool(!R.bool($.alvl)) && R.bool((R.cmp($.avars, 1) >= 0))))) {
            c.tick();
            $.done = 1;
            if (R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.achlist, "title", true), $.alvl))))) {
              c.f.get_title(R.at(R.at($.achlist, "title"), $.alvl), $.nn);
            }
            R.modify(R.slot($, "c1"), "+", R.at(R.at($.achlist, "c1"), $.alvl));
            R.modify(R.slot($, "c2"), "+", R.at(R.at($.achlist, "c2"), $.alvl));
            R.increment(R.slot($, "alvl"), 1, true);
          }
          if (R.bool($.done)) {
            c.f.done_achievement_rev($.aid, $.alvl, $.nn);
          }
          $.done = 0;
        }
        if (R.bool((R.bool((R.bool(!R.bool(!R.bool(R.lookup(R.lookup(R.lookup($.pd, "clbpara", true), "achvars", true), "gacha_sr")))) || R.bool(!R.bool(!R.bool(R.lookup(R.lookup(R.lookup($.pd, "clbpara", true), "achvars", true), "gacha_ssr")))))) && R.bool($.is_tplayer)))) {
          $.aid = 69;
          $.alvl = R.copy(c.f.check_achievement_rev($.aid, $.nn));
          $.achlist = R.copy(c.f.get_achlist($.aid));
          if (R.bool((R.bool(!R.bool($.alvl)) || R.bool((R.bool(R.eq($.alvl, 1)) && R.bool(!R.bool(!R.bool(R.lookup(R.lookup(R.lookup($.pd, "clbpara", true), "achvars", true), "gacha_ssr"))))))))) {
            $.done = 1;
            if (R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.achlist, "title", true), $.alvl))))) {
              c.f.get_title(R.at(R.at($.achlist, "title"), $.alvl), $.nn);
            }
            R.modify(R.slot($, "c1"), "+", R.at(R.at($.achlist, "c1"), $.alvl));
            R.modify(R.slot($, "c2"), "+", R.at(R.at($.achlist, "c2"), $.alvl));
            R.increment(R.slot($, "alvl"), 1, true);
          } else if (R.bool((R.bool(!R.bool(!R.bool(R.lookup(R.lookup(R.lookup($.pd, "clbpara", true), "achvars", true), "gacha_ssr")))) && R.bool((R.cmp(R.at($.pa, "validtime"), R.at($.pd, "validtime")) >= 0))))) {
            $.avars = R.add(c.f.fetch_achievement_rev($.aid, $.nn), 1);
            c.f.update_achievement_rev($.aid, $.nn, $.avars);
            $.done = 1;
            if (R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.achlist, "title", true), $.alvl))))) {
              c.f.get_title(R.at(R.at($.achlist, "title"), $.alvl), $.nn);
            }
            R.modify(R.slot($, "c1"), "+", R.at(R.at($.achlist, "c1"), $.alvl));
            R.modify(R.slot($, "c2"), "+", R.at(R.at($.achlist, "c2"), $.alvl));
            R.increment(R.slot($, "alvl"), 1, true);
          }
          if (R.bool($.done)) {
            c.f.done_achievement_rev($.aid, $.alvl, $.nn);
          }
          $.done = 0;
        }
      }
      if (R.bool(!R.bool($.is_npc))) {
        $.result = R.copy($.db.query(("SELECT nicksrev FROM " + R.str($.gtablepre) + "users WHERE username = '" + R.str($.killname) + "'")));
        $.ns = R.copy(c.f.get_clbpara($.db.result($.result, 0)));
        if (R.bool((R.bool(c.f.in_array(105, (R.lookup($.ns, "nicks", true) ?? R.record()))) && R.bool(R.eq($.wp, "⟦i01551⟧"))))) {
          c.f.update_achievement_rev(31, $.nn, R.add(R.int(c.f.fetch_achievement_rev(31, $.nn)), 1));
          if (R.bool((R.bool((R.cmp(R.int(c.f.fetch_achievement_rev(31, $.nn)), 1) >= 0)) && R.bool((R.cmp(c.f.check_achievement_rev(31, $.nn), 999) < 0))))) {
            c.f.done_achievement_rev(31, 999, $.nn);
            c.f.get_title("⟦t00100⟧", $.nn);
            c.f.get_title("⟦t00123⟧", $.killname);
          }
        }
      }
      if (R.bool(!R.bool($.is_npc))) {
        $.result = R.copy($.db.query(("SELECT nicksrev FROM " + R.str($.gtablepre) + "users WHERE username = '" + R.str($.killname) + "'")));
        $.ns1 = R.copy(c.f.get_clbpara($.db.result($.result, 0)));
        $.result = R.copy($.db.query(("SELECT nicksrev FROM " + R.str($.gtablepre) + "users WHERE username = '" + R.str($.nn) + "'")));
        $.ns2 = R.copy(c.f.get_clbpara($.db.result($.result, 0)));
        if (R.bool((R.bool(c.f.in_array(117, (R.lookup($.ns2, "nicks", true) ?? R.record()))) || R.bool(c.f.in_array(117, (R.lookup($.ns1, "nicks", true) ?? R.record())))))) {
          if (R.bool((R.cmp(c.f.check_achievement_rev(32, $.nn), 999) < 0))) {
            c.f.done_achievement_rev(32, 999, $.nn);
          }
          if (R.bool((R.cmp(c.f.check_achievement_rev(32, $.killname), 999) < 0))) {
            c.f.done_achievement_rev(32, 999, $.killname);
          }
          c.f.get_title("⟦t00118⟧", $.nn);
          c.f.get_title("⟦t00118⟧", $.killname);
        }
      }
      if (R.bool($.is_npc)) {
        c.f.update_achievement_rev(3, $.nn, R.add(R.int(c.f.fetch_achievement_rev(3, $.nn)), 1));
        if (R.bool((R.bool((R.cmp(R.int(c.f.fetch_achievement_rev(3, $.nn)), 10000) >= 0)) && R.bool((R.cmp(c.f.check_achievement_rev(3, $.nn), 999) < 0))))) {
          c.f.done_achievement_rev(3, 999, $.nn);
          $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET credits=credits+500 WHERE username='")) + R.str($.nn))) + R.str("'")));
          c.f.wheelchair_award_credits2($.nn, 15);
          c.f.get_title("⟦t00005⟧", $.nn);
        } else if (R.bool((R.bool((R.cmp(R.int(c.f.fetch_achievement_rev(3, $.nn)), 500) >= 0)) && R.bool((R.cmp(c.f.check_achievement_rev(3, $.nn), 2) < 0))))) {
          c.f.done_achievement_rev(3, 2, $.nn);
          $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET credits=credits+200 WHERE username='")) + R.str($.nn))) + R.str("'")));
          $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET credits2=credits2 WHERE username='")) + R.str($.nn))) + R.str("'")));
          c.f.get_title("⟦t00004⟧", $.nn);
        } else if (R.bool((R.bool((R.cmp(R.int(c.f.fetch_achievement_rev(3, $.nn)), 100) >= 0)) && R.bool((R.cmp(c.f.check_achievement_rev(3, $.nn), 1) < 0))))) {
          $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET credits=credits WHERE username='")) + R.str($.nn))) + R.str("'")));
          c.f.wheelchair_award_credits2($.nn, 5);
          c.f.done_achievement_rev(3, 1, $.nn);
        }
      }
      if (R.bool((R.bool($.is_npc) && R.bool((R.bool(R.eq($.killname, "⟦n00032⟧")) || R.bool(R.eq($.killname, "⟦v00008⟧ ⟦n00032⟧"))))))) {
        c.f.update_achievement_rev(4, $.nn, R.add(R.int(c.f.fetch_achievement_rev(4, $.nn)), 1));
        if (R.bool((R.bool((R.cmp(R.int(c.f.fetch_achievement_rev(4, $.nn)), 9) >= 0)) && R.bool((R.cmp(c.f.check_achievement_rev(4, $.nn), 999) < 0))))) {
          c.f.done_achievement_rev(4, 999, $.nn);
          c.f.get_title("⟦t00006⟧", $.nn);
        } else if (R.bool((R.bool((R.cmp(R.int(c.f.fetch_achievement_rev(4, $.nn)), 1) >= 0)) && R.bool((R.cmp(c.f.check_achievement_rev(4, $.nn), 1) < 0))))) {
          c.f.done_achievement_rev(4, 1, $.nn);
          $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET credits=credits+50 WHERE username='")) + R.str($.nn))) + R.str("'")));
          c.f.wheelchair_award_credits2($.nn, 75);
        }
      }
      if (R.bool((R.bool($.is_npc) && R.bool((R.bool(R.eq($.killname, "⟦n00033⟧")) || R.bool(R.eq($.killname, "⟦v00009⟧ ⟦n00033⟧"))))))) {
        c.f.update_achievement_rev(13, $.nn, R.add(R.int(c.f.fetch_achievement_rev(13, $.nn)), 1));
        if (R.bool((R.bool((R.cmp(R.int(c.f.fetch_achievement_rev(13, $.nn)), 3) >= 0)) && R.bool((R.cmp(c.f.check_achievement_rev(13, $.nn), 999) < 0))))) {
          c.f.done_achievement_rev(13, 999, $.nn);
          c.f.get_title("⟦t00007⟧", $.nn);
        } else if (R.bool((R.bool((R.cmp(R.int(c.f.fetch_achievement_rev(13, $.nn)), 1) >= 0)) && R.bool((R.cmp(c.f.check_achievement_rev(13, $.nn), 1) < 0))))) {
          c.f.done_achievement_rev(13, 1, $.nn);
          $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET credits=credits+50 WHERE username='")) + R.str($.nn))) + R.str("'")));
          c.f.wheelchair_award_credits2($.nn, 75);
        }
      }
      if (R.bool((R.bool($.is_npc) && R.bool((R.bool(R.eq($.killname, "⟦n00138⟧")) || R.bool(R.eq($.killname, "⟦v00010⟧ ⟦n00138⟧"))))))) {
        c.f.update_achievement_rev(20, $.nn, R.add(R.int(c.f.fetch_achievement_rev(20, $.nn)), 1));
        if (R.bool((R.bool((R.cmp(R.int(c.f.fetch_achievement_rev(20, $.nn)), 1) >= 0)) && R.bool((R.cmp(c.f.check_achievement_rev(20, $.nn), 999) < 0))))) {
          c.f.done_achievement_rev(20, 999, $.nn);
          $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET credits=credits+268 WHERE username='")) + R.str($.nn))) + R.str("'")));
          c.f.wheelchair_award_credits2($.nn, 263);
          c.f.get_title("⟦t00012⟧", $.nn);
        }
      }
      if (R.bool((R.bool($.is_npc) && R.bool((R.bool(R.eq($.killname, "⟦n00139⟧")) || R.bool(R.eq($.killname, "⟦v00010⟧ ⟦n00139⟧"))))))) {
        c.f.update_achievement_rev(21, $.nn, R.add(R.int(c.f.fetch_achievement_rev(21, $.nn)), 1));
        if (R.bool((R.bool((R.cmp(R.int(c.f.fetch_achievement_rev(21, $.nn)), 1) >= 0)) && R.bool((R.cmp(c.f.check_achievement_rev(21, $.nn), 999) < 0))))) {
          c.f.done_achievement_rev(21, 999, $.nn);
          $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET credits=credits+233 WHERE username='")) + R.str($.nn))) + R.str("'")));
          c.f.wheelchair_award_credits2($.nn, 233);
          c.f.get_title("⟦t00013⟧", $.nn);
        }
      }
      if (R.bool((R.bool($.is_npc) && R.bool((R.bool(R.eq($.killname, "⟦n00147⟧")) || R.bool(R.eq($.killname, "⟦v00011⟧ ⟦n00147⟧"))))))) {
        c.f.update_achievement_rev(22, $.nn, R.add(R.int(c.f.fetch_achievement_rev(22, $.nn)), 1));
        if (R.bool((R.bool((R.cmp(R.int(c.f.fetch_achievement_rev(22, $.nn)), 1) >= 0)) && R.bool((R.cmp(c.f.check_achievement_rev(22, $.nn), 999) < 0))))) {
          c.f.done_achievement_rev(22, 999, $.nn);
          $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET credits=credits+2333 WHERE username='")) + R.str($.nn))) + R.str("'")));
          $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET credits2=credits2 WHERE username='")) + R.str($.nn))) + R.str("'")));
          c.f.get_title("⟦t00014⟧", $.nn);
        }
      }
      if (R.bool((R.bool($.is_npc) && R.bool((R.bool(R.eq($.killname, "⟦n00148⟧")) || R.bool(R.eq($.killname, "⟦v00011⟧ ⟦n00148⟧"))))))) {
        c.f.update_achievement_rev(23, $.nn, R.add(R.int(c.f.fetch_achievement_rev(23, $.nn)), 1));
        if (R.bool((R.bool((R.cmp(R.int(c.f.fetch_achievement_rev(23, $.nn)), 1) >= 0)) && R.bool((R.cmp(c.f.check_achievement_rev(23, $.nn), 999) < 0))))) {
          c.f.done_achievement_rev(23, 999, $.nn);
          $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET credits=credits WHERE username='")) + R.str($.nn))) + R.str("'")));
          c.f.wheelchair_award_credits2($.nn, 888);
          c.f.get_title("⟦t00015⟧", $.nn);
        }
      }
      if (R.bool((R.bool($.is_npc) && R.bool((R.bool(R.eq($.killname, "⟦n00140⟧")) || R.bool(R.eq($.killname, "⟦v00010⟧ ⟦n00140⟧"))))))) {
        c.f.update_achievement_rev(24, $.nn, R.add(R.int(c.f.fetch_achievement_rev(24, $.nn)), 1));
        if (R.bool((R.bool((R.cmp(R.int(c.f.fetch_achievement_rev(24, $.nn)), 1) >= 0)) && R.bool((R.cmp(c.f.check_achievement_rev(24, $.nn), 999) < 0))))) {
          c.f.done_achievement_rev(24, 999, $.nn);
          $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET credits=credits+211 WHERE username='")) + R.str($.nn))) + R.str("'")));
          c.f.wheelchair_award_credits2($.nn, 299);
          c.f.get_title("⟦t00016⟧", $.nn);
        }
      }
      if (R.bool((R.bool($.is_npc) && R.bool((R.bool(R.eq($.killname, "⟦n00145⟧")) || R.bool(R.eq($.killname, "⟦v00010⟧ ⟦n00145⟧"))))))) {
        c.f.update_achievement_rev(25, $.nn, R.add(R.int(c.f.fetch_achievement_rev(25, $.nn)), 1));
        if (R.bool((R.bool((R.cmp(R.int(c.f.fetch_achievement_rev(25, $.nn)), 1) >= 0)) && R.bool((R.cmp(c.f.check_achievement_rev(25, $.nn), 999) < 0))))) {
          c.f.done_achievement_rev(25, 999, $.nn);
          $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET credits=credits+111 WHERE username='")) + R.str($.nn))) + R.str("'")));
          c.f.wheelchair_award_credits2($.nn, 333);
          c.f.get_title("⟦t00017⟧", $.nn);
        }
      }
      if (R.bool((R.bool($.is_npc) && R.bool((R.bool(R.eq($.killname, "⟦n00023⟧")) || R.bool(R.eq($.killname, "⟦v00012⟧ ⟦n00023⟧"))))))) {
        c.f.update_achievement_rev(26, $.nn, R.add(R.int(c.f.fetch_achievement_rev(26, $.nn)), 1));
        if (R.bool((R.bool((R.cmp(R.int(c.f.fetch_achievement_rev(26, $.nn)), 1) >= 0)) && R.bool((R.cmp(c.f.check_achievement_rev(26, $.nn), 999) < 0))))) {
          c.f.done_achievement_rev(26, 999, $.nn);
          $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET credits=credits+1 WHERE username='")) + R.str($.nn))) + R.str("'")));
          c.f.wheelchair_award_credits2($.nn, 111);
          c.f.get_title("⟦t00018⟧", $.nn);
        }
      }
      if (R.bool((R.bool((R.cmp($.is_npc, 20) >= 0)) && R.bool((R.cmp($.is_npc, 22) <= 0))))) {
        c.f.update_achievement_rev(27, $.nn, R.add(R.int(c.f.fetch_achievement_rev(27, $.nn)), 1));
        if (R.bool((R.bool((R.cmp(R.int(c.f.fetch_achievement_rev(27, $.nn)), 100) >= 0)) && R.bool((R.cmp(c.f.check_achievement_rev(27, $.nn), 999) < 0))))) {
          c.f.done_achievement_rev(27, 999, $.nn);
          $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET credits=credits+500 WHERE username='")) + R.str($.nn))) + R.str("'")));
          $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET credits2=credits2 WHERE username='")) + R.str($.nn))) + R.str("'")));
          c.f.get_title("⟦t00019⟧", $.nn);
        } else if (R.bool((R.bool((R.cmp(R.int(c.f.fetch_achievement_rev(27, $.nn)), 30) >= 0)) && R.bool((R.cmp(c.f.check_achievement_rev(27, $.nn), 2) < 0))))) {
          c.f.done_achievement_rev(27, 2, $.nn);
          $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET credits=credits+300 WHERE username='")) + R.str($.nn))) + R.str("'")));
          $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET credits2=credits2 WHERE username='")) + R.str($.nn))) + R.str("'")));
        } else if (R.bool((R.bool((R.cmp(R.int(c.f.fetch_achievement_rev(27, $.nn)), 1) >= 0)) && R.bool((R.cmp(c.f.check_achievement_rev(27, $.nn), 1) < 0))))) {
          $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET credits=credits WHERE username='")) + R.str($.nn))) + R.str("'")));
          c.f.wheelchair_award_credits2($.nn, 10);
          c.f.done_achievement_rev(27, 1, $.nn);
        }
      }
      if (R.bool(R.eq($.is_npc, 92))) {
        c.f.update_achievement_rev(56, $.nn, R.add(R.int(c.f.fetch_achievement_rev(56, $.nn)), 1));
        if (R.bool((R.bool((R.cmp(R.int(c.f.fetch_achievement_rev(56, $.nn)), 366) >= 0)) && R.bool((R.cmp(c.f.check_achievement_rev(56, $.nn), 999) < 0))))) {
          c.f.done_achievement_rev(56, 999, $.nn);
          $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET credits=credits+250 WHERE username='")) + R.str($.nn))) + R.str("'")));
          $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET credits2=credits2 WHERE username='")) + R.str($.nn))) + R.str("'")));
          c.f.get_title("⟦t00059⟧", $.nn);
        } else if (R.bool((R.bool((R.cmp(R.int(c.f.fetch_achievement_rev(56, $.nn)), 180) >= 0)) && R.bool((R.cmp(c.f.check_achievement_rev(56, $.nn), 2) < 0))))) {
          c.f.done_achievement_rev(56, 2, $.nn);
          $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET credits=credits+100 WHERE username='")) + R.str($.nn))) + R.str("'")));
          $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET credits2=credits2 WHERE username='")) + R.str($.nn))) + R.str("'")));
          c.f.get_title("⟦t00058⟧", $.nn);
        } else if (R.bool((R.bool((R.cmp(R.int(c.f.fetch_achievement_rev(56, $.nn)), 1) >= 0)) && R.bool((R.cmp(c.f.check_achievement_rev(56, $.nn), 1) < 0))))) {
          $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET credits=credits WHERE username='")) + R.str($.nn))) + R.str("'")));
          c.f.wheelchair_award_credits2($.nn, 10);
          c.f.done_achievement_rev(56, 1, $.nn);
        }
      }
      if (R.bool(R.eq($.is_npc, 89))) {
        c.f.update_achievement_rev(57, $.nn, R.add(R.int(c.f.fetch_achievement_rev(57, $.nn)), 1));
        if (R.bool((R.bool((R.cmp(R.int(c.f.fetch_achievement_rev(57, $.nn)), 103) >= 0)) && R.bool((R.cmp(c.f.check_achievement_rev(57, $.nn), 999) < 0))))) {
          c.f.done_achievement_rev(57, 999, $.nn);
          $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET credits=credits+250 WHERE username='")) + R.str($.nn))) + R.str("'")));
          $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET credits2=credits2 WHERE username='")) + R.str($.nn))) + R.str("'")));
          c.f.get_title("⟦t00061⟧", $.nn);
        } else if (R.bool((R.bool((R.cmp(R.int(c.f.fetch_achievement_rev(57, $.nn)), 52) >= 0)) && R.bool((R.cmp(c.f.check_achievement_rev(57, $.nn), 2) < 0))))) {
          c.f.done_achievement_rev(57, 2, $.nn);
          $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET credits=credits+100 WHERE username='")) + R.str($.nn))) + R.str("'")));
          $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET credits2=credits2 WHERE username='")) + R.str($.nn))) + R.str("'")));
          c.f.get_title("⟦t00060⟧", $.nn);
        } else if (R.bool((R.bool((R.cmp(R.int(c.f.fetch_achievement_rev(57, $.nn)), 1) >= 0)) && R.bool((R.cmp(c.f.check_achievement_rev(57, $.nn), 1) < 0))))) {
          $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET credits=credits WHERE username='")) + R.str($.nn))) + R.str("'")));
          c.f.wheelchair_award_credits2($.nn, 10);
          c.f.done_achievement_rev(57, 1, $.nn);
        }
      }
      if (R.bool(!R.bool(!R.bool($.c1)))) {
        $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET credits=credits+" + R.str($.c1) + " WHERE username='")) + R.str($.nn))) + R.str("'")));
      }
      if (R.bool(!R.bool(!R.bool($.c2)))) {
        c.f.wheelchair_award_credits2($.nn, $.c2);
      }
      return null;
    } finally { R.release($); }
  });
  c.declare("check_item_achievement_rev", function rule_check_item_achievement_rev(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["nn","i","ie","is","ik","isk","player"], [6]);
    if (_args.length <= 6) $.player = null;
    try {
      if (R.bool(c.f.function_exists("race_account_name"))) {
        $.nn = R.copy(c.f.race_account_name($.nn));
      }
      R.alias(R.slot($, "gamecfg"), R.slot(c.globals, "gamecfg"));
      R.alias(R.slot($, "name"), R.slot(c.globals, "name"));
      R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
      R.alias(R.slot($, "gtablepre"), R.slot(c.globals, "gtablepre"));
      R.alias(R.slot($, "now"), R.slot(c.globals, "now"));
      R.alias(R.slot($, "starttime"), R.slot(c.globals, "starttime"));
      R.alias(R.slot($, "gamestate"), R.slot(c.globals, "gamestate"));
      $.c1 = R.copy(($.c2 = 0));
      if (R.bool(R.eq($.i, "⟦i01714⟧"))) {
        $.aid = R.copy(($.done = 0));
        if (R.bool(!R.eq(c.f.strpos($.isk, "z"), false, true))) {
          $.aid = 103;
        }
        if (R.bool(!R.bool(!R.bool($.aid)))) {
          $.alvl = R.copy(c.f.check_achievement_rev($.aid, $.nn));
          $.achlist = R.copy(c.f.get_achlist($.aid));
          $.avars = R.add(c.f.fetch_achievement_rev($.aid, $.nn), 1);
          c.f.update_achievement_rev($.aid, $.nn, $.avars);
          _loop21: while (R.bool((R.bool(!R.bool($.alvl)) && R.bool($.avars)))) {
            c.tick();
            $.done = 1;
            if (R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.achlist, "title", true), $.alvl))))) {
              c.f.get_title(R.at(R.at($.achlist, "title"), $.alvl), $.nn);
            }
            R.modify(R.slot($, "c1"), "+", R.at(R.at($.achlist, "c1"), $.alvl));
            R.modify(R.slot($, "c2"), "+", R.at(R.at($.achlist, "c2"), $.alvl));
            R.increment(R.slot($, "alvl"), 1, true);
          }
          if (R.bool($.done)) {
            c.f.done_achievement_rev($.aid, $.alvl, $.nn);
          }
        }
      }
      if (R.bool((R.bool(R.eq($.i, "⟦i00405⟧")) && R.bool(!R.bool((R.bool(c.f.ending_routes_achievement_enabled()) && R.bool(!R.eq(c.f.strpos($.isk, "v"), false, true)))))))) {
        $.done = 0;
        if (R.bool(!R.eq(c.f.strpos($.isk, "Z"), false, true))) {
          $.aid = 101;
        } else if (R.bool(!R.eq(c.f.strpos($.isk, "x"), false, true))) {
          $.aid = 102;
        } else {
          $.aid = 100;
        }
        $.alvl = R.copy(c.f.check_achievement_rev($.aid, $.nn));
        $.achlist = R.copy(c.f.get_achlist($.aid));
        $.avars = R.add(c.f.fetch_achievement_rev($.aid, $.nn), 1);
        c.f.update_achievement_rev($.aid, $.nn, $.avars);
        _loop22: while (R.bool((R.bool(!R.bool($.alvl)) && R.bool($.avars)))) {
          c.tick();
          $.done = 1;
          if (R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.achlist, "title", true), $.alvl))))) {
            c.f.get_title(R.at(R.at($.achlist, "title"), $.alvl), $.nn);
          }
          R.modify(R.slot($, "c1"), "+", R.at(R.at($.achlist, "c1"), $.alvl));
          R.modify(R.slot($, "c2"), "+", R.at(R.at($.achlist, "c2"), $.alvl));
          R.increment(R.slot($, "alvl"), 1, true);
        }
        if (R.bool($.done)) {
          c.f.done_achievement_rev($.aid, $.alvl, $.nn);
        }
      }
      if (R.bool((R.bool(R.eq($.gamestate, 50)) && R.bool(R.eq($.i, "⟦i00080⟧"))))) {
        $.t = (R.num($.now) - R.num($.starttime));
        $.besttime = R.int(c.f.fetch_achievement_rev(28, $.nn));
        if (R.bool((R.bool((R.cmp($.t, $.besttime) < 0)) || R.bool(R.eq($.besttime, 0))))) {
          c.f.update_achievement_rev(28, $.nn, $.t);
        }
        if (R.bool((R.bool(!R.bool(c.f.check_achievement_rev(28, $.nn))) && R.bool((R.cmp($.t, 1800) <= 0))))) {
          c.f.done_achievement_rev(28, 999, $.nn);
          $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET credits=credits+250 WHERE username='")) + R.str($.nn))) + R.str("'")));
          $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET credits2=credits2 WHERE username='")) + R.str($.nn))) + R.str("'")));
          c.f.get_title("⟦t00109⟧", $.nn);
        }
      }
      if (R.bool((R.bool((R.bool(R.eq($.ik, "HS")) || R.bool(R.eq($.ik, "HH")))) || R.bool(R.eq($.ik, "HB"))))) {
        $.heal = R.copy($.ie);
        if (R.bool(R.eq($.ik, "HB"))) {
          R.modify(R.slot($, "heal"), "+", $.ie);
        }
        $.uu = R.add(R.int(c.f.fetch_achievement_rev(29, $.nn)), $.heal);
        if (R.bool((R.cmp($.uu, 9999999) > 0))) {
          $.uu = 9999999;
        }
        c.f.update_achievement_rev(29, $.nn, $.uu);
        if (R.bool((R.bool((R.cmp(R.int(c.f.fetch_achievement_rev(29, $.nn)), 999983) >= 0)) && R.bool((R.cmp(c.f.check_achievement_rev(29, $.nn), 999) < 0))))) {
          c.f.done_achievement_rev(29, 999, $.nn);
          $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET credits=credits WHERE username='")) + R.str($.nn))) + R.str("'")));
          c.f.wheelchair_award_credits2($.nn, 200);
          c.f.get_title("⟦t00021⟧", $.nn);
        } else if (R.bool((R.bool((R.cmp(R.int(c.f.fetch_achievement_rev(29, $.nn)), 142857) >= 0)) && R.bool((R.cmp(c.f.check_achievement_rev(29, $.nn), 2) < 0))))) {
          c.f.done_achievement_rev(29, 2, $.nn);
          $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET credits=credits WHERE username='")) + R.str($.nn))) + R.str("'")));
          c.f.wheelchair_award_credits2($.nn, 50);
          c.f.get_title("⟦t00020⟧", $.nn);
        } else if (R.bool((R.bool((R.cmp(R.int(c.f.fetch_achievement_rev(29, $.nn)), 32767) >= 0)) && R.bool((R.cmp(c.f.check_achievement_rev(29, $.nn), 1) < 0))))) {
          $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET credits=credits WHERE username='")) + R.str($.nn))) + R.str("'")));
          c.f.wheelchair_award_credits2($.nn, 5);
          c.f.done_achievement_rev(29, 1, $.nn);
        }
      }
      $.kk = R.copy(c.f.substr($.ik, 0, 1));
      if (R.bool((R.bool(R.eq($.kk, "P")) && R.bool((R.cmp($.ie, 30) >= 0))))) {
        c.f.update_achievement_rev(30, $.nn, R.add(R.int(c.f.fetch_achievement_rev(30, $.nn)), 1));
        if (R.bool((R.bool((R.cmp(R.int(c.f.fetch_achievement_rev(30, $.nn)), 365) >= 0)) && R.bool((R.cmp(c.f.check_achievement_rev(30, $.nn), 999) < 0))))) {
          c.f.done_achievement_rev(30, 999, $.nn);
          $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET credits=credits WHERE username='")) + R.str($.nn))) + R.str("'")));
          c.f.wheelchair_award_credits2($.nn, 200);
          c.f.get_title("⟦t00023⟧", $.nn);
        } else if (R.bool((R.bool((R.cmp(R.int(c.f.fetch_achievement_rev(30, $.nn)), 133) >= 0)) && R.bool((R.cmp(c.f.check_achievement_rev(30, $.nn), 2) < 0))))) {
          c.f.done_achievement_rev(30, 2, $.nn);
          $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET credits=credits WHERE username='")) + R.str($.nn))) + R.str("'")));
          c.f.wheelchair_award_credits2($.nn, 50);
          c.f.get_title("⟦t00022⟧", $.nn);
        } else if (R.bool((R.bool((R.cmp(R.int(c.f.fetch_achievement_rev(30, $.nn)), 5) >= 0)) && R.bool((R.cmp(c.f.check_achievement_rev(30, $.nn), 1) < 0))))) {
          $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET credits=credits WHERE username='")) + R.str($.nn))) + R.str("'")));
          c.f.wheelchair_award_credits2($.nn, 5);
          c.f.done_achievement_rev(30, 1, $.nn);
        }
      }
      if (R.bool(R.eq($.i, "⟦i01716⟧"))) {
        c.f.update_achievement_rev(34, $.nn, R.add(R.int(c.f.fetch_achievement_rev(34, $.nn)), 1));
        $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET credits=credits+20 WHERE username='")) + R.str($.nn))) + R.str("'")));
        $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET wingames=wingames+1 WHERE username='")) + R.str($.nn))) + R.str("'")));
        if (R.bool((R.bool((R.cmp(R.int(c.f.fetch_achievement_rev(34, $.nn)), 101) >= 0)) && R.bool((R.cmp(c.f.check_achievement_rev(34, $.nn), 999) < 0))))) {
          c.f.done_achievement_rev(34, 999, $.nn);
          $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET credits=credits+100 WHERE username='")) + R.str($.nn))) + R.str("'")));
          c.f.wheelchair_award_credits2($.nn, 200);
          c.f.get_title("⟦t00066⟧", $.nn);
        } else if (R.bool((R.bool((R.cmp(R.int(c.f.fetch_achievement_rev(34, $.nn)), 36) >= 0)) && R.bool((R.cmp(c.f.check_achievement_rev(34, $.nn), 2) < 0))))) {
          c.f.done_achievement_rev(34, 2, $.nn);
          $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET credits=credits+50 WHERE username='")) + R.str($.nn))) + R.str("'")));
          c.f.wheelchair_award_credits2($.nn, 50);
          c.f.get_title("⟦t00065⟧", $.nn);
        } else if (R.bool((R.bool((R.cmp(R.int(c.f.fetch_achievement_rev(34, $.nn)), 1) >= 0)) && R.bool((R.cmp(c.f.check_achievement_rev(34, $.nn), 1) < 0))))) {
          c.f.done_achievement_rev(34, 1, $.nn);
          $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET credits=credits+10 WHERE username='")) + R.str($.nn))) + R.str("'")));
          c.f.wheelchair_award_credits2($.nn, 5);
          c.f.get_title("⟦t00064⟧", $.nn);
        }
      }
      if (R.bool((R.bool(c.objects.has($.i, "nailConsumable")) || R.bool(c.objects.has($.i, "nailEnhanced"))))) {
        $.enhance = R.copy($.ie);
        $.uu = R.add(R.int(c.f.fetch_achievement_rev(53, $.nn)), $.enhance);
        if (R.bool((R.cmp($.uu, 9999999) > 0))) {
          $.uu = 9999999;
        }
        c.f.update_achievement_rev(53, $.nn, $.uu);
        if (R.bool((R.bool((R.cmp(R.int(c.f.fetch_achievement_rev(53, $.nn)), 17777) >= 0)) && R.bool((R.cmp(c.f.check_achievement_rev(53, $.nn), 999) < 0))))) {
          c.f.done_achievement_rev(53, 999, $.nn);
          $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET credits=credits WHERE username='")) + R.str($.nn))) + R.str("'")));
          c.f.wheelchair_award_credits2($.nn, 200);
          c.f.get_title("⟦t00053⟧", $.nn);
        } else if (R.bool((R.bool((R.cmp(R.int(c.f.fetch_achievement_rev(53, $.nn)), 1777) >= 0)) && R.bool((R.cmp(c.f.check_achievement_rev(53, $.nn), 2) < 0))))) {
          c.f.done_achievement_rev(53, 2, $.nn);
          $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET credits=credits WHERE username='")) + R.str($.nn))) + R.str("'")));
          c.f.wheelchair_award_credits2($.nn, 50);
          c.f.get_title("⟦t00052⟧", $.nn);
        } else if (R.bool((R.bool((R.cmp(R.int(c.f.fetch_achievement_rev(53, $.nn)), 777) >= 0)) && R.bool((R.cmp(c.f.check_achievement_rev(53, $.nn), 1) < 0))))) {
          $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET credits=credits WHERE username='")) + R.str($.nn))) + R.str("'")));
          c.f.wheelchair_award_credits2($.nn, 5);
          c.f.done_achievement_rev(53, 1, $.nn);
        }
      }
      if (R.bool(!R.eq(c.objects.position($.i, "whetstone"), false, true))) {
        $.enhance = R.copy($.ie);
        $.uu = R.add(R.int(c.f.fetch_achievement_rev(54, $.nn)), $.enhance);
        if (R.bool((R.cmp($.uu, 9999999) > 0))) {
          $.uu = 9999999;
        }
        c.f.update_achievement_rev(54, $.nn, $.uu);
        if (R.bool((R.bool((R.cmp(R.int(c.f.fetch_achievement_rev(54, $.nn)), 17777) >= 0)) && R.bool((R.cmp(c.f.check_achievement_rev(54, $.nn), 999) < 0))))) {
          c.f.done_achievement_rev(54, 999, $.nn);
          $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET credits=credits WHERE username='")) + R.str($.nn))) + R.str("'")));
          c.f.wheelchair_award_credits2($.nn, 200);
          c.f.get_title("⟦t00055⟧", $.nn);
        } else if (R.bool((R.bool((R.cmp(R.int(c.f.fetch_achievement_rev(54, $.nn)), 1777) >= 0)) && R.bool((R.cmp(c.f.check_achievement_rev(54, $.nn), 2) < 0))))) {
          c.f.done_achievement_rev(54, 2, $.nn);
          $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET credits=credits WHERE username='")) + R.str($.nn))) + R.str("'")));
          c.f.wheelchair_award_credits2($.nn, 50);
          c.f.get_title("⟦t00054⟧", $.nn);
        } else if (R.bool((R.bool((R.cmp(R.int(c.f.fetch_achievement_rev(54, $.nn)), 777) >= 0)) && R.bool((R.cmp(c.f.check_achievement_rev(54, $.nn), 1) < 0))))) {
          $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET credits=credits WHERE username='")) + R.str($.nn))) + R.str("'")));
          c.f.wheelchair_award_credits2($.nn, 5);
          c.f.done_achievement_rev(54, 1, $.nn);
        }
      }
      if (R.bool(R.eq($.i, "⟦i00581⟧"))) {
        $.enhance = R.copy($.ie);
        $.uu = R.add(R.int(c.f.fetch_achievement_rev(55, $.nn)), $.enhance);
        if (R.bool((R.cmp($.uu, 9999999) > 0))) {
          $.uu = 9999999;
        }
        c.f.update_achievement_rev(55, $.nn, $.uu);
        if (R.bool((R.bool((R.cmp(R.int(c.f.fetch_achievement_rev(55, $.nn)), 17777) >= 0)) && R.bool((R.cmp(c.f.check_achievement_rev(55, $.nn), 999) < 0))))) {
          c.f.done_achievement_rev(55, 999, $.nn);
          $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET credits=credits WHERE username='")) + R.str($.nn))) + R.str("'")));
          c.f.wheelchair_award_credits2($.nn, 200);
          c.f.get_title("⟦t00057⟧", $.nn);
        } else if (R.bool((R.bool((R.cmp(R.int(c.f.fetch_achievement_rev(55, $.nn)), 1777) >= 0)) && R.bool((R.cmp(c.f.check_achievement_rev(55, $.nn), 2) < 0))))) {
          c.f.done_achievement_rev(55, 2, $.nn);
          $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET credits=credits WHERE username='")) + R.str($.nn))) + R.str("'")));
          c.f.wheelchair_award_credits2($.nn, 50);
          c.f.get_title("⟦t00056⟧", $.nn);
        } else if (R.bool((R.bool((R.cmp(R.int(c.f.fetch_achievement_rev(55, $.nn)), 777) >= 0)) && R.bool((R.cmp(c.f.check_achievement_rev(55, $.nn), 1) < 0))))) {
          $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET credits=credits WHERE username='")) + R.str($.nn))) + R.str("'")));
          c.f.wheelchair_award_credits2($.nn, 5);
          c.f.done_achievement_rev(55, 1, $.nn);
        }
      }
      if (R.bool(!R.bool(!R.bool($.c1)))) {
        $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET credits=credits+" + R.str($.c1) + " WHERE username='")) + R.str($.nn))) + R.str("'")));
      }
      if (R.bool(!R.bool(!R.bool($.c2)))) {
        c.f.wheelchair_award_credits2($.nn, $.c2);
      }
      return null;
      return null;
    } finally { R.release($); }
  });
  c.declare("achievement_set_names", function rule_achievement_set_names(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["ids","info"]);
    if (_args.length <= 1) $.info = null;
    $.names = R.record();
    if (R.bool(!R.bool(c.f.is_array($.ids)))) {
      return $.names;
    }
    if (R.bool(R.eq($.info, null, true))) {
      $.info = R.copy(c.f.get_set_items_info());
    }
    c.include((R.str(c.constant("GAME_ROOT")) + R.str("./gamedata/cache/setitems_1.php")), $, false, false);
    R.modify(R.slot($, "info"), "+", $.set_items_info);
    const _loop23Source = $.ids;
    _loop23: for (const _loop23Key of R.keys(_loop23Source)) {
      c.tick();
      $.sid = R.copy(_loop23Source[_loop23Key]);
      if (R.bool((R.bool(c.f.is_string($.sid)) && R.bool((R.cmp((R.lookup(R.lookup(R.lookup($.info, $.sid, true), "active", true), 1, true) ?? 0), 1) > 0))))) {
        R.child(R.slot($, "names"), $.sid).value = R.copy(R.at(R.at($.info, $.sid), "name"));
      }
    }
    return $.names;
    return null;
  });
  c.declare("check_misc_achievement_rev", function rule_check_misc_achievement_rev(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["pa"], [0]);
    try {
      R.alias(R.slot($, "gamestate"), R.slot(c.globals, "gamestate"));
      R.alias(R.slot($, "gamecfg"), R.slot(c.globals, "gamecfg"));
      R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
      R.alias(R.slot($, "gtablepre"), R.slot(c.globals, "gtablepre"));
      $.c1 = R.copy(($.c2 = 0));
      $.done = 0;
      $.is_player = R.copy((R.bool(R.at($.pa, "type")) ? 0 : 1));
      $.nn = R.copy(c.f.ending_routes_achievement_account($.pa));
      if (R.bool($.is_player)) {
        if (R.bool(!R.bool(!R.bool(R.lookup(R.lookup(R.lookup($.pa, "clbpara", true), "achvars", true), "full_chaosdmg"))))) {
          R.remove(R.at(R.at($.pa, "clbpara"), "achvars"), "full_chaosdmg");
          $.aid = 204;
          $.alvl = R.copy(c.f.check_achievement_rev($.aid, $.nn));
          $.achlist = R.copy(c.f.get_achlist($.aid));
          $.avars = R.add(c.f.fetch_achievement_rev($.aid, $.nn), 1);
          c.f.update_achievement_rev($.aid, $.nn, $.avars);
          _loop24: while (R.bool((R.bool(!R.bool($.alvl)) && R.bool($.avars)))) {
            c.tick();
            if (R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.achlist, "title", true), $.alvl))))) {
              c.f.get_title(R.at(R.at($.achlist, "title"), $.alvl), $.nn);
            }
            R.modify(R.slot($, "c1"), "+", R.at(R.at($.achlist, "c1"), $.alvl));
            R.modify(R.slot($, "c2"), "+", R.at(R.at($.achlist, "c2"), $.alvl));
            R.increment(R.slot($, "alvl"), 1, true);
            c.f.done_achievement_rev($.aid, $.alvl, $.nn);
          }
        }
        if (R.bool((R.bool(!R.bool(!R.bool(R.lookup(R.lookup(R.lookup($.pa, "clbpara", true), "achvars", true), "takedmg")))) && R.bool((R.cmp(R.at(R.at(R.at($.pa, "clbpara"), "achvars"), "takedmg"), 1000000) >= 0))))) {
          $.aid = 205;
          $.alvl = R.copy(c.f.check_achievement_rev($.aid, $.nn));
          $.achlist = R.copy(c.f.get_achlist($.aid));
          $.nowvars = R.copy(c.f.min(R.at(R.at(R.at($.pa, "clbpara"), "achvars"), "takedmg"), 999999999));
          $.avars = R.copy(c.f.fetch_achievement_rev($.aid, $.nn));
          R.remove(R.at(R.at($.pa, "clbpara"), "achvars"), "takedmg");
          if (R.bool((R.cmp($.nowvars, $.avars) > 0))) {
            c.f.update_achievement_rev($.aid, $.nn, $.nowvars);
          }
          _loop25: while (R.bool(!R.bool($.alvl))) {
            c.tick();
            if (R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.achlist, "title", true), $.alvl))))) {
              c.f.get_title(R.at(R.at($.achlist, "title"), $.alvl), $.nn);
            }
            R.modify(R.slot($, "c1"), "+", R.at(R.at($.achlist, "c1"), $.alvl));
            R.modify(R.slot($, "c2"), "+", R.at(R.at($.achlist, "c2"), $.alvl));
            R.increment(R.slot($, "alvl"), 1, true);
            c.f.done_achievement_rev($.aid, $.alvl, $.nn);
          }
        }
        if (R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.pa, "clbpara", true), "setitems"))))) {
          c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/setitems.func.php")), $, true, false);
          c.include(c.f.config("setitems", 1), $, false, false);
          $.complete = R.record();
          const _loop26Source = c.f.set_item_counts($.pa, $.set_items);
          _loop26: for (const _loop26Key of R.keys(_loop26Source)) {
            c.tick();
            $.sid = _loop26Key;
            $.count = R.copy(_loop26Source[_loop26Key]);
            $.full = R.copy((R.lookup(R.lookup(R.lookup($.set_items_info, $.sid, true), "active", true), 1, true) ?? 0));
            if (R.bool((R.bool((R.cmp($.full, 1) > 0)) && R.bool((R.cmp($.count, $.full) >= 0))))) {
              R.child(R.slot($, "complete")).value = R.copy($.sid);
            }
          }
          if (R.bool($.complete)) {
            $.aid = 208;
            $.old = R.copy(c.f.fetch_achievement_rev($.aid, $.nn));
            $.avars = R.copy((R.bool(c.f.is_array($.old)) ? $.old : R.record()));
            const _loop27Source = $.complete;
            _loop27: for (const _loop27Key of R.keys(_loop27Source)) {
              c.tick();
              $.sid = R.copy(_loop27Source[_loop27Key]);
              if (R.bool(!R.bool(c.f.in_array($.sid, $.avars, true)))) {
                R.child(R.slot($, "avars")).value = R.copy($.sid);
              }
            }
            if (R.bool(!R.eq($.avars, $.old, true))) {
              c.f.update_achievement_rev($.aid, $.nn, $.avars);
            }
            $.alvl = R.copy(c.f.check_achievement_rev($.aid, $.nn));
            $.achlist = R.copy(c.f.get_achlist($.aid));
            $.anums = R.copy(c.f.count(c.f.achievement_set_names($.avars, $.set_items_info)));
            _loop28: while (R.bool((R.bool((R.bool((R.bool(!R.bool($.alvl)) && R.bool($.anums))) || R.bool((R.bool(R.eq($.alvl, 1)) && R.bool((R.cmp($.anums, 3) >= 0)))))) || R.bool((R.bool(R.eq($.alvl, 2)) && R.bool((R.cmp($.anums, 5) >= 0))))))) {
              c.tick();
              if (R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.achlist, "title", true), $.alvl))))) {
                c.f.get_title(R.at(R.at($.achlist, "title"), $.alvl), $.nn);
              }
              R.modify(R.slot($, "c1"), "+", R.at(R.at($.achlist, "c1"), $.alvl));
              R.modify(R.slot($, "c2"), "+", R.at(R.at($.achlist, "c2"), $.alvl));
              R.increment(R.slot($, "alvl"), 1, true);
              c.f.done_achievement_rev($.aid, $.alvl, $.nn);
            }
          }
        }
        if (R.bool((R.bool(!R.bool(!R.bool(R.lookup(R.lookup(R.lookup($.pa, "clbpara", true), "achvars", true), "eat_weiqi")))) && R.bool(!R.bool(!R.bool(R.lookup(R.lookup(R.lookup($.pa, "clbpara", true), "achvars", true), "eat_jelly"))))))) {
          R.remove(R.at(R.at($.pa, "clbpara"), "achvars"), "eat_weiqi");
          R.remove(R.at(R.at($.pa, "clbpara"), "achvars"), "eat_jelly");
          $.aid = 501;
          $.alvl = R.copy(c.f.check_achievement_rev($.aid, $.nn));
          $.achlist = R.copy(c.f.get_achlist($.aid));
          $.avars = R.add(c.f.fetch_achievement_rev($.aid, $.nn), 1);
          c.f.update_achievement_rev($.aid, $.nn, $.avars);
          _loop29: while (R.bool((R.bool(!R.bool($.alvl)) && R.bool($.avars)))) {
            c.tick();
            if (R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.achlist, "title", true), $.alvl))))) {
              c.f.get_title(R.at(R.at($.achlist, "title"), $.alvl), $.nn);
            }
            R.modify(R.slot($, "c1"), "+", R.at(R.at($.achlist, "c1"), $.alvl));
            R.modify(R.slot($, "c2"), "+", R.at(R.at($.achlist, "c2"), $.alvl));
            R.increment(R.slot($, "alvl"), 1, true);
            c.f.done_achievement_rev($.aid, $.alvl, $.nn);
          }
        }
        if (R.bool(!R.bool(!R.bool(R.lookup(R.lookup(R.lookup($.pa, "clbpara", true), "achvars", true), "ach502"))))) {
          $.aid = 502;
          $.alvl = R.copy(c.f.check_achievement_rev($.aid, $.nn));
          $.achlist = R.copy(c.f.get_achlist($.aid));
          $.new_vars = R.copy(R.at(R.at(R.at($.pa, "clbpara"), "achvars"), "ach502"));
          $.old_vars = R.copy(c.f.fetch_achievement_rev($.aid, $.nn));
          if (R.bool((R.cmp($.new_vars, $.old_vars) > 0))) {
            c.f.update_achievement_rev($.aid, $.nn, $.new_vars);
            _loop30: while (R.bool((R.bool(!R.bool($.alvl)) && R.bool((R.cmp($.new_vars, 7230) >= 0))))) {
              c.tick();
              if (R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.achlist, "title", true), $.alvl))))) {
                c.f.get_title(R.at(R.at($.achlist, "title"), $.alvl), $.nn);
              }
              R.modify(R.slot($, "c1"), "+", R.at(R.at($.achlist, "c1"), $.alvl));
              R.modify(R.slot($, "c2"), "+", R.at(R.at($.achlist, "c2"), $.alvl));
              R.increment(R.slot($, "alvl"), 1, true);
              c.f.done_achievement_rev($.aid, $.alvl, $.nn);
            }
          }
        }
        if (R.bool(!R.bool(!R.bool(R.lookup(R.lookup(R.lookup($.pa, "clbpara", true), "achvars", true), "ach503"))))) {
          $.aid = 503;
          $.alvl = R.copy(c.f.check_achievement_rev($.aid, $.nn));
          $.achlist = R.copy(c.f.get_achlist($.aid));
          $.new_vars = R.copy(R.at(R.at(R.at(R.at($.pa, "clbpara"), "achvars"), "ach503"), "t"));
          $.old_vars = R.copy(c.f.fetch_achievement_rev($.aid, $.nn));
          if (R.bool((R.cmp($.new_vars, $.old_vars) > 0))) {
            c.f.update_achievement_rev($.aid, $.nn, $.new_vars);
            _loop31: while (R.bool((R.bool(!R.bool($.alvl)) && R.bool((R.cmp($.new_vars, 64) >= 0))))) {
              c.tick();
              if (R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.achlist, "title", true), $.alvl))))) {
                c.f.get_title(R.at(R.at($.achlist, "title"), $.alvl), $.nn);
              }
              R.modify(R.slot($, "c1"), "+", R.at(R.at($.achlist, "c1"), $.alvl));
              R.modify(R.slot($, "c2"), "+", R.at(R.at($.achlist, "c2"), $.alvl));
              R.increment(R.slot($, "alvl"), 1, true);
              c.f.done_achievement_rev($.aid, $.alvl, $.nn);
            }
          }
        }
        if (R.bool(!R.bool(!R.bool(R.lookup(R.lookup(R.lookup($.pa, "clbpara", true), "achvars", true), "ach504"))))) {
          $.aid = 504;
          $.alvl = R.copy(c.f.check_achievement_rev($.aid, $.nn));
          $.achlist = R.copy(c.f.get_achlist($.aid));
          $.new_vars = R.copy(c.f.count(R.at(R.at(R.at($.pa, "clbpara"), "achvars"), "ach504")));
          $.old_vars = R.copy(c.f.fetch_achievement_rev($.aid, $.nn));
          if (R.bool((R.cmp($.new_vars, $.old_vars) > 0))) {
            c.f.update_achievement_rev($.aid, $.nn, $.new_vars);
            _loop32: while (R.bool((R.bool(!R.bool($.alvl)) && R.bool((R.cmp($.new_vars, 6) >= 0))))) {
              c.tick();
              if (R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.achlist, "title", true), $.alvl))))) {
                c.f.get_title(R.at(R.at($.achlist, "title"), $.alvl), $.nn);
              }
              R.modify(R.slot($, "c1"), "+", R.at(R.at($.achlist, "c1"), $.alvl));
              R.modify(R.slot($, "c2"), "+", R.at(R.at($.achlist, "c2"), $.alvl));
              R.increment(R.slot($, "alvl"), 1, true);
              c.f.done_achievement_rev($.aid, $.alvl, $.nn);
            }
          }
        }
        const _loop33Source = R.list([505, 506]);
        _loop33: for (const _loop33Key of R.keys(_loop33Source)) {
          c.tick();
          $.aid = R.copy(_loop33Source[_loop33Key]);
          if (R.bool(!R.bool(R.lookup(R.lookup(R.lookup($.pa, "clbpara", true), "achvars", true), (R.str("ach") + R.str($.aid)))))) {
            continue _loop33;
          }
          R.remove(R.at(R.at($.pa, "clbpara"), "achvars"), (R.str("ach") + R.str($.aid)));
          $.achlist = R.copy(c.f.get_achlist($.aid));
          if (R.bool(!R.bool(R.lookup($.achlist, "lvl")))) {
            continue _loop33;
          }
          $.alvl = R.copy(c.f.check_achievement_rev($.aid, $.nn));
          $.avars = R.add(c.f.fetch_achievement_rev($.aid, $.nn), 1);
          c.f.update_achievement_rev($.aid, $.nn, $.avars);
          _loop34: while (R.bool((R.bool(!R.bool($.alvl)) && R.bool($.avars)))) {
            c.tick();
            if (R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.achlist, "title", true), $.alvl))))) {
              c.f.get_title(R.at(R.at($.achlist, "title"), $.alvl), $.nn);
            }
            R.modify(R.slot($, "c1"), "+", R.at(R.at($.achlist, "c1"), $.alvl));
            R.modify(R.slot($, "c2"), "+", R.at(R.at($.achlist, "c2"), $.alvl));
            R.increment(R.slot($, "alvl"), 1, true);
            c.f.done_achievement_rev($.aid, $.alvl, $.nn);
          }
        }
      }
      if (R.bool(!R.bool(!R.bool($.c1)))) {
        $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET credits=credits+" + R.str($.c1) + " WHERE username='")) + R.str($.nn))) + R.str("'")));
      }
      if (R.bool(!R.bool(!R.bool($.c2)))) {
        c.f.wheelchair_award_credits2($.nn, $.c2);
      }
      return null;
      return null;
    } finally { R.release($); }
  });
  c.declare("valid_achievement", function rule_valid_achievement(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["s"]);
    try {
      R.alias(R.slot($, "gamecfg"), R.slot(c.globals, "gamecfg"));
      c.include(c.f.config("gamecfg", $.gamecfg), $, false, true);
      R.alias(R.slot($, "achievement_count"), R.slot(c.globals, "achievement_count"));
      $.k = (-R.num(1));
      _loop35: for (($.i = 1); R.bool(((R.cmp($.i, (R.num($.achievement_count) * R.num(2))) <= 0))); R.increment(R.slot($, "i"), 1, true)) {
        c.tick();
        if (R.bool(R.eq(c.f.strpos($.s, "/", R.add($.k, 1)), false, true))) {
          return false;
        }
        $.k = R.copy(c.f.strpos($.s, "/", R.add($.k, 1)));
      }
      return true;
      return null;
    } finally { R.release($); }
  });
  c.declare("init_achievement", function rule_init_achievement(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["t"]);
    try {
      R.alias(R.slot($, "gamecfg"), R.slot(c.globals, "gamecfg"));
      c.include(c.f.config("gamecfg", $.gamecfg), $, false, true);
      R.alias(R.slot($, "achievement_count"), R.slot(c.globals, "achievement_count"));
      $.k = (-R.num(1));
      $.cnt = 0;
      $.f = 0;
      _loop36: while (R.bool(1)) {
        c.tick();
        if (R.bool(R.eq(c.f.strpos($.t, "/", R.add($.k, 1)), false, true))) {
          $.f = 1;
          break _loop36;
        }
        $.k = R.copy(c.f.strpos($.t, "/", R.add($.k, 1)));
        R.increment(R.slot($, "cnt"), 1, true);
      }
      $.s = R.copy($.t);
      if (R.bool((R.bool(R.eq($.f, 1)) && R.bool(R.eq($.cnt, 0))))) {
        $.s = "";
      }
      _loop37: for (($.i = 1); R.bool(((R.cmp($.i, (R.num((R.num($.achievement_count) * R.num(2))) - R.num($.cnt))) <= 0))); R.increment(R.slot($, "i"), 1, true)) {
        c.tick();
        R.modify(R.slot($, "s"), ".", "0/");
      }
      return $.s;
      return null;
    } finally { R.release($); }
  });
  c.declare("check_achievement", function rule_check_achievement(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["which","who"]);
    try {
      R.alias(R.slot($, "gamecfg"), R.slot(c.globals, "gamecfg"));
      R.alias(R.slot($, "name"), R.slot(c.globals, "name"));
      R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
      R.alias(R.slot($, "gtablepre"), R.slot(c.globals, "gtablepre"));
      $.result = R.copy($.db.query(("SELECT achievement FROM " + R.str($.gtablepre) + "users WHERE username = '" + R.str($.who) + "'")));
      $.ach = R.copy($.db.result($.result, 0));
      $.bg = (-R.num(1));
      _loop38: for (($.i = 1); R.bool(((R.cmp($.i, (R.num($.which) * R.num(2))) <= 0))); R.increment(R.slot($, "i"), 1, true)) {
        c.tick();
        $.bg = R.copy(c.f.strpos($.ach, "/", R.add($.bg, 1)));
      }
      R.increment(R.slot($, "bg"), 1, true);
      $.ed = R.copy(c.f.strpos($.ach, "/", $.bg));
      $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET achievement='" + R.str($.ach) + "' WHERE username='")) + R.str($.who))) + R.str("'")));
      $.a = R.int(c.f.substr($.ach, $.bg, (R.num($.ed) - R.num($.bg))));
      return $.a;
      return null;
    } finally { R.release($); }
  });
  c.declare("fetch_achievement", function rule_fetch_achievement(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["which","who"]);
    try {
      R.alias(R.slot($, "gamecfg"), R.slot(c.globals, "gamecfg"));
      R.alias(R.slot($, "name"), R.slot(c.globals, "name"));
      R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
      R.alias(R.slot($, "gtablepre"), R.slot(c.globals, "gtablepre"));
      $.result = R.copy($.db.query(("SELECT achievement FROM " + R.str($.gtablepre) + "users WHERE username = '" + R.str($.who) + "'")));
      $.ach = R.copy($.db.result($.result, 0));
      $.bg = (-R.num(1));
      _loop39: for (($.i = 1); R.bool(((R.cmp($.i, R.add((R.num($.which) * R.num(2)), 1)) <= 0))); R.increment(R.slot($, "i"), 1, true)) {
        c.tick();
        $.bg = R.copy(c.f.strpos($.ach, "/", R.add($.bg, 1)));
      }
      R.increment(R.slot($, "bg"), 1, true);
      $.ed = R.copy(c.f.strpos($.ach, "/", $.bg));
      $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET achievement='" + R.str($.ach) + "' WHERE username='")) + R.str($.who))) + R.str("'")));
      $.a = R.int(c.f.substr($.ach, $.bg, (R.num($.ed) - R.num($.bg))));
      return $.a;
      return null;
    } finally { R.release($); }
  });
  c.declare("done_achievement", function rule_done_achievement(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["which","ch","who"]);
    try {
      R.alias(R.slot($, "gamecfg"), R.slot(c.globals, "gamecfg"));
      R.alias(R.slot($, "name"), R.slot(c.globals, "name"));
      R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
      R.alias(R.slot($, "gtablepre"), R.slot(c.globals, "gtablepre"));
      $.result = R.copy($.db.query(("SELECT achievement FROM " + R.str($.gtablepre) + "users WHERE username = '" + R.str($.who) + "'")));
      $.ach = R.copy($.db.result($.result, 0));
      $.bg = (-R.num(1));
      _loop40: for (($.i = 1); R.bool(((R.cmp($.i, (R.num($.which) * R.num(2))) <= 0))); R.increment(R.slot($, "i"), 1, true)) {
        c.tick();
        $.bg = R.copy(c.f.strpos($.ach, "/", R.add($.bg, 1)));
      }
      R.increment(R.slot($, "bg"), 1, true);
      $.ed = R.copy(c.f.strpos($.ach, "/", $.bg));
      $.ach = (R.str((R.str(c.f.substr($.ach, 0, $.bg)) + R.str($.ch))) + R.str(c.f.substr($.ach, $.ed)));
      $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET achievement='" + R.str($.ach) + "' WHERE username='")) + R.str($.who))) + R.str("'")));
      return null;
    } finally { R.release($); }
  });
  c.declare("update_achievement", function rule_update_achievement(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["which","who","value"]);
    try {
      R.alias(R.slot($, "cpl"), R.slot(c.globals, "cpl"));
      R.alias(R.slot($, "prc"), R.slot(c.globals, "prc"));
      R.alias(R.slot($, "name"), R.slot(c.globals, "name"));
      R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
      R.alias(R.slot($, "gtablepre"), R.slot(c.globals, "gtablepre"));
      $.result = R.copy($.db.query(("SELECT achievement FROM " + R.str($.gtablepre) + "users WHERE username = '" + R.str($.who) + "'")));
      $.ach = R.copy($.db.result($.result, 0));
      $.bg = (-R.num(1));
      _loop41: for (($.i = 1); R.bool(((R.cmp($.i, R.add((R.num($.which) * R.num(2)), 1)) <= 0))); R.increment(R.slot($, "i"), 1, true)) {
        c.tick();
        $.bg = R.copy(c.f.strpos($.ach, "/", R.add($.bg, 1)));
      }
      R.increment(R.slot($, "bg"), 1, true);
      $.ed = R.copy(c.f.strpos($.ach, "/", $.bg));
      $.ach = (R.str((R.str(c.f.substr($.ach, 0, $.bg)) + R.str($.value))) + R.str(c.f.substr($.ach, $.ed)));
      $.bg = (-R.num(1));
      _loop42: for (($.i = 1); R.bool(((R.cmp($.i, R.add((R.num($.which) * R.num(2)), 1)) <= 0))); R.increment(R.slot($, "i"), 1, true)) {
        c.tick();
        $.bg = R.copy(c.f.strpos($.ach, "/", R.add($.bg, 1)));
      }
      R.increment(R.slot($, "bg"), 1, true);
      $.ed = R.copy(c.f.strpos($.ach, "/", $.bg));
      R.child(R.slot($, "prc"), $.which).value = R.copy(c.f.substr($.ach, $.bg, (R.num($.ed) - R.num($.bg))));
      $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET achievement='" + R.str($.ach) + "' WHERE username='")) + R.str($.who))) + R.str("'")));
      return null;
    } finally { R.release($); }
  });
  c.declare("normalize_achievement", function rule_normalize_achievement(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["ach","crd1","crd2"], [1,2]);
    try {
      R.alias(R.slot($, "gamecfg"), R.slot(c.globals, "gamecfg"));
      c.include(c.f.config("gamecfg", $.gamecfg), $, false, true);
      c.include(c.f.config("resources", $.gamecfg), $, false, true);
      $.crd1 = 0;
      $.crd2 = 0;
      return null;
    } finally { R.release($); }
  });
  c.declare("check_mixitem_achievement", function rule_check_mixitem_achievement(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["nn","item"]);
    try {
      R.alias(R.slot($, "now"), R.slot(c.globals, "now"));
      R.alias(R.slot($, "validtime"), R.slot(c.globals, "validtime"));
      R.alias(R.slot($, "starttime"), R.slot(c.globals, "starttime"));
      R.alias(R.slot($, "gamecfg"), R.slot(c.globals, "gamecfg"));
      R.alias(R.slot($, "name"), R.slot(c.globals, "name"));
      R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
      R.alias(R.slot($, "gtablepre"), R.slot(c.globals, "gtablepre"));
      if (R.bool(R.eq($.item, "⟦i01551⟧"))) {
        c.f.update_achievement(0, $.nn, R.add(R.int(c.f.fetch_achievement(0, $.nn)), 1));
        if (R.bool((R.bool((R.cmp(R.int(c.f.fetch_achievement(0, $.nn)), 30) >= 0)) && R.bool((R.cmp(c.f.check_achievement(0, $.nn), 999) < 0))))) {
          c.f.done_achievement(0, 999, $.nn);
          $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET credits=credits+700 WHERE username='")) + R.str($.nn))) + R.str("'")));
          $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET credits2=credits2 WHERE username='")) + R.str($.nn))) + R.str("'")));
          c.f.get_title("⟦t00003⟧", $.nn);
        } else if (R.bool((R.bool((R.cmp(R.int(c.f.fetch_achievement(0, $.nn)), 5) >= 0)) && R.bool((R.cmp(c.f.check_achievement(0, $.nn), 2) < 0))))) {
          c.f.done_achievement(0, 2, $.nn);
          $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET credits=credits+200 WHERE username='")) + R.str($.nn))) + R.str("'")));
          $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET credits2=credits2 WHERE username='")) + R.str($.nn))) + R.str("'")));
          c.f.get_title("⟦t00002⟧", $.nn);
        } else if (R.bool((R.bool((R.cmp(R.int(c.f.fetch_achievement(0, $.nn)), 1) >= 0)) && R.bool((R.cmp(c.f.check_achievement(0, $.nn), 1) < 0))))) {
          $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET credits=credits WHERE username='")) + R.str($.nn))) + R.str("'")));
          c.f.wheelchair_award_credits2($.nn, 10);
          c.f.done_achievement(0, 1, $.nn);
        }
      }
      if (R.bool(R.eq($.item, "⟦i01551⟧"))) {
        $.timeused = (R.num($.now) - R.num($.starttime));
        $.besttime = R.int(c.f.fetch_achievement(1, $.nn));
        if (R.bool((R.bool((R.cmp($.timeused, $.besttime) < 0)) || R.bool(R.eq($.besttime, 0))))) {
          c.f.update_achievement(1, $.nn, $.timeused);
        }
        if (R.bool((R.bool(!R.bool(c.f.check_achievement(1, $.nn))) && R.bool((R.cmp($.timeused, 300) <= 0))))) {
          c.f.done_achievement(1, 999, $.nn);
          $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET credits=credits+30 WHERE username='")) + R.str($.nn))) + R.str("'")));
          c.f.wheelchair_award_credits2($.nn, 16);
          c.f.get_title("⟦t00106⟧", $.nn);
        }
      }
      if (R.bool(R.eq($.item, "⟦i01555⟧"))) {
        c.f.update_achievement(14, $.nn, R.add(R.int(c.f.fetch_achievement(14, $.nn)), 1));
        if (R.bool((R.bool((R.cmp(R.int(c.f.fetch_achievement(14, $.nn)), 30) >= 0)) && R.bool((R.cmp(c.f.check_achievement(14, $.nn), 999) < 0))))) {
          c.f.done_achievement(14, 999, $.nn);
          $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET credits=credits+700 WHERE username='")) + R.str($.nn))) + R.str("'")));
          $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET credits2=credits2 WHERE username='")) + R.str($.nn))) + R.str("'")));
          c.f.get_title("⟦t00009⟧", $.nn);
        } else if (R.bool((R.bool((R.cmp(R.int(c.f.fetch_achievement(14, $.nn)), 5) >= 0)) && R.bool((R.cmp(c.f.check_achievement(14, $.nn), 2) < 0))))) {
          c.f.done_achievement(14, 2, $.nn);
          $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET credits=credits+200 WHERE username='")) + R.str($.nn))) + R.str("'")));
          $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET credits2=credits2 WHERE username='")) + R.str($.nn))) + R.str("'")));
          c.f.get_title("⟦t00008⟧", $.nn);
        } else if (R.bool((R.bool((R.cmp(R.int(c.f.fetch_achievement(14, $.nn)), 1) >= 0)) && R.bool((R.cmp(c.f.check_achievement(14, $.nn), 1) < 0))))) {
          $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET credits=credits WHERE username='")) + R.str($.nn))) + R.str("'")));
          c.f.wheelchair_award_credits2($.nn, 10);
          c.f.done_achievement(14, 1, $.nn);
        }
      }
      if (R.bool(R.eq($.item, "⟦i01553⟧"))) {
        c.f.update_achievement(15, $.nn, R.add(R.int(c.f.fetch_achievement(15, $.nn)), 1));
        if (R.bool((R.bool((R.cmp(R.int(c.f.fetch_achievement(15, $.nn)), 30) >= 0)) && R.bool((R.cmp(c.f.check_achievement(15, $.nn), 999) < 0))))) {
          c.f.done_achievement(15, 999, $.nn);
          $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET credits=credits+700 WHERE username='")) + R.str($.nn))) + R.str("'")));
          $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET credits2=credits2 WHERE username='")) + R.str($.nn))) + R.str("'")));
          c.f.get_title("⟦t00011⟧", $.nn);
        } else if (R.bool((R.bool((R.cmp(R.int(c.f.fetch_achievement(15, $.nn)), 5) >= 0)) && R.bool((R.cmp(c.f.check_achievement(15, $.nn), 2) < 0))))) {
          c.f.done_achievement(15, 2, $.nn);
          $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET credits=credits+200 WHERE username='")) + R.str($.nn))) + R.str("'")));
          $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET credits2=credits2 WHERE username='")) + R.str($.nn))) + R.str("'")));
          c.f.get_title("⟦t00010⟧", $.nn);
        } else if (R.bool((R.bool((R.cmp(R.int(c.f.fetch_achievement(15, $.nn)), 1) >= 0)) && R.bool((R.cmp(c.f.check_achievement(15, $.nn), 1) < 0))))) {
          $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET credits=credits WHERE username='")) + R.str($.nn))) + R.str("'")));
          c.f.wheelchair_award_credits2($.nn, 10);
          c.f.done_achievement(15, 1, $.nn);
        }
      }
      if (R.bool(R.eq($.item, "⟦i01474⟧"))) {
        c.f.update_achievement(33, $.nn, R.add(R.int(c.f.fetch_achievement(33, $.nn)), 1));
        if (R.bool((R.bool((R.cmp(R.int(c.f.fetch_achievement(33, $.nn)), 1) >= 0)) && R.bool((R.cmp(c.f.check_achievement(33, $.nn), 999) < 0))))) {
          c.f.done_achievement(33, 999, $.nn);
          $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET credits=credits WHERE username='")) + R.str($.nn))) + R.str("'")));
          c.f.wheelchair_award_credits2($.nn, 522);
          c.f.get_title("⟦t00099⟧", $.nn);
        }
      }
      if (R.bool(R.eq($.item, "⟦i00013⟧"))) {
        c.f.update_achievement(35, $.nn, R.add(R.int(c.f.fetch_achievement(35, $.nn)), 1));
        if (R.bool((R.bool((R.cmp(R.int(c.f.fetch_achievement(35, $.nn)), 111) >= 0)) && R.bool((R.cmp(c.f.check_achievement(35, $.nn), 999) < 0))))) {
          c.f.done_achievement(35, 999, $.nn);
          $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET credits=credits+350 WHERE username='")) + R.str($.nn))) + R.str("'")));
          $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET credits2=credits2 WHERE username='")) + R.str($.nn))) + R.str("'")));
          c.f.get_title("⟦t00025⟧", $.nn);
        } else if (R.bool((R.bool((R.cmp(R.int(c.f.fetch_achievement(35, $.nn)), 51) >= 0)) && R.bool((R.cmp(c.f.check_achievement(35, $.nn), 2) < 0))))) {
          c.f.done_achievement(35, 2, $.nn);
          $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET credits=credits+100 WHERE username='")) + R.str($.nn))) + R.str("'")));
          $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET credits2=credits2 WHERE username='")) + R.str($.nn))) + R.str("'")));
          c.f.get_title("⟦t00024⟧", $.nn);
        } else if (R.bool((R.bool((R.cmp(R.int(c.f.fetch_achievement(35, $.nn)), 1) >= 0)) && R.bool((R.cmp(c.f.check_achievement(35, $.nn), 1) < 0))))) {
          $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET credits=credits WHERE username='")) + R.str($.nn))) + R.str("'")));
          c.f.wheelchair_award_credits2($.nn, 10);
          c.f.done_achievement(35, 1, $.nn);
        }
      }
      if (R.bool(R.eq($.item, "⟦i00014⟧"))) {
        c.f.update_achievement(36, $.nn, R.add(R.int(c.f.fetch_achievement(36, $.nn)), 1));
        if (R.bool((R.bool((R.cmp(R.int(c.f.fetch_achievement(36, $.nn)), 111) >= 0)) && R.bool((R.cmp(c.f.check_achievement(36, $.nn), 999) < 0))))) {
          c.f.done_achievement(36, 999, $.nn);
          $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET credits=credits+350 WHERE username='")) + R.str($.nn))) + R.str("'")));
          $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET credits2=credits2 WHERE username='")) + R.str($.nn))) + R.str("'")));
          c.f.get_title("⟦t00027⟧", $.nn);
        } else if (R.bool((R.bool((R.cmp(R.int(c.f.fetch_achievement(36, $.nn)), 51) >= 0)) && R.bool((R.cmp(c.f.check_achievement(36, $.nn), 2) < 0))))) {
          c.f.done_achievement(36, 2, $.nn);
          $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET credits=credits+100 WHERE username='")) + R.str($.nn))) + R.str("'")));
          $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET credits2=credits2 WHERE username='")) + R.str($.nn))) + R.str("'")));
          c.f.get_title("⟦t00026⟧", $.nn);
        } else if (R.bool((R.bool((R.cmp(R.int(c.f.fetch_achievement(36, $.nn)), 1) >= 0)) && R.bool((R.cmp(c.f.check_achievement(36, $.nn), 1) < 0))))) {
          $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET credits=credits WHERE username='")) + R.str($.nn))) + R.str("'")));
          c.f.wheelchair_award_credits2($.nn, 10);
          c.f.done_achievement(36, 1, $.nn);
        }
      }
      if (R.bool(R.eq($.item, "⟦i01477⟧"))) {
        c.f.update_achievement(37, $.nn, R.add(R.int(c.f.fetch_achievement(37, $.nn)), 1));
        if (R.bool((R.bool((R.cmp(R.int(c.f.fetch_achievement(37, $.nn)), 111) >= 0)) && R.bool((R.cmp(c.f.check_achievement(37, $.nn), 999) < 0))))) {
          c.f.done_achievement(37, 999, $.nn);
          $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET credits=credits+350 WHERE username='")) + R.str($.nn))) + R.str("'")));
          $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET credits2=credits2 WHERE username='")) + R.str($.nn))) + R.str("'")));
          c.f.get_title("⟦t00029⟧", $.nn);
        } else if (R.bool((R.bool((R.cmp(R.int(c.f.fetch_achievement(37, $.nn)), 51) >= 0)) && R.bool((R.cmp(c.f.check_achievement(37, $.nn), 2) < 0))))) {
          c.f.done_achievement(37, 2, $.nn);
          $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET credits=credits+100 WHERE username='")) + R.str($.nn))) + R.str("'")));
          $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET credits2=credits2 WHERE username='")) + R.str($.nn))) + R.str("'")));
          c.f.get_title("⟦t00028⟧", $.nn);
        } else if (R.bool((R.bool((R.cmp(R.int(c.f.fetch_achievement(37, $.nn)), 1) >= 0)) && R.bool((R.cmp(c.f.check_achievement(37, $.nn), 1) < 0))))) {
          $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET credits=credits WHERE username='")) + R.str($.nn))) + R.str("'")));
          c.f.wheelchair_award_credits2($.nn, 10);
          c.f.done_achievement(37, 1, $.nn);
        }
      }
      if (R.bool(R.eq($.item, "⟦i01503⟧"))) {
        c.f.update_achievement(38, $.nn, R.add(R.int(c.f.fetch_achievement(38, $.nn)), 1));
        if (R.bool((R.bool((R.cmp(R.int(c.f.fetch_achievement(38, $.nn)), 111) >= 0)) && R.bool((R.cmp(c.f.check_achievement(38, $.nn), 999) < 0))))) {
          c.f.done_achievement(38, 999, $.nn);
          $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET credits=credits+350 WHERE username='")) + R.str($.nn))) + R.str("'")));
          $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET credits2=credits2 WHERE username='")) + R.str($.nn))) + R.str("'")));
          c.f.get_title("⟦t00031⟧", $.nn);
        } else if (R.bool((R.bool((R.cmp(R.int(c.f.fetch_achievement(38, $.nn)), 51) >= 0)) && R.bool((R.cmp(c.f.check_achievement(38, $.nn), 2) < 0))))) {
          c.f.done_achievement(38, 2, $.nn);
          $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET credits=credits+100 WHERE username='")) + R.str($.nn))) + R.str("'")));
          $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET credits2=credits2 WHERE username='")) + R.str($.nn))) + R.str("'")));
          c.f.get_title("⟦t00030⟧", $.nn);
        } else if (R.bool((R.bool((R.cmp(R.int(c.f.fetch_achievement(38, $.nn)), 1) >= 0)) && R.bool((R.cmp(c.f.check_achievement(38, $.nn), 1) < 0))))) {
          $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET credits=credits WHERE username='")) + R.str($.nn))) + R.str("'")));
          c.f.wheelchair_award_credits2($.nn, 10);
          c.f.done_achievement(38, 1, $.nn);
        }
      }
      if (R.bool(R.eq($.item, "⟦i01509⟧"))) {
        c.f.update_achievement(39, $.nn, R.add(R.int(c.f.fetch_achievement(39, $.nn)), 1));
        if (R.bool((R.bool((R.cmp(R.int(c.f.fetch_achievement(39, $.nn)), 111) >= 0)) && R.bool((R.cmp(c.f.check_achievement(39, $.nn), 999) < 0))))) {
          c.f.done_achievement(39, 999, $.nn);
          $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET credits=credits+350 WHERE username='")) + R.str($.nn))) + R.str("'")));
          $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET credits2=credits2 WHERE username='")) + R.str($.nn))) + R.str("'")));
          c.f.get_title("⟦t00033⟧", $.nn);
        } else if (R.bool((R.bool((R.cmp(R.int(c.f.fetch_achievement(39, $.nn)), 51) >= 0)) && R.bool((R.cmp(c.f.check_achievement(39, $.nn), 2) < 0))))) {
          c.f.done_achievement(39, 2, $.nn);
          $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET credits=credits+100 WHERE username='")) + R.str($.nn))) + R.str("'")));
          $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET credits2=credits2 WHERE username='")) + R.str($.nn))) + R.str("'")));
          c.f.get_title("⟦t00032⟧", $.nn);
        } else if (R.bool((R.bool((R.cmp(R.int(c.f.fetch_achievement(39, $.nn)), 1) >= 0)) && R.bool((R.cmp(c.f.check_achievement(39, $.nn), 1) < 0))))) {
          $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET credits=credits WHERE username='")) + R.str($.nn))) + R.str("'")));
          c.f.wheelchair_award_credits2($.nn, 10);
          c.f.done_achievement(39, 1, $.nn);
        }
      }
      if (R.bool(R.eq($.item, "⟦i02154⟧"))) {
        c.f.update_achievement(40, $.nn, R.add(R.int(c.f.fetch_achievement(40, $.nn)), 1));
        if (R.bool((R.bool((R.cmp(R.int(c.f.fetch_achievement(40, $.nn)), 111) >= 0)) && R.bool((R.cmp(c.f.check_achievement(40, $.nn), 999) < 0))))) {
          c.f.done_achievement(40, 999, $.nn);
          $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET credits=credits+350 WHERE username='")) + R.str($.nn))) + R.str("'")));
          $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET credits2=credits2 WHERE username='")) + R.str($.nn))) + R.str("'")));
          c.f.get_title("⟦t00035⟧", $.nn);
        } else if (R.bool((R.bool((R.cmp(R.int(c.f.fetch_achievement(40, $.nn)), 51) >= 0)) && R.bool((R.cmp(c.f.check_achievement(40, $.nn), 2) < 0))))) {
          c.f.done_achievement(40, 2, $.nn);
          $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET credits=credits+100 WHERE username='")) + R.str($.nn))) + R.str("'")));
          $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET credits2=credits2 WHERE username='")) + R.str($.nn))) + R.str("'")));
          c.f.get_title("⟦t00034⟧", $.nn);
        } else if (R.bool((R.bool((R.cmp(R.int(c.f.fetch_achievement(40, $.nn)), 1) >= 0)) && R.bool((R.cmp(c.f.check_achievement(40, $.nn), 1) < 0))))) {
          $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET credits=credits WHERE username='")) + R.str($.nn))) + R.str("'")));
          c.f.wheelchair_award_credits2($.nn, 10);
          c.f.done_achievement(40, 1, $.nn);
        }
      }
      if (R.bool(R.eq($.item, "⟦i01690⟧"))) {
        c.f.update_achievement(41, $.nn, R.add(R.int(c.f.fetch_achievement(41, $.nn)), 1));
        if (R.bool((R.bool((R.cmp(R.int(c.f.fetch_achievement(41, $.nn)), 111) >= 0)) && R.bool((R.cmp(c.f.check_achievement(41, $.nn), 999) < 0))))) {
          c.f.done_achievement(41, 999, $.nn);
          $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET credits=credits+350 WHERE username='")) + R.str($.nn))) + R.str("'")));
          $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET credits2=credits2 WHERE username='")) + R.str($.nn))) + R.str("'")));
          c.f.get_title("⟦t00037⟧", $.nn);
        } else if (R.bool((R.bool((R.cmp(R.int(c.f.fetch_achievement(41, $.nn)), 51) >= 0)) && R.bool((R.cmp(c.f.check_achievement(41, $.nn), 2) < 0))))) {
          c.f.done_achievement(41, 2, $.nn);
          $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET credits=credits+100 WHERE username='")) + R.str($.nn))) + R.str("'")));
          $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET credits2=credits2 WHERE username='")) + R.str($.nn))) + R.str("'")));
          c.f.get_title("⟦t00036⟧", $.nn);
        } else if (R.bool((R.bool((R.cmp(R.int(c.f.fetch_achievement(41, $.nn)), 1) >= 0)) && R.bool((R.cmp(c.f.check_achievement(41, $.nn), 1) < 0))))) {
          $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET credits=credits WHERE username='")) + R.str($.nn))) + R.str("'")));
          c.f.wheelchair_award_credits2($.nn, 10);
          c.f.done_achievement(41, 1, $.nn);
        }
      }
      if (R.bool(R.eq($.item, "⟦i00016⟧"))) {
        c.f.update_achievement(42, $.nn, R.add(R.int(c.f.fetch_achievement(42, $.nn)), 1));
        if (R.bool((R.bool((R.cmp(R.int(c.f.fetch_achievement(42, $.nn)), 111) >= 0)) && R.bool((R.cmp(c.f.check_achievement(42, $.nn), 999) < 0))))) {
          c.f.done_achievement(42, 999, $.nn);
          $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET credits=credits+350 WHERE username='")) + R.str($.nn))) + R.str("'")));
          $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET credits2=credits2 WHERE username='")) + R.str($.nn))) + R.str("'")));
          c.f.get_title("⟦t00039⟧", $.nn);
        } else if (R.bool((R.bool((R.cmp(R.int(c.f.fetch_achievement(42, $.nn)), 51) >= 0)) && R.bool((R.cmp(c.f.check_achievement(42, $.nn), 2) < 0))))) {
          c.f.done_achievement(42, 2, $.nn);
          $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET credits=credits+100 WHERE username='")) + R.str($.nn))) + R.str("'")));
          $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET credits2=credits2 WHERE username='")) + R.str($.nn))) + R.str("'")));
          c.f.get_title("⟦t00038⟧", $.nn);
        } else if (R.bool((R.bool((R.cmp(R.int(c.f.fetch_achievement(42, $.nn)), 1) >= 0)) && R.bool((R.cmp(c.f.check_achievement(42, $.nn), 1) < 0))))) {
          $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET credits=credits WHERE username='")) + R.str($.nn))) + R.str("'")));
          c.f.wheelchair_award_credits2($.nn, 10);
          c.f.done_achievement(42, 1, $.nn);
        }
      }
      if (R.bool(R.eq($.item, "⟦i01523⟧"))) {
        c.f.update_achievement(43, $.nn, R.add(R.int(c.f.fetch_achievement(43, $.nn)), 1));
        if (R.bool((R.bool((R.cmp(R.int(c.f.fetch_achievement(43, $.nn)), 111) >= 0)) && R.bool((R.cmp(c.f.check_achievement(43, $.nn), 999) < 0))))) {
          c.f.done_achievement(43, 999, $.nn);
          $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET credits=credits+350 WHERE username='")) + R.str($.nn))) + R.str("'")));
          $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET credits2=credits2 WHERE username='")) + R.str($.nn))) + R.str("'")));
          c.f.get_title("⟦t00041⟧", $.nn);
        } else if (R.bool((R.bool((R.cmp(R.int(c.f.fetch_achievement(43, $.nn)), 51) >= 0)) && R.bool((R.cmp(c.f.check_achievement(43, $.nn), 2) < 0))))) {
          c.f.done_achievement(43, 2, $.nn);
          $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET credits=credits+100 WHERE username='")) + R.str($.nn))) + R.str("'")));
          $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET credits2=credits2 WHERE username='")) + R.str($.nn))) + R.str("'")));
          c.f.get_title("⟦t00040⟧", $.nn);
        } else if (R.bool((R.bool((R.cmp(R.int(c.f.fetch_achievement(43, $.nn)), 1) >= 0)) && R.bool((R.cmp(c.f.check_achievement(43, $.nn), 1) < 0))))) {
          $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET credits=credits WHERE username='")) + R.str($.nn))) + R.str("'")));
          c.f.wheelchair_award_credits2($.nn, 10);
          c.f.done_achievement(43, 1, $.nn);
        }
      }
      if (R.bool(R.eq($.item, "⟦i01534⟧"))) {
        c.f.update_achievement(44, $.nn, R.add(R.int(c.f.fetch_achievement(44, $.nn)), 1));
        if (R.bool((R.bool((R.cmp(R.int(c.f.fetch_achievement(44, $.nn)), 111) >= 0)) && R.bool((R.cmp(c.f.check_achievement(44, $.nn), 999) < 0))))) {
          c.f.done_achievement(44, 999, $.nn);
          $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET credits=credits+350 WHERE username='")) + R.str($.nn))) + R.str("'")));
          $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET credits2=credits2 WHERE username='")) + R.str($.nn))) + R.str("'")));
          c.f.get_title("⟦t00043⟧", $.nn);
        } else if (R.bool((R.bool((R.cmp(R.int(c.f.fetch_achievement(44, $.nn)), 51) >= 0)) && R.bool((R.cmp(c.f.check_achievement(44, $.nn), 2) < 0))))) {
          c.f.done_achievement(44, 2, $.nn);
          $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET credits=credits+100 WHERE username='")) + R.str($.nn))) + R.str("'")));
          $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET credits2=credits2 WHERE username='")) + R.str($.nn))) + R.str("'")));
          c.f.get_title("⟦t00042⟧", $.nn);
        } else if (R.bool((R.bool((R.cmp(R.int(c.f.fetch_achievement(44, $.nn)), 1) >= 0)) && R.bool((R.cmp(c.f.check_achievement(44, $.nn), 1) < 0))))) {
          $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET credits=credits WHERE username='")) + R.str($.nn))) + R.str("'")));
          c.f.wheelchair_award_credits2($.nn, 10);
          c.f.done_achievement(44, 1, $.nn);
        }
      }
      if (R.bool(R.eq($.item, "⟦i01618⟧"))) {
        c.f.update_achievement(45, $.nn, R.add(R.int(c.f.fetch_achievement(45, $.nn)), 1));
        if (R.bool((R.bool((R.cmp(R.int(c.f.fetch_achievement(45, $.nn)), 111) >= 0)) && R.bool((R.cmp(c.f.check_achievement(45, $.nn), 999) < 0))))) {
          c.f.done_achievement(45, 999, $.nn);
          $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET credits=credits+350 WHERE username='")) + R.str($.nn))) + R.str("'")));
          $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET credits2=credits2 WHERE username='")) + R.str($.nn))) + R.str("'")));
          c.f.get_title("⟦t00045⟧", $.nn);
        } else if (R.bool((R.bool((R.cmp(R.int(c.f.fetch_achievement(45, $.nn)), 51) >= 0)) && R.bool((R.cmp(c.f.check_achievement(45, $.nn), 2) < 0))))) {
          c.f.done_achievement(45, 2, $.nn);
          $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET credits=credits+100 WHERE username='")) + R.str($.nn))) + R.str("'")));
          $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET credits2=credits2 WHERE username='")) + R.str($.nn))) + R.str("'")));
          c.f.get_title("⟦t00044⟧", $.nn);
        } else if (R.bool((R.bool((R.cmp(R.int(c.f.fetch_achievement(45, $.nn)), 1) >= 0)) && R.bool((R.cmp(c.f.check_achievement(45, $.nn), 1) < 0))))) {
          $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET credits=credits WHERE username='")) + R.str($.nn))) + R.str("'")));
          c.f.wheelchair_award_credits2($.nn, 10);
          c.f.done_achievement(45, 1, $.nn);
        }
      }
      if (R.bool(R.eq($.item, "⟦i01624⟧"))) {
        c.f.update_achievement(46, $.nn, R.add(R.int(c.f.fetch_achievement(46, $.nn)), 1));
        if (R.bool((R.bool((R.cmp(R.int(c.f.fetch_achievement(46, $.nn)), 111) >= 0)) && R.bool((R.cmp(c.f.check_achievement(46, $.nn), 999) < 0))))) {
          c.f.done_achievement(46, 999, $.nn);
          $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET credits=credits+350 WHERE username='")) + R.str($.nn))) + R.str("'")));
          $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET credits2=credits2 WHERE username='")) + R.str($.nn))) + R.str("'")));
          c.f.get_title("⟦t00047⟧", $.nn);
        } else if (R.bool((R.bool((R.cmp(R.int(c.f.fetch_achievement(46, $.nn)), 51) >= 0)) && R.bool((R.cmp(c.f.check_achievement(46, $.nn), 2) < 0))))) {
          c.f.done_achievement(46, 2, $.nn);
          $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET credits=credits+100 WHERE username='")) + R.str($.nn))) + R.str("'")));
          $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET credits2=credits2 WHERE username='")) + R.str($.nn))) + R.str("'")));
          c.f.get_title("⟦t00046⟧", $.nn);
        } else if (R.bool((R.bool((R.cmp(R.int(c.f.fetch_achievement(46, $.nn)), 1) >= 0)) && R.bool((R.cmp(c.f.check_achievement(46, $.nn), 1) < 0))))) {
          $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET credits=credits WHERE username='")) + R.str($.nn))) + R.str("'")));
          c.f.wheelchair_award_credits2($.nn, 10);
          c.f.done_achievement(46, 1, $.nn);
        }
      }
      if (R.bool(R.eq($.item, "⟦i00976⟧"))) {
        c.f.update_achievement(47, $.nn, R.add(R.int(c.f.fetch_achievement(47, $.nn)), 1));
        if (R.bool((R.bool((R.cmp(R.int(c.f.fetch_achievement(47, $.nn)), 111) >= 0)) && R.bool((R.cmp(c.f.check_achievement(47, $.nn), 999) < 0))))) {
          c.f.done_achievement(47, 999, $.nn);
          $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET credits=credits+350 WHERE username='")) + R.str($.nn))) + R.str("'")));
          $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET credits2=credits2 WHERE username='")) + R.str($.nn))) + R.str("'")));
          c.f.get_title("⟦t00049⟧", $.nn);
        } else if (R.bool((R.bool((R.cmp(R.int(c.f.fetch_achievement(47, $.nn)), 51) >= 0)) && R.bool((R.cmp(c.f.check_achievement(47, $.nn), 2) < 0))))) {
          c.f.done_achievement(47, 2, $.nn);
          $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET credits=credits+100 WHERE username='")) + R.str($.nn))) + R.str("'")));
          $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET credits2=credits2 WHERE username='")) + R.str($.nn))) + R.str("'")));
          c.f.get_title("⟦t00048⟧", $.nn);
        } else if (R.bool((R.bool((R.cmp(R.int(c.f.fetch_achievement(47, $.nn)), 1) >= 0)) && R.bool((R.cmp(c.f.check_achievement(47, $.nn), 1) < 0))))) {
          $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET credits=credits WHERE username='")) + R.str($.nn))) + R.str("'")));
          c.f.wheelchair_award_credits2($.nn, 10);
          c.f.done_achievement(47, 1, $.nn);
        }
      }
      if (R.bool(R.eq($.item, "⟦i01493⟧"))) {
        c.f.update_achievement(48, $.nn, R.add(R.int(c.f.fetch_achievement(48, $.nn)), 1));
        if (R.bool((R.bool((R.cmp(R.int(c.f.fetch_achievement(48, $.nn)), 111) >= 0)) && R.bool((R.cmp(c.f.check_achievement(48, $.nn), 999) < 0))))) {
          c.f.done_achievement(48, 999, $.nn);
          $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET credits=credits+350 WHERE username='")) + R.str($.nn))) + R.str("'")));
          $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET credits2=credits2 WHERE username='")) + R.str($.nn))) + R.str("'")));
          c.f.get_title("⟦t00051⟧", $.nn);
        } else if (R.bool((R.bool((R.cmp(R.int(c.f.fetch_achievement(48, $.nn)), 51) >= 0)) && R.bool((R.cmp(c.f.check_achievement(48, $.nn), 2) < 0))))) {
          c.f.done_achievement(48, 2, $.nn);
          $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET credits=credits+100 WHERE username='")) + R.str($.nn))) + R.str("'")));
          $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET credits2=credits2 WHERE username='")) + R.str($.nn))) + R.str("'")));
          c.f.get_title("⟦t00050⟧", $.nn);
        } else if (R.bool((R.bool((R.cmp(R.int(c.f.fetch_achievement(48, $.nn)), 1) >= 0)) && R.bool((R.cmp(c.f.check_achievement(48, $.nn), 1) < 0))))) {
          $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET credits=credits WHERE username='")) + R.str($.nn))) + R.str("'")));
          c.f.wheelchair_award_credits2($.nn, 10);
          c.f.done_achievement(48, 1, $.nn);
        }
      }
      if (R.bool(R.eq($.item, "⟦i01554⟧"))) {
        c.f.update_achievement(49, $.nn, R.add(R.int(c.f.fetch_achievement(49, $.nn)), 1));
        if (R.bool((R.bool((R.cmp(R.int(c.f.fetch_achievement(49, $.nn)), 7) >= 0)) && R.bool((R.cmp(c.f.check_achievement(49, $.nn), 999) < 0))))) {
          c.f.done_achievement(49, 999, $.nn);
          $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET credits=credits+700 WHERE username='")) + R.str($.nn))) + R.str("'")));
          $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET credits2=credits2 WHERE username='")) + R.str($.nn))) + R.str("'")));
          c.f.get_title("⟦t00096⟧", $.nn);
        } else if (R.bool((R.bool((R.cmp(R.int(c.f.fetch_achievement(49, $.nn)), 1) >= 0)) && R.bool((R.cmp(c.f.check_achievement(49, $.nn), 1) < 0))))) {
          $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET credits=credits WHERE username='")) + R.str($.nn))) + R.str("'")));
          c.f.wheelchair_award_credits2($.nn, 100);
          c.f.done_achievement(49, 1, $.nn);
        }
      }
      if (R.bool(R.eq($.item, "⟦i00504⟧"))) {
        c.f.update_achievement(50, $.nn, R.add(R.int(c.f.fetch_achievement(50, $.nn)), 1));
        if (R.bool((R.bool((R.cmp(R.int(c.f.fetch_achievement(50, $.nn)), 7) >= 0)) && R.bool((R.cmp(c.f.check_achievement(50, $.nn), 999) < 0))))) {
          c.f.done_achievement(50, 999, $.nn);
          $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET credits=credits+700 WHERE username='")) + R.str($.nn))) + R.str("'")));
          $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET credits2=credits2 WHERE username='")) + R.str($.nn))) + R.str("'")));
          c.f.get_title("⟦t00097⟧", $.nn);
        } else if (R.bool((R.bool((R.cmp(R.int(c.f.fetch_achievement(50, $.nn)), 1) >= 0)) && R.bool((R.cmp(c.f.check_achievement(50, $.nn), 1) < 0))))) {
          $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET credits=credits WHERE username='")) + R.str($.nn))) + R.str("'")));
          c.f.wheelchair_award_credits2($.nn, 100);
          c.f.done_achievement(50, 1, $.nn);
        }
      }
      if (R.bool(R.eq($.item, "⟦i01626⟧"))) {
        c.f.update_achievement(51, $.nn, R.add(R.int(c.f.fetch_achievement(51, $.nn)), 1));
        if (R.bool((R.bool((R.cmp(R.int(c.f.fetch_achievement(51, $.nn)), 7) >= 0)) && R.bool((R.cmp(c.f.check_achievement(51, $.nn), 999) < 0))))) {
          c.f.done_achievement(51, 999, $.nn);
          $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET credits=credits+700 WHERE username='")) + R.str($.nn))) + R.str("'")));
          $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET credits2=credits2 WHERE username='")) + R.str($.nn))) + R.str("'")));
          c.f.get_title("⟦t00098⟧", $.nn);
        } else if (R.bool((R.bool((R.cmp(R.int(c.f.fetch_achievement(51, $.nn)), 1) >= 0)) && R.bool((R.cmp(c.f.check_achievement(51, $.nn), 1) < 0))))) {
          $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET credits=credits WHERE username='")) + R.str($.nn))) + R.str("'")));
          c.f.wheelchair_award_credits2($.nn, 100);
          c.f.done_achievement(51, 1, $.nn);
        }
      }
      if (R.bool(R.eq($.item, "⟦i01675⟧"))) {
        c.f.update_achievement(52, $.nn, R.add(R.int(c.f.fetch_achievement(52, $.nn)), 1));
        if (R.bool((R.bool((R.cmp(R.int(c.f.fetch_achievement(52, $.nn)), 7) >= 0)) && R.bool((R.cmp(c.f.check_achievement(52, $.nn), 999) < 0))))) {
          c.f.done_achievement(52, 999, $.nn);
          $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET credits=credits+700 WHERE username='")) + R.str($.nn))) + R.str("'")));
          $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET credits2=credits2 WHERE username='")) + R.str($.nn))) + R.str("'")));
          c.f.get_title("⟦t00122⟧", $.nn);
        } else if (R.bool((R.bool((R.cmp(R.int(c.f.fetch_achievement(52, $.nn)), 1) >= 0)) && R.bool((R.cmp(c.f.check_achievement(52, $.nn), 1) < 0))))) {
          $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET credits=credits WHERE username='")) + R.str($.nn))) + R.str("'")));
          c.f.wheelchair_award_credits2($.nn, 100);
          c.f.done_achievement(52, 1, $.nn);
        }
      }
      return null;
    } finally { R.release($); }
  });
  c.declare("check_end_achievement", function rule_check_end_achievement(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["w","m"]);
    try {
      R.alias(R.slot($, "now"), R.slot(c.globals, "now"));
      R.alias(R.slot($, "validtime"), R.slot(c.globals, "validtime"));
      R.alias(R.slot($, "starttime"), R.slot(c.globals, "starttime"));
      R.alias(R.slot($, "gamecfg"), R.slot(c.globals, "gamecfg"));
      R.alias(R.slot($, "name"), R.slot(c.globals, "name"));
      R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
      R.alias(R.slot($, "gtablepre"), R.slot(c.globals, "gtablepre"));
      if (R.bool(R.eq($.m, 2))) {
        c.f.update_achievement(16, $.w, R.add(R.int(c.f.fetch_achievement(16, $.w)), 1), $.w);
        if (R.bool(!R.bool(c.f.check_achievement(16, $.w)))) {
          $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET credits=credits+150 WHERE username='")) + R.str($.w))) + R.str("'")));
          $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET credits2=credits2 WHERE username='")) + R.str($.w))) + R.str("'")));
          c.f.done_achievement(16, 999, $.w);
          c.f.get_title("⟦t00062⟧", $.w);
        }
      }
      if (R.bool(R.eq($.m, 5))) {
        c.f.update_achievement(17, $.w, R.add(R.int(c.f.fetch_achievement(17, $.w)), 1), $.w);
        if (R.bool(!R.bool(c.f.check_achievement(17, $.w)))) {
          $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET credits=credits WHERE username='")) + R.str($.w))) + R.str("'")));
          c.f.wheelchair_award_credits2($.w, 100);
          c.f.done_achievement(17, 999, $.w);
          c.f.get_title("⟦t00067⟧", $.w);
        }
      }
      if (R.bool(R.eq($.m, 3))) {
        c.f.update_achievement(18, $.w, R.add(R.int(c.f.fetch_achievement(18, $.w)), 1));
        if (R.bool(!R.bool(c.f.check_achievement(18, $.w)))) {
          $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET credits=credits+500 WHERE username='")) + R.str($.w))) + R.str("'")));
          $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET credits2=credits2 WHERE username='")) + R.str($.w))) + R.str("'")));
          c.f.done_achievement(18, 999, $.w);
          c.f.get_title("⟦t00068⟧", $.w);
        }
      }
      if (R.bool(R.eq($.m, 7))) {
        c.f.update_achievement(19, $.w, R.add(R.int(c.f.fetch_achievement(19, $.w)), 1));
        if (R.bool(!R.bool(c.f.check_achievement(19, $.w)))) {
          $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET credits=credits+1000 WHERE username='")) + R.str($.w))) + R.str("'")));
          c.f.wheelchair_award_credits2($.w, 1000);
          c.f.done_achievement(19, 999, $.w);
          c.f.get_title("⟦t00070⟧", $.w);
        }
      }
      return null;
    } finally { R.release($); }
  });
  c.declare("check_battle_achievement", function rule_check_battle_achievement(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["n","is_npc","killname","wp"]);
    try {
      R.alias(R.slot($, "gamecfg"), R.slot(c.globals, "gamecfg"));
      R.alias(R.slot($, "w_name"), R.slot(c.globals, "w_name"));
      R.alias(R.slot($, "name"), R.slot(c.globals, "name"));
      R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
      R.alias(R.slot($, "gtablepre"), R.slot(c.globals, "gtablepre"));
      $.nn = R.copy($.n);
      if (R.bool(R.eq($.nn, $.killname))) {
        $.nn = R.copy($.w_name);
      }
      if (R.bool(!R.bool($.is_npc))) {
        c.f.update_achievement(2, $.nn, R.add(R.int(c.f.fetch_achievement(2, $.nn)), 1));
        if (R.bool((R.bool((R.cmp(R.int(c.f.fetch_achievement(2, $.nn)), 1000) >= 0)) && R.bool((R.cmp(c.f.check_achievement(2, $.nn), 999) < 0))))) {
          c.f.done_achievement(2, 999, $.nn);
          $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET credits=credits WHERE username='")) + R.str($.nn))) + R.str("'")));
          c.f.wheelchair_award_credits2($.nn, 200);
          c.f.get_title("⟦t00077⟧", $.nn);
        } else if (R.bool((R.bool((R.cmp(R.int(c.f.fetch_achievement(2, $.nn)), 100) >= 0)) && R.bool((R.cmp(c.f.check_achievement(2, $.nn), 2) < 0))))) {
          c.f.done_achievement(2, 2, $.nn);
          $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET credits=credits+500 WHERE username='")) + R.str($.nn))) + R.str("'")));
          $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET credits2=credits2 WHERE username='")) + R.str($.nn))) + R.str("'")));
          c.f.get_title("⟦t00076⟧", $.nn);
        } else if (R.bool((R.bool((R.cmp(R.int(c.f.fetch_achievement(2, $.nn)), 10) >= 0)) && R.bool((R.cmp(c.f.check_achievement(2, $.nn), 1) < 0))))) {
          $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET credits=credits+100 WHERE username='")) + R.str($.nn))) + R.str("'")));
          $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET credits2=credits2 WHERE username='")) + R.str($.nn))) + R.str("'")));
          c.f.done_achievement(2, 1, $.nn);
        }
      }
      if (R.bool(!R.bool($.is_npc))) {
        $.result = R.copy($.db.query(("SELECT nicks FROM " + R.str($.gtablepre) + "users WHERE username = '" + R.str($.killname) + "'")));
        $.ns = R.copy($.db.result($.result, 0));
        if (R.bool((R.bool(!R.eq(c.objects.position($.ns, "keyTitle"), false, true)) && R.bool(R.eq($.wp, "⟦i01551⟧"))))) {
          c.f.update_achievement(31, $.nn, R.add(R.int(c.f.fetch_achievement(31, $.nn)), 1));
          if (R.bool((R.bool((R.cmp(R.int(c.f.fetch_achievement(31, $.nn)), 1) >= 0)) && R.bool((R.cmp(c.f.check_achievement(31, $.nn), 999) < 0))))) {
            c.f.done_achievement(31, 999, $.nn);
            c.f.get_title("⟦t00100⟧", $.nn);
            c.f.get_title("⟦t00123⟧", $.killname);
          }
        }
      }
      if (R.bool(!R.bool($.is_npc))) {
        $.result = R.copy($.db.query(("SELECT nicks FROM " + R.str($.gtablepre) + "users WHERE username = '" + R.str($.killname) + "'")));
        $.ns1 = R.copy($.db.result($.result, 0));
        $.result = R.copy($.db.query(("SELECT nicks FROM " + R.str($.gtablepre) + "users WHERE username = '" + R.str($.nn) + "'")));
        $.ns2 = R.copy($.db.result($.result, 0));
        if (R.bool((R.bool(!R.eq(c.f.strpos($.ns2, "LOOP"), false, true)) || R.bool(!R.eq(c.f.strpos($.ns1, "LOOP"), false, true))))) {
          if (R.bool((R.cmp(c.f.check_achievement(32, $.nn), 999) < 0))) {
            c.f.done_achievement(32, 999, $.nn);
          }
          if (R.bool((R.cmp(c.f.check_achievement(32, $.killname), 999) < 0))) {
            c.f.done_achievement(32, 999, $.killname);
          }
          c.f.get_title("⟦t00118⟧", $.nn);
          c.f.get_title("⟦t00118⟧", $.killname);
        }
      }
      if (R.bool($.is_npc)) {
        c.f.update_achievement(3, $.nn, R.add(R.int(c.f.fetch_achievement(3, $.nn)), 1));
        if (R.bool((R.bool((R.cmp(R.int(c.f.fetch_achievement(3, $.nn)), 10000) >= 0)) && R.bool((R.cmp(c.f.check_achievement(3, $.nn), 999) < 0))))) {
          c.f.done_achievement(3, 999, $.nn);
          $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET credits=credits+500 WHERE username='")) + R.str($.nn))) + R.str("'")));
          c.f.wheelchair_award_credits2($.nn, 15);
          c.f.get_title("⟦t00005⟧", $.nn);
        } else if (R.bool((R.bool((R.cmp(R.int(c.f.fetch_achievement(3, $.nn)), 500) >= 0)) && R.bool((R.cmp(c.f.check_achievement(3, $.nn), 2) < 0))))) {
          c.f.done_achievement(3, 2, $.nn);
          $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET credits=credits+200 WHERE username='")) + R.str($.nn))) + R.str("'")));
          $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET credits2=credits2 WHERE username='")) + R.str($.nn))) + R.str("'")));
          c.f.get_title("⟦t00004⟧", $.nn);
        } else if (R.bool((R.bool((R.cmp(R.int(c.f.fetch_achievement(3, $.nn)), 100) >= 0)) && R.bool((R.cmp(c.f.check_achievement(3, $.nn), 1) < 0))))) {
          $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET credits=credits WHERE username='")) + R.str($.nn))) + R.str("'")));
          c.f.wheelchair_award_credits2($.nn, 5);
          c.f.done_achievement(3, 1, $.nn);
        }
      }
      if (R.bool((R.bool($.is_npc) && R.bool((R.bool(R.eq($.killname, "⟦n00032⟧")) || R.bool(R.eq($.killname, "⟦v00008⟧ ⟦n00032⟧"))))))) {
        c.f.update_achievement(4, $.nn, R.add(R.int(c.f.fetch_achievement(4, $.nn)), 1));
        if (R.bool((R.bool((R.cmp(R.int(c.f.fetch_achievement(4, $.nn)), 9) >= 0)) && R.bool((R.cmp(c.f.check_achievement(4, $.nn), 999) < 0))))) {
          c.f.done_achievement(4, 999, $.nn);
          c.f.get_title("⟦t00006⟧", $.nn);
        } else if (R.bool((R.bool((R.cmp(R.int(c.f.fetch_achievement(4, $.nn)), 1) >= 0)) && R.bool((R.cmp(c.f.check_achievement(4, $.nn), 1) < 0))))) {
          c.f.done_achievement(4, 1, $.nn);
          $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET credits=credits+50 WHERE username='")) + R.str($.nn))) + R.str("'")));
          c.f.wheelchair_award_credits2($.nn, 75);
        }
      }
      if (R.bool((R.bool($.is_npc) && R.bool((R.bool(R.eq($.killname, "⟦n00033⟧")) || R.bool(R.eq($.killname, "⟦v00009⟧ ⟦n00033⟧"))))))) {
        c.f.update_achievement(13, $.nn, R.add(R.int(c.f.fetch_achievement(13, $.nn)), 1));
        if (R.bool((R.bool((R.cmp(R.int(c.f.fetch_achievement(13, $.nn)), 3) >= 0)) && R.bool((R.cmp(c.f.check_achievement(13, $.nn), 999) < 0))))) {
          c.f.done_achievement(13, 999, $.nn);
          c.f.get_title("⟦t00007⟧", $.nn);
        } else if (R.bool((R.bool((R.cmp(R.int(c.f.fetch_achievement(13, $.nn)), 1) >= 0)) && R.bool((R.cmp(c.f.check_achievement(13, $.nn), 1) < 0))))) {
          c.f.done_achievement(13, 1, $.nn);
          $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET credits=credits+50 WHERE username='")) + R.str($.nn))) + R.str("'")));
          c.f.wheelchair_award_credits2($.nn, 75);
        }
      }
      if (R.bool((R.bool($.is_npc) && R.bool((R.bool(R.eq($.killname, "⟦n00138⟧")) || R.bool(R.eq($.killname, "⟦v00010⟧ ⟦n00138⟧"))))))) {
        c.f.update_achievement(20, $.nn, R.add(R.int(c.f.fetch_achievement(20, $.nn)), 1));
        if (R.bool((R.bool((R.cmp(R.int(c.f.fetch_achievement(20, $.nn)), 1) >= 0)) && R.bool((R.cmp(c.f.check_achievement(20, $.nn), 999) < 0))))) {
          c.f.done_achievement(20, 999, $.nn);
          $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET credits=credits+268 WHERE username='")) + R.str($.nn))) + R.str("'")));
          c.f.wheelchair_award_credits2($.nn, 263);
          c.f.get_title("⟦t00012⟧", $.nn);
        }
      }
      if (R.bool((R.bool($.is_npc) && R.bool((R.bool(R.eq($.killname, "⟦n00139⟧")) || R.bool(R.eq($.killname, "⟦v00010⟧ ⟦n00139⟧"))))))) {
        c.f.update_achievement(21, $.nn, R.add(R.int(c.f.fetch_achievement(21, $.nn)), 1));
        if (R.bool((R.bool((R.cmp(R.int(c.f.fetch_achievement(21, $.nn)), 1) >= 0)) && R.bool((R.cmp(c.f.check_achievement(21, $.nn), 999) < 0))))) {
          c.f.done_achievement(21, 999, $.nn);
          $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET credits=credits+233 WHERE username='")) + R.str($.nn))) + R.str("'")));
          c.f.wheelchair_award_credits2($.nn, 233);
          c.f.get_title("⟦t00013⟧", $.nn);
        }
      }
      if (R.bool((R.bool($.is_npc) && R.bool((R.bool(R.eq($.killname, "⟦n00147⟧")) || R.bool(R.eq($.killname, "⟦v00011⟧ ⟦n00147⟧"))))))) {
        c.f.update_achievement(22, $.nn, R.add(R.int(c.f.fetch_achievement(22, $.nn)), 1));
        if (R.bool((R.bool((R.cmp(R.int(c.f.fetch_achievement(22, $.nn)), 1) >= 0)) && R.bool((R.cmp(c.f.check_achievement(22, $.nn), 999) < 0))))) {
          c.f.done_achievement(22, 999, $.nn);
          $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET credits=credits+2333 WHERE username='")) + R.str($.nn))) + R.str("'")));
          $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET credits2=credits2 WHERE username='")) + R.str($.nn))) + R.str("'")));
          c.f.get_title("⟦t00014⟧", $.nn);
        }
      }
      if (R.bool((R.bool($.is_npc) && R.bool((R.bool(R.eq($.killname, "⟦n00148⟧")) || R.bool(R.eq($.killname, "⟦v00011⟧ ⟦n00148⟧"))))))) {
        c.f.update_achievement(23, $.nn, R.add(R.int(c.f.fetch_achievement(23, $.nn)), 1));
        if (R.bool((R.bool((R.cmp(R.int(c.f.fetch_achievement(23, $.nn)), 1) >= 0)) && R.bool((R.cmp(c.f.check_achievement(23, $.nn), 999) < 0))))) {
          c.f.done_achievement(23, 999, $.nn);
          $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET credits=credits WHERE username='")) + R.str($.nn))) + R.str("'")));
          c.f.wheelchair_award_credits2($.nn, 888);
          c.f.get_title("⟦t00015⟧", $.nn);
        }
      }
      if (R.bool((R.bool($.is_npc) && R.bool((R.bool(R.eq($.killname, "⟦n00140⟧")) || R.bool(R.eq($.killname, "⟦v00010⟧ ⟦n00140⟧"))))))) {
        c.f.update_achievement(24, $.nn, R.add(R.int(c.f.fetch_achievement(24, $.nn)), 1));
        if (R.bool((R.bool((R.cmp(R.int(c.f.fetch_achievement(24, $.nn)), 1) >= 0)) && R.bool((R.cmp(c.f.check_achievement(24, $.nn), 999) < 0))))) {
          c.f.done_achievement(24, 999, $.nn);
          $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET credits=credits+211 WHERE username='")) + R.str($.nn))) + R.str("'")));
          c.f.wheelchair_award_credits2($.nn, 299);
          c.f.get_title("⟦t00016⟧", $.nn);
        }
      }
      if (R.bool((R.bool($.is_npc) && R.bool((R.bool(R.eq($.killname, "⟦n00145⟧")) || R.bool(R.eq($.killname, "⟦v00010⟧ ⟦n00145⟧"))))))) {
        c.f.update_achievement(25, $.nn, R.add(R.int(c.f.fetch_achievement(25, $.nn)), 1));
        if (R.bool((R.bool((R.cmp(R.int(c.f.fetch_achievement(25, $.nn)), 1) >= 0)) && R.bool((R.cmp(c.f.check_achievement(25, $.nn), 999) < 0))))) {
          c.f.done_achievement(25, 999, $.nn);
          $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET credits=credits+111 WHERE username='")) + R.str($.nn))) + R.str("'")));
          c.f.wheelchair_award_credits2($.nn, 333);
          c.f.get_title("⟦t00017⟧", $.nn);
        }
      }
      if (R.bool((R.bool($.is_npc) && R.bool((R.bool(R.eq($.killname, "⟦n00023⟧")) || R.bool(R.eq($.killname, "⟦v00012⟧ ⟦n00023⟧"))))))) {
        c.f.update_achievement(26, $.nn, R.add(R.int(c.f.fetch_achievement(26, $.nn)), 1));
        if (R.bool((R.bool((R.cmp(R.int(c.f.fetch_achievement(26, $.nn)), 1) >= 0)) && R.bool((R.cmp(c.f.check_achievement(26, $.nn), 999) < 0))))) {
          c.f.done_achievement(26, 999, $.nn);
          $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET credits=credits+1 WHERE username='")) + R.str($.nn))) + R.str("'")));
          c.f.wheelchair_award_credits2($.nn, 111);
          c.f.get_title("⟦t00018⟧", $.nn);
        }
      }
      if (R.bool((R.bool((R.cmp($.is_npc, 20) >= 0)) && R.bool((R.cmp($.is_npc, 22) <= 0))))) {
        c.f.update_achievement(27, $.nn, R.add(R.int(c.f.fetch_achievement(27, $.nn)), 1));
        if (R.bool((R.bool((R.cmp(R.int(c.f.fetch_achievement(27, $.nn)), 100) >= 0)) && R.bool((R.cmp(c.f.check_achievement(27, $.nn), 999) < 0))))) {
          c.f.done_achievement(27, 999, $.nn);
          $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET credits=credits+500 WHERE username='")) + R.str($.nn))) + R.str("'")));
          $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET credits2=credits2 WHERE username='")) + R.str($.nn))) + R.str("'")));
          c.f.get_title("⟦t00019⟧", $.nn);
        } else if (R.bool((R.bool((R.cmp(R.int(c.f.fetch_achievement(27, $.nn)), 30) >= 0)) && R.bool((R.cmp(c.f.check_achievement(27, $.nn), 2) < 0))))) {
          c.f.done_achievement(27, 2, $.nn);
          $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET credits=credits+300 WHERE username='")) + R.str($.nn))) + R.str("'")));
          $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET credits2=credits2 WHERE username='")) + R.str($.nn))) + R.str("'")));
        } else if (R.bool((R.bool((R.cmp(R.int(c.f.fetch_achievement(27, $.nn)), 1) >= 0)) && R.bool((R.cmp(c.f.check_achievement(27, $.nn), 1) < 0))))) {
          $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET credits=credits WHERE username='")) + R.str($.nn))) + R.str("'")));
          c.f.wheelchair_award_credits2($.nn, 10);
          c.f.done_achievement(27, 1, $.nn);
        }
      }
      if (R.bool(R.eq($.is_npc, 92))) {
        c.f.update_achievement(56, $.nn, R.add(R.int(c.f.fetch_achievement(56, $.nn)), 1));
        if (R.bool((R.bool((R.cmp(R.int(c.f.fetch_achievement(56, $.nn)), 366) >= 0)) && R.bool((R.cmp(c.f.check_achievement(56, $.nn), 999) < 0))))) {
          c.f.done_achievement(56, 999, $.nn);
          $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET credits=credits+250 WHERE username='")) + R.str($.nn))) + R.str("'")));
          $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET credits2=credits2 WHERE username='")) + R.str($.nn))) + R.str("'")));
          c.f.get_title("⟦t00059⟧", $.nn);
        } else if (R.bool((R.bool((R.cmp(R.int(c.f.fetch_achievement(56, $.nn)), 180) >= 0)) && R.bool((R.cmp(c.f.check_achievement(56, $.nn), 2) < 0))))) {
          c.f.done_achievement(56, 2, $.nn);
          $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET credits=credits+100 WHERE username='")) + R.str($.nn))) + R.str("'")));
          $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET credits2=credits2 WHERE username='")) + R.str($.nn))) + R.str("'")));
          c.f.get_title("⟦t00058⟧", $.nn);
        } else if (R.bool((R.bool((R.cmp(R.int(c.f.fetch_achievement(56, $.nn)), 1) >= 0)) && R.bool((R.cmp(c.f.check_achievement(56, $.nn), 1) < 0))))) {
          $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET credits=credits WHERE username='")) + R.str($.nn))) + R.str("'")));
          c.f.wheelchair_award_credits2($.nn, 10);
          c.f.done_achievement(56, 1, $.nn);
        }
      }
      if (R.bool(R.eq($.is_npc, 89))) {
        c.f.update_achievement(57, $.nn, R.add(R.int(c.f.fetch_achievement(57, $.nn)), 1));
        if (R.bool((R.bool((R.cmp(R.int(c.f.fetch_achievement(57, $.nn)), 103) >= 0)) && R.bool((R.cmp(c.f.check_achievement(57, $.nn), 999) < 0))))) {
          c.f.done_achievement(57, 999, $.nn);
          $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET credits=credits+250 WHERE username='")) + R.str($.nn))) + R.str("'")));
          $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET credits2=credits2 WHERE username='")) + R.str($.nn))) + R.str("'")));
          c.f.get_title("⟦t00061⟧", $.nn);
        } else if (R.bool((R.bool((R.cmp(R.int(c.f.fetch_achievement(57, $.nn)), 52) >= 0)) && R.bool((R.cmp(c.f.check_achievement(57, $.nn), 2) < 0))))) {
          c.f.done_achievement(57, 2, $.nn);
          $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET credits=credits+100 WHERE username='")) + R.str($.nn))) + R.str("'")));
          $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET credits2=credits2 WHERE username='")) + R.str($.nn))) + R.str("'")));
          c.f.get_title("⟦t00060⟧", $.nn);
        } else if (R.bool((R.bool((R.cmp(R.int(c.f.fetch_achievement(57, $.nn)), 1) >= 0)) && R.bool((R.cmp(c.f.check_achievement(57, $.nn), 1) < 0))))) {
          $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET credits=credits WHERE username='")) + R.str($.nn))) + R.str("'")));
          c.f.wheelchair_award_credits2($.nn, 10);
          c.f.done_achievement(57, 1, $.nn);
        }
      }
      return null;
    } finally { R.release($); }
  });
  c.declare("check_item_achievement", function rule_check_item_achievement(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["nn","i","ie","is","ik","isk"]);
    try {
      R.alias(R.slot($, "gamecfg"), R.slot(c.globals, "gamecfg"));
      R.alias(R.slot($, "name"), R.slot(c.globals, "name"));
      R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
      R.alias(R.slot($, "gtablepre"), R.slot(c.globals, "gtablepre"));
      R.alias(R.slot($, "now"), R.slot(c.globals, "now"));
      R.alias(R.slot($, "starttime"), R.slot(c.globals, "starttime"));
      R.alias(R.slot($, "gamestate"), R.slot(c.globals, "gamestate"));
      if (R.bool((R.bool(R.eq($.gamestate, 50)) && R.bool(R.eq($.i, "⟦i00080⟧"))))) {
        $.t = (R.num($.now) - R.num($.starttime));
        $.besttime = R.int(c.f.fetch_achievement(28, $.nn));
        if (R.bool((R.bool((R.cmp($.t, $.besttime) < 0)) || R.bool(R.eq($.besttime, 0))))) {
          c.f.update_achievement(28, $.nn, $.t);
        }
        if (R.bool((R.bool(!R.bool(c.f.check_achievement(28, $.nn))) && R.bool((R.cmp($.t, 1800) <= 0))))) {
          c.f.done_achievement(28, 999, $.nn);
          $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET credits=credits+250 WHERE username='")) + R.str($.nn))) + R.str("'")));
          $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET credits2=credits2 WHERE username='")) + R.str($.nn))) + R.str("'")));
          c.f.get_title("⟦t00109⟧", $.nn);
        }
      }
      if (R.bool((R.bool((R.bool(R.eq($.ik, "HS")) || R.bool(R.eq($.ik, "HH")))) || R.bool(R.eq($.ik, "HB"))))) {
        $.heal = R.copy($.ie);
        if (R.bool(R.eq($.ik, "HB"))) {
          R.modify(R.slot($, "heal"), "+", $.ie);
        }
        $.uu = R.add(R.int(c.f.fetch_achievement(29, $.nn)), $.heal);
        if (R.bool((R.cmp($.uu, 9999999) > 0))) {
          $.uu = 9999999;
        }
        c.f.update_achievement(29, $.nn, $.uu);
        if (R.bool((R.bool((R.cmp(R.int(c.f.fetch_achievement(29, $.nn)), 999983) >= 0)) && R.bool((R.cmp(c.f.check_achievement(29, $.nn), 999) < 0))))) {
          c.f.done_achievement(29, 999, $.nn);
          $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET credits=credits WHERE username='")) + R.str($.nn))) + R.str("'")));
          c.f.wheelchair_award_credits2($.nn, 200);
          c.f.get_title("⟦t00021⟧", $.nn);
        } else if (R.bool((R.bool((R.cmp(R.int(c.f.fetch_achievement(29, $.nn)), 142857) >= 0)) && R.bool((R.cmp(c.f.check_achievement(29, $.nn), 2) < 0))))) {
          c.f.done_achievement(29, 2, $.nn);
          $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET credits=credits WHERE username='")) + R.str($.nn))) + R.str("'")));
          c.f.wheelchair_award_credits2($.nn, 50);
          c.f.get_title("⟦t00020⟧", $.nn);
        } else if (R.bool((R.bool((R.cmp(R.int(c.f.fetch_achievement(29, $.nn)), 32767) >= 0)) && R.bool((R.cmp(c.f.check_achievement(29, $.nn), 1) < 0))))) {
          $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET credits=credits WHERE username='")) + R.str($.nn))) + R.str("'")));
          c.f.wheelchair_award_credits2($.nn, 5);
          c.f.done_achievement(29, 1, $.nn);
        }
      }
      $.kk = R.copy(c.f.substr($.ik, 0, 1));
      if (R.bool((R.bool(R.eq($.kk, "P")) && R.bool((R.cmp($.ie, 30) >= 0))))) {
        c.f.update_achievement(30, $.nn, R.add(R.int(c.f.fetch_achievement(30, $.nn)), 1));
        if (R.bool((R.bool((R.cmp(R.int(c.f.fetch_achievement(30, $.nn)), 365) >= 0)) && R.bool((R.cmp(c.f.check_achievement(30, $.nn), 999) < 0))))) {
          c.f.done_achievement(30, 999, $.nn);
          $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET credits=credits WHERE username='")) + R.str($.nn))) + R.str("'")));
          c.f.wheelchair_award_credits2($.nn, 200);
          c.f.get_title("⟦t00023⟧", $.nn);
        } else if (R.bool((R.bool((R.cmp(R.int(c.f.fetch_achievement(30, $.nn)), 133) >= 0)) && R.bool((R.cmp(c.f.check_achievement(30, $.nn), 2) < 0))))) {
          c.f.done_achievement(30, 2, $.nn);
          $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET credits=credits WHERE username='")) + R.str($.nn))) + R.str("'")));
          c.f.wheelchair_award_credits2($.nn, 50);
          c.f.get_title("⟦t00022⟧", $.nn);
        } else if (R.bool((R.bool((R.cmp(R.int(c.f.fetch_achievement(30, $.nn)), 5) >= 0)) && R.bool((R.cmp(c.f.check_achievement(30, $.nn), 1) < 0))))) {
          $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET credits=credits WHERE username='")) + R.str($.nn))) + R.str("'")));
          c.f.wheelchair_award_credits2($.nn, 5);
          c.f.done_achievement(30, 1, $.nn);
        }
      }
      if (R.bool(R.eq($.i, "⟦i01716⟧"))) {
        c.f.update_achievement(34, $.nn, R.add(R.int(c.f.fetch_achievement(34, $.nn)), 1));
        $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET credits=credits+20 WHERE username='")) + R.str($.nn))) + R.str("'")));
        $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET wingames=wingames+1 WHERE username='")) + R.str($.nn))) + R.str("'")));
        if (R.bool((R.bool((R.cmp(R.int(c.f.fetch_achievement(34, $.nn)), 101) >= 0)) && R.bool((R.cmp(c.f.check_achievement(34, $.nn), 999) < 0))))) {
          c.f.done_achievement(34, 999, $.nn);
          $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET credits=credits+100 WHERE username='")) + R.str($.nn))) + R.str("'")));
          c.f.wheelchair_award_credits2($.nn, 200);
          c.f.get_title("⟦t00066⟧", $.nn);
        } else if (R.bool((R.bool((R.cmp(R.int(c.f.fetch_achievement(34, $.nn)), 36) >= 0)) && R.bool((R.cmp(c.f.check_achievement(34, $.nn), 2) < 0))))) {
          c.f.done_achievement(34, 2, $.nn);
          $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET credits=credits+50 WHERE username='")) + R.str($.nn))) + R.str("'")));
          c.f.wheelchair_award_credits2($.nn, 50);
          c.f.get_title("⟦t00065⟧", $.nn);
        } else if (R.bool((R.bool((R.cmp(R.int(c.f.fetch_achievement(34, $.nn)), 1) >= 0)) && R.bool((R.cmp(c.f.check_achievement(34, $.nn), 1) < 0))))) {
          c.f.done_achievement(34, 1, $.nn);
          $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET credits=credits+10 WHERE username='")) + R.str($.nn))) + R.str("'")));
          c.f.wheelchair_award_credits2($.nn, 5);
          c.f.get_title("⟦t00064⟧", $.nn);
        }
      }
      if (R.bool((R.bool(c.objects.has($.i, "nailConsumable")) || R.bool(c.objects.has($.i, "nailEnhanced"))))) {
        $.enhance = R.copy($.ie);
        $.uu = R.add(R.int(c.f.fetch_achievement(53, $.nn)), $.enhance);
        if (R.bool((R.cmp($.uu, 9999999) > 0))) {
          $.uu = 9999999;
        }
        c.f.update_achievement(53, $.nn, $.uu);
        if (R.bool((R.bool((R.cmp(R.int(c.f.fetch_achievement(53, $.nn)), 17777) >= 0)) && R.bool((R.cmp(c.f.check_achievement(53, $.nn), 999) < 0))))) {
          c.f.done_achievement(53, 999, $.nn);
          $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET credits=credits WHERE username='")) + R.str($.nn))) + R.str("'")));
          c.f.wheelchair_award_credits2($.nn, 200);
          c.f.get_title("⟦t00053⟧", $.nn);
        } else if (R.bool((R.bool((R.cmp(R.int(c.f.fetch_achievement(53, $.nn)), 1777) >= 0)) && R.bool((R.cmp(c.f.check_achievement(53, $.nn), 2) < 0))))) {
          c.f.done_achievement(53, 2, $.nn);
          $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET credits=credits WHERE username='")) + R.str($.nn))) + R.str("'")));
          c.f.wheelchair_award_credits2($.nn, 50);
          c.f.get_title("⟦t00052⟧", $.nn);
        } else if (R.bool((R.bool((R.cmp(R.int(c.f.fetch_achievement(53, $.nn)), 777) >= 0)) && R.bool((R.cmp(c.f.check_achievement(53, $.nn), 1) < 0))))) {
          $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET credits=credits WHERE username='")) + R.str($.nn))) + R.str("'")));
          c.f.wheelchair_award_credits2($.nn, 5);
          c.f.done_achievement(53, 1, $.nn);
        }
      }
      if (R.bool(!R.eq(c.objects.position($.i, "whetstone"), false, true))) {
        $.enhance = R.copy($.ie);
        $.uu = R.add(R.int(c.f.fetch_achievement(54, $.nn)), $.enhance);
        if (R.bool((R.cmp($.uu, 9999999) > 0))) {
          $.uu = 9999999;
        }
        c.f.update_achievement(54, $.nn, $.uu);
        if (R.bool((R.bool((R.cmp(R.int(c.f.fetch_achievement(54, $.nn)), 17777) >= 0)) && R.bool((R.cmp(c.f.check_achievement(54, $.nn), 999) < 0))))) {
          c.f.done_achievement(54, 999, $.nn);
          $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET credits=credits WHERE username='")) + R.str($.nn))) + R.str("'")));
          c.f.wheelchair_award_credits2($.nn, 200);
          c.f.get_title("⟦t00055⟧", $.nn);
        } else if (R.bool((R.bool((R.cmp(R.int(c.f.fetch_achievement(54, $.nn)), 1777) >= 0)) && R.bool((R.cmp(c.f.check_achievement(54, $.nn), 2) < 0))))) {
          c.f.done_achievement(54, 2, $.nn);
          $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET credits=credits WHERE username='")) + R.str($.nn))) + R.str("'")));
          c.f.wheelchair_award_credits2($.nn, 50);
          c.f.get_title("⟦t00054⟧", $.nn);
        } else if (R.bool((R.bool((R.cmp(R.int(c.f.fetch_achievement(54, $.nn)), 777) >= 0)) && R.bool((R.cmp(c.f.check_achievement(54, $.nn), 1) < 0))))) {
          $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET credits=credits WHERE username='")) + R.str($.nn))) + R.str("'")));
          c.f.wheelchair_award_credits2($.nn, 5);
          c.f.done_achievement(54, 1, $.nn);
        }
      }
      if (R.bool(R.eq($.i, "⟦i00581⟧"))) {
        $.enhance = R.copy($.ie);
        $.uu = R.add(R.int(c.f.fetch_achievement(55, $.nn)), $.enhance);
        if (R.bool((R.cmp($.uu, 9999999) > 0))) {
          $.uu = 9999999;
        }
        c.f.update_achievement(55, $.nn, $.uu);
        if (R.bool((R.bool((R.cmp(R.int(c.f.fetch_achievement(55, $.nn)), 17777) >= 0)) && R.bool((R.cmp(c.f.check_achievement(55, $.nn), 999) < 0))))) {
          c.f.done_achievement(55, 999, $.nn);
          $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET credits=credits WHERE username='")) + R.str($.nn))) + R.str("'")));
          c.f.wheelchair_award_credits2($.nn, 200);
          c.f.get_title("⟦t00057⟧", $.nn);
        } else if (R.bool((R.bool((R.cmp(R.int(c.f.fetch_achievement(55, $.nn)), 1777) >= 0)) && R.bool((R.cmp(c.f.check_achievement(55, $.nn), 2) < 0))))) {
          c.f.done_achievement(55, 2, $.nn);
          $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET credits=credits WHERE username='")) + R.str($.nn))) + R.str("'")));
          c.f.wheelchair_award_credits2($.nn, 50);
          c.f.get_title("⟦t00056⟧", $.nn);
        } else if (R.bool((R.bool((R.cmp(R.int(c.f.fetch_achievement(55, $.nn)), 777) >= 0)) && R.bool((R.cmp(c.f.check_achievement(55, $.nn), 1) < 0))))) {
          $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET credits=credits WHERE username='")) + R.str($.nn))) + R.str("'")));
          c.f.wheelchair_award_credits2($.nn, 5);
          c.f.done_achievement(55, 1, $.nn);
        }
      }
      return null;
    } finally { R.release($); }
  });
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/wheelchair.func.php")), $, true, false);
  c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/achievement_routes.func.php")), $, true, false);
  c.include((R.str("/include/game") + R.str("/daily_bingo.func.php")), $, true, true);
  return 1;
}
