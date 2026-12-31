import {event} from "../../../engine/events.mjs"
// BUFFALO · include/game/item.radar.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  c.declare("item_radar_spend", function rule_item_radar_spend(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data","charge"], [0,1]);
    try {
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      R.increment(R.slot($, "charge"), -1, true);
      if (R.bool((R.bool((R.cmp((R.lookup(R.lookup($.data, "clbpara", true), "tr_48", true) ?? 0), 3) < 0)) && R.bool(c.f.title_reward_has($.data, 48))))) {
        R.child(R.child(R.slot($, "data"), "clbpara"), "tr_48").value = R.add((R.lookup(R.lookup($.data, "clbpara", true), "tr_48", true) ?? 0), 1);
        R.increment(R.slot($, "charge"), 1, true);
        R.modify(R.slot($,"log"),".",event("radarRefund")+"<br>");
      }
      return null;
    } finally { R.release($); }
  });
  c.declare("item_radar_old", function rule_item_radar_old(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["itmn","data"], [1]);
    try {
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      R.extract($, $.data, c.constant("EXTR_REFS"));
      R.alias(R.slot($, "itm"), R.slot($, R.str((R.str("itm") + R.str($.itmn)))));
      R.alias(R.slot($, "itmk"), R.slot($, R.str((R.str("itmk") + R.str($.itmn)))));
      R.alias(R.slot($, "itme"), R.slot($, R.str((R.str("itme") + R.str($.itmn)))));
      R.alias(R.slot($, "itms"), R.slot($, R.str((R.str("itms") + R.str($.itmn)))));
      R.alias(R.slot($, "itmsk"), R.slot($, R.str((R.str("itmsk") + R.str($.itmn)))));
      if (R.bool((R.cmp($.itme, 0) > 0))) {
        R.modify(R.slot($,"log"),".",event("useTool",{item:'<span class="red">'+R.str($.itm)+'</span>'})+"<br>");
        c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/item2.func.php")), $, true, false);
        if (R.bool((R.bool((R.bool(c.f.newradar($.itmsk)) && R.bool(c.f.in_array($.itm, R.list(["⟦i00599⟧", "⟦i00976⟧"]), true)))) && R.bool(c.f.function_exists("daily_bingo_event"))))) {
          c.f.daily_bingo_event(R.slot($, "data"), 701);
        }
        if (R.bool(!R.bool(c.f.title_search_window(R.slot($, "data"), 87)))) {
          c.f.item_radar_spend(R.slot($, "data"), R.slot($, "itme"));
        }
        if (R.bool((R.cmp($.itme, 0) <= 0))) {
          R.modify(R.slot($,"log"),".",event("radarOff",{device:$.itm})+"<br>");
        }
      } else {
        $.itme = 0;
        R.modify(R.slot($,"log"),".",event("radarEmpty",{device:$.itm})+"<br>");
      }
      return null;
    } finally { R.release($); }
  });
  c.declare("item_radar_new", function rule_item_radar_new(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["itmn","data"], [1]);
    try {
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      R.extract($, $.data, c.constant("EXTR_REFS"));
      R.alias(R.slot($, "itm"), R.slot($, R.str((R.str("itm") + R.str($.itmn)))));
      R.alias(R.slot($, "itmk"), R.slot($, R.str((R.str("itmk") + R.str($.itmn)))));
      R.alias(R.slot($, "itme"), R.slot($, R.str((R.str("itme") + R.str($.itmn)))));
      R.alias(R.slot($, "itms"), R.slot($, R.str((R.str("itms") + R.str($.itmn)))));
      R.alias(R.slot($, "itmsk"), R.slot($, R.str((R.str("itmsk") + R.str($.itmn)))));
      if (R.bool((R.cmp($.itme, 0) > 0))) {
        R.modify(R.slot($,"log"),".",event("useTool",{item:'<span class="red">'+R.str($.itm)+'</span>'})+"<br>");
        c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/item2.func.php")), $, true, false);
        if (R.bool((R.bool((R.bool(c.f.newradar($.itmsk)) && R.bool(c.f.in_array($.itm, R.list(["⟦i00599⟧", "⟦i00976⟧"]), true)))) && R.bool(c.f.function_exists("daily_bingo_event"))))) {
          c.f.daily_bingo_event(R.slot($, "data"), 701);
        }
        if (R.bool(c.f.title_search_window(R.slot($, "data"), 87))) {
          return null;
        }
        if (R.bool(R.eq($.club, 7))) {
          $.e_dice = R.copy(c.f.rand(0, 1));
          if (R.bool(R.eq($.e_dice, 1))) {
            R.modify(R.slot($,"log"),".",event("radarCost",{device:'<span class="yellow">'+R.str($.itm)+'</span>'})+"<br>");
            c.f.item_radar_spend(R.slot($, "data"), R.slot($, "itme"));
          } else {
            R.modify(R.slot($,"log"),".",event("radarQuick",{device:'<span class="yellow">'+R.str($.itm)+'</span>'})+"<br>");
          }
        } else {
          R.modify(R.slot($,"log"),".",event("radarCost",{device:'<span class="yellow">'+R.str($.itm)+'</span>'})+"<br>");
          c.f.item_radar_spend(R.slot($, "data"), R.slot($, "itme"));
        }
        if (R.bool((R.cmp($.itme, 0) <= 0))) {
          R.modify(R.slot($,"log"),".",event("radarOff",{device:$.itm})+"<br>");
        }
      } else {
        $.itme = 0;
        R.modify(R.slot($,"log"),".",event("radarEmpty",{device:$.itm})+"<br>");
      }
      return null;
    } finally { R.release($); }
  });
  c.declare("item_battery", function rule_item_battery(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["itmn","data"], [1]);
    try {
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      R.alias(R.slot($, "elec_cap"), R.slot(c.globals, "elec_cap"));
      R.extract($, $.data, c.constant("EXTR_REFS"));
      R.alias(R.slot($, "itm"), R.slot($, R.str((R.str("itm") + R.str($.itmn)))));
      R.alias(R.slot($, "itmk"), R.slot($, R.str((R.str("itmk") + R.str($.itmn)))));
      R.alias(R.slot($, "itme"), R.slot($, R.str((R.str("itme") + R.str($.itmn)))));
      R.alias(R.slot($, "itms"), R.slot($, R.str((R.str("itms") + R.str($.itmn)))));
      R.alias(R.slot($, "itmsk"), R.slot($, R.str((R.str("itmsk") + R.str($.itmn)))));
      $.flag = false;
      $.bat_kind = R.copy(c.f.substr($.itmk, 1, 1));
      _loop1: for (($.i = 1); R.bool(((R.cmp($.i, 6) <= 0))); R.increment(R.slot($, "i"), 1, true)) {
        c.tick();
        if (R.bool((R.bool(R.eq($[R.str((R.str("itmk") + R.str($.i)))], (R.str("E") + R.str($.bat_kind)))) && R.bool($[R.str((R.str("itms") + R.str($.i)))])))) {
          if (R.bool((R.cmp($[R.str((R.str("itme") + R.str($.i)))], $.elec_cap) >= 0))) {
            R.modify(R.slot($,"log"),".",event("batteryCap",{slot:$.i,device:'<span class="yellow">'+R.str($["itm"+R.str($.i)])+'</span>'})+"<br>");
          } else {
            R.modify(R.slot($, R.str((R.str("itme") + R.str($.i)))), "+", $.itme);
            if (R.bool((R.cmp($[R.str((R.str("itme") + R.str($.i)))], $.elec_cap) > 0))) {
              $[R.str((R.str("itme") + R.str($.i)))] = R.copy($.elec_cap);
            }
            R.increment(R.slot($, "itms"), -1, true);
            $.flag = true;
            if (R.bool((R.bool((R.cmp($.itme, 0) > 0)) && R.bool(c.f.function_exists("daily_bingo_event"))))) {
              c.f.daily_bingo_event(R.slot($, "data"), 706);
            }
            R.modify(R.slot($,"log"),".",event("batteryTop",{slot:$.i,device:'<span class="yellow">'+R.str($["itm"+R.str($.i)])+'</span>'}));
            break _loop1;
          }
        }
      }
      if (R.bool(!R.bool($.flag))) {
        R.modify(R.slot($, "log"), ".", "⟪021950⟫<br>");
      }
      if (R.bool((R.bool((R.cmp($.itms, 0) <= 0)) && R.bool($.itm)))) {
        R.modify(R.slot($,"log"),".",event("itemSpent",{item:'<span class="red">'+R.str($.itm)+'</span>'})+"<br>");
        $.itm = R.copy(($.itmk = R.copy(($.itmsk = ""))));
        $.itme = R.copy(($.itms = 0));
      }
      return null;
    } finally { R.release($); }
  });
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/title_search.func.php")), $, true, true);
  return 1;
}
