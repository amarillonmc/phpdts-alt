import {event} from "../../../engine/events.mjs"
// BUFFALO · include/game/item.skillbook.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  c.declare("item_skillbook", function rule_item_skillbook(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["itmn","data"], [1]);
    try {
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      R.alias(R.slot($, "nosta"), R.slot(c.globals, "nosta"));
      R.alias(R.slot($, "cskills"), R.slot(c.globals, "cskills"));
      R.alias(R.slot($, "now"), R.slot(c.globals, "now"));
      R.extract($, $.data, c.constant("EXTR_REFS"));
      R.alias(R.slot($, "itm"), R.slot($, R.str((R.str("itm") + R.str($.itmn)))));
      R.alias(R.slot($, "itmk"), R.slot($, R.str((R.str("itmk") + R.str($.itmn)))));
      R.alias(R.slot($, "itme"), R.slot($, R.str((R.str("itme") + R.str($.itmn)))));
      R.alias(R.slot($, "itms"), R.slot($, R.str((R.str("itms") + R.str($.itmn)))));
      R.alias(R.slot($, "itmsk"), R.slot($, R.str((R.str("itmsk") + R.str($.itmn)))));
      $.skill_minimum = 100;
      $.skill_limit = 380;
      R.modify(R.slot($,"log"),".",event("studyItem",{item:'<span class="red">'+R.str($.itm)+'</span>'})+"<br>");
      $.dice = R.copy(c.f.rand((-R.num(10)), 10));
      if (R.bool(R.eq(c.f.strpos($.itmk, "VV"), 0, true))) {
        $.ws_sum = R.add(R.add(R.add(R.add(R.add($.wp, $.wk), $.wg), $.wc), $.wd), $.wf);
        if (R.bool((R.cmp($.ws_sum, (R.num($.skill_minimum) * R.num(5))) < 0))) {
          $.vefct = R.copy($.itme);
        } else if (R.bool((R.cmp($.ws_sum, (R.num($.skill_limit) * R.num(5))) < 0))) {
          $.vefct = R.copy(c.f.round((R.num($.itme) * R.num((R.num(1) - R.num(R.arithmetic((R.num($.ws_sum) - R.num((R.num($.skill_minimum) * R.num(5)))), "/", (R.num((R.num($.skill_limit) * R.num(5))) - R.num((R.num($.skill_minimum) * R.num(5)))))))))));
        } else {
          $.vefct = 0;
        }
        if (R.bool((R.cmp($.vefct, 10) < 0))) {
          if (R.bool((R.cmp($.vefct, $.dice) < 0))) {
            $.vefct = (-R.num($.dice));
          }
        }
        R.modify(R.slot($, "wp"), "+", $.vefct);
        R.modify(R.slot($, "wk"), "+", $.vefct);
        R.modify(R.slot($, "wg"), "+", $.vefct);
        R.modify(R.slot($, "wc"), "+", $.vefct);
        R.modify(R.slot($, "wd"), "+", $.vefct);
        R.modify(R.slot($, "wf"), "+", $.vefct);
        $.wsname = "⟪019322⟫";
      } else if (R.bool(R.eq(c.f.strpos($.itmk, "VP"), 0, true))) {
        if (R.bool((R.cmp($.wp, $.skill_minimum) < 0))) {
          $.vefct = R.copy($.itme);
        } else if (R.bool((R.cmp($.wp, $.skill_limit) < 0))) {
          $.vefct = R.copy(c.f.round((R.num($.itme) * R.num((R.num(1) - R.num(R.arithmetic((R.num($.wp) - R.num($.skill_minimum)), "/", (R.num($.skill_limit) - R.num($.skill_minimum)))))))));
        } else {
          $.vefct = 0;
        }
        if (R.bool((R.cmp($.vefct, 10) < 0))) {
          if (R.bool((R.cmp($.vefct, $.dice) < 0))) {
            $.vefct = (-R.num($.dice));
          }
        }
        R.modify(R.slot($, "wp"), "+", $.vefct);
        $.wsname = "⟪021971⟫";
      } else if (R.bool(R.eq(c.f.strpos($.itmk, "VK"), 0, true))) {
        if (R.bool((R.cmp($.wk, $.skill_minimum) < 0))) {
          $.vefct = R.copy($.itme);
        } else if (R.bool((R.cmp($.wk, $.skill_limit) < 0))) {
          $.vefct = R.copy(c.f.round((R.num($.itme) * R.num((R.num(1) - R.num(R.arithmetic((R.num($.wk) - R.num($.skill_minimum)), "/", (R.num($.skill_limit) - R.num($.skill_minimum)))))))));
        } else {
          $.vefct = 0;
        }
        if (R.bool((R.cmp($.vefct, 10) < 0))) {
          if (R.bool((R.cmp($.vefct, $.dice) < 0))) {
            $.vefct = (-R.num($.dice));
          }
        }
        R.modify(R.slot($, "wk"), "+", $.vefct);
        $.wsname = "⟪021972⟫";
      } else if (R.bool(R.eq(c.f.strpos($.itmk, "VG"), 0, true))) {
        if (R.bool((R.cmp($.wg, $.skill_minimum) < 0))) {
          $.vefct = R.copy($.itme);
        } else if (R.bool((R.cmp($.wg, $.skill_limit) < 0))) {
          $.vefct = R.copy(c.f.round((R.num($.itme) * R.num((R.num(1) - R.num(R.arithmetic((R.num($.wg) - R.num($.skill_minimum)), "/", (R.num($.skill_limit) - R.num($.skill_minimum)))))))));
        } else {
          $.vefct = 0;
        }
        if (R.bool((R.cmp($.vefct, 10) < 0))) {
          if (R.bool((R.cmp($.vefct, $.dice) < 0))) {
            $.vefct = (-R.num($.dice));
          }
        }
        R.modify(R.slot($, "wg"), "+", $.vefct);
        $.wsname = "⟪021973⟫";
      } else if (R.bool(R.eq(c.f.strpos($.itmk, "VC"), 0, true))) {
        if (R.bool((R.cmp($.wc, $.skill_minimum) < 0))) {
          $.vefct = R.copy($.itme);
        } else if (R.bool((R.cmp($.wc, $.skill_limit) < 0))) {
          $.vefct = R.copy(c.f.round((R.num($.itme) * R.num((R.num(1) - R.num(R.arithmetic((R.num($.wc) - R.num($.skill_minimum)), "/", (R.num($.skill_limit) - R.num($.skill_minimum)))))))));
        } else {
          $.vefct = 0;
        }
        if (R.bool((R.cmp($.vefct, 10) < 0))) {
          if (R.bool((R.cmp($.vefct, $.dice) < 0))) {
            $.vefct = (-R.num($.dice));
          }
        }
        R.modify(R.slot($, "wc"), "+", $.vefct);
        $.wsname = "⟪021974⟫";
      } else if (R.bool(R.eq(c.f.strpos($.itmk, "VD"), 0, true))) {
        if (R.bool((R.cmp($.wd, $.skill_minimum) < 0))) {
          $.vefct = R.copy($.itme);
        } else if (R.bool((R.cmp($.wd, $.skill_limit) < 0))) {
          $.vefct = R.copy(c.f.round((R.num($.itme) * R.num((R.num(1) - R.num(R.arithmetic((R.num($.wd) - R.num($.skill_minimum)), "/", (R.num($.skill_limit) - R.num($.skill_minimum)))))))));
        } else {
          $.vefct = 0;
        }
        if (R.bool((R.cmp($.vefct, 10) < 0))) {
          if (R.bool((R.cmp($.vefct, $.dice) < 0))) {
            $.vefct = (-R.num($.dice));
          }
        }
        R.modify(R.slot($, "wd"), "+", $.vefct);
        $.wsname = "⟪021975⟫";
      } else if (R.bool(R.eq(c.f.strpos($.itmk, "VF"), 0, true))) {
        if (R.bool((R.cmp($.wf, $.skill_minimum) < 0))) {
          $.vefct = R.copy($.itme);
        } else if (R.bool((R.cmp($.wf, $.skill_limit) < 0))) {
          $.vefct = R.copy(c.f.round((R.num($.itme) * R.num((R.num(1) - R.num(R.arithmetic((R.num($.wf) - R.num($.skill_minimum)), "/", (R.num($.skill_limit) - R.num($.skill_minimum)))))))));
        } else {
          $.vefct = 0;
        }
        if (R.bool((R.cmp($.vefct, 10) < 0))) {
          if (R.bool((R.cmp($.vefct, $.dice) < 0))) {
            $.vefct = (-R.num($.dice));
          }
        }
        R.modify(R.slot($, "wf"), "+", $.vefct);
        $.wsname = "⟪021976⟫";
      } else if (R.bool(R.eq(c.f.strpos($.itmk, "VS"), 0, true))) {
        $.bookpara = R.copy(c.f.get_clbpara((R.lookup($.data, (R.str("itmpara") + R.str($.itmn)), true) ?? "")));
        $.bookskill = R.copy((R.lookup($.bookpara, "wheelchair_skill", true) ?? $.itmsk));
        if (R.bool((R.bool((R.lookup($.bookpara, "wheelchair_skill") != null)) && R.bool((R.bool((R.bool(!R.bool(c.f.is_string($.bookskill))) || R.bool(!R.bool((R.lookup(R.lookup(c.globals, "wheelchair_skills", true), $.bookskill) != null))))) || R.bool(!R.bool(c.f.wheelchair_supported()))))))) {
          R.modify(R.slot($, "log"), ".", "⟪021977⟫<br>");
          return null;
        }
        if (R.bool((R.bool(!R.bool(!R.bool($.bookskill))) && R.bool((R.lookup($.cskills, $.bookskill) != null))))) {
          $.flag = R.copy(c.f.getclubskill($.bookskill, R.slot($, "clbpara")));
          if (R.bool($.flag)) {
            R.modify(R.slot($,"log"),".",event("bookTheory",{skill:'<span class="yellow">'+R.str(R.at(R.at($.cskills,$.bookskill),"name"))+'</span>'})+"<br>"+event("bookLearn",{skill:'<span class="yellow">'+R.str(R.at(R.at($.cskills,$.bookskill),"name"))+'</span>'})+"<br>"+event("bookFeast",{item:'<span class="red">'+R.str($.itm)+'</span>'})+"<br>");
            c.f.addnews($.now, (R.str("getsk_") + R.str($.bookskill)), $.name, $.itm, $.nick);
            if (R.bool((R.lookup($.bookpara, "wheelchair_skill") != null))) {
              c.f.wheelchair_log(R.at(R.at($.cskills, $.bookskill), "name"), (R.bool(R.eq($.bookskill, "wc_review", true)) ? "⟪021978⟫" : (R.str((R.str("⟪021979⟫ 1/") + R.str(R.arithmetic(1, "<<", c.f.wheelchair_penalty_count($.data))))) + R.str("⟪021980⟫"))));
            }
          } else {
            R.modify(R.slot($, "log"), ".", "⟪021779⟫<br>⟪021780⟫<br>");
          }
        } else {
          R.modify(R.slot($, "log"), ".", "⟪021981⟫<br>⟪021780⟫<br>");
        }
      }
      if (R.bool(($.vefct != null))) {
        if (R.bool((R.cmp($.vefct, 0) > 0))) {
          if (R.bool(c.f.function_exists("daily_bingo_event"))) {
            c.f.daily_bingo_event(R.slot($, "data"), 708);
          }
          R.modify(R.slot($,"log"),".","⟪021982⟫<br>"+event("actionImprove",{stat:$.wsname,amount:'<span class="yellow">'+R.str($.vefct)+'</span>'})+"<br>");
        } else if (R.bool(R.eq($.vefct, 0))) {
          R.modify(R.slot($, "log"), ".", "⟪021984⟫<br>⟪021983⟫<br>");
        } else {
          $.vefct = (-R.num($.vefct));
          R.modify(R.slot($,"log"),".","⟪021984⟫<br>⟪021985⟫<br>"+event("actionWeaken",{stat:$.wsname,amount:'<span class="red">'+R.str($.vefct)+'</span>'})+"<br>");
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
