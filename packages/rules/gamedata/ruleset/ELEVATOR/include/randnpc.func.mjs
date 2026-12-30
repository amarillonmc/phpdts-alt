// BUFFALO · gamedata/ruleset/ELEVATOR/include/randnpc.func.php · f9b507c
import * as R from "../../../../../engine/values.mjs"

export default function run(c, $) {
  c.declare("rr_pick", function rule_rr_pick(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["values"]);
    return R.at($.values, c.f.array_rand($.values));
    return null;
  });
  c.declare("rr_gen_itmsk", function rule_rr_gen_itmsk(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["rank","kind"]);
    $.pools = R.dict([
      "W", R.list(["c", "u", "e", "i", "w", "p", "N", "n", "r", "d", "L", "y"]),
      "D", R.list(["U", "E", "I", "W", "q", "P", "K", "C", "G", "D", "F", "A", "a", "m", "B", "b"]),
      "A", R.list(["c", "A", "a", "H", "M", "m", "B", "b"])
    ]);
    $.key = R.copy(c.f.substr($.kind, 0, 1));
    if (R.bool(!R.bool((R.lookup($.pools, $.key) != null)))) {
      return "";
    }
    $.tier = R.copy(c.f.min(4, R.int(c.f.ceil(R.arithmetic($.rank, "/", 5)))));
    $.pool = R.copy(c.f.array_slice(R.at($.pools, $.key), 0, c.f.min(c.f.count(R.at($.pools, $.key)), R.add(4, (R.num($.tier) * R.num(3))))));
    c.f.shuffle(R.slot($, "pool"));
    return c.f.implode("", c.f.array_slice($.pool, 0, c.f.mt_rand(0, c.f.min($.tier, c.f.count($.pool)))));
    return null;
  });
  c.declare("rr_skill_pool", function rule_rr_skill_pool(..._args) {
    const $ = R.bindArgs(R.scope(), _args, []);
    return R.dict([
      1, R.list(["c1_def", "c10_insight"]),
      2, R.list(["c1_crit", "c4_break"]),
      3, R.list(["c2_intuit", "c10_insight"]),
      4, R.list(["c1_veteran", "c4_break"]),
      5, R.list(["npc_flying", "c1_crit"]),
      6, R.list(["npc_purity", "c10_insight"])
    ]);
    return null;
  });
  c.declare("rr_generate_npc", function rule_rr_generate_npc(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["rank","offens_tend","defens_tend","variety","pool","tier","floor"]);
    if (_args.length <= 1) $.offens_tend = 0;
    if (_args.length <= 2) $.defens_tend = 0;
    if (_args.length <= 3) $.variety = 0;
    if (_args.length <= 4) $.pool = 0;
    if (_args.length <= 5) $.tier = 0;
    if (_args.length <= 6) $.floor = 1;
    $.rank = R.copy(c.f.max(1, R.int($.rank)));
    $.r = R.copy(c.f.min(20, $.rank));
    $.linear = R.add(1, (R.num(c.f.max(0, (R.num($.rank) - R.num(20)))) * R.num(.12)));
    $.variety = R.copy(c.f.max(0, c.f.min(20, R.int($.variety))));
    $.off = (R.num(R.arithmetic(c.f.mt_rand((R.num(90) - R.num($.variety)), R.add(110, $.variety)), "/", 100)) * R.num(R.add(1, R.arithmetic($.offens_tend, "/", 100))));
    $.def = (R.num(R.arithmetic(c.f.mt_rand((R.num(90) - R.num($.variety)), R.add(110, $.variety)), "/", 100)) * R.num(R.add(1, R.arithmetic($.defens_tend, "/", 100))));
    $.npc = R.dict([
      "type", 96,
      "name", (R.str("⟪008751⟫") + R.str($.rank)),
      "gd", "m",
      "icon", 0,
      "club", R.copy(c.f.rr_pick(R.list([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 13, 14, 17, 18, 19, 20, 21, 24]))),
      "mhp", R.int(c.f.round((R.num(c.f.min(8000, (R.num((R.num(320) * R.num(c.f.pow(1.15, $.r)))) * R.num($.def)))) * R.num($.linear)))),
      "msp", 400,
      "att", R.int(c.f.round((R.num((R.num((R.num(40) * R.num(c.f.pow(1.12, $.r)))) * R.num($.off))) * R.num($.linear)))),
      "def", R.int(c.f.round((R.num((R.num((R.num(40) * R.num(c.f.pow(1.12, $.r)))) * R.num($.def))) * R.num($.linear)))),
      "lvl", (R.num($.r) * R.num(3)),
      "money", R.add(140, (R.num(40) * R.num((R.num($.r) - R.num(1))))),
      "pose", R.copy(c.f.rr_pick(R.list([0, 1, 2, 4]))),
      "tactic", R.copy(c.f.mt_rand(1, 4)),
      "state", 0,
      "pgroup", 251,
      "rage", 0,
      "clbpara", R.dict(["elevator_npc", R.dict(["rank", R.copy($.rank)])])
    ]);
    R.child(R.slot($, "npc"), "hp").value = R.copy(R.at($.npc, "mhp"));
    R.child(R.slot($, "npc"), "sp").value = R.copy(R.at($.npc, "msp"));
    $.skill = R.int(c.f.round((R.num(R.arithmetic((R.num(25) * R.num(c.f.pow(1.25, $.r))), "/", 4)) * R.num($.off))));
    const _loop1Source = R.list(["wp", "wk", "wg", "wc", "wd", "wf"]);
    _loop1: for (const _loop1Key of R.keys(_loop1Source)) {
      c.tick();
      $.key = R.copy(_loop1Source[_loop1Key]);
      R.child(R.slot($, "npc"), $.key).value = R.copy($.skill);
    }
    R.child(R.slot($, "npc"), "wepk").value = R.copy(c.f.rr_pick(R.list(["WP", "WK", "WC", "WG", "WF", "WD"])));
    $.weapons = R.dict(["WP", "⟦i03119⟧", "WK", "⟦i03223⟧", "WC", "⟦i03224⟧", "WG", "⟦i03225⟧", "WF", "⟦i03226⟧", "WD", "⟦i03227⟧"]);
    R.child(R.slot($, "npc"), "wep").value = R.copy(R.at($.weapons, R.at($.npc, "wepk")));
    R.child(R.slot($, "npc"), "wepe").value = R.int(c.f.round((R.num((R.num((R.num(c.f.max((R.num($.r) * R.num(10)), c.f.pow(1.35, $.r))) * R.num(.6))) * R.num($.off))) * R.num($.linear))));
    R.child(R.slot($, "npc"), "weps").value = R.copy(c.f.max(10, (R.num($.r) * R.num(8))));
    R.child(R.slot($, "npc"), "wepsk").value = R.copy(c.f.rr_gen_itmsk($.r, R.at($.npc, "wepk")));
    const _loop2Source = R.dict(["arb", "DB", "arh", "DH", "ara", "DA", "arf", "DF", "art", "A"]);
    _loop2: for (const _loop2Key of R.keys(_loop2Source)) {
      c.tick();
      $.slot = _loop2Key;
      $.kind = R.copy(_loop2Source[_loop2Key]);
      R.child(R.slot($, "npc"), $.slot).value = R.copy((R.bool(R.eq($.slot, "art", true)) ? "⟦i03269⟧" : "⟦i03270⟧"));
      R.child(R.slot($, "npc"), (R.str($.slot) + R.str("k"))).value = R.copy($.kind);
      R.child(R.slot($, "npc"), (R.str($.slot) + R.str("e"))).value = R.copy((R.bool(R.eq($.kind, "A", true)) ? 1 : R.int(c.f.round((R.num((R.num((R.num(c.f.pow(1.25, $.r)) * R.num(3))) * R.num($.def))) * R.num($.linear))))));
      R.child(R.slot($, "npc"), (R.str($.slot) + R.str("s"))).value = R.copy(c.f.max(5, (R.num($.r) * R.num(5))));
      R.child(R.slot($, "npc"), (R.str($.slot) + R.str("sk"))).value = R.copy(c.f.rr_gen_itmsk($.r, $.kind));
    }
    $.skills = R.copy(c.f.rr_skill_pool());
    $.skilltier = R.copy(c.f.min(6, R.add(1, R.int(c.f.floor(R.arithmetic($.r, "/", 4))))));
    R.child(R.child(R.slot($, "npc"), "clbpara"), "skill").value = R.list([R.copy(c.f.rr_pick(R.at($.skills, $.skilltier)))]);
    if (R.bool((R.cmp($.skilltier, 3) >= 0))) {
      R.child(R.child(R.child(R.slot($, "npc"), "clbpara"), "skill")).value = R.copy(c.f.rr_pick(R.at($.skills, 1)));
    }
    R.child(R.child(R.slot($, "npc"), "clbpara"), "skill").value = R.copy(c.f.array_values(c.f.array_unique(R.at(R.at($.npc, "clbpara"), "skill"))));
    const _loop3Source = R.at(R.at($.npc, "clbpara"), "skill");
    _loop3: for (const _loop3Key of R.keys(_loop3Source)) {
      c.tick();
      $.sk = R.copy(_loop3Source[_loop3Key]);
      R.child(R.child(R.child(R.slot($, "npc"), "clbpara"), "skillpara"), $.sk).value = R.dict(["lvl", R.copy(c.f.min(2, R.int(c.f.floor(R.arithmetic($.r, "/", 8)))))]);
    }
    $.newskills = R.copy(c.f.array_values(c.f.array_intersect(c.f.elevator_round_skill_pool(), c.f.array_map(function rule_closure_gamedata_ruleset_ELEVATOR_include_randnpc_func_php_50(..._args) {
      const $ = R.bindArgs(R.scope(), _args, ["id"]);
      return (R.str("el_") + R.str($.id));
      return null;
    }, (R.lookup(c.globals, "elevator_npc_skill_pool", true) ?? R.list([449, 456, 464, 513, 515, 532, 558, 570, 755, 760, 437, 471, 422, 455, 442, 401, 761, 723, 552]))))));
    if (R.bool($.newskills)) {
      R.child(R.child(R.child(R.slot($, "npc"), "clbpara"), "skill")).value = R.copy(c.f.rr_pick($.newskills));
    }
    c.f.elevator_set_slot(R.slot($, "npc"), 1, R.dict(["itm", "⟦i02581⟧", "itmk", "HH", "itme", R.add(80, (R.num($.r) * R.num(5))), "itms", 2]));
    const _loop4Source = c.f.elevator_pool_loot($.pool, $.tier, $.floor, true);
    _loop4: for (const _loop4Key of R.keys(_loop4Source)) {
      c.tick();
      $.i = _loop4Key;
      $.item = R.copy(_loop4Source[_loop4Key]);
      c.f.elevator_set_slot(R.slot($, "npc"), R.add($.i, 2), $.item);
    }
    return $.npc;
    return null;
  });
  c.declare("elevator_insert_npc", function rule_elevator_insert_npc(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["npc","at"]);
    try {
      R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
      R.alias(R.slot($, "tablepre"), R.slot(c.globals, "tablepre"));
      $.row = R.copy(c.f.array_merge(c.f.create_dummy_playerdata(), $.npc));
      R.child(R.slot($, "row"), "validtime").value = R.copy((R.child(R.slot($, "row"), "endtime").value = R.copy($.at)));
      R.remove($.row, "pid");
      $.row = R.copy(c.f.player_format_with_db_structure($.row));
      R.remove($.row, "pid");
      $.db.array_insert((R.str($.tablepre) + R.str("players")), $.row);
      return R.int($.db.insert_id());
      return null;
    } finally { R.release($); }
  });
  c.declare("rr_add_randnpc", function rule_rr_add_randnpc(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["rank","num","offens_tend","defens_tend","variety","pls","addnews"]);
    if (_args.length <= 2) $.offens_tend = 0;
    if (_args.length <= 3) $.defens_tend = 0;
    if (_args.length <= 4) $.variety = 0;
    if (_args.length <= 5) $.pls = 0;
    if (_args.length <= 6) $.addnews = 0;
    try {
      R.alias(R.slot($, "now"), R.slot(c.globals, "now"));
      $.ids = R.record();
      _loop5: for (($.i = 0); R.bool(((R.cmp($.i, $.num) < 0))); R.increment(R.slot($, "i"), 1, true)) {
        c.tick();
        $.npc = R.copy(c.f.rr_generate_npc($.rank, $.offens_tend, $.defens_tend, $.variety));
        R.child(R.slot($, "npc"), "pls").value = R.int($.pls);
        R.child(R.slot($, "ids")).value = R.copy(c.f.elevator_insert_npc($.npc, $.now));
      }
      return $.ids;
      return null;
    } finally { R.release($); }
  });
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  return 1;
}
