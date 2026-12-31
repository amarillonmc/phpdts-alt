import {event} from "../../../engine/events.mjs"
import {possessive} from "../../../engine/combat-text.mjs"
// BUFFALO · include/game/flash_skills.func.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  c.declare("flash_skill_has", function rule_flash_skill_has(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["p","sk"]);
    $.c = R.copy((R.bool((R.lookup($.p, "clbpara") != null)) ? R.at($.p, "clbpara") : R.record()));
    if (R.bool(!R.bool(c.f.is_array($.c)))) {
      $.c = R.copy(c.f.json_decode(R.str($.c), true));
    }
    if (R.bool(!R.bool(!R.bool(R.lookup($.c, "flash"))))) {
      return false;
    }
    return (R.bool(!R.bool(!R.bool(R.lookup($.c, "skill")))) && R.bool(c.f.in_array((R.str("tl_flash_") + R.str($.sk)), R.at($.c, "skill"), true)));
    return null;
  });
  c.declare("flash_jojo_skill_active", function rule_flash_jojo_skill_active(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["p"]);
    return (R.bool(c.f.flash_skill_has($.p, "jojo")) || R.bool(c.f.flash_skill_has($.p, "jojo_swim")));
    return null;
  });
  c.declare("flash_skill_log", function rule_flash_skill_log(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["p","message"]);
    try {
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      $.who = R.copy(c.f.htmlspecialchars((R.lookup($.p, "nm", true) ?? (R.lookup($.p, "name", true) ?? "⟦v00003⟧")), c.constant("ENT_QUOTES"), "UTF-8"));
      R.modify(R.slot($, "log"), ".", (R.str((R.str((R.str((R.str("<span class=\"lime\">") + R.str($.who))) + R.str("⟪025705⟫"))) + R.str($.message))) + R.str("</span><br>")));
      return null;
    } finally { R.release($); }
  });
  c.declare("flash_skills_initialize", function rule_flash_skills_initialize(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["p","user","depot_items"], [0,2]);
    if (_args.length <= 2) $.depot_items = null;
    try {
      if (R.bool(!R.bool(c.f.is_array(R.at($.p, "clbpara"))))) {
        R.child(R.slot($, "p"), "clbpara").value = R.copy(c.f.get_clbpara(R.at($.p, "clbpara")));
      }
      R.alias(R.slot($, "c"), R.child(R.slot($, "p"), "clbpara"));
      if (R.bool(!R.bool(!R.bool(R.lookup($.c, "flash"))))) {
        return null;
      }
      $.ach = R.copy((R.bool(c.f.is_array((R.lookup($.user, "achrev", true) ?? null))) ? R.at($.user, "achrev") : c.f.json_decode(R.str((R.lookup($.user, "achrev", true) ?? "")), true)));
      if (R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.ach, 660, true), "l"))))) {
        R.child(R.slot($, "c"), "flash_ach660").value = 1;
      }
      if (R.bool(c.f.flash_jojo_skill_active($.p))) {
        R.child(R.slot($, "c"), "flash_jojo").value = R.dict(["state", "active", "pep", 30, "fed", 0, "tickle_uses", R.copy((R.bool(c.f.flash_skill_has($.p, "jojo_swim")) ? 2 : 0)), "tickle_armed", 0]);
      }
      if (R.bool(c.f.flash_skill_has($.p, "bookmark"))) {
        R.child(R.slot($, "c"), "flash_bm").value = R.dict(["marks_left", 2, "jumps_left", 1, "mark", null]);
      }
      if (R.bool(c.f.flash_skill_has($.p, "glitch"))) {
        $.toy_para = R.dict(["flash_toy_button", 1]);
        $.placed = 0;
        _loop1: for (($.slot = 6); R.bool(((R.cmp($.slot, 1) >= 0))); R.increment(R.slot($, "slot"), -1, true)) {
          c.tick();
          if (R.bool(!R.bool(R.lookup($.p, (R.str("itms") + R.str($.slot)))))) {
            R.child(R.slot($, "p"), (R.str("itm") + R.str($.slot))).value = "⟦i02646⟧";
            R.child(R.slot($, "p"), (R.str("itmk") + R.str($.slot))).value = "Y";
            R.child(R.slot($, "p"), (R.str("itme") + R.str($.slot))).value = 1;
            R.child(R.slot($, "p"), (R.str("itms") + R.str($.slot))).value = 3;
            R.child(R.slot($, "p"), (R.str("itmsk") + R.str($.slot))).value = "v";
            R.child(R.slot($, "p"), (R.str("itmpara") + R.str($.slot))).value = R.copy($.toy_para);
            $.placed = R.copy($.slot);
            break _loop1;
          }
        }
        if (R.bool((R.bool(!R.bool($.placed)) && R.bool(c.f.is_array($.depot_items))))) {
          R.child(R.slot($, "depot_items")).value = R.dict(["itm", "⟦i02646⟧", "itmk", "Y", "itme", 1, "itms", 3, "itmsk", "v", "itmpara", R.copy($.toy_para)]);
        }
      }
      return null;
    } finally { R.release($); }
  });
  c.declare("flash_skill_command", function rule_flash_skill_command(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["p","command","input","blocked"], [0]);
    if (_args.length <= 3) $.blocked = false;
    try {
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      R.alias(R.slot($, "nosta"), R.slot(c.globals, "nosta"));
      R.alias(R.slot($, "plsinfo"), R.slot(c.globals, "plsinfo"));
      R.alias(R.slot($, "arealist"), R.slot(c.globals, "arealist"));
      R.alias(R.slot($, "areanum"), R.slot(c.globals, "areanum"));
      R.alias(R.slot($, "hack"), R.slot(c.globals, "hack"));
      if (R.bool(!R.bool(c.f.is_array(R.at($.p, "clbpara"))))) {
        R.child(R.slot($, "p"), "clbpara").value = R.copy(c.f.get_clbpara(R.at($.p, "clbpara")));
      }
      R.alias(R.slot($, "c"), R.child(R.slot($, "p"), "clbpara"));
      if (R.bool((R.bool((R.bool((R.bool($.blocked) || R.bool(!R.bool(!R.bool(R.lookup($.p, "action")))))) || R.bool(!R.bool(!R.bool(R.lookup($.p, "itms0")))))) || R.bool((R.cmp(R.at($.p, "hp"), 0) <= 0))))) {
        R.modify(R.slot($, "log"), ".", "⟪020166⟫<br>");
        return null;
      }
      if (R.bool((R.bool((R.bool(!R.bool((R.lookup($.input, "flskill_nonce") != null))) || R.bool(!R.bool(c.f.is_scalar(R.at($.input, "flskill_nonce")))))) || R.bool(!R.eq(R.str(R.at($.input, "flskill_nonce")), R.str((R.lookup($.c, "flskill_nonce", true) ?? 0)), true))))) {
        R.modify(R.slot($, "log"), ".", "⟪019183⟫<br>");
        return null;
      }
      R.child(R.slot($, "c"), "flskill_nonce").value = R.add(R.int((R.lookup($.c, "flskill_nonce", true) ?? 0)), 1);
      if (R.bool((R.bool(R.eq(c.f.strpos($.command, "flskill_feed_"), 0, true)) && R.bool(c.f.flash_jojo_skill_active($.p))))) {
        $.slot = R.copy(c.f.substr($.command, 13));
        if (R.bool(!R.bool(c.f.preg_match("/^[1-6]$/", $.slot)))) {
          return null;
        }
        R.alias(R.slot($, "j"), R.child(R.slot($, "c"), "flash_jojo"));
        if (R.bool(!R.eq((R.lookup($.j, "state", true) ?? ""), "active", true))) {
          R.modify(R.slot($, "log"), ".", "⟪020167⟫<br>");
          return null;
        }
        if (R.bool((R.cmp(R.int((R.lookup($.j, "fed", true) ?? 0)), 5) >= 0))) {
          R.modify(R.slot($, "log"), ".", "⟪020168⟫<br>");
          return null;
        }
        if (R.bool((R.bool(!R.bool(R.lookup($.p, (R.str("itms") + R.str($.slot))))) || R.bool(!R.bool(c.f.in_array(R.at($.p, (R.str("itmk") + R.str($.slot))), R.list(["HH", "HS", "HB"]), true)))))) {
          R.modify(R.slot($, "log"), ".", "⟪020169⟫<br>");
          return null;
        }
        $.food_name = R.copy(c.f.htmlspecialchars(R.str(R.at($.p, (R.str("itm") + R.str($.slot)))), c.constant("ENT_QUOTES"), "UTF-8"));
        if (R.bool(!R.eq(R.at($.p, (R.str("itms") + R.str($.slot))), $.nosta))) {
          R.child(R.slot($, "p"), (R.str("itms") + R.str($.slot))).value = (R.num(R.int(R.at($.p, (R.str("itms") + R.str($.slot))))) - R.num(1));
          if (R.bool((R.cmp(R.at($.p, (R.str("itms") + R.str($.slot))), 0) <= 0))) {
            R.child(R.slot($, "p"), (R.str("itm") + R.str($.slot))).value = R.copy((R.child(R.slot($, "p"), (R.str("itmk") + R.str($.slot))).value = R.copy((R.child(R.slot($, "p"), (R.str("itmsk") + R.str($.slot))).value = R.copy((R.child(R.slot($, "p"), (R.str("itmpara") + R.str($.slot))).value = ""))))));
            R.child(R.slot($, "p"), (R.str("itme") + R.str($.slot))).value = R.copy((R.child(R.slot($, "p"), (R.str("itms") + R.str($.slot))).value = 0));
          }
        }
        R.child(R.slot($, "j"), "fed").value = R.add(R.int((R.lookup($.j, "fed", true) ?? 0)), 1);
        R.child(R.slot($, "j"), "pep").value = R.copy(c.f.min(100, R.add(R.int((R.lookup($.j, "pep", true) ?? 0)), 35)));
        c.f.flash_skill_log($.p, (R.str((R.str((R.str((R.str((R.str((R.str("⟪020170⟫") + R.str($.food_name))) + R.str("⟪020171⟫ "))) + R.str(R.at($.j, "pep")))) + R.str(" / 100⟪020172⟫ "))) + R.str(R.at($.j, "fed")))) + R.str(" / 5）。")));
      } else if (R.bool((R.bool(R.eq($.command, "flskill_cure", true)) && R.bool(c.f.flash_jojo_skill_active($.p))))) {
        R.alias(R.slot($, "j"), R.child(R.slot($, "c"), "flash_jojo"));
        if (R.bool(!R.eq((R.lookup($.j, "state", true) ?? ""), "active", true))) {
          R.modify(R.slot($, "log"), ".", "⟪020173⟫<br>");
          return null;
        }
        if (R.bool((R.cmp(R.int((R.lookup($.j, "pep", true) ?? 0)), 50) < 0))) {
          R.modify(R.slot($, "log"), ".", "⟪020174⟫ 50 ⟪020175⟫<br>");
          return null;
        }
        if (R.bool(!R.bool(R.lookup($.p, "inf")))) {
          R.modify(R.slot($, "log"), ".", "⟪020176⟫<br>");
          return null;
        }
        R.modify(R.child(R.slot($, "j"), "pep"), "-", 50);
        R.child(R.slot($, "p"), "inf").value = "";
        $.heal = R.copy(c.f.max(20, R.int(c.f.round((R.num(R.at($.p, "mhp")) * R.num(0.08))))));
        R.child(R.slot($, "p"), "hp").value = R.copy(c.f.min(R.int(R.at($.p, "mhp")), R.add(R.int(R.at($.p, "hp")), $.heal)));
        c.f.flash_skill_log($.p, (R.str((R.str("⟪020177⟫ ") + R.str($.heal))) + R.str(" ⟪010345⟫")));
      } else if (R.bool((R.bool(R.eq($.command, "flskill_tickle", true)) && R.bool(c.f.flash_skill_has($.p, "jojo_swim"))))) {
        R.alias(R.slot($, "j"), R.child(R.slot($, "c"), "flash_jojo"));
        if (R.bool(!R.eq((R.lookup($.j, "state", true) ?? ""), "active", true))) {
          R.modify(R.slot($, "log"), ".", "⟪020178⟫<br>");
          return null;
        }
        if (R.bool(!R.bool(!R.bool(R.lookup($.j, "tickle_armed"))))) {
          R.modify(R.slot($, "log"), ".", "⟪020179⟫<br>");
          return null;
        }
        if (R.bool((R.cmp(R.int((R.lookup($.j, "tickle_uses", true) ?? 0)), 0) <= 0))) {
          R.modify(R.slot($, "log"), ".", "⟪020180⟫<br>");
          return null;
        }
        if (R.bool((R.cmp(R.int((R.lookup($.j, "pep", true) ?? 0)), 40) < 0))) {
          R.modify(R.slot($, "log"), ".", "⟪020181⟫ 40 ⟪020182⟫<br>");
          return null;
        }
        R.modify(R.child(R.slot($, "j"), "pep"), "-", 40);
        R.child(R.slot($, "j"), "tickle_uses").value = (R.num(R.int(R.at($.j, "tickle_uses"))) - R.num(1));
        R.child(R.slot($, "j"), "tickle_armed").value = 1;
        c.f.flash_skill_log($.p, "⟪020183⟫");
      } else if (R.bool((R.bool(R.eq($.command, "flskill_mark", true)) && R.bool(c.f.flash_skill_has($.p, "bookmark"))))) {
        R.alias(R.slot($, "bm"), R.child(R.slot($, "c"), "flash_bm"));
        if (R.bool((R.bool(!R.eq(R.int((R.lookup($.p, "pgroup", true) ?? 0)), 0, true)) || R.bool(R.eq(R.int(R.at($.p, "pls")), 34, true))))) {
          R.modify(R.slot($, "log"), ".", "⟪020184⟫<br>");
          return null;
        }
        $.pos = R.copy((R.bool(c.f.is_array($.arealist)) ? c.f.array_search(R.int(R.at($.p, "pls")), $.arealist) : false));
        if (R.bool((R.bool((R.bool(!R.eq($.pos, false, true)) && R.bool((R.cmp($.pos, R.int($.areanum)) <= 0)))) && R.bool(!R.bool($.hack))))) {
          R.modify(R.slot($, "log"), ".", "⟪020185⟫<br>");
          return null;
        }
        if (R.bool((R.cmp(R.int((R.lookup($.bm, "marks_left", true) ?? 0)), 0) <= 0))) {
          R.modify(R.slot($, "log"), ".", "⟪020186⟫<br>");
          return null;
        }
        R.child(R.slot($, "bm"), "marks_left").value = (R.num(R.int(R.at($.bm, "marks_left"))) - R.num(1));
        $.hp_floor = R.copy(c.f.max(1, c.f.min(R.int(R.at($.p, "hp")), R.int(c.f.round((R.num(R.at($.p, "mhp")) * R.num(0.55)))))));
        $.sp_floor = R.copy(c.f.max(1, c.f.min(R.int(R.at($.p, "sp")), R.int(c.f.round((R.num(R.at($.p, "msp")) * R.num(0.85)))))));
        R.child(R.slot($, "bm"), "mark").value = R.dict(["pls", R.int(R.at($.p, "pls")), "hp_floor", R.copy($.hp_floor), "sp_floor", R.copy($.sp_floor), "inf", R.str(R.at($.p, "inf"))]);
        $.pname = R.copy(c.f.htmlspecialchars((R.lookup($.plsinfo, R.int(R.at($.p, "pls")), true) ?? (R.str("#") + R.str(R.at($.p, "pls")))), c.constant("ENT_QUOTES"), "UTF-8"));
        c.f.flash_skill_log($.p, (R.str((R.str((R.str((R.str((R.str((R.str((R.str((R.str("⟪019194⟫") + R.str($.pname))) + R.str("⟪020187⟫ "))) + R.str($.hp_floor))) + R.str(" / SP "))) + R.str($.sp_floor))) + R.str("⟪020188⟫ "))) + R.str(R.at($.bm, "marks_left")))) + R.str(" ⟪002913⟫")));
      } else if (R.bool((R.bool(R.eq($.command, "flskill_jump", true)) && R.bool(c.f.flash_skill_has($.p, "bookmark"))))) {
        R.alias(R.slot($, "bm"), R.child(R.slot($, "c"), "flash_bm"));
        if (R.bool(!R.eq(R.int((R.lookup($.p, "pgroup", true) ?? 0)), 0, true))) {
          R.modify(R.slot($, "log"), ".", "⟪020189⟫<br>");
          return null;
        }
        if (R.bool(!R.bool(R.lookup($.bm, "jumps_left")))) {
          R.modify(R.slot($, "log"), ".", "⟪020190⟫<br>");
          return null;
        }
        if (R.bool((R.bool(!R.bool(R.lookup($.bm, "mark"))) || R.bool(!R.bool(c.f.is_array(R.at($.bm, "mark"))))))) {
          R.modify(R.slot($, "log"), ".", "⟪020191⟫<br>");
          return null;
        }
        if (R.bool((R.cmp(R.int(R.at($.p, "rage")), 30) < 0))) {
          R.modify(R.slot($, "log"), ".", "⟪020192⟫ 30 ⟪001308⟫<br>");
          return null;
        }
        R.child(R.slot($, "p"), "rage").value = (R.num(R.int(R.at($.p, "rage"))) - R.num(30));
        R.child(R.slot($, "bm"), "jumps_left").value = 0;
        $.dest = R.int(R.at(R.at($.bm, "mark"), "pls"));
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
        R.child(R.slot($, "p"), "hp").value = R.copy(c.f.max(R.int(R.at($.p, "hp")), c.f.min(R.int(R.at($.p, "mhp")), R.int(R.at(R.at($.bm, "mark"), "hp_floor")))));
        R.child(R.slot($, "p"), "sp").value = R.copy(c.f.max(R.int(R.at($.p, "sp")), c.f.min(R.int(R.at($.p, "msp")), R.int(R.at(R.at($.bm, "mark"), "sp_floor")))));
        $.old_inf = R.str((R.lookup(R.lookup($.bm, "mark", true), "inf", true) ?? ""));
        $.cur_inf = R.str(R.at($.p, "inf"));
        $.kept_inf = "";
        _loop2: for (($.i = 0), ($.len = R.copy(c.f.strlen($.cur_inf))); R.bool(((R.cmp($.i, $.len) < 0))); R.increment(R.slot($, "i"), 1, true)) {
          c.tick();
          $.ch = R.copy(R.at($.cur_inf, $.i));
          if (R.bool((R.bool(!R.eq(c.f.strpos($.old_inf, $.ch), false, true)) && R.bool(R.eq(c.f.strpos($.kept_inf, $.ch), false, true))))) {
            R.modify(R.slot($, "kept_inf"), ".", $.ch);
          }
        }
        R.child(R.slot($, "p"), "inf").value = R.copy($.kept_inf);
        $.pname = R.copy(c.f.htmlspecialchars((R.lookup($.plsinfo, $.dest, true) ?? (R.str("#") + R.str($.dest))), c.constant("ENT_QUOTES"), "UTF-8"));
        c.f.flash_skill_log($.p, (R.str((R.str("⟪020193⟫") + R.str($.pname))) + R.str("】！")));
      }
      return null;
    } finally { R.release($); }
  });
  c.declare("flash_skills_battle_begin", function rule_flash_skills_battle_begin(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["pa","pd"], [0,1]);
    try {
      const _loop3Source = R.list([R.dict([null, R.slot($, "pa"), null, R.slot($, "pd")]), R.dict([null, R.slot($, "pd"), null, R.slot($, "pa")])]);
      _loop3: for (const _loop3Key of R.keys(_loop3Source)) {
        c.tick();
        $.pair = R.copy(_loop3Source[_loop3Key]);
        R.alias(R.slot($, "ally"), R.child(R.slot($, "pair"), 0));
        R.alias(R.slot($, "foe"), R.child(R.slot($, "pair"), 1));
        if (R.bool((R.bool((R.bool(c.f.flash_skill_has($.ally, "jojo_swim")) && R.bool(R.eq((R.lookup(R.lookup(R.lookup($.ally, "clbpara", true), "flash_jojo", true), "state", true) ?? ""), "active", true)))) && R.bool(!R.bool(!R.bool(R.lookup(R.lookup(R.lookup($.ally, "clbpara", true), "flash_jojo", true), "tickle_armed"))))))) {
          R.child(R.child(R.child(R.slot($, "ally"), "clbpara"), "flash_jojo"), "tickle_armed").value = 0;
          R.child(R.slot($, "foe"), "flash_tickled").value = 1;
          $.foe_nm = R.copy(c.f.htmlspecialchars((R.lookup($.foe, "nm", true) ?? (R.lookup($.foe, "name", true) ?? "⟪011587⟫")), c.constant("ENT_QUOTES"), "UTF-8"));
          c.f.flash_skill_log($.ally,event("battleJojo",{whose:possessive($.foe_nm)}));
        }
      }
      return null;
    } finally { R.release($); }
  });
  c.declare("flash_skills_after_attack", function rule_flash_skills_after_attack(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["p","enemy","damage","active"], [0,1]);
    try {
      if (R.bool((R.bool((R.bool((R.bool((R.bool((R.cmp(R.at($.p, "hp"), 0) <= 0)) || R.bool((R.cmp(R.at($.enemy, "hp"), 0) <= 0)))) || R.bool((R.cmp($.damage, 0) <= 0)))) || R.bool(!R.bool(!R.bool(R.lookup($.p, "is_counter")))))) || R.bool(!R.bool(!R.bool(R.lookup($.p, "flash_jojo_followed"))))))) {
        return true;
      }
      if (R.bool((R.bool((R.bool(c.f.flash_jojo_skill_active($.p)) && R.bool(R.eq((R.lookup(R.lookup(R.lookup($.p, "clbpara", true), "flash_jojo", true), "state", true) ?? ""), "active", true)))) && R.bool((R.cmp(c.f.mt_rand(1, 100), 25) <= 0))))) {
        R.child(R.slot($, "p"), "flash_jojo_followed").value = 1;
        $.fed = R.int((R.lookup(R.lookup(R.lookup($.p, "clbpara", true), "flash_jojo", true), "fed", true) ?? 0));
        $.slash = R.copy(c.f.min(160, c.f.max(12, R.int(c.f.round(R.add(R.add(18, (R.num(2.2) * R.num(R.int(R.at($.p, "lvl"))))), (R.num(8) * R.num($.fed))))))));
        return c.f.fcg_direct_hit(R.slot($, "p"), R.slot($, "enemy"), $.slash, $.active, "⟪020196⟫");
      }
      return true;
      return null;
    } finally { R.release($); }
  });
  c.declare("flash_jojo_lethal_guard", function rule_flash_jojo_lethal_guard(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["p"], [0]);
    try {
      if (R.bool((R.bool((R.bool((R.bool((R.bool((R.cmp(R.at($.p, "hp"), 0) <= 0)) && R.bool(!R.bool(R.lookup($.p, "gg_flag"))))) && R.bool(!R.bool(R.lookup(R.lookup($.p, "clbpara", true), "kimi_overloaded"))))) && R.bool(c.f.flash_jojo_skill_active($.p)))) && R.bool(R.eq((R.lookup(R.lookup(R.lookup($.p, "clbpara", true), "flash_jojo", true), "state", true) ?? ""), "active", true))))) {
        R.child(R.slot($, "p"), "hp").value = 1;
        R.child(R.child(R.child(R.slot($, "p"), "clbpara"), "flash_jojo"), "state").value = "resting";
        R.child(R.child(R.child(R.slot($, "p"), "clbpara"), "flash_jojo"), "tickle_armed").value = 0;
        c.f.flash_skill_log($.p, "⟪020197⟫");
        return true;
      }
      return false;
      return null;
    } finally { R.release($); }
  });
  c.declare("flash_skills_battle_end", function rule_flash_skills_battle_end(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["p"], [0]);
    try {
      R.remove($.p, "flash_tickled");
      R.remove($.p, "flash_jojo_followed");
      return null;
    } finally { R.release($); }
  });
  c.declare("flash_toy_button_use", function rule_flash_toy_button_use(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["itmn","data"], [1]);
    try {
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      R.alias(R.slot($, "mode"), R.slot(c.globals, "mode"));
      R.alias(R.slot($, "nosta"), R.slot(c.globals, "nosta"));
      R.alias(R.slot($, "now"), R.slot(c.globals, "now"));
      R.alias(R.slot($, "plsinfo"), R.slot(c.globals, "plsinfo"));
      if (R.bool((R.bool((R.cmp($.itmn, 1) < 0)) || R.bool((R.cmp($.itmn, 6) > 0))))) {
        return false;
      }
      $.para = R.copy(c.f.get_itmpara((R.lookup($.data, (R.str("itmpara") + R.str($.itmn)), true) ?? "")));
      if (R.bool(!R.bool(R.lookup($.para, "flash_toy_button")))) {
        return false;
      }
      R.extract($, $.data, c.constant("EXTR_REFS"));
      if (R.bool((R.cmp(R.int($.sp), 15) < 0))) {
        R.modify(R.slot($, "log"), ".", "⟪020198⟫ 15 ⟪020199⟫<br>");
        $.mode = "command";
        return true;
      }
      $.sp = (R.num(R.int($.sp)) - R.num(15));
      R.alias(R.slot($, "itm_ref"), R.slot($, R.str((R.str("itm") + R.str($.itmn)))));
      R.alias(R.slot($, "itmk_ref"), R.slot($, R.str((R.str("itmk") + R.str($.itmn)))));
      R.alias(R.slot($, "itme_ref"), R.slot($, R.str((R.str("itme") + R.str($.itmn)))));
      R.alias(R.slot($, "itms_ref"), R.slot($, R.str((R.str("itms") + R.str($.itmn)))));
      R.alias(R.slot($, "itmsk_ref"), R.slot($, R.str((R.str("itmsk") + R.str($.itmn)))));
      R.alias(R.slot($, "itmpara_ref"), R.slot($, R.str((R.str("itmpara") + R.str($.itmn)))));
      R.modify(R.slot($, "log"), ".", "⟪020201⟫<span class=\"yellow\">⟪020200⟫</span>——<br>");
      $.roll = R.copy(c.f.mt_rand(1, 100));
      if (R.bool((R.cmp($.roll, 20) <= 0))) {
        $.hurt = R.copy(c.f.min(50, c.f.max(0, (R.num(R.int($.hp)) - R.num(1)))));
        $.hp = (R.num(R.int($.hp)) - R.num($.hurt));
        $.rage = R.copy(c.f.min(255, R.add(R.int($.rage), 40)));
        R.modify(R.slot($,"log"),".",'<span class="clan">'+R.str(event("dudSpark",{damage:$.hurt,rage:40}))+'</span>'+"<br>");
      } else if (R.bool((R.cmp($.roll, 45) <= 0))) {
        if (R.bool(R.eq(R.int(($.pgroup ?? 0)), 0, true))) {
          c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/search.func.php")), $, true, false);
          $.safe = R.copy(c.f.get_safe_plslist(0));
          $.candidates = R.record();
          const _loop4Source = $.safe;
          _loop4: for (const _loop4Key of R.keys(_loop4Source)) {
            c.tick();
            $.sp_pls = R.copy(_loop4Source[_loop4Key]);
            if (R.bool((R.bool(!R.eq(R.int($.sp_pls), 34, true)) && R.bool(!R.eq(R.int($.sp_pls), R.int($.pls), true))))) {
              R.child(R.slot($, "candidates")).value = R.int($.sp_pls);
            }
          }
          if (R.bool(!R.bool(!R.bool($.candidates)))) {
            $.pls = R.copy(R.at($.candidates, c.f.array_rand($.candidates)));
            if (R.bool(c.f.function_exists("lost_searchmemory"))) {
              c.f.lost_searchmemory("all", R.slot($, "data"));
            }
            $.dest_nm = R.copy(c.f.htmlspecialchars((R.lookup($.plsinfo, $.pls, true) ?? (R.str("#") + R.str($.pls))), c.constant("ENT_QUOTES"), "UTF-8"));
            R.modify(R.slot($,"log"),".",'<span class="lime">'+R.str(event("dudLaunch",{destination:$.dest_nm}))+'</span>'+"<br>");
          } else {
            $.sp = R.copy(c.f.min(R.int($.msp), R.add(R.int($.sp), 80)));
            R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020205⟫</span><br>");
          }
        } else {
          $.sp = R.copy(c.f.min(R.int($.msp), R.add(R.int($.sp), 80)));
          R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020206⟫</span><br>");
        }
      } else if (R.bool((R.cmp($.roll, 70) <= 0))) {
        $.bag_slot = 0;
        _loop5: for (($.s = 1); R.bool(((R.cmp($.s, 6) <= 0))); R.increment(R.slot($, "s"), 1, true)) {
          c.tick();
          if (R.bool(!R.bool($[R.str((R.str("itms") + R.str($.s)))]))) {
            $.bag_slot = R.copy($.s);
            break _loop5;
          }
        }
        if (R.bool($.bag_slot)) {
          $[R.str((R.str("itm") + R.str($.bag_slot)))] = "⟦i02647⟧";
          $[R.str((R.str("itmk") + R.str($.bag_slot)))] = "HB";
          $[R.str((R.str("itme") + R.str($.bag_slot)))] = 250;
          $[R.str((R.str("itms") + R.str($.bag_slot)))] = 2;
          $[R.str((R.str("itmsk") + R.str($.bag_slot)))] = "";
          $[R.str((R.str("itmpara") + R.str($.bag_slot)))] = "";
          R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020207⟫</span><br>");
        } else if (R.bool(!R.bool($.itms0))) {
          $.itm0 = "⟦i02647⟧";
          $.itmk0 = "HB";
          $.itme0 = 250;
          $.itms0 = 2;
          $.itmsk0 = "";
          $.itmpara0 = "";
          R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020208⟫</span><br>");
        } else {
          $.hp = R.copy(c.f.min(R.int($.mhp), R.add(R.int($.hp), 180)));
          $.sp = R.copy(c.f.min(R.int($.msp), R.add(R.int($.sp), 180)));
          R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020209⟫</span><br>");
        }
      } else if (R.bool((R.cmp($.roll, 85) <= 0))) {
        c.f.addnews($.now, "flash_toy_glitch", $.name);
        R.modify(R.slot($, "log"), ".", "<span class=\"clan\">⟪020210⟫</span><br>");
      } else {
        if (R.bool((R.bool(!R.bool(!R.bool($.wepe))) && R.bool(!R.eq($.wepk, "WN", true))))) {
          $.wepe = R.add(R.int($.wepe), 25);
          R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020211⟫</span><br>");
        } else {
          $.money = R.add(R.int($.money), 333);
          R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020212⟫</span><br>");
        }
      }
      if (R.bool(!R.eq($.itms_ref, $.nosta))) {
        $.itms_ref = (R.num(R.int($.itms_ref)) - R.num(1));
        if (R.bool((R.cmp($.itms_ref, 0) <= 0))) {
          R.modify(R.slot($, "log"), ".", "<span class=\"grey\">⟪020213⟫</span><br>");
          $.itm_ref = R.copy(($.itmk_ref = R.copy(($.itmsk_ref = R.copy(($.itmpara_ref = ""))))));
          $.itme_ref = R.copy(($.itms_ref = 0));
        }
      }
      $.mode = "command";
      return true;
      return null;
    } finally { R.release($); }
  });
  c.declare("flash_bigroom_companion", function rule_flash_bigroom_companion(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["p"]);
    if (R.bool(!R.bool(c.f.flash_jojo_skill_active($.p)))) {
      return "";
    }
    $.c = R.copy((R.bool(c.f.is_array(R.at($.p, "clbpara"))) ? R.at($.p, "clbpara") : c.f.get_clbpara(R.at($.p, "clbpara"))));
    $.j = R.copy((R.lookup($.c, "flash_jojo", true) ?? R.dict(["state", "active", "pep", 30, "fed", 0, "tickle_uses", 0, "tickle_armed", 0])));
    $.swim = R.copy(c.f.flash_skill_has($.p, "jojo_swim"));
    $.resting = !R.eq((R.lookup($.j, "state", true) ?? ""), "active", true);
    $.pep = R.int((R.lookup($.j, "pep", true) ?? 0));
    $.fed = R.int((R.lookup($.j, "fed", true) ?? 0));
    $.nonce = R.int((R.lookup($.c, "flskill_nonce", true) ?? 0));
    $.busy = (R.bool((R.bool((R.cmp(R.int((R.lookup($.p, "hp", true) ?? 0)), 0) <= 0)) || R.bool(!R.bool(!R.bool(R.lookup($.p, "action")))))) || R.bool(!R.bool(!R.bool(R.lookup($.p, "itms0")))));
    $.img = R.copy((R.bool($.swim) ? "gamedata/ruleset/FLASH/img/jojo-chibi-swim.png" : "gamedata/ruleset/FLASH/img/jojo-chibi.png"));
    if (R.bool($.resting)) {
      $.line = "⟪020214⟫";
      $.meta = "⟪020215⟫";
    } else {
      $.lines = R.copy((R.bool($.swim) ? R.list(["⟪020216⟫", "⟪020217⟫", "⟪020218⟫"]) : R.list(["⟪020219⟫", "⟪020220⟫", "⟪020221⟫"])));
      if (R.bool(!R.bool(!R.bool(R.lookup($.c, "flash_ach660"))))) {
        R.child(R.slot($, "lines")).value = "⟪020222⟫";
      }
      if (R.bool(!R.bool(!R.bool(R.lookup($.p, "inf"))))) {
        $.line = "⟪020223⟫";
      } else if (R.bool((R.cmp((R.num(R.int(R.at($.p, "hp"))) * R.num(5)), (R.num(R.int(R.at($.p, "mhp"))) * R.num(2))) < 0))) {
        $.line = "⟪020224⟫";
      } else {
        $.seed = R.copy(c.f.abs(R.add(R.add(R.int((R.lookup($.p, "pls", true) ?? 0)), (R.num($.fed) * R.num(3))), R.int(c.f.floor(R.arithmetic($.pep, "/", 15))))));
        $.line = R.copy(R.at($.lines, R.arithmetic($.seed, "%", c.f.count($.lines))));
      }
      $.meta = (R.str((R.str((R.str((R.str((R.str((R.bool($.swim) ? "⟪020225⟫" : "⟪002612⟫")) + R.str(" ⟪020226⟫ "))) + R.str($.pep))) + R.str("/100 · ⟪001146⟫ "))) + R.str($.fed))) + R.str("/5"));
      if (R.bool($.swim)) {
        R.modify(R.slot($, "meta"), ".", (R.str((R.str((R.str(" ⟪020227⟫ ") + R.str(R.int((R.lookup($.j, "tickle_uses", true) ?? 0))))) + R.str("/2"))) + R.str((R.bool(!R.bool(!R.bool(R.lookup($.j, "tickle_armed")))) ? "⟪020228⟫" : ""))));
      }
    }
    $.actions = "";
    if (R.bool(!R.bool($.resting))) {
      if (R.bool((R.cmp($.fed, 5) < 0))) {
        _loop6: for (($.s = 1); R.bool(((R.cmp($.s, 6) <= 0))); R.increment(R.slot($, "s"), 1, true)) {
          c.tick();
          if (R.bool((R.bool(!R.bool(!R.bool(R.lookup($.p, (R.str("itms") + R.str($.s)))))) && R.bool(c.f.in_array(R.at($.p, (R.str("itmk") + R.str($.s))), R.list(["HH", "HS", "HB"]), true))))) {
            $.nm = R.copy(c.f.htmlspecialchars(R.str(R.at($.p, (R.str("itm") + R.str($.s)))), c.constant("ENT_QUOTES"), "UTF-8"));
            R.modify(R.slot($, "actions"), ".", (R.str((R.str((R.str((R.str((R.str((R.str((R.str((R.str("<button type=\"button\" class=\"cmdbutton\" data-flskill=\"flskill_feed_") + R.str($.s))) + R.str("\" data-nonce=\""))) + R.str($.nonce))) + R.str("\""))) + R.str((R.bool($.busy) ? " disabled" : "")))) + R.str(">⟪001146⟫"))) + R.str($.nm))) + R.str("</button> ")));
          }
        }
      }
      $.can_cure = (R.bool((R.bool(!R.bool($.busy)) && R.bool((R.cmp($.pep, 50) >= 0)))) && R.bool(!R.bool(!R.bool(R.lookup($.p, "inf")))));
      R.modify(R.slot($, "actions"), ".", (R.str((R.str((R.str((R.str("<button type=\"button\" class=\"cmdbutton\" data-flskill=\"flskill_cure\" data-nonce=\"") + R.str($.nonce))) + R.str("\""))) + R.str((R.bool($.can_cure) ? "" : " disabled")))) + R.str(">⟪020229⟫</button> ")));
      if (R.bool($.swim)) {
        $.can_tickle = (R.bool((R.bool((R.bool(!R.bool($.busy)) && R.bool((R.cmp($.pep, 40) >= 0)))) && R.bool((R.cmp(R.int((R.lookup($.j, "tickle_uses", true) ?? 0)), 0) > 0)))) && R.bool(!R.bool(R.lookup($.j, "tickle_armed"))));
        $.tlabel = R.copy((R.bool(!R.bool(!R.bool(R.lookup($.j, "tickle_armed")))) ? "⟪020230⟫" : "⟪020231⟫"));
        R.modify(R.slot($, "actions"), ".", (R.str((R.str((R.str((R.str((R.str((R.str("<button type=\"button\" class=\"cmdbutton\" data-flskill=\"flskill_tickle\" data-nonce=\"") + R.str($.nonce))) + R.str("\""))) + R.str((R.bool($.can_tickle) ? "" : " disabled")))) + R.str(">"))) + R.str($.tlabel))) + R.str("</button> ")));
      }
    }
    return (R.str((R.str((R.str((R.str((R.str((R.str((R.str((R.str((R.str((R.str((R.str((R.str((R.str((R.str((R.str((R.str((R.str((R.str("<div id=\"flash-jojo\" class=\"flash-jojo") + R.str((R.bool($.resting) ? " flash-jojo--missing" : "")))) + R.str("\">"))) + R.str("<button type=\"button\" id=\"flash-jojo-toggle\" class=\"flash-jojo__button\" aria-expanded=\"false\" aria-controls=\"flash-jojo-bubble\" title=\"⟪020232⟫\">"))) + R.str("<img src=\""))) + R.str($.img))) + R.str("\" alt=\"⟪009752⟫\"><span class=\"flash-jojo__name\">⟪009752⟫"))) + R.str((R.bool($.resting) ? "⟪020233⟫" : "")))) + R.str("</span></button>"))) + R.str("<div id=\"flash-jojo-bubble\" class=\"flash-jojo__bubble\" role=\"dialog\" aria-label=\"⟪020234⟫\" hidden>"))) + R.str("<button type=\"button\" class=\"flash-jojo__close\" aria-label=\"⟪019235⟫\">×</button>"))) + R.str("<p class=\"flash-jojo__line\">"))) + R.str(c.f.htmlspecialchars($.line, c.constant("ENT_QUOTES"), "UTF-8")))) + R.str("</p>"))) + R.str("<p class=\"flash-jojo__meta\">"))) + R.str(c.f.htmlspecialchars($.meta, c.constant("ENT_QUOTES"), "UTF-8")))) + R.str("</p>"))) + R.str((R.bool(!R.eq($.actions, "", true)) ? (R.str((R.str("<div style=\"margin-top:6px;display:flex;flex-wrap:wrap;gap:4px\">") + R.str($.actions))) + R.str("</div>")) : "")))) + R.str("</div></div>"));
    return null;
  });
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  return 1;
}
