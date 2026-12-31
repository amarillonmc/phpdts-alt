import {event} from "../../engine/events.mjs"
// BUFFALO · bot/revbot.func.php · f9b507c
import * as R from "../../engine/values.mjs"

export default function run(c, $) {
  c.declare("bot_player_valid", function rule_bot_player_valid(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["vnums"]);
    try {
      R.alias(R.slot($, "validnum"), R.slot(c.globals, "validnum"));
      R.alias(R.slot($, "alivenum"), R.slot(c.globals, "alivenum"));
      R.alias(R.slot($, "now"), R.slot(c.globals, "now"));
      R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
      R.alias(R.slot($, "tablepre"), R.slot(c.globals, "tablepre"));
      R.alias(R.slot($, "gamevars"), R.slot(c.globals, "gamevars"));
      R.alias(R.slot($, "bot_player_list"), R.slot(c.globals, "bot_player_list"));
      $.bot_nums = R.copy(c.f.count(R.at($.bot_player_list, "sub")));
      if (R.bool((R.bool(!R.bool(!R.bool($.vnums))) && R.bool(!R.bool(!R.bool($.bot_nums)))))) {
        $.ids = R.record();
        _loop1: for (($.i = 0); R.bool(((R.cmp($.i, $.vnums) < 0))); R.increment(R.slot($, "i"), 1, true)) {
          c.tick();
          $.bot = R.copy(c.f.rand(0, (R.num($.bot_nums) - R.num(1))));
          $.bots = R.copy(c.f.array_merge($.bot_player_list, R.at(R.at($.bot_player_list, "sub"), $.bot)));
          R.remove($.bots, "sub");
          R.extract($, $.bots);
          R.increment(R.slot($, "validnum"), 1, true);
          R.increment(R.slot($, "alivenum"), 1, true);
          $.endtime = R.copy(($.validtime = R.copy($.now)));
          $.sNo = R.copy($.validnum);
          $.hp = R.copy($.mhp);
          $.sp = R.copy($.msp);
          $.ss = R.copy(($.mss = 30));
          $.pls = 0;
          $.killnum = 0;
          $.lvl = 0;
          $.exp = (R.num($.areanum) * R.num(20));
          $.money = 20;
          $.rage = 0;
          $.pose = 3;
          $.tactic = 2;
          $.pass = "bot";
          $.state = 0;
          $.bid = 0;
          $.inf = R.copy(($.teamID = R.copy(($.teamPass = ""))));
          $.ndata = R.copy(c.f.update_db_player_structure());
          const _loop2Source = $.ndata;
          _loop2: for (const _loop2Key of R.keys(_loop2Source)) {
            c.tick();
            $.key = R.copy(_loop2Source[_loop2Key]);
            if (R.bool(($[R.str($.key)] != null))) {
              R.child(R.slot($, "ndata"), $.key).value = R.copy($[R.str($.key)]);
            }
          }
          c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/clubslct.func.php")), $, true, false);
          if (R.bool(!R.bool(!R.bool($.club)))) {
            c.f.changeclub($.club, R.slot($, "ndata"));
          }
          R.child(R.child(R.slot($, "ndata"), "clbpara"), "botphase").value = 0;
          R.child(R.child(R.child(R.slot($, "ndata"), "clbpara"), "botact"), "sitm").value = 0;
          $.ndata = R.copy(c.f.player_format_with_db_structure($.ndata));
          if (R.bool(!R.bool(!R.bool($.ndata)))) {
            $.db.array_insert((R.str($.tablepre) + "players"), $.ndata);
          }
          R.child(R.slot($, "ids")).value = R.copy($.db.insert_id());
          c.f.addnews($.now, "newpc", $.name, event("newsBadge",{gender:R.str(R.at($.sexinfo,$.gd)),number:R.str($.sNo)}), $.ip, $.nick);
        }
        return $.ids;
      }
      return null;
    } finally { R.release($); }
  });
  c.declare("bot_acts", function rule_bot_acts(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["id"]);
    try {
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      R.alias(R.slot($, "ai93_moves"), R.slot(c.globals, "ai93_moves"));
      $.ai93_moves = 0;
      $.bdata = R.copy(c.f.fetch_playerdata_by_pid($.id));
      if (R.bool((R.bool($.bdata) && R.bool((R.cmp(R.at($.bdata, "hp"), 0) > 0))))) {
        c.f.bot_use_items(R.slot($, "bdata"));
        c.f.bot_pre_act_check(R.slot($, "bdata"));
        c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/search.func.php")), $, true, false);
        if (R.bool((R.bool((R.lookup(R.lookup(R.lookup($.bdata, "clbpara", true), "botact", true), "moveto") != null)) && R.bool(!R.eq(R.at(R.at(R.at($.bdata, "clbpara"), "botact"), "moveto"), R.at($.bdata, "pls")))))) {
          $.flag = R.copy(c.f.move(R.at(R.at(R.at($.bdata, "clbpara"), "botact"), "moveto"), R.slot($, "bdata")));
        } else {
          $.flag = R.copy(c.f.search(R.slot($, "bdata")));
        }
        if (R.bool((R.lookup(R.lookup(R.lookup($.bdata, "clbpara", true), "botact", true), "moveto") != null))) {
          R.remove(R.at(R.at($.bdata, "clbpara"), "botact"), "moveto");
        }
        c.emit($.log);
        c.emit(("bot " + R.str(R.at($.bdata, "name")) + " ⟪000057⟫"));
        c.f.player_save($.bdata);
        return 1;
      } else {
        return 0;
      }
      return null;
    } finally { R.release($); }
  });
  c.declare("bot_pre_act_check", function rule_bot_pre_act_check(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["pa"], [0]);
    try {
      R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
      R.alias(R.slot($, "tablepre"), R.slot(c.globals, "tablepre"));
      R.alias(R.slot($, "noisepls"), R.slot(c.globals, "noisepls"));
      R.alias(R.slot($, "bot_moveto_phase"), R.slot(c.globals, "bot_moveto_phase"));
      R.alias(R.slot($, "bot_action_phase"), R.slot(c.globals, "bot_action_phase"));
      $.plslist = R.copy(c.f.get_safe_plslist());
      if (R.bool((R.bool(!R.bool(!R.bool(R.lookup($.pa, "inf")))) && R.bool(R.at($.pa, "skillpoint"))))) {
        R.increment(R.child(R.slot($, "pa"), "skillpoint"), -1, true);
        R.child(R.slot($, "pa"), "inf").value = "";
        R.child(R.slot($, "pa"), "hp").value = R.copy(R.at($.pa, "mhp"));
        R.child(R.slot($, "pa"), "sp").value = R.copy(R.at($.pa, "msp"));
      }
      if (R.bool(R.eq(R.at(R.at($.pa, "clbpara"), "botphase"), 0))) {
        if (R.bool(!R.bool(c.f.bot_check_can_mixitem(R.slot($, "pa"))))) {
          $.bmoveto = R.copy((R.bool(R.eq(R.at($.pa, "pls"), R.at($.bot_moveto_phase, R.at($.pa, "club")))) ? null : R.at($.bot_moveto_phase, R.at($.pa, "club"))));
          if (R.bool((R.bool((R.bool(($.bmoveto != null)) && R.bool(!R.bool(c.f.in_array($.bmoveto, $.plslist))))) || R.bool((R.cmp(R.at(R.at(R.at($.pa, "clbpara"), "botact"), "stimes"), 100) >= 0))))) {
            R.remove($, "bmoveto");
            if (R.bool(R.eq(R.at($.pa, "club"), 1))) {
              R.child(R.child(R.child(R.slot($, "pa"), "clbpara"), "botmix"), "c11").value = 1;
              R.child(R.child(R.child(R.slot($, "pa"), "clbpara"), "botmix"), "c12").value = 1;
            } else if (R.bool(R.eq(R.at($.pa, "club"), 2))) {
              R.child(R.child(R.child(R.slot($, "pa"), "clbpara"), "botmix"), "c21").value = 1;
            } else if (R.bool(R.eq(R.at($.pa, "club"), 3))) {
              R.child(R.child(R.child(R.slot($, "pa"), "clbpara"), "botmix"), "c31").value = 1;
              R.child(R.child(R.child(R.slot($, "pa"), "clbpara"), "botmix"), "c32").value = 1;
              R.child(R.child(R.child(R.slot($, "pa"), "clbpara"), "botmix"), "c33").value = 1;
            } else if (R.bool(R.eq(R.at($.pa, "club"), 4))) {
              R.child(R.slot($, "pa"), "wep").value = "⟦i00012⟧";
              R.child(R.slot($, "pa"), "wepk").value = "WG";
              R.child(R.slot($, "pa"), "wepe").value = 77;
              R.child(R.slot($, "pa"), "weps").value = 77;
              R.child(R.slot($, "pa"), "wepsk").value = "r";
            }
          } else {
            R.increment(R.child(R.child(R.child(R.slot($, "pa"), "clbpara"), "botact"), "stimes"), 1, true);
          }
        } else {
          R.remove(R.at(R.at($.pa, "clbpara"), "botact"), "stimes");
          R.remove(R.at(R.at($.bdata, "clbpara"), "botact"), "moveto");
          R.child(R.child(R.slot($, "pa"), "clbpara"), "botphase").value = 1;
        }
      } else if (R.bool((R.bool(R.eq(R.at(R.at($.pa, "clbpara"), "botphase"), 1)) || R.bool((R.bool(!R.bool((R.lookup(R.lookup(R.lookup($.pa, "clbpara", true), "botstf", true), "r2") != null))) && R.bool(R.eq(R.at(R.at($.pa, "clbpara"), "botphase"), 2))))))) {
        c.f.bot_check_can_mixitem(R.slot($, "pa"));
        if (R.bool((R.bool($.noisepls) && R.bool(!R.eq(R.at($.bdata, "pls"), $.noisepls))))) {
          $.bmoveto = R.copy($.noisepls);
        } else {
          $.cpresult = R.copy($.db.query(("SELECT recv FROM " + R.str($.tablepre) + "chat WHERE type = 3 ORDER BY time DESC")));
          _loop3: while (R.bool(($.spls = R.copy($.db.fetch_array($.cpresult))))) {
            c.tick();
            if (R.bool(c.f.in_array($.spls, $.plslist))) {
              $.bmoveto = R.copy($.spls);
              break _loop3;
            }
          }
        }
      } else if (R.bool(R.eq(R.at(R.at($.pa, "clbpara"), "botphase"), 2))) {
        $.htresult = R.copy($.db.query(("SELECT pls FROM " + R.str($.tablepre) + "chat WHERE type = 0 AND pass != 'bot' ORDER BY lvl DESC")));
        _loop4: while (R.bool(($.spls = R.copy($.db.fetch_array($.htresult))))) {
          c.tick();
          if (R.bool(c.f.in_array($.spls, $.plslist))) {
            $.bmoveto = R.copy($.spls);
            break _loop4;
          }
        }
      } else {
        if (R.bool((R.bool((R.bool(!R.bool(R.lookup(R.lookup(R.lookup($.pa, "clbpara", true), "botact", true), "gettrap"))) && R.bool((R.cmp(R.at($.pa, "money"), 2500) >= 0)))) && R.bool((R.bool(c.f.in_array(14, $.plslist)) || R.bool(c.f.in_array(27, $.plslist))))))) {
          $.bmoveto = R.copy((R.bool(c.f.in_array(14, $.plslist)) ? 14 : 27));
        } else if (R.bool(!R.bool(!R.bool(R.lookup(R.lookup(R.lookup($.pa, "clbpara", true), "botact", true), "gettrap"))))) {
          $.htresult = R.copy($.db.query(("SELECT pls FROM " + R.str($.tablepre) + "chat WHERE type = 0 AND pass != 'bot' ORDER BY wepe DESC")));
          if (R.bool($.db.num_rows($.result))) {
            $.bmoveto = R.copy($.db.fetch_array($.result, 0));
          }
        } else {
          $.bmoveto = R.copy(R.at($.plslist, c.f.array_rand($.plslist)));
        }
      }
      if (R.bool(!R.bool(!R.bool($.bmoveto)))) {
        R.child(R.child(R.child(R.slot($, "pa"), "clbpara"), "botact"), "moveto").value = R.copy($.bmoveto);
      }
      R.child(R.slot($, "pa"), "pose").value = R.copy(R.at(R.at($.bot_action_phase, R.at(R.at($.pa, "clbpara"), "botphase")), "pose"));
      R.child(R.slot($, "pa"), "tactic").value = R.copy(R.at(R.at($.bot_action_phase, R.at(R.at($.pa, "clbpara"), "botphase")), "tactic"));
      return $.bmoveto;
      return null;
    } finally { R.release($); }
  });
  c.declare("bot_end_act_check", function rule_bot_end_act_check(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["pa"], [0]);
    try {

      return null;
    } finally { R.release($); }
  });
  c.declare("bot_use_items", function rule_bot_use_items(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["pa"], [0]);
    try {
      R.alias(R.slot($, "bot_can_get_itemlist"), R.slot(c.globals, "bot_can_get_itemlist"));
      R.alias(R.slot($, "bot_stfid"), R.slot(c.globals, "bot_stfid"));
      c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/item.func.php")), $, true, false);
      $.equip_list = R.copy(c.f.get_equip_list());
      $.e1 = R.copy(c.f.get_equip_list(1));
      _loop5: for (($.i = 1); R.bool(((R.cmp($.i, 6) <= 0))); R.increment(R.slot($, "i"), 1, true)) {
        c.tick();
        if (R.bool(!R.bool(!R.bool(R.lookup($.pa, (R.str("itms") + R.str($.i))))))) {
          if (R.bool((R.bool((R.cmp(R.at($.pa, "hp"), R.at($.pa, "mhp")) < 0)) && R.bool((R.bool(R.eq(c.f.strpos(R.at($.pa, (R.str("itmk") + R.str($.i))), "HH"), 0, true)) || R.bool(R.eq(c.f.strpos(R.at($.pa, (R.str("itmk") + R.str($.i))), "HB"), 0, true))))))) {
            _loop6: do {
              c.tick();
              c.f.itemuse($.i, R.slot($, "pa"));
            } while (R.bool((R.bool((R.cmp(R.at($.pa, "hp"), R.at($.pa, "mhp")) < 0)) && R.bool(!R.bool(!R.bool(R.lookup($.pa, (R.str("itms") + R.str($.i)))))))));
            if (R.bool((R.cmp(R.at($.pa, (R.str("itms") + R.str($.i))), 5) < 0))) {
              R.child(R.slot($, "botact"), "need_buy_ihp").value = 1;
            }
            continue _loop5;
          }
          if (R.bool((R.bool((R.cmp(R.at($.pa, "sp"), 50) < 0)) && R.bool((R.bool(R.eq(c.f.strpos(R.at($.pa, (R.str("itmk") + R.str($.i))), "HS"), 0, true)) || R.bool(R.eq(c.f.strpos(R.at($.pa, (R.str("itmk") + R.str($.i))), "HB"), 0, true))))))) {
            _loop7: do {
              c.tick();
              c.f.itemuse($.i, R.slot($, "pa"));
            } while (R.bool((R.bool((R.cmp(R.at($.pa, "sp"), 50) < 0)) && R.bool(!R.bool(!R.bool(R.lookup($.pa, (R.str("itms") + R.str($.i)))))))));
            if (R.bool((R.cmp(R.at($.pa, (R.str("itms") + R.str($.i))), 5) < 0))) {
              R.child(R.slot($, "botact"), "need_buy_isp").value = 1;
            }
            continue _loop5;
          }
          if (R.bool((R.lookup(R.lookup($.bot_stfid, 0, true), R.at($.pa, (R.str("itm") + R.str($.i)))) != null))) {
            c.emit(("⟪000058⟫" + R.str(R.at($.pa, (R.str("itm") + R.str($.i)))) + "⟪000059⟫<br>"));
            $.stf_id = R.copy(R.at(R.at($.bot_stfid, 0), R.at($.pa, (R.str("itm") + R.str($.i)))));
            R.modify(R.child(R.child(R.child(R.slot($, "pa"), "clbpara"), "botstf"), $.stf_id), "+", R.at($.pa, (R.str("itms") + R.str($.i))));
            R.child(R.slot($, "pa"), (R.str("itm") + R.str($.i))).value = R.copy((R.child(R.slot($, "pa"), (R.str("itmk") + R.str($.i))).value = R.copy((R.child(R.slot($, "pa"), (R.str("itmsk") + R.str($.i))).value = ""))));
            R.child(R.slot($, "pa"), (R.str("itms") + R.str($.i))).value = R.copy((R.child(R.slot($, "pa"), (R.str("itme") + R.str($.i))).value = 0));
            continue _loop5;
          }
          if (R.bool((R.lookup(R.lookup($.bot_stfid, R.at($.pa, "club"), true), R.at($.pa, (R.str("itm") + R.str($.i)))) != null))) {
            c.emit(("⟪000058⟫" + R.str(R.at($.pa, (R.str("itm") + R.str($.i)))) + "⟪000059⟫<br>"));
            $.stf_id = R.copy(R.at(R.at($.bot_stfid, R.at($.pa, "club")), R.at($.pa, (R.str("itm") + R.str($.i)))));
            R.modify(R.child(R.child(R.child(R.slot($, "pa"), "clbpara"), "botstf"), $.stf_id), "+", R.at($.pa, (R.str("itms") + R.str($.i))));
            R.child(R.slot($, "pa"), (R.str("itm") + R.str($.i))).value = R.copy((R.child(R.slot($, "pa"), (R.str("itmk") + R.str($.i))).value = R.copy((R.child(R.slot($, "pa"), (R.str("itmsk") + R.str($.i))).value = ""))));
            R.child(R.slot($, "pa"), (R.str("itms") + R.str($.i))).value = R.copy((R.child(R.slot($, "pa"), (R.str("itme") + R.str($.i))).value = 0));
            continue _loop5;
          }
          if (R.bool(!R.eq(c.objects.position(R.at($.pa, (R.str("itm") + R.str($.i))), "nail"), false, true))) {
            if (R.bool(!R.eq(c.objects.position(R.at($.pa, "wep"), "club"), false, true))) {
              _loop8: do {
                c.tick();
                c.f.itemuse($.i, R.slot($, "pa"));
              } while (R.bool(!R.bool(!R.bool(R.lookup($.pa, (R.str("itms") + R.str($.i)))))));
            } else {
              c.f.itemdrop((R.str("itm") + R.str($.i)), R.slot($, "pa"));
            }
            continue _loop5;
          }
          if (R.bool(!R.eq(c.objects.position(R.at($.pa, (R.str("itm") + R.str($.i))), "whetstone"), false, true))) {
            if (R.bool(!R.eq(c.f.strpos(R.at($.pa, "wepk"), "K"), false, true))) {
              _loop9: do {
                c.tick();
                c.f.itemuse($.i, R.slot($, "pa"));
              } while (R.bool(!R.bool(!R.bool(R.lookup($.pa, (R.str("itms") + R.str($.i)))))));
            } else {
              c.f.itemdrop((R.str("itm") + R.str($.i)), R.slot($, "pa"));
            }
            continue _loop5;
          }
          if (R.bool((R.bool((R.cmp(R.at($.pa, "arbs"), 10) > 0)) && R.bool(!R.eq(c.objects.position(R.at($.pa, (R.str("itm") + R.str($.i))), "sewingKit"), false, true))))) {
            _loop10: do {
              c.tick();
              c.f.itemuse($.i, R.slot($, "pa"));
            } while (R.bool(!R.bool(!R.bool(R.lookup($.pa, (R.str("itms") + R.str($.i)))))));
            continue _loop5;
          }
          if (R.bool((R.bool((R.bool(R.eq(c.f.strpos(R.at($.pa, (R.str("itmk") + R.str($.i))), "M"), 0, true)) || R.bool(R.eq(c.f.strpos(R.at($.pa, (R.str("itmk") + R.str($.i))), "V"), 0, true)))) || R.bool((R.bool(R.eq(c.f.strpos(R.at($.pa, (R.str("itmk") + R.str($.i))), "T"), 0, true)) && R.bool((R.cmp(R.at($.pa, (R.str("itme") + R.str($.i))), 300) <= 0))))))) {
            _loop11: do {
              c.tick();
              c.f.itemuse($.i, R.slot($, "pa"));
            } while (R.bool(!R.bool(!R.bool(R.lookup($.pa, (R.str("itms") + R.str($.i)))))));
            continue _loop5;
          }
          if (R.bool(R.eq(R.at($.pa, (R.str("itm") + R.str($.i))), "⟦i00711⟧"))) {
            c.f.itemuse($.i, R.slot($, "pa"));
          }
          if (R.bool(R.eq(c.f.strpos(R.at($.pa, (R.str("itmk") + R.str($.i))), "D"), 0, true))) {
            if (R.bool(c.f.bot_check_equipitem(R.slot($, "pa"), R.at($.e1, R.at($.pa, (R.str("itmk") + R.str($.i))))))) {
              c.f.itemuse($.i, R.slot($, "pa"));
            }
            c.f.itemdrop((R.str("itm") + R.str($.i)), R.slot($, "pa"));
            continue _loop5;
          }
          if (R.bool(!R.bool(c.f.in_array(R.at($.pa, (R.str("itm") + R.str($.i))), $.bot_can_get_itemlist)))) {
            c.f.itemdrop((R.str("itm") + R.str($.i)), R.slot($, "pa"));
            continue _loop5;
          }
        }
      }
      return null;
      return null;
    } finally { R.release($); }
  });
  c.declare("bot_check_getitem", function rule_bot_check_getitem(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["pa"], [0]);
    try {
      $.e1 = R.copy(c.f.get_equip_list(1));
      if (R.bool(!R.bool(!R.bool(R.lookup($.pa, "itms0"))))) {
        R.alias(R.slot($, "bot_can_get_itemlist"), R.slot(c.globals, "bot_can_get_itemlist"));
        R.alias(R.slot($, "bot_stfid"), R.slot(c.globals, "bot_stfid"));
        if (R.bool(c.f.in_array(R.at($.pa, "itm0"), $.bot_can_get_itemlist))) {
          return 1;
        }
        if (R.bool(c.f.in_array(R.at($.pa, "itm0"), R.at($.bot_stfid, 0)))) {
          return 1;
        }
        if (R.bool(c.f.in_array(R.at($.pa, "itm0"), R.at($.bot_stfid, R.at($.pa, "club"))))) {
          return 1;
        }
        if (R.bool((R.bool((R.bool(R.eq(c.f.strpos(R.at($.pa, "itmk0"), "M"), 0, true)) || R.bool(R.eq(c.f.strpos(R.at($.pa, "itmk0"), "V"), 0, true)))) || R.bool(R.eq(c.f.strpos(R.at($.pa, "itmk0"), "T"), 0, true))))) {
          return 1;
        }
        if (R.bool((R.bool(R.eq(c.f.strpos(R.at($.pa, "itmk0"), "D"), 0, true)) && R.bool(c.f.bot_check_equipitem(R.slot($, "pa"), R.at($.e1, R.at($.pa, "itmk0"))))))) {
          return 1;
        }
      }
      return 0;
      return null;
    } finally { R.release($); }
  });
  c.declare("bot_check_equipitem", function rule_bot_check_equipitem(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["pa","equip"], [0]);
    try {
      if (R.bool((R.bool(!R.bool(R.at($.pa, (R.str($.equip) + R.str("s"))))) || R.bool((R.cmp(R.at($.pa, "itme0"), R.at($.pa, (R.str($.equip) + R.str("e")))) > 0))))) {
        return 1;
      }
      return 0;
      return null;
    } finally { R.release($); }
  });
  c.declare("bot_check_can_mixitem", function rule_bot_check_can_mixitem(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["pa"], [0]);
    try {
      R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
      R.alias(R.slot($, "tableprem"), R.slot(c.globals, "tableprem"));
      R.alias(R.slot($, "bot_mixid"), R.slot(c.globals, "bot_mixid"));
      $.stf = R.copy(R.at(R.at($.pa, "clbpara"), "botstf"));
      $.mlst = R.copy(R.at(R.at($.pa, "clbpara"), "botmix"));
      $.mixflag = 0;
      if (R.bool((R.bool((R.bool(!R.bool(R.lookup($.stf, "r2"))) && R.bool((R.lookup($.stf, "r0") != null)))) && R.bool((R.lookup($.stf, "r1") != null))))) {
        R.child(R.child(R.child(R.slot($, "pa"), "clbpara"), "botstf"), "r2").value = 1;
        c.f.addnews($.now, "itemmix", $.name, "⟦i00976⟧", $.nick);
      }
      if (R.bool((R.bool((R.bool(!R.bool(R.lookup($.stf, "p3"))) && R.bool((R.lookup($.stf, "p1") != null)))) && R.bool((R.lookup($.stf, "p2") != null))))) {
        R.child(R.child(R.child(R.slot($, "pa"), "clbpara"), "botstf"), "p3").value = 1;
        c.f.addnews($.now, "itemmix", $.name, "⟪000060⟫", $.nick);
      }
      if (R.bool(R.eq(R.at($.pa, "club"), 1))) {
        if (R.bool((R.bool((R.bool(!R.bool(R.lookup($.mlst, "m11"))) && R.bool((R.lookup($.stf, "c11") != null)))) && R.bool((R.lookup($.stf, "c12") != null))))) {
          R.child(R.slot($, "pa"), "wep").value = "⟦i00013⟧";
          R.child(R.slot($, "pa"), "wepk").value = "WP";
          R.child(R.slot($, "pa"), "wepe").value = 240;
          R.child(R.slot($, "pa"), "weps").value = "∞";
          R.child(R.slot($, "pa"), "wepsk").value = "eN";
          R.child(R.child(R.slot($, "pa"), "clbpara"), "botphase").value = 1;
          $.mixflag = 1;
        }
      } else if (R.bool(R.eq(R.at($.pa, "club"), 2))) {
        if (R.bool((R.bool(!R.bool(R.at(R.at($.pa, "clbpara"), "botphase"))) && R.bool((R.lookup($.stf, "c21") != null))))) {
          R.child(R.child(R.slot($, "pa"), "clbpara"), "botphase").value = 1;
        }
        if (R.bool((R.bool((R.bool(!R.bool(R.lookup($.mlst, "m21"))) && R.bool((R.lookup($.stf, "c21") != null)))) && R.bool((R.lookup($.stf, "c22") != null))))) {
          R.child(R.slot($, "pa"), "wep").value = "⟦i00014⟧";
          R.child(R.slot($, "pa"), "wepk").value = "WK";
          R.child(R.slot($, "pa"), "wepe").value = 50;
          R.child(R.slot($, "pa"), "weps").value = 9999;
          R.child(R.slot($, "pa"), "wepsk").value = "rci";
          $.mixflag = 1;
        }
      } else if (R.bool(R.eq(R.at($.pa, "club"), 3))) {
        if (R.bool((R.bool((R.bool((R.bool(!R.bool(R.lookup($.mlst, "m31"))) && R.bool((R.lookup($.stf, "c31") != null)))) && R.bool((R.lookup($.stf, "c32") != null)))) && R.bool((R.lookup($.stf, "c33") != null))))) {
          R.child(R.slot($, "pa"), "wep").value = "⟦i00015⟧";
          R.child(R.slot($, "pa"), "wepk").value = "WC";
          R.child(R.slot($, "pa"), "wepe").value = 386;
          R.child(R.slot($, "pa"), "weps").value = "∞";
          R.child(R.slot($, "pa"), "wepsk").value = "";
          $.mixflag = 1;
        } else if (R.bool((R.bool(!R.bool(R.lookup($.mlst, "m32"))) && R.bool((R.lookup($.stf, "c34") != null))))) {
          R.child(R.slot($, "pa"), "wep").value = "⟦i00016⟧";
          R.child(R.slot($, "pa"), "wepk").value = "WC";
          R.child(R.slot($, "pa"), "wepe").value = 386;
          R.child(R.slot($, "pa"), "weps").value = "∞";
          R.child(R.slot($, "pa"), "wepsk").value = "Zir";
          $.mixflag = 1;
        } else if (R.bool((R.bool((R.bool(!R.bool(R.lookup($.mlst, "m33"))) && R.bool((R.lookup($.stf, "c35") != null)))) && R.bool((R.cmp(R.at($.stf, "c34"), 2) >= 0))))) {
          R.child(R.slot($, "pa"), "wep").value = "⟦i00017⟧";
          R.modify(R.child(R.slot($, "pa"), "money"), "-", 9300);
          R.child(R.slot($, "pa"), "wepk").value = "WC";
          R.child(R.slot($, "pa"), "wepe").value = 493;
          R.child(R.slot($, "pa"), "weps").value = "∞";
          R.child(R.slot($, "pa"), "wepsk").value = "Zrd";
          $.mixflag = 1;
        }
      } else if (R.bool(R.eq(R.at($.pa, "club"), 4))) {
        if (R.bool((R.bool(!R.bool(R.at(R.at($.pa, "clbpara"), "botphase"))) && R.bool((R.bool((R.lookup($.stf, "c41") != null)) || R.bool((R.lookup($.stf, "c42") != null))))))) {
          R.child(R.child(R.slot($, "pa"), "clbpara"), "botphase").value = 1;
        }
      }
      if (R.bool($.mixflag)) {
        R.child(R.child(R.child(R.slot($, "pa"), "clbpara"), "botmix"), R.at($.bot_mixid, R.at($.pa, "wep"))).value = 1;
        c.f.addnews($.now, "itemmix", (R.str("⟪000061⟫ ") + R.str(R.at($.pa, "name"))), R.at($.pa, "wep"));
      }
      return $.mixflag;
      return null;
    } finally { R.release($); }
  });
  c.declare("get_bot_action_cost", function rule_get_bot_action_cost(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["pa","action"]);
    $.bot_action_cost = R.dict(["search", 2, "move", 2, "useitem", 1, "mixitem", 1, "heal", 1]);
    return ((_v) => R.bool(_v) ? _v : 2)(R.at($.bot_action_cost, $.action));
    return null;
  });
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  c.include((R.str(c.constant("GAME_ROOT")) + R.str("./bot/revbot.config.php")), $, false, false);
  return 1;
}
