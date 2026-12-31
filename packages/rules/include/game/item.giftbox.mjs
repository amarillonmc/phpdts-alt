import {event} from "../../../engine/events.mjs"
// BUFFALO · include/game/item.giftbox.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  c.declare("item_giftbox", function rule_item_giftbox(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["itmn","data"], [1]);
    try {
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
      R.alias(R.slot($, "tablepre"), R.slot(c.globals, "tablepre"));
      R.alias(R.slot($, "now"), R.slot(c.globals, "now"));
      R.alias(R.slot($, "gamecfg"), R.slot(c.globals, "gamecfg"));
      R.alias(R.slot($, "nosta"), R.slot(c.globals, "nosta"));
      R.extract($, $.data, c.constant("EXTR_REFS"));
      R.alias(R.slot($, "itm"), R.slot($, R.str((R.str("itm") + R.str($.itmn)))));
      R.alias(R.slot($, "itmk"), R.slot($, R.str((R.str("itmk") + R.str($.itmn)))));
      R.alias(R.slot($, "itme"), R.slot($, R.str((R.str("itme") + R.str($.itmn)))));
      R.alias(R.slot($, "itms"), R.slot($, R.str((R.str("itms") + R.str($.itmn)))));
      R.alias(R.slot($, "itmsk"), R.slot($, R.str((R.str("itmsk") + R.str($.itmn)))));
      R.modify(R.slot($,"log"),".",event("giftOpen",{box:'<span class="yellow">'+R.str($.itm)+'</span>'})+"<br>");
      $.oitm = R.copy($.itm);
      $.oitmk = R.copy($.itmk);
      if (R.bool(!R.eq($.itms, $.nosta))) {
        R.increment(R.slot($, "itms"), -1, true);
      }
      if (R.bool(R.eq(c.f.strpos($.oitmk, "ps"), 0, true))) {
        c.include(c.f.config("randomitem", $.gamecfg), $, true, false);
        $.dice = R.copy(c.f.diceroll(100));
        if (R.bool((R.cmp($.dice, 75) <= 0))) {
          $.itemflag = R.copy($.itmlow);
        } else if (R.bool((R.cmp($.dice, 95) <= 0))) {
          $.itemflag = R.copy($.itmmedium);
        } else if (R.bool((R.cmp($.dice, 97) <= 0))) {
          $.itemflag = R.copy($.itmhigh);
        } else if (R.bool((R.cmp($.dice, 99) <= 0))) {
          $.file = R.copy(c.f.config("present", $.gamecfg));
          $.plist = R.copy(c.f.openfile($.file));
          $.file2 = R.copy(c.f.config("box", $.gamecfg));
          $.plist2 = R.copy(c.f.openfile($.file2));
          $.plist = R.copy(c.f.array_merge($.plist, $.plist2));
          $.rand = R.copy(c.f.rand(0, (R.num(c.f.count($.plist)) - R.num(1))));
          ((_items1) => {
            $.in = R.copy(R.at(_items1, 0));
            $.ik = R.copy(R.at(_items1, 1));
            $.ie = R.copy(R.at(_items1, 2));
            $.is = R.copy(R.at(_items1, 3));
            $.isk = R.copy(R.at(_items1, 4));
            return _items1;
          })(R.copy(c.f.explode(",", R.at($.plist, $.rand))));
          $.itmflag = false;
        } else {
          $.itemflag = R.copy($.antimeta);
        }
        if (R.bool($.itemflag)) {
          $.itemflag = R.copy($.itemflag);
          $.rand = R.copy(c.f.rand(0, (R.num(c.f.count($.itemflag)) - R.num(1))));
          ((_items2) => {
            $.in = R.copy(R.at(_items2, 0));
            $.ik = R.copy(R.at(_items2, 1));
            $.ie = R.copy(R.at(_items2, 2));
            $.is = R.copy(R.at(_items2, 3));
            $.isk = R.copy(R.at(_items2, 4));
            return _items2;
          })(R.copy(R.at($.itemflag, $.rand)));
        }
      } else if (R.bool(R.eq(c.f.strpos($.oitmk, "p0"), 0, true))) {
        if (R.bool(!R.bool(!R.bool(R.lookup($.clbpara, "opened_pack"))))) {
          R.modify(R.slot($, "log"), ".", "⟪021584⟫<br>");
          $.db.query(("INSERT INTO " + R.str($.tablepre) + "shopitem (kind,num,price,area,item,itmk,itme,itms,itmsk) VALUES ('17','1','20','0','" + R.str($.itm) + "','" + R.str($.itmk) + "','" + R.str($.itme) + "','1','" + R.str($.itmsk) + "')"));
          R.modify(R.slot($,"log"),".",event("giftReturn",{box:'<span class="yellow">'+R.str($.itm)+'</span>'})+"<br>");
        }
        if (R.bool(R.eq(c.f.strpos($.itmk, "p0P"), 0, true))) {
          c.include(c.f.config("randomWP", $.gamecfg), $, true, false);
        } else if (R.bool(R.eq(c.f.strpos($.itmk, "p0KEY"), 0, true))) {
          c.include(c.f.config("randomKEY", $.gamecfg), $, true, false);
        } else if (R.bool(R.eq(c.f.strpos($.itmk, "p0K"), 0, true))) {
          c.include(c.f.config("randomWK", $.gamecfg), $, true, false);
        } else if (R.bool(R.eq(c.f.strpos($.itmk, "p0G"), 0, true))) {
          c.include(c.f.config("randomWG", $.gamecfg), $, true, false);
        } else if (R.bool(R.eq(c.f.strpos($.itmk, "p0C"), 0, true))) {
          c.include(c.f.config("randomWC", $.gamecfg), $, true, false);
        } else if (R.bool(R.eq(c.f.strpos($.itmk, "p0D"), 0, true))) {
          c.include(c.f.config("randomWD", $.gamecfg), $, true, false);
        } else if (R.bool(R.eq(c.f.strpos($.itmk, "p0F"), 0, true))) {
          c.include(c.f.config("randomWF", $.gamecfg), $, true, false);
        } else if (R.bool(R.eq(c.f.strpos($.itmk, "p0O1"), 0, true))) {
          c.include(c.f.config("randomO1", $.gamecfg), $, true, false);
        } else if (R.bool(R.eq(c.f.strpos($.itmk, "p000"), 0, true))) {
          c.include(c.f.config("random00", $.gamecfg), $, true, false);
        } else if (R.bool(R.eq(c.f.strpos($.itmk, "p0AV"), 0, true))) {
          c.include(c.f.config("randomO1", $.gamecfg), $, true, false);
        } else {
          c.include(c.f.config("randomO1", $.gamecfg), $, true, false);
        }
        $.dice = R.copy(c.f.diceroll(1000));
        if (R.bool((R.cmp($.dice, 550) <= 0))) {
          $.itemflag = R.copy($.itmlow);
        } else if (R.bool((R.cmp($.dice, 888) <= 0))) {
          $.itemflag = R.copy($.itmmedium);
        } else if (R.bool((R.cmp($.dice, 995) <= 0))) {
          $.itemflag = R.copy($.itmhigh);
          R.modify(R.child(R.child(R.slot($, "clbpara"), "achvars"), "gacha_sr"), "+", 1);
        } else {
          $.itemflag = R.copy($.antimeta);
          R.modify(R.child(R.child(R.slot($, "clbpara"), "achvars"), "gacha_ssr"), "+", 1);
        }
        if (R.bool($.itemflag)) {
          $.itemflag = R.copy($.itemflag);
          $.rand = R.copy(c.f.rand(0, (R.num(c.f.count($.itemflag)) - R.num(1))));
          ((_items3) => {
            $.in = R.copy(R.at(_items3, 0));
            $.ik = R.copy(R.at(_items3, 1));
            $.ie = R.copy(R.at(_items3, 2));
            $.is = R.copy(R.at(_items3, 3));
            $.isk = R.copy(R.at(_items3, 4));
            return _items3;
          })(R.copy(R.at($.itemflag, $.rand)));
          if (R.bool(!R.bool(!R.bool(R.lookup($.clbpara, "opened_pack"))))) {
            $.in = "⟦i02926⟧";
            $.ik = "X";
            $.ie = 1;
            $.is = 1;
            $.isk = "";
          } else if (R.bool((R.cmp($.dice, 888) <= 0))) {
            $.refund = 0;
            if (R.bool(c.f.title_reward_has($.data, 94))) {
              $.refund = R.copy((R.bool((R.cmp($.dice, 550) <= 0)) ? 600 : 300));
            } else if (R.bool((R.bool((R.cmp($.dice, 550) <= 0)) && R.bool(c.f.title_reward_has($.data, 93))))) {
              $.refund = 300;
            }
            if (R.bool($.refund)) {
              R.modify(R.slot($, "money"), "+", $.refund);
              R.modify(R.slot($,"log"),".",event("giftRebate",{money:'<span class="yellow">'+R.str($.refund)+"⟪000047⟫"+'</span>'})+"<br>");
            }
          }
          R.child(R.slot($, "clbpara"), "opened_pack").value = R.copy($.oitm);
        }
      } else {
        $.file = R.copy(c.f.config("present", $.gamecfg));
        $.plist = R.copy(c.f.openfile($.file));
        $.rand = R.copy(c.f.rand(0, (R.num(c.f.count($.plist)) - R.num(1))));
        ((_items4) => {
          $.in = R.copy(R.at(_items4, 0));
          $.ik = R.copy(R.at(_items4, 1));
          $.ie = R.copy(R.at(_items4, 2));
          $.is = R.copy(R.at(_items4, 3));
          $.isk = R.copy(R.at(_items4, 4));
          return _items4;
        })(R.copy(c.f.explode(",", R.at($.plist, $.rand))));
      }
      if (R.bool((R.bool((R.cmp($.itms, 0) <= 0)) && R.bool(!R.eq($.itms, $.nosta))))) {
        c.f.destory_single_item(R.slot($, "data"), $.itmn, 1);
      }
      $.itm0 = R.copy($.in);
      $.itmk0 = R.copy($.ik);
      $.itme0 = R.copy($.ie);
      $.itms0 = R.copy($.is);
      $.itmsk0 = R.copy($.isk); $.itmpara0 = "";
      c.f.addnews($.now, "present", $.name, $.oitm, $.in, $.nick);
      c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/itemmain.func.php")), $, true, false);
      c.f.itemget(R.slot($, "data"));
      return null;
    } finally { R.release($); }
  });
  c.declare("item_ygo_box", function rule_item_ygo_box(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["itmn","data"], [1]);
    try {
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      R.alias(R.slot($, "now"), R.slot(c.globals, "now"));
      R.alias(R.slot($, "gamecfg"), R.slot(c.globals, "gamecfg"));
      R.alias(R.slot($, "nosta"), R.slot(c.globals, "nosta"));
      R.extract($, $.data, c.constant("EXTR_REFS"));
      R.alias(R.slot($, "itm"), R.slot($, R.str((R.str("itm") + R.str($.itmn)))));
      R.alias(R.slot($, "itmk"), R.slot($, R.str((R.str("itmk") + R.str($.itmn)))));
      R.alias(R.slot($, "itme"), R.slot($, R.str((R.str("itme") + R.str($.itmn)))));
      R.alias(R.slot($, "itms"), R.slot($, R.str((R.str("itms") + R.str($.itmn)))));
      R.alias(R.slot($, "itmsk"), R.slot($, R.str((R.str("itmsk") + R.str($.itmn)))));
      R.modify(R.slot($,"log"),".",event("giftOpen",{box:'<span class="yellow">'+R.str($.itm)+'</span>'})+"<br>");
      $.oitm = R.copy($.itm);
      if (R.bool(!R.eq($.itms, $.nosta))) {
        R.increment(R.slot($, "itms"), -1, true);
      }
      if (R.bool((R.bool((R.cmp($.itms, 0) <= 0)) && R.bool(!R.eq($.itms, $.nosta))))) {
        c.f.destory_single_item(R.slot($, "data"), $.itmn, 1);
      }
      $.file1 = R.copy(c.f.config("box", $.gamecfg));
      $.plist1 = R.copy(c.f.openfile($.file1));
      $.rand1 = R.copy(c.f.rand(0, (R.num(c.f.count($.plist1)) - R.num(1))));
      ((_items5) => {
        $.in = R.copy(R.at(_items5, 0));
        $.ik = R.copy(R.at(_items5, 1));
        $.ie = R.copy(R.at(_items5, 2));
        $.is = R.copy(R.at(_items5, 3));
        $.isk = R.copy(R.at(_items5, 4));
        return _items5;
      })(R.copy(c.f.explode(",", R.at($.plist1, $.rand1))));
      $.itm0 = R.copy($.in);
      $.itmk0 = R.copy($.ik);
      $.itme0 = R.copy($.ie);
      $.itms0 = R.copy($.is);
      $.itmsk0 = R.copy($.isk); $.itmpara0 = "";
      c.f.addnews($.now, "present", $.name, $.oitm, $.in, $.nick);
      c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/itemmain.func.php")), $, true, false);
      c.f.itemget(R.slot($, "data"));
      if (R.bool((R.bool((R.bool((R.bool((R.bool(R.eq($.oitm, "⟦i00046⟧", true)) && R.bool(R.eq($.ik, "X", true)))) && R.bool($.in))) && R.bool($.is))) && R.bool(c.f.function_exists("daily_bingo_event"))))) {
        c.f.daily_bingo_event(R.slot($, "data"), 709);
      }
      return null;
    } finally { R.release($); }
  });
  c.declare("item_fy_box", function rule_item_fy_box(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["itmn","data"], [1]);
    try {
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      R.alias(R.slot($, "now"), R.slot(c.globals, "now"));
      R.alias(R.slot($, "gamecfg"), R.slot(c.globals, "gamecfg"));
      R.alias(R.slot($, "nosta"), R.slot(c.globals, "nosta"));
      R.extract($, $.data, c.constant("EXTR_REFS"));
      R.alias(R.slot($, "itm"), R.slot($, R.str((R.str("itm") + R.str($.itmn)))));
      R.alias(R.slot($, "itmk"), R.slot($, R.str((R.str("itmk") + R.str($.itmn)))));
      R.alias(R.slot($, "itme"), R.slot($, R.str((R.str("itme") + R.str($.itmn)))));
      R.alias(R.slot($, "itms"), R.slot($, R.str((R.str("itms") + R.str($.itmn)))));
      R.alias(R.slot($, "itmsk"), R.slot($, R.str((R.str("itmsk") + R.str($.itmn)))));
      R.modify(R.slot($,"log"),".",event("giftOpen",{box:'<span class="yellow">'+R.str($.itm)+'</span>'})+"<br>");
      $.oitm = R.copy($.itm);
      if (R.bool(!R.eq($.itms, $.nosta))) {
        R.increment(R.slot($, "itms"), -1, true);
      }
      if (R.bool((R.bool((R.cmp($.itms, 0) <= 0)) && R.bool(!R.eq($.itms, $.nosta))))) {
        c.f.destory_single_item(R.slot($, "data"), $.itmn, 1);
      }
      $.file1 = R.copy(c.f.config("fy", $.gamecfg));
      $.plist1 = R.copy(c.f.openfile($.file1));
      $.rand1 = R.copy(c.f.rand(0, (R.num(c.f.count($.plist1)) - R.num(1))));
      ((_items6) => {
        $.in = R.copy(R.at(_items6, 0));
        $.ik = R.copy(R.at(_items6, 1));
        $.ie = R.copy(R.at(_items6, 2));
        $.is = R.copy(R.at(_items6, 3));
        $.isk = R.copy(R.at(_items6, 4));
        return _items6;
      })(R.copy(c.f.explode(",", R.at($.plist1, $.rand1))));
      $.itm0 = R.copy($.in);
      $.itmk0 = R.copy($.ik);
      $.itme0 = R.copy($.ie);
      $.itms0 = R.copy($.is);
      $.itmsk0 = R.copy($.isk); $.itmpara0 = "";
      c.f.addnews($.now, "present", $.name, $.oitm, $.in, $.nick);
      c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/itemmain.func.php")), $, true, false);
      c.f.itemget(R.slot($, "data"));
      return null;
    } finally { R.release($); }
  });
  c.declare("item_debug_box", function rule_item_debug_box(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["itmn","data"], [1]);
    try {
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      R.alias(R.slot($, "now"), R.slot(c.globals, "now"));
      R.alias(R.slot($, "gamecfg"), R.slot(c.globals, "gamecfg"));
      R.alias(R.slot($, "nosta"), R.slot(c.globals, "nosta"));
      R.extract($, $.data, c.constant("EXTR_REFS"));
      R.alias(R.slot($, "itm"), R.slot($, R.str((R.str("itm") + R.str($.itmn)))));
      R.alias(R.slot($, "itmk"), R.slot($, R.str((R.str("itmk") + R.str($.itmn)))));
      R.alias(R.slot($, "itme"), R.slot($, R.str((R.str("itme") + R.str($.itmn)))));
      R.alias(R.slot($, "itms"), R.slot($, R.str((R.str("itms") + R.str($.itmn)))));
      R.alias(R.slot($, "itmsk"), R.slot($, R.str((R.str("itmsk") + R.str($.itmn)))));
      R.modify(R.slot($,"log"),".",event("giftOpen",{box:'<span class="yellow">'+R.str($.itm)+'</span>'})+"<br>");
      $.oitm = R.copy($.itm);
      if (R.bool(!R.eq($.itms, $.nosta))) {
        R.increment(R.slot($, "itms"), -1, true);
      }
      if (R.bool((R.bool((R.cmp($.itms, 0) <= 0)) && R.bool(!R.eq($.itms, $.nosta))))) {
        c.f.destory_single_item(R.slot($, "data"), $.itmn, 1);
      }
      $.file1 = R.copy(c.f.config("f99", $.gamecfg));
      $.plist1 = R.copy(c.f.openfile($.file1));
      $.rand1 = R.copy(c.f.rand(0, (R.num(c.f.count($.plist1)) - R.num(1))));
      ((_items7) => {
        $.in = R.copy(R.at(_items7, 0));
        $.ik = R.copy(R.at(_items7, 1));
        $.ie = R.copy(R.at(_items7, 2));
        $.is = R.copy(R.at(_items7, 3));
        $.isk = R.copy(R.at(_items7, 4));
        $.ipara = R.copy(R.at(_items7, 5));
        return _items7;
      })(R.copy(c.f.explode(",", R.str(R.at($.plist1,$.rand1)).replace(/,\s*$/,""),6)));
      $.itm0 = R.copy($.in);
      $.itmk0 = R.copy($.ik);
      $.itme0 = R.copy($.ie);
      $.itms0 = R.copy($.is);
      $.itmsk0 = R.copy($.isk);
      $.itmpara0 = R.copy($.ipara);
      c.f.addnews($.now, "present", $.name, $.oitm, $.in, $.nick);
      c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/itemmain.func.php")), $, true, false);
      c.f.itemget(R.slot($, "data"));
      return null;
    } finally { R.release($); }
  });
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/title_rewards.func.php")), $, true, true);
  return 1;
}
