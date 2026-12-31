import {asActor} from "../../../engine/combat-text.mjs"
import {event} from "../../../engine/events.mjs"
// BUFFALO · include/game/title_rewards.func.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  c.declare("title_reward_has", function rule_title_reward_has(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["p","id"]);
    try {
      R.alias(R.slot($, "current_ruleset_config"), R.slot(c.globals, "current_ruleset_config"));
      if (R.bool((R.bool((R.bool(!R.eq(R.int((R.lookup($.p, "nick", true) ?? 0)), $.id, true)) || R.bool(!R.bool(!R.bool(R.lookup($.p, "type")))))) || R.bool((R.cmp((R.lookup($.current_ruleset_config, "title_system", true) ?? 2), 2) < 0))))) {
        return false;
      }
      $.c = R.copy((R.lookup($.p, "clbpara", true) ?? R.record()));
      if (R.bool(!R.bool(c.f.is_array($.c)))) {
        $.c = R.copy(c.f.get_clbpara($.c));
      }
      return c.f.in_array((R.str("tl_reward_") + R.str($.id)), (R.lookup($.c, "skill", true) ?? R.record()), true);
      return null;
    } finally { R.release($); }
  });
  c.declare("title_reward_mastery", function rule_title_reward_mastery(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["p","amount"], [0]);
    try {
      const _loop1Source = R.list(["wp", "wk", "wg", "wc", "wd", "wf"]);
      _loop1: for (const _loop1Key of R.keys(_loop1Source)) {
        c.tick();
        $.key = R.copy(_loop1Source[_loop1Key]);
        R.child(R.slot($, "p"), $.key).value = R.add((R.lookup($.p, $.key, true) ?? 0), $.amount);
      }
      return null;
    } finally { R.release($); }
  });
  c.declare("title_reward_give", function rule_title_reward_give(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["p","item"], [0]);
    try {
      const _loop2Source = R.list([1, 2, 3, 4, 5, 6, 0]);
      _loop2: for (const _loop2Key of R.keys(_loop2Source)) {
        c.tick();
        $.i = R.copy(_loop2Source[_loop2Key]);
        if (R.bool(!R.bool(!R.bool(R.lookup($.p, (R.str("itms") + R.str($.i))))))) {
          continue _loop2;
        }
        ((_items3) => {
          R.child(R.slot($, "p"), (R.str("itm") + R.str($.i))).value = R.copy(R.at(_items3, 0));
          R.child(R.slot($, "p"), (R.str("itmk") + R.str($.i))).value = R.copy(R.at(_items3, 1));
          R.child(R.slot($, "p"), (R.str("itme") + R.str($.i))).value = R.copy(R.at(_items3, 2));
          R.child(R.slot($, "p"), (R.str("itms") + R.str($.i))).value = R.copy(R.at(_items3, 3));
          R.child(R.slot($, "p"), (R.str("itmsk") + R.str($.i))).value = R.copy(R.at(_items3, 4));
          return _items3;
        })(R.copy($.item));
        R.child(R.slot($, "p"), (R.str("itmpara") + R.str($.i))).value = R.copy((R.lookup($.item, 5, true) ?? ""));
        return true;
      }
      return false;
      return null;
    } finally { R.release($); }
  });
  c.declare("title_reward_keep_box", function rule_title_reward_keep_box(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["p","box","depot"], [0,2]);
    try {
      _loop4: for (($.i = 5); R.bool(((R.cmp($.i, 1) >= 0))); R.increment(R.slot($, "i"), -1, true)) {
        c.tick();
        if (R.bool(!R.bool(!R.bool(R.lookup($.p, (R.str("itms") + R.str($.i))))))) {
          continue _loop4;
        }
        c.f.wheelchair_set_item(R.slot($, "p"), (R.str("itm") + R.str($.i)), $.box);
        return true;
      }
      R.child(R.slot($, "box"), "itmpara").value = R.dict(["wheelchair_free_depot", 1]);
      R.child(R.slot($, "depot")).value = R.copy($.box);
      return false;
      return null;
    } finally { R.release($); }
  });
  c.declare("title_reward_half_hp", function rule_title_reward_half_hp(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["p","before"], [0]);
    try {
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      if (R.bool((R.bool((R.bool((R.bool((R.bool(!R.bool(c.f.title_reward_has($.p, 73))) || R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.p, "clbpara", true), "tr_73")))))) || R.bool((R.cmp(R.at($.p, "hp"), 0) <= 0)))) || R.bool((R.cmp((R.num($.before) * R.num(2)), R.at($.p, "mhp")) <= 0)))) || R.bool((R.cmp((R.num(R.at($.p, "hp")) * R.num(2)), R.at($.p, "mhp")) > 0))))) {
        return null;
      }
      R.child(R.child(R.slot($, "p"), "clbpara"), "tr_73").value = 1;
      R.child(R.slot($, "p"), "inf").value = R.copy(c.f.str_replace(R.list(["i", "e", "w"]), "", R.at($.p, "inf")));
      c.f.title_reward_mastery(R.slot($, "p"), 80);
      R.modify(R.slot($,"log"),".",'<span class="lime">'+R.str(asActor("titlePhase",R.lookup($.p,"nm",true)??"⟦v00003⟧",{value:80}))+'</span>'+"<br>");
      return null;
    } finally { R.release($); }
  });
  c.declare("title_reward_duel", function rule_title_reward_duel(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["p"], [0]);
    try {
      R.alias(R.slot($, "gamestate"), R.slot(c.globals, "gamestate"));
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      if (R.bool((R.bool((R.bool(!R.eq($.gamestate, 50)) || R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.p, "clbpara", true), "tr_80")))))) || R.bool((R.cmp(R.at($.p, "hp"), 0) <= 0))))) {
        return null;
      }
      if (R.bool(c.f.title_reward_has($.p, 79))) {
        $.gain = 40;
      } else if (R.bool(c.f.title_reward_has($.p, 80))) {
        $.gain = 60;
      } else {
        return null;
      }
      R.child(R.child(R.slot($, "p"), "clbpara"), "tr_80").value = 1;
      R.child(R.slot($, "p"), "sp").value = R.copy(R.at($.p, "msp"));
      R.child(R.slot($, "p"), "rage").value = R.copy(c.f.min(255, R.add(R.at($.p, "rage"), $.gain)));
      R.modify(R.slot($, "log"), ".", (R.str((R.str("<span class=\"lime\">⟪023977⟫") + R.str($.gain))) + R.str("⟪001062⟫</span><br>")));
      return null;
    } finally { R.release($); }
  });
  c.declare("title_reward_daily", function rule_title_reward_daily(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["p","count"], [0]);
    try {
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      if (R.bool((R.bool((R.cmp((R.lookup($.p, "hp", true) ?? 0), 0) <= 0)) || R.bool((R.cmp($.count, 0) <= 0))))) {
        return null;
      }
      if (R.bool((R.bool(c.f.title_reward_has($.p, 118)) && R.bool(!R.bool(R.lookup(R.lookup($.p, "clbpara", true), "tr_118")))))) {
        R.child(R.child(R.slot($, "p"), "clbpara"), "tr_118").value = 1;
        R.child(R.slot($, "p"), "sp").value = R.copy(R.at($.p, "msp"));
        R.modify(R.child(R.slot($, "p"), "exp"), "+", 100);
        R.modify(R.slot($, "log"), ".", event("dailyPractice")+"<br>");
      } else if (R.bool(c.f.title_reward_has($.p, 119))) {
        $.done = R.copy((R.lookup(R.lookup($.p, "clbpara", true), "tr_119", true) ?? 0));
        $.gain = R.copy(c.f.min((R.num(3) - R.num($.done)), $.count));
        if (R.bool((R.cmp($.gain, 0) <= 0))) {
          return null;
        }
        R.child(R.child(R.slot($, "p"), "clbpara"), "tr_119").value = R.add($.done, $.gain);
        R.child(R.slot($, "p"), "sp").value = R.copy(R.at($.p, "msp"));
        c.f.title_reward_mastery(R.slot($, "p"), (R.num(30) * R.num($.gain)));
        R.modify(R.slot($, "log"), ".", (R.int($.gain)===1?event("dailyResidentOne"):event("dailyResident",{count:$.gain,bonus:30*R.int($.gain)}))+"<br>");
      }
      return null;
    } finally { R.release($); }
  });
  c.declare("title_reward_map_items", function rule_title_reward_map_items(..._args) {
    const $ = R.bindArgs(R.scope(), _args, []);
    try {
      R.alias(R.slot($, "gamecfg"), R.slot(c.globals, "gamecfg"));
      R.alias(R.slot($, "items"), c.localStatic("title_reward_map_items", "items", () => null));
      if (R.bool(!R.bool(($.items != null)))) {
        $.items = R.record();
        const _loop5Source = c.f.openfile(c.f.config("mapitem", $.gamecfg));
        _loop5: for (const _loop5Key of R.keys(_loop5Source)) {
          c.tick();
          $.line = R.copy(_loop5Source[_loop5Key]);
          $.r = R.copy(c.f.explode(",", c.f.trim($.line)));
          if (R.bool((R.bool((R.bool((R.cmp(c.f.count($.r), 8) < 0)) || R.bool(!R.bool(c.f.is_numeric(R.at($.r, 0)))))) || R.bool(!R.bool(c.f.is_numeric(R.at($.r, 1))))))) {
            continue _loop5;
          }
          R.child(R.child(R.slot($, "items"), R.at($.r, 3)), R.at($.r, 4)).value = R.copy(c.f.array_slice($.r, 3, 5));
        }
      }
      return $.items;
      return null;
    } finally { R.release($); }
  });
  c.declare("title_reward_weapon", function rule_title_reward_weapon(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["p"], [0]);
    try {
      R.alias(R.slot($, "nosta"), R.slot(c.globals, "nosta"));
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      if (R.bool((R.bool((R.bool((R.bool((R.bool(!R.bool(c.f.title_reward_has($.p, 115))) || R.bool(!R.bool(!R.bool(R.lookup(R.lookup(R.lookup($.p, "clbpara", true), "achvars", true), "immix")))))) || R.bool(!R.bool(!R.bool(R.lookup(R.lookup(R.lookup($.p, "clbpara", true), "achvars", true), "team")))))) || R.bool(!R.bool(R.lookup($.p, "weps"))))) || R.bool(R.eq(R.at($.p, "wepk"), "WN", true))))) {
        return null;
      }
      $.used = R.copy((R.lookup(R.lookup($.p, "clbpara", true), "tr_115", true) ?? R.record()));
      if (R.bool((R.bool((R.cmp(c.f.count($.used), 3) >= 0)) || R.bool(c.f.in_array(R.at($.p, "wep"), $.used, true))))) {
        return null;
      }
      if (R.bool(!R.bool((R.lookup(R.lookup(c.f.title_reward_map_items(), R.at($.p, "wep"), true), R.at($.p, "wepk")) != null)))) {
        return null;
      }
      R.child(R.child(R.child(R.slot($, "p"), "clbpara"), "tr_115")).value = R.copy(R.at($.p, "wep"));
      R.modify(R.child(R.slot($, "p"), "wepe"), "+", 60);
      if (R.bool(!R.eq(R.at($.p, "weps"), $.nosta, true))) {
        R.modify(R.child(R.slot($, "p"), "weps"), "+", 30);
      }
      R.modify(R.slot($, "log"), ".", (R.str((R.str("⟪023982⟫") + R.str((R.bool(R.eq(R.at($.p, "weps"), $.nosta, true)) ? "" : "⟪023983⟫")))) + R.str("⟪025703⟫<br>")));
      return null;
    } finally { R.release($); }
  });
  c.declare("title_reward_choices", function rule_title_reward_choices(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["p"]);
    $.id = R.int((R.lookup($.p, "nick", true) ?? 0));
    if (R.bool((R.bool((R.bool(!R.bool(c.f.in_array($.id, R.list([46, 85, 112]), true))) || R.bool(!R.bool(c.f.title_reward_has($.p, $.id))))) || R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.p, "clbpara", true), (R.str("tr_") + R.str($.id))))))))) {
      return R.record();
    }
    $.choices = R.record();
    if (R.bool(R.eq($.id, 85, true))) {
      _loop6: for (($.i = 1); R.bool(((R.cmp($.i, 6) <= 0))); R.increment(R.slot($, "i"), 1, true)) {
        c.tick();
        if (R.bool((R.bool((R.bool((R.bool((R.bool(!R.bool(R.lookup($.p, (R.str("itms") + R.str($.i))))) || R.bool(!R.bool(R.lookup($.p, (R.str("itmk") + R.str($.i))))))) || R.bool(c.f.in_array(R.at($.p, (R.str("itmk") + R.str($.i))), R.list(["XX", "XY", "WN", "DN"]), true)))) || R.bool(!R.eq(c.f.strpos(R.at($.p, (R.str("itmsk") + R.str($.i))), "V"), false, true)))) || R.bool(c.f.fcg_phantom((R.lookup($.p, (R.str("itmpara") + R.str($.i)), true) ?? "")))))) {
          continue _loop6;
        }
        R.child(R.slot($, "choices"), (R.str("erase_") + R.str($.i))).value = R.list([(R.str((R.str((R.str("⟪011562⟫") + R.str($.i))) + R.str("⟪023984⟫"))) + R.str(R.at($.p, (R.str("itm") + R.str($.i))))), R.copy($.i)]);
      }
    } else if (R.bool(R.eq($.id, 46, true))) {
      $.cards = R.copy(c.f.title_element_cards());
      _loop7: for (($.i = 1); R.bool(((R.cmp($.i, 6) <= 0))); R.increment(R.slot($, "i"), 1, true)) {
        c.tick();
        if (R.bool((R.bool(!R.bool(R.lookup($.p, (R.str("itms") + R.str($.i))))) || R.bool(!R.eq(R.at($.p, (R.str("itmk") + R.str($.i))), "WF", true))))) {
          continue _loop7;
        }
        const _loop8Source = $.cards;
        _loop8: for (const _loop8Key of R.keys(_loop8Source)) {
          c.tick();
          $.k = _loop8Key;
          $.card = R.copy(_loop8Source[_loop8Key]);
          if (R.bool(R.eq(R.at($.p, (R.str("itm") + R.str($.i))), R.at($.card, 0), true))) {
            R.remove($.cards, $.k);
          }
        }
      }
      if (R.bool(R.eq(c.f.count($.cards), 1, true))) {
        $.card = R.copy(c.f.reset($.cards));
        R.child(R.slot($, "choices"), (R.str("card_") + R.str(c.f.key($.cards)))).value = R.list([(R.str("⟪023985⟫") + R.str(R.at($.card, 0))), R.copy($.card)]);
      }
    } else {
      c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/setitems.func.php")), $, true, true);
      c.include(c.f.config("setitems", 1), $, false, false);
      $.counts = R.copy(c.f.set_item_counts($.p, $.set_items));
      const _loop9Source = R.list(["proto", "nurse", "paper"]);
      _loop9: for (const _loop9Key of R.keys(_loop9Source)) {
        c.tick();
        $.sid = R.copy(_loop9Source[_loop9Key]);
        if (R.bool((R.bool(!R.bool((R.lookup($.set_items_info, $.sid) != null))) || R.bool(!R.eq((R.lookup($.counts, $.sid, true) ?? 0), (R.num(R.at(R.at(R.at($.set_items_info, $.sid), "active"), 1)) - R.num(1))))))) {
          continue _loop9;
        }
        $.map = R.copy(c.f.title_reward_map_items());
        const _loop10Source = $.set_items;
        _loop10: for (const _loop10Key of R.keys(_loop10Source)) {
          c.tick();
          $.slot = _loop10Key;
          $.names = R.copy(_loop10Source[_loop10Key]);
          $.parts = R.copy(c.f.array_keys($.names, $.sid, true));
          if (R.bool((R.bool(!R.bool($.parts)) || R.bool((R.bool(!R.bool(!R.bool(R.lookup($.p, (R.str($.slot) + R.str("s")))))) && R.bool(c.f.in_array(R.at($.p, $.slot), $.parts, true))))))) {
            continue _loop10;
          }
          const _loop11Source = $.parts;
          _loop11: for (const _loop11Key of R.keys(_loop11Source)) {
            c.tick();
            $.index = _loop11Key;
            $.name = R.copy(_loop11Source[_loop11Key]);
            if (R.bool(!R.bool(R.lookup($.map, $.name)))) {
              continue _loop11;
            }
            $.item = R.copy(c.f.reset(R.at($.map, $.name)));
            R.child(R.slot($, "item"), 3).value = 1;
            R.child(R.slot($, "choices"), (R.str((R.str((R.str((R.str($.sid) + R.str("_"))) + R.str($.slot))) + R.str("_"))) + R.str($.index))).value = R.list([(R.str("⟪023985⟫") + R.str($.name)), R.copy($.item)]);
          }
        }
      }
    }
    return $.choices;
    return null;
  });
  c.declare("title_reward_use", function rule_title_reward_use(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["p","key","turn"], [0]);
    try {
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      if (R.bool((R.bool((R.cmp(R.at($.p, "hp"), 0) <= 0)) || R.bool((R.bool(!R.bool(!R.bool(R.lookup($.p, "action")))) && R.bool(!R.bool(c.f.in_array(R.at($.p, "action"), R.list(["corpse", "pacorpse", "focus"]), true)))))))) {
        R.modify(R.slot($, "log"), ".", "⟪000096⟫<br>");
        return null;
      }
      $.choices = R.copy(c.f.title_reward_choices($.p));
      if (R.bool((R.bool((R.bool(!R.bool((R.lookup($.choices, $.key) != null && R.lookup($.p, "cmdnum") != null))) || R.bool(!R.bool(c.f.is_scalar($.turn))))) || R.bool(!R.eq(R.str($.turn), R.str(R.at($.p, "cmdnum")), true))))) {
        R.modify(R.slot($, "log"), ".", "⟪023986⟫<br>");
        return null;
      }
      $.id = R.int(R.at($.p, "nick"));
      $.item = R.copy(R.at(R.at($.choices, $.key), 1));
      if (R.bool(R.eq($.id, 85, true))) {
        c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/itemmain.func.php")), $, true, true);
        c.f.itemdrop((R.str("itm") + R.str($.item)), R.slot($, "p"), true);
        if (R.bool(!R.bool(!R.bool(R.lookup($.p, (R.str("itms") + R.str($.item))))))) {
          return null;
        }
        R.child(R.slot($, "p"), "sp").value = R.copy(c.f.min(R.at($.p, "msp"), R.add(R.at($.p, "sp"), 28)));
        R.modify(R.slot($, "log"), ".", "⟪023987⟫28⟪001062⟫<br>");
      } else if (R.bool(c.f.title_reward_give(R.slot($, "p"), $.item))) {
        R.modify(R.slot($, "log"), ".", (R.str((R.str("⟪023988⟫<span class=\"lime\">") + R.str(R.at($.item, 0)))) + R.str("</span>⟪025703⟫<br>")));
      } else {
        R.modify(R.slot($, "log"), ".", "⟪023989⟫<br>");
        return null;
      }
      R.child(R.child(R.slot($, "p"), "clbpara"), (R.str("tr_") + R.str($.id))).value = 1;
      return null;
    } finally { R.release($); }
  });
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  return 1;
}
