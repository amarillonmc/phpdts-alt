// BUFFALO · include/devtools/achrevupdate.func.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  c.declare("achrev_update", function rule_achrev_update(..._args) {
    const $ = R.bindArgs(R.scope(), _args, []);
    try {
      R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
      R.alias(R.slot($, "gtablepre"), R.slot(c.globals, "gtablepre"));
      R.alias(R.slot($, "exit"), R.slot(c.globals, "exit"));
      $.result = R.copy($.db.query(("SELECT * FROM " + R.str($.gtablepre) + "users")));
      _loop1: while (R.bool(($.ur = R.copy($.db.fetch_array($.result))))) {
        c.tick();
        R.child(R.slot($, "udatas")).value = R.copy($.ur);
      }
      $.alist = R.copy(c.f.get_achlist());
      $.nums = 0;
      const _loop2Source = $.udatas;
      _loop2: for (const _loop2Key of R.keys(_loop2Source)) {
        c.tick();
        $.ukey = _loop2Key;
        $.udata = R.copy(_loop2Source[_loop2Key]);
        if (R.bool((R.bool(!R.bool(!R.bool(R.lookup($.udata, "achievement")))) && R.bool(!R.bool(R.lookup($.udata, "achrev")))))) {
          c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/achievement.func.php")), $, true, false);
          $.n = R.copy(R.at($.udata, "username"));
          $.new_ach = R.record();
          $.cpl = R.record();
          $.prc = R.record();
          const _loop3Source = $.alist;
          _loop3: for (const _loop3Key of R.keys(_loop3Source)) {
            c.tick();
            $.i = _loop3Key;
            $.iarr = R.copy(_loop3Source[_loop3Key]);
            if (R.bool((R.cmp($.i, 57) <= 0))) {
              R.child(R.slot($, "cpl"), $.i).value = R.copy(c.f.check_achievement($.i, $.n));
              R.child(R.slot($, "prc"), $.i).value = R.copy(c.f.fetch_achievement($.i, $.n));
              if (R.bool((R.bool(!R.bool(!R.bool(R.lookup($.cpl, $.i)))) || R.bool(!R.bool(!R.bool(R.lookup($.prc, $.i))))))) {
                if (R.bool(R.eq(R.at($.cpl, $.i), 999))) {
                  if (R.bool((R.bool((R.bool((R.bool(R.eq($.i, 16)) || R.bool(R.eq($.i, 17)))) || R.bool(R.eq($.i, 18)))) || R.bool(R.eq($.i, 19))))) {
                    R.child(R.slot($, "cpl"), $.i).value = 1;
                  } else {
                    R.child(R.slot($, "cpl"), $.i).value = R.copy(((_v) => R.bool(_v) ? _v : c.f.count(R.at($.iarr, "name")))(R.at($.iarr, "lvl")));
                  }
                }
                R.child(R.child(R.slot($, "new_ach"), $.i), "l").value = R.copy(((_v) => R.bool(_v) ? _v : 0)(R.at($.cpl, $.i)));
                R.child(R.child(R.slot($, "new_ach"), $.i), "v").value = R.copy(((_v) => R.bool(_v) ? _v : 0)(R.at($.prc, $.i)));
              }
            }
          }
          $.new_ach = R.copy(c.f.json_encode($.new_ach));
          $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET achievement='',achrev='" + R.str($.new_ach) + "' WHERE username='")) + R.str(R.at($.udata, "username")))) + R.str("'")));
          c.emit(("⟪018583⟫ " + R.str(R.at($.udata, "username")) + " ⟪018584⟫<br>"));
          R.increment(R.slot($, "nums"), 1, true);
          R.remove($, "cpl");
          R.remove($, "prc");
          R.remove($, "alist");
          R.remove($, "new_ach");
          R.remove($, "n");
        } else if (R.bool(!R.bool(!R.bool(R.lookup($.udata, "achievement"))))) {
          $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET achievement='' WHERE username='")) + R.str(R.at($.udata, "username")))) + R.str("'")));
          R.increment(R.slot($, "nums"), 1, true);
          c.emit(("⟪018585⟫ " + R.str(R.at($.udata, "username")) + " ⟪018586⟫<br>"));
        }
        R.remove($.udatas, $.ukey);
      }
      if (R.bool(!R.bool($.nums))) {
        c.emit("⟪018587⟫<br>");
      } else {
        c.emit(("<br>⟪018588⟫" + R.str($.nums) + "⟪018589⟫<br>"));
      }
      c.emit($.exit);
      return null;
      return null;
    } finally { R.release($); }
  });
  c.declare("nicksrev_update", function rule_nicksrev_update(..._args) {
    const $ = R.bindArgs(R.scope(), _args, []);
    try {
      R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
      R.alias(R.slot($, "gtablepre"), R.slot(c.globals, "gtablepre"));
      R.alias(R.slot($, "gamecfg"), R.slot(c.globals, "gamecfg"));
      R.alias(R.slot($, "exit"), R.slot(c.globals, "exit"));
      R.alias(R.slot($, "titles_list"), R.slot(c.globals, "titles_list"));
      $.result = R.copy($.db.query(("SELECT * FROM " + R.str($.gtablepre) + "users")));
      _loop4: while (R.bool(($.ur = R.copy($.db.fetch_array($.result))))) {
        c.tick();
        R.child(R.slot($, "udatas")).value = R.copy($.ur);
        R.remove($, "ur");
      }
      $.tlist = R.copy($.titles_list);
      $.nums = 0;
      const _loop5Source = $.udatas;
      _loop5: for (const _loop5Key of R.keys(_loop5Source)) {
        c.tick();
        $.ukey = _loop5Key;
        $.udata = R.copy(_loop5Source[_loop5Key]);
        if (R.bool((R.bool(!R.bool(R.lookup($.udata, "nicksrev"))) || R.bool(!R.bool(c.f.is_numeric(R.at($.udata, "nick"))))))) {
          $.nkey = R.copy((R.bool((R.bool(!R.bool(!R.bool(R.lookup($.udata, "nick")))) && R.bool(!R.bool(c.f.is_numeric(R.at($.udata, "nick")))))) ? c.f.array_search(R.at($.udata, "nick"), $.tlist) : 0));
          $.db.query(("UPDATE " + R.str($.gtablepre) + "users SET nick='" + R.str($.nkey) + "' WHERE username='" + R.str(R.at($.udata, "username")) + "'"));
          $.nicks = R.copy(c.f.explode("/", R.at($.udata, "nicks")));
          const _loop6Source = $.nicks;
          _loop6: for (const _loop6Key of R.keys(_loop6Source)) {
            c.tick();
            $.nick = R.copy(_loop6Source[_loop6Key]);
            $.nkey = R.copy(c.f.array_search($.nick, $.tlist));
            c.f.titles_get_new(R.slot($, "udata"), $.nkey);
            R.remove($, "nkey");
          }
          $.db.query(("UPDATE " + R.str($.gtablepre) + "users SET nicksrev='" + R.str(R.at($.udata, "nicksrev")) + "' WHERE username='" + R.str(R.at($.udata, "username")) + "'"));
          R.remove($, "nicks");
          c.emit(("⟪018583⟫ " + R.str(R.at($.udata, "username")) + " ⟪018590⟫<br>"));
          R.increment(R.slot($, "nums"), 1, true);
        }
        R.remove($.udatas, $.ukey);
      }
      if (R.bool(!R.bool($.nums))) {
        c.emit("⟪018591⟫<br>");
      } else {
        c.emit(("<br>⟪018588⟫" + R.str($.nums) + "⟪018592⟫<br>"));
      }
      c.emit($.exit);
      return null;
      return null;
    } finally { R.release($); }
  });
  c.f.ob_end_clean();
  c.f.header("Content-Type: text/HTML; charset=utf-8");
  c.f.header("Cache-Control: no-cache");
  c.f.header("X-Accel-Buffering: no");
  c.f.ini_set("implicit_flush", 1);
  c.f.ob_implicit_flush(1);
  c.f.set_time_limit(0);
  c.f.ini_set("zlib.output_compression", 0);
  return 1;
}
