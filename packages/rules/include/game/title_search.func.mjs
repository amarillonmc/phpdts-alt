// BUFFALO · include/game/title_search.func.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  c.declare("title_search_room_update", function rule_title_search_room_update(..._args) {
    const $ = R.bindArgs(R.scope(), _args, []);
    try {
      R.alias(R.slot($, "gamevars"), R.slot(c.globals, "gamevars"));
      R.alias(R.slot($, "hack"), R.slot(c.globals, "hack"));
      R.alias(R.slot($, "weather"), R.slot(c.globals, "weather"));
      R.alias(R.slot($, "current_ruleset_config"), R.slot(c.globals, "current_ruleset_config"));
      if (R.bool((R.cmp((R.lookup($.current_ruleset_config, "title_system", true) ?? 2), 2) < 0))) {
        return null;
      }
      if (R.bool((R.lookup($.gamevars, "tr_87") != null))) {
        if (R.bool((R.bool(!R.bool(R.at(R.at($.gamevars, "tr_87"), "last"))) && R.bool($.hack)))) {
          R.increment(R.child(R.child(R.slot($, "gamevars"), "tr_87"), "seq"), 1, true);
        }
        R.child(R.child(R.slot($, "gamevars"), "tr_87"), "last").value = R.int($.hack);
      }
      if (R.bool((R.lookup($.gamevars, "tr_89") != null))) {
        $.old = R.copy(R.at(R.at($.gamevars, "tr_89"), "last"));
        if (R.bool((R.bool((R.bool(!R.eq($.old, $.weather)) && R.bool((R.cmp($.old, 14) < 0)))) && R.bool((R.cmp($.weather, 14) < 0))))) {
          R.increment(R.child(R.child(R.slot($, "gamevars"), "tr_89"), "seq"), 1, true);
        }
        R.child(R.child(R.slot($, "gamevars"), "tr_89"), "last").value = R.int($.weather);
      }
      return null;
    } finally { R.release($); }
  });
  c.declare("title_search_sync", function rule_title_search_sync(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["p","enter"], [0]);
    if (_args.length <= 1) $.enter = false;
    try {
      R.alias(R.slot($, "gamevars"), R.slot(c.globals, "gamevars"));
      R.alias(R.slot($, "weather"), R.slot(c.globals, "weather"));
      R.alias(R.slot($, "hack"), R.slot(c.globals, "hack"));
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      R.alias(R.slot($, "elec_cap"), R.slot(c.globals, "elec_cap"));
      R.alias(R.slot($, "now"), R.slot(c.globals, "now"));
      R.alias(R.slot($, "starttime"), R.slot(c.globals, "starttime"));
      $.id = R.int((R.lookup($.p, "nick", true) ?? 0));
      if (R.bool((R.bool((R.bool(!R.bool(c.f.in_array($.id, R.list([86, 87, 89, 90, 91, 110]), true))) || R.bool((R.cmp(R.at($.p, "hp"), 0) <= 0)))) || R.bool(!R.bool(c.f.title_reward_has($.p, $.id)))))) {
        return null;
      }
      R.alias(R.slot($, "c"), R.child(R.slot($, "p"), "clbpara"));
      $.key = (R.str("tr_") + R.str($.id));
      if (R.bool($.enter)) {
        if (R.bool((R.bool(R.eq($.id, 87)) || R.bool(R.eq($.id, 89))))) {
          if (R.bool(!R.bool((R.lookup($.gamevars, $.key) != null)))) {
            R.child(R.slot($, "gamevars"), $.key).value = R.dict(["last", R.int((R.bool(R.eq($.id, 87)) ? $.hack : $.weather)), "seq", 0]);
          }
          R.child(R.slot($, "c"), $.key).value = R.dict(["seen", R.copy(R.at(R.at($.gamevars, $.key), "seq")), "used", 0]);
        } else if (R.bool(R.eq($.id, 86))) {
          R.child(R.slot($, "c"), $.key).value = !R.bool(!R.bool(R.lookup($.gamevars, "tr_86")));
        } else if (R.bool(R.eq($.id, 90))) {
          R.child(R.slot($, "c"), $.key).value = R.copy((R.lookup($.gamevars, "tr_90", true) ?? 0));
        } else if (R.bool(R.eq($.id, 91))) {
          R.child(R.slot($, "c"), $.key).value = !R.bool(!R.bool(R.lookup($.gamevars, "tr_90")));
        }
        return null;
      }
      if (R.bool((R.bool((R.bool(R.eq($.id, 86)) && R.bool(!R.bool(!R.bool(R.lookup($.gamevars, "tr_86")))))) && R.bool(!R.bool(R.lookup($.c, $.key)))))) {
        R.child(R.slot($, "c"), $.key).value = 1;
        const _loop1Source = R.list([1, 2, 3, 4, 5, 6, 0]);
        _loop1: for (const _loop1Key of R.keys(_loop1Source)) {
          c.tick();
          $.i = R.copy(_loop1Source[_loop1Key]);
          if (R.bool((R.bool((R.bool(!R.bool(R.lookup($.p, (R.str("itms") + R.str($.i))))) || R.bool(!R.bool(c.f.in_array(R.at($.p, (R.str("itmk") + R.str($.i))), R.list(["ER", "R"]), true))))) || R.bool((R.cmp(R.at($.p, (R.str("itme") + R.str($.i))), $.elec_cap) >= 0))))) {
            continue _loop1;
          }
          R.increment(R.child(R.slot($, "p"), (R.str("itme") + R.str($.i))), 1, true);
          R.modify(R.slot($, "log"), ".", "⟪023990⟫1⟪021940⟫<br>");
          break _loop1;
        }
      } else if (R.bool((R.bool((R.bool(R.eq($.id, 91)) && R.bool(!R.bool(!R.bool(R.lookup($.gamevars, "tr_90")))))) && R.bool(!R.bool(R.lookup($.c, $.key)))))) {
        R.child(R.slot($, "c"), $.key).value = 1;
        R.child(R.slot($, "p"), "sp").value = R.copy(R.at($.p, "msp"));
        R.child(R.slot($, "p"), "rage").value = R.copy(c.f.min(255, R.add(R.at($.p, "rage"), 60)));
        R.modify(R.slot($, "log"), ".", "⟪023991⟫60⟪001062⟫<br>");
      } else if (R.bool((R.bool((R.bool((R.bool(R.eq($.id, 90)) && R.bool((R.lookup($.c, $.key) != null)))) && R.bool((R.cmp(R.at($.c, $.key), 0) >= 0)))) && R.bool((R.cmp((R.lookup($.gamevars, "tr_90", true) ?? 0), R.at($.c, $.key)) > 0))))) {
        R.child(R.slot($, "c"), $.key).value = (-R.num(1));
        if (R.bool(!R.bool(!R.bool(R.lookup($.c, "kimi_no_ss"))))) {
          return null;
        }
        R.modify(R.child(R.slot($, "p"), "ss"), "+", 150);
        R.child(R.slot($, "p"), "mss").value = R.copy(c.f.max(R.at($.p, "ss"), R.at($.p, "mss")));
        R.modify(R.slot($, "log"), ".", "⟪023992⟫150⟪001062⟫<br>");
      } else if (R.bool((R.bool((R.bool((R.bool((R.bool(R.eq($.id, 110)) && R.bool((R.cmp($.now, $.starttime) >= 0)))) && R.bool((R.cmp($.now, R.add($.starttime, 3300)) < 0)))) && R.bool(!R.bool(R.lookup($.p, "pgroup"))))) && R.bool(!R.bool(R.lookup(R.lookup($.c, $.key, true), R.at($.p, "pls"))))))) {
        c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/song.inc.php")), $, true, true);
        if (R.bool(!R.bool((R.lookup(c.f.set_season_lines(), R.at($.p, "pls")) != null)))) {
          return null;
        }
        R.child(R.child(R.slot($, "c"), $.key), R.at($.p, "pls")).value = 1;
        if (R.bool(!R.bool(!R.bool(R.lookup($.c, "kimi_no_ss"))))) {
          return null;
        }
        R.modify(R.child(R.slot($, "p"), "ss"), "+", 100);
        R.child(R.slot($, "p"), "mss").value = R.copy(c.f.max(R.at($.p, "ss"), R.at($.p, "mss")));
        R.modify(R.slot($, "log"), ".", "⟪023993⟫100⟪001062⟫<br>");
      }
      return null;
    } finally { R.release($); }
  });
  c.declare("title_search_window", function rule_title_search_window(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["p","id"], [0]);
    try {
      R.alias(R.slot($, "gamevars"), R.slot(c.globals, "gamevars"));
      R.alias(R.slot($, "weather"), R.slot(c.globals, "weather"));
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      $.key = (R.str("tr_") + R.str($.id));
      if (R.bool((R.bool(!R.bool(c.f.title_reward_has($.p, $.id))) || R.bool(!R.bool((R.lookup(R.lookup($.p, "clbpara", true), $.key) != null && R.lookup($.gamevars, $.key) != null)))))) {
        return false;
      }
      R.alias(R.slot($, "progress"), R.child(R.child(R.slot($, "p"), "clbpara"), $.key));
      if (R.bool((R.bool((R.cmp(R.at($.progress, "seen"), R.at(R.at($.gamevars, $.key), "seq")) >= 0)) || R.bool((R.cmp(R.at($.progress, "used"), (R.bool(R.eq($.id, 87)) ? 5 : 6)) >= 0))))) {
        return false;
      }
      if (R.bool(R.eq($.id, 87))) {
        R.modify(R.slot($, "log"), ".", "⟪023994⟫50⟪010349⟫<br>");
      } else {
        if (R.bool((R.cmp($.weather, 14) >= 0))) {
          return false;
        }
        c.f.title_reward_mastery(R.slot($, "p"), 15);
        R.modify(R.slot($, "log"), ".", "⟪023995⟫15⟪023996⟫50⟪010349⟫<br>");
      }
      R.child(R.slot($, "progress"), "seen").value = R.copy(R.at(R.at($.gamevars, $.key), "seq"));
      R.increment(R.child(R.slot($, "progress"), "used"), 1, true);
      R.child(R.slot($, "p"), "sp").value = R.copy(c.f.min(R.at($.p, "msp"), R.add(R.at($.p, "sp"), 50)));
      return true;
      return null;
    } finally { R.release($); }
  });
  c.declare("title_search_meet", function rule_title_search_meet(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["p","other","own_view"], [0]);
    if (_args.length <= 2) $.own_view = true;
    try {
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      if (R.bool((R.bool((R.bool((R.bool(!R.bool(!R.bool(R.lookup($.other, "type")))) || R.bool(!R.bool(R.lookup($.other, "killnum"))))) || R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.p, "clbpara", true), "tr_77")))))) || R.bool(!R.bool(c.f.title_reward_has($.p, 77)))))) {
        return null;
      }
      R.child(R.child(R.slot($, "p"), "clbpara"), "tr_77").value = 1;
      R.child(R.slot($, "p"), "rage").value = R.copy(c.f.min(255, R.add(R.at($.p, "rage"), 20)));
      $.msg = "⟪023997⟫20⟪001062⟫<br>";
      if (R.bool($.own_view)) {
        R.modify(R.slot($, "log"), ".", $.msg);
      } else {
        R.child(R.slot($, "p"), "logsave").value = (R.str((R.lookup($.p, "logsave", true) ?? "")) + R.str($.msg));
      }
      return null;
    } finally { R.release($); }
  });
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/title_rewards.func.php")), $, true, true);
  return 1;
}
