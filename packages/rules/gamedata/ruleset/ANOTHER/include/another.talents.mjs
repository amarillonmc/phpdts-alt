import {event} from "../../../../../engine/events.mjs"
// BUFFALO · gamedata/ruleset/ANOTHER/include/another.talents.php · f9b507c
import * as R from "../../../../../engine/values.mjs"

export default function run(c, $) {
  c.declare("another_talent_definitions", function rule_another_talent_definitions(..._args) {
    const $ = R.bindArgs(R.scope(), _args, []);
    return c.table("ANOTHER/extra/another.talents","talents");
    return null;
  });
  c.declare("another_talent_points", function rule_another_talent_points(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["talents"]);
    return (R.bool(c.f.is_array($.talents)) ? c.f.array_sum($.talents) : 0);
    return null;
  });
  c.declare("another_talent_name", function rule_another_talent_name(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["p"]);
    return (R.bool((R.lookup(R.lookup(R.lookup($.p, "clbpara", true), "another", true), "display_name") != null)) ? R.at(R.at(R.at($.p, "clbpara"), "another"), "display_name") : R.at($.p, "name"));
    return null;
  });
  c.declare("another_validate_talents", function rule_another_validate_talents(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["input","error"], [1]);
    try {
      $.error = "";
      if (R.bool(!R.bool(c.f.is_array($.input)))) {
        $.error = "⟪007637⟫";
        return false;
      }
      $.defs = R.copy(c.f.another_talent_definitions());
      $.out = R.record();
      $.trees = R.record();
      const _loop1Source = $.input;
      _loop1: for (const _loop1Key of R.keys(_loop1Source)) {
        c.tick();
        $.id = _loop1Key;
        $.level = R.copy(_loop1Source[_loop1Key]);
        if (R.bool((R.bool(!R.bool((R.lookup($.defs, $.id) != null))) || R.bool((R.bool(!R.bool(c.f.is_int($.level))) && R.bool(!R.bool((R.bool(c.f.is_string($.level)) && R.bool(c.f.preg_match("/^[0-9]+$/D", $.level)))))))))) {
          $.error = "⟪007638⟫";
          return false;
        }
        $.level = R.copy(c.f.intval($.level));
        if (R.bool((R.bool((R.cmp($.level, 0) < 0)) || R.bool((R.cmp($.level, R.at(R.at($.defs, $.id), "max")) > 0))))) {
          $.error = (R.str(R.at(R.at($.defs, $.id), "name")) + R.str("⟪007639⟫"));
          return false;
        }
        if (R.bool(!R.bool($.level))) {
          continue _loop1;
        }
        R.child(R.slot($, "out"), $.id).value = R.copy($.level);
        if (R.bool(!R.bool(R.lookup(R.lookup($.defs, $.id, true), "ultimate")))) {
          $.tree = R.copy(R.at(R.at($.defs, $.id), "tree"));
          R.child(R.slot($, "trees"), $.tree).value = R.add((R.bool((R.lookup($.trees, $.tree) != null)) ? R.at($.trees, $.tree) : 0), $.level);
        }
      }
      if (R.bool((R.cmp(c.f.another_talent_points($.out), 35) > 0))) {
        $.error = "⟪007640⟫";
        return false;
      }
      const _loop2Source = $.out;
      _loop2: for (const _loop2Key of R.keys(_loop2Source)) {
        c.tick();
        $.id = _loop2Key;
        $.level = R.copy(_loop2Source[_loop2Key]);
        if (R.bool((R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.defs, $.id, true), "ultimate")))) && R.bool((R.bool(!R.bool((R.lookup($.trees, R.at(R.at($.defs, $.id), "tree")) != null))) || R.bool(!R.eq(R.at($.trees, R.at(R.at($.defs, $.id), "tree")), 9, true))))))) {
          $.error = event("anTalent",{talent:$.defs[$.id].name});
          return false;
        }
      }
      return $.out;
      return null;
    } finally { R.release($); }
  });
  c.declare("another_talent", function rule_another_talent(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["p","id"]);
    $.defs = R.copy(c.f.another_talent_definitions());
    if (R.bool(!R.bool((R.lookup($.defs, $.id) != null)))) {
      return 0;
    }
    $.cp = R.copy((R.bool((R.lookup($.p, "clbpara") != null)) ? R.at($.p, "clbpara") : R.record()));
    if (R.bool(!R.bool(c.f.is_array($.cp)))) {
      $.cp = R.copy(c.f.json_decode($.cp, true));
    }
    $.n = R.copy((R.bool((R.lookup(R.lookup(R.lookup($.cp, "another", true), "talents", true), $.id) != null)) ? c.f.intval(R.at(R.at(R.at($.cp, "another"), "talents"), $.id)) : 0));
    return c.f.max(0, c.f.min(R.at(R.at($.defs, $.id), "max"), $.n));
    return null;
  });
  c.declare("another_talent_value", function rule_another_talent_value(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["p","id"]);
    $.n = R.copy(c.f.another_talent($.p, $.id));
    if (R.bool(!R.bool($.n))) {
      return 0;
    }
    $.defs = R.copy(c.f.another_talent_definitions());
    $.cfg = R.copy((R.bool(c.f.function_exists("another_config")) ? c.f.another_config() : R.record()));
    $.values = R.copy((R.bool((R.bool((R.lookup(R.lookup($.cfg, "talents", true), $.id) != null)) && R.bool(c.f.is_array(R.at(R.at($.cfg, "talents"), $.id))))) ? R.at(R.at($.cfg, "talents"), $.id) : R.at(R.at($.defs, $.id), "values")));
    return (R.bool((R.lookup($.values, (R.num($.n) - R.num(1))) != null)) ? R.at($.values, (R.num($.n) - R.num(1))) : R.at(R.at(R.at($.defs, $.id), "values"), (R.num($.n) - R.num(1))));
    return null;
  });
  c.declare("another_max_hp", function rule_another_max_hp(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["p"]);
    return c.f.max(1, c.f.intval(c.f.floor((R.num((R.bool((R.lookup($.p, "mhp") != null)) ? R.at($.p, "mhp") : 400)) * R.num(R.add(1, R.arithmetic(c.f.another_talent_value($.p, "E1"), "/", 100)))))));
    return null;
  });
  c.declare("another_max_sp", function rule_another_max_sp(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["p"]);
    return c.f.max(1, c.f.intval(c.f.floor((R.num((R.bool((R.lookup($.p, "msp") != null)) ? R.at($.p, "msp") : 400)) * R.num(R.add(1, R.arithmetic(c.f.another_talent_value($.p, "A2"), "/", 100)))))));
    return null;
  });
  c.declare("another_talent_same_team", function rule_another_talent_same_team(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["a","b"]);
    return (R.bool((R.bool(!R.bool(!R.bool(R.lookup($.a, "teamID")))) && R.bool((R.lookup($.b, "teamID") != null)))) && R.bool(R.eq(R.str(R.at($.a, "teamID")), R.str(R.at($.b, "teamID")), true)));
    return null;
  });
  c.declare("another_add_rep", function rule_another_add_rep(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["p","amount"], [0]);
    try {
      $.amount = R.copy(c.f.round((R.num(c.f.max(0, c.f.floatval($.amount))) * R.num(R.add(1, R.arithmetic(c.f.another_talent_value($.p, "C1"), "/", 100)))), 2));
      if (R.bool(!R.bool((R.lookup(R.lookup(R.lookup($.p, "clbpara", true), "another", true), "rep") != null)))) {
        R.child(R.child(R.child(R.slot($, "p"), "clbpara"), "another"), "rep").value = 0;
      }
      R.child(R.child(R.child(R.slot($, "p"), "clbpara"), "another"), "rep").value = R.copy(c.f.round(R.add(R.at(R.at(R.at($.p, "clbpara"), "another"), "rep"), $.amount), 2));
      return $.amount;
      return null;
    } finally { R.release($); }
  });
  c.declare("another_discovery_chance", function rule_another_discovery_chance(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["p","base","kind","target"]);
    if (_args.length <= 3) $.target = R.record();
    $.bonus = R.copy((R.bool(c.f.another_talent($.p, "AU")) ? 30 : 0));
    if (R.bool(R.eq($.kind, "player", true))) {
      R.modify(R.slot($, "bonus"), "+", c.f.another_talent_value($.p, "P4"));
    }
    if (R.bool(R.eq($.kind, "trap", true))) {
      R.modify(R.slot($, "bonus"), "+", c.f.another_talent_value($.p, "P3"));
    }
    $.hidden = R.copy((R.bool(c.f.in_array($.kind, R.list(["player", "npc", "trap"]), true)) ? c.f.another_talent_value($.target, "I2") : 0));
    return c.f.max(0, c.f.min(100, (R.num((R.num($.base) * R.num(R.add(1, R.arithmetic($.bonus, "/", 100))))) * R.num((R.num(1) - R.num(R.arithmetic($.hidden, "/", 100)))))));
    return null;
  });
  c.declare("another_status_value", function rule_another_status_value(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["p","kind","now"]);
    $.st = R.copy((R.bool((R.lookup(R.lookup(R.lookup(R.lookup($.p, "clbpara", true), "another", true), "statuses", true), $.kind) != null)) ? R.at(R.at(R.at(R.at($.p, "clbpara"), "another"), "statuses"), $.kind) : R.record()));
    return (R.bool((R.bool(!R.bool(!R.bool($.st))) && R.bool((R.cmp(R.at($.st, "until"), $.now) > 0)))) ? c.f.floatval(R.at($.st, "power")) : 0);
    return null;
  });
  c.declare("another_apply_status", function rule_another_apply_status(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["p","kind","spec","players","now","messages"], [0,3,5]);
    try {
      $.names = R.dict(["poison", "⟪001616⟫", "burn", "⟪007642⟫", "slow", "⟪007643⟫", "weaken", "⟪007644⟫", "attack", "⟪006742⟫", "defense", "⟪006743⟫"]);
      if (R.bool((R.bool(!R.bool((R.lookup($.names, $.kind) != null))) || R.bool(!R.bool(R.lookup($.p, "hp")))))) {
        return false;
      }
      $.duration = R.copy(c.f.max(1, c.f.intval((R.bool((R.lookup($.spec, "duration") != null)) ? R.at($.spec, "duration") : 20))));
      $.incoming = R.dict([
        "until", R.add($.now, $.duration),
        "power", R.copy(c.f.max(0, c.f.floatval((R.bool((R.lookup($.spec, "power") != null)) ? R.at($.spec, "power") : 5)))),
        "source", R.copy(c.f.intval((R.bool((R.lookup($.spec, "source") != null)) ? R.at($.spec, "source") : 0)))
      ]);
      $.cfg = R.copy((R.bool(c.f.function_exists("another_config")) ? c.f.another_config() : R.record()));
      $.interval = R.copy(c.f.max(1, c.f.intval((R.bool((R.lookup(R.lookup($.cfg, "combat", true), "poison_interval") != null)) ? R.at(R.at($.cfg, "combat"), "poison_interval") : 5))));
      if (R.bool((R.bool(R.eq($.kind, "poison", true)) || R.bool(R.eq($.kind, "burn", true))))) {
        R.child(R.slot($, "incoming"), "next").value = R.add($.now, $.interval);
      }
      $.old = R.copy((R.bool((R.lookup(R.lookup(R.lookup(R.lookup($.p, "clbpara", true), "another", true), "statuses", true), $.kind) != null)) ? R.at(R.at(R.at(R.at($.p, "clbpara"), "another"), "statuses"), $.kind) : R.record()));
      if (R.bool((R.bool(!R.bool(!R.bool($.old))) && R.bool((R.cmp(R.at($.old, "until"), $.now) > 0))))) {
        R.child(R.slot($, "incoming"), "power").value = R.copy(c.f.max(R.at($.incoming, "power"), R.at($.old, "power")));
        R.child(R.slot($, "incoming"), "until").value = R.copy(c.f.max(R.at($.incoming, "until"), R.at($.old, "until")));
        if (R.bool((R.lookup($.old, "next") != null))) {
          R.child(R.slot($, "incoming"), "next").value = R.copy(R.at($.old, "next"));
        }
      }
      R.child(R.child(R.child(R.child(R.slot($, "p"), "clbpara"), "another"), "statuses"), $.kind).value = R.copy($.incoming);
      R.child(R.slot($, "messages")).value = (R.str((R.str((R.str(c.f.another_talent_name($.p)) + R.str("⟪007645⟫"))) + R.str(R.at($.names, $.kind)))) + R.str("⟪001582⟫"));
      if (R.bool(c.f.another_talent($.p, "L3"))) {
        const _loop3Source = $.players;
        _loop3: for (const _loop3Key of R.keys(_loop3Source)) {
          c.tick();
          R.alias(R.slot($, "mate"), R.slot(_loop3Source, _loop3Key));
          if (R.bool((R.bool((R.bool(!R.bool(R.lookup($.mate, "hp"))) || R.bool(R.eq(c.f.intval(R.at($.mate, "pid")), c.f.intval(R.at($.p, "pid")), true)))) || R.bool(!R.bool(c.f.another_talent_same_team($.p, $.mate)))))) {
            continue _loop3;
          }
          $.copy = R.copy($.incoming);
          $.existing = R.copy((R.bool((R.lookup(R.lookup(R.lookup(R.lookup($.mate, "clbpara", true), "another", true), "statuses", true), $.kind) != null)) ? R.at(R.at(R.at(R.at($.mate, "clbpara"), "another"), "statuses"), $.kind) : R.record()));
          if (R.bool((R.bool(!R.bool(!R.bool($.existing))) && R.bool((R.cmp(R.at($.existing, "until"), $.now) > 0))))) {
            R.child(R.slot($, "copy"), "power").value = R.copy(c.f.max(R.at($.copy, "power"), R.at($.existing, "power")));
            R.child(R.slot($, "copy"), "until").value = R.copy(c.f.max(R.at($.copy, "until"), R.at($.existing, "until")));
            if (R.bool((R.lookup($.existing, "next") != null))) {
              R.child(R.slot($, "copy"), "next").value = R.copy(c.f.min(R.at($.copy, "next"), R.at($.existing, "next")));
            }
          }
          R.child(R.child(R.child(R.child(R.slot($, "mate"), "clbpara"), "another"), "statuses"), $.kind).value = R.copy($.copy);
          R.child(R.slot($, "messages")).value = (R.str((R.str((R.str((R.str("⟪007646⟫") + R.str(R.at($.names, $.kind)))) + R.str("⟪007647⟫"))) + R.str(c.f.another_talent_name($.mate)))) + R.str("。"));
        }
        R.remove($, "mate");
      }
      return true;
      return null;
    } finally { R.release($); }
  });
  c.declare("another_damage", function rule_another_damage(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["p","amount","source","now","messages"], [0,4]);
    try {
      $.before = R.copy(c.f.max(0, c.f.intval(R.at($.p, "hp"))));
      if (R.bool(!R.bool($.before))) {
        return 0;
      }
      $.amount = R.copy(c.f.max(0, c.f.floatval($.amount)));
      if (R.bool(R.eq($.source, "poison", true))) {
        R.modify(R.slot($, "amount"), "*", (R.num(1) - R.num(R.arithmetic(c.f.another_talent_value($.p, "E3"), "/", 100))));
      }
      $.amount = R.copy(c.f.intval(c.f.floor($.amount)));
      R.alias(R.slot($, "an"), R.child(R.child(R.slot($, "p"), "clbpara"), "another"));
      $.remaining = R.copy((R.bool((R.lookup($.an, "earth_left") != null)) ? c.f.intval(R.at($.an, "earth_left")) : 0));
      $.cooldown = R.copy((R.bool((R.lookup($.an, "earth_cd") != null)) ? c.f.intval(R.at($.an, "earth_cd")) : 0));
      if (R.bool((R.bool((R.bool((R.bool(!R.eq($.source, "zone", true)) && R.bool(c.f.another_talent($.p, "EU")))) && R.bool((R.cmp($.amount, $.before) >= 0)))) && R.bool((R.bool((R.cmp($.remaining, 0) > 0)) || R.bool((R.bool((R.cmp($.cooldown, 0) <= 0)) && R.bool((R.cmp($.before, 1) > 0))))))))) {
        if (R.bool((R.cmp($.remaining, 0) <= 0))) {
          $.cfg = R.copy((R.bool(c.f.function_exists("another_config")) ? c.f.another_config() : R.record()));
          R.child(R.slot($, "an"), "earth_left").value = R.copy(c.f.max(1, c.f.intval((R.bool((R.lookup(R.lookup($.cfg, "combat", true), "earth_actions") != null)) ? R.at(R.at($.cfg, "combat"), "earth_actions") : 3))));
          R.child(R.slot($, "an"), "earth_generation").value = R.copy((R.bool((R.lookup($.an, "earth_generation") != null)) ? R.add(c.f.intval(R.at($.an, "earth_generation")), 1) : 1));
          R.child(R.slot($, "messages")).value = event("anGuard",{actor:c.f.another_talent_name($.p)});
        } else {
          R.child(R.slot($, "messages")).value = (R.str((R.str("⟪007649⟫") + R.str(c.f.another_talent_name($.p)))) + R.str("。"));
        }
        R.child(R.slot($, "p"), "hp").value = 1;
      } else {
        R.child(R.slot($, "p"), "hp").value = R.copy(c.f.max(0, (R.num($.before) - R.num($.amount))));
      }
      return (R.num($.before) - R.num(R.at($.p, "hp")));
      return null;
    } finally { R.release($); }
  });
  c.declare("another_action_guard", function rule_another_action_guard(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["p"]);
    $.an = R.copy((R.bool((R.lookup(R.lookup($.p, "clbpara", true), "another") != null)) ? R.at(R.at($.p, "clbpara"), "another") : R.record()));
    return R.dict([
      "left", R.copy((R.bool((R.lookup($.an, "earth_left") != null)) ? c.f.intval(R.at($.an, "earth_left")) : 0)),
      "cd", R.copy((R.bool((R.lookup($.an, "earth_cd") != null)) ? c.f.intval(R.at($.an, "earth_cd")) : 0)),
      "generation", R.copy((R.bool((R.lookup($.an, "earth_generation") != null)) ? c.f.intval(R.at($.an, "earth_generation")) : 0))
    ]);
    return null;
  });
  c.declare("another_finish_action", function rule_another_finish_action(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["p","before"], [0]);
    try {
      R.alias(R.slot($, "an"), R.child(R.child(R.slot($, "p"), "clbpara"), "another"));
      $.generation = R.copy((R.bool((R.lookup($.an, "earth_generation") != null)) ? c.f.intval(R.at($.an, "earth_generation")) : 0));
      if (R.bool(!R.eq($.generation, R.at($.before, "generation"), true))) {
        return null;
      }
      if (R.bool((R.cmp(R.at($.before, "left"), 0) > 0))) {
        R.child(R.slot($, "an"), "earth_left").value = R.copy(c.f.max(0, (R.num(R.at($.before, "left")) - R.num(1))));
        if (R.bool(R.eq(R.at($.an, "earth_left"), 0, true))) {
          $.cfg = R.copy((R.bool(c.f.function_exists("another_config")) ? c.f.another_config() : R.record()));
          R.child(R.slot($, "an"), "earth_cd").value = R.copy(c.f.max(0, c.f.intval((R.bool((R.lookup(R.lookup($.cfg, "combat", true), "earth_cooldown") != null)) ? R.at(R.at($.cfg, "combat"), "earth_cooldown") : 6))));
        }
      } else if (R.bool((R.cmp(R.at($.before, "cd"), 0) > 0))) {
        R.child(R.slot($, "an"), "earth_cd").value = R.copy(c.f.max(0, (R.num(R.at($.before, "cd")) - R.num(1))));
      }
      return null;
    } finally { R.release($); }
  });
  c.declare("another_tick_statuses", function rule_another_tick_statuses(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["p","now","messages"], [0,2]);
    try {
      if (R.bool(!R.bool(R.lookup(R.lookup(R.lookup($.p, "clbpara", true), "another", true), "statuses")))) {
        return null;
      }
      $.cfg = R.copy((R.bool(c.f.function_exists("another_config")) ? c.f.another_config() : R.record()));
      $.interval = R.copy(c.f.max(1, c.f.intval((R.bool((R.lookup(R.lookup($.cfg, "combat", true), "poison_interval") != null)) ? R.at(R.at($.cfg, "combat"), "poison_interval") : 5))));
      const _loop4Source = R.at(R.at(R.at($.p, "clbpara"), "another"), "statuses");
      _loop4: for (const _loop4Key of R.keys(_loop4Source)) {
        c.tick();
        $.kind = _loop4Key;
        R.alias(R.slot($, "st"), R.slot(_loop4Source, _loop4Key));
        if (R.bool((R.bool((R.bool(R.eq($.kind, "poison", true)) || R.bool(R.eq($.kind, "burn", true)))) && R.bool((R.lookup($.st, "next") != null))))) {
          _loop5: while (R.bool((R.bool((R.bool((R.cmp(R.at($.st, "next"), $.now) <= 0)) && R.bool((R.cmp(R.at($.st, "next"), R.at($.st, "until")) <= 0)))) && R.bool((R.cmp(R.at($.p, "hp"), 0) > 0))))) {
            c.tick();
            $.lost = R.copy(c.f.another_damage(R.slot($, "p"), R.arithmetic((R.num(c.f.another_max_hp($.p)) * R.num(R.at($.st, "power"))), "/", 100), $.kind, R.at($.st, "next"), R.slot($, "messages")));
            R.child(R.slot($, "messages")).value = event("anEffect",{actor:c.f.another_talent_name($.p),effect:$.kind==="poison"?"⟪001616⟫":"⟪007642⟫",hp:$.lost});
            if (R.bool((R.cmp(R.at($.p, "hp"), 0) <= 0))) {
              R.child(R.child(R.child(R.slot($, "p"), "clbpara"), "another"), "killer").value = R.copy(c.f.intval(R.at($.st, "source")));
            }
            R.modify(R.child(R.slot($, "st"), "next"), "+", $.interval);
          }
        }
      }
      R.remove($, "st");
      const _loop6Source = R.at(R.at(R.at($.p, "clbpara"), "another"), "statuses");
      _loop6: for (const _loop6Key of R.keys(_loop6Source)) {
        c.tick();
        $.kind = _loop6Key;
        $.st = R.copy(_loop6Source[_loop6Key]);
        if (R.bool((R.cmp(R.at($.st, "until"), $.now) <= 0))) {
          R.remove(R.at(R.at(R.at($.p, "clbpara"), "another"), "statuses"), $.kind);
        }
      }
      return null;
    } finally { R.release($); }
  });
  c.declare("another_evasion", function rule_another_evasion(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["p","kind"]);
    $.rate = R.copy((R.bool(c.f.another_talent($.p, "AU")) ? c.f.another_talent_value($.p, "AU") : 0));
    if (R.bool((R.bool(R.eq($.kind, "attack", true)) && R.bool((R.cmp(R.at($.p, "hp"), (R.num(c.f.another_max_hp($.p)) * R.num(0.15))) < 0))))) {
      R.modify(R.slot($, "rate"), "+", c.f.another_talent_value($.p, "A4"));
    }
    return c.f.min(100, c.f.max(0, $.rate));
    return null;
  });
  c.declare("another_gain_exp", function rule_another_gain_exp(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["p","amount","messages"], [0,2]);
    try {
      R.alias(R.slot($, "baseexp"), R.slot(c.globals, "baseexp"));
      if (R.bool((R.bool(!R.bool(!R.bool(R.lookup($.p, "type")))) || R.bool((R.cmp($.amount, 0) <= 0))))) {
        return null;
      }
      $.cfg = R.copy((R.bool(c.f.function_exists("another_config")) ? c.f.another_config() : R.record()));
      $.base = R.copy(c.f.max(1, c.f.intval((R.bool((R.lookup($.cfg, "base_exp") != null)) ? R.at($.cfg, "base_exp") : (R.bool(($.baseexp != null)) ? $.baseexp : 9)))));
      R.modify(R.child(R.slot($, "p"), "exp"), "+", c.f.intval($.amount));
      $.level = R.copy(c.f.max(0, c.f.intval(R.at($.p, "lvl"))));
      $.threshold = (R.num(R.add((R.num(2) * R.num($.level)), 1)) * R.num($.base));
      if (R.bool((R.bool((R.cmp(R.at($.p, "exp"), $.threshold) < 0)) || R.bool((R.cmp($.level, 255) >= 0))))) {
        R.child(R.slot($, "p"), "upexp").value = R.copy($.threshold);
        if (R.bool((R.cmp($.level, 255) >= 0))) {
          R.child(R.slot($, "p"), "exp").value = R.copy($.threshold);
        }
        return null;
      }
      $.levels = R.copy(c.f.min((R.num(255) - R.num($.level)), R.add(1, c.f.intval(c.f.floor(R.arithmetic(R.arithmetic((R.num(R.at($.p, "exp")) - R.num($.threshold)), "/", $.base), "/", 2))))));
      $.oldhp = R.copy(c.f.another_max_hp($.p));
      $.oldsp = R.copy(c.f.another_max_sp($.p));
      $.dhp = R.copy(($.dsp = R.copy(($.datt = R.copy(($.ddef = R.copy(($.spref = 0))))))));
      _loop7: for (($.i = 0); R.bool(((R.cmp($.i, $.levels) < 0))); R.increment(R.slot($, "i"), 1, true)) {
        c.tick();
        R.modify(R.slot($, "dhp"), "+", c.f.rand(8, 10));
        R.modify(R.slot($, "dsp"), "+", c.f.rand(4, 6));
        R.modify(R.slot($, "datt"), "+", c.f.rand(2, 4));
        R.modify(R.slot($, "ddef"), "+", c.f.rand(3, 5));
        R.modify(R.slot($, "spref"), "+", c.f.round((R.num($.oldsp) * R.num(0.1))));
      }
      R.modify(R.child(R.slot($, "p"), "lvl"), "+", $.levels);
      R.modify(R.child(R.slot($, "p"), "mhp"), "+", $.dhp);
      R.modify(R.child(R.slot($, "p"), "msp"), "+", $.dsp);
      R.modify(R.child(R.slot($, "p"), "att"), "+", $.datt);
      R.modify(R.child(R.slot($, "p"), "def"), "+", $.ddef);
      if (R.bool((R.cmp(R.at($.p, "hp"), 0) > 0))) {
        R.child(R.slot($, "p"), "hp").value = R.copy(c.f.min(c.f.another_max_hp($.p), (R.num(R.add(R.at($.p, "hp"), c.f.another_max_hp($.p))) - R.num($.oldhp))));
      }
      R.child(R.slot($, "p"), "sp").value = R.copy(c.f.min(c.f.another_max_sp($.p), R.add((R.num(R.add(R.at($.p, "sp"), c.f.another_max_sp($.p))) - R.num($.oldsp)), $.spref)));
      R.child(R.slot($, "p"), "skillpoint").value = 0;
      R.child(R.slot($, "p"), "upexp").value = (R.num(R.add((R.num(2) * R.num(R.at($.p, "lvl"))), 1)) * R.num($.base));
      if (R.bool((R.cmp(R.at($.p, "lvl"), 255) >= 0))) {
        R.child(R.slot($, "p"), "exp").value = R.copy(R.at($.p, "upexp"));
      }
      R.child(R.slot($, "messages")).value = event("anLevel",{actor:c.f.another_talent_name($.p),levels:$.levels,hp:$.dhp,sp:$.dsp,attack:$.datt,defense:$.ddef});
      return null;
    } finally { R.release($); }
  });
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  return 1;
}
