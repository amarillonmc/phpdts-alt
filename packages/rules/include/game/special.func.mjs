// BUFFALO · include/game/special.func.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  c.declare("getword", function rule_getword(..._args) {
    const $ = R.bindArgs(R.scope(), _args, []);
    try {
      R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
      R.alias(R.slot($, "gtablepre"), R.slot(c.globals, "gtablepre"));
      R.alias(R.slot($, "tablepre"), R.slot(c.globals, "tablepre"));
      R.alias(R.slot($, "name"), R.slot(c.globals, "name"));
      R.alias(R.slot($, "motto"), R.slot(c.globals, "motto"));
      R.alias(R.slot($, "lastword"), R.slot(c.globals, "lastword"));
      R.alias(R.slot($, "killmsg"), R.slot(c.globals, "killmsg"));
      R.alias(R.slot($, "udata"), R.slot(c.globals, "udata"));
      $.userinfo = R.copy($.udata);
      $.motto = R.copy(R.at($.userinfo, "motto"));
      $.lastword = R.copy(R.at($.userinfo, "lastword"));
      $.killmsg = R.copy(R.at($.userinfo, "killmsg"));
      return null;
    } finally { R.release($); }
  });
  c.declare("chgword", function rule_chgword(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["nmotto","nlastword","nkillmsg"]);
    try {
      R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
      R.alias(R.slot($, "gtablepre"), R.slot(c.globals, "gtablepre"));
      R.alias(R.slot($, "tablepre"), R.slot(c.globals, "tablepre"));
      R.alias(R.slot($, "name"), R.slot(c.globals, "name"));
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      R.alias(R.slot($, "udata"), R.slot(c.globals, "udata"));
      $.userinfo = R.copy($.udata);
      if (R.bool(!R.eq($.nmotto, R.at($.userinfo, "motto")))) {
        R.modify(R.slot($, "log"), ".", (R.bool(R.eq($.nmotto, "")) ? "⟪023881⟫" : (R.str((R.str("⟪023882⟫<span class=\"yellow\">") + R.str($.nmotto))) + R.str("</span>⟪025703⟫<br>"))));
      }
      if (R.bool(!R.eq($.nlastword, R.at($.userinfo, "lastword")))) {
        R.modify(R.slot($, "log"), ".", (R.bool(R.eq($.nlastword, "")) ? "⟪023883⟫" : (R.str((R.str("⟪023884⟫<span class=\"yellow\">") + R.str($.nlastword))) + R.str("</span>⟪025703⟫<br>"))));
      }
      if (R.bool(!R.eq($.nkillmsg, R.at($.userinfo, "killmsg")))) {
        R.modify(R.slot($, "log"), ".", (R.bool(R.eq($.nkillmsg, "")) ? "⟪023885⟫" : (R.str((R.str("⟪023886⟫<span class=\"yellow\">") + R.str($.nkillmsg))) + R.str("</span>⟪025703⟫<br>"))));
      }
      $.db.query(("UPDATE " + R.str($.gtablepre) + "users SET motto='" + R.str($.nmotto) + "', lastword='" + R.str($.nlastword) + "', killmsg='" + R.str($.nkillmsg) + "' WHERE username='" + R.str($.name) + "'"));
      $.mode = "command";
      return null;
      return null;
    } finally { R.release($); }
  });
  c.declare("chgpassword", function rule_chgpassword(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["oldpswd","newpswd","newpswd2"]);
    try {
      R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
      R.alias(R.slot($, "gtablepre"), R.slot(c.globals, "gtablepre"));
      R.alias(R.slot($, "tablepre"), R.slot(c.globals, "tablepre"));
      R.alias(R.slot($, "name"), R.slot(c.globals, "name"));
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      if (R.bool((R.bool((R.bool(!R.bool($.oldpswd)) || R.bool(!R.bool($.newpswd)))) || R.bool(!R.bool($.newpswd2))))) {
        R.modify(R.slot($, "log"), ".", "⟪023887⟫<br />");
        $.mode = "command";
        return null;
      } else if (R.bool(!R.eq($.newpswd, $.newpswd2, true))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"red\">⟪023888⟫</span><br />");
        $.mode = "command";
        return null;
      }
      $.oldpswd = R.copy(c.f.md5($.oldpswd));
      $.newpswd = R.copy(c.f.md5($.newpswd));
      $.result = R.copy($.db.query(("SELECT * FROM " + R.str($.gtablepre) + "users WHERE username='" + R.str($.name) + "'")));
      $.userinfo = R.copy($.db.fetch_array($.result));
      if (R.bool(R.eq($.oldpswd, R.at($.userinfo, "password")))) {
        $.db.query(("UPDATE " + R.str($.gtablepre) + "users SET `password` ='" + R.str($.newpswd) + "' WHERE username='" + R.str($.name) + "'"));
        R.modify(R.slot($, "log"), ".", "<span class=\"yellow\">⟪023889⟫</span><br />");
        c.f.gsetcookie("pass", $.newpswd);
        $.mode = "command";
        return null;
      } else {
        R.modify(R.slot($, "log"), ".", "<span class=\"red\">⟪023890⟫</span><br />");
        $.mode = "command";
        return null;
      }
      return null;
    } finally { R.release($); }
  });
  c.declare("oneonone", function rule_oneonone(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["sb","sf"]);
    try {
      R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
      R.alias(R.slot($, "gold"), R.slot(c.globals, "gold"));
      R.alias(R.slot($, "mode"), R.slot(c.globals, "mode"));
      R.alias(R.slot($, "now"), R.slot(c.globals, "now"));
      R.alias(R.slot($, "gtablepre"), R.slot(c.globals, "gtablepre"));
      R.alias(R.slot($, "tablepre"), R.slot(c.globals, "tablepre"));
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      R.alias(R.slot($, "name"), R.slot(c.globals, "name"));
      R.alias(R.slot($, "art"), R.slot(c.globals, "art"));
      R.alias(R.slot($, "arte"), R.slot(c.globals, "arte"));
      R.alias(R.slot($, "artk"), R.slot(c.globals, "artk"));
      R.alias(R.slot($, "arts"), R.slot(c.globals, "arts"));
      R.alias(R.slot($, "artsk"), R.slot(c.globals, "artsk"));
      $.mode = "command";
      if (R.bool(R.eq($.sb, $.sf))) {
        R.modify(R.slot($, "log"), ".", "⟪023891⟫<br>");
        return null;
      }
      if (R.bool((R.bool(R.eq($.artk, "XX")) || R.bool(R.eq($.artk, "XY"))))) {
        R.modify(R.slot($, "log"), ".", "⟪023892⟫<br>");
        return null;
      }
      $.result = R.copy($.db.query(("SELECT * FROM " + R.str($.tablepre) + "players WHERE name='" + R.str($.sb) + "' AND type = 0")));
      $.edata = R.copy($.db.fetch_array($.result));
      $.a1 = R.copy(R.at($.edata, "art"));
      $.a2 = R.copy(R.at($.edata, "artk"));
      $.a3 = R.copy(R.at($.edata, "pid"));
      $.a4 = R.copy(R.at($.edata, "hp"));
      if (R.bool(!R.bool($.a3))) {
        R.modify(R.slot($, "log"), ".", "⟪023893⟫ID⟪022737⟫<br>");
        return null;
      }
      if (R.bool(!R.bool($.a4))) {
        R.modify(R.slot($, "log"), ".", "⟪023894⟫<br>");
        return null;
      }
      $.result = R.copy($.db.query(("SELECT * FROM " + R.str($.tablepre) + "players WHERE name='" + R.str($.sf) + "' AND type = 0")));
      $.edata = R.copy($.db.fetch_array($.result));
      $.a1 = R.copy(R.at($.edata, "money"));
      if (R.bool((R.cmp($.a1, 1500) < 0))) {
        R.modify(R.slot($, "log"), ".", "⟪023895⟫1500G⟪023896⟫<br>");
        return null;
      }
      $.result = R.copy($.db.query(("SELECT * FROM " + R.str($.gtablepre) + "users WHERE username='" + R.str($.sb) + "'")));
      $.edata = R.copy($.db.fetch_array($.result));
      $.a1 = R.copy(R.at($.edata, "ip"));
      $.result = R.copy($.db.query(("SELECT * FROM " + R.str($.gtablepre) + "users WHERE username='" + R.str($.sf) + "'")));
      $.edata = R.copy($.db.fetch_array($.result));
      $.a2 = R.copy(R.at($.edata, "ip"));
      if (R.bool(R.eq($.a1, $.a2))) {

      }
      if (R.bool(c.f.preg_match("/[,|<|>|&|;|#|\"|\\s|\\p{C}]+/u", $.sb))) {
        R.modify(R.slot($, "log"), ".", "⟪023897⟫");
        return null;
      }
      $.art = R.copy($.sb);
      $.artk = "XY";
      $.arte = 1;
      $.arts = 1;
      $.artsk = "";
      $.taunt = (R.str((R.str((R.str($.sf) + R.str("⟪023898⟫"))) + R.str($.sb))) + R.str("⟪023899⟫"));
      $.db.query(("INSERT INTO " + R.str($.tablepre) + "chat (type,`time`,send,msg) VALUES ('4','" + R.str($.now) + "','" + R.str($.name) + "','" + R.str($.taunt) + "')"));
      $.result = R.copy($.db.query(("SELECT * FROM " + R.str($.tablepre) + "players WHERE name='" + R.str($.sb) + "' AND type = 0")));
      $.edata = R.copy($.db.fetch_array($.result));
      $.a1 = R.copy(R.at($.edata, "art"));
      $.a2 = R.copy(R.at($.edata, "artk"));
      if (R.bool((R.bool(R.eq($.a1, $.sf)) && R.bool(R.eq($.a2, "XY"))))) {
        $.artk = "XX";
        $.db.query(("UPDATE " + R.str($.tablepre) + "players SET artk='XX' WHERE `name` ='" + R.str($.sb) + "' AND type=0 "));
        $.taunt = "⟪023900⟫";
        $.db.query(("INSERT INTO " + R.str($.tablepre) + "chat (type,`time`,send,msg) VALUES ('4','" + R.str($.now) + "','" + R.str($.name) + "','" + R.str($.taunt) + "')"));
      }
      return null;
      return null;
    } finally { R.release($); }
  });
  c.declare("adtsk", function rule_adtsk(..._args) {
    const $ = R.bindArgs(R.scope(), _args, []);
    try {
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      R.alias(R.slot($, "mode"), R.slot(c.globals, "mode"));
      R.alias(R.slot($, "club"), R.slot(c.globals, "club"));
      R.alias(R.slot($, "wep"), R.slot(c.globals, "wep"));
      R.alias(R.slot($, "wepk"), R.slot(c.globals, "wepk"));
      R.alias(R.slot($, "wepe"), R.slot(c.globals, "wepe"));
      R.alias(R.slot($, "weps"), R.slot(c.globals, "weps"));
      R.alias(R.slot($, "wepsk"), R.slot(c.globals, "wepsk"));
      if (R.bool((R.bool((R.bool(R.eq($.wepk, "WN")) || R.bool(!R.bool($.wepe)))) || R.bool(!R.bool($.weps))))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"red\">⟪023901⟫</span><br />");
        $.mode = "command";
        return null;
      }
      if (R.bool(!R.eq(c.f.strpos($.wepsk, "j"), false, true))) {
        R.modify(R.slot($, "log"), ".", "⟪022182⟫<br>");
        $.mode = "command";
        return null;
      }
      if (R.bool(R.eq($.club, 7))) {
        $.position = 0;
        const _loop1Source = R.list([1, 2, 3, 4, 5, 6]);
        _loop1: for (const _loop1Key of R.keys(_loop1Source)) {
          c.tick();
          $.imn = R.copy(_loop1Source[_loop1Key]);
          R.alias(R.slot($, R.str((R.str("itm") + R.str($.imn)))), R.slot(c.globals, R.str((R.str("itm") + R.str($.imn)))));
          R.alias(R.slot($, R.str((R.str("itmk") + R.str($.imn)))), R.slot(c.globals, R.str((R.str("itmk") + R.str($.imn)))));
          R.alias(R.slot($, R.str((R.str("itme") + R.str($.imn)))), R.slot(c.globals, R.str((R.str("itme") + R.str($.imn)))));
          R.alias(R.slot($, R.str((R.str("itms") + R.str($.imn)))), R.slot(c.globals, R.str((R.str("itms") + R.str($.imn)))));
          R.alias(R.slot($, R.str((R.str("itmsk") + R.str($.imn)))), R.slot(c.globals, R.str((R.str("itmsk") + R.str($.imn)))));
          R.alias(R.slot($, R.str((R.str("itmpara") + R.str($.imn)))), R.slot(c.globals, R.str((R.str("itmpara") + R.str($.imn)))));
          if (R.bool((R.bool(R.eq(c.f.strpos($[R.str((R.str("itmk") + R.str($.imn)))], "B"), 0, true)) && R.bool((R.cmp($[R.str((R.str("itme") + R.str($.imn)))], 0) > 0))))) {
            $.position = R.copy($.imn);
            break _loop1;
          }
        }
        if (R.bool($.position)) {
          if (R.bool(!R.eq(c.f.strpos($.wepsk, "e"), false, true))) {
            R.modify(R.slot($, "log"), ".", "<span class=\"red\">⟪023902⟫</span><br />");
            $.mode = "command";
            return null;
          } else if (R.bool((R.cmp(c.f.strlen($.wepsk), 40) >= 0))) {
            R.modify(R.slot($, "log"), ".", "<span class=\"red\">⟪023903⟫</span><br />");
            $.mode = "command";
            return null;
          }
          R.modify(R.slot($, R.str((R.str("itms") + R.str($.position)))), "-", 1);
          $.itm = R.copy($[R.str((R.str("itm") + R.str($.position)))]);
          R.modify(R.slot($, "log"), ".", ("<span class=\"yellow\">⟪011625⟫" + R.str($.itm) + "⟪023904⟫" + R.str($.wep) + "⟪025707⟫" + R.str($.wep) + "⟪023905⟫</span><br />"));
          $.wep = (R.str("⟦m00003⟧") + R.str($.wep));
          R.modify(R.slot($, "wepsk"), ".", "e");
          if (R.bool(R.eq($[R.str((R.str("itms") + R.str($.position)))], 0))) {
            R.modify(R.slot($, "log"), ".", ("<span class=\"red\">" + R.str($.itm) + "</span>⟪021479⟫<br />"));
            $[R.str((R.str("itm") + R.str($.position)))] = R.copy(($[R.str((R.str("itmk") + R.str($.position)))] = R.copy(($[R.str((R.str("itmsk") + R.str($.position)))] = R.copy(($[R.str((R.str("itmpara") + R.str($.position)))] = ""))))));
            $[R.str((R.str("itme") + R.str($.position)))] = R.copy(($[R.str((R.str("itms") + R.str($.position)))] = 0));
          }
          $.mode = "command";
          return null;
        } else {
          R.modify(R.slot($, "log"), ".", "<span class=\"red\">⟪023906⟫</span><br />");
          $.mode = "command";
          return null;
        }
      } else if (R.bool(R.eq($.club, 8))) {
        $.position = 0;
        const _loop2Source = R.list([1, 2, 3, 4, 5, 6]);
        _loop2: for (const _loop2Key of R.keys(_loop2Source)) {
          c.tick();
          $.imn = R.copy(_loop2Source[_loop2Key]);
          R.alias(R.slot($, R.str((R.str("itm") + R.str($.imn)))), R.slot(c.globals, R.str((R.str("itm") + R.str($.imn)))));
          R.alias(R.slot($, R.str((R.str("itmk") + R.str($.imn)))), R.slot(c.globals, R.str((R.str("itmk") + R.str($.imn)))));
          R.alias(R.slot($, R.str((R.str("itme") + R.str($.imn)))), R.slot(c.globals, R.str((R.str("itme") + R.str($.imn)))));
          R.alias(R.slot($, R.str((R.str("itms") + R.str($.imn)))), R.slot(c.globals, R.str((R.str("itms") + R.str($.imn)))));
          R.alias(R.slot($, R.str((R.str("itmsk") + R.str($.imn)))), R.slot(c.globals, R.str((R.str("itmsk") + R.str($.imn)))));
          R.alias(R.slot($, R.str((R.str("itmpara") + R.str($.imn)))), R.slot(c.globals, R.str((R.str("itmpara") + R.str($.imn)))));
          if (R.bool((R.bool((R.bool(R.eq($[R.str((R.str("itm") + R.str($.imn)))], "⟦i00751⟧")) && R.bool(R.eq($[R.str((R.str("itmk") + R.str($.imn)))], "Y")))) && R.bool((R.cmp($[R.str((R.str("itme") + R.str($.imn)))], 0) > 0))))) {
            $.position = R.copy($.imn);
            break _loop2;
          }
        }
        if (R.bool($.position)) {
          if (R.bool(!R.eq(c.f.strpos($.wepsk, "p"), false, true))) {
            R.modify(R.slot($, "log"), ".", "<span class=\"red\">⟪023907⟫</span><br />");
            $.mode = "command";
            return null;
          } else if (R.bool((R.cmp(c.f.strlen($.wepsk), 40) >= 0))) {
            R.modify(R.slot($, "log"), ".", "<span class=\"red\">⟪023903⟫</span><br />");
            $.mode = "command";
            return null;
          }
          R.modify(R.slot($, "wepsk"), ".", "p");
          R.modify(R.slot($, "log"), ".", ("<span class=\"yellow\">⟪023908⟫" + R.str($.wep) + "⟪023909⟫" + R.str($.wep) + "⟪023910⟫</span><br />"));
          $.wep = (R.str("⟦m00004⟧") + R.str($.wep));
          R.modify(R.slot($, R.str((R.str("itms") + R.str($.position)))), "-", 1);
          $.itm = R.copy($[R.str((R.str("itm") + R.str($.position)))]);
          if (R.bool(R.eq($[R.str((R.str("itms") + R.str($.position)))], 0))) {
            R.modify(R.slot($, "log"), ".", ("<span class=\"red\">" + R.str($.itm) + "</span>⟪021479⟫<br />"));
            $[R.str((R.str("itm") + R.str($.position)))] = R.copy(($[R.str((R.str("itmk") + R.str($.position)))] = R.copy(($[R.str((R.str("itmsk") + R.str($.position)))] = R.copy(($[R.str((R.str("itmpara") + R.str($.position)))] = ""))))));
            $[R.str((R.str("itme") + R.str($.position)))] = R.copy(($[R.str((R.str("itms") + R.str($.position)))] = 0));
          }
          $.mode = "command";
          return null;
        } else {
          R.modify(R.slot($, "log"), ".", "<span class=\"red\">⟪023911⟫</span><br />");
          $.mode = "command";
          return null;
        }
      } else {
        R.modify(R.slot($, "log"), ".", "<span class=\"red\">⟪023912⟫</span><br />");
        $.mode = "command";
        return null;
      }
      return null;
    } finally { R.release($); }
  });
  c.declare("trap_adtsk", function rule_trap_adtsk(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["which"]);
    try {
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      R.alias(R.slot($, "mode"), R.slot(c.globals, "mode"));
      R.alias(R.slot($, "club"), R.slot(c.globals, "club"));
      R.alias(R.slot($, R.str((R.str("itm") + R.str($.which)))), R.slot(c.globals, R.str((R.str("itm") + R.str($.which)))));
      R.alias(R.slot($, R.str((R.str("itmk") + R.str($.which)))), R.slot(c.globals, R.str((R.str("itmk") + R.str($.which)))));
      R.alias(R.slot($, R.str((R.str("itme") + R.str($.which)))), R.slot(c.globals, R.str((R.str("itme") + R.str($.which)))));
      R.alias(R.slot($, R.str((R.str("itms") + R.str($.which)))), R.slot(c.globals, R.str((R.str("itms") + R.str($.which)))));
      R.alias(R.slot($, R.str((R.str("itmpara") + R.str($.which)))), R.slot(c.globals, R.str((R.str("itmpara") + R.str($.which)))));
      if (R.bool(!R.eq(c.f.strpos($[R.str((R.str("itmk") + R.str($.which)))], "T"), 0, true))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"red\">⟪023913⟫</span><br />");
        $.mode = "command";
        return null;
      }
      if (R.bool((R.bool(R.eq($[R.str((R.str("itmk") + R.str($.which)))], "TOc")) || R.bool(R.eq($[R.str((R.str("itmk") + R.str($.which)))], "TNc"))))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"red\">⟪023914⟫</span><br />");
        $.mode = "command";
        return null;
      }
      if (R.bool(R.eq($.club, 7))) {
        if (R.bool(!R.eq(c.objects.position($[R.str((R.str("itm") + R.str($.which)))], "electric"), false, true))) {
          R.modify(R.slot($, "log"), ".", "<span class=\"red\">⟪023915⟫</span><br />");
          $.mode = "command";
          return null;
        }
        $.position = 0;
        const _loop3Source = R.list([1, 2, 3, 4, 5, 6]);
        _loop3: for (const _loop3Key of R.keys(_loop3Source)) {
          c.tick();
          $.imn = R.copy(_loop3Source[_loop3Key]);
          R.alias(R.slot($, R.str((R.str("itm") + R.str($.imn)))), R.slot(c.globals, R.str((R.str("itm") + R.str($.imn)))));
          R.alias(R.slot($, R.str((R.str("itmk") + R.str($.imn)))), R.slot(c.globals, R.str((R.str("itmk") + R.str($.imn)))));
          R.alias(R.slot($, R.str((R.str("itme") + R.str($.imn)))), R.slot(c.globals, R.str((R.str("itme") + R.str($.imn)))));
          R.alias(R.slot($, R.str((R.str("itms") + R.str($.imn)))), R.slot(c.globals, R.str((R.str("itms") + R.str($.imn)))));
          R.alias(R.slot($, R.str((R.str("itmsk") + R.str($.imn)))), R.slot(c.globals, R.str((R.str("itmsk") + R.str($.imn)))));
          if (R.bool((R.bool(R.eq(c.f.strpos($[R.str((R.str("itmk") + R.str($.imn)))], "B"), 0, true)) && R.bool((R.cmp($[R.str((R.str("itme") + R.str($.imn)))], 0) > 0))))) {
            $.position = R.copy($.imn);
            break _loop3;
          }
        }
        if (R.bool($.position)) {
          R.modify(R.slot($, R.str((R.str("itms") + R.str($.position)))), "-", 1);
          $.itm = R.copy($[R.str((R.str("itm") + R.str($.position)))]);
          $.citm = R.copy($[R.str((R.str("itm") + R.str($.which)))]);
          R.modify(R.slot($, "log"), ".", ("<span class=\"yellow\">⟪011625⟫" + R.str($.itm) + "⟪023904⟫" + R.str($.citm) + "⟪025707⟫" + R.str($.citm) + "⟪023905⟫</span><br />"));
          $[R.str((R.str("itm") + R.str($.which)))] = (R.str("⟦m00003⟧") + R.str($[R.str((R.str("itm") + R.str($.which)))]));
          if (R.bool(R.eq($[R.str((R.str("itms") + R.str($.position)))], 0))) {
            R.modify(R.slot($, "log"), ".", ("<span class=\"red\">" + R.str($.itm) + "</span>⟪021479⟫<br />"));
            $[R.str((R.str("itm") + R.str($.position)))] = R.copy(($[R.str((R.str("itmk") + R.str($.position)))] = R.copy(($[R.str((R.str("itmsk") + R.str($.position)))] = R.copy(($[R.str((R.str("itmpara") + R.str($.position)))] = ""))))));
            $[R.str((R.str("itme") + R.str($.position)))] = R.copy(($[R.str((R.str("itms") + R.str($.position)))] = 0));
          }
          $.mode = "command";
          return null;
        } else {
          R.modify(R.slot($, "log"), ".", "<span class=\"red\">⟪000107⟫</span><br />");
          $.mode = "command";
          return null;
        }
      } else if (R.bool(R.eq($.club, 8))) {
        if (R.bool(!R.eq(c.objects.position($[R.str((R.str("itm") + R.str($.which)))], "toxic"), false, true))) {
          R.modify(R.slot($, "log"), ".", "<span class=\"red\">⟪023916⟫</span><br />");
          $.mode = "command";
          return null;
        }
        $.position = 0;
        const _loop4Source = R.list([1, 2, 3, 4, 5, 6]);
        _loop4: for (const _loop4Key of R.keys(_loop4Source)) {
          c.tick();
          $.imn = R.copy(_loop4Source[_loop4Key]);
          R.alias(R.slot($, R.str((R.str("itm") + R.str($.imn)))), R.slot(c.globals, R.str((R.str("itm") + R.str($.imn)))));
          R.alias(R.slot($, R.str((R.str("itmk") + R.str($.imn)))), R.slot(c.globals, R.str((R.str("itmk") + R.str($.imn)))));
          R.alias(R.slot($, R.str((R.str("itme") + R.str($.imn)))), R.slot(c.globals, R.str((R.str("itme") + R.str($.imn)))));
          R.alias(R.slot($, R.str((R.str("itms") + R.str($.imn)))), R.slot(c.globals, R.str((R.str("itms") + R.str($.imn)))));
          R.alias(R.slot($, R.str((R.str("itmsk") + R.str($.imn)))), R.slot(c.globals, R.str((R.str("itmsk") + R.str($.imn)))));
          if (R.bool((R.bool((R.bool(R.eq($[R.str((R.str("itm") + R.str($.imn)))], "⟦i00751⟧")) && R.bool(R.eq($[R.str((R.str("itmk") + R.str($.imn)))], "Y")))) && R.bool((R.cmp($[R.str((R.str("itme") + R.str($.imn)))], 0) > 0))))) {
            $.position = R.copy($.imn);
            break _loop4;
          }
        }
        if (R.bool($.position)) {
          R.modify(R.slot($, R.str((R.str("itms") + R.str($.position)))), "-", 1);
          $.itm = R.copy($[R.str((R.str("itm") + R.str($.position)))]);
          $.citm = R.copy($[R.str((R.str("itm") + R.str($.which)))]);
          R.modify(R.slot($, "log"), ".", ("<span class=\"yellow\">⟪011625⟫" + R.str($.itm) + "⟪023904⟫" + R.str($.citm) + "⟪025707⟫" + R.str($.citm) + "⟪023910⟫</span><br />"));
          $[R.str((R.str("itm") + R.str($.which)))] = (R.str("⟦m00004⟧") + R.str($[R.str((R.str("itm") + R.str($.which)))]));
          if (R.bool(R.eq($[R.str((R.str("itms") + R.str($.position)))], 0))) {
            R.modify(R.slot($, "log"), ".", ("<span class=\"red\">" + R.str($.itm) + "</span>⟪021479⟫<br />"));
            $[R.str((R.str("itm") + R.str($.position)))] = R.copy(($[R.str((R.str("itmk") + R.str($.position)))] = R.copy(($[R.str((R.str("itmsk") + R.str($.position)))] = R.copy(($[R.str((R.str("itmpara") + R.str($.position)))] = ""))))));
            $[R.str((R.str("itme") + R.str($.position)))] = R.copy(($[R.str((R.str("itms") + R.str($.position)))] = 0));
          }
          $.mode = "command";
          return null;
        } else {
          R.modify(R.slot($, "log"), ".", "<span class=\"red\">⟪023911⟫</span><br />");
          $.mode = "command";
          return null;
        }
      } else {
        R.modify(R.slot($, "log"), ".", "<span class=\"red\">⟪000109⟫</span><br />");
        $.mode = "command";
        return null;
      }
      return null;
    } finally { R.release($); }
  });
  c.declare("syncro", function rule_syncro(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["sb"]);
    try {
      R.alias(R.slot($, "itm0"), R.slot(c.globals, "itm0"));
      R.alias(R.slot($, "itmk0"), R.slot(c.globals, "itmk0"));
      R.alias(R.slot($, "itme0"), R.slot(c.globals, "itme0"));
      R.alias(R.slot($, "itms0"), R.slot(c.globals, "itms0"));
      R.alias(R.slot($, "itmsk0"), R.slot(c.globals, "itmsk0"));
      R.alias(R.slot($, "name"), R.slot(c.globals, "name"));
      R.alias(R.slot($, "nick"), R.slot(c.globals, "nick"));
      ((_items5) => {
        $.n = R.copy(R.at(_items5, 0));
        $.k = R.copy(R.at(_items5, 1));
        $.e = R.copy(R.at(_items5, 2));
        $.s = R.copy(R.at(_items5, 3));
        $.sk = R.copy(R.at(_items5, 4));
        $.r = R.copy(R.at(_items5, 5));
        return _items5;
      })(R.copy(c.f.explode("_", $.sb)));
      $.itm0 = R.copy($.n);
      $.itmk0 = R.copy($.k);
      $.itme0 = R.copy($.e);
      $.itms0 = R.copy($.s);
      $.itmsk0 = R.copy($.sk);
      if (R.bool((R.cmp($.r, 0) > 0))) {
        c.f.addnews($.now, "syncmix", $.name, $.itm0, $.nick);
      } else {
        c.f.addnews($.now, "overmix", $.name, $.itm0, $.nick);
      }
      c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/achievement.func.php")), $, true, false);
      c.f.check_mixitem_achievement_rev($.name, $.itm0);
      c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/itemmain.func.php")), $, true, false);
      c.f.itemget();
      return null;
      return null;
    } finally { R.release($); }
  });
  c.declare("weaponswap", function rule_weaponswap(..._args) {
    const $ = R.bindArgs(R.scope(), _args, []);
    try {
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      R.alias(R.slot($, "mode"), R.slot(c.globals, "mode"));
      R.alias(R.slot($, "club"), R.slot(c.globals, "club"));
      R.alias(R.slot($, "wep"), R.slot(c.globals, "wep"));
      R.alias(R.slot($, "wepk"), R.slot(c.globals, "wepk"));
      R.alias(R.slot($, "wepe"), R.slot(c.globals, "wepe"));
      R.alias(R.slot($, "weps"), R.slot(c.globals, "weps"));
      R.alias(R.slot($, "wepsk"), R.slot(c.globals, "wepsk"));
      R.alias(R.slot($, "weppara"), R.slot(c.globals, "weppara"));
      R.alias(R.slot($, "gamecfg"), R.slot(c.globals, "gamecfg"));
      if (R.bool(R.eq(c.f.strpos($.wepsk, "j"), false, true))) {
        R.modify(R.slot($, "log"), ".", "⟪023917⟫<br>");
        $.mode = "command";
        return null;
      }
      $.oldw = R.copy($.wep);
      $.file = R.copy(c.f.config("wepchange", $.gamecfg));
      $.wlist = R.copy(c.f.openfile($.file));
      $.wnum = (R.num(c.f.count($.wlist)) - R.num(1));
      _loop6: for (($.i = 0); R.bool(((R.cmp($.i, $.wnum) <= 0))); R.increment(R.slot($, "i"), 1, true)) {
        c.tick();
        ((_items7) => {
          $.on = R.copy(R.at(_items7, 0));
          $.nn = R.copy(R.at(_items7, 1));
          $.nk = R.copy(R.at(_items7, 2));
          $.ne = R.copy(R.at(_items7, 3));
          $.ns = R.copy(R.at(_items7, 4));
          $.nsk = R.copy(R.at(_items7, 5));
          $.npara = R.copy(R.at(_items7, 6));
          return _items7;
        })(R.copy(c.f.explode(",", R.at($.wlist, $.i))));
        if (R.bool(R.eq($.wep, $.on))) {
          $.wep = R.copy($.nn);
          $.wepk = R.copy($.nk);
          $.wepe = R.copy($.ne);
          $.weps = R.copy($.ns);
          $.wepsk = R.copy($.nsk);
          $.weppara = R.copy($.npara);
          R.modify(R.slot($, "log"), ".", ("<span class=\"yellow\">" + R.str($.oldw) + "</span>⟪023918⟫<span class=\"yellow\">" + R.str($.wep) + "</span>⟪025703⟫<br>"));
          return null;
        }
      }
      R.modify(R.slot($, "log"), ".", ("<span class=\"yellow\">" + R.str($.oldw) + "</span>⟪023919⟫<br>"));
      return null;
    } finally { R.release($); }
  });
  c.declare("set_nurse_cure", function rule_set_nurse_cure(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data"], [0]);
    try {
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      R.alias(R.slot($, "exdmginf"), R.slot(c.globals, "exdmginf"));
      if (R.bool((R.bool((R.bool((R.cmp(R.at($.data, "hp"), 0) <= 0)) || R.bool(!R.bool(c.f.set_skill_equipped($.data, "set_nurse"))))) || R.bool((R.cmp(R.int(R.at($.data, "weps")), 0) <= 0))))) {
        R.modify(R.slot($, "log"), ".", "⟪023920⟫<br>");
        return false;
      }
      const _loop8Source = R.list(["p", "u", "i", "e", "w"]);
      _loop8: for (const _loop8Key of R.keys(_loop8Source)) {
        c.tick();
        $.status = R.copy(_loop8Source[_loop8Key]);
        if (R.bool(R.eq(c.f.strpos(R.at($.data, "inf"), $.status), false, true))) {
          continue _loop8;
        }
        R.child(R.slot($, "data"), "inf").value = R.copy(c.f.str_replace($.status, "", R.at($.data, "inf")));
        if (R.bool(R.eq($.status, "p"))) {
          R.remove(R.at($.data, "clbpara"), "c25_poison_owner");
        }
        if (R.bool(R.eq($.status, "u"))) {
          R.remove(R.at($.data, "clbpara"), "phosphorus_burn");
        }
        R.modify(R.slot($, "log"), ".", ("⟪023921⟫" + R.str(R.at($.exdmginf, $.status)) + "⟪021531⟫<br>"));
        if (R.bool((R.cmp(R.increment(R.child(R.slot($, "data"), "weps"), -1, false), 0) <= 0))) {
          R.modify(R.slot($, "log"), ".", "⟪023922⟫<br>");
          c.f.destory_single_equip(R.slot($, "data"), "wep");
          c.f.reload_set_items(R.slot($, "data"));
        }
        return true;
      }
      R.modify(R.slot($, "log"), ".", "⟪023923⟫<br>");
      return false;
      return null;
    } finally { R.release($); }
  });
  c.declare("chginf", function rule_chginf(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["infpos"]);
    try {
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      R.alias(R.slot($, "mode"), R.slot(c.globals, "mode"));
      R.alias(R.slot($, "inf"), R.slot(c.globals, "inf"));
      R.alias(R.slot($, "inf_sp"), R.slot(c.globals, "inf_sp"));
      R.alias(R.slot($, "inf_sp_2"), R.slot(c.globals, "inf_sp_2"));
      R.alias(R.slot($, "sp"), R.slot(c.globals, "sp"));
      R.alias(R.slot($, "infinfo"), R.slot(c.globals, "infinfo"));
      R.alias(R.slot($, "exdmginf"), R.slot(c.globals, "exdmginf"));
      R.alias(R.slot($, "club"), R.slot(c.globals, "club"));
      R.alias(R.slot($, "clbpara"), R.slot(c.globals, "clbpara"));
      R.alias(R.slot($, "pdata"), R.slot(c.globals, "pdata"));
      $.normalinf = R.list(["h", "b", "a", "f"]);
      if (R.bool(!R.bool($.infpos))) {
        $.mode = "command";
        return null;
      }
      if (R.bool(R.eq($.infpos, "A"))) {
        if (R.bool(R.eq($.club, 16))) {
          $.spdown = 0;
          const _loop9Source = $.normalinf;
          _loop9: for (const _loop9Key of R.keys(_loop9Source)) {
            c.tick();
            $.value = R.copy(_loop9Source[_loop9Key]);
            if (R.bool(!R.eq(c.f.strpos($.inf, $.value), false, true))) {
              R.modify(R.slot($, "spdown"), "+", $.inf_sp);
            }
          }
          if (R.bool(!R.bool($.spdown))) {
            R.modify(R.slot($, "log"), ".", "⟪023924⟫");
            $.mode = "command";
            return null;
          } else if (R.bool((R.cmp($.sp, $.spdown) <= 0))) {
            R.modify(R.slot($, "log"), ".", ("⟪023925⟫" + R.str($.spdown) + "⟪023926⟫"));
            $.mode = "command";
            return null;
          }
          $.inf = R.copy(c.f.str_replace("h", "", $.inf));
          $.inf = R.copy(c.f.str_replace("b", "", $.inf));
          $.inf = R.copy(c.f.str_replace("a", "", $.inf));
          $.inf = R.copy(c.f.str_replace("f", "", $.inf));
          R.modify(R.slot($, "sp"), "-", $.spdown);
          R.modify(R.slot($, "log"), ".", ("⟪000600⟫<span class=\"yellow\">" + R.str($.spdown) + "</span>⟪023927⟫"));
          $.mode = "command";
          return null;
        } else {
          R.modify(R.slot($, "log"), ".", "⟪023928⟫");
          $.mode = "command";
          return null;
        }
      } else if (R.bool((R.bool(c.f.in_array($.infpos, $.normalinf)) && R.bool(!R.eq(c.f.strpos($.inf, $.infpos), false, true))))) {
        if (R.bool((R.bool(c.f.is_array($.clbpara)) && R.bool(!R.bool(!R.bool(R.lookup($.clbpara, "boon_bandage_left"))))))) {
          R.child(R.slot($, "clbpara"), "boon_bandage_left").value = (R.num(R.int(R.at($.clbpara, "boon_bandage_left"))) - R.num(1));
          $.inf = R.copy(c.f.str_replace($.infpos, "", $.inf));
          R.modify(R.slot($, "log"), ".", ("⟪023929⟫" + R.str(R.at($.infinfo, $.infpos)) + "<span class=\"red\">⟪017052⟫</span>⟪023930⟫ " + R.str(R.at($.clbpara, "boon_bandage_left")) + " ⟪019190⟫"));
          $.mode = "command";
          return null;
        }
        if (R.bool((R.cmp($.sp, $.inf_sp) <= 0))) {
          if (R.bool(c.f.set_skill_equipped($.pdata, "set_bandage"))) {
            c.f.armor_hurt(R.slot($, "pdata"), "arb", 1);
            $.inf = R.copy(c.f.str_replace($.infpos, "", $.inf));
            R.modify(R.slot($, "log"), ".", ("⟪023931⟫" + R.str(R.at($.infinfo, $.infpos)) + "⟪023932⟫<br>"));
            $.mode = "command";
            return null;
          }
          R.modify(R.slot($, "log"), ".", ("⟪023933⟫" + R.str($.inf_sp) + "⟪023926⟫"));
          $.mode = "command";
          return null;
        } else {
          $.inf = R.copy(c.f.str_replace($.infpos, "", $.inf));
          R.modify(R.slot($, "sp"), "-", $.inf_sp);
          R.modify(R.slot($, "log"), ".", ("⟪000600⟫<span class=\"yellow\">" + R.str($.inf_sp) + "</span>⟪023048⟫" + R.str(R.at($.infinfo, $.infpos)) + "<span class=\"red\">⟪017052⟫</span>⟪023934⟫"));
          $.mode = "command";
          return null;
        }
      } else if (R.bool(!R.eq(c.f.strpos($.inf, $.infpos), false, true))) {
        if (R.bool(R.eq($.club, 16))) {
          if (R.bool((R.cmp($.sp, $.inf_sp_2) <= 0))) {
            R.modify(R.slot($, "log"), ".", ("⟪023935⟫" + R.str($.inf_sp_2) + "⟪023926⟫"));
            $.mode = "command";
            return null;
          } else {
            $.inf = R.copy(c.f.str_replace($.infpos, "", $.inf));
            R.modify(R.slot($, "sp"), "-", $.inf_sp_2);
            R.modify(R.slot($, "log"), ".", ("⟪000600⟫<span class=\"yellow\">" + R.str($.inf_sp_2) + "</span>⟪023048⟫" + R.str(R.at($.exdmginf, $.infpos)) + "⟪023936⟫"));
            $.mode = "command";
            return null;
          }
        } else {
          R.modify(R.slot($, "log"), ".", "⟪023937⟫");
          $.mode = "command";
          return null;
        }
      } else {
        R.modify(R.slot($, "log"), ".", "⟪023938⟫");
        $.mode = "command";
        return null;
      }
      return null;
    } finally { R.release($); }
  });
  c.declare("chkpoison", function rule_chkpoison(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["itmn"]);
    try {
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      R.alias(R.slot($, "mode"), R.slot(c.globals, "mode"));
      R.alias(R.slot($, "club"), R.slot(c.globals, "club"));
      if (R.bool(!R.eq($.club, 8))) {
        R.modify(R.slot($, "log"), ".", "⟪023939⟫");
        $.mode = "command";
        return null;
      }
      if (R.bool((R.bool((R.cmp($.itmn, 1) < 0)) || R.bool((R.cmp($.itmn, 6) > 0))))) {
        R.modify(R.slot($, "log"), ".", "⟪019237⟫");
        $.mode = "command";
        return null;
      }
      R.alias(R.slot($, R.str((R.str("itm") + R.str($.itmn)))), R.slot(c.globals, R.str((R.str("itm") + R.str($.itmn)))));
      R.alias(R.slot($, R.str((R.str("itmk") + R.str($.itmn)))), R.slot(c.globals, R.str((R.str("itmk") + R.str($.itmn)))));
      R.alias(R.slot($, R.str((R.str("itme") + R.str($.itmn)))), R.slot(c.globals, R.str((R.str("itme") + R.str($.itmn)))));
      R.alias(R.slot($, R.str((R.str("itms") + R.str($.itmn)))), R.slot(c.globals, R.str((R.str("itms") + R.str($.itmn)))));
      R.alias(R.slot($, R.str((R.str("itmsk") + R.str($.itmn)))), R.slot(c.globals, R.str((R.str("itmsk") + R.str($.itmn)))));
      R.alias(R.slot($, "itm"), R.slot($, R.str((R.str("itm") + R.str($.itmn)))));
      R.alias(R.slot($, "itmk"), R.slot($, R.str((R.str("itmk") + R.str($.itmn)))));
      R.alias(R.slot($, "itme"), R.slot($, R.str((R.str("itme") + R.str($.itmn)))));
      R.alias(R.slot($, "itms"), R.slot($, R.str((R.str("itms") + R.str($.itmn)))));
      R.alias(R.slot($, "itmsk"), R.slot($, R.str((R.str("itmsk") + R.str($.itmn)))));
      if (R.bool(!R.bool($.itms))) {
        R.modify(R.slot($, "log"), ".", "⟪019237⟫<br>");
        $.mode = "command";
        return null;
      }
      if (R.bool(R.eq(c.f.strpos($.itmk, "P"), 0, true))) {
        R.modify(R.slot($, "log"), ".", (R.str((R.str("<span class=\"red\">") + R.str($.itm))) + R.str("⟪023940⟫</span>")));
      } else {
        R.modify(R.slot($, "log"), ".", (R.str((R.str("<span class=\"yellow\">") + R.str($.itm))) + R.str("⟪023941⟫</span>")));
      }
      $.mode = "command";
      return null;
      return null;
    } finally { R.release($); }
  });
  c.declare("press_bomb", function rule_press_bomb(..._args) {
    const $ = R.bindArgs(R.scope(), _args, []);
    try {
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      R.alias(R.slot($, "mode"), R.slot(c.globals, "mode"));
      R.alias(R.slot($, "club"), R.slot(c.globals, "club"));
      R.alias(R.slot($, "wp"), R.slot(c.globals, "wp"));
      R.alias(R.slot($, "wk"), R.slot(c.globals, "wk"));
      R.alias(R.slot($, "wg"), R.slot(c.globals, "wg"));
      R.alias(R.slot($, "wc"), R.slot(c.globals, "wc"));
      R.alias(R.slot($, "wd"), R.slot(c.globals, "wd"));
      R.alias(R.slot($, "wf"), R.slot(c.globals, "wf"));
      R.alias(R.slot($, "mhp"), R.slot(c.globals, "mhp"));
      R.alias(R.slot($, "hp"), R.slot(c.globals, "hp"));
      R.alias(R.slot($, "msp"), R.slot(c.globals, "msp"));
      R.alias(R.slot($, "sp"), R.slot(c.globals, "sp"));
      R.alias(R.slot($, "att"), R.slot(c.globals, "att"));
      R.alias(R.slot($, "def"), R.slot(c.globals, "def"));
      R.alias(R.slot($, "rage"), R.slot(c.globals, "rage"));
      R.alias(R.slot($, "lvl"), R.slot(c.globals, "lvl"));
      if (R.bool(!R.eq($.club, 99))) {
        R.modify(R.slot($, "log"), ".", "⟪019236⟫");
        $.mode = "command";
        return null;
      }
      $.club = 17;
      $.wp = R.copy(c.f.ceil((R.num($.wp) * R.num(1.2))));
      $.wk = R.copy(c.f.ceil((R.num($.wk) * R.num(1.2))));
      $.wg = R.copy(c.f.ceil((R.num($.wg) * R.num(1.2))));
      $.wc = R.copy(c.f.ceil((R.num($.wc) * R.num(1.2))));
      $.wd = R.copy(c.f.ceil((R.num($.wd) * R.num(1.2))));
      $.wf = R.copy(c.f.ceil((R.num($.wf) * R.num(1.2))));
      $.mhp = R.copy(c.f.ceil((R.num($.mhp) * R.num(1.15))));
      $.hp = R.copy(c.f.ceil((R.num($.hp) * R.num(1.15))));
      $.msp = R.copy(c.f.ceil((R.num($.msp) * R.num(1.15))));
      $.sp = R.copy(c.f.ceil((R.num($.sp) * R.num(1.15))));
      $.att = R.copy(c.f.ceil((R.num($.att) * R.num(1.2))));
      $.def = R.copy(c.f.ceil((R.num($.def) * R.num(1.2))));
      R.modify(R.slot($, "rage"), "+", (R.num($.lvl) * R.num(10)));
      R.modify(R.slot($, "log"), ".", "⟪023942⟫");
      $.mode = "command";
      return null;
      return null;
    } finally { R.release($); }
  });
  c.declare("shoplist", function rule_shoplist(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["sn","getlist"]);
    if (_args.length <= 1) $.getlist = null;
    try {
      R.alias(R.slot($, "gamecfg"), R.slot(c.globals, "gamecfg"));
      R.alias(R.slot($, "mode"), R.slot(c.globals, "mode"));
      R.alias(R.slot($, "itemdata"), R.slot(c.globals, "itemdata"));
      R.alias(R.slot($, "areanum"), R.slot(c.globals, "areanum"));
      R.alias(R.slot($, "areaadd"), R.slot(c.globals, "areaadd"));
      R.alias(R.slot($, "iteminfo"), R.slot(c.globals, "iteminfo"));
      R.alias(R.slot($, "itemspkinfo"), R.slot(c.globals, "itemspkinfo"));
      R.alias(R.slot($, "club"), R.slot(c.globals, "club"));
      R.alias(R.slot($, "horizon"), R.slot(c.globals, "horizon"));
      R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
      R.alias(R.slot($, "tablepre"), R.slot(c.globals, "tablepre"));
      R.alias(R.slot($, "pdata"), R.slot(c.globals, "pdata"));
      if (R.bool((R.bool(c.f.function_exists("ending_routes_enabled")) && R.bool(c.f.ending_routes_enabled())))) {
        $.city = R.eq(R.int((R.lookup($.pdata, "pgroup", true) ?? 0)), 3, true);
        if (R.bool($.city)) {
          if (R.bool(!R.bool(c.f.in_array(R.int(R.at($.pdata, "pls")), R.list([120, 126]), true)))) {
            R.modify(R.child(R.temp(c.globals), "log"), ".", "⟪023943⟫<br>");
            $.mode = "command";
            return null;
          }
          $.sn = 30;
          R.child(R.temp(c.globals), "shop").value = 30;
        } else if (R.bool(R.eq(R.int($.sn), 30, true))) {
          $.mode = "command";
          return null;
        }
      } else if (R.bool(c.f.in_array(R.int($.sn), R.list([19, 30]), true))) {
        $.mode = "command";
        return null;
      }
      if (R.bool((R.bool(R.eq($.club, 24)) && R.bool(!R.bool(($.getlist != null)))))) {
        c.f.club24_shop_price(1, R.slot($, "pdata"), true);
        R.child(R.child(R.slot($, "pdata"), "clbpara"), "c24_shopkind").value = R.int($.sn);
      }
      $.arean = R.copy(c.f.floor(R.arithmetic($.areanum, "/", $.areaadd)));
      $.result = R.copy($.db.query(("SELECT * FROM " + R.str($.tablepre) + "shopitem WHERE kind = '" + R.str($.sn) + "' AND area <= '" + R.str($.arean) + "' AND num > '0' AND price > '0' ORDER BY sid")));
      $.shopnum = R.copy($.db.num_rows($.result));
      $.itemdata = R.record();
      _loop10: for (($.i = 0); R.bool(((R.cmp($.i, $.shopnum) < 0))); R.increment(R.slot($, "i"), 1, true)) {
        c.tick();
        $.itemlist = R.copy($.db.fetch_array($.result));
        R.child(R.child(R.slot($, "itemdata"), $.i), "sid").value = R.copy(R.at($.itemlist, "sid"));
        R.child(R.child(R.slot($, "itemdata"), $.i), "kind").value = R.copy(R.at($.itemlist, "kind"));
        R.child(R.child(R.slot($, "itemdata"), $.i), "num").value = R.copy(R.at($.itemlist, "num"));
        R.child(R.child(R.slot($, "itemdata"), $.i), "price").value = R.copy((R.bool(R.eq($.club, 11)) ? c.f.round((R.num(R.at($.itemlist, "price")) * R.num(0.75))) : R.at($.itemlist, "price")));
        if (R.bool(R.eq($.club, 24))) {
          R.child(R.child(R.slot($, "itemdata"), $.i), "price").value = R.copy(c.f.club24_shop_price(R.at(R.at($.itemdata, $.i), "price"), R.slot($, "pdata")));
        }
        if (R.bool(c.f.function_exists("build_shop_price"))) {
          R.child(R.child(R.slot($, "itemdata"), $.i), "price").value = R.copy(c.f.build_shop_price(R.at(R.at($.itemdata, $.i), "price"), $.pdata));
        }
        R.child(R.child(R.slot($, "itemdata"), $.i), "area").value = R.copy(R.at($.itemlist, "area"));
        R.child(R.child(R.slot($, "itemdata"), $.i), "item").value = R.copy(R.at($.itemlist, "item"));
        R.child(R.child(R.slot($, "itemdata"), $.i), "item_words").value = R.copy(c.f.parse_nameinfo_desc(R.at(R.at($.itemdata, $.i), "item"), $.horizon, "", "", "", R.at($.itemlist, "itmk")));
        R.child(R.child(R.slot($, "itemdata"), $.i), "itme").value = R.copy(R.at($.itemlist, "itme"));
        R.child(R.child(R.slot($, "itemdata"), $.i), "itms").value = R.copy(R.at($.itemlist, "itms"));
        const _loop11Source = $.iteminfo;
        _loop11: for (const _loop11Key of R.keys(_loop11Source)) {
          c.tick();
          $.info_key = _loop11Key;
          $.info_value = R.copy(_loop11Source[_loop11Key]);
          if (R.bool(R.eq(c.f.strpos(R.at($.itemlist, "itmk"), $.info_key), 0, true))) {
            if (R.bool(($.getlist != null))) {
              R.child(R.child(R.slot($, "itemdata"), $.i), "itmk").value = R.copy($.info_value);
            }
            break _loop11;
          }
        }
        R.child(R.child(R.slot($, "itemdata"), $.i), "itmk_words").value = R.copy(c.f.parse_kinfo_desc(R.at($.itemlist, "itmk"), R.at($.itemlist, "itmsk")));
        R.child(R.child(R.slot($, "itemdata"), $.i), "itmsk_words").value = "";
        if (R.bool((R.bool(R.at($.itemlist, "itmsk")) && R.bool(!R.bool(c.f.is_numeric(R.at($.itemlist, "itmsk"))))))) {
          if (R.bool(!R.bool(($.getlist != null)))) {
            R.child(R.child(R.slot($, "itemdata"), $.i), "itmsk_words").value = R.copy(c.f.parse_skinfo_desc(R.at($.itemlist, "itmsk"), R.at($.itemlist, "itmk")));
          } else {
            _loop12: for (($.j = 0); R.bool(((R.cmp($.j, c.f.strlen(R.at($.itemlist, "itmsk"))) < 0))); R.increment(R.slot($, "j"), 1, true)) {
              c.tick();
              $.sub = R.copy(c.f.substr(R.at($.itemlist, "itmsk"), $.j, 1));
              if (R.bool((R.bool(!R.bool(!R.bool($.sub))) && R.bool((R.lookup($.itemspkinfo, $.sub) != null))))) {
                R.modify(R.child(R.child(R.slot($, "itemdata"), $.i), "itmsk_words"), ".", R.at($.itemspkinfo, $.sub));
              }
            }
          }
        }
      }
      if (R.bool(($.getlist != null))) {
        return $.itemdata;
      }
      $.mode = "shop";
      return null;
      return null;
    } finally { R.release($); }
  });
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  return 1;
}
