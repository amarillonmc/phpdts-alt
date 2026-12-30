// BUFFALO · include/game/item.weapon.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  c.declare("item_weapon", function rule_item_weapon(..._args) {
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
      $.itmpara = R.copy(c.f.get_itmpara($[R.str((R.str("itmpara") + R.str($.itmn)))]));
      if (R.bool(R.eq(c.f.strpos($.itmk, "W"), 0, true))) {
        $.eqp = "wep";
        $.noeqp = "WN";
      } else if (R.bool(R.eq(c.f.strpos($.itmk, "DB"), 0, true))) {
        $.eqp = "arb";
        $.noeqp = "DN";
      } else if (R.bool(R.eq(c.f.strpos($.itmk, "DH"), 0, true))) {
        $.eqp = "arh";
        $.noeqp = "";
      } else if (R.bool(R.eq(c.f.strpos($.itmk, "DA"), 0, true))) {
        $.eqp = "ara";
        $.noeqp = "";
      } else if (R.bool(R.eq(c.f.strpos($.itmk, "DF"), 0, true))) {
        $.eqp = "arf";
        $.noeqp = "";
      } else if (R.bool(R.eq(c.f.strpos($.itmk, "A"), 0, true))) {
        $.eqp = "art";
        $.noeqp = "";
      } else if (R.bool(R.eq(c.f.strpos($.itmk, "ss"), 0, true))) {
        $.eqp = "art";
        $.noeqp = "";
      } else if (R.bool(R.eq(c.f.strpos($.itmk, "XX"), 0, true))) {
        $.eqp = "art";
        $.noeqp = "";
      } else if (R.bool(R.eq(c.f.strpos($.itmk, "XY"), 0, true))) {
        $.eqp = "art";
        $.noeqp = "";
      }
      if (R.bool(!R.bool(c.f.race_can_remove($.data, $.eqp)))) {
        R.modify(R.slot($, "log"), ".", "⟪022177⟫<br>");
        $.mode = "command";
        return null;
      }
      if (R.bool((R.bool(c.f.race_is($.data, 1)) && R.bool(c.f.in_array($.eqp, R.list(["ara", "arf"]), true))))) {
        $.chosen = R.copy((R.lookup(c.globals._POST, "equip_slot", true) ?? ""));
        if (R.bool((R.bool(c.f.is_string($.chosen)) && R.bool(c.f.in_array($.chosen, R.list(["ara", "arf"]), true))))) {
          $.eqp = R.copy($.chosen);
        } else if (R.bool(!R.bool(!R.bool(R.lookup($.data, (R.str($.eqp) + R.str("s"))))))) {
          $.other = R.copy((R.bool(R.eq($.eqp, "ara", true)) ? "arf" : "ara"));
          if (R.bool(!R.bool(R.lookup($.data, (R.str($.other) + R.str("s")))))) {
            $.eqp = R.copy($.other);
          }
        }
      }
      if (R.bool((R.bool((R.bool(R.eq($.artk, "XX")) || R.bool(R.eq($.artk, "XY")))) && R.bool(R.eq($.eqp, "art"))))) {
        R.modify(R.slot($, "log"), ".", "⟪022178⟫<br>");
        $.mode = "command";
        return null;
      }
      if (R.bool(c.f.in_array("V", c.f.get_itmsk_array($[R.str((R.str($.eqp) + R.str("sk")))])))) {
        R.modify(R.slot($, "log"), ".", ("⟪022179⟫" + R.str($[R.str($.eqp)]) + "⟪022180⟫<br>"));
        $.mode = "command";
        return null;
      }
      if (R.bool(c.f.in_array("V", c.f.get_itmsk_array($.itmsk)))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"grey\">⟪001975⟫</span><br>");
        c.f.getclubskill("inf_cursed", R.slot($, "clbpara"));
      }
      if (R.bool(!R.eq(c.f.strpos($.itmsk, "^"), false, true))) {
        $.itmnumlimit = R.copy((R.bool((R.cmp($.itme, $.itms) >= 0)) ? $.itms : $.itme));
      }
      if (R.bool((R.bool((R.bool($.noeqp) && R.bool(R.eq(c.f.strpos($[R.str((R.str($.eqp) + R.str("k")))], $.noeqp), 0, true)))) || R.bool((R.bool(!R.bool($[R.str((R.str($.eqp) + R.str("s")))])) && R.bool(!R.eq($[R.str((R.str($.eqp) + R.str("s")))], $.nosta, true))))))) {
        $[R.str($.eqp)] = R.copy($.itm);
        $[R.str((R.str($.eqp) + R.str("k")))] = R.copy($.itmk);
        $[R.str((R.str($.eqp) + R.str("e")))] = R.copy($.itme);
        $[R.str((R.str($.eqp) + R.str("s")))] = R.copy($.itms);
        $[R.str((R.str($.eqp) + R.str("sk")))] = R.copy($.itmsk);
        $[R.str((R.str($.eqp) + R.str("para")))] = R.copy($.itmpara);
        R.modify(R.slot($, "log"), ".", ("⟪007528⟫<span class=\"yellow\">" + R.str($.itm) + "</span>⟪025703⟫<br>"));
        $.itm = R.copy(($.itmk = R.copy(($.itmsk = ""))));
        $.itme = R.copy(($.itms = 0));
        $[R.str((R.str("itmpara") + R.str($.itmn)))] = "";
      } else {
        $.itmt = R.copy($[R.str($.eqp)]);
        $.itmkt = R.copy($[R.str((R.str($.eqp) + R.str("k")))]);
        $.itmet = R.copy($[R.str((R.str($.eqp) + R.str("e")))]);
        $.itmst = R.copy($[R.str((R.str($.eqp) + R.str("s")))]);
        $.itmskt = R.copy($[R.str((R.str($.eqp) + R.str("sk")))]);
        $.itmparat = R.copy($[R.str((R.str($.eqp) + R.str("para")))]);
        $[R.str($.eqp)] = R.copy($.itm);
        $[R.str((R.str($.eqp) + R.str("k")))] = R.copy($.itmk);
        $[R.str((R.str($.eqp) + R.str("e")))] = R.copy($.itme);
        $[R.str((R.str($.eqp) + R.str("s")))] = R.copy($.itms);
        $[R.str((R.str($.eqp) + R.str("sk")))] = R.copy($.itmsk);
        $[R.str((R.str($.eqp) + R.str("para")))] = R.copy($.itmpara);
        $.itm = R.copy($.itmt);
        $.itmk = R.copy($.itmkt);
        $.itme = R.copy($.itmet);
        $.itms = R.copy($.itmst);
        $.itmsk = R.copy($.itmskt);
        $.itmpara = R.copy($.itmparat);
        $[R.str((R.str("itmpara") + R.str($.itmn)))] = R.copy($.itmparat);
        R.modify(R.slot($, "log"), ".", ("⟪007530⟫<span class=\"red\">" + R.str($.itm) + "</span>⟪022181⟫<span class=\"yellow\">" + R.str($[R.str($.eqp)]) + "</span>⟪025703⟫<br>"));
      }
      if (R.bool((R.bool(R.eq($.eqp, "wep", true)) && R.bool(R.eq(R.int((R.lookup($.data, "nick", true) ?? 0)), 115, true))))) {
        c.f.title_reward_weapon(R.slot($, "data"));
      }
      c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/setitems.func.php")), $, true, false);
      c.f.process_set_item_effects(R.slot($, "data"), true);
      c.f.club25_item_trip(R.slot($, "data"), $.eqp);
      return null;
    } finally { R.release($); }
  });
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/club25.items.php")), $, true, false);
  c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/race.func.php")), $, true, true);
  return 1;
}
