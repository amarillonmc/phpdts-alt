import {event} from "../../../engine/events.mjs"
// BUFFALO · include/game/item.recovery.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  c.declare("title_reward_breakfast", function rule_title_reward_breakfast(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data","food"], [0]);
    try {
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      if (R.bool((R.bool((R.cmp(R.at($.data, "hp"), 0) <= 0)) || R.bool(!R.bool(c.f.title_reward_has($.data, 100)))))) {
        return null;
      }
      $.foods = R.dict(["⟦i01127⟧", "cookie", "⟦i00589⟧", "jam"]);
      if (R.bool((R.bool(!R.bool((R.lookup($.foods, $.food) != null))) || R.bool(!R.bool(!R.bool(R.lookup(R.lookup(R.lookup($.data, "clbpara", true), "tr_100", true), R.at($.foods, $.food)))))))) {
        return null;
      }
      R.child(R.child(R.child(R.slot($, "data"), "clbpara"), "tr_100"), R.at($.foods, $.food)).value = 1;
      $.hpup = R.copy((R.bool(!R.bool(R.lookup(R.lookup($.data, "clbpara", true), "kimi_no_hp"))) ? c.f.max(0, c.f.min(200, (R.num(R.at($.data, "mhp")) - R.num(R.at($.data, "hp"))))) : 0));
      $.spup = R.copy(c.f.max(0, c.f.min(200, (R.num(R.at($.data, "msp")) - R.num(R.at($.data, "sp"))))));
      R.modify(R.child(R.slot($, "data"), "hp"), "+", $.hpup);
      R.modify(R.child(R.slot($, "data"), "sp"), "+", $.spup);
      R.modify(R.slot($, "log"), ".", ("⟪021951⟫" + R.str($.hpup) + "⟪021842⟫" + R.str($.spup) + "⟪010349⟫<br>"));
      if (R.bool(R.eq(c.f.count(R.at(R.at($.data, "clbpara"), "tr_100")), 2))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021952⟫</span><br>");
      }
      return null;
    } finally { R.release($); }
  });
  c.declare("item_recovery_stamina", function rule_item_recovery_stamina(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["itmn","data"], [1]);
    try {
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      R.alias(R.slot($, "nosta"), R.slot(c.globals, "nosta"));
      R.extract($, $.data, c.constant("EXTR_REFS"));
      R.alias(R.slot($, "itm"), R.slot($, R.str((R.str("itm") + R.str($.itmn)))));
      R.alias(R.slot($, "itmk"), R.slot($, R.str((R.str("itmk") + R.str($.itmn)))));
      R.alias(R.slot($, "itme"), R.slot($, R.str((R.str("itme") + R.str($.itmn)))));
      R.alias(R.slot($, "itms"), R.slot($, R.str((R.str("itms") + R.str($.itmn)))));
      R.alias(R.slot($, "itmsk"), R.slot($, R.str((R.str("itmsk") + R.str($.itmn)))));
      if (R.bool((R.cmp($.sp, $.msp) < 0))) {
        if (R.bool(!R.bool(c.f.club25_item_hide($.itmn, R.slot($, "data"))))) {
          return null;
        }
        $.oldsp = R.copy($.sp);
        if (R.bool(R.eq($.club, 12))) {
          $.spup = R.copy(c.f.round((R.num($.itme) * R.num(1.25))));
        } else {
          $.spup = R.copy($.itme);
        }
        $.fish_mult = R.copy(c.f.fishing_fishfolk_food_mult($.data, $.itm));
        if (R.bool((R.cmp($.fish_mult, 1.0) > 0))) {
          $.spup = R.copy(c.f.round((R.num($.spup) * R.num($.fish_mult))));
        }
        $.addsp = R.copy((R.bool((R.cmp((R.num($.msp) - R.num($.sp)), $.spup) < 0)) ? (R.num($.msp) - R.num($.sp)) : $.spup));
        if (R.bool(R.eq(R.at($.clbpara, "BGMBrand"), "rixolamal"))) {
          $.addsp = R.copy(c.f.diceroll($.itme));
          R.modify(R.slot($, "log"), ".", "⟪021953⟫<br>");
        }
        if (R.bool(c.f.function_exists("severe_heal_ratio"))) {
          $.addsp = R.int(c.f.floor((R.num($.addsp) * R.num(c.f.severe_heal_ratio($.data)))));
        }
        if (R.bool(c.f.function_exists("laika_watch_heal_ratio"))) {
          $.addsp = R.int(c.f.floor((R.num($.addsp) * R.num(c.f.laika_watch_heal_ratio($.data)))));
        }
        if (R.bool((R.cmp($.addsp, 0) > 0))) {
          R.modify(R.slot($, "sp"), "+", $.addsp);
        } else {
          $.addsp = 0;
        }
        if (R.bool(c.f.function_exists("erc_cap_sp"))) {
          c.f.erc_cap_sp(R.slot($, "data"));
          $.addsp = R.copy(c.f.max(0, (R.num($.sp) - R.num($.oldsp))));
        }
        R.modify(R.slot($,"log"),".",event("recoverStamina",{item:'<span class="red">'+R.str($.itm)+'</span>',points:'<span class="yellow">'+R.str($.addsp)+'</span>'})+"<br>");
        if (R.bool(!R.bool($.type))) {
          R.child(R.slot($, "clbpara"), "vanity_food_cnt").value = R.add(R.int((R.lookup($.clbpara, "vanity_food_cnt", true) ?? 0)), 1);
        }
        if (R.bool(R.eq($.itm, "⟦i00589⟧"))) {
          R.child(R.child(R.slot($, "clbpara"), "achvars"), "eat_jelly").value = 1;
          c.f.title_reward_breakfast(R.slot($, "data"), $.itm);
        }
        if (R.bool(!R.eq($.itms, $.nosta))) {
          R.increment(R.slot($, "itms"), -1, true);
          if (R.bool((R.cmp($.itms, 0) <= 0))) {
            R.modify(R.slot($,"log"),".",event("itemSpent",{item:'<span class="red">'+R.str($.itm)+'</span>'})+"<br>");
            $.itm = R.copy(($.itmk = R.copy(($.itmsk = ""))));
            $.itme = R.copy(($.itms = 0)); R.put($.data,"itmpara"+$.itmn,"");
          }
        }
      } else {
        R.modify(R.slot($, "log"), ".", "⟪021954⟫<br>");
      }
      return null;
    } finally { R.release($); }
  });
  c.declare("item_recovery_health", function rule_item_recovery_health(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["itmn","data"], [1]);
    try {
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      R.alias(R.slot($, "nosta"), R.slot(c.globals, "nosta"));
      R.extract($, $.data, c.constant("EXTR_REFS"));
      if (R.bool(!R.bool(!R.bool(R.lookup($.clbpara, "kimi_no_hp"))))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"grey\">⟪021955⟫</span><br>");
        return null;
      }
      R.alias(R.slot($, "itm"), R.slot($, R.str((R.str("itm") + R.str($.itmn)))));
      R.alias(R.slot($, "itmk"), R.slot($, R.str((R.str("itmk") + R.str($.itmn)))));
      R.alias(R.slot($, "itme"), R.slot($, R.str((R.str("itme") + R.str($.itmn)))));
      R.alias(R.slot($, "itms"), R.slot($, R.str((R.str("itms") + R.str($.itmn)))));
      R.alias(R.slot($, "itmsk"), R.slot($, R.str((R.str("itmsk") + R.str($.itmn)))));
      if (R.bool((R.cmp($.hp, $.mhp) < 0))) {
        if (R.bool(!R.bool(c.f.club25_item_hide($.itmn, R.slot($, "data"))))) {
          return null;
        }
        $.oldhp = R.copy($.hp);
        if (R.bool(R.eq($.club, 12))) {
          $.hpup = R.copy(c.f.round((R.num($.itme) * R.num(1.25))));
        } else {
          $.hpup = R.copy($.itme);
        }
        $.fish_mult = R.copy(c.f.fishing_fishfolk_food_mult($.data, $.itm));
        if (R.bool((R.cmp($.fish_mult, 1.0) > 0))) {
          $.hpup = R.copy(c.f.round((R.num($.hpup) * R.num($.fish_mult))));
        }
        $.addhp = R.copy((R.bool((R.cmp((R.num($.mhp) - R.num($.hp)), $.hpup) < 0)) ? (R.num($.mhp) - R.num($.hp)) : $.hpup));
        if (R.bool(R.eq(R.at($.clbpara, "BGMBrand"), "rixolamal"))) {
          $.addhp = R.copy(c.f.diceroll($.itme));
          R.modify(R.slot($, "log"), ".", "⟪021956⟫<br>");
        }
        if (R.bool(c.f.function_exists("severe_heal_ratio"))) {
          $.addhp = R.int(c.f.floor((R.num($.addhp) * R.num(c.f.severe_heal_ratio($.data)))));
        }
        if (R.bool(c.f.function_exists("laika_watch_heal_ratio"))) {
          $.addhp = R.int(c.f.floor((R.num($.addhp) * R.num(c.f.laika_watch_heal_ratio($.data)))));
        }
        if (R.bool((R.cmp($.addhp, 0) > 0))) {
          R.modify(R.slot($, "hp"), "+", $.addhp);
          if (R.bool((R.lookup($.clbpara, "tl_oncemore_used") != null))) {
            R.remove($.clbpara, "tl_oncemore_used");
            R.modify(R.slot($, "log"), ".", "<span class='yellow'>⟪021768⟫</span><br>");
          }
        } else {
          $.addhp = 0;
        }
        R.modify(R.slot($,"log"),".",event("recoverHealth",{item:'<span class="red">'+R.str($.itm)+'</span>',points:'<span class="yellow">'+R.str($.addhp)+'</span>'})+"<br>");
        if (R.bool(!R.bool($.type))) {
          R.child(R.slot($, "clbpara"), "vanity_food_cnt").value = R.add(R.int((R.lookup($.clbpara, "vanity_food_cnt", true) ?? 0)), 1);
        }
        if (R.bool(!R.eq($.itms, $.nosta))) {
          R.increment(R.slot($, "itms"), -1, true);
          if (R.bool((R.cmp($.itms, 0) <= 0))) {
            R.modify(R.slot($,"log"),".",event("itemSpent",{item:'<span class="red">'+R.str($.itm)+'</span>'})+"<br>");
            $.itm = R.copy(($.itmk = R.copy(($.itmsk = ""))));
            $.itme = R.copy(($.itms = 0)); R.put($.data,"itmpara"+$.itmn,"");
          }
        }
      } else {
        R.modify(R.slot($, "log"), ".", "⟪021957⟫<br>");
      }
      return null;
    } finally { R.release($); }
  });
  c.declare("item_recovery_soul_increase", function rule_item_recovery_soul_increase(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["itmn","data"], [1]);
    try {
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      R.alias(R.slot($, "nosta"), R.slot(c.globals, "nosta"));
      R.extract($, $.data, c.constant("EXTR_REFS"));
      if (R.bool(!R.bool(!R.bool(R.lookup($.clbpara, "kimi_no_ss"))))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"grey\">⟪021958⟫</span><br>");
        return null;
      }
      R.alias(R.slot($, "itm"), R.slot($, R.str((R.str("itm") + R.str($.itmn)))));
      R.alias(R.slot($, "itmk"), R.slot($, R.str((R.str("itmk") + R.str($.itmn)))));
      R.alias(R.slot($, "itme"), R.slot($, R.str((R.str("itme") + R.str($.itmn)))));
      R.alias(R.slot($, "itms"), R.slot($, R.str((R.str("itms") + R.str($.itmn)))));
      R.alias(R.slot($, "itmsk"), R.slot($, R.str((R.str("itmsk") + R.str($.itmn)))));
      R.modify(R.slot($, "mss"), "+", $.itme);
      R.modify(R.slot($, "ss"), "+", $.itme);
      R.modify(R.slot($,"log"),".",event("gainSong",{item:'<span class="red">'+R.str($.itm)+'</span>',points:'<span class="yellow">'+R.str($.itme)+'</span>'})+"<br>");
      if (R.bool(R.eq(R.at($.clbpara, "BGMBrand"), "lila"))) {
        $.check = R.copy(c.f.diceroll(20));
        if (R.bool((R.cmp($.check, 17) > 0))) {
          R.modify(R.slot($, "log"), ".", "<span class=\"clan\">⟪021961⟫<br>⟪021962⟫<br></span>");
          R.modify(R.slot($, "mss"), "+", (R.num($.check) * R.num(2)));
          R.modify(R.slot($, "ss"), "+", (R.num($.check) * R.num(2)));
        }
      }
      if (R.bool(!R.eq($.itms, $.nosta))) {
        R.increment(R.slot($, "itms"), -1, true);
        if (R.bool((R.cmp($.itms, 0) <= 0))) {
          R.modify(R.slot($,"log"),".",event("itemSpent",{item:'<span class="red">'+R.str($.itm)+'</span>'})+"<br>");
          $.itm = R.copy(($.itmk = R.copy(($.itmsk = ""))));
          $.itme = R.copy(($.itms = 0)); R.put($.data,"itmpara"+$.itmn,"");
        }
      }
      return null;
    } finally { R.release($); }
  });
  c.declare("item_recovery_soul", function rule_item_recovery_soul(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["itmn","data"], [1]);
    try {
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      R.alias(R.slot($, "nosta"), R.slot(c.globals, "nosta"));
      R.extract($, $.data, c.constant("EXTR_REFS"));
      if (R.bool(!R.bool(!R.bool(R.lookup($.clbpara, "kimi_no_ss"))))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"grey\">⟪021963⟫</span><br>");
        return null;
      }
      R.alias(R.slot($, "itm"), R.slot($, R.str((R.str("itm") + R.str($.itmn)))));
      R.alias(R.slot($, "itmk"), R.slot($, R.str((R.str("itmk") + R.str($.itmn)))));
      R.alias(R.slot($, "itme"), R.slot($, R.str((R.str("itme") + R.str($.itmn)))));
      R.alias(R.slot($, "itms"), R.slot($, R.str((R.str("itms") + R.str($.itmn)))));
      R.alias(R.slot($, "itmsk"), R.slot($, R.str((R.str("itmsk") + R.str($.itmn)))));
      $.ssup = R.copy($.itme);
      if (R.bool((R.cmp($.ss, $.mss) < 0))) {
        $.oldss = R.copy($.ss);
        R.modify(R.slot($, "ss"), "+", $.ssup);
        $.ss = R.copy((R.bool((R.cmp($.ss, $.mss) > 0)) ? $.mss : $.ss));
        $.oldss = (R.num($.ss) - R.num($.oldss));
        R.modify(R.slot($,"log"),".",event("recoverSong",{item:'<span class="red">'+R.str($.itm)+'</span>',points:'<span class="yellow">'+R.str($.oldss)+'</span>'})+"<br>");
        if (R.bool(!R.eq($.itms, $.nosta))) {
          R.increment(R.slot($, "itms"), -1, true);
          if (R.bool((R.cmp($.itms, 0) <= 0))) {
            R.modify(R.slot($,"log"),".",event("itemSpent",{item:'<span class="red">'+R.str($.itm)+'</span>'})+"<br>");
            $.itm = R.copy(($.itmk = R.copy(($.itmsk = ""))));
            $.itme = R.copy(($.itms = 0)); R.put($.data,"itmpara"+$.itmn,"");
          }
        }
      } else {
        R.modify(R.slot($, "log"), ".", "⟪021964⟫<br>");
      }
      return null;
    } finally { R.release($); }
  });
  c.declare("item_recovery_rage", function rule_item_recovery_rage(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["itmn","data"], [1]);
    try {
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      R.alias(R.slot($, "nosta"), R.slot(c.globals, "nosta"));
      R.alias(R.slot($, "gamecfg"), R.slot(c.globals, "gamecfg"));
      R.extract($, $.data, c.constant("EXTR_REFS"));
      R.alias(R.slot($, "itm"), R.slot($, R.str((R.str("itm") + R.str($.itmn)))));
      R.alias(R.slot($, "itmk"), R.slot($, R.str((R.str("itmk") + R.str($.itmn)))));
      R.alias(R.slot($, "itme"), R.slot($, R.str((R.str("itme") + R.str($.itmn)))));
      R.alias(R.slot($, "itms"), R.slot($, R.str((R.str("itms") + R.str($.itmn)))));
      R.alias(R.slot($, "itmsk"), R.slot($, R.str((R.str("itmsk") + R.str($.itmn)))));
      $.rageup = R.copy($.itme);
      c.include(c.f.config("gamecfg", $.gamecfg), $, false, true);
      if (R.bool((R.cmp($.rage, $.mrage) < 0))) {
        $.oldrage = R.copy($.rage);
        R.modify(R.slot($, "rage"), "+", $.rageup);
        $.rage = R.copy((R.bool((R.cmp($.rage, $.mrage) > 0)) ? $.mrage : $.rage));
        $.oldrage = (R.num($.rage) - R.num($.oldrage));
        R.modify(R.slot($,"log"),".",event("gainRage",{item:'<span class="red">'+R.str($.itm)+'</span>',points:'<span class="yellow b">'+R.str($.oldrage)+'</span>'})+"<br>");
        if (R.bool(!R.eq($.itms, $.nosta))) {
          R.increment(R.slot($, "itms"), -1, true);
          if (R.bool((R.cmp($.itms, 0) <= 0))) {
            R.modify(R.slot($,"log"),".",event("itemSpent",{item:'<span class="red">'+R.str($.itm)+'</span>'})+"<br>");
            $.itm = R.copy(($.itmk = R.copy(($.itmsk = ""))));
            $.itme = R.copy(($.itms = 0)); R.put($.data,"itmpara"+$.itmn,"");
          }
        }
      } else {
        R.modify(R.slot($, "log"), ".", "⟪021967⟫<br>");
      }
      return null;
    } finally { R.release($); }
  });
  c.declare("item_recovery_both", function rule_item_recovery_both(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["itmn","data"], [1]);
    try {
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      R.alias(R.slot($, "nosta"), R.slot(c.globals, "nosta"));
      R.extract($, $.data, c.constant("EXTR_REFS"));
      R.alias(R.slot($, "itm"), R.slot($, R.str((R.str("itm") + R.str($.itmn)))));
      R.alias(R.slot($, "itmk"), R.slot($, R.str((R.str("itmk") + R.str($.itmn)))));
      R.alias(R.slot($, "itme"), R.slot($, R.str((R.str("itme") + R.str($.itmn)))));
      R.alias(R.slot($, "itms"), R.slot($, R.str((R.str("itms") + R.str($.itmn)))));
      R.alias(R.slot($, "itmsk"), R.slot($, R.str((R.str("itmsk") + R.str($.itmn)))));
      $.heal_internal = (R.bool((R.bool(R.eq($.itm, "⟦i00437⟧", true)) && R.bool(c.f.function_exists("severe_has")))) && R.bool((R.bool(c.f.severe_has($.data, "bleeding")) || R.bool(c.f.severe_has($.data, "rupture")))));
      if (R.bool((R.bool((R.bool((R.cmp($.hp, $.mhp) < 0)) || R.bool((R.cmp($.sp, $.msp) < 0)))) || R.bool($.heal_internal)))) {
        if (R.bool(!R.bool(c.f.club25_item_hide($.itmn, R.slot($, "data"))))) {
          return null;
        }
        if (R.bool($.heal_internal)) {
          c.f.severe_cure(R.slot($, "data"), R.list(["bleeding", "rupture"]));
          R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021968⟫</span><br>");
          if (R.bool(c.f.function_exists("daily_bingo_event"))) {
            c.f.daily_bingo_event(R.slot($, "data"), 702);
          }
        }
        if (R.bool(R.eq($.club, 12))) {
          $.bpup = R.copy(c.f.round((R.num($.itme) * R.num(1.25))));
        } else {
          $.bpup = R.copy($.itme);
        }
        $.fish_mult = R.copy(c.f.fishing_fishfolk_food_mult($.data, $.itm));
        if (R.bool((R.cmp($.fish_mult, 1.0) > 0))) {
          $.bpup = R.copy(c.f.round((R.num($.bpup) * R.num($.fish_mult))));
        }
        $.oldsp = R.copy($.sp);
        $.addsp = R.copy((R.bool((R.cmp((R.num($.msp) - R.num($.sp)), $.bpup) < 0)) ? (R.num($.msp) - R.num($.sp)) : $.bpup));
        if (R.bool(R.eq((R.lookup($.clbpara, "BGMBrand", true) ?? ""), "rixolamal"))) {
          $.addsp = R.copy(c.f.diceroll($.itme));
          R.modify(R.slot($, "log"), ".", "⟪021953⟫<br>");
        }
        if (R.bool(c.f.function_exists("severe_heal_ratio"))) {
          $.addsp = R.int(c.f.floor((R.num($.addsp) * R.num(c.f.severe_heal_ratio($.data)))));
        }
        if (R.bool(c.f.function_exists("laika_watch_heal_ratio"))) {
          $.addsp = R.int(c.f.floor((R.num($.addsp) * R.num(c.f.laika_watch_heal_ratio($.data)))));
        }
        if (R.bool((R.cmp($.addsp, 0) > 0))) {
          R.modify(R.slot($, "sp"), "+", $.addsp);
        } else {
          $.addsp = 0;
        }
        if (R.bool(c.f.function_exists("erc_cap_sp"))) {
          c.f.erc_cap_sp(R.slot($, "data"));
          $.addsp = R.copy(c.f.max(0, (R.num($.sp) - R.num($.oldsp))));
        }
        $.addhp = R.copy((R.bool((R.cmp((R.num($.mhp) - R.num($.hp)), $.bpup) < 0)) ? (R.num($.mhp) - R.num($.hp)) : $.bpup));
        if (R.bool(R.eq((R.lookup($.clbpara, "BGMBrand", true) ?? ""), "rixolamal"))) {
          $.addhp = R.copy(c.f.diceroll($.itme));
          R.modify(R.slot($, "log"), ".", "⟪021956⟫<br>");
        }
        if (R.bool(c.f.function_exists("severe_heal_ratio"))) {
          $.addhp = R.int(c.f.floor((R.num($.addhp) * R.num(c.f.severe_heal_ratio($.data)))));
        }
        if (R.bool(c.f.function_exists("laika_watch_heal_ratio"))) {
          $.addhp = R.int(c.f.floor((R.num($.addhp) * R.num(c.f.laika_watch_heal_ratio($.data)))));
        }
        if (R.bool((R.cmp($.addhp, 0) > 0))) {
          R.modify(R.slot($, "hp"), "+", $.addhp);
          if (R.bool((R.lookup($.clbpara, "tl_oncemore_used") != null))) {
            R.remove($.clbpara, "tl_oncemore_used");
            R.modify(R.slot($, "log"), ".", "<span class='yellow'>⟪021768⟫</span><br>");
          }
        } else {
          $.addhp = 0;
        }
        if (R.bool((R.bool((R.bool(!R.bool($.heal_internal)) || R.bool($.addhp))) || R.bool($.addsp)))) {
          R.modify(R.slot($,"log"),".",event("recoverBoth",{item:'<span class="red">'+R.str($.itm)+'</span>',hp:'<span class="yellow">'+R.str($.addhp)+'</span>',sp:'<span class="yellow">'+R.str($.addsp)+'</span>'})+"<br>");
        }
        if (R.bool(!R.bool($.type))) {
          R.child(R.slot($, "clbpara"), "vanity_food_cnt").value = R.add(R.int((R.lookup($.clbpara, "vanity_food_cnt", true) ?? 0)), 1);
        }
        if (R.bool(R.eq($.itm, "⟦i01127⟧"))) {
          R.child(R.child(R.slot($, "clbpara"), "achvars"), "eat_weiqi").value = 1;
          c.f.title_reward_breakfast(R.slot($, "data"), $.itm);
        }
        if (R.bool(!R.eq($.itms, $.nosta))) {
          R.increment(R.slot($, "itms"), -1, true);
          if (R.bool((R.cmp($.itms, 0) <= 0))) {
            R.modify(R.slot($,"log"),".",event("itemSpent",{item:'<span class="red">'+R.str($.itm)+'</span>'})+"<br>");
            $.itm = R.copy(($.itmk = R.copy(($.itmsk = ""))));
            $.itme = R.copy(($.itms = 0)); R.put($.data,"itmpara"+$.itmn,"");
          }
        }
      } else {
        R.modify(R.slot($, "log"), ".", "⟪021969⟫<br>");
      }
      return null;
    } finally { R.release($); }
  });
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/club25.items.php")), $, true, false);
  c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/title_rewards.func.php")), $, true, true);
  c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/fishing.func.php")), $, true, false);
  return 1;
}
