// BUFFALO · api.php · f9b507c
import * as R from "../engine/values.mjs"

export default function run(c, $) {
  c.declare("getcorpseaction", function rule_getcorpseaction(..._args) {
    const $ = R.bindArgs(R.scope(), _args, []);
    $.list = R.record();
    if (R.bool(R.eq($.club, 20))) {
      R.child(R.slot($, "list")).value = R.dict(["key", "element_split", "title", "⟪000040⟫"]);
      if (R.bool(!R.bool(c.f.check_skill_unlock("c20_zombie", $.pdata)))) {
        R.child(R.slot($, "list")).value = R.dict(["key", "c20_zombie", "title", "⟪000041⟫"]);
      }
    } else {
      R.child(R.slot($, "list")).value = R.dict(["key", "destory", "title", "⟪000042⟫"]);
    }
    if (R.bool($.cstick_flag)) {
      R.child(R.slot($, "list")).value = R.dict(["key", "cstick", "title", "⟪000043⟫"]);
    }
    if (R.bool($.pickpocket_flag)) {
      R.child(R.slot($, "list")).value = R.dict(["key", "pickpocket", "title", "⟪000044⟫"]);
    }
    if (R.bool($.loot_depot_flag)) {
      R.child(R.slot($, "list")).value = R.dict(["key", "loot_depot", "title", "⟪000045⟫"]);
    }
    R.child(R.slot($, "list")).value = R.dict(["key", "back", "title", "⟪000046⟫"]);
    return $.list;
    return null;
  });
  c.declare("getcorpseitems", function rule_getcorpseitems(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["tdata"]);
    $.list = R.record();
    if (R.bool((R.bool(R.at($.tdata, "weps")) && R.bool(R.at($.tdata, "wepe"))))) {
      R.child(R.slot($, "list")).value = R.dict([
        "key", "wep",
        "type", R.copy(c.f.parse_kinfo_desc(R.at($.tdata, "wepk"), R.at($.tdata, "wepsk"))),
        "name", R.copy(c.f.parse_nameinfo_desc(R.at($.tdata, "wep"), R.at($.tdata, "horizon"))),
        "props", R.copy((R.bool(R.at($.tdata, "wepsk")) ? c.f.parse_skinfo_desc(R.at($.tdata, "wepsk"), R.at($.tdata, "wepk"), 1) : "")),
        "quality", R.copy(R.at($.tdata, "wepe")),
        "durability", R.copy(R.at($.tdata, "weps"))
      ]);
    }
    if (R.bool((R.bool(R.at($.tdata, "arbs")) && R.bool(R.at($.tdata, "arbe"))))) {
      R.child(R.slot($, "list")).value = R.dict([
        "key", "arb",
        "type", R.copy(c.f.parse_kinfo_desc(R.at($.tdata, "arbk"), R.at($.tdata, "arbsk"))),
        "name", R.copy(c.f.parse_nameinfo_desc(R.at($.tdata, "arb"), R.at($.tdata, "horizon"))),
        "props", R.copy((R.bool(R.at($.tdata, "arbsk")) ? c.f.parse_skinfo_desc(R.at($.tdata, "arbsk"), R.at($.tdata, "arbk"), 1) : "")),
        "quality", R.copy(R.at($.tdata, "arbe")),
        "durability", R.copy(R.at($.tdata, "arbs"))
      ]);
    }
    if (R.bool(R.at($.tdata, "arhs"))) {
      R.child(R.slot($, "list")).value = R.dict([
        "key", "arh",
        "type", R.copy(c.f.parse_kinfo_desc(R.at($.tdata, "arhk"), R.at($.tdata, "arhsk"))),
        "name", R.copy(c.f.parse_nameinfo_desc(R.at($.tdata, "arh"), R.at($.tdata, "horizon"))),
        "props", R.copy((R.bool(R.at($.tdata, "arhsk")) ? c.f.parse_skinfo_desc(R.at($.tdata, "arhsk"), R.at($.tdata, "arhk"), 1) : "")),
        "quality", R.copy(R.at($.tdata, "arhe")),
        "durability", R.copy(R.at($.tdata, "arhs"))
      ]);
    }
    if (R.bool(R.at($.tdata, "aras"))) {
      R.child(R.slot($, "list")).value = R.dict([
        "key", "ara",
        "type", R.copy(c.f.parse_kinfo_desc(R.at($.tdata, "arak"), R.at($.tdata, "arask"))),
        "name", R.copy(c.f.parse_nameinfo_desc(R.at($.tdata, "ara"), R.at($.tdata, "horizon"))),
        "props", R.copy((R.bool(R.at($.tdata, "arask")) ? c.f.parse_skinfo_desc(R.at($.tdata, "arask"), R.at($.tdata, "arak"), 1) : "")),
        "quality", R.copy(R.at($.tdata, "arae")),
        "durability", R.copy(R.at($.tdata, "aras"))
      ]);
    }
    if (R.bool(R.at($.tdata, "arfs"))) {
      R.child(R.slot($, "list")).value = R.dict([
        "key", "arf",
        "type", R.copy(c.f.parse_kinfo_desc(R.at($.tdata, "arfk"), R.at($.tdata, "arfsk"))),
        "name", R.copy(c.f.parse_nameinfo_desc(R.at($.tdata, "arf"), R.at($.tdata, "horizon"))),
        "props", R.copy((R.bool(R.at($.tdata, "arfsk")) ? c.f.parse_skinfo_desc(R.at($.tdata, "arfsk"), R.at($.tdata, "arfk"), 1) : "")),
        "quality", R.copy(R.at($.tdata, "arfe")),
        "durability", R.copy(R.at($.tdata, "arfs"))
      ]);
    }
    if (R.bool(R.at($.tdata, "arts"))) {
      R.child(R.slot($, "list")).value = R.dict([
        "key", "art",
        "type", R.copy(c.f.parse_kinfo_desc(R.at($.tdata, "artk"), R.at($.tdata, "artsk"))),
        "name", R.copy(c.f.parse_nameinfo_desc(R.at($.tdata, "art"), R.at($.tdata, "horizon"))),
        "props", R.copy((R.bool(R.at($.tdata, "artsk")) ? c.f.parse_skinfo_desc(R.at($.tdata, "artsk"), R.at($.tdata, "artk"), 1) : "")),
        "quality", R.copy(R.at($.tdata, "arte")),
        "durability", R.copy(R.at($.tdata, "arts"))
      ]);
    }
    if (R.bool(R.at($.tdata, "itms0"))) {
      R.child(R.slot($, "list")).value = R.dict([
        "key", "itm0",
        "type", R.copy(c.f.parse_kinfo_desc(R.at($.tdata, "itmk0"), R.at($.tdata, "itmsk0"))),
        "name", R.copy(c.f.parse_nameinfo_desc(R.at($.tdata, "itm0"), R.at($.tdata, "horizon"))),
        "props", R.copy((R.bool(R.at($.tdata, "artsk")) ? c.f.parse_skinfo_desc(R.at($.tdata, "itmsk0"), R.at($.tdata, "itmk0"), 1) : "")),
        "quality", R.copy(R.at($.tdata, "itme0")),
        "durability", R.copy(R.at($.tdata, "itms0"))
      ]);
    }
    if (R.bool(R.at($.tdata, "itms1"))) {
      R.child(R.slot($, "list")).value = R.dict([
        "key", "itm1",
        "type", R.copy(c.f.parse_kinfo_desc(R.at($.tdata, "itmk1"), R.at($.tdata, "itmsk1"))),
        "name", R.copy(c.f.parse_nameinfo_desc(R.at($.tdata, "itm1"), R.at($.tdata, "horizon"))),
        "props", R.copy((R.bool(R.at($.tdata, "artsk")) ? c.f.parse_skinfo_desc(R.at($.tdata, "itmsk1"), R.at($.tdata, "itmk1"), 1) : "")),
        "quality", R.copy(R.at($.tdata, "itme1")),
        "durability", R.copy(R.at($.tdata, "itms1"))
      ]);
    }
    if (R.bool(R.at($.tdata, "itms2"))) {
      R.child(R.slot($, "list")).value = R.dict([
        "key", "itm2",
        "type", R.copy(c.f.parse_kinfo_desc(R.at($.tdata, "itmk2"), R.at($.tdata, "itmsk2"))),
        "name", R.copy(c.f.parse_nameinfo_desc(R.at($.tdata, "itm2"), R.at($.tdata, "horizon"))),
        "props", R.copy((R.bool(R.at($.tdata, "artsk")) ? c.f.parse_skinfo_desc(R.at($.tdata, "itmsk2"), R.at($.tdata, "itmk2"), 1) : "")),
        "quality", R.copy(R.at($.tdata, "itme2")),
        "durability", R.copy(R.at($.tdata, "itms2"))
      ]);
    }
    if (R.bool(R.at($.tdata, "itms3"))) {
      R.child(R.slot($, "list")).value = R.dict([
        "key", "itm3",
        "type", R.copy(c.f.parse_kinfo_desc(R.at($.tdata, "itmk3"), R.at($.tdata, "itmsk3"))),
        "name", R.copy(c.f.parse_nameinfo_desc(R.at($.tdata, "itm3"), R.at($.tdata, "horizon"))),
        "props", R.copy((R.bool(R.at($.tdata, "artsk")) ? c.f.parse_skinfo_desc(R.at($.tdata, "itmsk3"), R.at($.tdata, "itmk3"), 1) : "")),
        "quality", R.copy(R.at($.tdata, "itme3")),
        "durability", R.copy(R.at($.tdata, "itms3"))
      ]);
    }
    if (R.bool(R.at($.tdata, "itms4"))) {
      R.child(R.slot($, "list")).value = R.dict([
        "key", "itm4",
        "type", R.copy(c.f.parse_kinfo_desc(R.at($.tdata, "itmk4"), R.at($.tdata, "itmsk4"))),
        "name", R.copy(c.f.parse_nameinfo_desc(R.at($.tdata, "itm4"), R.at($.tdata, "horizon"))),
        "props", R.copy((R.bool(R.at($.tdata, "artsk")) ? c.f.parse_skinfo_desc(R.at($.tdata, "itmsk4"), R.at($.tdata, "itmk4"), 1) : "")),
        "quality", R.copy(R.at($.tdata, "itme4")),
        "durability", R.copy(R.at($.tdata, "itms4"))
      ]);
    }
    if (R.bool(R.at($.tdata, "itms5"))) {
      R.child(R.slot($, "list")).value = R.dict([
        "key", "itm5",
        "type", R.copy(c.f.parse_kinfo_desc(R.at($.tdata, "itmk5"), R.at($.tdata, "itmsk5"))),
        "name", R.copy(c.f.parse_nameinfo_desc(R.at($.tdata, "itm5"), R.at($.tdata, "horizon"))),
        "props", R.copy((R.bool(R.at($.tdata, "artsk")) ? c.f.parse_skinfo_desc(R.at($.tdata, "itmsk5"), R.at($.tdata, "itmk5"), 1) : "")),
        "quality", R.copy(R.at($.tdata, "itme5")),
        "durability", R.copy(R.at($.tdata, "itms5"))
      ]);
    }
    if (R.bool(R.at($.tdata, "itms6"))) {
      R.child(R.slot($, "list")).value = R.dict([
        "key", "itm6",
        "type", R.copy(c.f.parse_kinfo_desc(R.at($.tdata, "itmk6"), R.at($.tdata, "itmsk6"))),
        "name", R.copy(c.f.parse_nameinfo_desc(R.at($.tdata, "itm6"), R.at($.tdata, "horizon"))),
        "props", R.copy((R.bool(R.at($.tdata, "artsk")) ? c.f.parse_skinfo_desc(R.at($.tdata, "itmsk6"), R.at($.tdata, "itmk6"), 1) : "")),
        "quality", R.copy(R.at($.tdata, "itme6")),
        "durability", R.copy(R.at($.tdata, "itms6"))
      ]);
    }
    if (R.bool(R.at($.tdata, "money"))) {
      R.child(R.slot($, "list")).value = R.dict(["key", "money", "name", (R.str(R.at($.tdata, "money")) + R.str("⟪000047⟫"))]);
    }
    return $.list;
    return null;
  });
  c.declare("getbattleskills", function rule_getbattleskills(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["battle_skills"]);
    try {
      R.alias(R.slot($, "cskills"), R.slot(c.globals, "cskills"));
      return c.f.array_map((() => {
        const _captured = R.scope();
        _captured.cskills = R.copy($.cskills);
        return function rule_closure_api_php_206(..._args) {
          const $ = R.bindArgs(_captured, _args, ["item"]);
          return R.dict([
            "unlock", !R.bool(R.at($.item, 0)),
            "key", (R.str("bskill_") + R.str(R.at($.item, 1))),
            "title", R.copy(R.at(R.at($.cskills, R.at($.item, 1)), "name")),
            "desc", R.copy(R.at($.item, 2))
          ]);
          return null;
        };
      })(), $.battle_skills);
      return null;
    } finally { R.release($); }
  });
  c.declare("getskillpage", function rule_getskillpage(..._args) {
    const $ = R.bindArgs(R.scope(), _args, []);
    try {
      R.alias(R.slot($, "pdata"), R.slot(c.globals, "pdata"));
      R.alias(R.slot($, "cskills"), R.slot(c.globals, "cskills"));
      R.alias(R.slot($, "itemspkinfo"), R.slot(c.globals, "itemspkinfo"));
      R.alias(R.slot($, "clubinfo"), R.slot(c.globals, "clubinfo"));
      $.uidata = R.copy($.pdata);
      $.array = R.record();
      const _loop1Source = R.at(R.at($.uidata, "clbpara"), "skill");
      _loop1: for (const _loop1Key of R.keys(_loop1Source)) {
        c.tick();
        $.skid = R.copy(_loop1Source[_loop1Key]);
        $.cskill = R.copy(R.at($.cskills, $.skid));
        $.name = R.copy(R.at($.cskill, "name"));
        $.cdesc = R.copy(c.f.parse_skilldesc($.skid, $.uidata));
        $.num_input = R.copy(R.at($.cskill, "num_input"));
        $.input = R.copy(R.at($.cskill, "input"));
        $.unlock_flag = R.copy(c.f.check_skill_unlock($.skid, $.uidata));
        $.unlock_desc = R.copy(c.f.parse_skilllockdesc($.skid, $.unlock_flag));
        $.new_array = R.dict([
          "id", R.copy($.skid),
          "name", R.copy($.name),
          "desc", R.copy($.cdesc),
          "num", R.copy($.num_input),
          "action", R.copy($.input),
          "unlockFlag", R.copy($.unlock_flag),
          "unlockDesc", R.copy($.unlock_desc),
          "specialData", null
        ]);
        if (R.bool(R.eq($.skid, "c1_veteran", true))) {
          $.para = R.copy(c.f.get_clbpara(R.at($.uidata, "clbpara")));
          $.nchoice = R.copy(R.at(R.at(R.at($.para, "skillpara"), "c1_veteran"), "choice"));
          const _loop2Source = R.at(R.at($.cskills, "c1_veteran"), "choice");
          _loop2: for (const _loop2Key of R.keys(_loop2Source)) {
            c.tick();
            $.item = R.copy(_loop2Source[_loop2Key]);
            R.child(R.slot($, "list")).value = R.dict(["id", R.copy($.item), "title", R.copy(R.at($.itemspkinfo, $.item))]);
          }
          R.child(R.slot($, "new_array"), "specialData").value = R.dict(["now", R.copy(R.at($.itemspkinfo, $.nchoice)), "list", R.copy($.list)]);
        }
        if (R.bool(R.eq($.skid, "c3_enchant", true))) {
          $.exdmgarr = R.copy(c.f.get_skillvars("c3_enchant", "exdmgarr"));
          $.result = R.record();
          const _loop3Source = c.f.get_skillvars("c3_enchant", "exdmgdesc");
          _loop3: for (const _loop3Key of R.keys(_loop3Source)) {
            c.tick();
            $.ex = R.copy(_loop3Source[_loop3Key]);
            $.ex_r = R.copy(c.f.get_skillpara("c3_enchant", $.ex, R.at($.uidata, "clbpara")));
            c.f.array_push(R.slot($, "result"), R.dict(["title", R.copy($.ex), "value", R.copy($.ex_r)]));
          }
          R.child(R.slot($, "new_array"), "specialData").value = R.dict(["list", R.copy($.result)]);
        }
        if (R.bool(R.eq($.skid, "c5_focus", true))) {
          $.para = R.copy(c.f.get_clbpara(R.at($.uidata, "clbpara")));
          R.child(R.slot($, "new_array"), "specialData").value = R.dict(["now", R.copy(R.at(R.at(R.at($.para, "skillpara"), "c5_focus"), "choice"))]);
        }
        if (R.bool(R.eq($.skid, "c10_inspire", true))) {
          $.para = R.copy(c.f.get_clbpara(R.at($.uidata, "clbpara")));
          $.nchoice = R.copy(R.at(R.at(R.at($.para, "skillpara"), "c10_inspire"), "choice"));
          const _loop4Source = R.at(R.at($.cskills, $.skid), "choice");
          _loop4: for (const _loop4Key of R.keys(_loop4Source)) {
            c.tick();
            $.key = R.copy(_loop4Source[_loop4Key]);
            R.child(R.slot($, "list")).value = R.dict(["id", R.copy($.key), "title", R.copy(R.at($.clubinfo, $.key))]);
          }
          R.child(R.slot($, "new_array"), "specialData").value = R.dict(["now", R.copy(R.at($.clubinfo, $.nchoice)), "list", R.copy($.list)]);
        }
        if (R.bool(R.eq($.skid, "c21_creation", true))) {
          $.para = R.copy(c.f.get_clbpara(R.at($.uidata, "clbpara")));
          $.nchoice = R.copy(R.at(R.at(R.at($.para, "skillpara"), "c21_creation"), "choice"));
          const _loop5Source = R.at(R.at($.cskills, "c21_creation"), "choice");
          _loop5: for (const _loop5Key of R.keys(_loop5Source)) {
            c.tick();
            $.item = R.copy(_loop5Source[_loop5Key]);
            R.child(R.slot($, "list")).value = R.dict(["id", R.copy($.item), "title", R.copy(R.at($.itemspkinfo, $.item))]);
          }
          R.child(R.slot($, "new_array"), "specialData").value = R.dict(["now", R.copy(R.at($.itemspkinfo, $.nchoice)), "list", R.copy($.list)]);
        }
        R.child(R.slot($, "array")).value = R.copy($.new_array);
      }
      return $.array;
      return null;
    } finally { R.release($); }
  });
  c.declare("getenemyskillpage", function rule_getenemyskillpage(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["tdata"]);
    try {
      R.alias(R.slot($, "cskills"), R.slot(c.globals, "cskills"));
      $.uidata = R.copy($.tdata);
      $.array = R.record();
      const _loop6Source = R.at(R.at($.tdata, "clbpara"), "skill");
      _loop6: for (const _loop6Key of R.keys(_loop6Source)) {
        c.tick();
        $.skid = R.copy(_loop6Source[_loop6Key]);
        $.cskill = R.copy(R.at($.cskills, $.skid));
        $.name = R.copy(R.at($.cskill, "name"));
        $.cdesc = R.copy(c.f.parse_skilldesc($.skid, $.uidata));
        $.new_array = R.dict(["id", R.copy($.skid), "name", R.copy($.name), "desc", R.copy($.cdesc)]);
        R.child(R.slot($, "array")).value = R.copy($.new_array);
      }
      return $.array;
      return null;
    } finally { R.release($); }
  });
  c.declare("getmercinfo", function rule_getmercinfo(..._args) {
    const $ = R.bindArgs(R.scope(), _args, []);
    try {
      R.alias(R.slot($, "pdata"), R.slot(c.globals, "pdata"));
      R.alias(R.slot($, "plsinfo"), R.slot(c.globals, "plsinfo"));
      R.alias(R.slot($, "pls"), R.slot(c.globals, "pls"));
      R.alias(R.slot($, "arealist"), R.slot(c.globals, "arealist"));
      R.alias(R.slot($, "areanum"), R.slot(c.globals, "areanum"));
      R.alias(R.slot($, "hack"), R.slot(c.globals, "hack"));
      $.uidata = R.copy($.pdata);
      $.clbpara = R.copy(c.f.get_clbpara(R.at($.uidata, "clbpara")));
      $.merc_ids = R.copy(c.f.get_skillpara("c11_merc", "id", $.clbpara));
      $.merc_num = R.copy((R.bool(!R.bool(!R.bool($.merc_ids))) ? c.f.count($.merc_ids) : 0));
      $.merc_info = R.record();
      if (R.bool((R.cmp($.merc_num, 0) > 0))) {
        const _loop7Source = $.merc_ids;
        _loop7: for (const _loop7Key of R.keys(_loop7Source)) {
          c.tick();
          $.mkey = _loop7Key;
          $.mid = R.copy(_loop7Source[_loop7Key]);
          $.nowmerc = R.copy(c.f.fetch_playerdata_by_pid($.mid));
          $.salary = R.copy(R.at(c.f.get_skillpara("c11_merc", "paid", $.clbpara), $.mkey));
          R.child(R.slot($, "merc_info")).value = R.dict([
            "id", R.copy($.mkey),
            "name", R.copy(R.at($.nowmerc, "name")),
            "avatar", (R.str((R.str("img/n_") + R.str(R.at($.nowmerc, "icon")))) + R.str(".gif")),
            "isDead", R.eq(R.at($.nowmerc, "hp"), 0),
            "friendShip", R.copy(c.f.init_friedship_states($.pdata, "c11_merc", $.mkey)),
            "status", R.copy(c.f.init_single_hp_states($.nowmerc)),
            "salary", R.copy($.salary),
            "nextPay", (R.num(c.f.get_skillvars("c11_merc", "mst")) - R.num(R.at(c.f.get_skillpara("c11_merc", "mms", $.clbpara), $.mkey))),
            "position", R.copy(R.at($.plsinfo, R.at($.nowmerc, "pls"))),
            "canAssist", R.eq(R.at($.nowmerc, "pls"), $.pls),
            "attackCost", (R.num($.salary) * R.num(c.f.get_skillvars("c11_merc", "atkp"))),
            "canChase", !R.bool(!R.bool(R.lookup(R.lookup($.nowmerc, "clbpara", true), "mercchase"))),
            "moveCost", (R.num($.salary) * R.num(c.f.get_skillvars("c11_merc", "movep"))),
            "fireDesc", R.copy((R.bool(R.at(c.f.get_skillpara("c11_merc", "leave", $.clbpara), $.mkey)) ? "⟪000048⟫" : "⟪000049⟫"))
          ]);
        }
      }
      $.options = R.record();
      const _loop8Source = $.arealist;
      _loop8: for (const _loop8Key of R.keys(_loop8Source)) {
        c.tick();
        $.pl = R.copy(_loop8Source[_loop8Key]);
        if (R.bool((R.bool((R.cmp(c.f.array_search($.pl, $.arealist), $.areanum) > 0)) || R.bool($.hack)))) {
          R.child(R.slot($, "options")).value = R.copy($.pl);
        }
      }
      c.f.sort(R.slot($, "options"));
      return R.dict(["moveList", R.copy($.options), "mercList", R.copy($.merc_info)]);
      return null;
    } finally { R.release($); }
  });
  c.declare("getelement", function rule_getelement(..._args) {
    const $ = R.bindArgs(R.scope(), _args, []);
    try {
      R.alias(R.slot($, "pdata"), R.slot(c.globals, "pdata"));
      R.alias(R.slot($, "elements_info"), R.slot(c.globals, "elements_info"));
      $.elements = R.list(["element0", "element1", "element2", "element3", "element4", "element5"]);
      $.result = R.record();
      const _loop9Source = $.elements;
      _loop9: for (const _loop9Key of R.keys(_loop9Source)) {
        c.tick();
        $.ekey = _loop9Key;
        $.enum = R.copy(_loop9Source[_loop9Key]);
        R.child(R.slot($, "result")).value = R.dict([
          "title", R.copy(R.at($.elements_info, $.ekey)),
          "num", R.copy(R.at($.pdata, $.enum)),
          "mainType", R.list([R.copy(c.f.emix_init_elements_tags($.ekey, "dom", 0, $.pdata)), R.copy(c.f.emix_init_elements_tags($.ekey, "dom", 1, $.pdata))]),
          "subType", R.list([
            R.copy(c.f.emix_init_elements_tags($.ekey, "sub", 0, $.pdata)),
            R.copy(c.f.emix_init_elements_tags($.ekey, "sub", 1, $.pdata)),
            R.copy(c.f.emix_init_elements_tags($.ekey, "sub", 2, $.pdata)),
            R.copy(c.f.emix_init_elements_tags($.ekey, "sub", 3, $.pdata))
          ])
        ]);
      }
      return R.dict(["elements", R.copy($.result), "hint", R.copy(c.f.emix_init_elements_info($.pdata)), "max", R.copy(c.f.emix_calc_maxenum())]);
      return null;
    } finally { R.release($); }
  });
  c.declare("checkmerge", function rule_checkmerge(..._args) {
    const $ = R.bindArgs(R.scope(), _args, []);
    try {
      R.alias(R.slot($, "wep"), R.slot(c.globals, "wep"));
      R.alias(R.slot($, "wepk"), R.slot(c.globals, "wepk"));
      R.alias(R.slot($, "wepe"), R.slot(c.globals, "wepe"));
      R.alias(R.slot($, "weps"), R.slot(c.globals, "weps"));
      R.alias(R.slot($, "wepsk"), R.slot(c.globals, "wepsk"));
      R.alias(R.slot($, "itm0"), R.slot(c.globals, "itm0"));
      R.alias(R.slot($, "itmk0"), R.slot(c.globals, "itmk0"));
      R.alias(R.slot($, "itme0"), R.slot(c.globals, "itme0"));
      R.alias(R.slot($, "itms0"), R.slot(c.globals, "itms0"));
      R.alias(R.slot($, "itmsk0"), R.slot(c.globals, "itmsk0"));
      R.alias(R.slot($, "nosta"), R.slot(c.globals, "nosta"));
      $.check = false;
      if (R.bool((R.bool(c.f.preg_match("/^(WC|WD|WF|Y|B|C|TN|GB|M|V)/", $.itmk0)) && R.bool(!R.eq($.itms0, $.nosta, true))))) {
        if (R.bool((R.bool((R.bool((R.bool(R.eq($.wep, $.itm0)) && R.bool(R.eq($.wepk, $.itmk0)))) && R.bool(R.eq($.wepe, $.itme0)))) && R.bool(R.eq($.wepsk, $.itmsk0))))) {
          $.check = true;
        } else {
          _loop10: for (($.i = 1); R.bool(((R.cmp($.i, 6) <= 0))); R.increment(R.slot($, "i"), 1, true)) {
            c.tick();
            R.alias(R.slot($, R.str((R.str("itm") + R.str($.i)))), R.slot(c.globals, R.str((R.str("itm") + R.str($.i)))));
            R.alias(R.slot($, R.str((R.str("itmk") + R.str($.i)))), R.slot(c.globals, R.str((R.str("itmk") + R.str($.i)))));
            R.alias(R.slot($, R.str((R.str("itme") + R.str($.i)))), R.slot(c.globals, R.str((R.str("itme") + R.str($.i)))));
            R.alias(R.slot($, R.str((R.str("itms") + R.str($.i)))), R.slot(c.globals, R.str((R.str("itms") + R.str($.i)))));
            R.alias(R.slot($, R.str((R.str("itmsk") + R.str($.i)))), R.slot(c.globals, R.str((R.str("itmsk") + R.str($.i)))));
            if (R.bool((R.bool((R.bool((R.bool((R.bool($[R.str((R.str("itms") + R.str($.i)))]) && R.bool(R.eq($.itm0, $[R.str((R.str("itm") + R.str($.i)))])))) && R.bool(R.eq($.itmk0, $[R.str((R.str("itmk") + R.str($.i)))])))) && R.bool(R.eq($.itme0, $[R.str((R.str("itme") + R.str($.i)))])))) && R.bool(R.eq($.itmsk0, $[R.str((R.str("itmsk") + R.str($.i)))]))))) {
              $.check = true;
            }
          }
        }
      } else if (R.bool((R.bool(c.f.preg_match("/^H|^P/", $.itmk0)) && R.bool(!R.eq($.itms0, $.nosta, true))))) {
        $.check = true;
      }
      return $.check;
      return null;
    } finally { R.release($); }
  });
  c.declare("mergelist", function rule_mergelist(..._args) {
    const $ = R.bindArgs(R.scope(), _args, []);
    try {
      $.sameitem = R.record();
      _loop11: for (($.i = 1); R.bool(((R.cmp($.i, 6) <= 0))); R.increment(R.slot($, "i"), 1, true)) {
        c.tick();
        R.alias(R.slot($, "itm0"), R.slot(c.globals, "itm0"));
        R.alias(R.slot($, "itme0"), R.slot(c.globals, "itme0"));
        R.alias(R.slot($, R.str((R.str("itm") + R.str($.i)))), R.slot(c.globals, R.str((R.str("itm") + R.str($.i)))));
        R.alias(R.slot($, R.str((R.str("itmk") + R.str($.i)))), R.slot(c.globals, R.str((R.str("itmk") + R.str($.i)))));
        R.alias(R.slot($, R.str((R.str("itme") + R.str($.i)))), R.slot(c.globals, R.str((R.str("itme") + R.str($.i)))));
        R.alias(R.slot($, R.str((R.str("itms") + R.str($.i)))), R.slot(c.globals, R.str((R.str("itms") + R.str($.i)))));
        if (R.bool((R.bool((R.bool((R.bool($[R.str((R.str("itms") + R.str($.i)))]) && R.bool(R.eq($.itm0, $[R.str((R.str("itm") + R.str($.i)))])))) && R.bool(R.eq($.itme0, $[R.str((R.str("itme") + R.str($.i)))])))) && R.bool(c.f.preg_match("/^(H|P)/", $[R.str((R.str("itmk") + R.str($.i)))]))))) {
          R.child(R.slot($, "sameitem")).value = (R.str("item") + R.str($.i));
        }
      }
      return $.sameitem;
      return null;
    } finally { R.release($); }
  });
  c.declare("getattacktype", function rule_getattacktype(..._args) {
    const $ = R.bindArgs(R.scope(), _args, []);
    try {
      R.alias(R.slot($, "pdata"), R.slot(c.globals, "pdata"));
      R.alias(R.slot($, "attinfo"), R.slot(c.globals, "attinfo"));
      R.alias(R.slot($, "nosta"), R.slot(c.globals, "nosta"));
      $.w1 = R.copy(c.f.substr(R.at($.pdata, "wepk"), 1, 1));
      $.w2 = R.copy(c.f.substr(R.at($.pdata, "wepk"), 2, 1));
      if (R.bool((R.bool(!R.bool($.w2)) || R.bool(c.f.is_numeric($.w2))))) {
        $.w2 = "";
      }
      if (R.bool((R.bool((R.bool(R.eq($.w1, "G")) || R.bool(R.eq($.w1, "J")))) && R.bool(R.eq(R.at($.pdata, "weps"), $.nosta))))) {
        $.w1 = "P";
      }
      R.child(R.slot($, "type"), "type1").value = R.dict(["id", R.copy($.w1), "name", R.copy(R.at($.attinfo, $.w1))]);
      if (R.bool($.w2)) {
        R.child(R.slot($, "type"), "type2").value = R.dict(["id", R.copy($.w2), "name", R.copy(R.at($.attinfo, $.w2))]);
      }
      return $.type;
      return null;
    } finally { R.release($); }
  });
  c.include("./include/common.inc.php", $, true, false);
  c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/itemplace.func.php")), $, true, false);
  c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/depot.func.php")), $, true, false);
  c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/elementmix.func.php")), $, true, false);
  c.emit(c.f.json_encode(R.dict([
    "page", "game",
    "assist", R.dict([
      "power", R.copy((R.bool(c.f.wheelchair_has($.pdata, "wc_appraise")) ? c.f.wheelchair_power($.pdata) : null)),
      "fullPower", R.copy((R.bool(c.f.wheelchair_has($.pdata, "wc_appraise")) ? c.f.wheelchair_power($.pdata, true) : null)),
      "enemyPower", R.copy((R.bool(c.f.wheelchair_has($.pdata, "wc_appraise")) ? ($.wheelchair_enemy ?? null) : null)),
      "penaltyDivisor", R.arithmetic(1, "<<", c.f.wheelchair_penalty_count($.pdata)),
      "target", R.copy((R.lookup(R.lookup($.clbpara, "wheelchair", true), "target", true) ?? "")),
      "review", R.copy((R.lookup(R.lookup($.clbpara, "wheelchair", true), "review", true) ?? R.record()))
    ]),
    "playerState", R.dict([
      "playerInfo", R.dict(["nick", R.copy(c.f.titles_get_desc($.nick)), "name", R.copy($.name), "sex", R.copy(R.at($.sexinfo, $.gd)), "id", R.copy($.sNo), "avatar", R.copy($.iconImg)]),
      "level", R.dict(["nowLevel", R.copy($.lvl), "exp", R.copy($.exp), "upgradeExp", R.copy($.upexp)]),
      "hp", R.dict(["nowHp", R.copy($.hp), "maxHp", R.copy($.mhp)]),
      "mp", R.dict(["nowMp", R.copy($.sp), "maxMp", R.copy($.msp)]),
      "rage", R.copy($.rage),
      "songSoul", R.dict(["nowSongSoul", R.copy($.ss), "maxSongSoul", R.copy($.mss)]),
      "gift", R.dict([
        "nowGiftId", R.copy($.club),
        "giftList", R.copy((R.bool(!R.bool($.club)) ? c.f.array_merge(c.f.valid_getclublist_t2($.udata), c.f.valid_getclublist_t1($.udata)) : null)),
        "type", R.copy($.clubinfo)
      ]),
      "tactic", R.dict([
        "nowTacticId", R.copy($.tactic),
        "nowTactic", (R.str((R.str(("<span tooltip=\"" + R.str(R.at($.tactips, $.tactic)) + "\">")) + R.str(R.at($.tacinfo, $.tactic)))) + R.str("</span>")),
        "idList", R.copy($.atac),
        "type", R.copy($.tacinfo),
        "tips", R.copy($.tactips)
      ]),
      "pose", R.dict([
        "nowPoseId", R.copy($.pose),
        "nowPose", (R.str((R.str(("<span tooltip=\"" + R.str(R.at($.posetips, $.pose)) + "\">")) + R.str(R.at($.poseinfo, $.pose)))) + R.str("</span>")),
        "idList", R.copy($.apose),
        "type", R.copy($.poseinfo),
        "tips", R.copy($.posetips)
      ]),
      "horizon", R.dict(["nowHorizonId", R.copy($.horizon), "type", R.copy($.horizoninfo)]),
      "attack", R.copy($.atkinfo),
      "defense", R.copy($.definfo),
      "team", R.copy((R.bool($.teamID) ? $.teamID : "")),
      "proficiency", R.dict(["melee", R.copy($.wp), "slash", R.copy($.wk), "shoot", R.copy($.wg), "throw", R.copy($.wc), "blast", R.copy($.wd), "spirit", R.copy($.wf)]),
      "killNum", R.copy($.killnum),
      "debuff", R.copy($.inf),
      "debuffList", R.copy($.infinfo),
      "equipment", R.dict([
        "weapon", R.dict([
          "type", R.copy((R.bool($.wep) ? $.wepk_words : "⟪000050⟫")),
          "name", R.copy($.wep_words),
          "props", R.copy((R.bool(!R.eq($.wepsk_words, "--")) ? $.wepsk_words : "")),
          "quality", R.copy($.wepe),
          "durability", R.copy($.weps)
        ]),
        "armor", R.dict([
          "type", R.copy((R.bool($.arb) ? $.arbk_words : "⟪000051⟫")),
          "name", R.copy($.arb),
          "props", R.copy((R.bool(!R.eq($.arbsk_words, "--")) ? $.arbsk_words : "")),
          "quality", R.copy($.arbe),
          "durability", R.copy($.arbs)
        ]),
        "helmet", R.dict([
          "type", R.copy((R.bool($.arh) ? $.arhk_words : "⟪000052⟫")),
          "name", R.copy($.arh),
          "props", R.copy((R.bool(!R.eq($.arhsk_words, "--")) ? $.arhsk_words : "")),
          "quality", R.copy($.arhe),
          "durability", R.copy($.arhs)
        ]),
        "arm", R.dict([
          "type", R.copy((R.bool($.ara) ? $.arak_words : "⟪000053⟫")),
          "name", R.copy($.ara),
          "props", R.copy((R.bool(!R.eq($.arask_words, "--")) ? $.arask_words : "")),
          "quality", R.copy($.arae),
          "durability", R.copy($.aras)
        ]),
        "boot", R.dict([
          "type", R.copy((R.bool($.arf) ? $.arfk_words : "⟪000054⟫")),
          "name", R.copy($.arf),
          "props", R.copy((R.bool(!R.eq($.arfsk_words, "--")) ? $.arfsk_words : "")),
          "quality", R.copy($.arfe),
          "durability", R.copy($.arfs)
        ]),
        "accessory", R.dict([
          "type", R.copy((R.bool($.art) ? $.artk_words : "⟦i02689⟧")),
          "name", R.copy($.art),
          "props", R.copy((R.bool(!R.eq($.artsk_words, "--")) ? $.artsk_words : "")),
          "quality", R.copy($.arte),
          "durability", R.copy($.arts)
        ])
      ]),
      "bag", R.dict([
        "item1", R.copy((R.bool($.itm1) ? R.dict([
          "typeID", R.copy($.itmk1),
          "type", R.copy($.itmk1_words),
          "name", R.copy($.itm1_words),
          "rawName", R.copy($.itm1),
          "propsID", R.copy($.itmsk1),
          "props", R.copy((R.bool(!R.eq($.itmsk1_words, "--")) ? $.itmsk1_words : "")),
          "quality", R.copy($.itme1),
          "durability", R.copy($.itms1)
        ]) : null)),
        "item2", R.copy((R.bool($.itm2) ? R.dict([
          "typeID", R.copy($.itmk2),
          "type", R.copy($.itmk2_words),
          "name", R.copy($.itm2_words),
          "rawName", R.copy($.itm2),
          "propsID", R.copy($.itmsk2),
          "props", R.copy((R.bool(!R.eq($.itmsk2_words, "--")) ? $.itmsk2_words : "")),
          "quality", R.copy($.itme2),
          "durability", R.copy($.itms2)
        ]) : null)),
        "item3", R.copy((R.bool($.itm3) ? R.dict([
          "typeID", R.copy($.itmk3),
          "type", R.copy($.itmk3_words),
          "name", R.copy($.itm3_words),
          "rawName", R.copy($.itm3),
          "propsID", R.copy($.itmsk3),
          "props", R.copy((R.bool(!R.eq($.itmsk3_words, "--")) ? $.itmsk3_words : "")),
          "quality", R.copy($.itme3),
          "durability", R.copy($.itms3)
        ]) : null)),
        "item4", R.copy((R.bool($.itm4) ? R.dict([
          "typeID", R.copy($.itmk4),
          "type", R.copy($.itmk4_words),
          "name", R.copy($.itm4_words),
          "rawName", R.copy($.itm4),
          "propsID", R.copy($.itmsk4),
          "props", R.copy((R.bool(!R.eq($.itmsk4_words, "--")) ? $.itmsk4_words : "")),
          "quality", R.copy($.itme4),
          "durability", R.copy($.itms4)
        ]) : null)),
        "item5", R.copy((R.bool($.itm5) ? R.dict([
          "typeID", R.copy($.itmk5),
          "type", R.copy($.itmk5_words),
          "name", R.copy($.itm5_words),
          "rawName", R.copy($.itm5),
          "propsID", R.copy($.itmsk5),
          "props", R.copy((R.bool(!R.eq($.itmsk5_words, "--")) ? $.itmsk5_words : "")),
          "quality", R.copy($.itme5),
          "durability", R.copy($.itms5)
        ]) : null)),
        "item6", R.copy((R.bool($.itm6) ? R.dict([
          "typeID", R.copy($.itmk6),
          "type", R.copy($.itmk6_words),
          "name", R.copy($.itm6_words),
          "rawName", R.copy($.itm6),
          "propsID", R.copy($.itmsk6),
          "props", R.copy((R.bool(!R.eq($.itmsk6_words, "--")) ? $.itmsk6_words : "")),
          "quality", R.copy($.itme6),
          "durability", R.copy($.itms6)
        ]) : null))
      ]),
      "itemBag", R.dict([
        "item", R.copy((R.bool($.itembag) ? c.f.json_decode($.itembag, true) : null)),
        "num", R.copy($.itmnum),
        "limit", R.copy($.itmnumlimit),
        "isEquip", (R.bool((R.bool(!R.eq(c.f.strpos($.arbsk, "^"), false, true)) && R.bool($.arbs))) && R.bool($.arbe))
      ]),
      "money", R.copy($.money),
      "area", R.dict([
        "nowArea", R.copy($.pls),
        "aliveNum", R.copy($.alivenum),
        "weather", R.copy($.weather),
        "areaList", R.copy($.arealist),
        "areaNum", R.copy($.areanum),
        "areaAdd", R.copy($.areaadd),
        "isHack", R.copy($.hack)
      ]),
      "attackType", R.copy(c.f.getattacktype()),
      "semo", R.copy(R.at($.clbpara, "smeo")),
      "craftTips", R.copy((R.bool(R.eq($.itemcmd, "itemmix")) ? c.f.init_itemmix_tips() : "")),
      "craftDialog", R.copy((R.bool($.itemindex) ? c.f.init_itemmix_tips($.itemindex) : "")),
      "rest", R.copy(R.at($.restinfo, $.state)),
      "skill", R.copy(c.f.getskillpage()),
      "skillPoint", R.copy($.skillpoint),
      "shop", R.copy($.itemdata),
      "canAction", R.dict([
        "shop", (R.bool(c.f.in_array($.pls, $.shops)) || R.bool(!R.bool(c.f.check_skill_unlock("c11_ebuy", $.pdata)))),
        "rest3", R.copy(c.f.in_array($.pls, $.hospitals)),
        "depot", R.copy(c.f.in_array($.pls, $.depots)),
        "song", (R.bool(!R.eq(c.f.strpos($.artk, "ss"), false, true)) || R.bool(!R.bool(!R.bool(R.lookup($.clbpara, "songbook"))))),
        "electric", R.eq($.club, 7),
        "poison", R.eq($.club, 8),
        "mercenary", !R.bool(!R.bool(c.f.get_skillpara("c11_merc", "id", $.clbpara))),
        "crafting", !R.eq($.club, 20),
        "element", R.eq($.club, 20),
        "control", (R.lookup($.clbpara, "console") != null)
      ]),
      "depotItems", R.copy(c.f.depot_getlist($.name, $.type)),
      "rp", R.copy((R.bool(R.eq($.club, 19)) ? $.rp : null)),
      "mercenary", R.copy(c.f.getmercinfo()),
      "radar", R.copy($.radarscreen),
      "element", R.copy((R.bool(R.eq($.club, 20)) ? c.f.getelement() : null)),
      "death", R.copy((R.bool((R.cmp($.hp, 0) <= 0)) ? R.dict([
        "title", R.copy(R.at($.stateinfo, $.state)),
        "content", R.copy(R.at($.dinfo, $.state)),
        "time", R.copy($.dtime),
        "name", R.copy((R.bool((R.bool(!R.bool(!R.bool($.kname))) && R.bool(c.f.in_array($.state, R.list([20, 21, 22, 23, 24, 28, 29]))))) ? $.kname : null))
      ]) : null)),
      "dialog", R.copy(R.at($.clbpara, "dialogue")),
      "noSkipDialog", R.copy(R.at($.clbpara, "noskip_dialogue")),
      "isGameOver", R.eq($.gamestate, 0),
      "controlPanel", R.dict(["channel", R.copy(R.at($.gamevars, "api")), "channelAll", R.copy(R.at($.gamevars, "apis")), "noButton", R.copy(R.at($.clbpara, "nobutton"))])
    ]),
    "searchState", R.dict([
      "findItem", R.copy((R.bool($.itm0) ? R.dict([
        "type", R.copy($.itmk0_words),
        "name", R.copy($.itm0),
        "props", R.copy((R.bool(!R.eq($.itmsk0_words, "--")) ? $.itmsk0_words : "")),
        "quality", R.copy($.itme0),
        "durability", R.copy($.itms0),
        "canMerge", R.copy(c.f.checkmerge()),
        "mergeList", R.copy(c.f.mergelist())
      ]) : null)),
      "findEnemy", R.copy((R.bool(R.at($.tdata, "nameinfo")) ? R.dict([
        "level", R.copy(R.at($.tdata, "lvl")),
        "name", R.copy(R.at($.tdata, "name")),
        "type", R.copy(R.at($.tdata, "typeinfo")),
        "title", (R.str(R.at($.sexinfo, R.at($.tdata, "gd"))) + R.str(R.at($.tdata, "sNo")) + "⟪000055⟫"),
        "avatar", R.copy((R.bool(R.at($.tdata, "iconImgB")) ? R.at($.tdata, "iconImgB") : R.at($.tdata, "iconImg"))),
        "hasBigAvatar", R.copy((R.bool(R.at($.tdata, "iconImgB")) ? true : false)),
        "rage", R.copy(R.at($.tdata, "ragestate")),
        "mp", R.copy(R.at($.tdata, "spstate")),
        "hp", R.copy(R.at($.tdata, "hpstate")),
        "attack", R.copy(R.at($.tdata, "wepestate")),
        "weaponType", R.copy(R.at($.tdata, "wepk_words")),
        "weapon", R.copy(R.at($.tdata, "wep_words")),
        "pose", R.copy(R.at($.tdata, "tacinfo")),
        "tactic", R.copy(R.at($.tdata, "poseinfo")),
        "hurt", R.copy(R.at($.tdata, "infdata")),
        "rp", R.copy((R.bool(R.eq($.club, 19)) ? R.at($.tdata, "rp") : null)),
        "battleState", R.copy($.battle_title),
        "actionList", R.copy((R.bool(R.eq($.battle_title, "⟦v00001⟧", true)) ? c.f.getcorpseaction() : null)),
        "items", R.copy((R.bool(R.eq($.battle_title, "⟦v00001⟧", true)) ? c.f.getcorpseitems($.tdata) : null)),
        "skill", R.copy((R.bool((R.lookup(R.lookup($.tdata, "clbpara", true), "skill") != null)) ? c.f.getenemyskillpage($.tdata) : null)),
        "battleSkills", R.copy((R.bool($.battle_skills) ? c.f.getbattleskills($.battle_skills) : null))
      ]) : null)),
      "findTeam", R.copy((R.bool(R.eq($.battle_title, "⟦v00002⟧", true)) ? R.dict([
        "level", R.copy($.w_lvl),
        "name", R.copy($.w_name),
        "type", R.copy(R.at($.typeinfo, $.w_type)),
        "title", (R.str(R.at($.sexinfo, $.w_gd)) + R.str($.w_sNo) + "⟪000055⟫"),
        "avatar", R.copy($.w_iconImg),
        "rage", R.copy($.w_ragestate),
        "mp", R.copy($.w_spstate),
        "hp", R.copy($.w_hpstate),
        "attack", R.copy($.w_wepestate),
        "weaponType", R.copy($.w_wepk_words),
        "weapon", R.copy($.w_wep_words),
        "pose", R.copy(R.at($.poseinfo, $.w_pose)),
        "tactic", R.copy(R.at($.tacinfo, $.w_tactic)),
        "hurt", R.copy((R.bool($.w_infdata) ? $.w_infdata : "⟦v00005⟧"))
      ]) : null))
    ]),
    "actionLog", R.copy($.log)
  ])));
  return 1;
}
