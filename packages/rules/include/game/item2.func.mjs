import {event} from "../../../engine/events.mjs"
// BUFFALO · include/game/item2.func.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  c.declare("use_func_item", function rule_use_func_item(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["usemode","item"]);
    if (R.bool(R.eq($.usemode, "poison"))) {
      c.f.poison($.item);
    } else if (R.bool(R.eq($.usemode, "wthchange"))) {
      c.f.wthchange($.item);
    } else if (R.bool(R.eq($.usemode, "hack"))) {
      c.f.hack($.item);
    } else if (R.bool(R.eq($.usemode, "newradar"))) {
      c.f.newradar($.item);
    } else if (R.bool(R.eq($.usemode, "divining"))) {
      c.f.divining($.item);
    } else if (R.bool(R.eq($.usemode, "divining1"))) {
      c.f.divining1($.item);
    } else if (R.bool(R.eq($.usemode, "divining2"))) {
      c.f.divining2($.item);
    } else if (R.bool(R.eq($.usemode, "deathnote"))) {
      c.f.deathnote($.item);
    } else if (R.bool(R.eq($.usemode, "qianghua"))) {
      c.f.qianghua($.item);
    } else if (R.bool(R.eq($.usemode, "nametag"))) {
      c.f.nametag($.item);
    } else if (R.bool(R.eq($.usemode, "supernametag"))) {
      c.f.supernametag($.item);
    } else if (R.bool(R.eq($.usemode, "xharmer_mod"))) {
      c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/item.xharmer_mod.php")), $, true, false);
      c.f.item_xharmer_mod_exec($.item);
    }
    return null;
  });
  c.declare("poison", function rule_poison(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["itmn"]);
    if (_args.length <= 0) $.itmn = 0;
    try {
      R.alias(R.slot($, "mode"), R.slot(c.globals, "mode"));
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      R.alias(R.slot($, "nosta"), R.slot(c.globals, "nosta"));
      R.alias(R.slot($, "art"), R.slot(c.globals, "art"));
      R.alias(R.slot($, "club"), R.slot(c.globals, "club"));
      R.alias(R.slot($, "pid"), R.slot(c.globals, "pid"));
      R.alias(R.slot($, "pdata"), R.slot(c.globals, "pdata"));
      R.alias(R.slot($, "itmp"), R.slot(c.globals, "itmp"));
      R.alias(R.slot($, R.str((R.str("itm") + R.str($.itmp)))), R.slot(c.globals, R.str((R.str("itm") + R.str($.itmp)))));
      R.alias(R.slot($, R.str((R.str("itms") + R.str($.itmp)))), R.slot(c.globals, R.str((R.str("itms") + R.str($.itmp)))));
      R.alias(R.slot($, R.str((R.str("itmk") + R.str($.itmp)))), R.slot(c.globals, R.str((R.str("itmk") + R.str($.itmp)))));
      R.alias(R.slot($, R.str((R.str("itme") + R.str($.itmp)))), R.slot(c.globals, R.str((R.str("itme") + R.str($.itmp)))));
      R.alias(R.slot($, R.str((R.str("itmsk") + R.str($.itmp)))), R.slot(c.globals, R.str((R.str("itmsk") + R.str($.itmp)))));
      R.alias(R.slot($, R.str((R.str("itmpara") + R.str($.itmp)))), R.slot(c.globals, R.str((R.str("itmpara") + R.str($.itmp)))));
      R.alias(R.slot($, "poison"), R.slot($, R.str((R.str("itm") + R.str($.itmp)))));
      R.alias(R.slot($, "poisonk"), R.slot($, R.str((R.str("itmk") + R.str($.itmp)))));
      R.alias(R.slot($, "poisone"), R.slot($, R.str((R.str("itme") + R.str($.itmp)))));
      R.alias(R.slot($, "poisons"), R.slot($, R.str((R.str("itms") + R.str($.itmp)))));
      R.alias(R.slot($, "poisonsk"), R.slot($, R.str((R.str("itmsk") + R.str($.itmp)))));
      R.alias(R.slot($, "poisonpara"), R.slot($, R.str((R.str("itmpara") + R.str($.itmp)))));
      if (R.bool((R.bool((R.cmp($.itmn, 1) < 0)) || R.bool((R.cmp($.itmn, 6) > 0))))) {
        R.modify(R.slot($, "log"), ".", "⟪019237⟫");
        $.mode = "command";
        return null;
      }
      R.alias(R.slot($, R.str((R.str("itm") + R.str($.itmn)))), R.slot(c.globals, R.str((R.str("itm") + R.str($.itmn)))));
      R.alias(R.slot($, R.str((R.str("itmk") + R.str($.itmn)))), R.slot(c.globals, R.str((R.str("itmk") + R.str($.itmn)))));
      R.alias(R.slot($, R.str((R.str("itmsk") + R.str($.itmn)))), R.slot(c.globals, R.str((R.str("itmsk") + R.str($.itmn)))));
      R.alias(R.slot($, R.str((R.str("itmpara") + R.str($.itmn)))), R.slot(c.globals, R.str((R.str("itmpara") + R.str($.itmn)))));
      R.alias(R.slot($, "itm"), R.slot($, R.str((R.str("itm") + R.str($.itmn)))));
      R.alias(R.slot($, "itmk"), R.slot($, R.str((R.str("itmk") + R.str($.itmn)))));
      R.alias(R.slot($, "itmsk"), R.slot($, R.str((R.str("itmsk") + R.str($.itmn)))));
      R.alias(R.slot($, "itmpara"), R.slot($, R.str((R.str("itmpara") + R.str($.itmn)))));
      if (R.bool((R.bool(!R.eq($.poison, "⟦i00751⟧")) || R.bool((R.bool(!R.eq(c.f.strpos($.itmk, "H"), 0, true)) && R.bool(!R.eq(c.f.strpos($.itmk, "P"), 0, true))))))) {
        R.modify(R.slot($, "log"), ".", "⟪022477⟫<br>");
        $.mode = "command";
        return null;
      }
      $.sample_kind = R.copy((R.bool((R.bool((R.bool((R.bool(R.eq($.poisonk, "Y", true)) && R.bool((R.cmp($.poisons, 0) > 0)))) && R.bool(!R.bool(!R.bool(R.lookup($.pdata, (R.str("itms") + R.str($.itmn)))))))) && R.bool(c.f.preg_match("/^H[HSBMTR]/", $.itmk)))) ? c.f.substr($.itmk, 0, 2) : ""));
      $.itmk = R.copy(c.f.substr_replace($.itmk, "P", 0, 1));
      if (R.bool(R.eq($.club, 8))) {
        $.itmk = R.copy(c.f.substr_replace($.itmk, "2", 2, 1));
      } else if (R.bool(R.eq($.art, "⟦i00980⟧"))) {
        $.itmk = R.copy(c.f.substr_replace($.itmk, "1", 2, 1));
      }
      if (R.bool(R.eq($.art, "⟦i00048⟧"))) {
        $.itmk = R.copy(c.f.substr_replace($.itmk, "H", 0, 1));
        R.modify(R.slot($, "log"), ".", "⟪022478⟫");
      }
      $.itmsk = R.copy($.pid);
      if (R.bool(R.eq(c.f.strpos($.itmk, "P"), 0, true))) {
        c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/club25.func.php")), $, true, false);
        $.para = R.copy(c.f.get_itmpara($.itmpara));
        R.remove($.para, "c25_poison_done");
        c.f.club25_item_write_para(R.slot($, "itmpara"), $.para);
        c.f.ai93_trigger(3);
      }
      if (R.bool(R.eq($.art, "⟦i00048⟧"))) {
        R.modify(R.slot($, "log"), ".", ("⟪021941⟫ <span class=\"red\">" + R.str($.poison) + "</span> ⟪025707⟫<span class=\"yellow\">" + R.str($[R.str((R.str("itm") + R.str($.itmn)))]) + "</span> ⟪022479⟫<br>"));
      } else {
        R.modify(R.slot($, "log"), ".", ("⟪021941⟫ <span class=\"red\">" + R.str($.poison) + "</span> ⟪025707⟫<span class=\"yellow\">" + R.str($[R.str((R.str("itm") + R.str($.itmn)))]) + "</span> ⟪022480⟫<br>"));
      }
      R.increment(R.slot($, "poisons"), -1, true);
      if (R.bool((R.cmp($.poisons, 0) <= 0))) {
        R.modify(R.slot($, "log"), ".", ("<span class=\"red\">" + R.str($.poison) + "</span> ⟪021479⟫<br>"));
        $.poison = R.copy(($.poisonk = ""));
        $.poisone = R.copy(($.poisons = 0));
      }
      if (R.bool((R.bool((R.bool((R.bool($.sample_kind) && R.bool(R.eq(c.f.strpos($.itmk, "P"), 0, true)))) && R.bool((R.cmp((R.lookup(R.lookup($.pdata, "clbpara", true), "tr_82", true) ?? 0), 3) < 0)))) && R.bool(c.f.title_reward_has($.pdata, 82))))) {
        if (R.bool(c.f.title_reward_give(R.slot($, "pdata"), R.list(["⟪022481⟫", R.copy($.sample_kind), 100, 1, ""])))) {
          R.child(R.child(R.slot($, "pdata"), "clbpara"), "tr_82").value = R.add((R.lookup(R.lookup($.pdata, "clbpara", true), "tr_82", true) ?? 0), 1);
          R.modify(R.slot($, "log"), ".", "⟪022482⟫<br>");
        } else {
          R.modify(R.slot($, "log"), ".", "⟪022483⟫<br>");
        }
      }
      $.mode = "command";
      return null;
      return null;
    } finally { R.release($); }
  });
  c.declare("wthchange", function rule_wthchange(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["itm","itmsk","wlog","data"]);
    if (_args.length <= 2) $.wlog = 1;
    if (_args.length <= 3) $.data = null;
    try {
      R.alias(R.slot($, "now"), R.slot(c.globals, "now"));
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      R.alias(R.slot($, "weather"), R.slot(c.globals, "weather"));
      R.alias(R.slot($, "wthinfo"), R.slot(c.globals, "wthinfo"));
      R.alias(R.slot($, "name"), R.slot(c.globals, "name"));
      R.alias(R.slot($, "nick"), R.slot(c.globals, "nick"));
      R.alias(R.slot($, "clbpara"), R.slot(c.globals, "clbpara"));
      $.weathertd = R.copy($.weather);
      if (R.bool((R.bool((R.cmp($.weather, 14) >= 0)) && R.bool((R.cmp($.weather, 18) <= 0))))) {
        c.f.addnews($.now, "wthfail", $.name, $.weather, $.itm, $.nick);
        R.modify(R.slot($, "log"), ".", ("⟪021727⟫" + R.str($.itm) + "⟪025703⟫<br /><span class=\"red\">⟪022484⟫</span><br />"));
      } else {
        if (R.bool(R.eq($.itmsk, 99))) {
          $.weather = R.copy(c.f.rand(0, 13));
        } else if (R.bool(R.eq($.itmsk, 98))) {
          $.weather = R.copy(c.f.rand(10, 13));
        } else if (R.bool(R.eq($.itmsk, 97))) {
          $.weather = R.copy(c.f.rand(0, 9));
        } else if (R.bool(R.eq($.itmsk, 96))) {
          $.weather = R.copy(c.f.rand(8, 9));
        } else if (R.bool(R.eq($.itmsk, 95))) {
          $.weather = 17;
        } else if (R.bool((R.bool(!R.bool(!R.bool($.itmsk))) && R.bool(c.f.is_numeric($.itmsk))))) {
          if (R.bool((R.bool((R.cmp($.itmsk, 0) >= 0)) && R.bool((R.cmp($.itmsk, c.f.count($.wthinfo)) < 0))))) {
            $.weather = R.copy($.itmsk);
          } else {
            $.weather = 0;
          }
        } else {
          $.weather = 0;
        }
        $.flag = false;
        if (R.bool(R.eq($.itm, "⟦i00750⟧"))) {
          $.dice = R.copy(c.f.rand(1, 30));
          if (R.bool((R.cmp($.dice, 18) < 0))) {
            $.flag = true;
          } else {
            $.weather = 6;
          }
        }
        if (R.bool($.flag)) {
          R.alias(R.slot($, "hp"), R.slot(c.globals, "hp"));
          $.weather = R.copy($.weathertd);
          R.modify(R.slot($, "log"), ".", ("⟪021727⟫<span class=\"yellow\">" + R.str($.itm) + "</span>⟪025703⟫<br>⟪022485⟫"));
          R.modify(R.slot($, "log"), ".", "⟪022488⟫<br>⟪022486⟫<br>⟪022487⟫<br>");
          R.modify(R.slot($, "log"), ".", "<span class = \"damage\">⟪019519⟫</span>");
          $.hp = 9;
        } else {
          c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/system.func.php")), $, true, false);
          c.f.ai93_trigger(1, $.data, true);
          c.f.save_gameinfo();
          c.f.addnews($.now, "wthchange", $.name, $.weather, $.itm, $.nick);
          if (R.bool($.wlog)) {
            R.modify(R.slot($, "log"), ".", ("⟪021727⟫<span class=\"yellow\">" + R.str($.itm) + "</span>⟪025703⟫<br />⟪022159⟫<span class=\"red\">" + R.str(R.at($.wthinfo, $.weather)) + "</span>⟪025704⟫<br />"));
          }
        }
        R.modify(R.child(R.child(R.slot($, "clbpara"), "achvars"), "wthchange"), "+", 1);
      }
      return null;
      return null;
    } finally { R.release($); }
  });
  c.declare("hack", function rule_hack(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["itmn"]);
    if (_args.length <= 0) $.itmn = 0;
    try {
      R.alias(R.slot($, "gamevars"), R.slot(c.globals, "gamevars"));
      R.alias(R.slot($, "current_ruleset_config"), R.slot(c.globals, "current_ruleset_config"));
      R.alias(R.slot($, "pdata"), R.slot(c.globals, "pdata"));
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      R.alias(R.slot($, "hack"), R.slot(c.globals, "hack"));
      R.alias(R.slot($, "hack_obbs"), R.slot(c.globals, "hack_obbs"));
      R.alias(R.slot($, "club"), R.slot(c.globals, "club"));
      R.alias(R.slot($, "clbpara"), R.slot(c.globals, "clbpara"));
      R.alias(R.slot($, "now"), R.slot(c.globals, "now"));
      R.alias(R.slot($, "name"), R.slot(c.globals, "name"));
      R.alias(R.slot($, "alivenum"), R.slot(c.globals, "alivenum"));
      R.alias(R.slot($, "deathnum"), R.slot(c.globals, "deathnum"));
      R.alias(R.slot($, "hp"), R.slot(c.globals, "hp"));
      R.alias(R.slot($, "state"), R.slot(c.globals, "state"));
      R.alias(R.slot($, "nick"), R.slot(c.globals, "nick"));
      R.alias(R.slot($, R.str((R.str("itm") + R.str($.itmn)))), R.slot(c.globals, R.str((R.str("itm") + R.str($.itmn)))));
      R.alias(R.slot($, R.str((R.str("itmk") + R.str($.itmn)))), R.slot(c.globals, R.str((R.str("itmk") + R.str($.itmn)))));
      R.alias(R.slot($, R.str((R.str("itme") + R.str($.itmn)))), R.slot(c.globals, R.str((R.str("itme") + R.str($.itmn)))));
      R.alias(R.slot($, R.str((R.str("itms") + R.str($.itmn)))), R.slot(c.globals, R.str((R.str("itms") + R.str($.itmn)))));
      R.alias(R.slot($, R.str((R.str("itmsk") + R.str($.itmn)))), R.slot(c.globals, R.str((R.str("itmsk") + R.str($.itmn)))));
      R.alias(R.slot($, R.str((R.str("itmpara") + R.str($.itmn)))), R.slot(c.globals, R.str((R.str("itmpara") + R.str($.itmn)))));
      R.alias(R.slot($, "itm"), R.slot($, R.str((R.str("itm") + R.str($.itmn)))));
      R.alias(R.slot($, "itmk"), R.slot($, R.str((R.str("itmk") + R.str($.itmn)))));
      R.alias(R.slot($, "itme"), R.slot($, R.str((R.str("itme") + R.str($.itmn)))));
      R.alias(R.slot($, "itms"), R.slot($, R.str((R.str("itms") + R.str($.itmn)))));
      R.alias(R.slot($, "itmsk"), R.slot($, R.str((R.str("itmsk") + R.str($.itmn)))));
      R.alias(R.slot($, "itmpara"), R.slot($, R.str((R.str("itmpara") + R.str($.itmn)))));
      if (R.bool(!R.bool($.itms))) {
        R.modify(R.slot($, "log"), ".", "⟪019237⟫<br>");
        $.mode = "command";
        return null;
      }
      if (R.bool(!R.bool($.itme))) {
        R.modify(R.slot($, "log"), ".", ("<span class=\"yellow\">" + R.str($.itm) + "</span>⟪022489⟫<span class=\"yellow\">⟪014651⟫</span>⟪022490⟫<br>"));
        $.mode = "command";
        return null;
      }
      $.hack_dice = R.copy(c.f.rand(0, 99));
      if (R.bool((R.bool((R.cmp($.hack_dice, $.hack_obbs) < 0)) || R.bool((R.bool(R.eq($.club, 7)) && R.bool((R.cmp($.hack_dice, 95) < 0))))))) {
        $.hack = 1;
        if (R.bool(!R.bool(c.f.is_array($.clbpara)))) {
          if (R.bool(c.f.is_string($.clbpara))) {
            $.clbpara = R.copy(c.f.json_decode($.clbpara, true));
          }
          if (R.bool(!R.bool(c.f.is_array($.clbpara)))) {
            $.clbpara = R.record();
          }
        }
        if (R.bool(!R.bool((R.lookup($.clbpara, "achvars") != null)))) {
          R.child(R.slot($, "clbpara"), "achvars").value = R.record();
        }
        if (R.bool((R.bool(!R.bool((R.lookup(R.lookup($.clbpara, "achvars", true), "hack") != null))) || R.bool(!R.bool(c.f.is_numeric(R.at(R.at($.clbpara, "achvars"), "hack"))))))) {
          R.child(R.child(R.slot($, "clbpara"), "achvars"), "hack").value = 0;
        }
        R.modify(R.child(R.child(R.slot($, "clbpara"), "achvars"), "hack"), "+", 1);
        if (R.bool((R.cmp((R.lookup($.current_ruleset_config, "title_system", true) ?? 2), 2) >= 0))) {
          R.child(R.slot($, "gamevars"), "tr_86").value = 1;
        }
        R.modify(R.slot($, "log"), ".", "⟪022491⟫<br>");
        c.f.addnews($.now, "hack", $.name, $.nick);
        c.f.storyputchat($.now, "hack");
        c.f.save_gameinfo();
        if (R.bool((R.bool((R.bool(R.eq($.itm, "⟦i01152⟧", true)) && R.bool(($.pdata != null)))) && R.bool(c.f.function_exists("daily_bingo_event"))))) {
          c.f.daily_bingo_event(R.slot($, "pdata"), 608);
        }
      } else {
        R.modify(R.slot($, "log"), ".", "⟪022492⟫<br>");
      }
      if (R.bool(R.eq($.club, 7))) {
        $.e_dice = R.copy(c.f.rand(0, 1));
        if (R.bool(R.eq($.e_dice, 1))) {
          R.increment(R.slot($, "itme"), -1, true);
          R.modify(R.slot($, "log"), ".", ("⟪001284⟫<span class=\"yellow\">" + R.str($.itm) + "</span>⟪021944⟫<br>"));
        } else {
          R.modify(R.slot($, "log"), ".", ("⟪021945⟫<span class=\"yellow\">" + R.str($.itm) + "</span>⟪021946⟫<br>"));
        }
      } else {
        R.increment(R.slot($, "itme"), -1, true);
        R.modify(R.slot($, "log"), ".", ("⟪001284⟫<span class=\"yellow\">" + R.str($.itm) + "</span>⟪021944⟫<br>"));
      }
      $.hack_dice2 = R.copy(c.f.rand(0, 99));
      if (R.bool((R.bool((R.cmp($.hack_dice2, 5) < 0)) && R.bool(!R.eq($.club, 7))))) {
        R.modify(R.slot($, "log"), ".", "⟪022493⟫<br>");
        $.itm = R.copy(($.itmk = R.copy(($.itmsk = ""))));
        $.itme = R.copy(($.itms = 0));
      } else if (R.bool((R.bool((R.cmp($.hack_dice2, 8) < 0)) && R.bool(!R.eq($.club, 7))))) {
        if (R.bool(R.eq($.nick, 3))) {
          R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪022494⟫</span><br>");
        } else {
          R.modify(R.slot($, "log"), ".", "<span class=\"evergreen\">⟪005798⟫</span>⟪021791⟫<br>");
          c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/state.func.php")), $, true, false);
          R.modify(R.slot($, "log"), ".", "⟪022495⟫<br>");
          c.f.death("hack");
        }
      } else if (R.bool((R.cmp($.itme, 0) <= 0))) {
        R.modify(R.slot($, "log"), ".", ("<span class=\"red\">" + R.str($.itm) + "</span>⟪022496⟫"));
      }
      return null;
      return null;
    } finally { R.release($); }
  });
  c.declare("newradar", function rule_newradar(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["m"]);
    if (_args.length <= 0) $.m = 0;
    try {
      R.alias(R.slot($, "mode"), R.slot(c.globals, "mode"));
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      R.alias(R.slot($, "cmd"), R.slot(c.globals, "cmd"));
      R.alias(R.slot($, "main"), R.slot(c.globals, "main"));
      R.alias(R.slot($, "pls"), R.slot(c.globals, "pls"));
      R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
      R.alias(R.slot($, "tablepre"), R.slot(c.globals, "tablepre"));
      R.alias(R.slot($, "plsinfo"), R.slot(c.globals, "plsinfo"));
      R.alias(R.slot($, "arealist"), R.slot(c.globals, "arealist"));
      R.alias(R.slot($, "areanum"), R.slot(c.globals, "areanum"));
      R.alias(R.slot($, "hack"), R.slot(c.globals, "hack"));
      R.alias(R.slot($, "gamestate"), R.slot(c.globals, "gamestate"));
      R.alias(R.slot($, "pnum"), R.slot(c.globals, "pnum"));
      R.alias(R.slot($, "npc2num"), R.slot(c.globals, "npc2num"));
      R.alias(R.slot($, "npc3num"), R.slot(c.globals, "npc3num"));
      R.alias(R.slot($, "npc4num"), R.slot(c.globals, "npc4num"));
      R.alias(R.slot($, "npc5num"), R.slot(c.globals, "npc5num"));
      R.alias(R.slot($, "npc6num"), R.slot(c.globals, "npc6num"));
      R.alias(R.slot($, "radarscreen"), R.slot(c.globals, "radarscreen"));
      R.alias(R.slot($, "typeinfo"), R.slot(c.globals, "typeinfo"));
      R.alias(R.slot($, "weather"), R.slot(c.globals, "weather"));
      R.alias(R.slot($, "horizon"), R.slot(c.globals, "horizon"));
      if (R.bool((R.bool(!R.eq(c.constant("CURSCRIPT"), "botservice", true)) && R.bool(!R.bool($.mode))))) {
        R.modify(R.slot($, "log"), ".", "⟪022497⟫<br>");
        return false;
      }
      if (R.bool(R.eq($.weather, 14))) {
        $.dice = R.copy(c.f.rand(0, 1));
        if (R.bool(R.eq($.dice, 1))) {
          R.modify(R.slot($, "log"), ".", "⟪019526⟫<span class=\"linen\">⟪022498⟫</span>⟪022499⟫<br>");
          return false;
        }
      }
      if (R.bool(R.eq($.horizon, 1))) {
        $.npctplist = R.list([92, 89]);
      } else {
        $.npctplist = R.list([90, 2, 5, 6, 11, 14]);
      }
      $.tdheight = 20;
      $.screenheight = (R.num(c.f.count($.plsinfo)) * R.num($.tdheight));
      if (R.bool(R.eq(c.constant("CURSCRIPT"), "botservice"))) {
        if (R.bool(R.eq($.m, 2))) {
          $.result = R.copy($.db.query(("SELECT type,sNo,pls,name FROM " + R.str($.tablepre) + "players WHERE hp>0")));
        } else {
          $.result = R.copy($.db.query(("SELECT type,sNo,pls,name FROM " + R.str($.tablepre) + "players WHERE hp>0 AND pls='" + R.str($.pls) + "'")));
        }
        $.rows = R.copy($.db.num_rows($.result));
        c.emit(("radarresultnum=" + R.str($.rows) + "\n"));
        $.i = 0;
        _loop1: while (R.bool(($.data = R.copy($.db.fetch_array($.result))))) {
          c.tick();
          R.increment(R.slot($, "i"), 1, true);
          c.emit(("radarresulttype" + R.str($.i) + "=" + R.str(R.at($.data, "type")) + "\n"));
          c.emit(("radarresultsNo" + R.str($.i) + "=" + R.str(R.at($.data, "sNo")) + "\n"));
          c.emit(("radarresultpls" + R.str($.i) + "=" + R.str(R.at($.data, "pls")) + "\n"));
          c.emit(("radarresultname" + R.str($.i) + "=" + R.str(R.at($.data, "name")) + "\n"));
        }
      } else {
        $.result = R.copy($.db.query(("SELECT type,pls FROM " + R.str($.tablepre) + "players WHERE hp>0")));
        _loop2: while (R.bool(($.cd = R.copy($.db.fetch_array($.result))))) {
          c.tick();
          R.child(R.slot($, "chdata")).value = R.copy($.cd);
        }
        $.radar = R.record();
        const _loop3Source = $.chdata;
        _loop3: for (const _loop3Key of R.keys(_loop3Source)) {
          c.tick();
          $.data = R.copy(_loop3Source[_loop3Key]);
          if (R.bool((R.lookup(R.lookup($.radar, R.at($.data, "pls"), true), R.at($.data, "type")) != null))) {
            R.modify(R.child(R.child(R.slot($, "radar"), R.at($.data, "pls")), R.at($.data, "type")), "+", 1);
          } else {
            R.child(R.child(R.slot($, "radar"), R.at($.data, "pls")), R.at($.data, "type")).value = 1;
          }
        }
        $.radarscreen = (R.str((R.str("<table height=") + R.str($.screenheight))) + R.str("px width=720px border=\"0\" cellspacing=\"0\" cellpadding=\"0\" valign=\"middle\"><tbody>"));
        R.modify(R.slot($, "radarscreen"), ".", ("<tr>\n\t\t\t<td class=b2 height=" + R.str($.tdheight) + "px width=120px><div class=nttx></div></td>\n\t\t\t<td class=b2><div class=nttx>" + R.str(R.at($.typeinfo, 0)) + "</div></td>"));
        const _loop4Source = $.npctplist;
        _loop4: for (const _loop4Key of R.keys(_loop4Source)) {
          c.tick();
          $.value = R.copy(_loop4Source[_loop4Key]);
          R.modify(R.slot($, "radarscreen"), ".", ("<td class=b2><div class=nttx>" + R.str(R.at($.typeinfo, $.value)) + "</div></td>"));
        }
        R.modify(R.slot($, "radarscreen"), ".", "</tr>");
        _loop5: for (($.i = 0); R.bool(((R.cmp($.i, c.f.count($.plsinfo)) < 0))); R.increment(R.slot($, "i"), 1, true)) {
          c.tick();
          R.modify(R.slot($, "radarscreen"), ".", ("<tr><td class=b2 height=" + R.str($.tdheight) + "px><div class=nttx>" + R.str(R.at($.plsinfo, $.i)) + "</div></td>"));
          if (R.bool((R.bool((R.cmp(c.f.array_search($.i, $.arealist), $.areanum) > 0)) || R.bool($.hack)))) {
            if (R.bool(R.eq($.i, $.pls))) {
              $.num0 = R.copy(R.at(R.at($.radar, $.i), 0));
              const _loop6Source = $.npctplist;
              _loop6: for (const _loop6Key of R.keys(_loop6Source)) {
                c.tick();
                $.j = R.copy(_loop6Source[_loop6Key]);
                if (R.bool(R.eq($.gamestate, 50))) {
                  $[R.str((R.str("num") + R.str($.j)))] = 0;
                } else {
                  $[R.str((R.str("num") + R.str($.j)))] = R.copy((R.bool((R.lookup(R.lookup($.radar, $.i, true), $.j) != null)) ? R.at(R.at($.radar, $.i), $.j) : 0));
                }
              }
              if (R.bool($.num0)) {
                R.child(R.slot($, "pnum"), $.i).value = ("<span class=\"yellow b\">" + R.str($.num0) + "</span>");
              } else {
                R.child(R.slot($, "pnum"), $.i).value = "<span class=\"yellow b\">-</span>";
              }
              const _loop7Source = $.npctplist;
              _loop7: for (const _loop7Key of R.keys(_loop7Source)) {
                c.tick();
                $.j = R.copy(_loop7Source[_loop7Key]);
                if (R.bool($[R.str((R.str("num") + R.str($.j)))])) {
                  R.child(R.slot($, R.str((R.str((R.str("npc") + R.str($.j))) + R.str("num")))), $.i).value = ("<span class=\"yellow b\">" + R.str($[R.str((R.str("num") + R.str($.j)))]) + "</span>");
                } else {
                  R.child(R.slot($, R.str((R.str((R.str("npc") + R.str($.j))) + R.str("num")))), $.i).value = "<span class=\"yellow b\">-</span>";
                }
              }
            } else if (R.bool((R.cmp($.m, 2) >= 0))) {
              $.num0 = R.copy((R.bool((R.lookup(R.lookup($.radar, $.i, true), 0) != null)) ? R.at(R.at($.radar, $.i), 0) : 0));
              const _loop8Source = $.npctplist;
              _loop8: for (const _loop8Key of R.keys(_loop8Source)) {
                c.tick();
                $.j = R.copy(_loop8Source[_loop8Key]);
                if (R.bool(R.eq($.gamestate, 50))) {
                  $[R.str((R.str("num") + R.str($.j)))] = 0;
                } else {
                  $[R.str((R.str("num") + R.str($.j)))] = R.copy((R.bool((R.lookup(R.lookup($.radar, $.i, true), $.j) != null)) ? R.at(R.at($.radar, $.i), $.j) : 0));
                }
              }
              if (R.bool(R.eq($.m, 2))) {
                if (R.bool($.num0)) {
                  R.child(R.slot($, "pnum"), $.i).value = R.copy($.num0);
                } else {
                  R.child(R.slot($, "pnum"), $.i).value = "-";
                }
              } else {
                R.child(R.slot($, "pnum"), $.i).value = "？";
              }
              const _loop9Source = $.npctplist;
              _loop9: for (const _loop9Key of R.keys(_loop9Source)) {
                c.tick();
                $.j = R.copy(_loop9Source[_loop9Key]);
                if (R.bool($[R.str((R.str("num") + R.str($.j)))])) {
                  R.child(R.slot($, R.str((R.str((R.str("npc") + R.str($.j))) + R.str("num")))), $.i).value = R.copy($[R.str((R.str("num") + R.str($.j)))]);
                } else {
                  R.child(R.slot($, R.str((R.str((R.str("npc") + R.str($.j))) + R.str("num")))), $.i).value = "-";
                }
              }
            } else {
              R.child(R.slot($, "pnum"), $.i).value = "？";
              const _loop10Source = $.npctplist;
              _loop10: for (const _loop10Key of R.keys(_loop10Source)) {
                c.tick();
                $.j = R.copy(_loop10Source[_loop10Key]);
                R.child(R.slot($, R.str((R.str((R.str("npc") + R.str($.j))) + R.str("num")))), $.i).value = "？";
              }
            }
          } else {
            R.child(R.slot($, "pnum"), $.i).value = "<span class=\"red b\">×</span>";
            const _loop11Source = $.npctplist;
            _loop11: for (const _loop11Key of R.keys(_loop11Source)) {
              c.tick();
              $.j = R.copy(_loop11Source[_loop11Key]);
              R.child(R.slot($, R.str((R.str((R.str("npc") + R.str($.j))) + R.str("num")))), $.i).value = "<span class=\"red b\">×</span>";
            }
          }
          R.modify(R.slot($, "radarscreen"), ".", ("<td class=b3><div class=nttx>" + R.str(R.at($.pnum, $.i)) + "</div></td>"));
          const _loop12Source = $.npctplist;
          _loop12: for (const _loop12Key of R.keys(_loop12Source)) {
            c.tick();
            $.j = R.copy(_loop12Source[_loop12Key]);
            R.modify(R.slot($, "radarscreen"), ".", ("<td class=b3><div class=nttx>" + R.str(R.at($[R.str((R.str((R.str("npc") + R.str($.j))) + R.str("num")))], $.i)) + "</div></td>"));
          }
          R.modify(R.slot($, "radarscreen"), ".", "</tr>");
        }
        R.modify(R.slot($, "radarscreen"), ".", "</tbody></table>");
        R.modify(R.slot($, "log"), ".", "⟪022503⟫<br><span class=\"yellow\">⟪022500⟫</span>⟪022501⟫<br><span class=\"red b\">×</span>⟪022502⟫<br><br>");
        c.include(c.f.template("radarcmd"), $, false, false);
        $.cmd = R.copy(c.f.ob_get_contents());
        c.f.ob_clean();
        $.main = "radar";
      }
      return true;
      return null;
    } finally { R.release($); }
  });
  c.declare("divining", function rule_divining(..._args) {
    const $ = R.bindArgs(R.scope(), _args, []);
    try {
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      $.dice = R.copy(c.f.rand(0, 99));
      if (R.bool((R.cmp($.dice, 20) < 0))) {
        $.up = 5;
        ((_items13) => {
          $.uphp = R.copy(R.at(_items13, 0));
          $.upatt = R.copy(R.at(_items13, 1));
          $.updef = R.copy(R.at(_items13, 2));
          return _items13;
        })(R.copy(c.f.explode(",", c.f.divining1($.up))));
        R.modify(R.slot($, "log"), ".", ("⟪022504⟫<BR><span class=\"yellow b\">⟪022505⟫+" + R.str($.uphp) + " ⟪022506⟫+" + R.str($.upatt) + " ⟪022507⟫+" + R.str($.updef) + "</span><BR>"));
      } else if (R.bool((R.cmp($.dice, 40) < 0))) {
        $.up = 3;
        ((_items14) => {
          $.uphp = R.copy(R.at(_items14, 0));
          $.upatt = R.copy(R.at(_items14, 1));
          $.updef = R.copy(R.at(_items14, 2));
          return _items14;
        })(R.copy(c.f.explode(",", c.f.divining1($.up))));
        R.modify(R.slot($, "log"), ".", ("⟪022508⟫<BR><span class=\"yellow b\">⟪022505⟫+" + R.str($.uphp) + " ⟪022506⟫+" + R.str($.upatt) + " ⟪022507⟫+" + R.str($.updef) + "</span><BR>"));
      } else if (R.bool((R.cmp($.dice, 60) < 0))) {
        $.up = 1;
        ((_items15) => {
          $.uphp = R.copy(R.at(_items15, 0));
          $.upatt = R.copy(R.at(_items15, 1));
          $.updef = R.copy(R.at(_items15, 2));
          return _items15;
        })(R.copy(c.f.explode(",", c.f.divining1($.up))));
        R.modify(R.slot($, "log"), ".", ("⟪022509⟫<BR><span class=\"yellow b\">⟪022505⟫+" + R.str($.uphp) + " ⟪022506⟫+" + R.str($.upatt) + " ⟪022507⟫+" + R.str($.updef) + "</span><BR>"));
      } else if (R.bool((R.cmp($.dice, 80) < 0))) {
        $.up = 1;
        ((_items16) => {
          $.uphp = R.copy(R.at(_items16, 0));
          $.upatt = R.copy(R.at(_items16, 1));
          $.updef = R.copy(R.at(_items16, 2));
          return _items16;
        })(R.copy(c.f.explode(",", c.f.divining2($.up))));
        R.modify(R.slot($, "log"), ".", ("⟪022510⟫<BR><span class=\"red b\">⟪022505⟫-" + R.str($.uphp) + " ⟪022506⟫-" + R.str($.upatt) + " ⟪022507⟫-" + R.str($.updef) + "</span><BR>"));
      } else {
        $.up = 3;
        ((_items17) => {
          $.uphp = R.copy(R.at(_items17, 0));
          $.upatt = R.copy(R.at(_items17, 1));
          $.updef = R.copy(R.at(_items17, 2));
          return _items17;
        })(R.copy(c.f.explode(",", c.f.divining2($.up))));
        R.modify(R.slot($, "log"), ".", ("⟪022511⟫<BR><span class=\"red b\">⟪022505⟫-" + R.str($.uphp) + " ⟪022506⟫-" + R.str($.upatt) + " ⟪022507⟫-" + R.str($.updef) + "</span><BR>"));
      }
      return null;
      return null;
    } finally { R.release($); }
  });
  c.declare("divining1", function rule_divining1(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["u"]);
    try {
      R.alias(R.slot($, "hp"), R.slot(c.globals, "hp"));
      R.alias(R.slot($, "mhp"), R.slot(c.globals, "mhp"));
      R.alias(R.slot($, "att"), R.slot(c.globals, "att"));
      R.alias(R.slot($, "def"), R.slot(c.globals, "def"));
      $.uphp = R.copy(c.f.rand(0, $.u));
      $.upatt = R.copy(c.f.rand(0, $.u));
      $.updef = R.copy(c.f.rand(0, $.u));
      R.modify(R.slot($, "hp"), "+", $.uphp);
      R.modify(R.slot($, "mhp"), "+", $.uphp);
      R.modify(R.slot($, "att"), "+", $.upatt);
      R.modify(R.slot($, "def"), "+", $.updef);
      return (R.str($.uphp) + "," + R.str($.upatt) + "," + R.str($.updef));
      return null;
    } finally { R.release($); }
  });
  c.declare("divining2", function rule_divining2(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["u"]);
    try {
      R.alias(R.slot($, "hp"), R.slot(c.globals, "hp"));
      R.alias(R.slot($, "mhp"), R.slot(c.globals, "mhp"));
      R.alias(R.slot($, "att"), R.slot(c.globals, "att"));
      R.alias(R.slot($, "def"), R.slot(c.globals, "def"));
      $.uphp = R.copy(c.f.rand(0, $.u));
      $.upatt = R.copy(c.f.rand(0, $.u));
      $.updef = R.copy(c.f.rand(0, $.u));
      if (R.bool((R.cmp((R.num($.hp) - R.num($.uphp)), 0) <= 0))) {
        $.uphp = (R.num($.hp) - R.num(1));
        if (R.bool((R.cmp($.uphp, 0) < 0))) {
          $.uphp = 0;
        }
      }
      R.modify(R.slot($, "hp"), "-", $.uphp);
      R.modify(R.slot($, "mhp"), "-", $.uphp);
      R.modify(R.slot($, "att"), "-", $.upatt);
      R.modify(R.slot($, "def"), "-", $.updef);
      return (R.str($.uphp) + "," + R.str($.upatt) + "," + R.str($.updef));
      return null;
    } finally { R.release($); }
  });
  c.declare("deathnote", function rule_deathnote(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["sfn","itmd","dnname","dndeath","dngender","dnicon"]);
    if (_args.length <= 1) $.itmd = 0;
    if (_args.length <= 2) $.dnname = "";
    if (_args.length <= 3) $.dndeath = "";
    if (_args.length <= 4) $.dngender = "m";
    if (_args.length <= 5) $.dnicon = 1;
    try {
      R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
      R.alias(R.slot($, "tablepre"), R.slot(c.globals, "tablepre"));
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      R.alias(R.slot($, "killnum"), R.slot(c.globals, "killnum"));
      R.alias(R.slot($, "mode"), R.slot(c.globals, "mode"));
      R.alias(R.slot($, "achievement"), R.slot(c.globals, "achievement"));
      R.alias(R.slot($, "pdata"), R.slot(c.globals, "pdata"));
      R.alias(R.slot($, R.str((R.str("itm") + R.str($.itmd)))), R.slot(c.globals, R.str((R.str("itm") + R.str($.itmd)))));
      R.alias(R.slot($, R.str((R.str("itms") + R.str($.itmd)))), R.slot(c.globals, R.str((R.str("itms") + R.str($.itmd)))));
      R.alias(R.slot($, R.str((R.str("itmk") + R.str($.itmd)))), R.slot(c.globals, R.str((R.str("itmk") + R.str($.itmd)))));
      R.alias(R.slot($, R.str((R.str("itme") + R.str($.itmd)))), R.slot(c.globals, R.str((R.str("itme") + R.str($.itmd)))));
      R.alias(R.slot($, R.str((R.str("itmsk") + R.str($.itmd)))), R.slot(c.globals, R.str((R.str("itmsk") + R.str($.itmd)))));
      R.alias(R.slot($, R.str((R.str("itmpara") + R.str($.itmd)))), R.slot(c.globals, R.str((R.str("itmpara") + R.str($.itmd)))));
      R.alias(R.slot($, "dn"), R.slot($, R.str((R.str("itm") + R.str($.itmd)))));
      R.alias(R.slot($, "dnk"), R.slot($, R.str((R.str("itmk") + R.str($.itmd)))));
      R.alias(R.slot($, "dne"), R.slot($, R.str((R.str("itme") + R.str($.itmd)))));
      R.alias(R.slot($, "dns"), R.slot($, R.str((R.str("itms") + R.str($.itmd)))));
      R.alias(R.slot($, "dnsk"), R.slot($, R.str((R.str("itmsk") + R.str($.itmd)))));
      R.alias(R.slot($, "dnpara"), R.slot($, R.str((R.str("itmpara") + R.str($.itmd)))));
      $.mode = "command";
      if (R.bool((R.bool(!R.eq($.dn, "⟦i00091⟧")) && R.bool(!R.eq($.dn, "⟦i02672⟧"))))) {
        R.modify(R.slot($, "log"), ".", "⟪022512⟫<br>");
        return null;
      } else if (R.bool((R.cmp($.dns, 0) <= 0))) {
        $.dn = R.copy(($.dnk = R.copy(($.dnsk = R.copy(($.dnpara = ""))))));
        $.dne = R.copy(($.dns = 0));
        R.modify(R.slot($, "log"), ".", "⟪022513⟫<br>");
        return null;
      }
      if (R.bool(!R.bool($.dnname))) {
        return null;
      }
      if (R.bool((R.bool(R.eq($.dnname, $.sfn)) && R.bool(!R.eq($.dn, "⟦i02672⟧"))))) {
        R.modify(R.slot($, "log"), ".", "⟪022514⟫<br>");
        return null;
      }
      if (R.bool(!R.bool($.dndeath))) {
        $.dndeath = "⟪022515⟫";
      }
      if (R.bool(R.eq($.dn, "⟦i02672⟧"))) {
        $.dndeath = "⟪022516⟫";
      }
      if (R.bool(!R.eq($.dn, "⟦i02672⟧"))) {
        $.result = R.copy($.db.query(("SELECT * FROM " + R.str($.tablepre) + "players WHERE name='" + R.str($.dnname) + "' AND type = 0")));
      } else {
        $.result = R.copy($.db.query(("SELECT * FROM " + R.str($.tablepre) + "players WHERE name='" + R.str($.sfn) + "' AND type = 0")));
      }
      if (R.bool(!R.bool($.db.num_rows($.result)))) {
        R.modify(R.slot($, "log"), ".", "⟪021727⟫■DeathNote■⟪022518⟫<br>⟪022517⟫<br>");
      } else {
        $.edata = R.copy($.db.fetch_array($.result));
        if (R.bool((R.bool((R.bool(!R.eq($.dngender, R.at($.edata, "gd"))) || R.bool(!R.eq($.dnicon, R.at($.edata, "icon"))))) && R.bool(!R.eq($.dn, "⟦i02672⟧"))))) {
          R.modify(R.slot($, "log"), ".", "⟪021727⟫■DeathNote■⟪022518⟫<br>⟪022517⟫<br>");
        } else {
          if (R.bool(!R.eq($.dn, "⟦i02672⟧"))) {
            R.modify(R.slot($,"log"),".",event("noteWrite",{name:'<span class="yellow b">'+R.str($.dnname)+'</span>'})+"<br>");
            R.modify(R.slot($, "log"), ".", ("<span class=\"yellow b\">" + R.str($.dnname) + "</span>⟪022520⟫"));
            R.child(R.slot($, "pdata"), "wep_name").value = R.copy($.dndeath);
            c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/state.func.php")), $, true, false);
            c.f.pre_kill_events(R.slot($, "pdata"), R.slot($, "edata"), 1, "dn");
            c.f.final_kill_events(R.slot($, "pdata"), R.slot($, "edata"), 1);
            c.f.player_save($.edata);
          } else {
            R.modify(R.slot($,"log"),".",event("noteWrite",{name:'<span class="yellow b">'+R.str($.dnname)+'</span>'})+"<br>");
            R.modify(R.slot($, "log"), ".", "⟪022522⟫<br>⟪022521⟫<br>");
            R.modify(R.slot($, "log"), ".", "<span class='lime'>⟪022523⟫<br></span>");
            c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/state.func.php")), $, true, false);
            c.f.death("fake_dn", "", 0, $.dndeath);
            R.increment(R.slot($, "killnum"), 1, true);
          }
        }
      }
      R.increment(R.slot($, "dns"), -1, true);
      if (R.bool((R.cmp($.dns, 0) <= 0))) {
        R.modify(R.slot($, "log"), ".", "■DeathNote■⟪022524⟫<br>");
        $.dn = R.copy(($.dnk = R.copy(($.dnsk = R.copy(($.dnpara = ""))))));
        $.dne = R.copy(($.dns = 0));
      }
      return null;
      return null;
    } finally { R.release($); }
  });
  c.declare("qianghua", function rule_qianghua(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["itmn"]);
    if (_args.length <= 0) $.itmn = 0;
    try {
      R.alias(R.slot($, "mode"), R.slot(c.globals, "mode"));
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      R.alias(R.slot($, "nosta"), R.slot(c.globals, "nosta"));
      R.alias(R.slot($, "name"), R.slot(c.globals, "name"));
      R.alias(R.slot($, "nick"), R.slot(c.globals, "nick"));
      R.alias(R.slot($, "club"), R.slot(c.globals, "club"));
      R.alias(R.slot($, "itmp"), R.slot(c.globals, "itmp"));
      R.alias(R.slot($, R.str((R.str("itm") + R.str($.itmp)))), R.slot(c.globals, R.str((R.str("itm") + R.str($.itmp)))));
      R.alias(R.slot($, R.str((R.str("itms") + R.str($.itmp)))), R.slot(c.globals, R.str((R.str("itms") + R.str($.itmp)))));
      R.alias(R.slot($, R.str((R.str("itmk") + R.str($.itmp)))), R.slot(c.globals, R.str((R.str("itmk") + R.str($.itmp)))));
      R.alias(R.slot($, R.str((R.str("itme") + R.str($.itmp)))), R.slot(c.globals, R.str((R.str("itme") + R.str($.itmp)))));
      R.alias(R.slot($, R.str((R.str("itmsk") + R.str($.itmp)))), R.slot(c.globals, R.str((R.str("itmsk") + R.str($.itmp)))));
      R.alias(R.slot($, R.str((R.str("itmpara") + R.str($.itmp)))), R.slot(c.globals, R.str((R.str("itmpara") + R.str($.itmp)))));
      R.alias(R.slot($, "baoshi"), R.slot($, R.str((R.str("itm") + R.str($.itmp)))));
      R.alias(R.slot($, "baoshie"), R.slot($, R.str((R.str("itme") + R.str($.itmp)))));
      R.alias(R.slot($, "baoshis"), R.slot($, R.str((R.str("itms") + R.str($.itmp)))));
      R.alias(R.slot($, "baoshik"), R.slot($, R.str((R.str("itmk") + R.str($.itmp)))));
      R.alias(R.slot($, "baoshisk"), R.slot($, R.str((R.str("itmsk") + R.str($.itmp)))));
      R.alias(R.slot($, "baoshipara"), R.slot($, R.str((R.str("itmpara") + R.str($.itmp)))));
      if (R.bool((R.bool((R.cmp($.itmn, 1) < 0)) || R.bool((R.cmp($.itmn, 6) > 0))))) {
        R.modify(R.slot($, "log"), ".", "⟪019237⟫");
        $.mode = "command";
        return null;
      }
      R.alias(R.slot($, R.str((R.str("itm") + R.str($.itmn)))), R.slot(c.globals, R.str((R.str("itm") + R.str($.itmn)))));
      R.alias(R.slot($, R.str((R.str("itme") + R.str($.itmn)))), R.slot(c.globals, R.str((R.str("itme") + R.str($.itmn)))));
      R.alias(R.slot($, R.str((R.str("itms") + R.str($.itmn)))), R.slot(c.globals, R.str((R.str("itms") + R.str($.itmn)))));
      R.alias(R.slot($, R.str((R.str("itmk") + R.str($.itmn)))), R.slot(c.globals, R.str((R.str("itmk") + R.str($.itmn)))));
      R.alias(R.slot($, R.str((R.str("itmsk") + R.str($.itmn)))), R.slot(c.globals, R.str((R.str("itmsk") + R.str($.itmn)))));
      R.alias(R.slot($, R.str((R.str("itmpara") + R.str($.itmn)))), R.slot(c.globals, R.str((R.str("itmpara") + R.str($.itmn)))));
      R.alias(R.slot($, "itm"), R.slot($, R.str((R.str("itm") + R.str($.itmn)))));
      R.alias(R.slot($, "itme"), R.slot($, R.str((R.str("itme") + R.str($.itmn)))));
      R.alias(R.slot($, "itms"), R.slot($, R.str((R.str("itms") + R.str($.itmn)))));
      R.alias(R.slot($, "itmk"), R.slot($, R.str((R.str("itmk") + R.str($.itmn)))));
      R.alias(R.slot($, "itmsk"), R.slot($, R.str((R.str("itmsk") + R.str($.itmn)))));
      R.alias(R.slot($, "itmpara"), R.slot($, R.str((R.str("itmpara") + R.str($.itmn)))));
      if (R.bool((R.bool((R.cmp($.baoshis, 0) <= 0)) || R.bool((R.bool(!R.eq($.baoshi, "⟦i02021⟧")) && R.bool(!R.eq($.baoshi, "⟦i02020⟧"))))))) {
        R.modify(R.slot($, "log"), ".", "⟪022525⟫<br>");
        $.mode = "command";
        return null;
      }
      if (R.bool((R.bool(!R.bool($.itms)) || R.bool(R.eq(c.f.strpos($.itmsk, "Z"), false, true))))) {
        R.modify(R.slot($, "log"), ".", "⟪022526⟫<br>");
        $.mode = "command";
        return null;
      }
      if (R.bool(R.eq($.club, 21))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"yellow\">⟪022190⟫</span><br>");
        R.modify(R.slot($, "log"), ".", "<span class=\"glitchb\">\n\t\t⟪022236⟫<br>\n\t\t⟪022237⟫<br>\n\t\t⟪022238⟫\n\t\t⟪022527⟫<br>”</span><br>");
        R.modify(R.slot($, "log"), ".", "<span class=\"yellow\">⟪022240⟫</span><br>");
        $.mode = "command";
        return null;
      }
      $.o_itm = R.copy($.itm);
      if (R.bool(!R.bool(c.f.preg_match("/\\[\\+[0-9]\\]/", $.itm)))) {
        $.itm = (R.str($[R.str((R.str("itm") + R.str($.itmn)))]) + R.str("[+0]"));
        $.flag = true;
        $.zitmlv = 0;
      } else {
        c.f.preg_match("/\\[\\+([0-9])\\]/", $.itm, R.slot($, "zitmlv"));
        $.zitmlv = R.copy(R.at($.zitmlv, 1));
        if (R.bool((R.bool((R.cmp($.zitmlv, 4) >= 0)) && R.bool(!R.eq($.baoshi, "⟦i02021⟧"))))) {
          R.modify(R.slot($, "log"), ".", "⟪022528⟫[+4]⟪022529⟫!DA☆ZE<br>");
          $.mode = "command";
          return null;
        } else {
          if (R.bool((R.bool(R.eq($.zitmlv, 3)) && R.bool(R.eq($.baoshi, "⟦i02020⟧"))))) {
            if (R.bool((R.cmp($.baoshis, 2) < 0))) {
              R.modify(R.slot($, "log"), ".", "⟪022530⟫2⟪022531⟫[+4]⟪022529⟫!DA☆ZE<br>");
              $.mode = "command";
              return null;
            } else if (R.bool(R.eq($.baoshis, 2))) {
              R.increment(R.slot($, "baoshis"), -1, true);
              $.dice = R.copy(c.f.rand(1, 30));
            } else {
              R.modify(R.slot($, "baoshis"), "-", 2);
              $.dice = 1;
            }
          } else if (R.bool((R.cmp($.zitmlv, 4) >= 0))) {
            $.dice = R.copy(c.f.rand(1, (R.num(10) * R.num((R.num($.zitmlv) - R.num(2))))));
          } else {
            $.dice = 1;
          }
          if (R.bool((R.cmp($.dice, 10) <= 0))) {
            $.flag = true;
          } else {
            $.flag = false;
          }
        }
      }
      c.f.addnews($.now, "newwep2", $.name, $.baoshi, $.o_itm, $.nick);
      if (R.bool($.flag)) {
        if (R.bool((R.cmp(c.objects.width($.o_itm), 30) >= 0))) {
          R.modify(R.slot($, "log"), ".", "<span class=\"yellow\">⟪022532⟫</span><br>");
          R.modify(R.slot($, "log"), ".", "<span class=\"glitch1\">⟪022533⟫<br>⟪022534⟫</span><br>");
          $.itm = "⟦i02677⟧";
          R.modify(R.slot($, "log"), ".", "<span class=\"yellow\">⟪022535⟫<br>⟪022536⟫</span><br>");
          R.modify(R.slot($, "log"), ".", "<span class=\"glitch1\">⟪022537⟫</span><br>");
        }
        R.modify(R.slot($, "log"), ".", "<span class=\"yellow\">⟪022538⟫</span><br>");
        $.nzitmlv = R.add($.zitmlv, 1);
        $.itm = R.copy(c.f.str_replace((R.str((R.str("[+") + R.str($.zitmlv))) + R.str("]")), (R.str((R.str("[+") + R.str($.nzitmlv))) + R.str("]")), $.itm));
        $.enhanced = R.copy(c.f.round((R.num($.itme) * R.num(R.add(1.5, (R.num(0.1) * R.num($.zitmlv)))))));
        $.itme = R.copy((R.bool(R.eq($.club, 24)) ? R.add($.itme, c.f.diceroll(c.f.max(0, R.int((R.num($.enhanced) - R.num($.itme)))))) : $.enhanced));
      } else {
        $.itm = "⟦i02678⟧";
        $.itme = 1;
        $.itms = 1;
        $.itmk = "X";
        $.itmsk = "";
        R.modify(R.slot($, "log"), ".", ("<span class=\"yellow\">⟪022539⟫" + R.str($.itm) + "』</span><br>"));
      }
      c.f.ai93_trigger(2);
      R.increment(R.slot($, "baoshis"), -1, true);
      if (R.bool((R.cmp($.baoshis, 0) <= 0))) {
        R.modify(R.slot($, "log"), ".", ("<span class=\"red\">" + R.str($.baoshi) + "</span> ⟪021479⟫<br>"));
        $.baoshi = R.copy(($.baoshik = R.copy(($.baoshisk = R.copy(($.baoshipara = ""))))));
        $.baoshie = R.copy(($.baoshis = 0));
      }
      $.mode = "command";
      return null;
      return null;
    } finally { R.release($); }
  });
  c.declare("nametag", function rule_nametag(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["item"]);
    try {
      R.alias(R.slot($, "rename"), R.slot(c.globals, "rename"));
      R.alias(R.slot($, "ntitm"), R.slot(c.globals, "ntitm"));
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      R.alias(R.slot($, "now"), R.slot(c.globals, "now"));
      R.alias(R.slot($, "command"), R.slot(c.globals, "command"));
      R.alias(R.slot($, "mode"), R.slot(c.globals, "mode"));
      R.alias(R.slot($, "nosta"), R.slot(c.globals, "nosta"));
      R.alias(R.slot($, R.str((R.str("itm") + R.str($.ntitm)))), R.slot(c.globals, R.str((R.str("itm") + R.str($.ntitm)))));
      R.alias(R.slot($, R.str((R.str("itms") + R.str($.ntitm)))), R.slot(c.globals, R.str((R.str("itms") + R.str($.ntitm)))));
      R.alias(R.slot($, R.str((R.str("itmk") + R.str($.ntitm)))), R.slot(c.globals, R.str((R.str("itmk") + R.str($.ntitm)))));
      R.alias(R.slot($, R.str((R.str("itme") + R.str($.ntitm)))), R.slot(c.globals, R.str((R.str("itme") + R.str($.ntitm)))));
      R.alias(R.slot($, R.str((R.str("itmsk") + R.str($.ntitm)))), R.slot(c.globals, R.str((R.str("itmsk") + R.str($.ntitm)))));
      R.alias(R.slot($, R.str((R.str("itmpara") + R.str($.ntitm)))), R.slot(c.globals, R.str((R.str("itmpara") + R.str($.ntitm)))));
      if (R.bool((R.bool((R.bool(!R.eq($[R.str((R.str("itm") + R.str($.ntitm)))], "⟦i02044⟧")) || R.bool(!R.eq($[R.str((R.str("itmk") + R.str($.ntitm)))], "Y")))) || R.bool(!R.bool($[R.str((R.str("itms") + R.str($.ntitm)))]))))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"yellow\">⟪022513⟫</span><br>");
        $.mode = "command";
        return null;
      }
      if (R.bool(R.eq($.item, (R.str("itm") + R.str($.ntitm))))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"yellow\">⟪022540⟫</span><br>");
        $.mode = "command";
        return null;
      }
      if (R.bool(R.eq(c.f.strpos($.item, "itm"), 0, true))) {
        $.i = R.copy(c.f.str_replace("itm", "", $.item));
        R.alias(R.slot($, R.str((R.str("itm") + R.str($.i)))), R.slot(c.globals, R.str((R.str("itm") + R.str($.i)))));
        R.alias(R.slot($, R.str((R.str("itms") + R.str($.i)))), R.slot(c.globals, R.str((R.str("itms") + R.str($.i)))));
        R.alias(R.slot($, R.str((R.str("itmk") + R.str($.i)))), R.slot(c.globals, R.str((R.str("itmk") + R.str($.i)))));
        R.alias(R.slot($, R.str((R.str("itme") + R.str($.i)))), R.slot(c.globals, R.str((R.str("itme") + R.str($.i)))));
        R.alias(R.slot($, R.str((R.str("itmsk") + R.str($.i)))), R.slot(c.globals, R.str((R.str("itmsk") + R.str($.i)))));
        R.alias(R.slot($, R.str((R.str("itmpara") + R.str($.i)))), R.slot(c.globals, R.str((R.str("itmpara") + R.str($.i)))));
        R.alias(R.slot($, "rn"), R.slot($, R.str((R.str("itm") + R.str($.i)))));
        R.alias(R.slot($, "rnk"), R.slot($, R.str((R.str("itmk") + R.str($.i)))));
        R.alias(R.slot($, "rne"), R.slot($, R.str((R.str("itme") + R.str($.i)))));
        R.alias(R.slot($, "rns"), R.slot($, R.str((R.str("itms") + R.str($.i)))));
        R.alias(R.slot($, "rnsk"), R.slot($, R.str((R.str("itmsk") + R.str($.i)))));
        R.alias(R.slot($, "rnpara"), R.slot($, R.str((R.str("itmpara") + R.str($.i)))));
      } else {
        R.alias(R.slot($, R.str($.item)), R.slot(c.globals, R.str($.item)));
        R.alias(R.slot($, R.str((R.str($.item) + R.str("k")))), R.slot(c.globals, R.str((R.str($.item) + R.str("k")))));
        R.alias(R.slot($, R.str((R.str($.item) + R.str("e")))), R.slot(c.globals, R.str((R.str($.item) + R.str("e")))));
        R.alias(R.slot($, R.str((R.str($.item) + R.str("s")))), R.slot(c.globals, R.str((R.str($.item) + R.str("s")))));
        R.alias(R.slot($, R.str((R.str($.item) + R.str("sk")))), R.slot(c.globals, R.str((R.str($.item) + R.str("sk")))));
        R.alias(R.slot($, R.str((R.str($.item) + R.str("para")))), R.slot(c.globals, R.str((R.str($.item) + R.str("para")))));
        R.alias(R.slot($, "rn"), R.slot($, R.str($.item)));
        R.alias(R.slot($, "rnk"), R.slot($, R.str((R.str($.item) + R.str("k")))));
        R.alias(R.slot($, "rne"), R.slot($, R.str((R.str($.item) + R.str("e")))));
        R.alias(R.slot($, "rns"), R.slot($, R.str((R.str($.item) + R.str("s")))));
        R.alias(R.slot($, "rnsk"), R.slot($, R.str((R.str($.item) + R.str("sk")))));
        R.alias(R.slot($, "rnpara"), R.slot($, R.str((R.str($.item) + R.str("para")))));
      }
      if (R.bool((R.bool(!R.bool($.rns)) || R.bool(!R.bool($.rne))))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"yellow\">⟪022541⟫</span><br>");
        $.mode = "command";
        return null;
      }
      if (R.bool((R.bool(R.eq(c.f.strpos($.rnk, "Y"), 0, true)) || R.bool(R.eq(c.f.strpos($.rnk, "Z"), 0, true))))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"yellow\">⟪022542⟫</span><br>");
        $.mode = "command";
        return null;
      }
      if (R.bool(!R.bool($.rename))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"yellow\">⟪022543⟫</span><br>");
        $.mode = "command";
        return null;
      }
      $.mark = "⟦m00008⟧";
      $.rn0 = R.copy($.rn);
      $.rn = (R.str((R.str($.mark) + R.str($.rename))) + R.str($.mark));
      R.modify(R.slot($, "rnsk"), ".", "🔰");
      $.rnsk = R.copy(c.f.str_replace("Z", "x", $.rnsk));
      R.modify(R.slot($, "log"), ".", (R.str($.rn0) + "⟪022544⟫<span class=\"yellow\">" + R.str($.rn) + "</span>⟪022545⟫<br>"));
      if (R.bool(!R.eq($[R.str((R.str("itms") + R.str($.ntitm)))], $.nosta))) {
        R.increment(R.slot($, R.str((R.str("itms") + R.str($.ntitm)))), -1, true);
        if (R.bool((R.cmp($[R.str((R.str("itms") + R.str($.ntitm)))], 0) <= 0))) {
          R.modify(R.slot($, "log"), ".", ("<span class=\"yellow\">" + R.str($[R.str((R.str("itm") + R.str($.ntitm)))]) + "⟪022016⟫</span><br>"));
          $[R.str((R.str("itm") + R.str($.ntitm)))] = R.copy(($[R.str((R.str("itmk") + R.str($.ntitm)))] = R.copy(($[R.str((R.str("itmsk") + R.str($.ntitm)))] = R.copy(($[R.str((R.str("itmpara") + R.str($.ntitm)))] = ""))))));
          $[R.str((R.str("itms") + R.str($.ntitm)))] = R.copy(($[R.str((R.str("itme") + R.str($.ntitm)))] = 0));
        }
      }
      $.mode = "command";
      return null;
      return null;
    } finally { R.release($); }
  });
  c.declare("supernametag", function rule_supernametag(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["item"]);
    try {
      R.alias(R.slot($, "rename"), R.slot(c.globals, "rename"));
      R.alias(R.slot($, "ntitm"), R.slot(c.globals, "ntitm"));
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      R.alias(R.slot($, "now"), R.slot(c.globals, "now"));
      R.alias(R.slot($, "command"), R.slot(c.globals, "command"));
      R.alias(R.slot($, "mode"), R.slot(c.globals, "mode"));
      R.alias(R.slot($, "nosta"), R.slot(c.globals, "nosta"));
      R.alias(R.slot($, R.str((R.str("itm") + R.str($.ntitm)))), R.slot(c.globals, R.str((R.str("itm") + R.str($.ntitm)))));
      R.alias(R.slot($, R.str((R.str("itms") + R.str($.ntitm)))), R.slot(c.globals, R.str((R.str("itms") + R.str($.ntitm)))));
      R.alias(R.slot($, R.str((R.str("itmk") + R.str($.ntitm)))), R.slot(c.globals, R.str((R.str("itmk") + R.str($.ntitm)))));
      R.alias(R.slot($, R.str((R.str("itme") + R.str($.ntitm)))), R.slot(c.globals, R.str((R.str("itme") + R.str($.ntitm)))));
      R.alias(R.slot($, R.str((R.str("itmsk") + R.str($.ntitm)))), R.slot(c.globals, R.str((R.str("itmsk") + R.str($.ntitm)))));
      if (R.bool((R.bool((R.bool(!R.eq($[R.str((R.str("itm") + R.str($.ntitm)))], "⟦i02180⟧")) || R.bool(!R.eq($[R.str((R.str("itmk") + R.str($.ntitm)))], "Y")))) || R.bool(!R.bool($[R.str((R.str("itms") + R.str($.ntitm)))]))))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"yellow\">⟪022513⟫</span><br>");
        $.mode = "command";
        return null;
      }
      if (R.bool(R.eq($.item, (R.str("itm") + R.str($.ntitm))))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"yellow\">⟪022540⟫</span><br>");
        $.mode = "command";
        return null;
      }
      if (R.bool(R.eq(c.f.strpos($.item, "itm"), 0, true))) {
        $.i = R.copy(c.f.str_replace("itm", "", $.item));
        R.alias(R.slot($, R.str((R.str("itm") + R.str($.i)))), R.slot(c.globals, R.str((R.str("itm") + R.str($.i)))));
        R.alias(R.slot($, R.str((R.str("itms") + R.str($.i)))), R.slot(c.globals, R.str((R.str("itms") + R.str($.i)))));
        R.alias(R.slot($, R.str((R.str("itmk") + R.str($.i)))), R.slot(c.globals, R.str((R.str("itmk") + R.str($.i)))));
        R.alias(R.slot($, R.str((R.str("itme") + R.str($.i)))), R.slot(c.globals, R.str((R.str("itme") + R.str($.i)))));
        R.alias(R.slot($, R.str((R.str("itmsk") + R.str($.i)))), R.slot(c.globals, R.str((R.str("itmsk") + R.str($.i)))));
        R.alias(R.slot($, "rn"), R.slot($, R.str((R.str("itm") + R.str($.i)))));
        R.alias(R.slot($, "rnk"), R.slot($, R.str((R.str("itmk") + R.str($.i)))));
        R.alias(R.slot($, "rne"), R.slot($, R.str((R.str("itme") + R.str($.i)))));
        R.alias(R.slot($, "rns"), R.slot($, R.str((R.str("itms") + R.str($.i)))));
        R.alias(R.slot($, "rnsk"), R.slot($, R.str((R.str("itmsk") + R.str($.i)))));
      } else {
        R.alias(R.slot($, R.str($.item)), R.slot(c.globals, R.str($.item)));
        R.alias(R.slot($, R.str((R.str($.item) + R.str("k")))), R.slot(c.globals, R.str((R.str($.item) + R.str("k")))));
        R.alias(R.slot($, R.str((R.str($.item) + R.str("e")))), R.slot(c.globals, R.str((R.str($.item) + R.str("e")))));
        R.alias(R.slot($, R.str((R.str($.item) + R.str("s")))), R.slot(c.globals, R.str((R.str($.item) + R.str("s")))));
        R.alias(R.slot($, R.str((R.str($.item) + R.str("sk")))), R.slot(c.globals, R.str((R.str($.item) + R.str("sk")))));
        R.alias(R.slot($, "rn"), R.slot($, R.str($.item)));
        R.alias(R.slot($, "rnk"), R.slot($, R.str((R.str($.item) + R.str("k")))));
        R.alias(R.slot($, "rne"), R.slot($, R.str((R.str($.item) + R.str("e")))));
        R.alias(R.slot($, "rns"), R.slot($, R.str((R.str($.item) + R.str("s")))));
        R.alias(R.slot($, "rnsk"), R.slot($, R.str((R.str($.item) + R.str("sk")))));
      }
      if (R.bool((R.bool(!R.bool($.rns)) || R.bool(!R.bool($.rne))))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"yellow\">⟪022541⟫</span><br>");
        $.mode = "command";
        return null;
      }
      if (R.bool((R.bool(R.eq(c.f.strpos($.rnk, "Y"), 0, true)) || R.bool(R.eq(c.f.strpos($.rnk, "Z"), 0, true))))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"yellow\">⟪022542⟫</span><br>");
        $.mode = "command";
        return null;
      }
      if (R.bool(!R.bool($.rename))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"yellow\">⟪022543⟫</span><br>");
        $.mode = "command";
        return null;
      }
      if (R.bool(R.eq($.rename, "⟦i02605⟧"))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"yellow\">⟪022546⟫</span><br>");
        R.modify(R.slot($, "log"), ".", "⟪022137⟫<br>⟪022135⟫<br>");
        c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/state.func.php")), $, true, false);
        R.modify(R.slot($, "log"), ".", "⟪022138⟫<br>");
        _loop18: for (($.i = 1); R.bool(((R.cmp($.i, 6) <= 0))); R.increment(R.slot($, "i"), 1, true)) {
          c.tick();
          R.alias(R.slot($, R.str((R.str("itm") + R.str($.i)))), R.slot(c.globals, R.str((R.str("itm") + R.str($.i)))));
          R.alias(R.slot($, R.str((R.str("itmk") + R.str($.i)))), R.slot(c.globals, R.str((R.str("itmk") + R.str($.i)))));
          R.alias(R.slot($, R.str((R.str("itme") + R.str($.i)))), R.slot(c.globals, R.str((R.str("itme") + R.str($.i)))));
          R.alias(R.slot($, R.str((R.str("itms") + R.str($.i)))), R.slot(c.globals, R.str((R.str("itms") + R.str($.i)))));
          R.alias(R.slot($, R.str((R.str("itmsk") + R.str($.i)))), R.slot(c.globals, R.str((R.str("itmsk") + R.str($.i)))));
          R.alias(R.slot($, "itm"), R.slot($, R.str((R.str("itm") + R.str($.i)))));
          R.alias(R.slot($, "itmk"), R.slot($, R.str((R.str("itmk") + R.str($.i)))));
          R.alias(R.slot($, "itme"), R.slot($, R.str((R.str("itme") + R.str($.i)))));
          R.alias(R.slot($, "itms"), R.slot($, R.str((R.str("itms") + R.str($.i)))));
          R.alias(R.slot($, "itmsk"), R.slot($, R.str((R.str("itmsk") + R.str($.i)))));
          if (R.bool(R.eq($.itm, "⟦i00407⟧"))) {
            $.flag = true;
          }
          $.itm = "";
          $.itmk = "";
          $.itme = 0;
          $.itms = 0;
          $.itmsk = "";
        }
        c.f.death("salv", "", 0, $.itm);
      }
      if (R.bool(R.eq($.rename, "⟦i02604⟧"))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"yellow\">⟪022546⟫</span><br>");
        R.modify(R.slot($, "log"), ".", "⟪022137⟫<br>⟪022135⟫<br>");
        c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/state.func.php")), $, true, false);
        R.modify(R.slot($, "log"), ".", "⟪022138⟫<br>");
        _loop19: for (($.i = 1); R.bool(((R.cmp($.i, 6) <= 0))); R.increment(R.slot($, "i"), 1, true)) {
          c.tick();
          R.alias(R.slot($, R.str((R.str("itm") + R.str($.i)))), R.slot(c.globals, R.str((R.str("itm") + R.str($.i)))));
          R.alias(R.slot($, R.str((R.str("itmk") + R.str($.i)))), R.slot(c.globals, R.str((R.str("itmk") + R.str($.i)))));
          R.alias(R.slot($, R.str((R.str("itme") + R.str($.i)))), R.slot(c.globals, R.str((R.str("itme") + R.str($.i)))));
          R.alias(R.slot($, R.str((R.str("itms") + R.str($.i)))), R.slot(c.globals, R.str((R.str("itms") + R.str($.i)))));
          R.alias(R.slot($, R.str((R.str("itmsk") + R.str($.i)))), R.slot(c.globals, R.str((R.str("itmsk") + R.str($.i)))));
          R.alias(R.slot($, "itm"), R.slot($, R.str((R.str("itm") + R.str($.i)))));
          R.alias(R.slot($, "itmk"), R.slot($, R.str((R.str("itmk") + R.str($.i)))));
          R.alias(R.slot($, "itme"), R.slot($, R.str((R.str("itme") + R.str($.i)))));
          R.alias(R.slot($, "itms"), R.slot($, R.str((R.str("itms") + R.str($.i)))));
          R.alias(R.slot($, "itmsk"), R.slot($, R.str((R.str("itmsk") + R.str($.i)))));
          if (R.bool(R.eq($.itm, "⟦i00407⟧"))) {
            $.flag = true;
          }
          $.itm = "";
          $.itmk = "";
          $.itme = 0;
          $.itms = 0;
          $.itmsk = "";
        }
        c.f.death("salv", "", 0, $.itm);
      }
      if (R.bool(R.eq($.rename, "⟦i02606⟧"))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"yellow\">⟪022546⟫</span><br>");
        R.modify(R.slot($, "log"), ".", "⟪022137⟫<br>⟪022135⟫<br>");
        c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/state.func.php")), $, true, false);
        R.modify(R.slot($, "log"), ".", "⟪022138⟫<br>");
        _loop20: for (($.i = 1); R.bool(((R.cmp($.i, 6) <= 0))); R.increment(R.slot($, "i"), 1, true)) {
          c.tick();
          R.alias(R.slot($, R.str((R.str("itm") + R.str($.i)))), R.slot(c.globals, R.str((R.str("itm") + R.str($.i)))));
          R.alias(R.slot($, R.str((R.str("itmk") + R.str($.i)))), R.slot(c.globals, R.str((R.str("itmk") + R.str($.i)))));
          R.alias(R.slot($, R.str((R.str("itme") + R.str($.i)))), R.slot(c.globals, R.str((R.str("itme") + R.str($.i)))));
          R.alias(R.slot($, R.str((R.str("itms") + R.str($.i)))), R.slot(c.globals, R.str((R.str("itms") + R.str($.i)))));
          R.alias(R.slot($, R.str((R.str("itmsk") + R.str($.i)))), R.slot(c.globals, R.str((R.str("itmsk") + R.str($.i)))));
          R.alias(R.slot($, "itm"), R.slot($, R.str((R.str("itm") + R.str($.i)))));
          R.alias(R.slot($, "itmk"), R.slot($, R.str((R.str("itmk") + R.str($.i)))));
          R.alias(R.slot($, "itme"), R.slot($, R.str((R.str("itme") + R.str($.i)))));
          R.alias(R.slot($, "itms"), R.slot($, R.str((R.str("itms") + R.str($.i)))));
          R.alias(R.slot($, "itmsk"), R.slot($, R.str((R.str("itmsk") + R.str($.i)))));
          if (R.bool(R.eq($.itm, "⟦i00407⟧"))) {
            $.flag = true;
          }
          $.itm = "";
          $.itmk = "";
          $.itme = 0;
          $.itms = 0;
          $.itmsk = "";
        }
        c.f.death("salv", "", 0, $.itm);
      }
      if (R.bool(R.eq($.rename, "⟦i00408⟧"))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"yellow\">⟪022546⟫</span><br>");
        R.modify(R.slot($, "log"), ".", "⟪022137⟫<br>⟪022135⟫<br>");
        c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/state.func.php")), $, true, false);
        R.modify(R.slot($, "log"), ".", "⟪022138⟫<br>");
        _loop21: for (($.i = 1); R.bool(((R.cmp($.i, 6) <= 0))); R.increment(R.slot($, "i"), 1, true)) {
          c.tick();
          R.alias(R.slot($, R.str((R.str("itm") + R.str($.i)))), R.slot(c.globals, R.str((R.str("itm") + R.str($.i)))));
          R.alias(R.slot($, R.str((R.str("itmk") + R.str($.i)))), R.slot(c.globals, R.str((R.str("itmk") + R.str($.i)))));
          R.alias(R.slot($, R.str((R.str("itme") + R.str($.i)))), R.slot(c.globals, R.str((R.str("itme") + R.str($.i)))));
          R.alias(R.slot($, R.str((R.str("itms") + R.str($.i)))), R.slot(c.globals, R.str((R.str("itms") + R.str($.i)))));
          R.alias(R.slot($, R.str((R.str("itmsk") + R.str($.i)))), R.slot(c.globals, R.str((R.str("itmsk") + R.str($.i)))));
          R.alias(R.slot($, "itm"), R.slot($, R.str((R.str("itm") + R.str($.i)))));
          R.alias(R.slot($, "itmk"), R.slot($, R.str((R.str("itmk") + R.str($.i)))));
          R.alias(R.slot($, "itme"), R.slot($, R.str((R.str("itme") + R.str($.i)))));
          R.alias(R.slot($, "itms"), R.slot($, R.str((R.str("itms") + R.str($.i)))));
          R.alias(R.slot($, "itmsk"), R.slot($, R.str((R.str("itmsk") + R.str($.i)))));
          if (R.bool(R.eq($.itm, "⟦i00407⟧"))) {
            $.flag = true;
          }
          $.itm = "";
          $.itmk = "";
          $.itme = 0;
          $.itms = 0;
          $.itmsk = "";
        }
        c.f.death("salv", "", 0, $.itm);
      }
      if (R.bool(R.eq($.rename, "⟦i00111⟧"))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"yellow\">⟪022546⟫</span><br>");
        R.modify(R.slot($, "log"), ".", "⟪022137⟫<br>⟪022135⟫<br>");
        c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/state.func.php")), $, true, false);
        R.modify(R.slot($, "log"), ".", "⟪022138⟫<br>");
        _loop22: for (($.i = 1); R.bool(((R.cmp($.i, 6) <= 0))); R.increment(R.slot($, "i"), 1, true)) {
          c.tick();
          R.alias(R.slot($, R.str((R.str("itm") + R.str($.i)))), R.slot(c.globals, R.str((R.str("itm") + R.str($.i)))));
          R.alias(R.slot($, R.str((R.str("itmk") + R.str($.i)))), R.slot(c.globals, R.str((R.str("itmk") + R.str($.i)))));
          R.alias(R.slot($, R.str((R.str("itme") + R.str($.i)))), R.slot(c.globals, R.str((R.str("itme") + R.str($.i)))));
          R.alias(R.slot($, R.str((R.str("itms") + R.str($.i)))), R.slot(c.globals, R.str((R.str("itms") + R.str($.i)))));
          R.alias(R.slot($, R.str((R.str("itmsk") + R.str($.i)))), R.slot(c.globals, R.str((R.str("itmsk") + R.str($.i)))));
          R.alias(R.slot($, "itm"), R.slot($, R.str((R.str("itm") + R.str($.i)))));
          R.alias(R.slot($, "itmk"), R.slot($, R.str((R.str("itmk") + R.str($.i)))));
          R.alias(R.slot($, "itme"), R.slot($, R.str((R.str("itme") + R.str($.i)))));
          R.alias(R.slot($, "itms"), R.slot($, R.str((R.str("itms") + R.str($.i)))));
          R.alias(R.slot($, "itmsk"), R.slot($, R.str((R.str("itmsk") + R.str($.i)))));
          if (R.bool(R.eq($.itm, "⟦i00407⟧"))) {
            $.flag = true;
          }
          $.itm = "";
          $.itmk = "";
          $.itme = 0;
          $.itms = 0;
          $.itmsk = "";
        }
        c.f.death("salv", "", 0, $.itm);
      }
      if (R.bool(R.eq($.rename, "⟦i00099⟧"))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"yellow\">⟪022547⟫</span><br>");
        R.modify(R.slot($, "log"), ".", "⟪022137⟫<br>⟪022135⟫<br>");
        c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/state.func.php")), $, true, false);
        R.modify(R.slot($, "log"), ".", "⟪022138⟫<br>");
        _loop23: for (($.i = 1); R.bool(((R.cmp($.i, 6) <= 0))); R.increment(R.slot($, "i"), 1, true)) {
          c.tick();
          R.alias(R.slot($, R.str((R.str("itm") + R.str($.i)))), R.slot(c.globals, R.str((R.str("itm") + R.str($.i)))));
          R.alias(R.slot($, R.str((R.str("itmk") + R.str($.i)))), R.slot(c.globals, R.str((R.str("itmk") + R.str($.i)))));
          R.alias(R.slot($, R.str((R.str("itme") + R.str($.i)))), R.slot(c.globals, R.str((R.str("itme") + R.str($.i)))));
          R.alias(R.slot($, R.str((R.str("itms") + R.str($.i)))), R.slot(c.globals, R.str((R.str("itms") + R.str($.i)))));
          R.alias(R.slot($, R.str((R.str("itmsk") + R.str($.i)))), R.slot(c.globals, R.str((R.str("itmsk") + R.str($.i)))));
          R.alias(R.slot($, "itm"), R.slot($, R.str((R.str("itm") + R.str($.i)))));
          R.alias(R.slot($, "itmk"), R.slot($, R.str((R.str("itmk") + R.str($.i)))));
          R.alias(R.slot($, "itme"), R.slot($, R.str((R.str("itme") + R.str($.i)))));
          R.alias(R.slot($, "itms"), R.slot($, R.str((R.str("itms") + R.str($.i)))));
          R.alias(R.slot($, "itmsk"), R.slot($, R.str((R.str("itmsk") + R.str($.i)))));
          if (R.bool(R.eq($.itm, "⟦i00407⟧"))) {
            $.flag = true;
          }
          $.itm = "";
          $.itmk = "";
          $.itme = 0;
          $.itms = 0;
          $.itmsk = "";
        }
        c.f.death("salv", "", 0, $.itm);
      }
      $.mark = "";
      $.rn0 = R.copy($.rn);
      $.rn = (R.str((R.str($.mark) + R.str($.rename))) + R.str($.mark));
      if (R.bool(!R.eq(c.f.rtrim($.rn, " "), c.f.rtrim($.rn0, " "), true))) {
        c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/showcase_award.func.php")), $, true, true);
        if (R.bool(!R.eq(c.f.showcase_item_id(c.f.rtrim($.rn, " "), $.rnk), "", true))) {
          $.para_key = R.copy((R.bool(R.eq(c.f.strpos($.item, "itm"), 0, true)) ? (R.str("itmpara") + R.str($.i)) : (R.str($.item) + R.str("para"))));
          R.alias(R.slot($, R.str($.para_key)), R.slot(c.globals, R.str($.para_key)));
          $.para = R.asArray(c.f.get_itmpara(($[R.str($.para_key)] ?? "")));
          R.child(R.slot($, "para"), "showcase_renamed").value = 1;
          $[R.str($.para_key)] = R.copy((R.bool(c.f.is_array($[R.str($.para_key)])) ? $.para : c.f.json_encode($.para, c.constant("JSON_UNESCAPED_UNICODE"))));
        }
      }
      R.modify(R.slot($, "log"), ".", (R.str($.rn0) + "⟪022544⟫<span class=\"yellow\">" + R.str($.rn) + "</span>⟪025704⟫<br>"));
      if (R.bool(!R.eq($[R.str((R.str("itms") + R.str($.ntitm)))], $.nosta))) {
        R.increment(R.slot($, R.str((R.str("itms") + R.str($.ntitm)))), -1, true);
        if (R.bool((R.cmp($[R.str((R.str("itms") + R.str($.ntitm)))], 0) <= 0))) {
          R.modify(R.slot($, "log"), ".", ("<span class=\"yellow\">" + R.str($[R.str((R.str("itm") + R.str($.ntitm)))]) + "⟪022016⟫</span><br>"));
          $[R.str((R.str("itm") + R.str($.ntitm)))] = R.copy(($[R.str((R.str("itmk") + R.str($.ntitm)))] = R.copy(($[R.str((R.str("itmsk") + R.str($.ntitm)))] = ""))));
          $[R.str((R.str("itms") + R.str($.ntitm)))] = R.copy(($[R.str((R.str("itme") + R.str($.ntitm)))] = 0));
        }
      }
      $.mode = "command";
      return null;
      return null;
    } finally { R.release($); }
  });
  c.declare("item_slip", function rule_item_slip(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["snm","data"], [1]);
    try {
      $.item_slip_hint = c.table("BUFFALO/game/item2.func","item_slip_hint");
      return null;
    } finally { R.release($); }
  });
  c.declare("itemuse_ugb", function rule_itemuse_ugb(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["pdata","itmn"], [0]);
    try {
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      R.alias(R.slot($, "mode"), R.slot(c.globals, "mode"));
      R.alias(R.slot($, "nosta"), R.slot(c.globals, "nosta"));
      R.alias(R.slot($, "wep"), R.child(R.slot($, "pdata"), "wep"));
      R.alias(R.slot($, "wepk"), R.child(R.slot($, "pdata"), "wepk"));
      R.alias(R.slot($, "wepe"), R.child(R.slot($, "pdata"), "wepe"));
      R.alias(R.slot($, "weps"), R.child(R.slot($, "pdata"), "weps"));
      R.alias(R.slot($, "wepsk"), R.child(R.slot($, "pdata"), "wepsk"));
      R.alias(R.slot($, "itm"), R.child(R.slot($, "pdata"), (R.str("itm") + R.str($.itmn))));
      R.alias(R.slot($, "itmk"), R.child(R.slot($, "pdata"), (R.str("itmk") + R.str($.itmn))));
      R.alias(R.slot($, "itme"), R.child(R.slot($, "pdata"), (R.str("itme") + R.str($.itmn))));
      R.alias(R.slot($, "itms"), R.child(R.slot($, "pdata"), (R.str("itms") + R.str($.itmn))));
      R.alias(R.slot($, "itmsk"), R.child(R.slot($, "pdata"), (R.str("itmsk") + R.str($.itmn))));
      $.swapn = R.copy(c.f.wep_b_clean_arrow_name(R.slot($, "wepk")));
      $.swapsk = R.copy(c.f.wep_b_clean_arrow_sk(R.slot($, "wepsk")));
      $.swapnum = 0;
      if (R.bool(!R.eq($.weps, $.nosta, true))) {
        $.swapnum = R.copy($.weps);
        $.weps = R.copy($.nosta);
      }
      $.wepsk_arr = R.copy(c.f.get_itmsk_array($.wepsk));
      $.itmsk_arr = R.copy(c.f.get_itmsk_array($.itmsk));
      $.arrowmax = R.copy((R.bool((R.bool(c.f.in_array("r", $.itmsk_arr)) || R.bool(c.f.in_array("r", $.wepsk_arr)))) ? R.add(2, c.f.min(c.f.floor(R.arithmetic($[R.str(R.at($.skillinfo, "B"))], "/", 200)), 4)) : 1));
      $.arrownum = R.copy(c.f.min($.arrowmax, $.itms));
      $.weps = R.copy($.arrownum);
      R.modify(R.slot($, "itms"), "-", $.arrownum);
      R.modify(R.slot($, "wepk"), ".", (R.str("|") + R.str($.itm)));
      if (R.bool(!R.bool(!R.bool($.itmsk_arr)))) {
        R.modify(R.slot($, "wepsk"), ".", (R.str((R.str("|") + R.str(c.f.implode("", $.itmsk_arr)))) + R.str("|")));
      }
      if (R.bool(!R.bool($.swapnum))) {
        R.modify(R.slot($, "log"), ".", ("⟪018136⟫<span class=\"red b\">" + R.str($.wep) + "</span>⟪022601⟫<span class=\"red b\">" + R.str($.itm) + "</span>⟪025707⟫<span class=\"red b\">" + R.str($.wep) + "</span>⟪022602⟫<span class=\"yellow b\">" + R.str($.arrownum) + "</span>⟪025703⟫<br>"));
      } else {
        R.modify(R.slot($, "log"), ".", ("⟪018136⟫<span class=\"red b\">" + R.str($.wep) + "</span>⟪022603⟫<span class=\"red b\">" + R.str($.itm) + "</span>⟪025707⟫<span class=\"red b\">" + R.str($.wep) + "</span>⟪022602⟫<span class=\"yellow b\">" + R.str($.arrownum) + "</span>⟪025703⟫<br>"));
      }
      if (R.bool((R.cmp($.itms, 0) <= 0))) {
        R.modify(R.slot($, "log"), ".", ("<span class=\"red b\">" + R.str($.itm) + "</span>⟪021479⟫<br>"));
        $.itm = R.copy(($.itmk = R.copy(($.itmsk = ""))));
        $.itme = R.copy(($.itms = 0));
      }
      if (R.bool($.swapnum)) {
        R.child(R.slot($, "pdata"), "itm0").value = R.copy((R.bool($.swapn) ? $.swapn : "⟦i03268⟧"));
        R.child(R.slot($, "pdata"), "itmk0").value = "GA";
        R.child(R.slot($, "pdata"), "itme0").value = 1;
        R.child(R.slot($, "pdata"), "itms0").value = R.copy($.swapnum);
        R.child(R.slot($, "pdata"), "itmsk0").value = R.copy($.swapsk);
        c.f.itemget();
      }
      return null;
    } finally { R.release($); }
  });
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/aievent_minion.func.php")), $, true, false);
  c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/title_rewards.func.php")), $, true, true);
  return 1;
}
