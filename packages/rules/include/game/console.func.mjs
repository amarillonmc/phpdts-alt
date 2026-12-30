// BUFFALO · include/game/console.func.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  c.declare("console_wthchange", function rule_console_wthchange(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["w"]);
    try {
      R.alias(R.slot($, "clbpara"), R.slot(c.globals, "clbpara"));
      R.alias(R.slot($, "gamevars"), R.slot(c.globals, "gamevars"));
      R.alias(R.slot($, "now"), R.slot(c.globals, "now"));
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      R.alias(R.slot($, "weather"), R.slot(c.globals, "weather"));
      R.alias(R.slot($, "wthinfo"), R.slot(c.globals, "wthinfo"));
      R.alias(R.slot($, "name"), R.slot(c.globals, "name"));
      R.alias(R.slot($, "nick"), R.slot(c.globals, "nick"));
      R.alias(R.slot($, "mode"), R.slot(c.globals, "mode"));
      R.alias(R.slot($, "console_tips"), R.slot(c.globals, "console_tips"));
      if (R.bool(!R.bool((R.lookup($.clbpara, "console") != null)))) {
        R.modify(R.slot($, "log"), ".", "⟪019709⟫<br>");
        return null;
      } else if (R.bool(!R.bool(R.lookup($.gamevars, "api")))) {
        R.modify(R.slot($, "log"), ".", (R.str(R.at($.console_tips, 0)) + "⟪019710⟫</span><br>"));
        return null;
      } else if (R.bool(!R.bool(c.f.array_key_exists($.w, $.wthinfo)))) {
        R.modify(R.slot($, "log"), ".", (R.str(R.at($.console_tips, 0)) + "⟪019711⟫</span><br>"));
        return null;
      } else {
        if (R.bool((R.bool(R.eq($.weather, 18)) || R.bool(R.eq($.w, 18))))) {
          R.modify(R.slot($, "log"), ".", "⟪019713⟫<br>⟪019712⟫<br>");
          return null;
        }
        $.weather = R.copy($.w);
        R.modify(R.slot($, "log"), ".", ("⟪019715⟫<br>⟪019714⟫<br>\n\t\t\t" + R.str(R.at($.console_tips, 1)) + "⟪019716⟫" + R.str(R.at($.wthinfo, $.weather)) + "】</span><br>\n\t\t\t" + R.str(R.at($.console_tips, 2)) + "<br><br>"));
        R.increment(R.child(R.slot($, "gamevars"), "api"), -1, true);
        c.f.save_gameinfo();
        c.f.addnews($.now, "csl_wthchange", $.name, $.weather, $.nick);
      }
      return null;
      return null;
    } finally { R.release($); }
  });
  c.declare("console_searching", function rule_console_searching(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["kind","nm","ntype"]);
    try {
      R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
      R.alias(R.slot($, "tablepre"), R.slot(c.globals, "tablepre"));
      R.alias(R.slot($, "clbpara"), R.slot(c.globals, "clbpara"));
      R.alias(R.slot($, "gamevars"), R.slot(c.globals, "gamevars"));
      R.alias(R.slot($, "typeinfo"), R.slot(c.globals, "typeinfo"));
      R.alias(R.slot($, "plsinfo"), R.slot(c.globals, "plsinfo"));
      R.alias(R.slot($, "hpinfo"), R.slot(c.globals, "hpinfo"));
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      R.alias(R.slot($, "mode"), R.slot(c.globals, "mode"));
      R.alias(R.slot($, "console_tips"), R.slot(c.globals, "console_tips"));
      $.skind = R.dict([0, "itm", 1, "trap", 2, "pc"]);
      $.nm = R.copy(c.f.preg_replace("/^\\s+|\\s+$/m", "", $.nm));
      $.kind = R.int($.kind);
      $.ntype = R.int($.ntype);
      if (R.bool(!R.bool((R.lookup($.clbpara, "console") != null)))) {
        R.modify(R.slot($, "log"), ".", "⟪019709⟫<br>");
        return null;
      } else if (R.bool(!R.bool(R.lookup($.gamevars, "api")))) {
        R.modify(R.slot($, "log"), ".", (R.str(R.at($.console_tips, 0)) + "⟪019710⟫</span><br>"));
        return null;
      } else if (R.bool((R.bool(!R.bool($.nm)) || R.bool((R.bool(R.eq($.kind, 2)) && R.bool(!R.bool(c.f.array_key_exists($.ntype, $.typeinfo)))))))) {
        R.modify(R.slot($, "log"), ".", (R.str(R.at($.console_tips, 0)) + "⟪019717⟫</span><br>"));
        return null;
      } else if (R.bool(!R.bool((R.lookup($.skind, $.kind) != null)))) {
        R.modify(R.slot($, "log"), ".", (R.str(R.at($.console_tips, 0)) + "⟪019718⟫</span><br>"));
        return null;
      }
      if (R.bool(R.eq(R.at($.skind, $.kind), "pc"))) {
        $.result = R.copy($.db.locate($.tablepre, "players", $.nm, $.ntype));
        R.modify(R.slot($, "log"), ".", "⟪019719⟫<br>⟪019720⟫");
        if (R.bool(!R.bool($.db.num_rows($.result)))) {
          R.modify(R.slot($, "log"), ".", ("⟪019721⟫<br><br>\n\t\t\t\t" + R.str(R.at($.console_tips, 1)) + "⟪019722⟫" + R.str(R.at($.typeinfo, $.ntype)) + " " + R.str($.nm) + "⟪019723⟫ta⟪019724⟫</span><br><br>"));
          return null;
        } else {
          $.spnums = R.copy($.db.num_rows($.result));
          R.modify(R.slot($, "log"), ".", ("⟪019725⟫<br><br>\n\t\t\t\t" + R.str(R.at($.console_tips, 1)) + "⟪019726⟫<span class='clan'>" + R.str($.spnums) + "</span>⟪019727⟫</span><br><br>"));
        }
        if (R.bool((R.cmp($.db.num_rows($.result), 1) > 0))) {
          $.sparr = R.copy(($.spdata = R.record()));
          _loop1: while (R.bool(($.spdata = R.copy($.db.fetch_array($.result))))) {
            c.tick();
            R.child(R.slot($, "sparr"), R.at($.spdata, "pls")).value = R.copy((R.bool((R.lookup($.sparr, R.at($.spdata, "pls")) != null)) ? R.add(R.at($.sparr, R.at($.spdata, "pls")), 1) : 1));
          }
          const _loop2Source = $.sparr;
          _loop2: for (const _loop2Key of R.keys(_loop2Source)) {
            c.tick();
            $.spls = _loop2Key;
            $.snums = R.copy(_loop2Source[_loop2Key]);
            R.modify(R.slot($, "log"), ".", ("·⟪019728⟫<span class='yellow'>【" + R.str(R.at($.plsinfo, $.spls)) + "】</span>⟪019726⟫<span class='yellow'>【" + R.str($.snums) + "】</span>⟪019729⟫<br>"));
          }
        } else {
          $.spdata = R.copy($.db.fetch_array($.result));
          $.snm = (R.str((R.str(R.at($.typeinfo, R.at($.spdata, "type"))) + R.str(" "))) + R.str(R.at($.spdata, "name")));
          $.spls = R.copy(R.at($.spdata, "pls"));
          if (R.bool((R.cmp(R.at($.spdata, "hp"), (R.num(R.at($.spdata, "mhp")) * R.num(0.5))) < 0))) {
            $.shp = R.copy((R.bool((R.cmp(R.at($.spdata, "hp"), (R.num(R.at($.spdata, "mhp")) * R.num(0.2))) < 0)) ? 2 : 1));
          } else {
            $.shp = 0;
          }
          R.modify(R.slot($, "log"), ".", ("·⟪019728⟫<span class='yellow'>【" + R.str(R.at($.plsinfo, $.spls)) + "】</span>⟪019730⟫" + R.str($.snm) + "】<br>⟪019731⟫" + R.str(R.at($.hpinfo, $.shp)) + "】<br>"));
        }
      } else if (R.bool((R.bool(R.eq(R.at($.skind, $.kind), "itm")) || R.bool(R.eq(R.at($.skind, $.kind), "trap"))))) {
        $.tablename = R.copy((R.bool(R.eq(R.at($.skind, $.kind), "itm")) ? "mapitem" : "maptrap"));
        $.tipdesc = R.copy((R.bool(R.eq(R.at($.skind, $.kind), "itm")) ? "⟪019732⟫" : "⟪019733⟫"));
        $.result = R.copy($.db.locate($.tablepre, $.tablename, $.nm));
        R.modify(R.slot($, "log"), ".", "⟪019719⟫<br>⟪019720⟫");
        if (R.bool(!R.bool($.db.num_rows($.result)))) {
          R.modify(R.slot($, "log"), ".", ("⟪019721⟫<br><br>\n\t\t\t\t" + R.str(R.at($.console_tips, 1)) + "⟪019722⟫" + R.str($.nm) + "⟪019734⟫</span><br><br>"));
          return null;
        } else {
          $.inums = R.copy($.db.num_rows($.result));
          R.modify(R.slot($, "log"), ".", ("⟪019725⟫<br><br>\n\t\t\t\t" + R.str(R.at($.console_tips, 1)) + "⟪019726⟫<span class='clan'>【" + R.str($.inums) + "】</span>⟪019735⟫</span><br><br>"));
        }
        $.sumidata = R.copy(($.idata = R.record()));
        _loop3: while (R.bool(($.idata = R.copy($.db.fetch_array($.result))))) {
          c.tick();
          R.child(R.slot($, "sumidata"), R.at($.idata, "pls")).value = R.copy((R.bool((R.lookup($.sumidata, R.at($.idata, "pls")) != null)) ? R.add(R.at($.sumidata, R.at($.idata, "pls")), 1) : 1));
        }
        const _loop4Source = $.sumidata;
        _loop4: for (const _loop4Key of R.keys(_loop4Source)) {
          c.tick();
          $.ipls = _loop4Key;
          $.inums = R.copy(_loop4Source[_loop4Key]);
          R.modify(R.slot($, "log"), ".", ("\n\t\t\t\t<span class='yellow'>【" + R.str($.inums) + "】</span>⟪000026⟫" + R.str($.nm) + R.str($.tipdesc) + "<span class='yellow'>【" + R.str(R.at($.plsinfo, $.ipls)) + "】</span>⟪025706⟫<br>"));
        }
      }
      R.modify(R.slot($, "log"), ".", ("<br>" + R.str(R.at($.console_tips, 2)) + "<br><br>"));
      R.increment(R.child(R.slot($, "gamevars"), "api"), -1, true);
      c.f.save_gameinfo();
      return null;
      return null;
    } finally { R.release($); }
  });
  c.declare("console_areacontrol", function rule_console_areacontrol(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["kind"]);
    try {
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      R.alias(R.slot($, "clbpara"), R.slot(c.globals, "clbpara"));
      R.alias(R.slot($, "gamevars"), R.slot(c.globals, "gamevars"));
      R.alias(R.slot($, "hack"), R.slot(c.globals, "hack"));
      R.alias(R.slot($, "now"), R.slot(c.globals, "now"));
      R.alias(R.slot($, "name"), R.slot(c.globals, "name"));
      R.alias(R.slot($, "nick"), R.slot(c.globals, "nick"));
      R.alias(R.slot($, "areatime"), R.slot(c.globals, "areatime"));
      R.alias(R.slot($, "areawarn"), R.slot(c.globals, "areawarn"));
      R.alias(R.slot($, "console_tips"), R.slot(c.globals, "console_tips"));
      $.kind = R.int($.kind);
      $.skind = R.dict([0, "hack", 1, "addarea"]);
      if (R.bool(!R.bool((R.lookup($.clbpara, "console") != null)))) {
        R.modify(R.slot($, "log"), ".", "⟪019709⟫<br>");
        return null;
      } else if (R.bool(!R.bool((R.lookup($.skind, $.kind) != null)))) {
        R.modify(R.slot($, "log"), ".", (R.str(R.at($.console_tips, 0)) + "⟪019736⟫</span><br>"));
        return null;
      } else if (R.bool((R.bool(!R.bool(R.lookup($.gamevars, "api"))) && R.bool(!R.eq(R.at($.skind, $.kind), "hack", true))))) {
        R.modify(R.slot($, "log"), ".", (R.str(R.at($.console_tips, 0)) + "⟪019710⟫</span><br>"));
        return null;
      }
      if (R.bool(R.eq(R.at($.skind, $.kind), "hack"))) {
        if (R.bool(!R.bool($.hack))) {
          R.modify(R.slot($, "log"), ".", ("⟪019737⟫<br>⟪019714⟫<br>" + R.str(R.at($.console_tips, 1)) + "⟪019738⟫</span><br>"));
          $.hack = 1;
          c.f.movehtm();
          c.f.storyputchat($.now, "hack");
          c.f.addnews($.now, "csl_hack", $.name, $.nick);
          c.f.save_gameinfo();
        } else {
          R.modify(R.slot($, "log"), ".", (R.str(R.at($.console_tips, 0)) + "⟪019739⟫</span><br>"));
        }
      } else if (R.bool(R.eq(R.at($.skind, $.kind), "addarea"))) {
        if (R.bool(!R.bool($.areawarn))) {
          R.modify(R.slot($, "log"), ".", ("⟪019737⟫<br>⟪019714⟫<br>" + R.str(R.at($.console_tips, 1)) + "⟪019740⟫5⟪019741⟫</span><br>" + R.str(R.at($.console_tips, 2)) + "<br><br>"));
          $.areatime = R.add($.now, 5);
          c.f.addnews($.now, "csl_addarea", $.name, $.nick);
          c.f.areawarn();
          c.f.save_gameinfo();
        } else {
          R.modify(R.slot($, "log"), ".", (R.str(R.at($.console_tips, 0)) + "⟪019742⟫</span><br>"));
        }
      }
      return null;
      return null;
    } finally { R.release($); }
  });
  c.declare("console_dbutton", function rule_console_dbutton(..._args) {
    const $ = R.bindArgs(R.scope(), _args, []);
    try {
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      R.alias(R.slot($, "clbpara"), R.slot(c.globals, "clbpara"));
      if (R.bool((R.bool(!R.bool((R.lookup($.clbpara, "console") != null))) || R.bool((R.lookup($.clbpara, "nobutton") != null))))) {
        R.modify(R.slot($, "log"), ".", "⟪019709⟫<br>");
        return null;
      }
      c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/dice.func.php")), $, true, false);
      $.button_dice = R.copy(c.f.diceroll(99));
      R.modify(R.slot($, "log"), ".", "⟪019744⟫<br>⟪019743⟫<br>……<br>");
      if (R.bool((R.cmp($.button_dice, 75) < 0))) {
        R.modify(R.slot($, "log"), ".", "⟪019745⟫<br><br>");
      } else if (R.bool((R.cmp($.button_dice, 95) < 0))) {
        R.alias(R.slot($, "itm0"), R.slot(c.globals, "itm0"));
        R.alias(R.slot($, "itmk0"), R.slot(c.globals, "itmk0"));
        R.alias(R.slot($, "itme0"), R.slot(c.globals, "itme0"));
        R.alias(R.slot($, "itms0"), R.slot(c.globals, "itms0"));
        R.alias(R.slot($, "itmsk0"), R.slot(c.globals, "itmsk0"));
        R.modify(R.slot($, "log"), ".", "<span class='yellow'>⟪019746⟫</span><br>⟪019747⟫<br><br>");
        $.itm0 = "⟦i00710⟧";
        $.itmk0 = "Z";
        $.itme0 = R.copy(($.itms0 = 1));
        $.itmsk0 = "";
        R.child(R.slot($, "clbpara"), "nobutton").value = 1;
        c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/itemmain.func.php")), $, true, false);
        c.f.itemget();
      } else {
        c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/state.func.php")), $, true, false);
        R.modify(R.slot($, "log"), ".", "<span class=\"red\">⟪019748⟫</span><br><br>");
        c.f.death("button", "", 0, "dangerbutton");
      }
      return null;
      return null;
    } finally { R.release($); }
  });
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/titles.func.php")), $, true, false);
  c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/system.func.php")), $, true, false);
  $.console_tips = R.dict([0, "<span class='red'>※ ⟪019706⟫", 1, "<span class='lime'>※ ⟪019707⟫", 2, "<span class='grey'>⟪019708⟫</span>"]);
  return 1;
}
