// BUFFALO · gamedata/cache/ending_npc_1.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  $.er_base = c.table("BUFFALO/ending_npc_1","er_base");
  $.er_new = c.table("BUFFALO/ending_npc_1","er_new");
  R.child(R.slot($, "anpcinfo"), 34).value = R.copy($.er_base);
  R.child(R.child(R.slot($, "anpcinfo"), 34), "sub").value = R.record();
  const _loop1Source = $.er_new;
  _loop1: for (const _loop1Key of R.keys(_loop1Source)) {
    c.tick();
    $.er_i = _loop1Key;
    $.er_row = R.copy(_loop1Source[_loop1Key]);
    $.er_n = R.dict([
      "name", R.copy(R.at($.er_row, 0)),
      "gd", R.copy(R.at($.er_row, 1)),
      "mhp", R.copy(R.at($.er_row, 2)),
      "att", R.copy(R.at($.er_row, 3)),
      "def", R.copy(R.at($.er_row, 4)),
      "wep", R.copy(R.at($.er_row, 5)),
      "wepk", R.copy(R.at($.er_row, 6)),
      "wepe", R.copy(R.at($.er_row, 7)),
      "wepsk", R.copy(R.at($.er_row, 8)),
      "clubskill", R.copy(R.at($.er_row, 9)),
      "icon", (R.str((R.str("ending_routes/type34_") + R.str($.er_i))) + R.str(".jpg")),
      "clbpara", R.dict(["er_sub", R.copy($.er_i), "er_role", "new"]),
      "itm6", R.at(R.list(["⟦i03125⟧","⟦i03126⟧","⟦i03127⟧","⟦i03128⟧","⟦i03129⟧","⟦i03130⟧","⟦i03131⟧","⟦i03132⟧"]),$.er_i),
      "itmk6", "Z",
      "itme6", 1,
      "itms6", 1,
      "description", R.copy(R.at($.er_row, 11))
    ]);
    if (R.bool(R.eq($.er_i, 0))) {
      R.child(R.slot($, "er_n"), "itm1").value = "⟦i00416⟧";
      R.child(R.slot($, "er_n"), "itmk1").value = "WK";
      R.child(R.slot($, "er_n"), "itme1").value = 1500;
      R.child(R.slot($, "er_n"), "itms1").value = 800;
      R.child(R.slot($, "er_n"), "itmsk1").value = "rn";
    }
    if (R.bool(R.eq($.er_i, 1))) {
      R.child(R.slot($, "er_n"), "club").value = 98;
      const _loop2Source = R.list([R.list(["⟦i00417⟧", "WG", "n"]), R.list(["⟦i00418⟧", "WD", "d"]), R.list(["⟦i00419⟧", "WF", "u"]), R.list(["⟦i00420⟧", "WG", "r"])]);
      _loop2: for (const _loop2Key of R.keys(_loop2Source)) {
        c.tick();
        $.er_j = _loop2Key;
        $.er_ammo = R.copy(_loop2Source[_loop2Key]);
        $.er_s = R.add($.er_j, 1);
        R.child(R.slot($, "er_n"), (R.str("itm") + R.str($.er_s))).value = R.copy(R.at($.er_ammo, 0));
        R.child(R.slot($, "er_n"), (R.str("itmk") + R.str($.er_s))).value = R.copy(R.at($.er_ammo, 1));
        R.child(R.slot($, "er_n"), (R.str("itme") + R.str($.er_s))).value = 1200;
        R.child(R.slot($, "er_n"), (R.str("itms") + R.str($.er_s))).value = 9999;
        R.child(R.slot($, "er_n"), (R.str("itmsk") + R.str($.er_s))).value = R.copy(R.at($.er_ammo, 2));
      }
    }
    if (R.bool(R.eq($.er_i, 3))) {
      R.child(R.slot($, "er_n"), "itm1").value = "⟦i00421⟧";
      R.child(R.slot($, "er_n"), "itmk1").value = "TN";
      R.child(R.slot($, "er_n"), "itme1").value = 3000;
      R.child(R.slot($, "er_n"), "itms1").value = 4;
    }
    if (R.bool(R.eq($.er_i, 4))) {
      R.child(R.slot($, "er_n"), "club").value = 7;
    }
    if (R.bool(R.eq($.er_i, 6))) {
      R.child(R.slot($, "er_n"), "itm1").value = "⟦i00422⟧";
      R.child(R.slot($, "er_n"), "itmk1").value = "AA";
      R.child(R.slot($, "er_n"), "itme1").value = 0;
      R.child(R.slot($, "er_n"), "itms1").value = 25;
    }
    R.child(R.child(R.child(R.slot($, "anpcinfo"), 34), "sub"), $.er_i).value = R.copy($.er_n);
  }
  R.child(R.child(R.child(R.slot($, "anpcinfo"), 34), "sub"), 8).value = R.dict([
    "name", "⟦n00084⟧",
    "mhp", 5000,
    "msp", 300,
    "att", 1200,
    "def", 800,
    "lvl", 40,
    "skill", 300,
    "money", 0,
    "wep", "⟦i00423⟧",
    "wepk", "WF",
    "wepe", 300,
    "weps", 65535,
    "wepsk", "w",
    "clubskill", R.record(),
    "clbpara", R.dict(["er_sub", 8, "er_role", "illusion"]),
    "icon", "ending_routes/type34_6.jpg",
    "description", "⟪002276⟫"
  ]);
  const _loop3Source = R.list(["arb", "arh", "ara", "arf", "art"]);
  _loop3: for (const _loop3Key of R.keys(_loop3Source)) {
    c.tick();
    $.er_slot = R.copy(_loop3Source[_loop3Key]);
    const _loop4Source = R.list(["", "k", "e", "s", "sk", "para"]);
    _loop4: for (const _loop4Key of R.keys(_loop4Source)) {
      c.tick();
      $.er_suffix = R.copy(_loop4Source[_loop4Key]);
      R.child(R.child(R.child(R.child(R.slot($, "anpcinfo"), 34), "sub"), 8), (R.str($.er_slot) + R.str($.er_suffix))).value = R.copy((R.bool(c.f.in_array($.er_suffix, R.list(["e", "s"]), true)) ? 0 : ""));
    }
  }
  R.remove($, "er_slot");
  R.remove($, "er_suffix");
  $.er_animals = c.table("BUFFALO/ending_npc_1","er_animals");
  const _loop5Source = R.list([36, 37]);
  _loop5: for (const _loop5Key of R.keys(_loop5Source)) {
    c.tick();
    $.er_type = R.copy(_loop5Source[_loop5Key]);
    R.child(R.slot($, "anpcinfo"), $.er_type).value = R.copy(c.f.array_merge($.er_base, R.dict([
      "pgroup", R.copy((R.bool(R.eq($.er_type, 37)) ? 3 : 0)),
      "pls", R.copy((R.bool(R.eq($.er_type, 37)) ? 121 : 34)),
      "rage", R.copy((R.bool(R.eq($.er_type, 37)) ? 150 : 0)),
      "pose", R.copy((R.bool(R.eq($.er_type, 37)) ? 1 : 7)),
      "arb", "⟦i00424⟧",
      "art", "⟦i00425⟧",
      "sub", R.record()
    ])));
    const _loop6Source = $.er_animals;
    _loop6: for (const _loop6Key of R.keys(_loop6Source)) {
      c.tick();
      $.er_i = _loop6Key;
      $.er_row = R.copy(_loop6Source[_loop6Key]);
      $.is_kiko_boss = (R.bool(R.eq($.er_type, 37)) && R.bool(R.eq($.er_i, 6)));
      $.er_clb = R.dict(["er_sub", R.copy($.er_i), "er_role", R.copy((R.bool(R.eq($.er_type, 36)) ? "hub" : "boss"))]);
      if (R.bool($.is_kiko_boss)) {
        R.child(R.slot($, "er_clb"), "kiko_count").value = 3;
      }
      R.child(R.child(R.child(R.slot($, "anpcinfo"), $.er_type), "sub"), $.er_i).value = R.dict([
        "name", R.copy(R.at($.er_row, 0)),
        "gd", R.copy(R.at($.er_row, 1)),
        "mhp", R.copy(R.at($.er_row, 2)),
        "att", R.copy(R.at($.er_row, 3)),
        "def", R.copy(R.at($.er_row, 4)),
        "wep", R.copy(R.at($.er_row, 5)),
        "wepk", R.copy(R.at($.er_row, 6)),
        "wepe", 600,
        "clubskill", R.copy((R.bool($.is_kiko_boss) ? R.record() : R.list([R.copy(R.at($.er_row, 7))]))),
        "icon", (R.str((R.str((R.str((R.str("ending_routes/type") + R.str($.er_type))) + R.str("_"))) + R.str($.er_i))) + R.str(".jpg")),
        "clbpara", R.copy($.er_clb),
        "description", R.copy((R.bool(R.eq($.er_type, 36)) ? R.at($.er_row, 8) : R.at($.er_row, 9)))
      ]);
    }
  }
  R.child(R.slot($, "anpcinfo"), 35).value = R.copy(c.f.array_merge($.er_base, R.dict([
    "pgroup", 3,
    "pls", 128,
    "mhp", 50000,
    "att", 4500,
    "def", 3000,
    "arb", "⟦i00426⟧",
    "art", "⟦i00427⟧",
    "clubskill", R.copy(c.f.array_column($.er_animals, 7)),
    "sub", R.dict([
      0, R.dict([
        "name", "⟦n00085⟧",
        "club", 13,
        "wep", "⟦i00428⟧",
        "wepk", "WN",
        "wepe", 0,
        "icon", "ending_routes/type35_0.jpg",
        "clbpara", R.dict(["er_sub", 0, "er_role", "boss"]),
        "itm6", "⟦i00429⟧",
        "itmk6", "X",
        "itme6", 1,
        "itms6", 1,
        "description", "⟪002291⟫"
      ]),
      1, R.dict([
        "name", "⟦n00086⟧",
        "club", 2,
        "wep", "⟦i00430⟧",
        "wepk", "WK",
        "wepe", 1000,
        "icon", "ending_routes/type35_1.jpg",
        "clbpara", R.dict(["er_sub", 1, "er_role", "boss"]),
        "itm6", "⟦i00431⟧",
        "itmk6", "X",
        "itme6", 1,
        "itms6", 1,
        "description", "⟪002292⟫"
      ])
    ])
  ])));
  $.er_old = c.table("BUFFALO/ending_npc_1","er_old");
  R.child(R.slot($, "anpcinfo"), 39).value = R.copy(c.f.array_merge($.er_base, R.dict(["pgroup", 3, "horizon", 2, "arb", "⟦i00432⟧", "art", "⟦i00433⟧", "skill", 2200, "lvl", 160, "sub", R.record()])));
  const _loop7Source = $.er_old;
  _loop7: for (const _loop7Key of R.keys(_loop7Source)) {
    c.tick();
    $.er_i = _loop7Key;
    $.er_row = R.copy(_loop7Source[_loop7Key]);
    $.er_n = R.dict([
      "name", R.copy(R.at($.er_row, 0)),
      "gd", R.copy(R.at($.er_row, 1)),
      "mhp", R.copy(R.at($.er_row, 2)),
      "att", R.copy(R.at($.er_row, 3)),
      "def", R.copy(R.at($.er_row, 4)),
      "wep", R.copy(R.at($.er_row, 5)),
      "wepk", R.copy(R.at($.er_row, 6)),
      "wepe", 1800,
      "wepsk", R.copy(R.at($.er_row, 7)),
      "clubskill", R.copy(R.at($.er_row, 8)),
      "pls", R.add(120, $.er_i),
      "icon", (R.str((R.str("ending_routes/type39_") + R.str($.er_i))) + R.str(".jpg")),
      "clbpara", R.dict(["er_sub", R.copy($.er_i), "er_role", "old"]),
      "itm1", "⟦i00434⟧",
      "itmk1", "WK",
      "itme1", 2500,
      "itms1", 9999,
      "itmsk1", "rn",
      "itm2", "⟦i00435⟧",
      "itmk2", "WG",
      "itme2", 2500,
      "itms2", 9999,
      "itmsk2", "uy",
      "itm3", "⟦i00436⟧",
      "itmk3", "WF",
      "itme3", 1800,
      "itms3", 9999,
      "itmsk3", "eiy",
      "itm4", "⟦i00437⟧",
      "itmk4", "HB",
      "itme4", 6000,
      "itms4", 6,
      "description", R.copy(R.at($.er_row, 9))
    ]);
    if (R.bool(R.eq($.er_i, 6))) {
      R.child(R.child(R.slot($, "er_n"), "clbpara"), "curses").value = R.dict(["revenge", 1]);
    }
    if (R.bool(R.eq($.er_i, 5))) {
      R.child(R.child(R.slot($, "er_n"), "clbpara"), "curses").value = R.dict(["legbreak", 1]);
    }
    R.child(R.child(R.child(R.slot($, "anpcinfo"), 39), "sub"), $.er_i).value = R.copy($.er_n);
  }
  R.child(R.slot($, "anpcinfo"), 40).value = R.copy(c.f.array_merge($.er_base, R.dict([
    "pgroup", 3,
    "horizon", 2,
    "pls", 121,
    "clubskill", R.list(["npc_retro_barrier"]),
    "sub", R.dict([
      0, R.dict([
        "name", "⟦n00087⟧",
        "gd", "f",
        "mhp", 11111,
        "msp", 200,
        "att", 200,
        "def", 200,
        "lvl", 30,
        "skill", 180,
        "wep", "⟦i00438⟧",
        "wepk", "WG",
        "wepe", 250,
        "weps", 400,
        "arb", "⟦i00439⟧",
        "arbk", "DB",
        "arbe", 50,
        "arbs", 100,
        "arh", "⟦i00440⟧",
        "arhk", "DH",
        "arhe", 25,
        "arhs", 100,
        "arf", "⟦i00441⟧",
        "arfk", "DF",
        "arfe", 25,
        "arfs", 100,
        "ara", "⟦i00442⟧",
        "arak", "DA",
        "arae", 25,
        "aras", 100,
        "art", "⟦i00443⟧",
        "artk", "AD",
        "arte", 20,
        "arts", 10,
        "icon", "ending_routes/type40_0.jpg",
        "description", "⟪002301⟫"
      ]),
      1, R.dict([
        "name", "⟦n00088⟧",
        "gd", "f",
        "mhp", 303303,
        "msp", 200,
        "att", 200,
        "def", 303303,
        "lvl", 1303,
        "skill", 100,
        "money", 55000,
        "rage", 0,
        "pose", 0,
        "tactic", 0,
        "wep", "⟦i00444⟧",
        "wepk", "WK",
        "wepe", 500,
        "weps", 500,
        "wepsk", "",
        "arb", "⟦i00445⟧",
        "arbk", "DB",
        "arbe", 50,
        "arbs", 100,
        "arh", "⟦i00444⟧",
        "arhk", "DH",
        "arhe", 25,
        "arhs", 100,
        "ara", "⟦i00444⟧",
        "arak", "DA",
        "arae", 25,
        "aras", 100,
        "arf", "⟦i00444⟧",
        "arfk", "DF",
        "arfe", 25,
        "arfs", 100,
        "art", "⟦i00444⟧",
        "artk", "AD",
        "arte", 20,
        "arts", 10,
        "icon", "ending_routes/type40_1.jpg",
        "description", "⟪002302⟫"
      ]),
      2, R.dict([
        "name", "⟦n00089⟧",
        "gd", "m",
        "mhp", 40000,
        "msp", 400,
        "att", 800,
        "def", 800,
        "lvl", 64,
        "skill", 700,
        "wep", "⟦i00446⟧",
        "wepk", "WK",
        "wepe", 3600,
        "weps", 360,
        "wepsk", "rd",
        "arb", "⟦i00447⟧",
        "arbk", "DB",
        "arbe", 500,
        "arbs", 400,
        "arbsk", "Aa",
        "arh", "⟦i00448⟧",
        "arhk", "DH",
        "arhe", 200,
        "arhs", 300,
        "arf", "⟦i00449⟧",
        "arfk", "DF",
        "arfe", 200,
        "arfs", 300,
        "ara", "⟦i00450⟧",
        "arak", "DA",
        "arae", 200,
        "aras", 300,
        "art", "⟦i00451⟧",
        "artk", "A",
        "arte", 200,
        "arts", 300,
        "artsk", "Hc",
        "icon", "ending_routes/type40_2.jpg",
        "description", "⟪002303⟫"
      ])
    ])
  ])));
  const _loop8Source = R.at(R.at($.anpcinfo, 40), "sub");
  _loop8: for (const _loop8Key of R.keys(_loop8Source)) {
    c.tick();
    $.er_i = _loop8Key;
    R.alias(R.slot($, "er_n"), R.slot(_loop8Source, _loop8Key));
    R.child(R.slot($, "er_n"), "clbpara").value = R.dict(["er_sub", R.copy($.er_i), "er_role", "extra"]);
    R.child(R.slot($, "er_n"), "itm1").value = "⟦i00452⟧";
    R.child(R.slot($, "er_n"), "itmk1").value = "WG";
    R.child(R.slot($, "er_n"), "itme1").value = 1800;
    R.child(R.slot($, "er_n"), "itms1").value = 9999;
    R.child(R.slot($, "er_n"), "itmsk1").value = "ny";
    R.child(R.slot($, "er_n"), "itm2").value = "⟦i00453⟧";
    R.child(R.slot($, "er_n"), "itmk2").value = "Y";
    R.child(R.slot($, "er_n"), "itme2").value = 1000;
    R.child(R.slot($, "er_n"), "itms2").value = 4;
    R.child(R.slot($, "er_n"), "itm3").value = "⟦i00454⟧";
    R.child(R.slot($, "er_n"), "itmk3").value = "TN";
    R.child(R.slot($, "er_n"), "itme3").value = 8000;
    R.child(R.slot($, "er_n"), "itms3").value = 4;
  }
  R.remove($, "er_n");
  R.child(R.slot($, "anpcinfo"), 41).value = R.copy(c.f.array_merge($.er_base, R.dict([
    "pgroup", 3,
    "horizon", 2,
    "skill", 3000,
    "lvl", 200,
    "att", 13000,
    "def", 6000,
    "arb", "⟦i00455⟧",
    "art", "⟦i00456⟧",
    "sub", R.dict([
      0, R.dict([
        "name", "⟦n00090⟧",
        "gd", "m",
        "mhp", 150000,
        "pls", 128,
        "wep", "⟦i00457⟧",
        "wepk", "WF",
        "wepe", 2500,
        "wepsk", "wy",
        "clubskill", R.list(["npc_fate_record"]),
        "clbpara", R.dict(["er_sub", 0, "er_role", "final", "curses", R.dict(["betrayal", 1])]),
        "icon", "ending_routes/type41_0.jpg",
        "itm6", "⟦i00458⟧",
        "itmk6", "X",
        "itme6", 1,
        "itms6", 1,
        "description", "⟪002304⟫"
      ]),
      1, R.dict([
        "name", "⟦n00091⟧",
        "gd", "f",
        "mhp", 120000,
        "pls", 129,
        "wep", "⟦i00459⟧",
        "wepk", "WK",
        "wepe", 2800,
        "wepsk", "rn",
        "clubskill", R.list(["npc_dimension_theft", "npc_prefetch"]),
        "clbpara", R.dict(["er_sub", 1, "er_role", "final"]),
        "icon", "ending_routes/type41_1.jpg",
        "itm6", "⟦i00460⟧",
        "itmk6", "X",
        "itme6", 1,
        "itms6", 1,
        "description", "⟪002305⟫"
      ])
    ])
  ])));
  R.child(R.slot($, "anpcinfo"), 42).value = R.copy(c.f.array_merge($.er_base, R.dict([
    "mhp", 8000,
    "msp", 300,
    "att", 600,
    "def", 1500,
    "lvl", 90,
    "rage", 0,
    "pose", 7,
    "wep", "⟦i00461⟧",
    "wepk", "WP",
    "wepe", 50,
    "arb", "⟦i00462⟧",
    "art", "⟦i00463⟧",
    "clubskill", R.list(["npc_steam_guard"]),
    "sub", R.dict([
      0, R.dict(["name", "⟦n00092⟧", "icon", "ending_routes/type42_0.jpg", "clbpara", R.dict(["er_sub", 0, "er_role", "steam"]), "description", "⟪002306⟫"]),
      1, R.dict(["name", "⟦n00093⟧", "icon", "ending_routes/type42_1.jpg", "clbpara", R.dict(["er_sub", 1, "er_role", "steam"]), "description", "⟪002307⟫"])
    ])
  ])));
  R.remove($, "er_base");
  R.remove($, "er_new");
  R.remove($, "er_old");
  R.remove($, "er_animals");
  R.remove($, "er_i");
  R.remove($, "er_j");
  R.remove($, "er_s");
  R.remove($, "er_row");
  R.remove($, "er_type");
  R.remove($, "er_ammo");
  R.remove($, "er_n");
  R.remove($, "is_kiko_boss");
  R.remove($, "er_clb");
  return 1;
}
