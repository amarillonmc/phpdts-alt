// BUFFALO · gamedata/ruleset/ACDTS_298SP4_AR/include/ruleset_functions.php · f9b507c
import * as R from "../../../../../engine/values.mjs"

export default function run(c, $) {
  c.declare("ruleset_itemget_hook", function rule_ruleset_itemget_hook(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data"], [0]);
    try {
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      R.alias(R.slot($, "nosta"), R.slot(c.globals, "nosta"));
      if (R.bool(!R.bool(c.f.is_all_random_mode()))) {
        return null;
      }
      R.extract($, $.data, c.constant("EXTR_REFS"));
      if (R.bool((R.cmp($.itme0, 0) > 0))) {
        $.multiplier = R.copy(c.f.rand(2, 7));
        $.itme0 = R.copy(c.f.rand(0, (R.num($.itme0) * R.num($.multiplier))));
        if (R.bool(R.eq($.itme0, 0))) {
          $.itme0 = 1;
        }
      }
      if (R.bool((R.bool((R.cmp($.itms0, 0) > 0)) && R.bool(!R.eq($.itms0, $.nosta, true))))) {
        $.multiplier = R.copy(c.f.rand(2, 7));
        $.itms0 = R.copy(c.f.rand(0, (R.num($.itms0) * R.num($.multiplier))));
        if (R.bool(R.eq($.itms0, 0))) {
          $.itms0 = 1;
        }
      }
      c.include((R.str(c.constant("GAME_ROOT")) + R.str("./gamedata/ruleset/ACDTS_298SP4_AR/cache/resources_1.php")), $, true, false);
      if (R.bool((R.bool(($.itemspkinfo != null)) && R.bool(c.f.is_array($.itemspkinfo))))) {
        $.available_itmsk = R.copy(c.f.array_keys($.itemspkinfo));
        $.num_attrs = R.copy(c.f.rand(1, 3));
        $.selected_attrs = R.record();
        _loop1: for (($.i = 0); R.bool(((R.cmp($.i, $.num_attrs) < 0))); R.increment(R.slot($, "i"), 1, true)) {
          c.tick();
          $.random_attr = R.copy(R.at($.available_itmsk, c.f.array_rand($.available_itmsk)));
          if (R.bool(!R.bool(c.f.in_array($.random_attr, $.selected_attrs)))) {
            R.child(R.slot($, "selected_attrs")).value = R.copy($.random_attr);
          }
        }
        $.itmsk0 = R.copy(c.f.implode("", $.selected_attrs));
      }
      R.modify(R.slot($, "log"), ".", "<span class=\"cyan\">⟪007114⟫</span><br>");
      R.child(R.slot($, "data"), "itme0").value = R.copy($.itme0);
      R.child(R.slot($, "data"), "itms0").value = R.copy($.itms0);
      R.child(R.slot($, "data"), "itmsk0").value = R.copy($.itmsk0);
      return null;
    } finally { R.release($); }
  });
  c.declare("ruleset_itemmix_hook", function rule_ruleset_itemmix_hook(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data"], [0]);
    try {
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      R.alias(R.slot($, "nosta"), R.slot(c.globals, "nosta"));
      if (R.bool(!R.bool(c.f.is_all_random_mode()))) {
        return null;
      }
      R.extract($, $.data, c.constant("EXTR_REFS"));
      if (R.bool(c.f.function_exists("get_mixinfo"))) {
        $.mixinfo = R.copy(c.f.get_mixinfo());
        if (R.bool(!R.bool(!R.bool($.mixinfo)))) {
          $.random_mix = R.copy(R.at($.mixinfo, c.f.array_rand($.mixinfo)));
          if (R.bool((R.bool(!R.bool(!R.bool(R.lookup($.random_mix, "result")))) && R.bool(c.f.is_array(R.at($.random_mix, "result")))))) {
            $.random_result = R.copy(c.f.array_pad(R.at($.random_mix, "result"), 6, ""));
            $.itm0 = R.copy(R.at($.random_result, 0));
            $.itmk0 = R.copy(R.at($.random_result, 1));
            $.itme0 = R.copy(R.at($.random_result, 2));
            $.itms0 = R.copy(R.at($.random_result, 3));
            $.itmsk0 = R.copy(R.at($.random_result, 4));
            $.itmpara0 = R.copy(R.at($.random_result, 5));
          }
        }
      }
      if (R.bool((R.cmp($.itme0, 0) > 0))) {
        $.multiplier = R.copy(c.f.rand(2, 7));
        $.itme0 = R.copy(c.f.rand(0, (R.num($.itme0) * R.num($.multiplier))));
        if (R.bool(R.eq($.itme0, 0))) {
          $.itme0 = 1;
        }
      }
      if (R.bool((R.bool((R.cmp($.itms0, 0) > 0)) && R.bool(!R.eq($.itms0, $.nosta, true))))) {
        $.multiplier = R.copy(c.f.rand(2, 7));
        $.itms0 = R.copy(c.f.rand(0, (R.num($.itms0) * R.num($.multiplier))));
        if (R.bool(R.eq($.itms0, 0))) {
          $.itms0 = 1;
        }
      }
      c.include((R.str(c.constant("GAME_ROOT")) + R.str("./gamedata/ruleset/ACDTS_298SP4_AR/cache/resources_1.php")), $, true, false);
      if (R.bool((R.bool(($.itemspkinfo != null)) && R.bool(c.f.is_array($.itemspkinfo))))) {
        $.available_itmsk = R.copy(c.f.array_keys($.itemspkinfo));
        $.num_attrs = R.copy(c.f.rand(1, 3));
        $.selected_attrs = R.record();
        _loop2: for (($.i = 0); R.bool(((R.cmp($.i, $.num_attrs) < 0))); R.increment(R.slot($, "i"), 1, true)) {
          c.tick();
          $.random_attr = R.copy(R.at($.available_itmsk, c.f.array_rand($.available_itmsk)));
          if (R.bool(!R.bool(c.f.in_array($.random_attr, $.selected_attrs)))) {
            R.child(R.slot($, "selected_attrs")).value = R.copy($.random_attr);
          }
        }
        $.itmsk0 = R.copy(c.f.implode("", $.selected_attrs));
      }
      R.modify(R.slot($, "log"), ".", "<span class=\"cyan\">⟪007115⟫</span><br>");
      R.child(R.slot($, "data"), "itm0").value = R.copy($.itm0);
      R.child(R.slot($, "data"), "itmk0").value = R.copy($.itmk0);
      R.child(R.slot($, "data"), "itme0").value = R.copy($.itme0);
      R.child(R.slot($, "data"), "itms0").value = R.copy($.itms0);
      R.child(R.slot($, "data"), "itmsk0").value = R.copy($.itmsk0);
      R.child(R.slot($, "data"), "itmpara0").value = R.copy((R.bool(($.itmpara0 != null)) ? $.itmpara0 : ""));
      return null;
    } finally { R.release($); }
  });
  c.declare("ruleset_should_randomize_item", function rule_ruleset_should_randomize_item(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["imap","iarea","an"]);
    return c.f.is_all_random_mode();
    return null;
  });
  c.declare("ruleset_should_randomize_npc", function rule_ruleset_should_randomize_npc(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["npc_pls"]);
    return c.f.is_all_random_mode();
    return null;
  });
  c.declare("ruleset_should_randomize_move", function rule_ruleset_should_randomize_move(..._args) {
    const $ = R.bindArgs(R.scope(), _args, []);
    return c.f.is_all_random_mode();
    return null;
  });
  c.declare("ruleset_get_random_npc_location", function rule_ruleset_get_random_npc_location(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["plsnum"]);
    $.rmap = R.copy(c.f.rand(1, (R.num($.plsnum) - R.num(1))));
    _loop3: while (R.bool(R.eq($.rmap, 34))) {
      c.tick();
      $.rmap = R.copy(c.f.rand(1, (R.num($.plsnum) - R.num(1))));
    }
    return $.rmap;
    return null;
  });
  c.declare("ruleset_get_random_move_destination", function rule_ruleset_get_random_move_destination(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["current_pls","plsinfo","arealist","areanum","hack"]);
    $.safe_pls = R.record();
    $.plsnum = R.copy(c.f.sizeof($.plsinfo));
    _loop4: for (($.i = 1); R.bool(((R.cmp($.i, $.plsnum) < 0))); R.increment(R.slot($, "i"), 1, true)) {
      c.tick();
      if (R.bool((R.bool(R.eq($.i, $.current_pls)) || R.bool(R.eq($.i, 34))))) {
        continue _loop4;
      }
      if (R.bool((R.bool(!R.bool($.hack)) && R.bool((R.cmp(c.f.array_search($.i, $.arealist), $.areanum) <= 0))))) {
        continue _loop4;
      }
      R.child(R.slot($, "safe_pls")).value = R.copy($.i);
    }
    if (R.bool(!R.bool($.safe_pls))) {
      return $.current_pls;
    }
    return R.at($.safe_pls, c.f.array_rand($.safe_pls));
    return null;
  });
  c.declare("ruleset_randomize_npc_stats", function rule_ruleset_randomize_npc_stats(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["npc"], [0]);
    try {
      if (R.bool(!R.bool(c.f.is_all_random_mode()))) {
        return null;
      }
      $.numeric_fields = c.table("ACDTS_298SP4_AR/extra/ruleset_functions","numeric_fields");
      const _loop5Source = $.numeric_fields;
      _loop5: for (const _loop5Key of R.keys(_loop5Source)) {
        c.tick();
        $.field = R.copy(_loop5Source[_loop5Key]);
        if (R.bool((R.bool((R.lookup($.npc, $.field) != null)) && R.bool(c.f.is_numeric(R.at($.npc, $.field)))))) {
          $.base = R.copy(c.f.max(1, c.f.intval(R.at($.npc, $.field))));
          R.child(R.slot($, "npc"), $.field).value = R.copy(c.f.rand(1, c.f.max(1, (R.num($.base) * R.num(c.f.rand(2, 8))))));
        }
      }
      if (R.bool((R.lookup($.npc, "mhp") != null))) {
        R.child(R.slot($, "npc"), "hp").value = R.copy(R.at($.npc, "mhp"));
      }
      if (R.bool((R.lookup($.npc, "msp") != null))) {
        R.child(R.slot($, "npc"), "sp").value = R.copy(R.at($.npc, "msp"));
      }
      const _loop6Source = R.list(["p", "k", "g", "c", "d", "f"]);
      _loop6: for (const _loop6Key of R.keys(_loop6Source)) {
        c.tick();
        $.wtype = R.copy(_loop6Source[_loop6Key]);
        $.field = (R.str("w") + R.str($.wtype));
        if (R.bool((R.bool(!R.bool(R.lookup($.npc, $.field))) && R.bool((R.lookup($.npc, "skill") != null))))) {
          R.child(R.slot($, "npc"), $.field).value = R.copy(R.at($.npc, "skill"));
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
