import {event} from "../../../engine/events.mjs"
// BUFFALO · include/game/item.tool.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  c.declare("item_tool", function rule_item_tool(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["itmn","data"], [1]);
    try {
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      R.alias(R.slot($, "mode"), R.slot(c.globals, "mode"));
      R.alias(R.slot($, "nosta"), R.slot(c.globals, "nosta"));
      R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
      R.alias(R.slot($, "tablepre"), R.slot(c.globals, "tablepre"));
      R.alias(R.slot($, "now"), R.slot(c.globals, "now"));
      R.alias(R.slot($, "plsinfo"), R.slot(c.globals, "plsinfo"));
      R.alias(R.slot($, "corpseprotect"), R.slot(c.globals, "corpseprotect"));
      R.extract($, $.data, c.constant("EXTR_REFS"));
      R.alias(R.slot($, "itm"), R.slot($, R.str((R.str("itm") + R.str($.itmn)))));
      R.alias(R.slot($, "itmk"), R.slot($, R.str((R.str("itmk") + R.str($.itmn)))));
      R.alias(R.slot($, "itme"), R.slot($, R.str((R.str("itme") + R.str($.itmn)))));
      R.alias(R.slot($, "itms"), R.slot($, R.str((R.str("itms") + R.str($.itmn)))));
      R.alias(R.slot($, "itmsk"), R.slot($, R.str((R.str("itmsk") + R.str($.itmn)))));
      if (R.bool((R.bool((R.bool((R.bool(R.eq($.itm, "⟦i02164⟧", true)) && R.bool(R.eq($.itmk, "Y", true)))) && R.bool((R.cmp($.itms, 0) > 0)))) && R.bool(!R.eq($.itms, $.nosta, true))))) {
        R.modify(R.slot($, "log"), ".", "⟪022150⟫<br>");
        $.itm = "⟦i02670⟧";
        $.itmk = "HH";
        $.itme = 105;
      } else if (R.bool(R.eq($.itm, "⟦i00600⟧"))) {
        $.flag = false;
        _loop1: for (($.i = 1); R.bool(((R.cmp($.i, 6) <= 0))); R.increment(R.slot($, "i"), 1, true)) {
          c.tick();
          if (R.bool(R.eq($[R.str((R.str("itm") + R.str($.i)))], "⟦i01152⟧"))) {
            R.modify(R.slot($, R.str((R.str("itme") + R.str($.i)))), "+", $.itme);
            R.increment(R.slot($, "itms"), -1, true);
            $.flag = true;
            if (R.bool((R.bool((R.cmp($.itme, 0) > 0)) && R.bool(c.f.function_exists("daily_bingo_event"))))) {
              c.f.daily_bingo_event(R.slot($, "data"), 706);
            }
            R.modify(R.slot($,"log"),".",event("batteryTop",{slot:$.i,device:'<span class="yellow">'+R.str($["itm"+R.str($.i)])+'</span>'}));
            break _loop1;
          }
        }
        if (R.bool(!R.bool($.flag))) {
          R.modify(R.slot($, "log"), ".", "⟪021950⟫<br>");
        }
      } else if (R.bool(R.eq($.itm, "⟦i02746⟧"))) {
        $.result = R.copy($.db.query(("SELECT pid,name,pls FROM " + R.str($.tablepre) + "players WHERE type = 14 && hp > 0")));
        $.ndata = R.record();
        _loop2: while (R.bool(($.nd = R.copy($.db.fetch_array($.result))))) {
          c.tick();
          R.child(R.slot($, "ndata"), R.at($.nd, "name")).value = R.copy($.nd);
        }
        if (R.bool(!R.bool(!R.bool($.ndata)))) {
          const _loop3Source = $.ndata;
          _loop3: for (const _loop3Key of R.keys(_loop3Source)) {
            c.tick();
            $.key = _loop3Key;
            R.alias(R.slot($, "val"), R.slot(_loop3Source, _loop3Key));
            $.npls = R.copy(R.at($.val, "pls"));
            _loop4: while (R.bool(R.eq($.npls, R.at($.val, "pls")))) {
              c.tick();
              $.npls = R.copy(c.f.rand(1, (R.num(c.f.count($.plsinfo)) - R.num(1))));
            }
            R.child(R.slot($, "val"), "pls").value = R.copy($.npls);
            $.npls = R.copy(R.at($.plsinfo, $.npls));
            R.modify(R.slot($,"log"),".",event("callNpc",{name:'<span class="yellow">'+R.str($.key)+'</span>',place:'<span class="yellow">'+R.str($.npls)+'</span>'})+"<br>");
            c.f.addnews($.now, "npcmove", $.name, $.key, $.nick);
          }
          $.db.multi_update((R.str($.tablepre) + "players"), $.ndata, "pid");
          if (R.bool(!R.eq($.itms, $.nosta))) {
            R.increment(R.slot($, "itms"), -1, true);
          }
        }
        return null;
      } else if (R.bool(R.eq($.itm, "⟦i02044⟧"))) {
        R.alias(R.slot($, "cmd"), R.slot(c.globals, "cmd"));
        R.alias(R.slot($, "mode"), R.slot(c.globals, "mode"));
        const _loop5Source = R.list(["wep", "arb", "arh", "ara", "arf", "art"]);
        _loop5: for (const _loop5Key of R.keys(_loop5Source)) {
          c.tick();
          $.val = R.copy(_loop5Source[_loop5Key]);

        }
        _loop6: for (($.i = 1); R.bool(((R.cmp($.i, 6) <= 0))); R.increment(R.slot($, "i"), 1, true)) {
          c.tick();

        }
        c.include(c.f.template("nametag"), $, false, false);
        $.cmd = R.copy(c.f.ob_get_contents());
        c.f.ob_clean();
        return null;
      } else if (R.bool(R.eq($.itm, "⟦i02180⟧"))) {
        R.alias(R.slot($, "cmd"), R.slot(c.globals, "cmd"));
        R.alias(R.slot($, "mode"), R.slot(c.globals, "mode"));
        const _loop7Source = R.list(["wep", "arb", "arh", "ara", "arf", "art"]);
        _loop7: for (const _loop7Key of R.keys(_loop7Source)) {
          c.tick();
          $.val = R.copy(_loop7Source[_loop7Key]);

        }
        _loop8: for (($.i = 1); R.bool(((R.cmp($.i, 6) <= 0))); R.increment(R.slot($, "i"), 1, true)) {
          c.tick();

        }
        c.include(c.f.template("supernametag"), $, false, false);
        $.cmd = R.copy(c.f.ob_get_contents());
        c.f.ob_clean();
        return null;
      } else if (R.bool(R.eq($.itm, "⟦i00751⟧"))) {
        R.alias(R.slot($, "cmd"), R.slot(c.globals, "cmd"));
        R.alias(R.slot($, "mode"), R.slot(c.globals, "mode"));
        _loop9: for (($.i = 1); R.bool(((R.cmp($.i, 6) <= 0))); R.increment(R.slot($, "i"), 1, true)) {
          c.tick();

        }
        c.include(c.f.template("poison"), $, false, false);
        $.cmd = R.copy(c.f.ob_get_contents());
        c.f.ob_clean();
        return null;
      } else if (R.bool(R.eq($.itm, "⟦i00601⟧"))) {
        $.flag = false;
        _loop10: for (($.i = 1); R.bool(((R.cmp($.i, 6) <= 0))); R.increment(R.slot($, "i"), 1, true)) {
          c.tick();
          if (R.bool(R.eq($[R.str((R.str("itmk") + R.str($.i)))], "R"))) {
            R.modify(R.slot($, R.str((R.str("itme") + R.str($.i)))), "+", $.itme);
            if (R.bool(!R.eq($.itms, $.nosta))) {
              R.increment(R.slot($, "itms"), -1, true);
            }
            $.flag = true;
            if (R.bool((R.bool((R.cmp($.itme, 0) > 0)) && R.bool(c.f.function_exists("daily_bingo_event"))))) {
              c.f.daily_bingo_event(R.slot($, "data"), 706);
            }
            R.modify(R.slot($,"log"),".",event("batteryTop",{slot:$.i,device:'<span class="yellow">'+R.str($["itm"+R.str($.i)])+'</span>'}));
            break _loop10;
          }
        }
        if (R.bool(!R.bool($.flag))) {
          R.modify(R.slot($, "log"), ".", "⟪022152⟫<br>");
        }
      } else if (R.bool(R.eq($.itm, "⟦i00630⟧"))) {
        R.modify(R.slot($,"log"),".",event("useTool",{item:'<span class="yellow">'+R.str($.itm)+'</span>'})+"<br>");
        c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/item2.func.php")), $, true, false);
        c.f.divining();
        if (R.bool(!R.eq($.itms, $.nosta))) {
          R.increment(R.slot($, "itms"), -1, true);
        }
      } else if (R.bool(R.eq($.itm, "⟦i02019⟧"))) {
        $.tm = (R.num($.now) - R.num($.corpseprotect));
        $.db.query(("UPDATE " + R.str($.tablepre) + "players SET weps='0',wep2s='0',arbs='0',arhs='0',aras='0',arfs='0',arts='0',itms0='0',itms1='0',itms2='0',itms3='0',itms4='0',itms5='0',itms6='0',money='0' WHERE hp <= 0 AND endtime <= " + R.str($.tm)));
        $.cnum = R.copy($.db.affected_rows());
        c.f.addnews($.now, "corpseclear", $.name, $.cnum, $.nick);
        R.modify(R.slot($, "log"), ".", event("dailyUse",{item:'<span class="yellow">'+R.str($.itm)+'</span>'})+"<br>"+(R.int($.cnum)===1?event("sweepBody"):event("sweepBodies",{count:$.cnum}))+"<br>");
        if (R.bool(!R.eq($.itms, $.nosta))) {
          R.increment(R.slot($, "itms"), -1, true);
        }
        if (R.bool(c.f.function_exists("daily_bingo_event"))) {
          c.f.daily_bingo_event(R.slot($, "data"), 607, $.cnum);
        }
      } else if (R.bool(R.eq($.itm, "⟦i02075⟧"))) {
        $.tm = (R.num($.now) - R.num($.corpseprotect));
        $.db.query(("UPDATE " + R.str($.tablepre) + "players SET pls='" + R.str($.pls) + "' WHERE hp <= 0 AND endtime <= " + R.str($.tm)));
        $.cnum = R.copy($.db.affected_rows());
        c.f.addnews($.now, "corpsegather", $.name, $.cnum, $.nick);
        R.modify(R.slot($, "log"), ".", event("dailyUse",{item:'<span class="yellow">'+R.str($.itm)+'</span>'})+"<br>"+(R.int($.cnum)===1?event("gatherBody"):event("gatherBodies",{count:$.cnum}))+"<br>");
        R.modify(R.slot($, "rp"), "+", c.f.diceroll(1024));
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪022157⟫</span><br>⟪022158⟫<br>");
        if (R.bool(!R.eq($.itms, $.nosta))) {
          R.increment(R.slot($, "itms"), -1, true);
        }
        $.isk = R.copy($.cnum);
      } else if (R.bool(R.eq($.itm, "⟦i00592⟧"))) {
        if (R.bool((R.cmp($.weather, 13) <= 0))) {
          $.weather = R.copy(c.f.rand(10, 13));
          c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/system.func.php")), $, true, false);
          c.f.save_gameinfo();
          c.f.addnews($.now, "wthchange", $.name, $.weather, $.nick);
          R.modify(R.slot($,"log"),".","⟪022160⟫<br>"+event("staffSky",{weather:'<span class="red">'+R.str(R.at($.wthinfo,$.weather))+'</span>'})+"<br>");
        } else {
          c.f.addnews($.now, "wthfail", $.name, $.weather, $.nick);
          R.modify(R.slot($, "log"), ".", "⟪022160⟫<br>⟪022161⟫<br>");
        }
        if (R.bool(!R.eq($.itms, $.nosta))) {
          R.increment(R.slot($, "itms"), -1, true);
        }
      } else if (R.bool(R.eq($.itm, "⟦i00983⟧"))) {
        if (R.bool(!R.eq(c.f.strpos($.wepk, "WG"), 0, true))) {
          R.modify(R.slot($, "log"), ".", "⟪022162⟫<br>");
        } else if (R.bool(R.eq(c.f.strpos($.wepsk, "S"), false, true))) {
          R.modify(R.slot($, "wepsk"), ".", "S");
          R.modify(R.slot($,"log"),".",event("fitSuppressor",{weapon:'<span class="yellow">'+R.str($.wep)+'</span>',tool:'<span class="yellow">'+R.str($.itm)+'</span>'})+"<br>");
          if (R.bool(!R.eq($.itms, $.nosta))) {
            R.increment(R.slot($, "itms"), -1, true);
          }
        } else {
          R.modify(R.slot($, "log"), ".", "⟪022165⟫<br>");
        }
      } else if (R.bool((R.bool(R.eq($.itm, "⟦i00091⟧")) || R.bool(R.eq($.itm, "⟦i02672⟧"))))) {
        R.alias(R.slot($, "cmd"), R.slot(c.globals, "cmd"));
        $.item = R.copy($.itmn);
        c.include(c.f.template("deathnote"), $, false, false);
        $.cmd = R.copy(c.f.ob_get_contents());
        c.f.ob_clean();
        return null;
      }
      return null;
    } finally { R.release($); }
  });
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  return 1;
}
