// BUFFALO · include/game/build_skills.func.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  c.declare("build_skill_has", function rule_build_skill_has(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["p","sk"]);
    $.c = R.copy((R.bool((R.lookup($.p, "clbpara") != null)) ? R.at($.p, "clbpara") : R.record()));
    if (R.bool(!R.bool(c.f.is_array($.c)))) {
      $.c = R.copy(c.f.json_decode(R.str($.c), true));
    }
    if (R.bool(!R.bool(!R.bool(R.lookup($.c, "flash"))))) {
      return false;
    }
    return (R.bool(!R.bool(!R.bool(R.lookup($.c, "skill")))) && R.bool(c.f.in_array((R.str("tl_build_") + R.str($.sk)), R.at($.c, "skill"), true)));
    return null;
  });
  c.declare("build_companion_skill_active", function rule_build_companion_skill_active(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["p"]);
    return c.f.build_skill_has($.p, "companion");
    return null;
  });
  c.declare("build_skill_log", function rule_build_skill_log(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["p","message"]);
    try {
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      $.who = R.copy(c.f.htmlspecialchars((R.lookup($.p, "nm", true) ?? (R.lookup($.p, "name", true) ?? "⟦v00003⟧")), c.constant("ENT_QUOTES"), "UTF-8"));
      R.modify(R.slot($, "log"), ".", (R.str((R.str((R.str((R.str("<span class=\"clan\">") + R.str($.who))) + R.str("⟪025705⟫"))) + R.str($.message))) + R.str("</span><br>")));
      return null;
    } finally { R.release($); }
  });
  c.declare("build_skills_initialize", function rule_build_skills_initialize(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["p","user","depot_items"], [0,2]);
    if (_args.length <= 2) $.depot_items = null;
    try {
      R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
      R.alias(R.slot($, "gtablepre"), R.slot(c.globals, "gtablepre"));
      if (R.bool(!R.bool(c.f.is_array(R.at($.p, "clbpara"))))) {
        R.child(R.slot($, "p"), "clbpara").value = R.copy(c.f.get_clbpara(R.at($.p, "clbpara")));
      }
      R.alias(R.slot($, "c"), R.child(R.slot($, "p"), "clbpara"));
      if (R.bool(!R.bool(!R.bool(R.lookup($.c, "flash"))))) {
        return null;
      }
      $.has_kiosk = R.copy(c.f.build_skill_has($.p, "kiosk"));
      $.has_comp = R.copy(c.f.build_companion_skill_active($.p));
      $.has_anchor = R.copy(c.f.build_skill_has($.p, "anchor"));
      if (R.bool((R.bool((R.bool(!R.bool($.has_kiosk)) && R.bool(!R.bool($.has_comp)))) && R.bool(!R.bool($.has_anchor))))) {
        return null;
      }
      $.city = null;
      if (R.bool((R.bool($.has_kiosk) || R.bool($.has_comp)))) {
        $.raw_city = R.copy((R.lookup($.user, "citydata", true) ?? null));
        if (R.bool((R.bool((R.bool(R.eq($.raw_city, null, true)) && R.bool(!R.bool(!R.bool(R.lookup($.user, "uid")))))) && R.bool(($.db != null))))) {
          $.res = R.copy($.db.query((R.str(("SELECT citydata FROM " + R.str($.gtablepre) + "users WHERE uid=")) + R.str(R.int(R.at($.user, "uid")))), "SILENT"));
          if (R.bool((R.bool($.res) && R.bool($.db.num_rows($.res))))) {
            $.r = R.copy($.db.fetch_array($.res));
            $.raw_city = R.copy((R.lookup($.r, "citydata", true) ?? ""));
          }
        }
        if (R.bool((R.bool(c.f.is_string($.raw_city)) && R.bool(!R.eq($.raw_city, "", true))))) {
          $.dec = R.copy(c.f.json_decode($.raw_city, true));
          if (R.bool(c.f.is_array($.dec))) {
            $.city = R.copy($.dec);
          }
        } else if (R.bool(c.f.is_array($.raw_city))) {
          $.city = R.copy($.raw_city);
        }
      }
      if (R.bool($.has_kiosk)) {
        $.shop_lvl = 1;
        if (R.bool(c.f.is_array($.city))) {
          const _loop1Source = (R.lookup($.city, "buildings", true) ?? R.record());
          _loop1: for (const _loop1Key of R.keys(_loop1Source)) {
            c.tick();
            $.b = R.copy(_loop1Source[_loop1Key]);
            if (R.bool(R.eq((R.lookup($.b, "type", true) ?? ""), "shop", true))) {
              $.shop_lvl = R.copy(c.f.max($.shop_lvl, R.int((R.lookup($.b, "level", true) ?? 1))));
            } else if (R.bool((R.bool(R.eq((R.lookup($.b, "type", true) ?? ""), "wonder_underlink", true)) && R.bool(!R.eq(R.at($.b, "row"), null, true))))) {
              $.shop_lvl = R.copy(c.f.max($.shop_lvl, 5));
            }
          }
        }
        R.child(R.slot($, "c"), "build_kiosk").value = R.dict(["uses_left", 2, "shop_lvl", R.copy(c.f.min(5, c.f.max(1, $.shop_lvl)))]);
      }
      if (R.bool($.has_comp)) {
        $.sec = null;
        if (R.bool((R.bool((R.bool(c.f.is_array($.city)) && R.bool(!R.bool(!R.bool(R.lookup($.city, "fireseeds")))))) && R.bool(c.f.is_array(R.at($.city, "fireseeds")))))) {
          $.sec_id = R.copy((R.lookup($.city, "secretary_fid", true) ?? null));
          if (R.bool((R.bool(!R.eq($.sec_id, null, true)) && R.bool((R.lookup(R.lookup($.city, "fireseeds", true), $.sec_id) != null))))) {
            $.sec = R.copy(R.at(R.at($.city, "fireseeds"), $.sec_id));
          } else {
            const _loop2Source = R.at($.city, "fireseeds");
            _loop2: for (const _loop2Key of R.keys(_loop2Source)) {
              c.tick();
              $.fs = R.copy(_loop2Source[_loop2Key]);
              if (R.bool((R.bool(!R.eq($.sec_id, null, true)) && R.bool(R.eq(R.int((R.lookup($.fs, "id", true) ?? (-R.num(1)))), R.int($.sec_id), true))))) {
                $.sec = R.copy($.fs);
                break _loop2;
              }
            }
          }
          if (R.bool(!R.bool($.sec))) {
            $.sec = R.copy(c.f.reset(R.at($.city, "fireseeds")));
          }
        }
        if (R.bool(!R.bool($.sec))) {
          c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/build/selfy.php")), $, true, false);
          $.uid_seed = R.add((R.num(R.int((R.lookup($.user, "uid", true) ?? 1))) * R.num(97)), 13);
          $.sec = R.dict(["serial", "#001", "name", "ΛДЙЖЮ", "memo", "", "rarity", "R", "color", "B", "sf1", R.copy(c.f.build_selfy_random_code("B", $.uid_seed))]);
        }
        R.child(R.slot($, "c"), "build_comp").value = R.dict([
          "steps", 0,
          "mix_saves", 4,
          "serial", R.str((R.lookup($.sec, "serial", true) ?? "#001")),
          "cipher", R.str((R.lookup($.sec, "name", true) ?? (R.lookup($.sec, "cipher", true) ?? "ΛДЙЖЮ"))),
          "memo", R.str((R.lookup($.sec, "memo", true) ?? "")),
          "rarity", R.str((R.lookup($.sec, "rarity", true) ?? "R")),
          "color", R.str((R.lookup($.sec, "color", true) ?? "B")),
          "sf1", R.str((R.lookup($.sec, "sf1", true) ?? ""))
        ]);
      }
      if (R.bool($.has_anchor)) {
        R.child(R.slot($, "c"), "build_anchor").value = R.dict(["sets_left", 2, "jumps_left", 1, "pls", null]);
      }
      return null;
    } finally { R.release($); }
  });
  c.declare("build_skill_command", function rule_build_skill_command(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["p","command","input","blocked"], [0]);
    if (_args.length <= 3) $.blocked = false;
    try {
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      R.alias(R.slot($, "plsinfo"), R.slot(c.globals, "plsinfo"));
      R.alias(R.slot($, "arealist"), R.slot(c.globals, "arealist"));
      R.alias(R.slot($, "areanum"), R.slot(c.globals, "areanum"));
      R.alias(R.slot($, "hack"), R.slot(c.globals, "hack"));
      R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
      R.alias(R.slot($, "tablepre"), R.slot(c.globals, "tablepre"));
      if (R.bool(!R.bool(c.f.is_array(R.at($.p, "clbpara"))))) {
        R.child(R.slot($, "p"), "clbpara").value = R.copy(c.f.get_clbpara(R.at($.p, "clbpara")));
      }
      R.alias(R.slot($, "c"), R.child(R.slot($, "p"), "clbpara"));
      if (R.bool((R.bool((R.bool((R.bool($.blocked) || R.bool(!R.bool(!R.bool(R.lookup($.p, "action")))))) || R.bool(!R.bool(!R.bool(R.lookup($.p, "itms0")))))) || R.bool((R.cmp(R.int(R.at($.p, "hp")), 0) <= 0))))) {
        R.modify(R.slot($, "log"), ".", "⟪019182⟫<br>");
        return null;
      }
      if (R.bool((R.bool((R.bool(!R.bool((R.lookup($.input, "bdskill_nonce") != null))) || R.bool(!R.bool(c.f.is_scalar(R.at($.input, "bdskill_nonce")))))) || R.bool(!R.eq(R.str(R.at($.input, "bdskill_nonce")), R.str((R.lookup($.c, "bdskill_nonce", true) ?? 0)), true))))) {
        R.modify(R.slot($, "log"), ".", "⟪019183⟫<br>");
        return null;
      }
      R.child(R.slot($, "c"), "bdskill_nonce").value = R.add(R.int((R.lookup($.c, "bdskill_nonce", true) ?? 0)), 1);
      if (R.bool((R.bool(R.eq($.command, "bdskill_kiosk", true)) && R.bool(c.f.build_skill_has($.p, "kiosk"))))) {
        R.alias(R.slot($, "k"), R.child(R.slot($, "c"), "build_kiosk"));
        if (R.bool((R.cmp(R.int((R.lookup($.k, "uses_left", true) ?? 0)), 0) <= 0))) {
          R.modify(R.slot($, "log"), ".", "⟪019184⟫<br>");
          return null;
        }
        if (R.bool((R.cmp(R.int(R.at($.p, "rage")), 20) < 0))) {
          R.modify(R.slot($, "log"), ".", "⟪019185⟫ 20 ⟪001308⟫<br>");
          return null;
        }
        $.slot = 0;
        _loop3: for (($.s = 1); R.bool(((R.cmp($.s, 6) <= 0))); R.increment(R.slot($, "s"), 1, true)) {
          c.tick();
          if (R.bool(!R.bool(R.lookup($.p, (R.str("itms") + R.str($.s)))))) {
            $.slot = R.copy($.s);
            break _loop3;
          }
        }
        if (R.bool(!R.bool($.slot))) {
          R.modify(R.slot($, "log"), ".", "⟪019186⟫<br>");
          return null;
        }
        R.child(R.slot($, "p"), "rage").value = (R.num(R.int(R.at($.p, "rage"))) - R.num(20));
        R.child(R.slot($, "k"), "uses_left").value = (R.num(R.int(R.at($.k, "uses_left"))) - R.num(1));
        $.eff = R.copy(c.f.min(330, R.add(150, (R.num(35) * R.num(c.f.max(1, R.int((R.lookup($.k, "shop_lvl", true) ?? 1))))))));
        R.child(R.slot($, "p"), (R.str("itm") + R.str($.slot))).value = "⟪019187⟫";
        R.child(R.slot($, "p"), (R.str("itmk") + R.str($.slot))).value = "HH";
        R.child(R.slot($, "p"), (R.str("itme") + R.str($.slot))).value = R.copy($.eff);
        R.child(R.slot($, "p"), (R.str("itms") + R.str($.slot))).value = 2;
        R.child(R.slot($, "p"), (R.str("itmsk") + R.str($.slot))).value = "v";
        R.child(R.slot($, "p"), (R.str("itmpara") + R.str($.slot))).value = R.dict(["fcg_phantom", 1]);
        c.f.build_skill_log($.p, (R.str((R.str((R.str((R.str("⟪019188⟫ ") + R.str($.eff))) + R.str("⟪019189⟫ "))) + R.str(R.at($.k, "uses_left")))) + R.str(" ⟪019190⟫")));
      } else if (R.bool((R.bool(R.eq($.command, "bdskill_anchor_set", true)) && R.bool(c.f.build_skill_has($.p, "anchor"))))) {
        R.alias(R.slot($, "an"), R.child(R.slot($, "c"), "build_anchor"));
        if (R.bool((R.bool(!R.eq(R.int((R.lookup($.p, "pgroup", true) ?? 0)), 0, true)) || R.bool(R.eq(R.int(R.at($.p, "pls")), 34, true))))) {
          R.modify(R.slot($, "log"), ".", "⟪019191⟫<br>");
          return null;
        }
        $.pos = R.copy((R.bool(c.f.is_array($.arealist)) ? c.f.array_search(R.int(R.at($.p, "pls")), $.arealist) : false));
        if (R.bool((R.bool((R.bool(!R.eq($.pos, false, true)) && R.bool((R.cmp($.pos, R.int($.areanum)) <= 0)))) && R.bool(!R.bool($.hack))))) {
          R.modify(R.slot($, "log"), ".", "⟪019192⟫<br>");
          return null;
        }
        if (R.bool((R.cmp(R.int((R.lookup($.an, "sets_left", true) ?? 0)), 0) <= 0))) {
          R.modify(R.slot($, "log"), ".", "⟪019193⟫<br>");
          return null;
        }
        R.child(R.slot($, "an"), "sets_left").value = (R.num(R.int(R.at($.an, "sets_left"))) - R.num(1));
        R.child(R.slot($, "an"), "pls").value = R.int(R.at($.p, "pls"));
        $.pname = R.copy(c.f.htmlspecialchars((R.lookup($.plsinfo, R.int(R.at($.p, "pls")), true) ?? (R.str("#") + R.str(R.at($.p, "pls")))), c.constant("ENT_QUOTES"), "UTF-8"));
        c.f.build_skill_log($.p, (R.str((R.str((R.str((R.str("⟪019194⟫") + R.str($.pname))) + R.str("⟪019195⟫ +10%⟪019196⟫ "))) + R.str(R.at($.an, "sets_left")))) + R.str(" ⟪002913⟫")));
      } else if (R.bool((R.bool(R.eq($.command, "bdskill_anchor_jump", true)) && R.bool(c.f.build_skill_has($.p, "anchor"))))) {
        R.alias(R.slot($, "an"), R.child(R.slot($, "c"), "build_anchor"));
        if (R.bool(!R.eq(R.int((R.lookup($.p, "pgroup", true) ?? 0)), 0, true))) {
          R.modify(R.slot($, "log"), ".", "⟪019197⟫<br>");
          return null;
        }
        if (R.bool(!R.bool(R.lookup($.an, "jumps_left")))) {
          R.modify(R.slot($, "log"), ".", "⟪019198⟫<br>");
          return null;
        }
        if (R.bool((R.bool(!R.bool((R.lookup($.an, "pls") != null))) || R.bool(R.eq(R.at($.an, "pls"), null, true))))) {
          R.modify(R.slot($, "log"), ".", "⟪019199⟫<br>");
          return null;
        }
        R.child(R.slot($, "an"), "jumps_left").value = 0;
        $.dest = R.int(R.at($.an, "pls"));
        $.pos = R.copy((R.bool(c.f.is_array($.arealist)) ? c.f.array_search($.dest, $.arealist) : false));
        if (R.bool((R.bool((R.bool((R.bool(!R.eq($.pos, false, true)) && R.bool((R.cmp($.pos, R.int($.areanum)) <= 0)))) && R.bool(!R.bool($.hack)))) || R.bool(R.eq($.dest, 34, true))))) {
          $.dest = 0;
        }
        R.child(R.slot($, "p"), "pls").value = R.copy($.dest);
        if (R.bool(c.f.function_exists("lost_searchmemory"))) {
          c.f.lost_searchmemory("all", R.slot($, "p"));
        } else {
          R.remove($.c, "smeo");
        }
        $.recover = R.copy(c.f.max(25, R.int(c.f.round((R.num(R.int(R.at($.p, "msp"))) * R.num(0.30))))));
        R.child(R.slot($, "p"), "sp").value = R.copy(c.f.min(R.int(R.at($.p, "msp")), R.add(R.int(R.at($.p, "sp")), $.recover)));
        $.pname = R.copy(c.f.htmlspecialchars((R.lookup($.plsinfo, $.dest, true) ?? (R.str("#") + R.str($.dest))), c.constant("ENT_QUOTES"), "UTF-8"));
        c.f.build_skill_log($.p, (R.str((R.str((R.str((R.str("⟪019200⟫") + R.str($.pname))) + R.str("⟪019201⟫ "))) + R.str($.recover))) + R.str(" ⟪019202⟫")));
      } else if (R.bool((R.bool(R.eq($.command, "bdskill_radar", true)) && R.bool((R.cmp(R.int((R.lookup($.c, "boon_radar_left", true) ?? 0)), 0) > 0))))) {
        R.child(R.slot($, "c"), "boon_radar_left").value = (R.num(R.int(R.at($.c, "boon_radar_left"))) - R.num(1));
        $.reports = R.record();
        if (R.bool(($.db != null))) {
          $.self_pid = R.int((R.lookup($.p, "pid", true) ?? 0));
          $.res = R.copy($.db.query(("SELECT name,type,pls,lvl FROM " + R.str($.tablepre) + "players WHERE hp>0 AND pid!=" + R.str($.self_pid) + " AND pgroup=0 ORDER BY type ASC, lvl DESC LIMIT 4"), "SILENT"));
          if (R.bool($.res)) {
            _loop4: while (R.bool(($.r = R.copy($.db.fetch_array($.res))))) {
              c.tick();
              $.pnm = R.copy(c.f.htmlspecialchars((R.lookup($.plsinfo, R.int(R.at($.r, "pls")), true) ?? (R.str("#") + R.str(R.at($.r, "pls")))), c.constant("ENT_QUOTES"), "UTF-8"));
              $.tnm = R.copy(c.f.htmlspecialchars(R.str(R.at($.r, "name")), c.constant("ENT_QUOTES"), "UTF-8"));
              R.child(R.slot($, "reports")).value = (R.str((R.str((R.str((R.str((R.str((R.str("【") + R.str($.pnm))) + R.str("】"))) + R.str($.tnm))) + R.str("(Lv."))) + R.str(R.int(R.at($.r, "lvl"))))) + R.str(")"));
            }
          }
        }
        $.msg = R.copy((R.bool($.reports) ? (R.str((R.str("⟪019203⟫") + R.str(c.f.implode("、", $.reports)))) + R.str("。")) : "⟪019204⟫"));
        c.f.build_skill_log($.p, (R.str((R.str((R.str($.msg) + R.str("⟪019205⟫ "))) + R.str(R.int(R.at($.c, "boon_radar_left"))))) + R.str(" ⟪010329⟫")));
      }
      return null;
    } finally { R.release($); }
  });
  c.declare("build_on_action", function rule_build_on_action(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["p"], [0]);
    try {
      R.alias(R.slot($, "nosta"), R.slot(c.globals, "nosta"));
      if (R.bool(!R.bool(c.f.build_companion_skill_active($.p)))) {
        return null;
      }
      if (R.bool(!R.bool(c.f.is_array(R.at($.p, "clbpara"))))) {
        R.child(R.slot($, "p"), "clbpara").value = R.copy(c.f.get_clbpara(R.at($.p, "clbpara")));
      }
      if (R.bool((R.bool(!R.bool(R.lookup(R.lookup($.p, "clbpara", true), "build_comp"))) || R.bool(!R.bool(c.f.is_array(R.at(R.at($.p, "clbpara"), "build_comp"))))))) {
        R.child(R.child(R.slot($, "p"), "clbpara"), "build_comp").value = R.dict(["steps", 0, "mix_saves", 4, "serial", "#001", "cipher", "ΛДЙЖЮ", "memo", "", "rarity", "R", "color", "B", "sf1", ""]);
      }
      R.alias(R.slot($, "comp"), R.child(R.child(R.slot($, "p"), "clbpara"), "build_comp"));
      R.child(R.slot($, "comp"), "steps").value = R.add(R.int((R.lookup($.comp, "steps", true) ?? 0)), 1);
      if (R.bool((R.cmp(R.at($.comp, "steps"), 12) < 0))) {
        return null;
      }
      R.child(R.slot($, "comp"), "steps").value = 0;
      $.fixed = R.record();
      if (R.bool((R.bool((R.bool((R.bool(!R.eq((R.lookup($.p, "wepk", true) ?? "WN"), "WN", true)) && R.bool(!R.eq(R.at($.p, "weps"), $.nosta, true)))) && R.bool(c.f.is_numeric(R.at($.p, "weps"))))) && R.bool((R.cmp(R.int(R.at($.p, "weps")), 0) > 0))))) {
        R.child(R.slot($, "p"), "weps").value = R.add(R.int(R.at($.p, "weps")), 3);
        R.child(R.slot($, "fixed")).value = "⟪019206⟫";
      }
      if (R.bool((R.bool((R.bool((R.bool(!R.eq((R.lookup($.p, "arbk", true) ?? "DN"), "DN", true)) && R.bool(!R.eq(R.at($.p, "arbs"), $.nosta, true)))) && R.bool(c.f.is_numeric(R.at($.p, "arbs"))))) && R.bool((R.cmp(R.int(R.at($.p, "arbs")), 0) > 0))))) {
        R.child(R.slot($, "p"), "arbs").value = R.add(R.int(R.at($.p, "arbs")), 3);
        R.child(R.slot($, "fixed")).value = "⟪019207⟫";
      }
      if (R.bool($.fixed)) {
        $.label = R.copy(c.f.htmlspecialchars((R.bool(!R.eq(R.at($.comp, "memo"), "", true)) ? R.at($.comp, "memo") : R.at($.comp, "cipher")), c.constant("ENT_QUOTES"), "UTF-8"));
        c.f.build_skill_log($.p, (R.str((R.str((R.str((R.str("⟪019208⟫") + R.str($.label))) + R.str("⟪019209⟫"))) + R.str(c.f.implode("、", $.fixed)))) + R.str("）！")));
      }
      return null;
    } finally { R.release($); }
  });
  c.declare("build_find_rate", function rule_build_find_rate(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["p","find_obbs"]);
    if (R.bool(!R.bool(c.f.build_skill_has($.p, "turf")))) {
      return $.find_obbs;
    }
    $.pg = R.int((R.lookup($.p, "pgroup", true) ?? 0));
    $.urban = c.table("BUFFALO/game/build_skills.func","urban");
    if (R.bool((R.bool(R.eq($.pg, 3, true)) || R.bool((R.bool(R.eq($.pg, 0, true)) && R.bool(c.f.in_array(R.int((R.lookup($.p, "pls", true) ?? 0)), $.urban, true))))))) {
      return c.f.min(98, R.add(R.int($.find_obbs), 8));
    }
    return $.find_obbs;
    return null;
  });
  c.declare("build_trap_defuse", function rule_build_trap_defuse(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["p","damage"], [0]);
    try {
      if (R.bool((R.bool((R.cmp($.damage, 0) <= 0)) || R.bool(!R.bool(c.f.build_skill_has($.p, "turf")))))) {
        return $.damage;
      }
      if (R.bool((R.cmp($.damage, R.int((R.lookup($.p, "mhp", true) ?? 1))) >= 0))) {
        return $.damage;
      }
      if (R.bool((R.cmp(c.f.mt_rand(1, 100), 35) <= 0))) {
        $.gain = R.copy(c.f.mt_rand(80, 180));
        R.child(R.slot($, "p"), "money").value = R.add(R.int((R.lookup($.p, "money", true) ?? 0)), $.gain);
        c.f.build_skill_log($.p, (R.str((R.str("⟪019210⟫ ") + R.str($.gain))) + R.str(" ⟪019211⟫")));
        return 0;
      }
      return $.damage;
      return null;
    } finally { R.release($); }
  });
  c.declare("build_on_itemmix", function rule_build_on_itemmix(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["p"], [0]);
    try {
      R.alias(R.slot($, "nosta"), R.slot(c.globals, "nosta"));
      if (R.bool(!R.bool(c.f.is_array(R.at($.p, "clbpara"))))) {
        R.child(R.slot($, "p"), "clbpara").value = R.copy(c.f.get_clbpara(R.at($.p, "clbpara")));
      }
      R.alias(R.slot($, "c"), R.child(R.slot($, "p"), "clbpara"));
      if (R.bool((R.bool((R.bool((R.bool((R.bool(c.f.build_companion_skill_active($.p)) && R.bool((R.cmp(R.int((R.lookup(R.lookup($.c, "build_comp", true), "mix_saves", true) ?? 0)), 0) > 0)))) && R.bool(!R.eq(R.at($.p, "itms0"), $.nosta, true)))) && R.bool(c.f.is_numeric(R.at($.p, "itms0"))))) && R.bool((R.cmp(R.int(R.at($.p, "itms0")), 0) > 0))))) {
        R.child(R.child(R.slot($, "c"), "build_comp"), "mix_saves").value = (R.num(R.int(R.at(R.at($.c, "build_comp"), "mix_saves"))) - R.num(1));
        if (R.bool((R.cmp(c.f.mt_rand(1, 100), 30) <= 0))) {
          R.child(R.slot($, "p"), "itms0").value = R.copy(c.f.max(R.add(R.int(R.at($.p, "itms0")), 1), R.int(c.f.ceil((R.num(R.int(R.at($.p, "itms0"))) * R.num(1.20))))));
          c.f.build_skill_log($.p, (R.str((R.str("⟪019212⟫ ") + R.str(R.at($.p, "itms0")))) + R.str("！")));
        }
      }
      if (R.bool((R.cmp(R.int((R.lookup($.c, "boon_mix_left", true) ?? 0)), 0) > 0))) {
        R.child(R.slot($, "c"), "boon_mix_left").value = (R.num(R.int(R.at($.c, "boon_mix_left"))) - R.num(1));
        if (R.bool((R.cmp(R.int(R.at($.p, "itme0")), 0) > 0))) {
          R.child(R.slot($, "p"), "itme0").value = R.copy(c.f.max(R.add(R.int(R.at($.p, "itme0")), 1), R.int(c.f.ceil((R.num(R.int(R.at($.p, "itme0"))) * R.num(1.15))))));
        }
        if (R.bool((R.bool((R.bool(!R.eq(R.at($.p, "itms0"), $.nosta, true)) && R.bool(c.f.is_numeric(R.at($.p, "itms0"))))) && R.bool((R.cmp(R.int(R.at($.p, "itms0")), 0) > 0))))) {
          R.child(R.slot($, "p"), "itms0").value = R.copy(c.f.max(R.add(R.int(R.at($.p, "itms0")), 1), R.int(c.f.ceil((R.num(R.int(R.at($.p, "itms0"))) * R.num(1.15))))));
        }
        c.f.build_skill_log($.p, (R.str((R.str("⟪019213⟫ 15%⟪019214⟫ ") + R.str(R.int(R.at($.c, "boon_mix_left"))))) + R.str(" ⟪019190⟫")));
      }
      return null;
    } finally { R.release($); }
  });
  c.declare("build_up_kit_use", function rule_build_up_kit_use(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["itmn","data"], [1]);
    try {
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      R.alias(R.slot($, "mode"), R.slot(c.globals, "mode"));
      R.alias(R.slot($, "nosta"), R.slot(c.globals, "nosta"));
      if (R.bool((R.bool((R.cmp($.itmn, 1) < 0)) || R.bool((R.cmp($.itmn, 6) > 0))))) {
        return false;
      }
      $.para = R.copy(c.f.get_itmpara((R.lookup($.data, (R.str("itmpara") + R.str($.itmn)), true) ?? "")));
      if (R.bool(!R.bool(R.lookup($.para, "build_up_kit")))) {
        return false;
      }
      R.extract($, $.data, c.constant("EXTR_REFS"));
      if (R.bool((R.bool(!R.eq($.wepk, "WN", true)) && R.bool(!R.bool(!R.bool($.weps)))))) {
        $.wepe = R.add(R.int($.wepe), 25);
        if (R.bool((R.bool(!R.eq($.weps, $.nosta, true)) && R.bool(c.f.is_numeric($.weps))))) {
          $.weps = R.add(R.int($.weps), 10);
        }
        R.modify(R.slot($, "log"), ".", (R.str((R.str("<span class=\"lime\">⟪019215⟫★⟪019216⟫ +25") + R.str((R.bool(!R.eq($.weps, $.nosta, true)) ? "⟪019217⟫" : "")))) + R.str("⟪025704⟫</span><br>")));
      } else if (R.bool((R.bool(!R.eq($.arbk, "DN", true)) && R.bool(!R.bool(!R.bool($.arbs)))))) {
        $.arbe = R.add(R.int($.arbe), 25);
        if (R.bool((R.bool(!R.eq($.arbs, $.nosta, true)) && R.bool(c.f.is_numeric($.arbs))))) {
          $.arbs = R.add(R.int($.arbs), 10);
        }
        R.modify(R.slot($, "log"), ".", (R.str((R.str("<span class=\"lime\">⟪019215⟫★⟪019218⟫ +25") + R.str((R.bool(!R.eq($.arbs, $.nosta, true)) ? "⟪019217⟫" : "")))) + R.str("⟪025704⟫</span><br>")));
      } else {
        R.modify(R.slot($, "log"), ".", "⟪019219⟫<br>");
        $.mode = "command";
        return true;
      }
      R.alias(R.slot($, "itm_ref"), R.slot($, R.str((R.str("itm") + R.str($.itmn)))));
      R.alias(R.slot($, "itmk_ref"), R.slot($, R.str((R.str("itmk") + R.str($.itmn)))));
      R.alias(R.slot($, "itme_ref"), R.slot($, R.str((R.str("itme") + R.str($.itmn)))));
      R.alias(R.slot($, "itms_ref"), R.slot($, R.str((R.str("itms") + R.str($.itmn)))));
      R.alias(R.slot($, "itmsk_ref"), R.slot($, R.str((R.str("itmsk") + R.str($.itmn)))));
      R.alias(R.slot($, "itmpara_ref"), R.slot($, R.str((R.str("itmpara") + R.str($.itmn)))));
      if (R.bool(!R.eq($.itms_ref, $.nosta))) {
        $.itms_ref = (R.num(R.int($.itms_ref)) - R.num(1));
        if (R.bool((R.cmp($.itms_ref, 0) <= 0))) {
          $.itm_ref = R.copy(($.itmk_ref = R.copy(($.itmsk_ref = R.copy(($.itmpara_ref = ""))))));
          $.itme_ref = R.copy(($.itms_ref = 0));
        }
      }
      $.mode = "command";
      return true;
      return null;
    } finally { R.release($); }
  });
  c.declare("build_shop_price", function rule_build_shop_price(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["price","p"]);
    $.c = R.copy((R.bool((R.lookup($.p, "clbpara") != null)) ? R.at($.p, "clbpara") : R.record()));
    if (R.bool(!R.bool(c.f.is_array($.c)))) {
      $.c = R.copy(c.f.json_decode(R.str($.c), true));
    }
    if (R.bool(R.eq((R.lookup($.c, "entry_boon_perk", true) ?? ""), "shop_discount_85", true))) {
      return c.f.max(1, R.int(c.f.ceil((R.num(R.int($.price)) * R.num(0.85)))));
    }
    return $.price;
    return null;
  });
  c.declare("build_boon_immune_inf", function rule_build_boon_immune_inf(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["pa"], [0]);
    try {
      if (R.bool(!R.bool(c.f.is_array(R.at($.pa, "clbpara"))))) {
        R.child(R.slot($, "pa"), "clbpara").value = R.copy(c.f.get_clbpara((R.lookup($.pa, "clbpara", true) ?? "")));
      }
      if (R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.pa, "clbpara", true), "boon_immune_inf"))))) {
        R.remove(R.at($.pa, "clbpara"), "boon_immune_inf");
        c.f.build_skill_log($.pa, "⟪019220⟫");
        return 1;
      }
      return 0;
      return null;
    } finally { R.release($); }
  });
  c.declare("build_escape_doll_guard", function rule_build_escape_doll_guard(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["p"], [0]);
    try {
      R.alias(R.slot($, "plsinfo"), R.slot(c.globals, "plsinfo"));
      if (R.bool((R.bool((R.bool((R.cmp(R.int(R.at($.p, "hp")), 0) <= 0)) && R.bool(!R.bool(R.lookup($.p, "gg_flag"))))) && R.bool(!R.bool(R.lookup(R.lookup($.p, "clbpara", true), "kimi_overloaded")))))) {
        if (R.bool(!R.bool(c.f.is_array(R.at($.p, "clbpara"))))) {
          R.child(R.slot($, "p"), "clbpara").value = R.copy(c.f.get_clbpara((R.lookup($.p, "clbpara", true) ?? "")));
        }
        if (R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.p, "clbpara", true), "boon_escape_doll"))))) {
          R.remove(R.at($.p, "clbpara"), "boon_escape_doll");
          R.child(R.slot($, "p"), "hp").value = 1;
          $.moved_note = "";
          if (R.bool(R.eq(R.int((R.lookup($.p, "pgroup", true) ?? 0)), 0, true))) {
            if (R.bool(!R.bool(c.f.function_exists("get_safe_plslist")))) {
              c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game.func.php")), $, true, false);
            }
            $.safe = R.copy((R.bool(c.f.function_exists("get_safe_plslist")) ? c.f.get_safe_plslist(0) : R.list([0])));
            if (R.bool(!R.bool(c.f.is_array($.safe)))) {
              $.safe = R.list([0]);
            }
            $.cands = R.record();
            const _loop5Source = $.safe;
            _loop5: for (const _loop5Key of R.keys(_loop5Source)) {
              c.tick();
              $.sp_pls = R.copy(_loop5Source[_loop5Key]);
              if (R.bool((R.bool(!R.eq(R.int($.sp_pls), 34, true)) && R.bool(!R.eq(R.int($.sp_pls), R.int(R.at($.p, "pls")), true))))) {
                R.child(R.slot($, "cands")).value = R.int($.sp_pls);
              }
            }
            if (R.bool($.cands)) {
              R.child(R.slot($, "p"), "pls").value = R.copy(R.at($.cands, c.f.array_rand($.cands)));
              if (R.bool(c.f.function_exists("lost_searchmemory"))) {
                c.f.lost_searchmemory("all", R.slot($, "p"));
              }
              $.pnm = R.copy(c.f.htmlspecialchars((R.lookup($.plsinfo, R.int(R.at($.p, "pls")), true) ?? (R.str("#") + R.str(R.at($.p, "pls")))), c.constant("ENT_QUOTES"), "UTF-8"));
              $.moved_note = (R.str((R.str("⟪019221⟫") + R.str($.pnm))) + R.str("】"));
            }
          }
          c.f.build_skill_log($.p, (R.str((R.str("⟪019222⟫") + R.str($.moved_note))) + R.str("！")));
          return true;
        }
      }
      return false;
      return null;
    } finally { R.release($); }
  });
  c.declare("build_anchor_att_def", function rule_build_anchor_att_def(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["p","val"]);
    if (R.bool(!R.bool(c.f.build_skill_has($.p, "anchor")))) {
      return $.val;
    }
    if (R.bool(!R.eq(R.int((R.lookup($.p, "pgroup", true) ?? 0)), 0, true))) {
      return $.val;
    }
    $.c = R.copy((R.bool(c.f.is_array(R.at($.p, "clbpara"))) ? R.at($.p, "clbpara") : c.f.json_decode(R.str((R.lookup($.p, "clbpara", true) ?? "")), true)));
    $.apls = R.copy((R.lookup(R.lookup($.c, "build_anchor", true), "pls", true) ?? null));
    if (R.bool((R.bool(!R.eq($.apls, null, true)) && R.bool(R.eq(R.int((R.lookup($.p, "pls", true) ?? (-R.num(1)))), R.int($.apls), true))))) {
      return R.int(c.f.round((R.num($.val) * R.num(1.10))));
    }
    return $.val;
    return null;
  });
  c.declare("build_bigroom_companion", function rule_build_bigroom_companion(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["p"]);
    if (R.bool(!R.bool(c.f.build_companion_skill_active($.p)))) {
      return "";
    }
    c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/build/selfy.php")), $, true, false);
    $.c = R.copy((R.bool(c.f.is_array(R.at($.p, "clbpara"))) ? R.at($.p, "clbpara") : c.f.get_clbpara(R.at($.p, "clbpara"))));
    $.comp = R.copy((R.lookup($.c, "build_comp", true) ?? R.dict(["steps", 0, "mix_saves", 4, "serial", "#001", "cipher", "ΛДЙЖЮ", "memo", "", "rarity", "R", "color", "B", "sf1", ""])));
    $.sf1 = R.str((R.lookup($.comp, "sf1", true) ?? ""));
    if (R.bool(R.eq($.sf1, "", true))) {
      $.sf1 = R.copy(c.f.build_selfy_random_code("B", 101));
    }
    $.img = (R.str("build_avatar.php?code=") + R.str(c.f.rawurlencode($.sf1)));
    $.studio_url = R.copy(c.f.build_selfy_studio_url($.sf1));
    $.serial = R.str((R.lookup($.comp, "serial", true) ?? "#001"));
    $.cipher = R.str((R.lookup($.comp, "cipher", true) ?? "ΛДЙЖЮ"));
    $.memo = R.copy(c.f.trim(R.str((R.lookup($.comp, "memo", true) ?? ""))));
    $.display_name = R.copy((R.bool(!R.eq($.memo, "", true)) ? (R.str((R.str((R.str($.cipher) + R.str("「"))) + R.str($.memo))) + R.str("」")) : $.cipher));
    $.short_name = R.copy((R.bool(!R.eq($.memo, "", true)) ? $.memo : $.cipher));
    $.steps = R.int((R.lookup($.comp, "steps", true) ?? 0));
    $.saves = R.int((R.lookup($.comp, "mix_saves", true) ?? 0));
    $.lines = R.list([(R.str((R.str("⟪019223⟫ ") + R.str(c.f.max(1, (R.num(12) - R.num($.steps)))))) + R.str(" ⟪019224⟫")), "⟪019225⟫", "⟪019226⟫"]);
    if (R.bool(!R.bool(!R.bool(R.lookup($.p, "inf"))))) {
      $.line = "⟪019227⟫";
    } else if (R.bool((R.cmp((R.num(R.int(R.at($.p, "hp"))) * R.num(5)), (R.num(R.int(R.at($.p, "mhp"))) * R.num(2))) < 0))) {
      $.line = "⟪019228⟫";
    } else {
      $.seed = R.copy(c.f.abs(R.add(R.add(R.int((R.lookup($.p, "pls", true) ?? 0)), (R.num($.steps) * R.num(5))), $.saves)));
      $.line = R.copy(R.at($.lines, R.arithmetic($.seed, "%", c.f.count($.lines))));
    }
    $.meta = (R.str((R.str((R.str((R.str((R.str((R.str((R.str($.serial) + R.str(" "))) + R.str($.display_name))) + R.str(" ⟪019229⟫ "))) + R.str($.steps))) + R.str("/12 · ⟪019230⟫ "))) + R.str($.saves))) + R.str("/4"));
    $.actions = "<a href=\"build.php\" target=\"_blank\" rel=\"noopener\" class=\"cmdbutton\" style=\"text-decoration:none;display:inline-block\">⟪019231⟫</a> ";
    if (R.bool(!R.eq($.studio_url, "", true))) {
      R.modify(R.slot($, "actions"), ".", (R.str((R.str("<a href=\"") + R.str(c.f.htmlspecialchars($.studio_url, c.constant("ENT_QUOTES"), "UTF-8")))) + R.str("\" target=\"_blank\" rel=\"noopener\" class=\"cmdbutton\" style=\"text-decoration:none;display:inline-block\">⟪019232⟫</a>")));
    }
    return (R.str((R.str((R.str((R.str((R.str((R.str((R.str((R.str((R.str((R.str((R.str((R.str((R.str((R.str((R.str((R.str((R.str((R.str((R.str((R.str((R.str("<div id=\"flash-jojo\" class=\"flash-jojo\">") + R.str("<button type=\"button\" id=\"flash-jojo-toggle\" class=\"flash-jojo__button flash-jojo__avatar\" aria-expanded=\"false\" aria-controls=\"flash-jojo-bubble\" title=\"⟪019233⟫\">"))) + R.str("<img src=\""))) + R.str(c.f.htmlspecialchars($.img, c.constant("ENT_QUOTES"), "UTF-8")))) + R.str("\" alt=\""))) + R.str(c.f.htmlspecialchars($.short_name, c.constant("ENT_QUOTES"), "UTF-8")))) + R.str("\">"))) + R.str("<span class=\"flash-jojo__name\" style=\"display:inline-block;margin-top:-16px;padding:1px 7px;border-radius:8px;background:rgba(14,24,38,.86);border:1px solid #4897b8;color:#dff6ff;font-size:12px\">"))) + R.str(c.f.htmlspecialchars($.short_name, c.constant("ENT_QUOTES"), "UTF-8")))) + R.str("</span></button>"))) + R.str("<div id=\"flash-jojo-bubble\" class=\"flash-jojo__bubble\" role=\"dialog\" aria-label=\"⟪019234⟫\" hidden>"))) + R.str("<button type=\"button\" class=\"flash-jojo__close\" aria-label=\"⟪019235⟫\">×</button>"))) + R.str("<p class=\"flash-jojo__line\">"))) + R.str(c.f.htmlspecialchars($.line, c.constant("ENT_QUOTES"), "UTF-8")))) + R.str("</p>"))) + R.str("<p class=\"flash-jojo__meta\">"))) + R.str(c.f.htmlspecialchars($.meta, c.constant("ENT_QUOTES"), "UTF-8")))) + R.str("</p>"))) + R.str("<div style=\"margin-top:6px;display:flex;flex-wrap:wrap;gap:4px\">"))) + R.str($.actions))) + R.str("</div>"))) + R.str("</div></div>"));
    return null;
  });
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  return 1;
}
