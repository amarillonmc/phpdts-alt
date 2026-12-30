// BUFFALO · include/game/attr.func.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  c.declare("get_find_r", function rule_get_find_r(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["weather","pls","pose","tactic","club","inf"]);
    if (_args.length <= 0) $.weather = 0;
    if (_args.length <= 1) $.pls = 0;
    if (_args.length <= 2) $.pose = 0;
    if (_args.length <= 3) $.tactic = 0;
    if (_args.length <= 4) $.club = 0;
    if (_args.length <= 5) $.inf = "";
    $._FIND = R.dict([
      "weather", R.list([10, 20, 0, (-R.num(2)), (-R.num(3)), (-R.num(10)), (-R.num(7)), 5, (-R.num(10)), (-R.num(20)), 0, (-R.num(7)), (-R.num(5)), (-R.num(30)), (-R.num(5)), (-R.num(20)), 0, 20, 15]),
      "pls", R.list([20, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 10, 0, 20]),
      "pose", R.list([0, 0, 0, 25, (-R.num(10)), (-R.num(25)), 85, 0, 25]),
      "tactic", R.record()
    ]);
    $.find_r = 0;
    R.modify(R.slot($, "find_r"), "+", R.at(R.at($._FIND, "pose"), $.pose));
    R.modify(R.slot($, "find_r"), "+", R.at(R.at($._FIND, "weather"), $.weather));
    R.modify(R.slot($, "find_r"), "+", R.at(R.at($._FIND, "pls"), $.pls));
    return $.find_r;
    return null;
  });
  c.declare("get_hide_r", function rule_get_hide_r(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["weather","pls","pose","tactic","club","inf"]);
    if (_args.length <= 0) $.weather = 0;
    if (_args.length <= 1) $.pls = 0;
    if (_args.length <= 2) $.pose = 0;
    if (_args.length <= 3) $.tactic = 0;
    if (_args.length <= 4) $.club = 0;
    if (_args.length <= 5) $.inf = "";
    $._HIDE = R.dict([
      "weather", R.record(),
      "pls", R.record(),
      "pose", R.list([0, (-R.num(25)), 0, (-R.num(10)), 10, (-R.num(25)), (-R.num(40)), (-R.num(40))]),
      "tactic", R.list([0, 0, 0, (-R.num(15)), 15])
    ]);
    $.hide_r = 0;
    R.modify(R.slot($, "hide_r"), "+", R.at(R.at($._HIDE, "tactic"), $.tactic));
    return $.hide_r;
    return null;
  });
  c.declare("get_active_r", function rule_get_active_r(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["weather","pls","pose","tactic","club","inf","wpose"]);
    if (_args.length <= 0) $.weather = 0;
    if (_args.length <= 1) $.pls = 0;
    if (_args.length <= 2) $.pose = 0;
    if (_args.length <= 3) $.tactic = 0;
    if (_args.length <= 4) $.club = 0;
    if (_args.length <= 5) $.inf = "";
    if (_args.length <= 6) $.wpose = 0;
    try {
      R.alias(R.slot($, "active_obbs"), R.slot(c.globals, "active_obbs"));
      R.alias(R.slot($, "inf_active_p"), R.slot(c.globals, "inf_active_p"));
      $._ACTIVE = R.dict([
        "weather", R.list([10, 20, 0, (-R.num(5)), (-R.num(10)), (-R.num(20)), (-R.num(15)), 0, (-R.num(7)), (-R.num(10)), (-R.num(10)), (-R.num(5)), 0, (-R.num(5)), (-R.num(20)), (-R.num(5)), 0, 20]),
        "pls", R.record(),
        "pose", R.list([0, 0, 0, 0, 25, (-R.num(25)), 5]),
        "tactic", R.record()
      ]);
      $._DACTIVE = R.dict(["pose", R.list([0, 0, 50, 0, 0, 0, 0])]);
      $.active_r = R.copy($.active_obbs);
      R.modify(R.slot($, "active_r"), "+", R.at(R.at($._ACTIVE, "weather"), $.weather));
      R.modify(R.slot($, "active_r"), "+", R.at(R.at($._ACTIVE, "pose"), $.pose));
      R.modify(R.slot($, "active_r"), "-", R.at(R.at($._DACTIVE, "pose"), $.wpose));
      const _loop1Source = $.inf_active_p;
      _loop1: for (const _loop1Key of R.keys(_loop1Source)) {
        c.tick();
        $.inf_ky = _loop1Key;
        $.value = R.copy(_loop1Source[_loop1Key]);
        if (R.bool(!R.eq(c.f.strpos($.inf, $.inf_ky), false, true))) {
          R.modify(R.slot($, "active_r"), "*", $.value);
        }
      }
      return $.active_r;
      return null;
    } finally { R.release($); }
  });
  c.declare("get_hitrate", function rule_get_hitrate(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["wkind","skill","club","inf"]);
    if (_args.length <= 0) $.wkind = "N";
    if (_args.length <= 1) $.skill = 0;
    if (_args.length <= 2) $.club = 0;
    if (_args.length <= 3) $.inf = "";
    try {
      R.alias(R.slot($, "hitrate_obbs"), R.slot(c.globals, "hitrate_obbs"));
      R.alias(R.slot($, "hitrate_max_obbs"), R.slot(c.globals, "hitrate_max_obbs"));
      R.alias(R.slot($, "hitrate_r"), R.slot(c.globals, "hitrate_r"));
      R.alias(R.slot($, "weather"), R.slot(c.globals, "weather"));
      R.alias(R.slot($, "inf_htr_p"), R.slot(c.globals, "inf_htr_p"));
      $.hitrate = R.copy(R.at($.hitrate_obbs, $.wkind));
      R.modify(R.slot($, "hitrate"), "+", c.f.round((R.num($.skill) * R.num(R.at($.hitrate_r, $.wkind)))));
      if (R.bool((R.cmp($.hitrate, R.at($.hitrate_max_obbs, $.wkind)) > 0))) {
        $.hitrate = R.copy(R.at($.hitrate_max_obbs, $.wkind));
      }
      const _loop2Source = $.inf_htr_p;
      _loop2: for (const _loop2Key of R.keys(_loop2Source)) {
        c.tick();
        $.inf_ky = _loop2Key;
        $.value = R.copy(_loop2Source[_loop2Key]);
        if (R.bool(!R.eq(c.f.strpos($.inf, $.inf_ky), false, true))) {
          R.modify(R.slot($, "hitrate"), "*", $.value);
        }
      }
      if (R.bool(R.eq($.weather, 12))) {
        R.modify(R.slot($, "hitrate"), "+", 20);
      }
      return $.hitrate;
      return null;
    } finally { R.release($); }
  });
  c.declare("get_counter", function rule_get_counter(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["wkind","tactic","club","inf"]);
    if (_args.length <= 0) $.wkind = "N";
    if (_args.length <= 1) $.tactic = 0;
    if (_args.length <= 2) $.club = 0;
    if (_args.length <= 3) $.inf = "";
    try {
      R.alias(R.slot($, "counter_obbs"), R.slot(c.globals, "counter_obbs"));
      R.alias(R.slot($, "inf_counter_p"), R.slot(c.globals, "inf_counter_p"));
      $.counter = R.copy(R.at($.counter_obbs, $.wkind));
      if (R.bool(R.eq($.tactic, 4))) {
        $.counter = 0;
      } else if (R.bool(R.eq($.tactic, 3))) {
        R.modify(R.slot($, "counter"), "+", 30);
      }
      const _loop3Source = $.inf_counter_p;
      _loop3: for (const _loop3Key of R.keys(_loop3Source)) {
        c.tick();
        $.inf_ky = _loop3Key;
        $.value = R.copy(_loop3Source[_loop3Key]);
        if (R.bool(!R.eq(c.f.strpos($.inf, $.inf_ky), false, true))) {
          R.modify(R.slot($, "counter"), "*", $.value);
        }
      }
      return $.counter;
      return null;
    } finally { R.release($); }
  });
  c.declare("get_attack_p", function rule_get_attack_p(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["weather","pls","pose","tactic","club","inf","active"]);
    if (_args.length <= 0) $.weather = 0;
    if (_args.length <= 1) $.pls = 0;
    if (_args.length <= 2) $.pose = 0;
    if (_args.length <= 3) $.tactic = 0;
    if (_args.length <= 4) $.club = 0;
    if (_args.length <= 5) $.inf = "";
    if (_args.length <= 6) $.active = 1;
    try {
      R.alias(R.slot($, "inf_att_p"), R.slot(c.globals, "inf_att_p"));
      $._ATTACK = R.dict([
        "weather", R.list([10, 10, 0, (-R.num(5)), (-R.num(10)), (-R.num(20)), (-R.num(15)), 0, 0, 7, 20, (-R.num(7)), (-R.num(20)), (-R.num(5)), (-R.num(10)), (-R.num(10)), (-R.num(10)), 10]),
        "pls", R.list([0, 0, 0, 0, 0, 0, 10, 0, 0, (-R.num(10)), 0, 0, 0, 0, (-R.num(10)), 0, 0, 0, 10, 0, 0, 0]),
        "pose", R.list([0, 100, 0, (-R.num(25)), 25, (-R.num(50)), 50]),
        "tactic", R.list([0, 20, (-R.num(25)), 25, (-R.num(50))])
      ]);
      $.attack = 100;
      R.modify(R.slot($, "attack"), "+", R.at(R.at($._ATTACK, "weather"), $.weather));
      R.modify(R.slot($, "attack"), "+", R.at(R.at($._ATTACK, "pls"), $.pls));
      if (R.bool($.active)) {
        R.modify(R.slot($, "attack"), "+", R.at(R.at($._ATTACK, "pose"), $.pose));
      } else {
        R.modify(R.slot($, "attack"), "+", R.at(R.at($._ATTACK, "tactic"), $.tactic));
      }
      const _loop4Source = $.inf_att_p;
      _loop4: for (const _loop4Key of R.keys(_loop4Source)) {
        c.tick();
        $.inf_ky = _loop4Key;
        $.value = R.copy(_loop4Source[_loop4Key]);
        if (R.bool(!R.eq(c.f.strpos($.inf, $.inf_ky), false, true))) {
          R.modify(R.slot($, "attack"), "*", $.value);
        }
      }
      $.attack = R.copy((R.bool((R.cmp($.attack, 0) > 0)) ? $.attack : 1));
      return R.arithmetic($.attack, "/", 100);
      return null;
    } finally { R.release($); }
  });
  c.declare("get_defend_p", function rule_get_defend_p(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["weather","pls","pose","tactic","club","inf","active"]);
    if (_args.length <= 0) $.weather = 0;
    if (_args.length <= 1) $.pls = 0;
    if (_args.length <= 2) $.pose = 0;
    if (_args.length <= 3) $.tactic = 0;
    if (_args.length <= 4) $.club = 0;
    if (_args.length <= 5) $.inf = "";
    if (_args.length <= 6) $.active = 1;
    try {
      R.alias(R.slot($, "inf_def_p"), R.slot(c.globals, "inf_def_p"));
      $._DEFEND = R.dict([
        "weather", R.list([10, 30, 0, 0, (-R.num(3)), (-R.num(15)), (-R.num(10)), 0, (-R.num(20)), (-R.num(30)), (-R.num(50)), (-R.num(5)), (-R.num(20)), (-R.num(3)), (-R.num(20)), 5, (-R.num(30)), 30]),
        "pls", R.list([0, (-R.num(10)), 10, 0, 0, 0, 0, 0, 0, 0, 0, (-R.num(10)), 10, 0, 0, 0, 0, 0, 0, 0, 10, 0]),
        "pose", R.list([0, 25, 0, (-R.num(25)), (-R.num(50)), (-R.num(50)), (-R.num(466))]),
        "tactic", R.list([0, (-R.num(20)), 50, (-R.num(25)), 0])
      ]);
      $.defend = 100;
      R.modify(R.slot($, "defend"), "+", R.at(R.at($._DEFEND, "weather"), $.weather));
      R.modify(R.slot($, "defend"), "+", R.at(R.at($._DEFEND, "pls"), $.pls));
      if (R.bool($.active)) {
        R.modify(R.slot($, "defend"), "+", R.at(R.at($._DEFEND, "pose"), $.pose));
      } else {
        R.modify(R.slot($, "defend"), "+", R.at(R.at($._DEFEND, "tactic"), $.tactic));
      }
      const _loop5Source = $.inf_def_p;
      _loop5: for (const _loop5Key of R.keys(_loop5Source)) {
        c.tick();
        $.inf_ky = _loop5Key;
        $.value = R.copy(_loop5Source[_loop5Key]);
        if (R.bool(!R.eq(c.f.strpos($.inf, $.inf_ky), false, true))) {
          R.modify(R.slot($, "defend"), "*", $.value);
        }
      }
      $.defend = R.copy((R.bool((R.cmp($.defend, 0) > 0)) ? $.defend : 1));
      return R.arithmetic($.defend, "/", 100);
      return null;
    } finally { R.release($); }
  });
  c.emit("\n");
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  R.alias(R.slot($, "gamecfg"), R.slot(c.globals, "gamecfg"));
  c.include(c.f.config("combatcfg", $.gamecfg), $, true, false);
  return 1;
}
