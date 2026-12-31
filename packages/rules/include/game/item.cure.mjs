import {event} from "../../../engine/events.mjs"
// BUFFALO · include/game/item.cure.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  c.declare("item_cure", function rule_item_cure(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["itmn","data"], [1]);
    try {
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      R.alias(R.slot($, "exdmginf"), R.slot(c.globals, "exdmginf"));
      R.alias(R.slot($, "ex_inf"), R.slot(c.globals, "ex_inf"));
      R.alias(R.slot($, "nosta"), R.slot(c.globals, "nosta"));
      R.extract($, $.data, c.constant("EXTR_REFS"));
      R.alias(R.slot($, "itm"), R.slot($, R.str((R.str("itm") + R.str($.itmn)))));
      R.alias(R.slot($, "itmk"), R.slot($, R.str((R.str("itmk") + R.str($.itmn)))));
      R.alias(R.slot($, "itme"), R.slot($, R.str((R.str("itme") + R.str($.itmn)))));
      R.alias(R.slot($, "itms"), R.slot($, R.str((R.str("itms") + R.str($.itmn)))));
      R.alias(R.slot($, "itmsk"), R.slot($, R.str((R.str("itmsk") + R.str($.itmn)))));
      $.ck = R.copy(c.f.substr($.itmk, 1, 1));
      $.flag = false;
      if (R.bool(R.eq($.ck, "a"))) {
        R.modify(R.slot($, "log"), ".", event("cureDose",{medicine:'<span class="red">'+R.str($.itm)+'</span>'})+"<br>");
        const _loop1Source = $.ex_inf;
        _loop1: for (const _loop1Key of R.keys(_loop1Source)) {
          c.tick();
          $.value = R.copy(_loop1Source[_loop1Key]);
          if (R.bool(!R.eq(c.f.strpos($.inf, $.value), false, true))) {
            $.inf = R.copy(c.f.str_replace($.value, "", $.inf));
            R.modify(R.slot($, "log"), ".", event("cureCondition",{condition:R.at($.exdmginf,$.value)})+"<br>");
            $.flag = true;
          }
        }
        if (R.bool(!R.bool($.flag))) {
          R.modify(R.slot($, "log"), ".", "⟪021532⟫<br>");
        }
      } else if (R.bool(c.f.in_array($.ck, $.ex_inf))) {
        R.modify(R.slot($, "log"), ".", event("cureFirst",{medicine:'<span class="red">'+R.str($.itm)+'</span>'}));
        if (R.bool(!R.eq(c.f.strpos($.inf, $.ck), false, true))) {
          $.inf = R.copy(c.f.str_replace($.ck, "", $.inf));
          $.flag = true;
          R.modify(R.slot($, "log"), ".", event("cureCondition",{condition:R.at($.exdmginf,$.ck)})+"<br>");
        }
        if (R.bool((R.bool((R.bool((R.bool(R.eq($.itm, "⟦i00797⟧", true)) && R.bool(R.eq($.itmk, "Cw", true)))) && R.bool(c.f.function_exists("severe_has")))) && R.bool(c.f.severe_has($.data, "nightmare"))))) {
          c.f.severe_cure(R.slot($, "data"), R.list(["nightmare"]));
          $.flag = true;
          R.modify(R.slot($, "log"), ".", "⟪021533⟫<br>");
        }
        if (R.bool(!R.bool($.flag))) {
          R.modify(R.slot($, "log"), ".", "⟪021534⟫<br>");
        }
      } else if (R.bool(R.eq($.ck, "x"))) {
        $.inf = "puiewhbaf";
        R.modify(R.slot($, "log"), ".", event("cureFirst",{medicine:'<span class="red">'+R.str($.itm)+'</span>'})+"<br>");
        R.modify(R.slot($,"log"),".",event("fakeMedicineFirst",{item:'<span class="red">'+R.str($.itm)+'</span>',effect:R.at($.exdmginf, "p")})+"<br>");
        R.modify(R.slot($,"log"),".",event("fakeMedicine",{item:'<span class="red">'+R.str($.itm)+'</span>',effect:R.at($.exdmginf, "u")})+"<br>");
        R.modify(R.slot($,"log"),".",event("fakeMedicine",{item:'<span class="red">'+R.str($.itm)+'</span>',effect:R.at($.exdmginf, "i")})+"<br>");
        R.modify(R.slot($,"log"),".",event("fakeMedicine",{item:'<span class="red">'+R.str($.itm)+'</span>',effect:R.at($.exdmginf, "e")})+"<br>");
        R.modify(R.slot($,"log"),".",event("fakeMedicineLast",{item:'<span class="red">'+R.str($.itm)+'</span>',effect:R.at($.exdmginf,"w")})+"<br>");
        R.modify(R.slot($, "log"), ".", "⟪021540⟫<br>");
        R.modify(R.slot($, "log"), ".", "⟪021541⟫<br>");
      } else {
        R.modify(R.slot($,"log"),".",event("medicineMystery",{item:'<span class="red">'+R.str($.itm)+'</span>'})+"<br>");
      }
      if (R.bool(R.eq(c.f.strpos($.inf, "p"), false, true))) {
        R.remove($.clbpara, "c25_poison_owner");
      }
      if (R.bool((R.bool($.flag) && R.bool(c.f.function_exists("daily_bingo_event"))))) {
        c.f.daily_bingo_event(R.slot($, "data"), 702);
      }
      if (R.bool(!R.eq($.itms, $.nosta))) {
        R.increment(R.slot($, "itms"), -1, true);
      }
      if (R.bool((R.cmp($.itms, 0) <= 0))) {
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
  return 1;
}
