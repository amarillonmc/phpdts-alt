import {event} from "../../../engine/events.mjs"
// BUFFALO · include/game/item.ammo.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  c.declare("item_ammo_bullets", function rule_item_ammo_bullets(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["itmn","data"], [1]);
    try {
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      R.alias(R.slot($, "mode"), R.slot(c.globals, "mode"));
      R.alias(R.slot($, "nosta"), R.slot(c.globals, "nosta"));
      R.extract($, $.data, c.constant("EXTR_REFS"));
      R.alias(R.slot($, "itm"), R.slot($, R.str((R.str("itm") + R.str($.itmn)))));
      R.alias(R.slot($, "itmk"), R.slot($, R.str((R.str("itmk") + R.str($.itmn)))));
      R.alias(R.slot($, "itme"), R.slot($, R.str((R.str("itme") + R.str($.itmn)))));
      R.alias(R.slot($, "itms"), R.slot($, R.str((R.str("itms") + R.str($.itmn)))));
      R.alias(R.slot($, "itmsk"), R.slot($, R.str((R.str("itmsk") + R.str($.itmn)))));
      if (R.bool((R.bool(!R.eq(c.f.strpos($.wepk, "WG"), 0, true)) && R.bool(!R.eq(c.f.strpos($.wepk, "WJ"), 0, true))))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"red\">⟪021473⟫</span><br>");
        $.mode = "command";
        return null;
      }
      if (R.bool(R.eq(c.f.strpos($.wepk, "WG"), false, true))) {
        if (R.bool(R.eq($.itmk, "GBh"))) {
          $.bulletnum = 3;
        } else {
          R.modify(R.slot($, "log"), ".", "<span class=\"red\">⟪021474⟫</span><br>");
          $.mode = "command";
          return null;
        }
      } else if (R.bool(!R.eq(c.f.strpos($.wepsk, "o"), false, true))) {
        R.modify(R.slot($,"log"),".",'<span class="red">'+R.str(event("ammoCannot",{weapon:$.wep}))+'</span>'+"<br>");
        $.mode = "command";
        return null;
      } else if (R.bool((R.bool(!R.eq(c.f.strpos($.wepsk, "e"), false, true)) || R.bool(!R.eq(c.f.strpos($.wepsk, "w"), false, true))))) {
        if (R.bool(R.eq($.itmk, "GBe"))) {
          $.bulletnum = 18;
        } else {
          R.modify(R.slot($, "log"), ".", "<span class=\"red\">⟪021474⟫</span><br>");
          $.mode = "command";
          return null;
        }
      } else if (R.bool((R.bool(!R.eq(c.f.strpos($.wepsk, "i"), false, true)) || R.bool(!R.eq(c.f.strpos($.wepsk, "u"), false, true))))) {
        if (R.bool(R.eq($.itmk, "GBi"))) {
          $.bulletnum = 18;
        } else {
          R.modify(R.slot($, "log"), ".", "<span class=\"red\">⟪021474⟫</span><br>");
          $.mode = "command";
          return null;
        }
      } else {
        if (R.bool(!R.eq(c.f.strpos($.wepsk, "r"), false, true))) {
          if (R.bool(R.eq($.itmk, "GBr"))) {
            $.bulletnum = 24;
          } else {
            R.modify(R.slot($, "log"), ".", "<span class=\"red\">⟪021474⟫</span><br>");
            $.mode = "command";
            return null;
          }
        } else {
          if (R.bool(R.eq($.itmk, "GB"))) {
            $.bulletnum = 12;
          } else {
            R.modify(R.slot($, "log"), ".", "<span class=\"red\">⟪021474⟫</span><br>");
            $.mode = "command";
            return null;
          }
        }
      }
      if (R.bool((R.bool(c.f.function_exists("elevator_has_skill")) && R.bool(c.f.elevator_has_skill($.data, 723))))) {
        R.modify(R.slot($, "bulletnum"), "*", c.f.elevator_skill_value(723, "capacity"));
      }
      if (R.bool(R.eq($.weps, $.nosta))) {
        $.weps = 0;
      }
      $.bullet = (R.num($.bulletnum) - R.num($.weps));
      if (R.bool((R.cmp($.bullet, 0) <= 0))) {
        R.modify(R.slot($,"log"),".",'<span class="red">'+R.str(event("ammoAlready",{weapon:$.wep}))+'</span>');
        return null;
      } else if (R.bool((R.cmp($.bullet, $.itms) >= 0))) {
        $.bullet = R.copy($.itms);
      }
      if (R.bool(!R.eq($.itms, $.nosta))) {
        R.modify(R.slot($, "itms"), "-", $.bullet);
        R.modify(R.slot($, "weps"), "+", $.bullet);
        R.modify(R.slot($,"log"),".",event("reloadGun",{weapon:'<span class="red">'+R.str($.wep)+'</span>',ammo:'<span class="red">'+R.str($.itm)+'</span>',again:'<span class="red">'+R.str($.wep)+'</span>',count:'<span class="yellow">'+R.str($.bullet)+'</span>'})+"<br>");
        if (R.bool((R.cmp($.itms, 0) <= 0))) {
          R.modify(R.slot($,"log"),".",event("itemSpent",{item:'<span class="red">'+R.str($.itm)+'</span>'})+"<br>");
          $.itm = R.copy(($.itmk = R.copy(($.itmsk = ""))));
          $.itme = R.copy(($.itms = 0));
        }
      } else {
        R.modify(R.slot($, "weps"), "+", $.bullet);
        R.modify(R.slot($,"log"),".",event("reloadGun",{weapon:'<span class="red">'+R.str($.wep)+'</span>',ammo:'<span class="red">'+R.str($.itm)+'</span>',again:'<span class="red">'+R.str($.wep)+'</span>',count:'<span class="yellow">'+R.str($.bullet)+'</span>'})+"<br>");
      }
      return null;
    } finally { R.release($); }
  });
  c.declare("item_ammo_arrows", function rule_item_ammo_arrows(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["itmn","data"], [1]);
    try {
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      R.alias(R.slot($, "mode"), R.slot(c.globals, "mode"));
      R.extract($, $.data, c.constant("EXTR_REFS"));
      R.alias(R.slot($, "itm"), R.slot($, R.str((R.str("itm") + R.str($.itmn)))));
      R.alias(R.slot($, "itmk"), R.slot($, R.str((R.str("itmk") + R.str($.itmn)))));
      R.alias(R.slot($, "itme"), R.slot($, R.str((R.str("itme") + R.str($.itmn)))));
      R.alias(R.slot($, "itms"), R.slot($, R.str((R.str("itms") + R.str($.itmn)))));
      R.alias(R.slot($, "itmsk"), R.slot($, R.str((R.str("itmsk") + R.str($.itmn)))));
      if (R.bool(!R.eq(c.f.strpos($.wepk, "WB"), 0, true))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"red b\">⟪021480⟫</span><br>");
        $.mode = "command";
        return null;
      } else if (R.bool((R.bool(R.int($.itmn)===0) && R.bool(!R.bool(!R.bool($.weps)))))) {
        R.modify(R.slot($, "log"), ".", "⟪021482⟫<span class=\"red b\">⟪021481⟫</span><br>");
        $.mode = "command";
        return null;
      } else {
        c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/item2.func.php")), $, true, false);
        c.f.itemuse_ugb(R.slot($,"data"),$.itmn);
      }
      return null;
    } finally { R.release($); }
  });
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  return 1;
}
