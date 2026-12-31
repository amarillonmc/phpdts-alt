import {event} from "../../../engine/events.mjs"
// BUFFALO · include/game/item.nouveau_booster1.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  c.declare("fish_basket_write_slot", function rule_fish_basket_write_slot(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data","basket_position","remain_items"], [0]);
    try {
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      if (R.bool(!R.bool($.remain_items))) {
        R.child(R.slot($, "data"), (R.str("itm") + R.str($.basket_position))).value = "";
        R.child(R.slot($, "data"), (R.str("itmk") + R.str($.basket_position))).value = "";
        R.child(R.slot($, "data"), (R.str("itme") + R.str($.basket_position))).value = 0;
        R.child(R.slot($, "data"), (R.str("itms") + R.str($.basket_position))).value = 0;
        R.child(R.slot($, "data"), (R.str("itmsk") + R.str($.basket_position))).value = "";
        R.child(R.slot($, "data"), (R.str("itmpara") + R.str($.basket_position))).value = "";
        R.modify(R.slot($, "log"), ".", "⟪021732⟫<br>");
      } else {
        $.remain_items = R.copy(c.f.array_values($.remain_items));
        $.cnt = R.copy(c.f.count($.remain_items));
        R.child(R.slot($, "data"), (R.str("itme") + R.str($.basket_position))).value = R.copy($.cnt);
        R.child(R.slot($, "data"), (R.str("itms") + R.str($.basket_position))).value = R.copy($.cnt);
        R.child(R.slot($, "data"), (R.str("itmpara") + R.str($.basket_position))).value = R.copy(c.f.json_encode($.remain_items, c.constant("JSON_UNESCAPED_UNICODE")));
        R.modify(R.slot($,"log"),".",event("fishLeft",{basket:"⟦i02645⟧",count:$.cnt})+"<br>");
      }
      return null;
    } finally { R.release($); }
  });
  c.declare("fish_basket_count_cookable", function rule_fish_basket_count_cookable(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["basket_items"]);
    c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/fishing.func.php")), $, true, false);
    $.portions = 0;
    if (R.bool(!R.bool(c.f.is_array($.basket_items)))) {
      return 0;
    }
    const _loop1Source = $.basket_items;
    _loop1: for (const _loop1Key of R.keys(_loop1Source)) {
      c.tick();
      $.bi = R.copy(_loop1Source[_loop1Key]);
      if (R.bool((R.bool(!R.bool(!R.bool(R.lookup($.bi, "itm")))) && R.bool(c.f.fishing_is_cookable_fish(R.at($.bi, "itm")))))) {
        R.modify(R.slot($, "portions"), "+", (R.bool((R.bool((R.lookup($.bi, "itms") != null)) && R.bool(c.f.is_numeric(R.at($.bi, "itms"))))) ? c.f.max(1, R.int(R.at($.bi, "itms"))) : 1));
      }
    }
    return $.portions;
    return null;
  });
  c.declare("item_nouveau_booster1", function rule_item_nouveau_booster1(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["itmn","data"], [1]);
    try {
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      R.alias(R.slot($, "mode"), R.slot(c.globals, "mode"));
      R.alias(R.slot($, "cmd"), R.slot(c.globals, "cmd"));
      R.alias(R.slot($, "command"), R.slot(c.globals, "command"));
      R.alias(R.slot($, "nosta"), R.slot(c.globals, "nosta"));
      R.extract($, $.data, c.constant("EXTR_REFS"));
      if (R.bool((R.bool(c.f.in_array($.command, R.list(["choose_fish", "grill_fish", "soup_fish", "close_fish_basket"]), true)) && R.bool((R.lookup($.clbpara, "fish_basket") != null))))) {
        if (R.bool(R.eq($.command, "close_fish_basket", true))) {
          R.remove($.clbpara, "fish_basket");
          $.mode = "command";
          $.cmd = "";
          return true;
        }
        $.basket_position = R.int((R.lookup(R.lookup($.clbpara, "fish_basket", true), "position", true) ?? 0));
        if (R.bool((R.bool((R.bool((R.bool((R.bool((R.cmp($.basket_position, 1) < 0)) || R.bool((R.cmp($.basket_position, 6) > 0)))) || R.bool(!R.eq($[R.str((R.str("itm") + R.str($.basket_position)))], "⟦i02645⟧", true)))) || R.bool(!R.bool(c.f.in_array($[R.str((R.str("itmk") + R.str($.basket_position)))], R.list(["Z", "DA"]), true))))) || R.bool(!R.bool($[R.str((R.str("itms") + R.str($.basket_position)))]))))) {
          R.remove($.clbpara, "fish_basket");
          R.modify(R.slot($, "log"), ".", "⟪021735⟫<br>");
          $.mode = "command";
          $.cmd = "";
          return true;
        }
        if (R.bool(!R.bool(!R.bool($.itms0)))) {
          R.remove($.clbpara, "fish_basket");
          R.modify(R.slot($, "log"), ".", "⟪021736⟫<br>");
          $.mode = "command";
          $.cmd = "";
          return true;
        }
        $.basket_items = R.copy(c.f.json_decode($[R.str((R.str("itmpara") + R.str($.basket_position)))], true));
        if (R.bool((R.bool(!R.bool(c.f.is_array($.basket_items))) || R.bool(!R.bool($.basket_items))))) {
          R.remove($.clbpara, "fish_basket");
          R.modify(R.slot($, "log"), ".", "⟪021737⟫<br>");
          $.mode = "command";
          $.cmd = "";
          return true;
        }
        if (R.bool(R.eq($.command, "choose_fish", true))) {
          $.chosen_index = R.copy((R.bool((R.lookup(c.globals._POST, "choose") != null)) ? c.f.intval(R.at(c.globals._POST, "choose")) : (-R.num(1))));
          if (R.bool((R.bool((R.cmp($.chosen_index, 0) < 0)) || R.bool(!R.bool((R.lookup($.basket_items, $.chosen_index) != null)))))) {
            R.modify(R.slot($, "log"), ".", "⟪021738⟫<br>");
            $.mode = "command";
            $.cmd = "";
            return true;
          }
          $.chosen_item = R.copy(R.at($.basket_items, $.chosen_index));
          $.itm0 = R.copy(R.at($.chosen_item, "itm"));
          $.itmk0 = R.copy(R.at($.chosen_item, "itmk"));
          $.itme0 = R.copy(R.at($.chosen_item, "itme"));
          $.itms0 = R.copy(R.at($.chosen_item, "itms"));
          $.itmsk0 = R.copy(R.at($.chosen_item, "itmsk"));
          $.itmpara0 = R.copy((R.bool((R.lookup($.chosen_item, "itmpara") != null)) ? R.at($.chosen_item, "itmpara") : ""));
          R.remove($.basket_items, $.chosen_index);
          R.modify(R.slot($,"log"),".",event("fishExtract",{basket:"⟦i02645⟧",item:'<span class="yellow">'+R.str($.itm0)+'</span>'})+"<br>");
          c.f.fish_basket_write_slot(R.slot($, "data"), $.basket_position, $.basket_items);
          R.remove($.clbpara, "fish_basket");
          c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/itemmain.func.php")), $, true, false);
          $.mode = "command";
          $.cmd = "";
          c.f.itemget(R.slot($, "data"));
          return true;
        }
        c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/fishing.func.php")), $, true, false);
        $.cook_fish = R.record();
        $.remain_items = R.record();
        $.total_portions = 0;
        $.e_sum = 0;
        $.has_blowfish = false;
        const _loop2Source = $.basket_items;
        _loop2: for (const _loop2Key of R.keys(_loop2Source)) {
          c.tick();
          $.bi = R.copy(_loop2Source[_loop2Key]);
          if (R.bool((R.bool(!R.bool(!R.bool(R.lookup($.bi, "itm")))) && R.bool(c.f.fishing_is_cookable_fish(R.at($.bi, "itm")))))) {
            R.child(R.slot($, "cook_fish")).value = R.copy($.bi);
            $.qty = R.copy((R.bool((R.bool((R.lookup($.bi, "itms") != null)) && R.bool(c.f.is_numeric(R.at($.bi, "itms"))))) ? c.f.max(1, R.int(R.at($.bi, "itms"))) : 1));
            R.modify(R.slot($, "total_portions"), "+", $.qty);
            R.modify(R.slot($, "e_sum"), "+", (R.num(c.f.max(1, R.int(R.at($.bi, "itme")))) * R.num($.qty)));
            if (R.bool((R.bool(R.eq(c.f.strpos(R.str(R.at($.bi, "itmk")), "P"), 0, true)) || R.bool(R.eq(R.at($.bi, "itm"), "⟦i02962⟧", true))))) {
              $.has_blowfish = true;
            }
          } else {
            R.child(R.slot($, "remain_items")).value = R.copy($.bi);
          }
        }
        if (R.bool(R.eq($.command, "grill_fish", true))) {
          if (R.bool((R.cmp($.total_portions, 2) < 0))) {
            R.modify(R.slot($, "log"), ".", "<span class=\"yellow\">⟪021740⟫</span><br>");
            R.remove($.clbpara, "fish_basket");
            $.mode = "command";
            $.cmd = "";
            return true;
          }
          $.bites = R.copy(c.f.min(5, c.f.max(2, R.int(c.f.ceil(R.arithmetic($.total_portions, "/", 2))))));
          $.bite_eff = R.copy(c.f.min(2000, c.f.max(1, R.int(c.f.ceil(R.arithmetic((R.num($.e_sum) * R.num(1.25)), "/", $.bites))))));
          if (R.bool((R.bool($.has_blowfish) && R.bool(R.eq(R.int($.club), 8, true))))) {
            $.itm0 = "⟦i02665⟧";
            $.itmk0 = "HB";
            $.itme0 = R.copy($.bite_eff);
            $.itms0 = R.copy($.bites);
            $.itmsk0 = "";
            $.itmpara0 = "";
            $.remain_items = R.copy(c.f.fishing_merge_basket_entries($.remain_items, R.list([R.dict(["name", "⟦i00751⟧", "type", "Y", "effect", 1, "quantity", 1, "attribute", ""])])));
            R.modify(R.slot($, "log"), ".", "⟪021741⟫<br>");
            R.modify(R.slot($,"log"),".",event("fishTreat",{result:'<span class="yellow">'+R.str($.itm0)+'</span>',toxin:'<span class="purple">'+R.str("⟦i00751⟧")+'</span>'})+"<br>");
          } else if (R.bool($.has_blowfish)) {
            $.itm0 = "⟦i02666⟧";
            $.itmk0 = "PB";
            $.itme0 = R.copy($.bite_eff);
            $.itms0 = R.copy($.bites);
            $.itmsk0 = "";
            $.itmpara0 = "";
            R.modify(R.slot($, "log"), ".", "⟪021745⟫<br>");
            R.modify(R.slot($,"log"),".",event("fishUnsafe",{result:'<span class="purple">'+R.str($.itm0)+'</span>'})+"<br>");
          } else {
            $.itm0 = "⟦i02665⟧";
            $.itmk0 = "HB";
            $.itme0 = R.copy($.bite_eff);
            $.itms0 = R.copy($.bites);
            $.itmsk0 = "";
            $.itmpara0 = "";
            R.modify(R.slot($,"log"),".",event("fishGrill",{count:$.total_portions,result:'<span class="yellow">'+R.str($.itm0)+'</span>'})+"<br>");
          }
          c.f.fish_basket_write_slot(R.slot($, "data"), $.basket_position, $.remain_items);
          R.remove($.clbpara, "fish_basket");
          c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/itemmain.func.php")), $, true, false);
          $.mode = "command";
          $.cmd = "";
          c.f.itemget(R.slot($, "data"));
          return true;
        }
        if (R.bool(R.eq($.command, "soup_fish", true))) {
          $.pgroup_i = R.copy((R.bool(($.pgroup != null)) ? R.int($.pgroup) : 0));
          if (R.bool((R.bool((R.bool((R.bool(!R.eq($.pgroup_i, 0, true)) || R.bool(!R.eq(R.int($.pls), 34, true)))) || R.bool(!R.bool(c.f.function_exists("ending_routes_enabled"))))) || R.bool(!R.bool(c.f.ending_routes_enabled()))))) {
            R.modify(R.slot($, "log"), ".", "<span class=\"yellow\">⟪021750⟫</span><br>");
            R.remove($.clbpara, "fish_basket");
            $.mode = "command";
            $.cmd = "";
            return true;
          }
          if (R.bool((R.cmp($.total_portions, 1) < 0))) {
            R.modify(R.slot($, "log"), ".", "<span class=\"yellow\">⟪021751⟫</span><br>");
            R.remove($.clbpara, "fish_basket");
            $.mode = "command";
            $.cmd = "";
            return true;
          }
          $.bowl_eff = R.copy(c.f.min(3000, c.f.max(450, R.int(c.f.ceil(R.arithmetic(R.add((R.num($.e_sum) * R.num(1.6)), 300), "/", 3))))));
          $.itm0 = "⟦i02667⟧";
          $.itmk0 = "HB";
          $.itme0 = R.copy($.bowl_eff);
          $.itms0 = 3;
          $.itmsk0 = "Z";
          $.itmpara0 = "";
          $.cfg = R.copy(c.f.fishing_cfg());
          if (R.bool(!R.bool(!R.bool(R.lookup($.cfg, "fishing_stall_lines"))))) {
            R.modify(R.slot($, "log"), ".", (R.str((R.str("<span class=\"lime\">") + R.str(R.at(R.at($.cfg, "fishing_stall_lines"), c.f.array_rand(R.at($.cfg, "fishing_stall_lines")))))) + R.str("</span><br>")));
          }
          $.cleared = R.record();
          R.alias(R.slot($, "exdmginf"), R.slot(c.globals, "exdmginf"));
          const _loop3Source = R.list(["i", "p", "e"]);
          _loop3: for (const _loop3Key of R.keys(_loop3Source)) {
            c.tick();
            $.c_inf = R.copy(_loop3Source[_loop3Key]);
            if (R.bool(!R.eq(c.f.strpos(R.str($.inf), $.c_inf), false, true))) {
              $.inf = R.copy(c.f.str_replace($.c_inf, "", R.str($.inf)));
              R.child(R.slot($, "cleared")).value = R.copy((R.bool((R.lookup($.exdmginf, $.c_inf) != null)) ? R.at($.exdmginf, $.c_inf) : $.c_inf));
            }
          }
          if (R.bool((R.bool(($.mss != null)) && R.bool((R.cmp(R.int($.mss), 0) > 0))))) {
            $.ss = R.copy(c.f.min(R.int($.mss), R.add(R.int($.ss), 50)));
          }
          $.warm_msg = "⟪021752⟫";
          if (R.bool(!R.bool(!R.bool($.cleared)))) {
            R.modify(R.slot($, "warm_msg"), ".", (R.str((R.str("⟪021753⟫") + R.str(c.f.implode(event("list"), $.cleared)))) + R.str("⟪021754⟫")));
          }
          if (R.bool((R.bool(($.mss != null)) && R.bool((R.cmp(R.int($.mss), 0) > 0))))) {
            R.modify(R.slot($, "warm_msg"), ".", "⟪021755⟫");
          }
          R.modify(R.slot($, "log"), ".", (R.str((R.str("<span class=\"clan\">") + R.str($.warm_msg))) + R.str("⟪025704⟫</span><br>")));
          c.f.fish_basket_write_slot(R.slot($, "data"), $.basket_position, $.remain_items);
          R.remove($.clbpara, "fish_basket");
          c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/itemmain.func.php")), $, true, false);
          $.mode = "command";
          $.cmd = "";
          c.f.itemget(R.slot($, "data"));
          return true;
        }
      }
      if (R.bool((R.bool((R.bool(!R.bool(c.f.is_numeric($.itmn))) || R.bool((R.cmp(R.int($.itmn), 0) < 0)))) || R.bool((R.cmp(R.int($.itmn), 6) > 0))))) {
        return false;
      }
      $.itm = R.copy($[R.str((R.str("itm") + R.str($.itmn)))]);
      $.itmk = R.copy($[R.str((R.str("itmk") + R.str($.itmn)))]);
      $.itme = R.copy($[R.str((R.str("itme") + R.str($.itmn)))]);
      $.itms = R.copy($[R.str((R.str("itms") + R.str($.itmn)))]);
      $.itmsk = R.copy($[R.str((R.str("itmsk") + R.str($.itmn)))]);
      $.itmpara = R.copy($[R.str((R.str("itmpara") + R.str($.itmn)))]);
      if (R.bool((R.bool(R.eq($.itm, "⟦i02645⟧")) && R.bool(c.f.in_array($.itmk, R.list(["Z", "DA"]), true))))) {
        if (R.bool(R.eq(R.int($.itmn), 0, true))) {
          R.remove($.clbpara, "fish_basket");
          R.modify(R.slot($, "log"), ".", "⟪021756⟫<br>");
          $.mode = "command";
          $.cmd = "";
          return true;
        }
        $.basket_items = R.copy(c.f.json_decode($.itmpara, true));
        if (R.bool((R.bool(!R.bool($.basket_items)) || R.bool(!R.bool($.basket_items))))) {
          R.modify(R.slot($, "log"), ".", "⟪021757⟫<br>");
          return true;
        }
        $.pgroup_i = R.copy((R.bool(($.pgroup != null)) ? R.int($.pgroup) : 0));
        $.cookable_portions = R.copy(c.f.fish_basket_count_cookable($.basket_items));
        $.can_stall_soup = (R.bool((R.bool((R.bool((R.bool((R.cmp($.cookable_portions, 1) >= 0)) && R.bool(R.eq($.pgroup_i, 0, true)))) && R.bool(R.eq(R.int($.pls), 34, true)))) && R.bool(c.f.function_exists("ending_routes_enabled")))) && R.bool(c.f.ending_routes_enabled()));
        $.mode = "fish_basket";
        $.cmd = "";
        R.child(R.slot($, "clbpara"), "fish_basket").value = R.dict([
          "position", R.int($.itmn),
          "items", R.copy(c.f.array_values($.basket_items)),
          "cookable_portions", R.copy($.cookable_portions),
          "can_stall_soup", R.copy((R.bool($.can_stall_soup) ? 1 : 0))
        ]);
        return true;
      }
      if (R.bool((R.bool(R.eq($.itmk, "Y")) && R.bool(R.eq($.itm, "⟦i02963⟧"))))) {
        $.rv2 = R.copy((R.bool((R.lookup($.clbpara, "randver2") != null)) ? R.int(R.at($.clbpara, "randver2")) : 128));
        if (R.bool((R.bool((R.cmp($.rv2, 200) > 0)) && R.bool((R.cmp(c.f.mt_rand(1, 100), 50) <= 0))))) {
          $.gain = 1200;
          R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021758⟫</span><br>");
        } else {
          $.gain = R.copy(c.f.mt_rand(250, 750));
        }
        R.modify(R.slot($, "money"), "+", $.gain);
        R.modify(R.slot($, "rp"), "+", 18);
        R.modify(R.slot($,"log"),".",event("fishCoins",{pouch:'<span class="yellow">'+R.str($.itm)+'</span>',amount:'<span class="yellow">'+R.str($.gain)+'</span>'})+"<br>");
        R.modify(R.slot($, "log"), ".", "<span class=\"grey\">⟪021762⟫</span><br>");
        if (R.bool(!R.eq($[R.str((R.str("itms") + R.str($.itmn)))], $.nosta, true))) {
          R.increment(R.slot($, R.str((R.str("itms") + R.str($.itmn)))), -1, true);
          if (R.bool((R.cmp($[R.str((R.str("itms") + R.str($.itmn)))], 0) <= 0))) {
            $[R.str((R.str("itm") + R.str($.itmn)))] = R.copy(($[R.str((R.str("itmk") + R.str($.itmn)))] = R.copy(($[R.str((R.str("itmsk") + R.str($.itmn)))] = R.copy(($[R.str((R.str("itmpara") + R.str($.itmn)))] = ""))))));
            $[R.str((R.str("itme") + R.str($.itmn)))] = R.copy(($[R.str((R.str("itms") + R.str($.itmn)))] = 0));
          }
        }
        return true;
      }
      if (R.bool((R.bool(R.eq($.itmk, "Y")) && R.bool(R.eq($.itm, "⟦i02964⟧"))))) {
        $.oldsp = R.copy($.sp);
        $.addsp = R.copy(c.f.max(0, c.f.min((R.num($.msp) - R.num($.sp)), 300)));
        if (R.bool(c.f.function_exists("severe_heal_ratio"))) {
          $.addsp = R.int(c.f.floor((R.num($.addsp) * R.num(c.f.severe_heal_ratio($.data)))));
        }
        R.modify(R.slot($, "sp"), "+", $.addsp);
        if (R.bool(c.f.function_exists("erc_cap_sp"))) {
          c.f.erc_cap_sp(R.slot($, "data"));
          $.addsp = R.copy(c.f.max(0, (R.num($.sp) - R.num($.oldsp))));
        }
        $.rploss = R.copy(c.f.mt_rand(40, 100));
        $.rp = R.copy(c.f.max(0, (R.num(R.int($.rp)) - R.num($.rploss))));
        R.modify(R.slot($,"log"),".",event("fishWater",{bottle:'<span class="yellow">'+R.str($.itm)+'</span>',amount:'<span class="yellow">'+R.str($.addsp)+'</span>'})+"<br>");
        if (R.bool(!R.eq($[R.str((R.str("itms") + R.str($.itmn)))], $.nosta, true))) {
          R.increment(R.slot($, R.str((R.str("itms") + R.str($.itmn)))), -1, true);
          if (R.bool((R.cmp($[R.str((R.str("itms") + R.str($.itmn)))], 0) <= 0))) {
            $[R.str((R.str("itm") + R.str($.itmn)))] = R.copy(($[R.str((R.str("itmk") + R.str($.itmn)))] = R.copy(($[R.str((R.str("itmsk") + R.str($.itmn)))] = R.copy(($[R.str((R.str("itmpara") + R.str($.itmn)))] = ""))))));
            $[R.str((R.str("itme") + R.str($.itmn)))] = R.copy(($[R.str((R.str("itms") + R.str($.itmn)))] = 0));
          }
        }
        return true;
      }
      if (R.bool((R.bool(R.eq($.itmk, "Y")) && R.bool(R.eq($.itm, "⟦i02965⟧"))))) {
        $.has_internal = (R.bool(c.f.function_exists("severe_has")) && R.bool((R.bool(c.f.severe_has($.data, "bleeding")) || R.bool(c.f.severe_has($.data, "rupture")))));
        $.need_hp = (R.bool(!R.bool(R.lookup($.clbpara, "kimi_no_hp"))) && R.bool((R.cmp($.hp, $.mhp) < 0)));
        if (R.bool((R.bool(!R.bool($.has_internal)) && R.bool(!R.bool($.need_hp))))) {
          R.modify(R.slot($, "log"), ".", "⟪021766⟫<br>");
          return true;
        }
        if (R.bool((R.bool($.has_internal) && R.bool(c.f.function_exists("severe_cure"))))) {
          c.f.severe_cure(R.slot($, "data"), R.list(["bleeding", "rupture"]));
          R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021767⟫</span><br>");
          if (R.bool(c.f.function_exists("daily_bingo_event"))) {
            c.f.daily_bingo_event(R.slot($, "data"), 702);
          }
        }
        $.addhp = 0;
        if (R.bool((R.bool(!R.bool(R.lookup($.clbpara, "kimi_no_hp"))) && R.bool((R.cmp($.hp, $.mhp) < 0))))) {
          $.addhp = R.copy(c.f.max(0, c.f.min((R.num($.mhp) - R.num($.hp)), 800)));
          if (R.bool(c.f.function_exists("severe_heal_ratio"))) {
            $.addhp = R.int(c.f.floor((R.num($.addhp) * R.num(c.f.severe_heal_ratio($.data)))));
          }
          R.modify(R.slot($, "hp"), "+", $.addhp);
          if (R.bool((R.bool((R.cmp($.addhp, 0) > 0)) && R.bool((R.lookup($.clbpara, "tl_oncemore_used") != null))))) {
            R.remove($.clbpara, "tl_oncemore_used");
            R.modify(R.slot($, "log"), ".", "<span class='yellow'>⟪021768⟫</span><br>");
          }
        }
        R.modify(R.slot($,"log"),".",event("fishAid",{kit:'<span class="yellow">'+R.str($.itm)+'</span>',amount:'<span class="yellow">'+R.str($.addhp)+'</span>'})+"<br>");
        if (R.bool(!R.eq($[R.str((R.str("itms") + R.str($.itmn)))], $.nosta, true))) {
          R.increment(R.slot($, R.str((R.str("itms") + R.str($.itmn)))), -1, true);
          if (R.bool((R.cmp($[R.str((R.str("itms") + R.str($.itmn)))], 0) <= 0))) {
            $[R.str((R.str("itm") + R.str($.itmn)))] = R.copy(($[R.str((R.str("itmk") + R.str($.itmn)))] = R.copy(($[R.str((R.str("itmsk") + R.str($.itmn)))] = R.copy(($[R.str((R.str("itmpara") + R.str($.itmn)))] = ""))))));
            $[R.str((R.str("itme") + R.str($.itmn)))] = R.copy(($[R.str((R.str("itms") + R.str($.itmn)))] = 0));
          }
        }
        return true;
      }
      if (R.bool(R.eq($.itmk, "VS"))) {
        if (R.bool((R.bool(R.eq($.itm, "⟦i02201⟧")) && R.bool(R.eq($.itmsk, "tl_2ndchance"))))) {
          R.alias(R.slot($, "cskills"), R.slot(c.globals, "cskills"));
          R.alias(R.slot($, "now"), R.slot(c.globals, "now"));
          $.flag = R.copy(c.f.getclubskill("tl_2ndchance", R.slot($, "clbpara")));
          if (R.bool($.flag)) {
            R.modify(R.slot($,"log"),".",event("readRescue",{book:'<span class="red">'+R.str($.itm)+'</span>'})+"<br>");
            R.modify(R.slot($,"log"),".",event("readUnveils",{skill:'<span class="yellow">'+R.str(R.at(R.at($.cskills, "tl_2ndchance"), "name"))+'</span>'})+"<br>");
            R.modify(R.slot($,"log"),".",event("readLearnt",{skill:'<span class="yellow">'+R.str(R.at(R.at($.cskills, "tl_2ndchance"), "name"))+'</span>'})+"<br>");
            R.modify(R.slot($,"log"),".",event("readDevour",{book:'<span class="red">'+R.str($.itm)+'</span>'})+"<br>");
          } else {
            R.modify(R.slot($, "log"), ".", "⟪021779⟫<br>");
            R.modify(R.slot($, "log"), ".", "⟪021780⟫<br>");
          }
          $[R.str((R.str("itm") + R.str($.itmn)))] = "";
          $[R.str((R.str("itmk") + R.str($.itmn)))] = "";
          $[R.str((R.str("itmsk") + R.str($.itmn)))] = "";
          $[R.str((R.str("itme") + R.str($.itmn)))] = 0;
          $[R.str((R.str("itms") + R.str($.itmn)))] = 0;
          $[R.str((R.str("itmpara") + R.str($.itmn)))] = "";
          return true;
        }
        if (R.bool((R.bool(R.eq($.itm, "⟦i02200⟧")) && R.bool(R.eq($.itmsk, "tl_oncemore"))))) {
          R.alias(R.slot($, "cskills"), R.slot(c.globals, "cskills"));
          R.alias(R.slot($, "now"), R.slot(c.globals, "now"));
          $.flag = R.copy(c.f.getclubskill("tl_oncemore", R.slot($, "clbpara")));
          if (R.bool($.flag)) {
            R.modify(R.slot($,"log"),".",event("readReversal",{book:'<span class="red">'+R.str($.itm)+'</span>'})+"<br>");
            R.modify(R.slot($,"log"),".",event("readUnveils",{skill:'<span class="yellow">'+R.str(R.at(R.at($.cskills, "tl_oncemore"), "name"))+'</span>'})+"<br>");
            R.modify(R.slot($,"log"),".",event("readLearnt",{skill:'<span class="yellow">'+R.str(R.at(R.at($.cskills, "tl_oncemore"), "name"))+'</span>'})+"<br>");
            R.modify(R.slot($,"log"),".",event("readDevour",{book:'<span class="red">'+R.str($.itm)+'</span>'})+"<br>");
          } else {
            R.modify(R.slot($, "log"), ".", "⟪021779⟫<br>");
            R.modify(R.slot($, "log"), ".", "⟪021780⟫<br>");
          }
          $[R.str((R.str("itm") + R.str($.itmn)))] = "";
          $[R.str((R.str("itmk") + R.str($.itmn)))] = "";
          $[R.str((R.str("itmsk") + R.str($.itmn)))] = "";
          $[R.str((R.str("itme") + R.str($.itmn)))] = 0;
          $[R.str((R.str("itms") + R.str($.itmn)))] = 0;
          $[R.str((R.str("itmpara") + R.str($.itmn)))] = "";
          return true;
        }
        if (R.bool(R.eq($.itm, "⟦i02966⟧"))) {
          R.alias(R.slot($, "cskills"), R.slot(c.globals, "cskills"));
          R.alias(R.slot($, "now"), R.slot(c.globals, "now"));
          $.flag1 = R.copy(c.f.getclubskill("tl_2ndchance", R.slot($, "clbpara")));
          $.flag2 = R.copy(c.f.getclubskill("tl_oncemore", R.slot($, "clbpara")));
          if (R.bool((R.bool($.flag1) || R.bool($.flag2)))) {
            R.modify(R.slot($,"log"),".",event("readSurvive",{book:'<span class="red">'+R.str($.itm)+'</span>'})+"<br>");
            if (R.bool($.flag1)) {
              R.modify(R.slot($,"log"),".",event("readUnveils",{skill:'<span class="yellow">'+R.str(R.at(R.at($.cskills, "tl_2ndchance"), "name"))+'</span>'})+"<br>");
              R.modify(R.slot($,"log"),".",event("readLearnt",{skill:'<span class="yellow">'+R.str(R.at(R.at($.cskills, "tl_2ndchance"), "name"))+'</span>'})+"<br>");
            }
            if (R.bool($.flag2)) {
              R.modify(R.slot($,"log"),".",event("readBonus",{skill:'<span class="yellow">'+R.str(R.at(R.at($.cskills, "tl_oncemore"), "name"))+'</span>'})+"<br>");
              R.modify(R.slot($,"log"),".",event("readLearnt",{skill:'<span class="yellow">'+R.str(R.at(R.at($.cskills, "tl_oncemore"), "name"))+'</span>'})+"<br>");
            }
            R.modify(R.slot($,"log"),".",event("readDevour",{book:'<span class="red">'+R.str($.itm)+'</span>'})+"<br>");
          } else {
            R.modify(R.slot($, "log"), ".", "⟪021779⟫<br>");
            R.modify(R.slot($, "log"), ".", "⟪021780⟫<br>");
          }
          $[R.str((R.str("itm") + R.str($.itmn)))] = "";
          $[R.str((R.str("itmk") + R.str($.itmn)))] = "";
          $[R.str((R.str("itmsk") + R.str($.itmn)))] = "";
          $[R.str((R.str("itme") + R.str($.itmn)))] = 0;
          $[R.str((R.str("itms") + R.str($.itmn)))] = 0;
          $[R.str((R.str("itmpara") + R.str($.itmn)))] = "";
          return true;
        }
      }
      if (R.bool((R.bool(R.eq($.itm, "⟦i01711⟧")) && R.bool(R.eq($.itmk, "Y"))))) {
        if (R.bool((R.bool(!R.bool($.wep)) || R.bool(R.eq($.weps, 0))))) {
          R.modify(R.slot($,"log"),".",event("nukeEquip",{item:'<span class="red">'+R.str($.itm)+'</span>'})+"<br>");
          return true;
        }
        $.weapon_para = R.copy(c.f.get_itmpara($.weppara));
        if (R.bool(!R.bool(!R.bool(R.lookup($.weapon_para, "isNuclearWeapon"))))) {
          R.modify(R.slot($,"log"),".",event("nukeAlready",{weapon:'<span class="yellow">'+R.str($.wep)+'</span>'})+"<br>");
          return true;
        }
        R.child(R.slot($, "weapon_para"), "isNuclearWeapon").value = 1;
        $.weppara = R.copy($.weapon_para);
        if (R.bool(R.eq(c.objects.position($.wep, "radioactive"), false, true))) {
          $.wep = (R.str("⟦m00007⟧") + R.str($.wep));
        }
        R.modify(R.slot($,"log"),".",event("nuclearInstall",{item:'<span class="red">'+R.str($.itm)+'</span>'})+"<br>");
        R.modify(R.slot($,"log"),".",event("nukeReady",{weapon:'<span class="yellow">'+R.str($.wep)+'</span>'})+"<br>");
        $[R.str((R.str("itm") + R.str($.itmn)))] = "";
        $[R.str((R.str("itmk") + R.str($.itmn)))] = "";
        $[R.str((R.str("itmsk") + R.str($.itmn)))] = "";
        $[R.str((R.str("itme") + R.str($.itmn)))] = 0;
        $[R.str((R.str("itms") + R.str($.itmn)))] = 0;
        $[R.str((R.str("itmpara") + R.str($.itmn)))] = "";
        return true;
      }
      return false;
      return null;
    } finally { R.release($); }
  });
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  return 1;
}
