import {event} from "../../../engine/events.mjs"
// BUFFALO · include/game/item.enhance.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  c.declare("item_enhance", function rule_item_enhance(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["itmn","data"], [1]);
    try {
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      R.alias(R.slot($, "nosta"), R.slot(c.globals, "nosta"));
      R.alias(R.slot($, "upexp"), R.slot(c.globals, "upexp"));
      R.extract($, $.data, c.constant("EXTR_REFS"));
      R.alias(R.slot($, "itm"), R.slot($, R.str((R.str("itm") + R.str($.itmn)))));
      R.alias(R.slot($, "itmk"), R.slot($, R.str((R.str("itmk") + R.str($.itmn)))));
      R.alias(R.slot($, "itme"), R.slot($, R.str((R.str("itme") + R.str($.itmn)))));
      R.alias(R.slot($, "itms"), R.slot($, R.str((R.str("itms") + R.str($.itmn)))));
      R.alias(R.slot($, "itmsk"), R.slot($, R.str((R.str("itmsk") + R.str($.itmn)))));
      R.modify(R.slot($,"log"),".",event("actionTake",{item:'<span class="red">'+R.str($.itm)+'</span>'})+"<br>");
      if (R.bool(R.eq(c.f.strpos($.itmk, "MA"), 0, true))) {
        $.att_min = 500;
        $.att_limit = 2500;
        $.dice = R.copy(c.f.rand((-R.num(5)), 5));
        if (R.bool((R.cmp($.att, $.att_min) < 0))) {
          $.mefct = R.copy($.itme);
        } else if (R.bool((R.cmp($.att, $.att_limit) < 0))) {
          $.mefct = R.copy(c.f.round((R.num($.itme) * R.num((R.num(1) - R.num(R.arithmetic((R.num($.att) - R.num($.att_min)), "/", (R.num($.att_limit) - R.num($.att_min)))))))));
        } else {
          $.mefct = 0;
        }
        if (R.bool((R.cmp($.mefct, 5) < 0))) {
          if (R.bool((R.cmp($.mefct, $.dice) < 0))) {
            $.mefct = (-R.num($.dice));
          }
        }
        R.modify(R.slot($, "att"), "+", $.mefct);
        $.mdname = "⟪021575⟫";
      } else if (R.bool(R.eq(c.f.strpos($.itmk, "MD"), 0, true))) {
        $.def_min = 500;
        $.def_limit = 2500;
        $.dice = R.copy(c.f.rand((-R.num(5)), 5));
        if (R.bool((R.cmp($.def, $.def_min) < 0))) {
          $.mefct = R.copy($.itme);
        } else if (R.bool((R.cmp($.def, $.def_limit) < 0))) {
          $.mefct = R.copy(c.f.round((R.num($.itme) * R.num((R.num(1) - R.num(R.arithmetic((R.num($.def) - R.num($.def_min)), "/", (R.num($.def_limit) - R.num($.def_min)))))))));
        } else {
          $.mefct = 0;
        }
        if (R.bool((R.cmp($.mefct, 5) < 0))) {
          if (R.bool((R.cmp($.mefct, $.dice) < 0))) {
            $.mefct = (-R.num($.dice));
          }
        }
        R.modify(R.slot($, "def"), "+", $.mefct);
        $.mdname = "⟪021576⟫";
      } else if (R.bool(R.eq(c.f.strpos($.itmk, "ME"), 0, true))) {
        $.lvlup_objective = R.arithmetic($.itme, "/", 10);
        $.mefct = R.copy(c.f.round(R.add((R.num((R.num($.baseexp) * R.num(2))) * R.num($.lvlup_objective)), c.f.rand(0, 5))));
        R.modify(R.slot($, "exp"), "+", $.mefct);
        $.mdname = "⟪016548⟫";
      } else if (R.bool(R.eq(c.f.strpos($.itmk, "MS"), 0, true))) {
        $.mefct = R.copy($.itme);
        R.modify(R.slot($, "sp"), "+", $.mefct);
        R.modify(R.slot($, "msp"), "+", $.mefct);
        $.mdname = "⟪005540⟫";
      } else if (R.bool(R.eq(c.f.strpos($.itmk, "MH"), 0, true))) {
        $.mefct = R.copy($.itme);
        R.modify(R.slot($, "hp"), "+", $.mefct);
        R.modify(R.slot($, "mhp"), "+", $.mefct);
        $.mdname = "⟪005539⟫";
      } else if (R.bool(R.eq(c.f.strpos($.itmk, "MV"), 0, true))) {
        $.skill_minimum = 100;
        $.skill_limit = 380;
        $.dice = R.copy(c.f.rand((-R.num(10)), 10));
        $.ws_sum = R.add(R.add(R.add(R.add(R.add($.wp, $.wk), $.wg), $.wc), $.wd), $.wf);
        if (R.bool((R.cmp($.ws_sum, (R.num($.skill_minimum) * R.num(5))) < 0))) {
          $.mefct = R.copy($.itme);
        } else if (R.bool((R.cmp($.ws_sum, (R.num($.skill_limit) * R.num(5))) < 0))) {
          $.mefct = R.copy(c.f.round((R.num($.itme) * R.num((R.num(1) - R.num(R.arithmetic((R.num($.ws_sum) - R.num((R.num($.skill_minimum) * R.num(5)))), "/", (R.num((R.num($.skill_limit) * R.num(5))) - R.num((R.num($.skill_minimum) * R.num(5)))))))))));
        } else {
          $.mefct = 0;
        }
        if (R.bool((R.cmp($.mefct, 10) < 0))) {
          if (R.bool((R.cmp($.mefct, $.dice) < 0))) {
            $.mefct = (-R.num($.dice));
          }
        }
        R.modify(R.slot($, "wp"), "+", $.mefct);
        R.modify(R.slot($, "wk"), "+", $.mefct);
        R.modify(R.slot($, "wg"), "+", $.mefct);
        R.modify(R.slot($, "wc"), "+", $.mefct);
        R.modify(R.slot($, "wd"), "+", $.mefct);
        R.modify(R.slot($, "wf"), "+", $.mefct);
        $.mdname = "⟪019322⟫";
      }
      if (R.bool((R.cmp($.mefct, 0) > 0))) {
        R.modify(R.slot($,"log"),".","⟪021577⟫<br>"+event("actionImprove",{stat:$.mdname,amount:'<span class="yellow">'+R.str($.mefct)+'</span>'})+"<br>");
      } else if (R.bool(R.eq($.mefct, 0))) {
        R.modify(R.slot($, "log"), ".", "⟪021580⟫<br>⟪021579⟫<br>");
      } else {
        $.mefct = (-R.num($.mefct));
        R.modify(R.slot($,"log"),".","⟪021580⟫<br>⟪021581⟫<br>"+event("actionWeaken",{stat:$.mdname,amount:'<span class="red">'+R.str($.mefct)+'</span>'})+"<br>");
      }
      if (R.bool(R.eq(c.f.strpos($.itmk, "ME"), 0, true))) {
        if (R.bool((R.cmp($.exp, $.upexp) >= 0))) {
          c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/state.func.php")), $, true, false);
          c.f.lvlup_rev(R.slot($, "data"), R.slot($, "data"), 1);
        }
      }
      if (R.bool(!R.eq($.itms, $.nosta))) {
        R.increment(R.slot($, "itms"), -1, true);
        if (R.bool((R.cmp($.itms, 0) <= 0))) {
          R.modify(R.slot($,"log"),".",event("itemSpent",{item:'<span class="red">'+R.str($.itm)+'</span>'})+"<br>");
          $.itm = R.copy(($.itmk = R.copy(($.itmsk = ""))));
          $.itme = R.copy(($.itms = 0));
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
