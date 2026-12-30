// BUFFALO · include/game/item.xharmer_mod.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  c.declare("xmod_has_sk", function rule_xmod_has_sk(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["sk_str","flag"]);
    return !R.eq(c.f.strpos(R.str($.sk_str), $.flag), false, true);
    return null;
  });
  c.declare("xmod_add_sk", function rule_xmod_add_sk(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["sk_str","flag"], [0]);
    try {
      $.sk_str = R.str($.sk_str);
      if (R.bool(R.eq(c.f.strpos($.sk_str, $.flag), false, true))) {
        R.modify(R.slot($, "sk_str"), ".", $.flag);
      }
      return null;
    } finally { R.release($); }
  });
  c.declare("xmod_del_sk", function rule_xmod_del_sk(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["sk_str","flag"], [0]);
    try {
      $.sk_str = R.copy(c.f.str_replace($.flag, "", R.str($.sk_str)));
      return null;
    } finally { R.release($); }
  });
  c.declare("xmod_add_inf", function rule_xmod_add_inf(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["inf_str","inj"], [0]);
    try {
      $.inf_str = R.str($.inf_str);
      if (R.bool(R.eq(c.f.strpos($.inf_str, $.inj), false, true))) {
        R.modify(R.slot($, "inf_str"), ".", $.inj);
      }
      return null;
    } finally { R.release($); }
  });
  c.declare("xmod_mark_modified", function rule_xmod_mark_modified(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["name_str","sk_str","strip_elite","prefix"], [0,1]);
    if (_args.length <= 2) $.strip_elite = true;
    if (_args.length <= 3) $.prefix = "";
    try {
      if (R.bool($.strip_elite)) {
        $.sk_str = R.copy(c.f.str_replace("Z", "", R.str($.sk_str)));
      }
      if (R.bool(R.eq(c.f.strpos(R.str($.sk_str), "🔰"), false, true))) {
        R.modify(R.slot($, "sk_str"), ".", "🔰");
      }
      if (R.bool(R.eq(c.objects.position(R.str($.name_str), "fairyWings"), 0, true))) {
        return null;
      }
      if (R.bool(!R.eq($.prefix, "", true))) {
        if (R.bool((R.bool(R.eq(c.f.strpos(R.str($.name_str), $.prefix), false, true)) && R.bool((R.cmp(c.objects.width((R.str($.prefix) + R.str($.name_str))), 30) <= 0))))) {
          $.name_str = (R.str($.prefix) + R.str($.name_str));
        }
      } else {
        if (R.bool((R.bool(R.eq(c.objects.position(R.str($.name_str), "modified"), false, true)) && R.bool((R.cmp(c.objects.width(R.str($.name_str)), 28) <= 0))))) {
          R.modify(R.slot($, "name_str"), ".", "⟦m00005⟧");
        }
      }
      return null;
    } finally { R.release($); }
  });
  c.declare("xmod_append_lore", function rule_xmod_append_lore(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["para_arr","line"], [0]);
    try {
      if (R.bool(!R.bool(c.f.is_array($.para_arr)))) {
        $.para_arr = R.copy(c.f.get_itmpara($.para_arr));
      }
      if (R.bool(!R.bool(R.lookup($.para_arr, "lore")))) {
        R.child(R.slot($, "para_arr"), "lore").value = R.copy($.line);
      } else if (R.bool(R.eq(c.f.strpos(R.at($.para_arr, "lore"), $.line), false, true))) {
        R.modify(R.child(R.slot($, "para_arr"), "lore"), ".", (R.str("\r") + R.str($.line)));
      }
      return null;
    } finally { R.release($); }
  });
  c.declare("xmod_is_item_name", function rule_xmod_is_item_name(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["itm"]);
    return c.f.in_array($.itm, R.list(["⟦i02022⟧", "⟦i02023⟧", "⟦i02024⟧", "⟦i02025⟧", "⟦i02026⟧", "⟦i02027⟧", "⟦i02028⟧", "⟦i02029⟧", "⟦i01543⟧"]), true);
    return null;
  });
  c.declare("xmod_club21_reject", function rule_xmod_club21_reject(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["itm"]);
    try {
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      R.modify(R.slot($, "log"), ".", "<span class=\"yellow\">⟪022190⟫</span><br>");
      R.modify(R.slot($, "log"), ".", "<span class=\"glitchb\">\n\t⟪022256⟫<br>\n\t⟪022257⟫<br>\n\t⟪022258⟫<br>\n\t⟪022259⟫<br></span><br>");
      R.modify(R.slot($, "log"), ".", ("<span class=\"yellow\">⟪022260⟫<span class=\"tmagenta\">" + R.str($.itm) + "</span>⟪022261⟫</span><br>"));
      return null;
    } finally { R.release($); }
  });
  c.declare("xmod_has_valid_weapon", function rule_xmod_has_valid_weapon(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data"]);
    try {
      R.alias(R.slot($, "nowep"), R.slot(c.globals, "nowep"));
      R.alias(R.slot($, "nosta"), R.slot(c.globals, "nosta"));
      $.wep = R.copy((R.bool((R.lookup($.data, "wep") != null)) ? R.at($.data, "wep") : ""));
      $.wepk = R.copy((R.bool((R.lookup($.data, "wepk") != null)) ? R.at($.data, "wepk") : ""));
      $.wepe = R.copy((R.bool((R.lookup($.data, "wepe") != null)) ? R.int(R.at($.data, "wepe")) : 0));
      $.weps = R.copy((R.bool((R.lookup($.data, "weps") != null)) ? R.at($.data, "weps") : 0));
      if (R.bool((R.bool((R.bool((R.bool(!R.bool($.wep)) || R.bool(R.eq($.wep, $.nowep, true)))) || R.bool(R.eq($.wepk, "WN", true)))) || R.bool(!R.eq(c.f.strpos($.wepk, "W"), 0, true))))) {
        return false;
      }
      if (R.bool((R.bool(!R.bool($.weps)) && R.bool(!R.eq($.weps, $.nosta, true))))) {
        return false;
      }
      if (R.bool((R.bool((R.bool((R.bool((R.cmp($.wepe, 0) <= 0)) && R.bool(!R.eq(c.f.strpos($.wepk, "WG"), 0, true)))) && R.bool(!R.eq(c.f.strpos($.wepk, "WJ"), 0, true)))) && R.bool(!R.eq(c.f.strpos($.wepk, "WB"), 0, true))))) {
        return false;
      }
      return true;
      return null;
    } finally { R.release($); }
  });
  c.declare("xmod_check_weapon_common", function rule_xmod_check_weapon_common(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data"]);
    try {
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      if (R.bool(!R.bool(c.f.xmod_has_valid_weapon($.data)))) {
        R.modify(R.slot($, "log"), ".", "⟪022262⟫<br>");
        return false;
      }
      if (R.bool(!R.eq(c.f.strpos(R.str(R.at($.data, "wepsk")), "j"), false, true))) {
        R.modify(R.slot($, "log"), ".", "⟪022263⟫<br>");
        return false;
      }
      if (R.bool(R.eq(R.at($.data, "wepk"), "WFq", true))) {
        R.modify(R.slot($, "log"), ".", "⟪022264⟫<br>");
        return false;
      }
      return true;
      return null;
    } finally { R.release($); }
  });
  c.declare("xmod_has_valid_armor", function rule_xmod_has_valid_armor(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data","slot"]);
    try {
      R.alias(R.slot($, "noarb"), R.slot(c.globals, "noarb"));
      R.alias(R.slot($, "nosta"), R.slot(c.globals, "nosta"));
      $.allowed = R.dict(["arb", "DB", "arh", "DH", "ara", "DA", "arf", "DF"]);
      if (R.bool(!R.bool((R.lookup($.allowed, $.slot) != null)))) {
        return false;
      }
      $.nm = R.copy((R.bool((R.lookup($.data, $.slot) != null)) ? R.at($.data, $.slot) : ""));
      $.kd = R.copy((R.bool((R.lookup($.data, (R.str($.slot) + R.str("k"))) != null)) ? R.at($.data, (R.str($.slot) + R.str("k"))) : ""));
      $.st = R.copy((R.bool((R.lookup($.data, (R.str($.slot) + R.str("s"))) != null)) ? R.at($.data, (R.str($.slot) + R.str("s"))) : 0));
      $.sk = R.copy((R.bool((R.lookup($.data, (R.str($.slot) + R.str("sk"))) != null)) ? R.at($.data, (R.str($.slot) + R.str("sk"))) : ""));
      if (R.bool((R.bool(!R.bool($.nm)) || R.bool((R.bool(!R.bool($.st)) && R.bool(!R.eq($.st, $.nosta, true))))))) {
        return false;
      }
      if (R.bool((R.bool(R.eq($.slot, "arb", true)) && R.bool((R.bool(R.eq($.nm, $.noarb, true)) || R.bool(R.eq($.kd, "DN", true))))))) {
        return false;
      }
      if (R.bool((R.bool(!R.eq(c.f.strpos($.kd, "D"), 0, true)) || R.bool(R.eq($.kd, "DN", true))))) {
        return false;
      }
      if (R.bool(!R.eq(c.f.strpos($.sk, "^"), false, true))) {
        return false;
      }
      return true;
      return null;
    } finally { R.release($); }
  });
  c.declare("xmod_slot_label", function rule_xmod_slot_label(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["slot"]);
    $.map = R.dict(["arb", "⟦i02673⟧", "arh", "⟦i02674⟧", "ara", "⟦i02675⟧", "arf", "⟦i02676⟧"]);
    return (R.bool((R.lookup($.map, $.slot) != null)) ? R.at($.map, $.slot) : $.slot);
    return null;
  });
  c.declare("xmod_is_valid_sacrifice", function rule_xmod_is_valid_sacrifice(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data","slot","exclude_slot"]);
    try {
      R.alias(R.slot($, "nosta"), R.slot(c.globals, "nosta"));
      if (R.bool((R.bool((R.bool((R.cmp($.slot, 1) < 0)) || R.bool((R.cmp($.slot, 6) > 0)))) || R.bool(R.eq($.slot, R.int($.exclude_slot), true))))) {
        return false;
      }
      $.nm = R.copy((R.bool((R.lookup($.data, (R.str("itm") + R.str($.slot))) != null)) ? R.at($.data, (R.str("itm") + R.str($.slot))) : ""));
      $.kd = R.copy((R.bool((R.lookup($.data, (R.str("itmk") + R.str($.slot))) != null)) ? R.at($.data, (R.str("itmk") + R.str($.slot))) : ""));
      $.ef = R.copy((R.bool((R.lookup($.data, (R.str("itme") + R.str($.slot))) != null)) ? R.int(R.at($.data, (R.str("itme") + R.str($.slot)))) : 0));
      $.st = R.copy((R.bool((R.lookup($.data, (R.str("itms") + R.str($.slot))) != null)) ? R.at($.data, (R.str("itms") + R.str($.slot))) : 0));
      $.sk = R.copy((R.bool((R.lookup($.data, (R.str("itmsk") + R.str($.slot))) != null)) ? R.at($.data, (R.str("itmsk") + R.str($.slot))) : ""));
      if (R.bool((R.bool((R.bool(!R.bool($.nm)) || R.bool((R.bool(!R.bool($.st)) && R.bool(!R.eq($.st, $.nosta, true)))))) || R.bool((R.cmp($.ef, 0) <= 0))))) {
        return false;
      }
      if (R.bool((R.bool((R.bool((R.bool((R.bool(!R.eq(c.f.strpos($.kd, "W"), 0, true)) && R.bool(!R.eq(c.f.strpos($.kd, "D"), 0, true)))) || R.bool(R.eq($.kd, "WN", true)))) || R.bool(R.eq($.kd, "DN", true)))) || R.bool(R.eq($.kd, "WFq", true))))) {
        return false;
      }
      if (R.bool((R.bool(!R.eq(c.f.strpos($.sk, "^"), false, true)) || R.bool(!R.eq(c.f.strpos($.sk, "V"), false, true))))) {
        return false;
      }
      $.para = R.copy(c.f.get_itmpara((R.bool((R.lookup($.data, (R.str("itmpara") + R.str($.slot))) != null)) ? R.at($.data, (R.str("itmpara") + R.str($.slot))) : "")));
      if (R.bool((R.bool((R.bool(!R.bool(!R.bool(R.lookup($.para, "IsQuestItem")))) || R.bool(!R.bool(!R.bool(R.lookup($.para, "QuestID")))))) || R.bool(!R.bool(!R.bool(R.lookup($.para, "fcg_phantom"))))))) {
        return false;
      }
      return true;
      return null;
    } finally { R.release($); }
  });
  c.declare("xmod_apply_cursed_skill", function rule_xmod_apply_cursed_skill(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data"], [0]);
    try {
      if (R.bool((R.bool(c.f.function_exists("check_skill_unlock")) && R.bool(c.f.function_exists("getclubskill"))))) {
        if (R.bool(c.f.check_skill_unlock("inf_cursed", $.data))) {
          c.f.getclubskill("inf_cursed", R.child(R.slot($, "data"), "clbpara"));
        }
      }
      return null;
    } finally { R.release($); }
  });
  c.declare("xmod_trigger_dialogue", function rule_xmod_trigger_dialogue(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data","dlg_id"], [0]);
    try {
      R.child(R.slot($, "data"), "clbpara").value = R.copy(c.f.get_clbpara(R.at($.data, "clbpara")));
      if (R.bool((R.bool(!R.bool(R.lookup(R.lookup($.data, "clbpara", true), "dialogue"))) && R.bool(!R.bool(R.lookup(R.lookup($.data, "clbpara", true), "noskip_dialogue")))))) {
        R.child(R.child(R.slot($, "data"), "clbpara"), "dialogue").value = R.copy($.dlg_id);
      }
      return null;
    } finally { R.release($); }
  });
  c.declare("xmod_build_menu", function rule_xmod_build_menu(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["itmn","prompt","options"]);
    $.html = (R.str((R.str((R.str((R.str((R.str((R.str((R.str((R.str("<input type=\"hidden\" name=\"mode\" value=\"item\">") + R.str("<input type=\"hidden\" name=\"usemode\" value=\"xharmer_mod\">"))) + R.str("<input type=\"hidden\" name=\"itmp\" value=\""))) + R.str(R.int($.itmn)))) + R.str("\">"))) + R.str($.prompt))) + R.str("<br>"))) + R.str("<input type=\"radio\" name=\"command\" id=\"menu\" value=\"menu\" checked>"))) + R.str("<a onclick=sl(\"menu\"); href=\"javascript:void(0);\">⟪000046⟫</a><br><br>"));
    const _loop1Source = $.options;
    _loop1: for (const _loop1Key of R.keys(_loop1Source)) {
      c.tick();
      $.val = _loop1Key;
      $.label = R.copy(_loop1Source[_loop1Key]);
      $.id = R.copy(c.f.htmlspecialchars($.val, c.constant("ENT_QUOTES"), "UTF-8"));
      R.modify(R.slot($, "html"), ".", (R.str((R.str((R.str((R.str((R.str((R.str((R.str((R.str((R.str("<input type=\"radio\" name=\"command\" id=\"") + R.str($.id))) + R.str("\" value=\""))) + R.str($.id))) + R.str("\">"))) + R.str("<a onclick=sl(\""))) + R.str($.id))) + R.str("\"); href=\"javascript:void(0);\">"))) + R.str($.label))) + R.str("</a><br>")));
    }
    R.modify(R.slot($, "html"), ".", "<br><input type=\"button\" class=\"cmdbutton\" onclick=\"postCmd('gamecmd','command.php');\" value=\"⟪011508⟫\">");
    return $.html;
    return null;
  });
  c.declare("xmod_consume_mod_item", function rule_xmod_consume_mod_item(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data","itmn","used_name","target_name"], [0]);
    try {
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      R.alias(R.slot($, "nosta"), R.slot(c.globals, "nosta"));
      R.alias(R.slot($, "now"), R.slot(c.globals, "now"));
      R.alias(R.slot($, "itms"), R.child(R.slot($, "data"), (R.str("itms") + R.str($.itmn))));
      R.alias(R.slot($, "itm"), R.child(R.slot($, "data"), (R.str("itm") + R.str($.itmn))));
      R.alias(R.slot($, "itmk"), R.child(R.slot($, "data"), (R.str("itmk") + R.str($.itmn))));
      R.alias(R.slot($, "itme"), R.child(R.slot($, "data"), (R.str("itme") + R.str($.itmn))));
      R.alias(R.slot($, "itmsk"), R.child(R.slot($, "data"), (R.str("itmsk") + R.str($.itmn))));
      R.alias(R.slot($, "itmpara"), R.child(R.slot($, "data"), (R.str("itmpara") + R.str($.itmn))));
      if (R.bool(c.f.function_exists("addnews"))) {
        c.f.addnews($.now, "newwep", R.at($.data, "name"), $.used_name, $.target_name, (R.bool((R.lookup($.data, "nick") != null)) ? R.at($.data, "nick") : 0));
      }
      if (R.bool(!R.eq($.itms, $.nosta, true))) {
        R.increment(R.slot($, "itms"), -1, true);
        if (R.bool((R.cmp($.itms, 0) <= 0))) {
          R.modify(R.slot($, "log"), ".", ("<span class=\"red\">" + R.str($.used_name) + "</span>⟪021479⟫<br>"));
          $.itm = R.copy(($.itmk = R.copy(($.itmsk = R.copy(($.itmpara = ""))))));
          $.itme = R.copy(($.itms = 0));
        }
      }
      if (R.bool((R.bool((R.bool(R.eq(R.int($.itmn), 0, true)) && R.bool(R.eq(R.int(R.at($.data, "club")), 24, true)))) && R.bool(c.f.function_exists("club24_item_signature"))))) {
        if (R.bool(!R.bool(!R.bool(R.lookup($.data, "itms0"))))) {
          R.child(R.child(R.slot($, "data"), "clbpara"), "c24_pickup").value = R.copy(c.f.club24_item_signature($.data));
        } else {
          R.remove(R.at($.data, "clbpara"), "c24_pickup");
        }
      }
      if (R.bool(c.f.function_exists("ai93_trigger"))) {
        c.f.ai93_trigger(2, $.data);
      }
      return null;
    } finally { R.release($); }
  });
  c.declare("item_xharmer_mod", function rule_item_xharmer_mod(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["itmn","data"], [1]);
    try {
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      R.alias(R.slot($, "cmd"), R.slot(c.globals, "cmd"));
      R.alias(R.slot($, "nosta"), R.slot(c.globals, "nosta"));
      R.alias(R.slot($, "now"), R.slot(c.globals, "now"));
      R.alias(R.slot($, "itemspkinfo"), R.slot(c.globals, "itemspkinfo"));
      R.extract($, $.data, c.constant("EXTR_REFS"));
      R.alias(R.slot($, "itm"), R.slot($, R.str((R.str("itm") + R.str($.itmn)))));
      R.alias(R.slot($, "itmk"), R.slot($, R.str((R.str("itmk") + R.str($.itmn)))));
      R.alias(R.slot($, "itme"), R.slot($, R.str((R.str("itme") + R.str($.itmn)))));
      R.alias(R.slot($, "itms"), R.slot($, R.str((R.str("itms") + R.str($.itmn)))));
      R.alias(R.slot($, "itmsk"), R.slot($, R.str((R.str("itmsk") + R.str($.itmn)))));
      if (R.bool(!R.bool(c.f.xmod_is_item_name($.itm)))) {
        return false;
      }
      if (R.bool(R.eq($.club, 21))) {
        c.f.xmod_club21_reject($.itm);
        return true;
      }
      if (R.bool(R.eq($.itm, "⟦i02022⟧", true))) {
        if (R.bool(!R.bool(c.f.xmod_check_weapon_common($.data)))) {
          return true;
        }
        $.wpara = R.copy(c.f.get_itmpara($.weppara));
        if (R.bool(!R.bool(!R.bool(R.lookup($.wpara, "x_fed"))))) {
          R.modify(R.slot($, "log"), ".", ("⟪001792⟫<span class=\"yellow\">" + R.str($.wep) + "</span>⟪022265⟫<br>"));
          return true;
        }
        if (R.bool((R.bool((R.cmp($.hp, 150) < 0)) || R.bool((R.cmp($.sp, 150) < 0))))) {
          R.modify(R.slot($, "log"), ".", "⟪022266⟫150⟪022267⟫<br>");
          return true;
        }
        $.opts = R.record();
        _loop2: for (($.i = 1); R.bool(((R.cmp($.i, 6) <= 0))); R.increment(R.slot($, "i"), 1, true)) {
          c.tick();
          if (R.bool(c.f.xmod_is_valid_sacrifice($.data, $.i, $.itmn))) {
            $.s_nm = R.copy(c.f.htmlspecialchars($[R.str((R.str("itm") + R.str($.i)))], c.constant("ENT_QUOTES"), "UTF-8"));
            R.child(R.slot($, "opts"), (R.str("xm_") + R.str($.i))).value = ("⟪022268⟫[" + R.str($.i) + "]：" + R.str($.s_nm) + "⟪013075⟫:" + R.str($[R.str((R.str("itme") + R.str($.i)))]) + " / ⟪013076⟫:" + R.str($[R.str((R.str("itms") + R.str($.i)))]) + "）");
          }
        }
        if (R.bool(!R.bool($.opts))) {
          R.modify(R.slot($, "log"), ".", "⟪022269⟫<br>");
          return true;
        }
        R.modify(R.slot($, "log"), ".", (R.str("<span class=\"tmagenta\">⟪022270⟫</span><br>") + R.str("<span class=\"grey\">⟪022271⟫</span><br>")));
        $.cmd = R.copy(c.f.xmod_build_menu($.itmn, (R.str((R.str("⟪022272⟫<span class=\"yellow\">") + R.str(c.f.htmlspecialchars($.wep, c.constant("ENT_QUOTES"), "UTF-8")))) + R.str("</span>⟪022273⟫50%⟪022274⟫")), $.opts));
        return true;
      }
      if (R.bool(R.eq($.itm, "⟦i02023⟧", true))) {
        if (R.bool(!R.bool(c.f.xmod_check_weapon_common($.data)))) {
          return true;
        }
        if (R.bool(!R.bool(c.f.preg_match("/^W[PKGCJB]/", $.wepk)))) {
          R.modify(R.slot($, "log"), ".", "<span class=\"tmagenta\">⟪022275⟫</span><br>");
          return true;
        }
        if (R.bool((R.cmp($.sp, 120) < 0))) {
          R.modify(R.slot($, "log"), ".", "⟪022276⟫120⟪022277⟫<br>");
          return true;
        }
        $.wpara = R.copy(c.f.get_itmpara($.weppara));
        $.rivets = R.copy((R.bool((R.lookup($.wpara, "x_rivets") != null)) ? R.add(R.int(R.at($.wpara, "x_rivets")), 1) : 1));
        R.child(R.slot($, "wpara"), "x_rivets").value = R.copy($.rivets);
        $.base_eff = R.copy(c.f.max(1, R.int($.itme)));
        $.is_gun = (R.bool(R.eq(c.f.strpos($.wepk, "WG"), 0, true)) || R.bool(R.eq(c.f.strpos($.wepk, "WJ"), 0, true)));
        $.eff_gain = R.copy((R.bool($.is_gun) ? R.int(c.f.round((R.num($.base_eff) * R.num(1.5)))) : $.base_eff));
        R.modify(R.slot($, "wepe"), "+", $.eff_gain);
        $.sk_msg = "";
        if (R.bool(!R.bool(c.f.xmod_has_sk($.wepsk, "N")))) {
          c.f.xmod_add_sk(R.slot($, "wepsk"), "N");
          $.sk_msg = ("⟪022278⟫<span class=\"yellow\">【" + R.str(R.at($.itemspkinfo, "N")) + "】</span>⟪022279⟫");
        } else if (R.bool(!R.bool(c.f.xmod_has_sk($.wepsk, "n")))) {
          c.f.xmod_add_sk(R.slot($, "wepsk"), "n");
          $.sk_msg = ("⟪022280⟫<span class=\"yellow\">【" + R.str(R.at($.itemspkinfo, "n")) + "】</span>⟪022281⟫");
        }
        $.cur_pct = R.copy((R.bool((R.lookup($.wpara, "AddDamagePercentage") != null)) ? R.int(R.at($.wpara, "AddDamagePercentage")) : 0));
        $.pct_msg = "";
        if (R.bool((R.cmp($.cur_pct, 24) < 0))) {
          $.add_pct = R.copy(c.f.min(8, (R.num(24) - R.num($.cur_pct))));
          R.child(R.slot($, "wpara"), "AddDamagePercentage").value = R.add($.cur_pct, $.add_pct);
          $.pct_msg = ("⟪022282⟫<span class=\"yellow\">" + R.str(R.at($.wpara, "AddDamagePercentage")) + "%</span>⟪025704⟫");
        }
        $.old_wep = R.copy($.wep);
        c.f.xmod_mark_modified(R.slot($, "wep"), R.slot($, "wepsk"), true);
        c.f.xmod_append_lore(R.slot($, "wpara"), "⟪022283⟫");
        $.weppara = R.copy($.wpara);
        $.sp = R.copy(c.f.max(0, (R.num($.sp) - R.num(120))));
        c.f.xmod_add_inf(R.slot($, "inf"), "a");
        $.wear_msg = "";
        if (R.bool((R.bool((R.bool(!R.eq($.weps, $.nosta, true)) && R.bool(!R.bool($.is_gun)))) && R.bool(!R.eq(c.f.strpos($.wepk, "WB"), 0, true))))) {
          $.new_weps = R.copy(c.f.max(1, R.int(c.f.floor((R.num(R.int($.weps)) * R.num(0.85))))));
          if (R.bool((R.cmp($.new_weps, R.int($.weps)) < 0))) {
            $.weps = R.copy($.new_weps);
            $.wear_msg = ("⟪022284⟫<span class=\"red\">" + R.str($.weps) + "</span>⟪001768⟫");
          }
        }
        R.modify(R.slot($, "log"), ".", (R.str((R.str(("⟪022285⟫<span class=\"yellow\">" + R.str($.rivets) + "</span><span class=\"tmagenta\">⟪026053⟫</span>⟪022287⟫<span class=\"yellow\">" + R.str($.old_wep) + "</span>⟪025704⟫<br>")) + R.str(("<span class=\"yellow\">" + R.str($.wep) + "</span>⟪022288⟫<span class=\"yellow\">" + R.str($.eff_gain) + "</span>⟪022289⟫<span class=\"yellow\">" + R.str($.wepe) + "</span>⟪026051⟫⟪025704⟫" + R.str($.sk_msg) + R.str($.pct_msg) + "<br>")))) + R.str((R.str($.wear_msg) + "⟪022290⟫<span class=\"red\">120</span>⟪010349⟫<br>"))));
        if (R.bool((R.cmp($.rivets, 3) >= 0))) {
          $.recoil_obbs = R.copy(c.f.min(90, (R.num(15) * R.num((R.num($.rivets) - R.num(2))))));
          if (R.bool((R.cmp(c.f.rand(1, 100), $.recoil_obbs) <= 0))) {
            $.recoil_dmg = R.copy(c.f.max(1, R.int(c.f.floor((R.num($.hp) * R.num(0.45))))));
            $.hp = R.copy(c.f.max(1, (R.num($.hp) - R.num($.recoil_dmg))));
            c.f.xmod_add_inf(R.slot($, "inf"), "b");
            R.modify(R.slot($, "log"), ".", ("<span class=\"red\">⟪022291⟫ " + R.str($.recoil_dmg) + " ⟪022292⟫</span><br>"));
          } else {
            R.modify(R.slot($, "log"), ".", "<span class=\"grey\">⟪022293⟫</span><br>");
          }
        }
        if (R.bool(c.f.function_exists("addnews"))) {
          c.f.addnews($.now, "newwep", $.name, $.itm, $.wep, (R.bool(($.nick != null)) ? $.nick : 0));
        }
        if (R.bool(!R.eq($.itms, $.nosta, true))) {
          R.increment(R.slot($, "itms"), -1, true);
        }
        return true;
      }
      if (R.bool(R.eq($.itm, "⟦i02024⟧", true))) {
        if (R.bool(!R.bool(c.f.xmod_check_weapon_common($.data)))) {
          return true;
        }
        if (R.bool(!R.bool(c.f.preg_match("/^W[FDGC]/", $.wepk)))) {
          R.modify(R.slot($, "log"), ".", "<span class=\"tmagenta\">⟪022294⟫</span><br>");
          return true;
        }
        $.wpara = R.copy(c.f.get_itmpara($.weppara));
        if (R.bool(!R.bool(!R.bool(R.lookup($.wpara, "x_arc"))))) {
          R.modify(R.slot($, "log"), ".", ("⟪001792⟫<span class=\"yellow\">" + R.str($.wep) + "</span>⟪022295⟫<br>"));
          return true;
        }
        if (R.bool((R.cmp($.sp, 280) < 0))) {
          R.modify(R.slot($, "log"), ".", "⟪022296⟫280⟪022297⟫<br>");
          return true;
        }
        $.had_fire_elec = (R.bool((R.bool(c.f.xmod_has_sk($.wepsk, "e")) || R.bool(c.f.xmod_has_sk($.wepsk, "u")))) || R.bool(c.f.xmod_has_sk($.wepsk, "f")));
        $.had_ice = (R.bool(c.f.xmod_has_sk($.wepsk, "i")) || R.bool(c.f.xmod_has_sk($.wepsk, "k")));
        $.had_silencer = R.copy(c.f.xmod_has_sk($.wepsk, "S"));
        R.modify(R.slot($, "wepe"), "+", 420);
        R.child(R.slot($, "wpara"), "AddDamageRaw").value = R.add((R.bool((R.lookup($.wpara, "AddDamageRaw") != null)) ? R.int(R.at($.wpara, "AddDamageRaw")) : 0), 220);
        R.child(R.slot($, "wpara"), "x_arc").value = 1;
        c.f.xmod_add_sk(R.slot($, "wepsk"), "y");
        c.f.xmod_add_sk(R.slot($, "wepsk"), "e");
        $.extra_sk = R.list([R.copy(R.at($.itemspkinfo, "y")), R.copy(R.at($.itemspkinfo, "e"))]);
        if (R.bool((R.bool($.had_fire_elec) && R.bool(!R.bool(c.f.xmod_has_sk($.wepsk, "f")))))) {
          c.f.xmod_add_sk(R.slot($, "wepsk"), "f");
          R.child(R.slot($, "extra_sk")).value = R.copy(R.at($.itemspkinfo, "f"));
        } else if (R.bool($.had_fire_elec)) {
          R.child(R.slot($, "extra_sk")).value = R.copy(R.at($.itemspkinfo, "f"));
        }
        if (R.bool((R.bool($.had_ice) && R.bool(!R.bool(c.f.xmod_has_sk($.wepsk, "k")))))) {
          c.f.xmod_add_sk(R.slot($, "wepsk"), "k");
          R.child(R.slot($, "extra_sk")).value = R.copy(R.at($.itemspkinfo, "k"));
        }
        if (R.bool($.had_silencer)) {
          c.f.xmod_del_sk(R.slot($, "wepsk"), "S");
        }
        $.old_wep = R.copy($.wep);
        c.f.xmod_mark_modified(R.slot($, "wep"), R.slot($, "wepsk"), true);
        c.f.xmod_append_lore(R.slot($, "wpara"), "⟪022298⟫");
        $.weppara = R.copy($.wpara);
        $.sp = R.copy(c.f.max(0, (R.num($.sp) - R.num(280))));
        c.f.xmod_add_inf(R.slot($, "inf"), "e");
        c.f.xmod_add_inf(R.slot($, "inf"), "u");
        R.modify(R.slot($, "log"), ".", (R.str((R.str((R.str((R.str(("<span class=\"tmagenta\">⟪022299⟫" + R.str($.old_wep) + "⟪022300⟫</span><br>")) + R.str("<span class=\"grey\">⟪022301⟫</span><br>"))) + R.str(("<span class=\"yellow\">" + R.str($.wep) + "</span>⟪022288⟫<span class=\"yellow\">420</span>⟪022289⟫<span class=\"yellow\">" + R.str($.wepe) + "</span>⟪022302⟫<span class=\"yellow\">220</span>⟪022303⟫<span class=\"yellow\">【")))) + R.str(c.f.implode(" / ", c.f.array_unique($.extra_sk))))) + R.str("】</span>⟪022281⟫<br>")));
        if (R.bool($.had_silencer)) {
          R.modify(R.slot($, "log"), ".", "<span class=\"red\">⟪022304⟫</span><br>");
        }
        R.modify(R.slot($, "log"), ".", "⟪022307⟫<span class=\"red\">280</span>⟪022305⟫<span class=\"yellow\">⟪001581⟫</span>⟪001951⟫<span class=\"red\">⟪003504⟫</span>⟪022306⟫<br>");
        if (R.bool(c.f.function_exists("addnews"))) {
          c.f.addnews($.now, "newwep", $.name, $.itm, $.wep, (R.bool(($.nick != null)) ? $.nick : 0));
        }
        if (R.bool(!R.eq($.itms, $.nosta, true))) {
          R.increment(R.slot($, "itms"), -1, true);
        }
        return true;
      }
      if (R.bool(R.eq($.itm, "⟦i02025⟧", true))) {
        if (R.bool(!R.bool(c.f.xmod_check_weapon_common($.data)))) {
          return true;
        }
        if (R.bool((R.bool(R.eq($.weps, $.nosta, true)) || R.bool((R.cmp(R.int($.weps), 0) <= 0))))) {
          R.modify(R.slot($, "log"), ".", "⟪022308⟫<br>");
          return true;
        }
        if (R.bool((R.cmp(R.int($.wepe), 0) <= 0))) {
          R.modify(R.slot($, "log"), ".", "⟪022309⟫<br>");
          return true;
        }
        $.wpara = R.copy(c.f.get_itmpara($.weppara));
        if (R.bool(!R.bool(!R.bool(R.lookup($.wpara, "x_temper"))))) {
          R.modify(R.slot($, "log"), ".", ("⟪001792⟫<span class=\"yellow\">" + R.str($.wep) + "</span>⟪022310⟫<br>"));
          return true;
        }
        $.opts = R.dict([
          "xm_burn", "⟪022311⟫80%⟪022312⟫12⟪022313⟫1.75⟪006226⟫+900⟪006249⟫+280⟪022314⟫≥10⟪022315⟫250⟪001280⟫/200⟪011909⟫",
          "xm_eternal", "⟪022316⟫20%⟪022317⟫150⟪022318⟫≥300⟪006276⟫≥300⟪022319⟫1⟪022320⟫0⟪022321⟫"
        ]);
        R.modify(R.slot($, "log"), ".", (R.str("<span class=\"tmagenta\">⟪022322⟫</span><br>") + R.str("<span class=\"grey\">⟪006244⟫</span><br>")));
        $.cmd = R.copy(c.f.xmod_build_menu($.itmn, (R.str((R.str("⟪022323⟫<span class=\"yellow\">") + R.str(c.f.htmlspecialchars($.wep, c.constant("ENT_QUOTES"), "UTF-8")))) + R.str(("</span>⟪013075⟫:" + R.str($.wepe) + " / ⟪013076⟫:" + R.str($.weps) + "⟪022324⟫"))), $.opts));
        return true;
      }
      if (R.bool(R.eq($.itm, "⟦i02026⟧", true))) {
        if (R.bool((R.cmp($.hp, 200) <= 0))) {
          R.modify(R.slot($, "log"), ".", "⟪022325⟫201⟪022326⟫<br>");
          return true;
        }
        $.opts = R.record();
        const _loop3Source = R.list(["arb", "arh", "ara", "arf"]);
        _loop3: for (const _loop3Key of R.keys(_loop3Source)) {
          c.tick();
          $.slot = R.copy(_loop3Source[_loop3Key]);
          if (R.bool(!R.bool(c.f.xmod_has_valid_armor($.data, $.slot)))) {
            continue _loop3;
          }
          $.apara = R.copy(c.f.get_itmpara($[R.str((R.str($.slot) + R.str("para")))]));
          if (R.bool(!R.bool(!R.bool(R.lookup($.apara, "x_liner"))))) {
            continue _loop3;
          }
          $.s_nm = R.copy(c.f.htmlspecialchars($[R.str($.slot)], c.constant("ENT_QUOTES"), "UTF-8"));
          R.child(R.slot($, "opts"), (R.str("xm_") + R.str($.slot))).value = (R.str(c.f.xmod_slot_label($.slot)) + R.str(("：" + R.str($.s_nm) + "⟪013075⟫:" + R.str($[R.str((R.str($.slot) + R.str("e")))]) + " / ⟪013076⟫:" + R.str($[R.str((R.str($.slot) + R.str("s")))]) + "）")));
        }
        if (R.bool(!R.bool($.opts))) {
          R.modify(R.slot($, "log"), ".", "⟪022327⟫<br>");
          return true;
        }
        R.modify(R.slot($, "log"), ".", (R.str("<span class=\"tmagenta\">⟪022328⟫</span><br>") + R.str("<span class=\"grey\">⟪022329⟫</span><br>")));
        $.cmd = R.copy(c.f.xmod_build_menu($.itmn, "⟪022330⟫+550⟪022331⟫/+150⟪013076⟫/⟪022332⟫18%/⟪001649⟫1⟪022333⟫200⟪022334⟫", $.opts));
        return true;
      }
      if (R.bool(R.eq($.itm, "⟦i02027⟧", true))) {
        if (R.bool((R.bool((R.cmp($.hp, 250) <= 0)) || R.bool((R.cmp($.sp, 250) < 0))))) {
          R.modify(R.slot($, "log"), ".", "⟪022335⟫250⟪022336⟫250⟪010352⟫<br>");
          return true;
        }
        $.opts = R.record();
        const _loop4Source = R.list(["ara", "arf"]);
        _loop4: for (const _loop4Key of R.keys(_loop4Source)) {
          c.tick();
          $.slot = R.copy(_loop4Source[_loop4Key]);
          if (R.bool(!R.bool(c.f.xmod_has_valid_armor($.data, $.slot)))) {
            continue _loop4;
          }
          $.apara = R.copy(c.f.get_itmpara($[R.str((R.str($.slot) + R.str("para")))]));
          if (R.bool(!R.bool(!R.bool(R.lookup($.apara, "x_shackle"))))) {
            continue _loop4;
          }
          $.s_nm = R.copy(c.f.htmlspecialchars($[R.str($.slot)], c.constant("ENT_QUOTES"), "UTF-8"));
          $.extra_desc = R.copy((R.bool(R.eq($.slot, "ara", true)) ? "⟪022337⟫" : "⟪022338⟫"));
          R.child(R.slot($, "opts"), (R.str("xm_") + R.str($.slot))).value = (R.str(c.f.xmod_slot_label($.slot)) + R.str(("：" + R.str($.s_nm) + "⟪013075⟫:" + R.str($[R.str((R.str($.slot) + R.str("e")))]) + " / ⟪013076⟫:" + R.str($[R.str((R.str($.slot) + R.str("s")))]) + " → +500⟪022331⟫/+120⟪013076⟫/⟪022339⟫200/" + R.str($.extra_desc) + "）")));
        }
        if (R.bool(!R.bool($.opts))) {
          R.modify(R.slot($, "log"), ".", "⟪022340⟫<br>");
          return true;
        }
        R.modify(R.slot($, "log"), ".", (R.str("<span class=\"tmagenta\">⟪022341⟫</span><br>") + R.str("<span class=\"grey\">⟪006269⟫</span><br>")));
        $.cmd = R.copy(c.f.xmod_build_menu($.itmn, "⟪022342⟫", $.opts));
        return true;
      }
      if (R.bool(R.eq($.itm, "⟦i02028⟧", true))) {
        if (R.bool((R.cmp($.mhp, 550) < 0))) {
          R.modify(R.slot($, "log"), ".", "⟪022343⟫550⟪022344⟫<br>");
          return true;
        }
        $.opts = R.record();
        const _loop5Source = R.list(["arb", "arh"]);
        _loop5: for (const _loop5Key of R.keys(_loop5Source)) {
          c.tick();
          $.slot = R.copy(_loop5Source[_loop5Key]);
          if (R.bool(!R.bool(c.f.xmod_has_valid_armor($.data, $.slot)))) {
            continue _loop5;
          }
          if (R.bool((R.bool(c.f.xmod_has_sk($[R.str((R.str($.slot) + R.str("sk")))], "B")) || R.bool(c.f.xmod_has_sk($[R.str((R.str($.slot) + R.str("sk")))], "b"))))) {
            continue _loop5;
          }
          $.s_nm = R.copy(c.f.htmlspecialchars($[R.str($.slot)], c.constant("ENT_QUOTES"), "UTF-8"));
          R.child(R.slot($, "opts"), (R.str("xm_") + R.str($.slot))).value = (R.str(c.f.xmod_slot_label($.slot)) + R.str(("：" + R.str($.s_nm) + "⟪013075⟫:" + R.str($[R.str((R.str($.slot) + R.str("e")))]) + " / ⟪013076⟫:" + R.str($[R.str((R.str($.slot) + R.str("s")))]) + "）")));
        }
        if (R.bool(!R.bool($.opts))) {
          R.modify(R.slot($, "log"), ".", "⟪022345⟫/⟪022346⟫<br>");
          return true;
        }
        $.est_loss = R.copy(c.f.max(350, R.int(c.f.ceil((R.num($.mhp) * R.num(0.30))))));
        R.modify(R.slot($, "log"), ".", (R.str("<span class=\"spitem2\">⟪022347⟫</span><br>") + R.str("<span class=\"grey\">⟪022348⟫</span><br>")));
        $.cmd = R.copy(c.f.xmod_build_menu($.itmn, ("⟪022349⟫<br><span class=\"red\">⟪022350⟫ " + R.str($.est_loss) + " ⟪022351⟫≤35⟪022352⟫</span>"), $.opts));
        return true;
      }
      if (R.bool(R.eq($.itm, "⟦i02029⟧", true))) {
        if (R.bool((R.cmp($.msp, 350) < 0))) {
          R.modify(R.slot($, "log"), ".", "⟪022353⟫350⟪022354⟫<br>");
          return true;
        }
        $.opts = R.record();
        const _loop6Source = R.list(["ara", "arf", "arb"]);
        _loop6: for (const _loop6Key of R.keys(_loop6Source)) {
          c.tick();
          $.slot = R.copy(_loop6Source[_loop6Key]);
          if (R.bool(!R.bool(c.f.xmod_has_valid_armor($.data, $.slot)))) {
            continue _loop6;
          }
          if (R.bool((R.bool(c.f.xmod_has_sk($[R.str((R.str($.slot) + R.str("sk")))], "B")) || R.bool(c.f.xmod_has_sk($[R.str((R.str($.slot) + R.str("sk")))], "b"))))) {
            continue _loop6;
          }
          $.s_nm = R.copy(c.f.htmlspecialchars($[R.str($.slot)], c.constant("ENT_QUOTES"), "UTF-8"));
          R.child(R.slot($, "opts"), (R.str("xm_") + R.str($.slot))).value = (R.str(c.f.xmod_slot_label($.slot)) + R.str(("：" + R.str($.s_nm) + "⟪013075⟫:" + R.str($[R.str((R.str($.slot) + R.str("e")))]) + " / ⟪013076⟫:" + R.str($[R.str((R.str($.slot) + R.str("s")))]) + "）")));
        }
        if (R.bool(!R.bool($.opts))) {
          R.modify(R.slot($, "log"), ".", "⟪022355⟫/⟪022346⟫<br>");
          return true;
        }
        $.est_msp_loss = R.copy(c.f.max(220, R.int(c.f.ceil((R.num($.msp) * R.num(0.35))))));
        $.est_att_loss = R.copy(c.f.max(1, R.int(c.f.ceil((R.num($.att) * R.num(0.20))))));
        R.modify(R.slot($, "log"), ".", (R.str("<span class=\"spitem2\">⟪022356⟫</span><br>") + R.str("<span class=\"grey\">⟪022357⟫</span><br>")));
        $.cmd = R.copy(c.f.xmod_build_menu($.itmn, ("⟪022358⟫<br><span class=\"red\">⟪022350⟫ " + R.str($.est_msp_loss) + " ⟪022359⟫ " + R.str($.est_att_loss) + " ⟪022360⟫≤35⟪022352⟫</span>"), $.opts));
        return true;
      }
      if (R.bool(R.eq($.itm, "⟦i01543⟧", true))) {
        if (R.bool(!R.bool(c.f.xmod_has_valid_armor($.data, "arb")))) {
          R.modify(R.slot($, "log"), ".", "⟪022361⟫X⟪022362⟫·⟪022363⟫<br>");
          return true;
        }
        if (R.bool((R.bool(c.f.xmod_has_sk($.arbsk, "B")) && R.bool(c.f.xmod_has_sk($.arbsk, "b"))))) {
          R.modify(R.slot($, "log"), ".", ("⟪001792⟫<span class=\"yellow\">" + R.str($.arb) + "</span>⟪022364⟫<br>"));
          return true;
        }
        if (R.bool((R.bool((R.cmp($.mhp, 600) < 0)) || R.bool((R.cmp($.msp, 400) < 0))))) {
          R.modify(R.slot($, "log"), ".", "⟪022365⟫≥600⟪006297⟫≥400⟪026051⟫⟪025704⟫<br>");
          return true;
        }
        $.s_nm = R.copy(c.f.htmlspecialchars($.arb, c.constant("ENT_QUOTES"), "UTF-8"));
        $.opts = R.dict(["xm_core", ("⟪022366⟫" + R.str($.s_nm) + "⟪022367⟫+⟪022368⟫80⟪022369⟫50%⟪022370⟫50%⟪022371⟫50%⟪022372⟫1⟪022373⟫")]);
        R.modify(R.slot($, "log"), ".", (R.str("<span class=\"spitem2\">⟪022374⟫</span><br>") + R.str("<span class=\"grey\">⟪022375⟫</span><br>")));
        $.cmd = R.copy(c.f.xmod_build_menu($.itmn, "⟪022376⟫", $.opts));
        return true;
      }
      return false;
      return null;
    } finally { R.release($); }
  });
  c.declare("item_xharmer_mod_exec", function rule_item_xharmer_mod_exec(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["choice","data"], [1]);
    if (_args.length <= 1) $.data = null;
    try {
      R.alias(R.slot($, "mode"), R.slot(c.globals, "mode"));
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      R.alias(R.slot($, "nosta"), R.slot(c.globals, "nosta"));
      R.alias(R.slot($, "itmp"), R.slot(c.globals, "itmp"));
      R.alias(R.slot($, "itemspkinfo"), R.slot(c.globals, "itemspkinfo"));
      if (R.bool(!R.bool(($.data != null)))) {
        R.alias(R.slot($, "pdata"), R.slot(c.globals, "pdata"));
        R.alias(R.slot($, "data"), R.slot($, "pdata"));
      }
      R.extract($, $.data, c.constant("EXTR_REFS"));
      if (R.bool((R.bool((R.bool(R.eq($.choice, "", true)) || R.bool(R.eq($.choice, "menu", true)))) || R.bool(R.eq($.choice, "u", true))))) {
        $.mode = "command";
        return null;
      }
      if (R.bool((R.cmp($.hp, 0) <= 0))) {
        R.modify(R.slot($, "log"), ".", "⟪021589⟫<br>");
        $.mode = "command";
        return null;
      }
      if (R.bool((R.bool(!R.bool(($.itmp != null))) || R.bool(!R.bool(c.f.is_numeric($.itmp)))))) {
        R.modify(R.slot($, "log"), ".", "⟪022377⟫<br>");
        $.mode = "command";
        return null;
      }
      $.itmn = R.int($.itmp);
      if (R.bool((R.bool((R.cmp($.itmn, 0) < 0)) || R.bool((R.cmp($.itmn, 6) > 0))))) {
        R.modify(R.slot($, "log"), ".", "⟪019237⟫<br>");
        $.mode = "command";
        return null;
      }
      R.alias(R.slot($, "itm"), R.slot($, R.str((R.str("itm") + R.str($.itmn)))));
      R.alias(R.slot($, "itmk"), R.slot($, R.str((R.str("itmk") + R.str($.itmn)))));
      R.alias(R.slot($, "itme"), R.slot($, R.str((R.str("itme") + R.str($.itmn)))));
      R.alias(R.slot($, "itms"), R.slot($, R.str((R.str("itms") + R.str($.itmn)))));
      R.alias(R.slot($, "itmsk"), R.slot($, R.str((R.str("itmsk") + R.str($.itmn)))));
      R.alias(R.slot($, "itmpara_raw"), R.slot($, R.str((R.str("itmpara") + R.str($.itmn)))));
      if (R.bool((R.bool((R.bool(!R.bool($.itms)) && R.bool(!R.eq($.itms, $.nosta, true)))) || R.bool(!R.bool(c.f.xmod_is_item_name($.itm)))))) {
        R.modify(R.slot($, "log"), ".", "⟪022378⟫<br>");
        $.mode = "command";
        return null;
      }
      if (R.bool((R.bool(c.f.function_exists("erc_can_electronic")) && R.bool(!R.bool(c.f.erc_can_electronic($.data, $.itmk, $.itm)))))) {
        $.mode = "command";
        return null;
      }
      if (R.bool((R.bool((R.bool((R.bool(c.f.function_exists("ending_routes_enabled")) && R.bool(c.f.ending_routes_enabled()))) && R.bool(c.f.function_exists("severe_can_use_item")))) && R.bool(!R.bool(c.f.severe_can_use_item($.data, $.itmk, $.itm)))))) {
        $.mode = "command";
        return null;
      }
      if (R.bool(R.eq($.club, 21))) {
        c.f.xmod_club21_reject($.itm);
        $.mode = "command";
        return null;
      }
      $.used_name = R.copy($.itm);
      $.orig_ie = R.copy($.itme);
      $.orig_is = R.copy($.itms);
      $.orig_ik = R.copy($.itmk);
      $.orig_isk = R.copy($.itmsk);
      if (R.bool(R.eq($.used_name, "⟦i02022⟧", true))) {
        if (R.bool(!R.bool(c.f.ctype_digit(R.str($.choice))))) {
          R.modify(R.slot($, "log"), ".", "⟪022379⟫<br>");
          $.mode = "command";
          return null;
        }
        $.sac_slot = R.int($.choice);
        if (R.bool((R.bool(!R.bool(c.f.xmod_check_weapon_common($.data))) || R.bool(!R.bool(c.f.xmod_is_valid_sacrifice($.data, $.sac_slot, $.itmn)))))) {
          R.modify(R.slot($, "log"), ".", "⟪022380⟫<br>");
          $.mode = "command";
          return null;
        }
        $.wpara = R.copy(c.f.get_itmpara($.weppara));
        if (R.bool(!R.bool(!R.bool(R.lookup($.wpara, "x_fed"))))) {
          R.modify(R.slot($, "log"), ".", "⟪022381⟫<br>");
          $.mode = "command";
          return null;
        }
        if (R.bool((R.bool((R.cmp($.hp, 150) < 0)) || R.bool((R.cmp($.sp, 150) < 0))))) {
          R.modify(R.slot($, "log"), ".", "⟪022266⟫150⟪022382⟫<br>");
          $.mode = "command";
          return null;
        }
        $.sac_name = R.copy($[R.str((R.str("itm") + R.str($.sac_slot)))]);
        $.sac_e = R.int($[R.str((R.str("itme") + R.str($.sac_slot)))]);
        $.sac_s = R.copy($[R.str((R.str("itms") + R.str($.sac_slot)))]);
        $.sac_sk = R.copy($[R.str((R.str("itmsk") + R.str($.sac_slot)))]);
        $.eff_gain = R.copy(c.f.min(650, c.f.max(1, R.int(c.f.floor((R.num($.sac_e) * R.num(0.85)))))));
        R.modify(R.slot($, "wepe"), "+", $.eff_gain);
        $.dur_gain = 0;
        if (R.bool((R.bool((R.bool((R.bool((R.bool(!R.eq($.weps, $.nosta, true)) && R.bool(!R.eq(c.f.strpos($.wepk, "WG"), 0, true)))) && R.bool(!R.eq(c.f.strpos($.wepk, "WJ"), 0, true)))) && R.bool(!R.eq(c.f.strpos($.wepk, "WB"), 0, true)))) && R.bool(!R.bool(c.f.xmod_has_sk($.wepsk, "o")))))) {
          $.sac_s_num = R.copy((R.bool(R.eq($.sac_s, $.nosta, true)) ? 250 : R.int($.sac_s)));
          $.dur_gain = R.copy(c.f.min(150, c.f.max(1, R.int(c.f.floor((R.num($.sac_s_num) * R.num(0.60)))))));
          R.modify(R.slot($, "weps"), "+", $.dur_gain);
        }
        $.elem_candidates = R.record();
        const _loop7Source = R.list(["u", "i", "e", "w", "p", "d"]);
        _loop7: for (const _loop7Key of R.keys(_loop7Source)) {
          c.tick();
          $.ek = R.copy(_loop7Source[_loop7Key]);
          if (R.bool((R.bool(c.f.xmod_has_sk($.sac_sk, $.ek)) && R.bool(!R.bool(c.f.xmod_has_sk($.wepsk, $.ek)))))) {
            R.child(R.slot($, "elem_candidates")).value = R.copy($.ek);
          }
        }
        $.inherited_msg = "";
        if (R.bool(!R.bool(!R.bool($.elem_candidates)))) {
          $.picked_ek = R.copy(R.at($.elem_candidates, c.f.array_rand($.elem_candidates)));
          c.f.xmod_add_sk(R.slot($, "wepsk"), $.picked_ek);
          $.inherited_msg = ("⟪022383⟫<span class=\"yellow\">【" + R.str(R.at($.itemspkinfo, $.picked_ek)) + "】</span>⟪022281⟫");
        }
        R.child(R.slot($, "wpara"), "x_fed").value = 1;
        c.f.xmod_add_sk(R.slot($, "wepsk"), "v");
        c.f.xmod_mark_modified(R.slot($, "wep"), R.slot($, "wepsk"), false, "⟦m00001⟧");
        c.f.xmod_append_lore(R.slot($, "wpara"), ("「X⟪022384⟫" + R.str($.sac_name) + "」"));
        $.weppara = R.copy($.wpara);
        c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/itemmain.func.php")), $, true, false);
        c.f.destory_single_item(R.slot($, "data"), $.sac_slot, 0);
        $.hp = R.copy(c.f.max(1, R.int(c.f.floor((R.num($.hp) * R.num(0.5))))));
        $.sp = R.copy(c.f.max(1, R.int(c.f.floor((R.num($.sp) * R.num(0.5))))));
        $.dur_msg = R.copy((R.bool((R.cmp($.dur_gain, 0) > 0)) ? ("⟪022385⟫<span class=\"yellow\">" + R.str($.dur_gain) + "</span>⟪022289⟫<span class=\"yellow\">" + R.str($.weps) + "</span>⟪026051⟫") : ""));
        R.modify(R.slot($, "log"), ".", (R.str((R.str(("<span class=\"tmagenta\">⟪022386⟫" + R.str($.sac_name) + "⟪022387⟫</span><br>")) + R.str(("<span class=\"yellow\">" + R.str($.wep) + "</span>⟪022288⟫<span class=\"yellow\">" + R.str($.eff_gain) + "</span>⟪022289⟫<span class=\"yellow\">" + R.str($.wepe) + "</span>⟪026051⟫" + R.str($.dur_msg) + "⟪022389⟫<span class=\"yellow\">⟪022388⟫</span>" + R.str($.inherited_msg) + "<br>")))) + R.str(("⟪022390⟫<span class=\"red\">" + R.str($.hp) + "</span> / ⟪001913⟫<span class=\"red\">" + R.str($.sp) + "</span>⟪026051⟫⟪025704⟫<br>"))));
        c.f.xmod_consume_mod_item(R.slot($, "data"), $.itmn, $.used_name, $.wep);
        c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/achievement.func.php")), $, true, false);
        c.f.check_item_achievement_rev($.name, $.used_name, $.orig_ie, $.orig_is, $.orig_ik, $.orig_isk);
        $.mode = "command";
        return null;
      }
      if (R.bool(R.eq($.used_name, "⟦i02025⟧", true))) {
        if (R.bool((R.bool(!R.bool(c.f.in_array($.choice, R.list(["burn", "eternal"]), true))) || R.bool(!R.bool(c.f.xmod_check_weapon_common($.data)))))) {
          R.modify(R.slot($, "log"), ".", "⟪022391⟫<br>");
          $.mode = "command";
          return null;
        }
        if (R.bool((R.bool((R.bool(R.eq($.weps, $.nosta, true)) || R.bool((R.cmp(R.int($.weps), 0) <= 0)))) || R.bool((R.cmp(R.int($.wepe), 0) <= 0))))) {
          R.modify(R.slot($, "log"), ".", "⟪022392⟫<br>");
          $.mode = "command";
          return null;
        }
        $.wpara = R.copy(c.f.get_itmpara($.weppara));
        if (R.bool(!R.bool(!R.bool(R.lookup($.wpara, "x_temper"))))) {
          R.modify(R.slot($, "log"), ".", "⟪022393⟫<br>");
          $.mode = "command";
          return null;
        }
        if (R.bool(R.eq($.choice, "burn", true))) {
          if (R.bool((R.cmp(R.int($.weps), 10) < 0))) {
            R.modify(R.slot($, "log"), ".", "⟪022394⟫10⟪022395⟫<br>");
            $.mode = "command";
            return null;
          }
          if (R.bool(R.eq(c.f.strpos($.wepk, "WB"), 0, true))) {
            R.modify(R.slot($, "log"), ".", "⟪022396⟫<br>");
            $.mode = "command";
            return null;
          }
          if (R.bool((R.bool((R.cmp($.hp, 250) <= 0)) || R.bool((R.cmp($.sp, 200) < 0))))) {
            R.modify(R.slot($, "log"), ".", "⟪022397⟫250⟪022336⟫200⟪010352⟫<br>");
            $.mode = "command";
            return null;
          }
          $.weps = R.copy(c.f.min(12, c.f.max(1, R.int(c.f.floor((R.num(R.int($.weps)) * R.num(0.20)))))));
          $.eff_gain = R.copy(c.f.min(900, c.f.max(1, R.int(c.f.round((R.num($.wepe) * R.num(0.75)))))));
          R.modify(R.slot($, "wepe"), "+", $.eff_gain);
          R.child(R.slot($, "wpara"), "AddDamageRaw").value = R.add((R.bool((R.lookup($.wpara, "AddDamageRaw") != null)) ? R.int(R.at($.wpara, "AddDamageRaw")) : 0), 280);
          R.child(R.slot($, "wpara"), "x_temper").value = "burn";
          c.f.xmod_add_sk(R.slot($, "wepsk"), "c");
          c.f.xmod_add_sk(R.slot($, "wepsk"), "v");
          $.gun_lock_msg = "";
          if (R.bool((R.bool(R.eq(c.f.strpos($.wepk, "WG"), 0, true)) || R.bool(R.eq(c.f.strpos($.wepk, "WJ"), 0, true))))) {
            c.f.xmod_add_sk(R.slot($, "wepsk"), "o");
            $.gun_lock_msg = "⟪022398⟫";
          }
          c.f.xmod_mark_modified(R.slot($, "wep"), R.slot($, "wepsk"), true);
          c.f.xmod_append_lore(R.slot($, "wpara"), "⟪022399⟫");
          $.weppara = R.copy($.wpara);
          $.hp = R.copy(c.f.max(1, (R.num($.hp) - R.num(250))));
          $.sp = R.copy(c.f.max(0, (R.num($.sp) - R.num(200))));
          R.modify(R.slot($, "log"), ".", (R.str((R.str("<span class=\"tmagenta\">⟪022400⟫</span><br>") + R.str(("⟪022401⟫<span class=\"yellow\">" + R.str($.wep) + "</span>⟪022402⟫<span class=\"red\">" + R.str($.weps) + "</span>⟪022403⟫<span class=\"yellow\">" + R.str($.eff_gain) + "</span>⟪022289⟫<span class=\"yellow\">" + R.str($.wepe) + "</span>⟪022404⟫<span class=\"yellow\">280</span>⟪022405⟫<span class=\"yellow\">【" + R.str(R.at($.itemspkinfo, "c")) + "】</span>⟪025704⟫<br>")))) + R.str((R.str($.gun_lock_msg) + "⟪022406⟫<span class=\"red\">250</span>⟪010348⟫<span class=\"red\">200</span>⟪010349⟫<br>"))));
        } else {
          if (R.bool((R.bool((R.cmp($.hp, 300) < 0)) || R.bool((R.cmp($.sp, 300) < 0))))) {
            R.modify(R.slot($, "log"), ".", "⟪022407⟫300⟪022408⟫<br>");
            $.mode = "command";
            return null;
          }
          $.wepe = R.copy(c.f.max(1, R.int(c.f.floor((R.num($.wepe) * R.num(0.80))))));
          $.is_gun = (R.bool(R.eq(c.f.strpos($.wepk, "WG"), 0, true)) || R.bool(R.eq(c.f.strpos($.wepk, "WJ"), 0, true)));
          $.is_bow = R.eq(c.f.strpos($.wepk, "WB"), 0, true);
          if (R.bool($.is_gun)) {
            $.weps = 150;
            c.f.xmod_add_sk(R.slot($, "wepsk"), "o");
            $.dur_desc = "⟪022409⟫<span class=\"yellow\">150</span>⟪022410⟫";
          } else if (R.bool($.is_bow)) {
            $.weps = 150;
            $.dur_desc = "⟪022411⟫<span class=\"yellow\">150</span>⟪022412⟫";
          } else {
            $.weps = R.copy($.nosta);
            $.dur_desc = "⟪022413⟫<span class=\"yellow\">∞</span>";
          }
          R.child(R.slot($, "wpara"), "x_temper").value = "eternal";
          c.f.xmod_add_sk(R.slot($, "wepsk"), "v");
          c.f.xmod_mark_modified(R.slot($, "wep"), R.slot($, "wepsk"), true);
          c.f.xmod_append_lore(R.slot($, "wpara"), "⟪022414⟫");
          $.weppara = R.copy($.wpara);
          $.hp = 1;
          $.sp = 0;
          c.f.xmod_add_inf(R.slot($, "inf"), "u");
          R.modify(R.slot($, "log"), ".", (R.str((R.str("<span class=\"tmagenta\">⟪022415⟫</span><br>") + R.str(("⟪022416⟫<span class=\"yellow\">" + R.str($.wep) + "</span>⟪022417⟫<span class=\"yellow\">" + R.str($.wepe) + "</span>⟪025707⟫" + R.str($.dur_desc) + "⟪022418⟫<span class=\"yellow\">⟪022388⟫</span>⟪025704⟫<br>")))) + R.str("<span class=\"red\">⟪022419⟫</span><br>")));
        }
        c.f.xmod_consume_mod_item(R.slot($, "data"), $.itmn, $.used_name, $.wep);
        c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/achievement.func.php")), $, true, false);
        c.f.check_item_achievement_rev($.name, $.used_name, $.orig_ie, $.orig_is, $.orig_ik, $.orig_isk);
        $.mode = "command";
        return null;
      }
      if (R.bool(R.eq($.used_name, "⟦i02026⟧", true))) {
        if (R.bool((R.bool(!R.bool(c.f.in_array($.choice, R.list(["arb", "arh", "ara", "arf"]), true))) || R.bool(!R.bool(c.f.xmod_has_valid_armor($.data, $.choice)))))) {
          R.modify(R.slot($, "log"), ".", "⟪022420⟫<br>");
          $.mode = "command";
          return null;
        }
        $.apara = R.copy(c.f.get_itmpara($[R.str((R.str($.choice) + R.str("para")))]));
        if (R.bool(!R.bool(!R.bool(R.lookup($.apara, "x_liner"))))) {
          R.modify(R.slot($, "log"), ".", "⟪022421⟫<br>");
          $.mode = "command";
          return null;
        }
        if (R.bool((R.cmp($.hp, 200) <= 0))) {
          R.modify(R.slot($, "log"), ".", "⟪022325⟫201⟪022422⟫<br>");
          $.mode = "command";
          return null;
        }
        R.modify(R.slot($, R.str((R.str($.choice) + R.str("e")))), "+", 550);
        if (R.bool(!R.eq($[R.str((R.str($.choice) + R.str("s")))], $.nosta, true))) {
          R.modify(R.slot($, R.str((R.str($.choice) + R.str("s")))), "+", 150);
        }
        R.child(R.slot($, "apara"), "DecreaseDamagePercentage").value = R.add((R.bool((R.lookup($.apara, "DecreaseDamagePercentage") != null)) ? R.int(R.at($.apara, "DecreaseDamagePercentage")) : 0), 18);
        R.child(R.slot($, "apara"), "x_liner").value = 1;
        $.res_pool = R.record();
        const _loop8Source = R.list(["U", "I", "E", "W", "q"]);
        _loop8: for (const _loop8Key of R.keys(_loop8Source)) {
          c.tick();
          $.rk = R.copy(_loop8Source[_loop8Key]);
          if (R.bool(!R.bool(c.f.xmod_has_sk($[R.str((R.str($.choice) + R.str("sk")))], $.rk)))) {
            R.child(R.slot($, "res_pool")).value = R.copy($.rk);
          }
        }
        $.res_msg = "";
        if (R.bool(!R.bool(!R.bool($.res_pool)))) {
          $.picked_rk = R.copy(R.at($.res_pool, c.f.array_rand($.res_pool)));
          c.f.xmod_add_sk(R.slot($, R.str((R.str($.choice) + R.str("sk")))), $.picked_rk);
          $.res_msg = ("⟪022423⟫<span class=\"yellow\">【" + R.str(R.at($.itemspkinfo, $.picked_rk)) + "】</span>⟪022424⟫");
        }
        c.f.xmod_add_sk(R.slot($, R.str((R.str($.choice) + R.str("sk")))), "V");
        c.f.xmod_mark_modified(R.slot($, R.str($.choice)), R.slot($, R.str((R.str($.choice) + R.str("sk")))), true);
        c.f.xmod_append_lore(R.slot($, "apara"), "⟪022425⟫");
        $[R.str((R.str($.choice) + R.str("para")))] = R.copy($.apara);
        c.f.xmod_apply_cursed_skill(R.slot($, "data"));
        $.hp = R.copy(c.f.max(1, (R.num($.hp) - R.num(200))));
        R.modify(R.slot($, "log"), ".", (R.str((R.str("<span class=\"tmagenta\">⟪022426⟫</span><br>") + R.str(("<span class=\"yellow\">" + R.str($[R.str($.choice)]) + "</span>⟪022427⟫<span class=\"yellow\">550</span>⟪022289⟫<span class=\"yellow\">" + R.str($[R.str((R.str($.choice) + R.str("e")))]) + "</span>⟪022428⟫<span class=\"yellow\">" + R.str($[R.str((R.str($.choice) + R.str("s")))]) + "</span>⟪022429⟫<span class=\"yellow\">" + R.str(R.at($.apara, "DecreaseDamagePercentage")) + "%</span>" + R.str($.res_msg) + "⟪025704⟫<br>")))) + R.str("<span class=\"red\">⟪022430⟫</span><br>")));
        c.f.xmod_consume_mod_item(R.slot($, "data"), $.itmn, $.used_name, $[R.str($.choice)]);
        c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/achievement.func.php")), $, true, false);
        c.f.check_item_achievement_rev($.name, $.used_name, $.orig_ie, $.orig_is, $.orig_ik, $.orig_isk);
        $.mode = "command";
        return null;
      }
      if (R.bool(R.eq($.used_name, "⟦i02027⟧", true))) {
        if (R.bool((R.bool(!R.bool(c.f.in_array($.choice, R.list(["ara", "arf"]), true))) || R.bool(!R.bool(c.f.xmod_has_valid_armor($.data, $.choice)))))) {
          R.modify(R.slot($, "log"), ".", "⟪022431⟫<br>");
          $.mode = "command";
          return null;
        }
        $.apara = R.copy(c.f.get_itmpara($[R.str((R.str($.choice) + R.str("para")))]));
        if (R.bool(!R.bool(!R.bool(R.lookup($.apara, "x_shackle"))))) {
          R.modify(R.slot($, "log"), ".", "⟪022432⟫<br>");
          $.mode = "command";
          return null;
        }
        if (R.bool((R.bool((R.cmp($.hp, 250) <= 0)) || R.bool((R.cmp($.sp, 250) < 0))))) {
          R.modify(R.slot($, "log"), ".", "⟪022433⟫250⟪022336⟫250⟪010352⟫<br>");
          $.mode = "command";
          return null;
        }
        R.modify(R.slot($, R.str((R.str($.choice) + R.str("e")))), "+", 500);
        if (R.bool(!R.eq($[R.str((R.str($.choice) + R.str("s")))], $.nosta, true))) {
          R.modify(R.slot($, R.str((R.str($.choice) + R.str("s")))), "+", 120);
        }
        R.child(R.slot($, "apara"), "DecreaseDamageRaw").value = R.add((R.bool((R.lookup($.apara, "DecreaseDamageRaw") != null)) ? R.int(R.at($.apara, "DecreaseDamageRaw")) : 0), 200);
        R.child(R.slot($, "apara"), "x_shackle").value = 1;
        if (R.bool(R.eq($.choice, "ara", true))) {
          c.f.xmod_add_sk(R.slot($, "arask"), "H");
          R.child(R.slot($, "apara"), "IgnoreUpperBreak").value = 1;
          c.f.xmod_add_inf(R.slot($, "inf"), "a");
          c.f.xmod_append_lore(R.slot($, "apara"), "⟪022434⟫");
          $.limb_msg = ("⟪001807⟫<span class=\"yellow\">【" + R.str(R.at($.itemspkinfo, "H")) + "】</span>⟪022435⟫<span class=\"lime\">⟪022436⟫</span>⟪022437⟫");
        } else {
          c.f.xmod_add_sk(R.slot($, "arfsk"), "m");
          c.f.xmod_add_sk(R.slot($, "arfsk"), "M");
          R.child(R.slot($, "apara"), "IgnoreLowerBreak").value = 1;
          c.f.xmod_add_inf(R.slot($, "inf"), "f");
          c.f.xmod_append_lore(R.slot($, "apara"), "⟪022438⟫");
          $.limb_msg = ("⟪001807⟫<span class=\"yellow\">【" + R.str(R.at($.itemspkinfo, "m")) + "+" + R.str(R.at($.itemspkinfo, "M")) + "】</span>⟪022435⟫<span class=\"lime\">⟪022439⟫</span>⟪022440⟫");
        }
        c.f.xmod_add_sk(R.slot($, R.str((R.str($.choice) + R.str("sk")))), "v");
        c.f.xmod_mark_modified(R.slot($, R.str($.choice)), R.slot($, R.str((R.str($.choice) + R.str("sk")))), true);
        $[R.str((R.str($.choice) + R.str("para")))] = R.copy($.apara);
        $.hp = R.copy(c.f.max(1, (R.num($.hp) - R.num(250))));
        $.sp = R.copy(c.f.max(0, (R.num($.sp) - R.num(250))));
        R.modify(R.slot($, "log"), ".", (R.str((R.str((R.str((R.str("<span class=\"tmagenta\">⟪022441⟫") + R.str(c.f.xmod_slot_label($.choice)))) + R.str("⟪025704⟫</span><br>"))) + R.str(("<span class=\"yellow\">" + R.str($[R.str($.choice)]) + "</span>⟪022427⟫<span class=\"yellow\">500</span>⟪022289⟫<span class=\"yellow\">" + R.str($[R.str((R.str($.choice) + R.str("e")))]) + "</span>⟪022428⟫<span class=\"yellow\">" + R.str($[R.str((R.str($.choice) + R.str("s")))]) + "</span>⟪022442⟫<span class=\"yellow\">200</span>⟪010352⟫<br>")))) + R.str((R.str($.limb_msg) + "⟪022444⟫<span class=\"red\">250</span>⟪010348⟫<span class=\"red\">250</span>⟪022443⟫<br>"))));
        c.f.xmod_consume_mod_item(R.slot($, "data"), $.itmn, $.used_name, $[R.str($.choice)]);
        c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/achievement.func.php")), $, true, false);
        c.f.check_item_achievement_rev($.name, $.used_name, $.orig_ie, $.orig_is, $.orig_ik, $.orig_isk);
        $.mode = "command";
        return null;
      }
      if (R.bool(R.eq($.used_name, "⟦i02028⟧", true))) {
        if (R.bool((R.bool(!R.bool(c.f.in_array($.choice, R.list(["arb", "arh"]), true))) || R.bool(!R.bool(c.f.xmod_has_valid_armor($.data, $.choice)))))) {
          R.modify(R.slot($, "log"), ".", "⟪022420⟫<br>");
          $.mode = "command";
          return null;
        }
        if (R.bool((R.bool(c.f.xmod_has_sk($[R.str((R.str($.choice) + R.str("sk")))], "B")) || R.bool(c.f.xmod_has_sk($[R.str((R.str($.choice) + R.str("sk")))], "b"))))) {
          R.modify(R.slot($, "log"), ".", "⟪022445⟫<br>");
          $.mode = "command";
          return null;
        }
        if (R.bool((R.cmp($.mhp, 550) < 0))) {
          R.modify(R.slot($, "log"), ".", "⟪022343⟫550⟪022446⟫<br>");
          $.mode = "command";
          return null;
        }
        $.mhp_loss = R.copy(c.f.max(350, R.int(c.f.ceil((R.num($.mhp) * R.num(0.30))))));
        $.mhp = R.copy(c.f.max(1, (R.num($.mhp) - R.num($.mhp_loss))));
        if (R.bool((R.cmp($.hp, $.mhp) > 0))) {
          $.hp = R.copy($.mhp);
        }
        $[R.str((R.str($.choice) + R.str("e")))] = R.copy(c.f.max(1, R.int(c.f.floor((R.num($[R.str((R.str($.choice) + R.str("e")))]) * R.num(0.5))))));
        if (R.bool(R.eq($[R.str((R.str($.choice) + R.str("s")))], $.nosta, true))) {
          $[R.str((R.str($.choice) + R.str("s")))] = 25;
        } else {
          $[R.str((R.str($.choice) + R.str("s")))] = R.copy(c.f.min(35, c.f.max(1, R.int(c.f.floor((R.num(R.int($[R.str((R.str($.choice) + R.str("s")))])) * R.num(0.40)))))));
        }
        $.apara = R.copy(c.f.get_itmpara($[R.str((R.str($.choice) + R.str("para")))]));
        R.child(R.slot($, "apara"), "x_null").value = "B";
        c.f.xmod_add_sk(R.slot($, R.str((R.str($.choice) + R.str("sk")))), "B");
        c.f.xmod_add_sk(R.slot($, R.str((R.str($.choice) + R.str("sk")))), "V");
        c.f.xmod_mark_modified(R.slot($, R.str($.choice)), R.slot($, R.str((R.str($.choice) + R.str("sk")))), true);
        c.f.xmod_append_lore(R.slot($, "apara"), "⟪022447⟫");
        $[R.str((R.str($.choice) + R.str("para")))] = R.copy($.apara);
        c.f.xmod_apply_cursed_skill(R.slot($, "data"));
        c.f.xmod_trigger_dialogue(R.slot($, "data"), "xharmer_wing_coat");
        R.modify(R.slot($, "log"), ".", (R.str((R.str("<span class=\"spitem2\">⟪022448⟫</span><br>") + R.str(("<span class=\"yellow\">" + R.str($[R.str($.choice)]) + "</span>⟪022449⟫<span class=\"yellow\">【" + R.str(R.at($.itemspkinfo, "B")) + "】</span>⟪022450⟫<span class=\"red\">" + R.str($[R.str((R.str($.choice) + R.str("e")))]) + "</span>⟪022451⟫<span class=\"red\">" + R.str($[R.str((R.str($.choice) + R.str("s")))]) + "</span>⟪022452⟫<span class=\"red\">⟪022453⟫</span>⟪022454⟫<br>")))) + R.str(("<span class=\"red\">⟪022455⟫ " + R.str($.mhp_loss) + " ⟪022456⟫ " + R.str($.mhp) + "⟪026051⟫⟪025704⟫</span><br>"))));
        c.f.xmod_consume_mod_item(R.slot($, "data"), $.itmn, $.used_name, $[R.str($.choice)]);
        c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/achievement.func.php")), $, true, false);
        c.f.check_item_achievement_rev($.name, $.used_name, $.orig_ie, $.orig_is, $.orig_ik, $.orig_isk);
        $.mode = "command";
        return null;
      }
      if (R.bool(R.eq($.used_name, "⟦i02029⟧", true))) {
        if (R.bool((R.bool(!R.bool(c.f.in_array($.choice, R.list(["ara", "arf", "arb"]), true))) || R.bool(!R.bool(c.f.xmod_has_valid_armor($.data, $.choice)))))) {
          R.modify(R.slot($, "log"), ".", "⟪022420⟫<br>");
          $.mode = "command";
          return null;
        }
        if (R.bool((R.bool(c.f.xmod_has_sk($[R.str((R.str($.choice) + R.str("sk")))], "B")) || R.bool(c.f.xmod_has_sk($[R.str((R.str($.choice) + R.str("sk")))], "b"))))) {
          R.modify(R.slot($, "log"), ".", "⟪022457⟫<br>");
          $.mode = "command";
          return null;
        }
        if (R.bool((R.cmp($.msp, 350) < 0))) {
          R.modify(R.slot($, "log"), ".", "⟪022353⟫350⟪022458⟫<br>");
          $.mode = "command";
          return null;
        }
        $.msp_loss = R.copy(c.f.max(220, R.int(c.f.ceil((R.num($.msp) * R.num(0.35))))));
        $.msp = R.copy(c.f.max(1, (R.num($.msp) - R.num($.msp_loss))));
        if (R.bool((R.cmp($.sp, $.msp) > 0))) {
          $.sp = R.copy($.msp);
        }
        $.att_loss = R.copy(c.f.max(1, R.int(c.f.ceil((R.num($.att) * R.num(0.20))))));
        $.att = R.copy(c.f.max(1, (R.num($.att) - R.num($.att_loss))));
        $[R.str((R.str($.choice) + R.str("e")))] = R.copy(c.f.max(1, R.int(c.f.floor((R.num($[R.str((R.str($.choice) + R.str("e")))]) * R.num(0.5))))));
        if (R.bool(R.eq($[R.str((R.str($.choice) + R.str("s")))], $.nosta, true))) {
          $[R.str((R.str($.choice) + R.str("s")))] = 25;
        } else {
          $[R.str((R.str($.choice) + R.str("s")))] = R.copy(c.f.min(35, c.f.max(1, R.int(c.f.floor((R.num(R.int($[R.str((R.str($.choice) + R.str("s")))])) * R.num(0.40)))))));
        }
        $.apara = R.copy(c.f.get_itmpara($[R.str((R.str($.choice) + R.str("para")))]));
        R.child(R.slot($, "apara"), "x_null").value = "b";
        c.f.xmod_add_sk(R.slot($, R.str((R.str($.choice) + R.str("sk")))), "b");
        c.f.xmod_add_sk(R.slot($, R.str((R.str($.choice) + R.str("sk")))), "V");
        c.f.xmod_mark_modified(R.slot($, R.str($.choice)), R.slot($, R.str((R.str($.choice) + R.str("sk")))), true);
        c.f.xmod_append_lore(R.slot($, "apara"), "⟪022459⟫");
        $[R.str((R.str($.choice) + R.str("para")))] = R.copy($.apara);
        c.f.xmod_apply_cursed_skill(R.slot($, "data"));
        c.f.xmod_trigger_dialogue(R.slot($, "data"), "xharmer_iris_coat");
        R.modify(R.slot($, "log"), ".", (R.str((R.str("<span class=\"spitem2\">⟪022460⟫</span><br>") + R.str(("<span class=\"yellow\">" + R.str($[R.str($.choice)]) + "</span>⟪022449⟫<span class=\"yellow\">【" + R.str(R.at($.itemspkinfo, "b")) + "】</span>⟪022461⟫<span class=\"red\">" + R.str($[R.str((R.str($.choice) + R.str("e")))]) + "</span>⟪022451⟫<span class=\"red\">" + R.str($[R.str((R.str($.choice) + R.str("s")))]) + "</span>⟪022452⟫<span class=\"red\">⟪022453⟫</span>⟪022454⟫<br>")))) + R.str(("<span class=\"red\">⟪022462⟫ " + R.str($.msp_loss) + " ⟪022456⟫ " + R.str($.msp) + "⟪022463⟫ " + R.str($.att_loss) + " ⟪010352⟫</span><br>"))));
        c.f.xmod_consume_mod_item(R.slot($, "data"), $.itmn, $.used_name, $[R.str($.choice)]);
        c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/achievement.func.php")), $, true, false);
        c.f.check_item_achievement_rev($.name, $.used_name, $.orig_ie, $.orig_is, $.orig_ik, $.orig_isk);
        $.mode = "command";
        return null;
      }
      if (R.bool(R.eq($.used_name, "⟦i01543⟧", true))) {
        if (R.bool((R.bool(!R.eq($.choice, "core", true)) || R.bool(!R.bool(c.f.xmod_has_valid_armor($.data, "arb")))))) {
          R.modify(R.slot($, "log"), ".", "⟪022464⟫<br>");
          $.mode = "command";
          return null;
        }
        if (R.bool((R.bool(c.f.xmod_has_sk($.arbsk, "B")) && R.bool(c.f.xmod_has_sk($.arbsk, "b"))))) {
          R.modify(R.slot($, "log"), ".", "⟪022465⟫<br>");
          $.mode = "command";
          return null;
        }
        if (R.bool((R.bool((R.cmp($.mhp, 600) < 0)) || R.bool((R.cmp($.msp, 400) < 0))))) {
          R.modify(R.slot($, "log"), ".", "⟪022466⟫≥600⟪006297⟫≥400⟪026051⟫⟪025704⟫<br>");
          $.mode = "command";
          return null;
        }
        $.mhp_loss = R.int(c.f.ceil((R.num($.mhp) * R.num(0.50))));
        $.msp_loss = R.int(c.f.ceil((R.num($.msp) * R.num(0.50))));
        $.def_loss = R.int(c.f.ceil((R.num($.def) * R.num(0.50))));
        $.mhp = R.copy(c.f.max(1, (R.num($.mhp) - R.num($.mhp_loss))));
        $.msp = R.copy(c.f.max(1, (R.num($.msp) - R.num($.msp_loss))));
        $.def = R.copy(c.f.max(0, (R.num($.def) - R.num($.def_loss))));
        if (R.bool((R.cmp($.hp, $.mhp) > 0))) {
          $.hp = R.copy($.mhp);
        }
        if (R.bool((R.cmp($.sp, $.msp) > 0))) {
          $.sp = R.copy($.msp);
        }
        $.arbe = 1;
        $.arbs = 80;
        $.apara = R.copy(c.f.get_itmpara($.arbpara));
        R.child(R.slot($, "apara"), "x_null").value = "Bb";
        c.f.xmod_add_sk(R.slot($, "arbsk"), "B");
        c.f.xmod_add_sk(R.slot($, "arbsk"), "b");
        c.f.xmod_add_sk(R.slot($, "arbsk"), "V");
        c.f.xmod_mark_modified(R.slot($, "arb"), R.slot($, "arbsk"), true);
        c.f.xmod_append_lore(R.slot($, "apara"), "⟪022467⟫");
        $.arbpara = R.copy($.apara);
        c.f.xmod_apply_cursed_skill(R.slot($, "data"));
        c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/state.func.php")), $, true, false);
        if (R.bool(c.f.function_exists("rpup_rev"))) {
          c.f.rpup_rev(R.slot($, "data"), 666);
        } else {
          R.modify(R.slot($, "rp"), "+", 666);
        }
        c.f.xmod_trigger_dialogue(R.slot($, "data"), "xharmer_corebox");
        R.modify(R.slot($, "log"), ".", (R.str((R.str("<span class=\"spitem2\">⟪022468⟫</span><br>") + R.str(("<span class=\"yellow\">" + R.str($.arb) + "</span>⟪022469⟫<span class=\"yellow\">【" + R.str(R.at($.itemspkinfo, "B")) + "+" + R.str(R.at($.itemspkinfo, "b")) + "】</span>⟪022470⟫<span class=\"yellow\">80</span>⟪010352⟫<br>")))) + R.str(("<span class=\"red\">⟪022471⟫-" + R.str($.mhp_loss) + "⟪022472⟫ " + R.str($.mhp) + "⟪022473⟫-" + R.str($.msp_loss) + "⟪022472⟫ " + R.str($.msp) + "⟪022474⟫-" + R.str($.def_loss) + "⟪022475⟫ 1 ⟪022476⟫</span><br>"))));
        c.f.xmod_consume_mod_item(R.slot($, "data"), $.itmn, $.used_name, $.arb);
        c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/achievement.func.php")), $, true, false);
        c.f.check_item_achievement_rev($.name, $.used_name, $.orig_ie, $.orig_is, $.orig_ik, $.orig_isk);
        $.mode = "command";
        return null;
      }
      $.mode = "command";
      return null;
    } finally { R.release($); }
  });
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  return 1;
}
