import {event} from "../../../engine/events.mjs"
// BUFFALO · include/game/item.npc.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  c.declare("item_npc", function rule_item_npc(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["itmn","data"], [1]);
    try {
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      R.alias(R.slot($, "now"), R.slot(c.globals, "now"));
      R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
      R.alias(R.slot($, "tablepre"), R.slot(c.globals, "tablepre"));
      R.alias(R.slot($, "hack"), R.slot(c.globals, "hack"));
      R.alias(R.slot($, "gamevars"), R.slot(c.globals, "gamevars"));
      R.alias(R.slot($, "nosta"), R.slot(c.globals, "nosta"));
      R.alias(R.slot($, "plsinfo"), R.slot(c.globals, "plsinfo"));
      R.extract($, $.data, c.constant("EXTR_REFS"));
      R.alias(R.slot($, "itm"), R.slot($, R.str((R.str("itm") + R.str($.itmn)))));
      R.alias(R.slot($, "itmk"), R.slot($, R.str((R.str("itmk") + R.str($.itmn)))));
      R.alias(R.slot($, "itme"), R.slot($, R.str((R.str("itme") + R.str($.itmn)))));
      R.alias(R.slot($, "itms"), R.slot($, R.str((R.str("itms") + R.str($.itmn)))));
      R.alias(R.slot($, "itmsk"), R.slot($, R.str((R.str("itmsk") + R.str($.itmn)))));
      if (R.bool((R.bool(c.f.function_exists("ending_routes_summon")) && R.bool(c.f.ending_routes_summon(R.slot($, "data"), $.itmn))))) {
        return null;
      }
      if (R.bool(R.eq($.itm, "⟦i00080⟧"))) {
        c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/system.func.php")), $, true, false);
        $.duelstate = R.copy(c.f.duel($.now, $.itm));
        if (R.bool(R.eq($.duelstate, 50))) {
          if (R.bool(c.f.function_exists("daily_bingo_event"))) {
            c.f.daily_bingo_event(R.slot($, "data"), 604);
          }
          R.modify(R.slot($,"log"),".",'<span class="yellow">'+R.str(event("actionUse",{item:$.itm}))+'</span>'+"<br>"+'<span class="evergreen">'+R.str("⟪021789⟫")+'</span>'+"<br>"+'<span class="evergreen">'+R.str("⟪021790⟫")+'</span>'+"⟪021791⟫"+"<br>");
          $.itm = R.copy(($.itmk = R.copy(($.itmsk = ""))));
          $.itme = R.copy(($.itms = 0));
        } else if (R.bool(R.eq($.duelstate, 51))) {
          R.modify(R.slot($,"log"),".",event("actionEmpty",{item:'<span class="yellow">'+R.str($.itm)+'</span>'})+"<br>"+'<span class="evergreen">'+R.str("⟪021793⟫")+'</span>'+"⟪021791⟫"+"<br>");
        } else {
          R.modify(R.slot($,"log"),".",event("actionEmpty",{item:'<span class="yellow">'+R.str($.itm)+'</span>'})+"<br>"+'<span class="evergreen">'+R.str("⟪021794⟫")+'</span>'+"⟪021791⟫"+"<br>");
        }
      } else if (R.bool(R.eq($.itm, "⟦i01733⟧"))) {
        c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/system.func.php")), $, true, false);
        R.modify(R.slot($, "log"), ".", "⟪021796⟫<br>⟪021795⟫<br>");
        c.f.addnpc(7, 0, 1);
        c.f.addnpc(7, 1, 1);
        c.f.addnpc(7, 2, 1);
        if (R.bool((R.cmp(R.at($.clbpara, "randver1"), 64) < 0))) {
          R.modify(R.slot($, "log"), ".", "<span class=\"yellow\">⟪021797⟫</span><br>");
          c.f.addnpc(7, 3, 1);
          c.f.addnpc(7, 4, 1);
          c.f.addnpc(7, 5, 1);
        }
        c.f.addnews($.now, "secphase", $.name, $.nick);
        $.itm = R.copy(($.itmk = R.copy(($.itmsk = ""))));
        $.itme = R.copy(($.itms = 0));
      } else if (R.bool(R.eq($.itm, "⟦i02602⟧"))) {
        c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/system.func.php")), $, true, false);
        R.modify(R.slot($, "log"), ".", "⟪021796⟫<br>⟪021795⟫<br>");
        c.f.addnpc(7, 3, 1);
        c.f.addnpc(7, 4, 1);
        c.f.addnpc(7, 5, 1);
        c.f.addnews($.now, "secphase", $.name, $.nick);
        $.itm = R.copy(($.itmk = R.copy(($.itmsk = ""))));
        $.itme = R.copy(($.itms = 0));
      } else if (R.bool(R.eq($.itm, "⟦i00406⟧"))) {
        $.rp = 0;
        R.child(R.slot($, "clbpara"), "dialogue").value = "thiphase";
        R.child(R.slot($, "clbpara"), "console").value = 1;
        R.modify(R.child(R.child(R.slot($, "clbpara"), "achvars"), "thiphase"), "+", 1);
        c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/system.func.php")), $, true, false);
        R.modify(R.slot($, "log"), ".", "⟪002077⟫<br>⟪002078⟫<br>");
        c.f.addnpc(4, 0, 1);
        c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/item2.func.php")), $, true, false);
        R.modify(R.slot($, "log"), ".", "⟪002079⟫<br>");
        c.f.wthchange($.itm, $.itmsk, 1, $.data);
        c.f.addnews($.now, "thiphase", $.name, $.nick);
        if (R.bool((R.cmp((R.lookup(R.lookup(c.globals, "current_ruleset_config", true), "title_system", true) ?? 2), 2) >= 0))) {
          R.child(R.slot($, "gamevars"), "tr_90").value = R.add((R.lookup($.gamevars, "tr_90", true) ?? 0), 1);
        }
        $.hack = 1;
        R.child(R.slot($, "gamevars"), "apis").value = R.copy((R.child(R.slot($, "gamevars"), "api").value = 3));
        R.modify(R.slot($, "log"), ".", "⟪002080⟫<br>");
        c.f.movehtm();
        c.f.addnews($.now, "hack2", $.name, $.nick);
        c.f.save_gameinfo();
        $.itm = R.copy(($.itmk = R.copy(($.itmsk = ""))));
        $.itme = R.copy(($.itms = 0));
      } else if (R.bool(R.eq($.itm, "⟦i01734⟧"))) {
        c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/system.func.php")), $, true, false);
        R.modify(R.slot($, "log"), ".", "⟪021799⟫<br>⟪021798⟫<br>");
        c.f.addnews($.now, "dfphase", $.name, $.nick);
        c.f.addnpc(12, 0, 1);
        $.itm = R.copy(($.itmk = R.copy(($.itmsk = ""))));
        $.itme = R.copy(($.itms = 0));
      } else if (R.bool(R.eq($.itm, "⟦i02048⟧"))) {
        c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/system.func.php")), $, true, false);
        R.modify(R.slot($, "log"), ".", "⟪021801⟫<br>⟪021800⟫<br>");
        c.f.addnpc(2, 0, 2);
        c.f.addnpc(2, 1, 2);
        c.f.addnpc(2, 2, 2);
        c.f.addnpc(2, 3, 2);
        c.f.addnpc(2, 4, 2);
        c.f.addnpc(2, 5, 2);
        c.f.addnpc(2, 6, 2);
        c.f.addnpc(2, 7, 2);
        c.f.addnews($.now, "key0", $.name, $.nick);
        R.increment(R.slot($, "itms"), -1, true);
        if (R.bool((R.cmp($.itms, 0) <= 0))) {
          c.f.destory_single_item(R.slot($, "data"), $.itmn, 1);
        }
      } else if (R.bool(R.eq($.itm, "⟦i02050⟧"))) {
        c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/system.func.php")), $, true, false);
        R.modify(R.slot($, "log"), ".", "⟪021803⟫NPC⟪025704⟫<br>⟪021802⟫<br>");
        c.f.addnpc(11, 0, 1);
        c.f.addnpc(11, 1, 1);
        c.f.addnpc(11, 2, 1);
        c.f.addnpc(11, 3, 1);
        c.f.addnpc(11, 4, 1);
        c.f.addnpc(11, 5, 1);
        c.f.addnpc(13, 0, 1);
        c.f.addnpc(13, 1, 1);
        c.f.addnpc(13, 2, 1);
        c.f.addnews($.now, "key1", $.name, $.nick);
        R.increment(R.slot($, "itms"), -1, true);
        if (R.bool((R.cmp($.itms, 0) <= 0))) {
          R.modify(R.slot($,"log"),".",event("itemSpent",{item:'<span class="red">'+R.str($.itm)+'</span>'})+"<br>");
          $.itm = R.copy(($.itmk = R.copy(($.itmsk = ""))));
          $.itme = R.copy(($.itms = 0));
        }
      } else if (R.bool(R.eq($.itm, "⟦i02051⟧"))) {
        c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/system.func.php")), $, true, false);
        R.modify(R.slot($, "log"), ".", "⟪021805⟫NPC⟪025704⟫<br>⟪021804⟫<br>");
        c.f.addnpc(5, 0, 1);
        c.f.addnpc(5, 1, 1);
        c.f.addnpc(5, 0, 1);
        c.f.addnpc(5, 1, 1);
        c.f.addnpc(6, 0, 1);
        c.f.addnpc(6, 0, 1);
        c.f.addnpc(9, 0, 1);
        c.f.addnews($.now, "key2", $.name, $.nick);
        R.increment(R.slot($, "itms"), -1, true);
        if (R.bool((R.cmp($.itms, 0) <= 0))) {
          R.modify(R.slot($,"log"),".",event("itemSpent",{item:'<span class="red">'+R.str($.itm)+'</span>'})+"<br>");
          $.itm = R.copy(($.itmk = R.copy(($.itmsk = ""))));
          $.itme = R.copy(($.itms = 0));
        }
      } else if (R.bool(R.eq($.itm, "⟦i02047⟧"))) {
        c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/system.func.php")), $, true, false);
        R.modify(R.slot($, "log"), ".", "⟪021807⟫<br>⟪021806⟫<br>");
        c.f.addnpc(92, 0, 10);
        c.f.addnpc(92, 1, 10);
        c.f.addnpc(92, 2, 10);
        c.f.addnpc(92, 3, 10);
        c.f.addnpc(92, 4, 10);
        c.f.addnews($.now, "key3", $.name, $.nick);
        R.increment(R.slot($, "itms"), -1, true);
        if (R.bool((R.cmp($.itms, 0) <= 0))) {
          R.modify(R.slot($,"log"),".",event("itemSpent",{item:'<span class="red">'+R.str($.itm)+'</span>'})+"<br>");
          $.itm = R.copy(($.itmk = R.copy(($.itmsk = ""))));
          $.itme = R.copy(($.itms = 0));
        }
      } else if (R.bool(R.eq($.itm, "⟦i02049⟧"))) {
        c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/system.func.php")), $, true, false);
        R.modify(R.slot($, "log"), ".", "⟪021809⟫<br>⟪021808⟫<br>");
        if (R.bool((R.cmp(R.at($.clbpara, "randver1"), 21) < 0))) {
          $.ai93_sub = 0;
        } else if (R.bool((R.cmp(R.at($.clbpara, "randver1"), 42) < 0))) {
          $.ai93_sub = 5;
        } else if (R.bool((R.cmp(R.at($.clbpara, "randver1"), 63) < 0))) {
          $.ai93_sub = 10;
        } else if (R.bool((R.cmp(R.at($.clbpara, "randver1"), 84) < 0))) {
          $.ai93_sub = 15;
        } else {
          $.ai93_sub = 20;
        }
        $.ai93_ids = R.record();
        _loop1: for (($.ai93_i = R.copy($.ai93_sub)); R.bool(((R.cmp($.ai93_i, R.add($.ai93_sub, 5)) < 0))); R.increment(R.slot($, "ai93_i"), 1, true)) {
          c.tick();
          $.ai93_ids = R.copy(c.f.array_merge($.ai93_ids, c.f.addnpc(93, $.ai93_i, 6)));
        }
        c.f.addnews($.now, "key4", $.name, $.nick);
        if (R.bool(c.f.ai93_enabled())) {
          c.f.ai93_group_create($.ai93_ids);
          R.alias(R.slot($, "ai93"), c.f.ai93_state());
          R.child(R.slot($, "ai93"), "caller_pid").value = R.copy(c.f.intval($.pid));
          c.f.save_gameinfo();
        }
        R.increment(R.slot($, "itms"), -1, true);
        if (R.bool((R.cmp($.itms, 0) <= 0))) {
          R.modify(R.slot($,"log"),".",event("itemSpent",{item:'<span class="red">'+R.str($.itm)+'</span>'})+"<br>");
          $.itm = R.copy(($.itmk = R.copy(($.itmsk = ""))));
          $.itme = R.copy(($.itms = 0));
        }
      } else if (R.bool(R.eq($.itm, "⟦i00404⟧"))) {
        c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/system.func.php")), $, true, false);
        $.summoned = R.copy(c.f.addnpc(89, c.f.rand(0, 6), 1));
        if (R.bool(!R.bool($.summoned))) {
          R.modify(R.slot($, "log"), ".", "⟪021810⟫<br>");
          return null;
        }
        R.modify(R.slot($, "log"), ".", "⟪021811⟫<br>");
        if (R.bool(!R.eq($.itms, $.nosta))) {
          R.increment(R.slot($, "itms"), -1, true);
          if (R.bool((R.cmp($.itms, 0) <= 0))) {
            c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/itemmain.func.php")), $, true, false);
            c.f.destory_single_item(R.slot($, "data"), $.itmn, 1);
          }
        }
      } else if (R.bool((R.bool(R.eq($.itm, "⟦i02052⟧")) || R.bool(R.eq($.itm, "⟦i00188⟧"))))) {
        $.npls = R.int($.pls);
        if (R.bool(R.eq($.itm, "⟦i02052⟧"))) {
          $.dice = R.copy(c.f.rand(0, 100));
          if (R.bool((R.cmp($.dice, 20) <= 0))) {
            $.npls = 0;
            $.reply = "⟪021812⟫";
          } else if (R.bool((R.cmp($.dice, 40) <= 0))) {
            $.npls = 22;
            $.reply = "⟪021813⟫";
          } else if (R.bool((R.cmp($.dice, 60) <= 0))) {
            $.npls = 23;
            $.reply = "⟪021814⟫";
          } else if (R.bool((R.cmp($.dice, 80) <= 0))) {
            $.npls = 24;
            $.reply = "⟪021815⟫";
          } else {
            $.npls = 28;
            $.reply = "⟪021816⟫";
          }
          if (R.bool(!R.bool((R.lookup($.plsinfo, $.npls) != null)))) {
            R.modify(R.slot($, "log"), ".", "⟪021817⟫<br>");
            return null;
          }
          R.modify(R.slot($,"log"),".","⟪021818⟫<br>"+event("npcFireseeds",{place:R.at($.plsinfo,$.npls)})+"<br>");
          $.broadcast = (R.str((R.str("⟪021820⟫") + R.str(R.at($.plsinfo, $.npls)))) + R.str("】"));
        } else {
          R.modify(R.slot($, "log"), ".", "⟪021822⟫<br>⟪021821⟫<br>");
          $.broadcast = "⟪021823⟫";
          $.reply = "⟪021824⟫";
        }
        $.db.query(("UPDATE " + R.str($.tablepre) + "players SET pls = '" + R.str($.npls) + "' WHERE type = 92 AND hp > 0"));
        $.db.array_insert((R.str($.tablepre) + "chat"), R.dict(["type", 2, "time", R.copy($.now), "send", "【Ｅ】", "recv", "", "msg", R.copy($.broadcast)]));
        $.db.array_insert((R.str($.tablepre) + "chat"), R.dict(["type", 2, "time", R.copy($.now), "send", "【Ｐ】", "recv", "", "msg", R.copy($.reply)]));
        c.f.addnews($.now, "fsmove", $.name, "", $.pls, $.nick);
        c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/itemmain.func.php")), $, true, false);
        c.f.destory_single_item(R.slot($, "data"), $.itmn);
      } else if (R.bool(R.eq($.itm, "⟦i01735⟧"))) {
        c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/system.func.php")), $, true, false);
        R.modify(R.slot($, "log"), ".", "⟪021826⟫<br>⟪021825⟫<br>");
        c.f.addnpc(19, 0, 1);
        c.f.addnpc(19, 1, 1);
        c.f.addnews($.now, "keyuu", $.name, "", $.pls, $.nick);
        $.db.query(("INSERT INTO " + R.str($.tablepre) + "chat (type,`time`,send,recv,msg) VALUES ('2','" + R.str($.now) + "','⟪021827⟫','','⟪021828⟫')"));
        $.db.query(("INSERT INTO " + R.str($.tablepre) + "chat (type,`time`,send,recv,msg) VALUES ('2','" + R.str($.now) + "','⟪021829⟫','','⟪021830⟫')"));
        $.itm = R.copy(($.itmk = R.copy(($.itmsk = ""))));
        $.itme = R.copy(($.itms = 0));
      } else if (R.bool(R.eq($.itm, "⟦i02175⟧"))) {
        $.npls = R.int($.pls);
        $.db.query(("UPDATE " + R.str($.tablepre) + "players SET pls = '" + R.str($.npls) + "' WHERE type = 14 AND hp > 0"));
        $.moved_num = R.copy($.db.affected_rows());
        R.modify(R.slot($,"log"),".",event("npcSketch",{item:'<span class="yellow">'+R.str($.itm)+'</span>'})+"<br>");
        if (R.bool((R.cmp($.moved_num, 0) > 0))) {
          R.modify(R.slot($,"log"),".",'<span class="lime">'+R.str(event("npcSketchAwake",{place:R.at($.plsinfo,$.npls)}))+'</span>'+"<br>");
        } else {
          R.modify(R.slot($, "log"), ".", "⟪021834⟫<br>");
        }
        if (R.bool(!R.eq($.itms, $.nosta))) {
          R.increment(R.slot($, "itms"), -1, true);
          if (R.bool((R.cmp($.itms, 0) <= 0))) {
            R.modify(R.slot($,"log"),".",event("itemSpent",{item:'<span class="red">'+R.str($.itm)+'</span>'})+"<br>");
            $.itm = R.copy(($.itmk = R.copy(($.itmsk = ""))));
            $.itme = R.copy(($.itms = 0));
          }
        }
      }
      return null;
    } finally { R.release($); }
  });
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  return 1;
}
