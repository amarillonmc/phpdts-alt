// BUFFALO · include/game/aievent.func.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  c.declare("aievent", function rule_aievent(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["rate","data"], [1]);
    if (_args.length <= 1) $.data = null;
    try {
      if (R.bool(c.f.function_exists("sendo_tick"))) {
        c.f.sendo_tick(R.slot($, "data"));
      }
      if (R.bool((R.bool(c.f.function_exists("ending_routes_sanbu")) && R.bool(c.f.ending_routes_sanbu(R.slot($, "data")))))) {
        return null;
      }
      if (R.bool((R.bool(c.f.function_exists("ending_routes_feisha")) && R.bool(c.f.ending_routes_feisha(R.slot($, "data")))))) {
        return null;
      }
      if (R.bool((R.bool(c.f.function_exists("ruleset_ai_event_hook")) && R.bool(R.eq(c.f.ruleset_ai_event_hook($.rate, R.slot($, "data")), true, true))))) {
        return null;
      }
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      R.alias(R.slot($, "now"), R.slot(c.globals, "now"));
      R.alias(R.slot($, "plsinfo"), R.slot(c.globals, "plsinfo"));
      R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
      R.alias(R.slot($, "tablepre"), R.slot(c.globals, "tablepre"));
      R.alias(R.slot($, "gamevars"), R.slot(c.globals, "gamevars"));
      R.alias(R.slot($, "validnum"), R.slot(c.globals, "validnum"));
      R.alias(R.slot($, "chatlimit"), R.slot(c.globals, "chatlimit"));
      R.alias(R.slot($, "validtime"), R.slot(c.globals, "validtime"));
      R.alias(R.slot($, "killnum"), R.slot(c.globals, "killnum"));
      $.sanmachat = R.dict([
        "showup", R.list(["⟪018992⟫", "⟪018993⟫"]),
        "selfbuff", R.list(["⟪018994⟫", "⟪018995⟫"]),
        "selfcure", R.list(["⟪018996⟫", "⟪018997⟫", "⟪018998⟫"]),
        "move", R.list(["⟪018999⟫[pls]⟪019000⟫", "⟪019001⟫[pls]⟪019002⟫", "⟪000323⟫[pls]⟪019003⟫"]),
        "move2", R.list(["⟪019004⟫[pls]。", "⟪019005⟫[pls]。", "⟪019006⟫[pls]。", "⟪019007⟫[pls]。"]),
        "combat", R.list(["⟪019008⟫[plyr]。", "[plyr]⟪019009⟫", "⟪019010⟫[plyr]⟪019011⟫"]),
        "itm", R.list(["[itm]⟪010360⟫[plss]。", "⟪000323⟫[plss]⟪019012⟫[itm]。", "[itm]⟪019013⟫[plss]。"]),
        "unfound", R.list(["……[unfound]⟪019014⟫", "⟪019015⟫[unfound]⟪019016⟫"])
      ]);
      if (R.bool((R.bool(!R.bool((R.lookup($.gamevars, "sanmaact") != null))) && R.bool(!R.bool((R.lookup($.gamevars, "sanmadead") != null)))))) {
        $.checkMinionSurvive = ("SELECT * FROM " + R.str($.tablepre) + "players WHERE `type` =91 AND `name` = '⟦n00161⟧'");
        $.ifMinionSurvive = R.copy($.db.query($.checkMinionSurvive));
        $.minionHP = R.copy($.db.fetch_array($.ifMinionSurvive));
        if (R.bool((R.cmp(R.at($.minionHP, "hp"), 0) > 0))) {

        } else {
          $.cht = R.copy(R.at($.sanmachat, "showup"));
          c.f.shuffle(R.slot($, "cht"));
          $.cht = R.copy(R.at($.cht, 0));
          $.db.query(("INSERT INTO " + R.str($.tablepre) + "chat (type,`time`,send,recv,msg) VALUES ('2','" + R.str($.now) + "','【SANMA_TK】','','" + R.str($.cht) + "')"));
          c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/system.func.php")), $, true, false);
          c.f.addnpc(15, 0, 1);
          R.child(R.slot($, "gamevars"), "sanmaact").value = 1;
          c.f.save_gameinfo();
        }
      } else if (R.bool(!R.bool((R.lookup($.gamevars, "sanmadead") != null)))) {
        $.checkSanma = R.copy($.db.query(("SELECT * FROM " + R.str($.tablepre) + "players WHERE type = 15 AND name = '⟦n00031⟧'")));
        $.sdata = R.copy($.db.fetch_array($.checkSanma));
        $.spid = R.copy(R.at($.sdata, "pid"));
        $.sdata = R.copy(c.f.fetch_playerdata_by_pid($.spid));
        if (R.bool((R.cmp(R.at($.sdata, "hp"), 0) <= 0))) {
          R.child(R.slot($, "gamevars"), "sanmadead").value = 1;
          c.f.save_gameinfo();
        } else if (R.bool((R.cmp($.validnum, 1) > 0))) {
          R.alias(R.slot($, "pls"), R.slot(c.globals, "pls"));
          R.alias(R.slot($, "pid"), R.slot(c.globals, "pid"));
          R.alias(R.slot($, "name"), R.slot(c.globals, "name"));
          R.alias(R.slot($, "rp"), R.slot(c.globals, "rp"));
          R.alias(R.slot($, "killnum"), R.slot(c.globals, "killnum"));
          R.alias(R.slot($, "state"), R.slot(c.globals, "state"));
          R.alias(R.slot($, "aidata"), R.slot(c.globals, "aidata"));
          $.updflag = false;
          $.rpqrylimit = R.copy(c.f.round(R.arithmetic($.validnum, "/", 2)));
          if (R.bool((R.cmp($.rpqrylimit, 1) <= 0))) {
            $.rpqrylimit = 1;
          }
          $.result = R.copy($.db.query(("SELECT pid,name,rp,validtime FROM " + R.str($.tablepre) + "players WHERE type = 0 AND hp > 0 ORDER BY (rp / (" + R.str($.now) + " - validtime)) DESC LIMIT " + R.str($.rpqrylimit))));
          $.rptopdata = R.copy($.db.fetch_array($.result));
          $.rplist = R.record();
          _loop1: while (R.bool(($.rpr = R.copy($.db.fetch_array($.result))))) {
            c.tick();
            R.child(R.slot($, "rplist"), "pid").value = R.copy($.rpr);
          }
          R.child(R.slot($, "rplist"), R.at($.rptopdata, "pid")).value = R.copy($.rptopdata);
          if (R.bool(!R.bool(R.lookup(R.lookup($.sdata, "clbpara", true), "chatid")))) {
            R.child(R.child(R.slot($, "sdata"), "clbpara"), "chatid").value = 0;
          }
          if (R.bool(!R.bool(R.lookup(R.lookup($.sdata, "clbpara", true), "curenum")))) {
            R.child(R.child(R.slot($, "sdata"), "clbpara"), "curenum").value = 0;
          }
          R.alias(R.slot($, "svars"), R.child(R.slot($, "sdata"), "clbpara"));
          R.alias(R.slot($, "chatid"), R.child(R.slot($, "svars"), "chatid"));
          R.alias(R.slot($, "curenum"), R.child(R.slot($, "svars"), "curenum"));
          if (R.bool(!R.bool($.chatid))) {
            $.chatid = 0;
          }
          $.chatdata = R.record();
          $.chatid = R.int($.chatid);
          $.chatlimit = R.int($.chatlimit);
          $.result = R.copy($.db.query(("SELECT * FROM " + R.str($.tablepre) + "chat WHERE cid>" + R.str($.chatid) + " AND send != '【SANMA_TK】' AND type='0' ORDER BY cid DESC LIMIT " + R.str($.chatlimit))));
          $.nowchatid = 0;
          _loop2: while (R.bool(($.chat = R.copy($.db.fetch_array($.result))))) {
            c.tick();
            R.child(R.slot($, "chatdata")).value = R.copy($.chat);
            $.nowchatid = Math.max($.nowchatid,R.int(R.at($.chat, "cid")));
          }
          if (R.bool((R.cmp($.nowchatid, $.chatid) > 0))) {
            $.chatid = R.copy($.nowchatid);
            $.updflag = true;
          }
          $.checkitms = c.options.locations?.match($.chatdata) ?? R.list();
          if (R.bool(!R.bool(!R.bool($.checkitms)))) {
            $.qrywhere = "";
            const _loop8Source = $.checkitms;
            _loop8: for (const _loop8Key of R.keys(_loop8Source)) {
              c.tick();
              $.val = R.copy(_loop8Source[_loop8Key]);
              R.modify(R.slot($, "qrywhere"), ".", (R.str((R.str("'") + R.str($.val))) + R.str("',")));
            }
            $.qrywhere = (R.str((R.str("(") + R.str(c.f.substr($.qrywhere, 0, (-R.num(1)))))) + R.str(")"));
            $.result = R.copy($.db.query(("SELECT * FROM " + R.str($.tablepre) + "mapitem WHERE itm IN " + R.str($.qrywhere))));
            $.itmdata = R.record();
            _loop9: while (R.bool(($.idata = R.copy($.db.fetch_array($.result))))) {
              c.tick();
              R.child(R.child(R.slot($, "itmdata"), R.at($.idata, "itm"))).value = R.copy(R.at($.idata, "pls"));
            }
            $.itmchat = R.record();
            if (R.bool(!R.bool(!R.bool($.itmdata)))) {
              const _loop10Source = $.itmdata;
              _loop10: for (const _loop10Key of R.keys(_loop10Source)) {
                c.tick();
                $.itm = _loop10Key;
                $.ipls = R.copy(_loop10Source[_loop10Key]);
                $.cht = R.copy(R.at($.sanmachat, "itm"));
                c.f.shuffle(R.slot($, "cht"));
                $.cht = R.copy(R.at($.cht, 0));
                $.cht = R.copy(c.f.str_replace("[itm]", $.itm, $.cht));
                $.plss = "";
                $.pvallist = R.record();
                const _loop11Source = $.ipls;
                _loop11: for (const _loop11Key of R.keys(_loop11Source)) {
                  c.tick();
                  $.pval = R.copy(_loop11Source[_loop11Key]);
                  if (R.bool(!R.bool(c.f.in_array($.pval, $.pvallist)))) {
                    R.modify(R.slot($, "plss"), ".", (R.str(R.at($.plsinfo, $.pval)) + R.str(",")));
                    R.child(R.slot($, "pvallist")).value = R.copy($.pval);
                  }
                }
                $.cht = R.copy(c.f.str_replace("[plss]", c.f.substr($.plss, 0, (-R.num(1))), $.cht));
                R.child(R.slot($, "itmchat")).value = R.dict(["type", "2", "time", R.copy($.now), "send", "⟦n00031⟧", "msg", R.copy($.cht)]);
              }
            }
            $.unfounditms = R.copy(c.f.array_diff($.checkitms, c.f.array_keys($.itmdata)));
            if (R.bool(!R.bool(!R.bool($.unfounditms)))) {
              $.unfound = "";
              const _loop12Source = $.unfounditms;
              _loop12: for (const _loop12Key of R.keys(_loop12Source)) {
                c.tick();
                $.uval = R.copy(_loop12Source[_loop12Key]);
                R.modify(R.slot($, "unfound"), ".", (R.str($.uval) + R.str(",")));
              }
              $.cht = R.copy(R.at($.sanmachat, "unfound"));
              c.f.shuffle(R.slot($, "cht"));
              $.cht = R.copy(R.at($.cht, 0));
              $.cht = R.copy(c.f.str_replace("[unfound]", c.f.substr($.unfound, 0, (-R.num(1))), $.cht));
              R.child(R.slot($, "itmchat")).value = R.dict(["type", "2", "time", R.copy($.now), "send", "⟦n00031⟧", "msg", R.copy($.cht)]);
            }
            if (R.bool(!R.bool(!R.bool($.itmchat)))) {
              const _loop13Source = $.itmchat;
              _loop13: for (const _loop13Key of R.keys(_loop13Source)) {
                c.tick();
                $.ickey = _loop13Key;
                $.icvalues = R.copy(_loop13Source[_loop13Key]);
                $.db.query(("INSERT INTO " + R.str($.tablepre) + "chat (type,`time`,send,recv,msg) VALUES ('" + R.str(R.at($.icvalues, "type")) + "','" + R.str(R.at($.icvalues, "time")) + "','" + R.str(R.at($.icvalues, "send")) + "','','" + R.str(R.at($.icvalues, "msg")) + "')"));
              }
            }
          }
          if (R.bool((R.cmp(R.at($.sdata, "hp"), (R.num(R.at($.sdata, "mhp")) * R.num(0.75))) <= 0))) {
            R.increment(R.slot($, "curenum"), 1, true);
            if (R.bool((R.cmp(c.f.rand(0, 4), $.curenum) < 0))) {
              $.curenum = 0;
              R.child(R.slot($, "sdata"), "hp").value = R.copy((R.child(R.slot($, "sdata"), "mhp").value = R.copy(c.f.round((R.num(R.at($.sdata, "mhp")) * R.num(1.05))))));
              R.child(R.slot($, "sdata"), "att").value = R.copy(c.f.round((R.num(R.at($.sdata, "att")) * R.num(1.1))));
              R.child(R.slot($, "sdata"), "def").value = R.copy(c.f.round((R.num(R.at($.sdata, "def")) * R.num(1.1))));
              const _loop14Source = R.list(["wp", "wk", "wg", "wc", "wd", "wf"]);
              _loop14: for (const _loop14Key of R.keys(_loop14Source)) {
                c.tick();
                $.val = R.copy(_loop14Source[_loop14Key]);
                R.child(R.slot($, "sdata"), $.val).value = R.copy(c.f.round((R.num(R.at($.sdata, $.val)) * R.num(1.1))));
              }
              $.cht = R.copy(R.at($.sanmachat, "selfbuff"));
            } else {
              R.child(R.slot($, "sdata"), "hp").value = R.copy(R.at($.sdata, "mhp"));
              $.cht = R.copy(R.at($.sanmachat, "selfcure"));
            }
            $.updflag = true;
            c.f.shuffle(R.slot($, "cht"));
            $.cht = R.copy(R.at($.cht, 0));
            $.db.query(("INSERT INTO " + R.str($.tablepre) + "chat (type,`time`,send,recv,msg) VALUES ('2','" + R.str($.now) + "','【SANMA_TK】','','" + R.str($.cht) + "')"));
          } else if (R.bool((R.bool((R.bool((R.bool((R.cmp(c.f.rand(0, 99), $.rate) < 0)) && R.bool(c.f.in_array($.pid, c.f.array_keys($.rplist))))) && R.bool((R.cmp($.rp, 50) >= 0)))) && R.bool(!R.bool(R.lookup(R.lookup($.gamevars, "sunisshining", true), $.pls)))))) {
            $.mvflg = R.copy(($.cmbtflg = false));
            $.myrprate = R.arithmetic($.rp, "/", (R.num($.now) - R.num($.validtime)));
            $.rpratesafe = 0.6;
            $.rpratelvl = 0.8;
            $.rpratelvl2 = 1.0;
            $.mvrate = R.copy(c.f.round((R.num(R.arithmetic((R.num($.myrprate) - R.num($.rpratesafe)), "/", (R.num($.rpratelvl) - R.num($.rpratesafe)))) * R.num(80))));
            if (R.bool((R.cmp($.mvrate, 80) > 0))) {
              $.mvrate = 80;
            } else if (R.bool((R.cmp($.mvrate, 0) < 0))) {
              $.mvrate = 0;
            }
            $.cmbtrate = R.copy(c.f.round((R.num(R.arithmetic((R.num($.myrprate) - R.num($.rpratelvl)), "/", (R.num($.rpratelvl2) - R.num($.rpratelvl)))) * R.num(80))));
            if (R.bool((R.cmp($.cmbtrate, 80) > 0))) {
              $.cmbtrate = 80;
            } else if (R.bool((R.cmp($.cmbtrate, 0) < 0))) {
              $.cmbtrate = 0;
            }
            $.dice = R.copy(c.f.rand(0, 99));
            if (R.bool((R.cmp($.dice, $.mvrate) < 0))) {
              if (R.bool(!R.eq(R.at($.sdata, "pls"), $.pls))) {
                $.mvflg = true;
                R.child(R.slot($, "sdata"), "pls").value = R.copy($.pls);
              }
              if (R.bool((R.bool((R.bool((R.bool((R.cmp($.dice, $.cmbtrate) < 0)) && R.bool(R.eq(R.at($.sdata, "pls"), $.pls)))) && R.bool(R.eq(R.at($.rptopdata, "pid"), $.pid)))) && R.bool((R.cmp($.killnum, 0) > 0))))) {
                $.cmbtflg = true;
              }
            }
            if (R.bool($.mvflg)) {
              R.child(R.slot($, "sdata"), "pose").value = 2;
              R.child(R.slot($, "sdata"), "tactic").value = 3;
              $.updflag = true;
              $.splsinfo = R.copy(R.at($.plsinfo, R.at($.sdata, "pls")));
              $.cht = R.copy(R.at($.sanmachat, "move"));
              c.f.shuffle(R.slot($, "cht"));
              $.cht = R.copy(R.at($.cht, 0));
              $.cht = R.copy(c.f.str_replace("[pls]", $.splsinfo, $.cht));
              $.db.query(("INSERT INTO " + R.str($.tablepre) + "chat (type,`time`,send,recv,msg) VALUES ('2','" + R.str($.now) + "','【SANMA_TK】','','" + R.str($.cht) + "')"));
            }
            if (R.bool($.cmbtflg)) {
              $.aidata = R.copy($.sdata);
              $.sanmams = R.copy($.name);
              $.cht = R.copy(R.at($.sanmachat, "combat"));
              c.f.shuffle(R.slot($, "cht"));
              $.cht = R.copy(R.at($.cht, 0));
              $.cht = R.copy(c.f.str_replace("[plyr]", $.sanmams, $.cht));
              $.db.query(("INSERT INTO " + R.str($.tablepre) + "chat (type,`time`,send,recv,msg) VALUES ('2','" + R.str($.now) + "','【SANMA_TK】','','" + R.str($.cht) + "')"));
            }
          } else if (R.bool((R.bool(!R.bool(c.f.in_array($.pid, c.f.array_keys($.rplist)))) || R.bool((R.cmp($.rp, 50) < 0))))) {
            $.newsflag = false;
            if (R.bool(R.eq(R.at($.sdata, "pls"), $.pls))) {
              R.child(R.slot($, "sdata"), "pose").value = 0;
              R.child(R.slot($, "sdata"), "tactic").value = 4;
              if (R.bool((R.cmp(c.f.rand(0, 99), 50) < 0))) {
                $.guard = 0;
                _loop15: while (R.bool((R.bool((R.bool(R.eq(R.at($.sdata, "pls"), $.pls)) || R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.gamevars, "sunisshining", true), R.at($.sdata, "pls"))))))) && R.bool((R.cmp(R.increment(R.slot($, "guard"), 1, true), 50) < 0))))) {
                  c.tick();
                  R.child(R.slot($, "sdata"), "pls").value = R.copy(c.f.rand(1, (R.num(c.f.count($.plsinfo)) - R.num(1))));
                }
                $.newsflag = true;
              }
              $.updflag = true;
            }
            if (R.bool($.newsflag)) {
              $.splsinfo = R.copy(R.at($.plsinfo, R.at($.sdata, "pls")));
              $.cht = R.copy(R.at($.sanmachat, "move2"));
              c.f.shuffle(R.slot($, "cht"));
              $.cht = R.copy(R.at($.cht, 0));
              $.cht = R.copy(c.f.str_replace("[pls]", $.splsinfo, $.cht));
              $.db.query(("INSERT INTO " + R.str($.tablepre) + "chat (type,`time`,send,recv,msg) VALUES ('2','" + R.str($.now) + "','【SANMA_TK】','','" + R.str($.cht) + "')"));
            }
          }
          if (R.bool($.updflag)) {
            c.f.player_save($.sdata);
          }
        }
      }
      if (R.bool(R.eq($.data, null, true))) {
        R.alias(R.slot($, "pdata"), R.slot(c.globals, "pdata"));
        R.alias(R.slot($, "data"), R.slot($, "pdata"));
      }
      if (R.bool($.data)) {
        c.f.aievent_minion($.rate, R.slot($, "data"));
      }
      return null;
    } finally { R.release($); }
  });
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/aievent_minion.func.php")), $, true, false);
  return 1;
}
