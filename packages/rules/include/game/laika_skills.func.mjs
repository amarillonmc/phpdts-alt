// BUFFALO · include/game/laika_skills.func.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  c.declare("laika_skill_has", function rule_laika_skill_has(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["p","sk"]);
    $.c = R.copy((R.bool((R.lookup($.p, "clbpara") != null)) ? R.at($.p, "clbpara") : R.record()));
    if (R.bool(!R.bool(c.f.is_array($.c)))) {
      $.c = R.copy(c.f.json_decode(R.str($.c), true));
    }
    if (R.bool(!R.bool(!R.bool(R.lookup($.c, "flash"))))) {
      return false;
    }
    return (R.bool((R.bool(!R.bool(!R.bool(R.lookup($.c, "skill")))) && R.bool(c.f.is_array(R.at($.c, "skill"))))) && R.bool(c.f.in_array((R.str("tl_laika_") + R.str($.sk)), R.at($.c, "skill"), true)));
    return null;
  });
  c.declare("laika_skill_log", function rule_laika_skill_log(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["p","message"]);
    try {
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      $.who = R.copy(c.f.htmlspecialchars((R.bool((R.bool((R.lookup($.p, "nm") != null)) && R.bool(!R.eq(R.at($.p, "nm"), "", true)))) ? R.at($.p, "nm") : (R.bool((R.lookup($.p, "name") != null)) ? R.at($.p, "name") : "⟦v00003⟧")), c.constant("ENT_QUOTES"), "UTF-8"));
      R.modify(R.slot($, "log"), ".", (R.str((R.str((R.str((R.str("<span class=\"clan\">") + R.str($.who))) + R.str("⟪025705⟫"))) + R.str($.message))) + R.str("</span><br>")));
      return null;
    } finally { R.release($); }
  });
  c.declare("laika_give_entry_item", function rule_laika_give_entry_item(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["p","item","depot_items"], [0,2]);
    if (_args.length <= 2) $.depot_items = null;
    try {
      $.placed = 0;
      _loop1: for (($.slot = 6); R.bool(((R.cmp($.slot, 1) >= 0))); R.increment(R.slot($, "slot"), -1, true)) {
        c.tick();
        if (R.bool(!R.bool(R.lookup($.p, (R.str("itms") + R.str($.slot)))))) {
          R.child(R.slot($, "p"), (R.str("itm") + R.str($.slot))).value = R.copy(R.at($.item, "itm"));
          R.child(R.slot($, "p"), (R.str("itmk") + R.str($.slot))).value = R.copy(R.at($.item, "itmk"));
          R.child(R.slot($, "p"), (R.str("itme") + R.str($.slot))).value = R.copy(R.at($.item, "itme"));
          R.child(R.slot($, "p"), (R.str("itms") + R.str($.slot))).value = R.copy(R.at($.item, "itms"));
          R.child(R.slot($, "p"), (R.str("itmsk") + R.str($.slot))).value = R.copy(R.at($.item, "itmsk"));
          R.child(R.slot($, "p"), (R.str("itmpara") + R.str($.slot))).value = R.copy(R.at($.item, "itmpara"));
          $.placed = R.copy($.slot);
          break _loop1;
        }
      }
      if (R.bool((R.bool(!R.bool($.placed)) && R.bool(c.f.is_array($.depot_items))))) {
        R.child(R.slot($, "depot_items")).value = R.copy($.item);
      }
      return null;
    } finally { R.release($); }
  });
  c.declare("laika_skills_initialize", function rule_laika_skills_initialize(..._args) {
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
      $.has_scale = R.copy(c.f.laika_skill_has($.p, "scale"));
      $.has_watch = R.copy(c.f.laika_skill_has($.p, "watch"));
      $.has_orbit = R.copy(c.f.laika_skill_has($.p, "orbit"));
      $.has_axiom = R.copy(c.f.laika_skill_has($.p, "axiom"));
      $.has_wafuu = R.copy(c.f.laika_skill_has($.p, "wafuu"));
      if (R.bool((R.bool((R.bool((R.bool((R.bool(!R.bool($.has_scale)) && R.bool(!R.bool($.has_watch)))) && R.bool(!R.bool($.has_orbit)))) && R.bool(!R.bool($.has_axiom)))) && R.bool(!R.bool($.has_wafuu))))) {
        return null;
      }
      if (R.bool((R.bool(!R.bool((R.lookup($.c, "laika_tl") != null))) || R.bool(!R.bool(c.f.is_array(R.at($.c, "laika_tl"))))))) {
        R.child(R.slot($, "c"), "laika_tl").value = R.record();
      }
      R.alias(R.slot($, "tl"), R.child(R.slot($, "c"), "laika_tl"));
      if (R.bool($.has_scale)) {
        R.child(R.slot($, "tl"), "scale_left").value = 2;
      }
      if (R.bool($.has_orbit)) {
        R.child(R.slot($, "tl"), "orbit_steps").value = 0;
        R.child(R.slot($, "tl"), "orbit_ready").value = 0;
      }
      if (R.bool($.has_axiom)) {
        R.child(R.slot($, "tl"), "axiom_15").value = 0;
        R.child(R.slot($, "tl"), "axiom_30").value = 0;
      }
      if (R.bool($.has_watch)) {
        c.f.laika_give_entry_item(R.slot($, "p"), R.dict(["itm", "⟦i02680⟧", "itmk", "Y", "itme", 1, "itms", 2, "itmsk", "v", "itmpara", R.dict(["laika_watch", 1])]), R.slot($, "depot_items"));
      }
      if (R.bool($.has_wafuu)) {
        c.f.laika_give_entry_item(R.slot($, "p"), R.dict(["itm", "⟦i02681⟧", "itmk", "Y", "itme", 1, "itms", 3, "itmsk", "v", "itmpara", R.dict(["laika_brooch", 1])]), R.slot($, "depot_items"));
      }
      return null;
    } finally { R.release($); }
  });
  c.declare("laika_best_mastery_field", function rule_laika_best_mastery_field(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["p"]);
    $.best = "wp";
    $.best_v = (-R.num(1));
    const _loop2Source = R.list(["wp", "wk", "wg", "wc", "wd", "wf"]);
    _loop2: for (const _loop2Key of R.keys(_loop2Source)) {
      c.tick();
      $.sk = R.copy(_loop2Source[_loop2Key]);
      $.v = R.copy((R.bool((R.lookup($.p, $.sk) != null)) ? R.int(R.at($.p, $.sk)) : 0));
      if (R.bool((R.cmp($.v, $.best_v) > 0))) {
        $.best_v = R.copy($.v);
        $.best = R.copy($.sk);
      }
    }
    return $.best;
    return null;
  });
  c.declare("laika_skill_command", function rule_laika_skill_command(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["p","command","input","blocked"], [0]);
    if (_args.length <= 3) $.blocked = false;
    try {
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      R.alias(R.slot($, "nosta"), R.slot(c.globals, "nosta"));
      if (R.bool(!R.bool(c.f.is_array(R.at($.p, "clbpara"))))) {
        R.child(R.slot($, "p"), "clbpara").value = R.copy(c.f.get_clbpara(R.at($.p, "clbpara")));
      }
      R.alias(R.slot($, "c"), R.child(R.slot($, "p"), "clbpara"));
      if (R.bool((R.bool((R.bool((R.bool($.blocked) || R.bool(!R.bool(!R.bool(R.lookup($.p, "action")))))) || R.bool(!R.bool(!R.bool(R.lookup($.p, "itms0")))))) || R.bool((R.cmp(R.int(R.at($.p, "hp")), 0) <= 0))))) {
        R.modify(R.slot($, "log"), ".", "⟪022787⟫<br>");
        return null;
      }
      if (R.bool((R.bool((R.bool(!R.bool((R.lookup($.input, "lkskill_nonce") != null))) || R.bool(!R.bool(c.f.is_scalar(R.at($.input, "lkskill_nonce")))))) || R.bool(!R.eq(R.str(R.at($.input, "lkskill_nonce")), R.str((R.lookup($.c, "lkskill_nonce", true) ?? 0)), true))))) {
        R.modify(R.slot($, "log"), ".", "⟪019183⟫<br>");
        return null;
      }
      R.child(R.slot($, "c"), "lkskill_nonce").value = R.add(R.int((R.lookup($.c, "lkskill_nonce", true) ?? 0)), 1);
      if (R.bool(!R.bool(c.f.laika_skill_has($.p, "scale")))) {
        return null;
      }
      if (R.bool((R.bool(!R.bool((R.lookup($.c, "laika_tl") != null))) || R.bool(!R.bool(c.f.is_array(R.at($.c, "laika_tl"))))))) {
        R.child(R.slot($, "c"), "laika_tl").value = R.dict(["scale_left", 2]);
      }
      R.alias(R.slot($, "tl"), R.child(R.slot($, "c"), "laika_tl"));
      $.left = R.int((R.lookup($.tl, "scale_left", true) ?? 0));
      if (R.bool((R.cmp($.left, 0) <= 0))) {
        R.modify(R.slot($, "log"), ".", "⟪022788⟫<br>");
        return null;
      }
      $.paid_desc = "";
      if (R.bool(R.eq($.command, "lkskill_scale_hp", true))) {
        $.mhp = R.int((R.lookup($.p, "mhp", true) ?? 0));
        if (R.bool((R.cmp($.mhp, 120) <= 0))) {
          R.modify(R.slot($, "log"), ".", "⟪022789⟫ > 120⟪026051⟫⟪025703⟫<br>");
          return null;
        }
        $.loss = R.copy(c.f.max(1, R.int(c.f.ceil((R.num($.mhp) * R.num(0.10))))));
        if (R.bool((R.cmp((R.num($.mhp) - R.num($.loss)), 1) < 0))) {
          $.loss = (R.num($.mhp) - R.num(1));
        }
        R.child(R.slot($, "p"), "mhp").value = (R.num($.mhp) - R.num($.loss));
        if (R.bool((R.cmp(R.int(R.at($.p, "hp")), R.int(R.at($.p, "mhp"))) > 0))) {
          R.child(R.slot($, "p"), "hp").value = R.int(R.at($.p, "mhp"));
        }
        $.paid_desc = (R.str((R.str("⟪022790⟫ ") + R.str($.loss))) + R.str(" ⟪022791⟫"));
      } else if (R.bool(R.eq($.command, "lkskill_scale_itm", true))) {
        $.s1 = R.copy((R.lookup($.p, "itms1", true) ?? 0));
        $.sk1 = R.str((R.lookup($.p, "itmsk1", true) ?? ""));
        if (R.bool((R.bool((R.bool(!R.bool($.s1)) && R.bool(!R.eq($.s1, $.nosta, true)))) || R.bool(!R.bool(R.lookup($.p, "itm1")))))) {
          R.modify(R.slot($, "log"), ".", "⟪022792⟫<br>");
          return null;
        }
        if (R.bool((R.bool(!R.eq(c.f.strpos($.sk1, "v"), false, true)) || R.bool(!R.eq(c.f.strpos($.sk1, "V"), false, true))))) {
          R.modify(R.slot($, "log"), ".", "⟪022793⟫<br>");
          return null;
        }
        $.sac_name = R.copy(c.f.htmlspecialchars(R.str(R.at($.p, "itm1")), c.constant("ENT_QUOTES"), "UTF-8"));
        R.child(R.slot($, "p"), "itm1").value = R.copy((R.child(R.slot($, "p"), "itmk1").value = R.copy((R.child(R.slot($, "p"), "itmsk1").value = R.copy((R.child(R.slot($, "p"), "itmpara1").value = ""))))));
        R.child(R.slot($, "p"), "itme1").value = R.copy((R.child(R.slot($, "p"), "itms1").value = 0));
        $.paid_desc = (R.str((R.str("⟪022794⟫") + R.str($.sac_name))) + R.str("】"));
      } else {
        return null;
      }
      R.child(R.slot($, "tl"), "scale_left").value = (R.num($.left) - R.num(1));
      R.child(R.slot($, "p"), "sp").value = R.copy(c.f.max(R.int(R.at($.p, "sp")), R.int(R.at($.p, "msp"))));
      R.child(R.slot($, "p"), "money").value = R.add(R.int((R.lookup($.p, "money", true) ?? 0)), 400);
      $.best_sk = R.copy(c.f.laika_best_mastery_field($.p));
      R.child(R.slot($, "p"), $.best_sk).value = R.add(R.int((R.lookup($.p, $.best_sk, true) ?? 0)), 25);
      $.sk_labels = R.dict(["wp", "⟪005541⟫", "wk", "⟪005542⟫", "wg", "⟪005543⟫", "wc", "⟪005544⟫", "wd", "⟪005545⟫", "wf", "⟪005546⟫"]);
      $.sk_label = R.copy((R.bool((R.lookup($.sk_labels, $.best_sk) != null)) ? R.at($.sk_labels, $.best_sk) : "⟪011614⟫"));
      c.f.laika_skill_log($.p, (R.str((R.str((R.str((R.str((R.str((R.str("⟪022795⟫") + R.str($.paid_desc))) + R.str("⟪022796⟫"))) + R.str($.sk_label))) + R.str(" +25⟪019214⟫ "))) + R.str(R.at($.tl, "scale_left")))) + R.str(" ⟪002913⟫")));
      return null;
    } finally { R.release($); }
  });
  c.declare("laika_ensure_watch_dialogue", function rule_laika_ensure_watch_dialogue(..._args) {
    const $ = R.bindArgs(R.scope(), _args, []);
    try {
      R.alias(R.slot($, "dialogues"), R.slot(c.globals, "dialogues"));
      R.alias(R.slot($, "dialogue_branch"), R.slot(c.globals, "dialogue_branch"));
      if (R.bool((R.bool(!R.bool(($.dialogues != null))) || R.bool(!R.bool(c.f.is_array($.dialogues)))))) {
        $.dialogues = R.record();
      }
      if (R.bool((R.bool(!R.bool(($.dialogue_branch != null))) || R.bool(!R.bool(c.f.is_array($.dialogue_branch)))))) {
        $.dialogue_branch = R.record();
      }
      R.child(R.slot($, "dialogues"), "laika_watch_offer").value = R.list(["<span class=\"clan b\">⟪002751⟫</span><br><br>⟪002752⟫<br>⟪002753⟫"]);
      R.child(R.slot($, "dialogue_branch"), "laika_watch_offer").value = R.dict([0, "⟪002754⟫12⟪002755⟫+22%⟪002756⟫+12%）", 1, "⟪002757⟫", 2, "⟪002758⟫12⟪002759⟫NPC⟪002730⟫+50%⟪002760⟫-25%）"]);
      return null;
    } finally { R.release($); }
  });
  c.declare("laika_watch_apply_choice", function rule_laika_watch_apply_choice(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["p","choice_idx"], [0]);
    try {
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      if (R.bool(!R.bool(c.f.is_array(R.at($.p, "clbpara"))))) {
        R.child(R.slot($, "p"), "clbpara").value = R.copy(c.f.get_clbpara(R.at($.p, "clbpara")));
      }
      $.idx = R.int($.choice_idx);
      if (R.bool(!R.bool(c.f.in_array($.idx, R.list([0, 1, 2]), true)))) {
        return false;
      }
      $.names = R.dict([0, "⟪022797⟫", 1, "⟪022798⟫", 2, "⟪022799⟫"]);
      $.descs = R.dict([0, "⟪022800⟫ +22%⟪002756⟫ +12%", 1, "⟪022801⟫", 2, "⟪007199⟫ NPC ⟪002730⟫ +50%⟪002760⟫ -25%"]);
      if (R.bool((R.bool(!R.bool((R.lookup(R.lookup($.p, "clbpara", true), "laika_tl") != null))) || R.bool(!R.bool(c.f.is_array(R.at(R.at($.p, "clbpara"), "laika_tl"))))))) {
        R.child(R.child(R.slot($, "p"), "clbpara"), "laika_tl").value = R.record();
      }
      R.child(R.child(R.child(R.slot($, "p"), "clbpara"), "laika_tl"), "watch").value = R.dict(["mode", R.copy($.idx), "name", R.copy(R.at($.names, $.idx)), "turns", 12]);
      R.modify(R.slot($, "log"), ".", (R.str((R.str((R.str((R.str("<span class=\"clan\">⟪022802⟫") + R.str(R.at($.names, $.idx)))) + R.str("】⟪026052⟫"))) + R.str(R.at($.descs, $.idx)))) + R.str("⟪001639⟫ 12 ⟪010451⟫</span><br>")));
      return true;
      return null;
    } finally { R.release($); }
  });
  c.declare("laika_watch_mode", function rule_laika_watch_mode(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["p"]);
    if (R.bool(!R.bool(!R.bool(R.lookup($.p, "type"))))) {
      return (-R.num(1));
    }
    $.c = R.copy((R.bool((R.lookup($.p, "clbpara") != null)) ? R.at($.p, "clbpara") : R.record()));
    if (R.bool(!R.bool(c.f.is_array($.c)))) {
      $.c = R.copy(c.f.json_decode(R.str($.c), true));
    }
    if (R.bool(!R.bool(!R.bool(R.lookup($.c, "flash"))))) {
      return (-R.num(1));
    }
    $.w = R.copy((R.bool((R.lookup(R.lookup($.c, "laika_tl", true), "watch") != null)) ? R.at(R.at($.c, "laika_tl"), "watch") : null));
    if (R.bool((R.bool(!R.bool(c.f.is_array($.w))) || R.bool((R.cmp(R.int((R.lookup($.w, "turns", true) ?? 0)), 0) <= 0))))) {
      return (-R.num(1));
    }
    return R.int((R.lookup($.w, "mode", true) ?? (-R.num(1))));
    return null;
  });
  c.declare("laika_tick_watch", function rule_laika_tick_watch(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["p"], [0]);
    try {
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      if (R.bool(!R.bool(!R.bool(R.lookup($.p, "type"))))) {
        return null;
      }
      if (R.bool(!R.bool(c.f.is_array(R.at($.p, "clbpara"))))) {
        R.child(R.slot($, "p"), "clbpara").value = R.copy(c.f.get_clbpara(R.at($.p, "clbpara")));
      }
      if (R.bool((R.bool(!R.bool(R.lookup(R.lookup(R.lookup($.p, "clbpara", true), "laika_tl", true), "watch"))) || R.bool(!R.bool(c.f.is_array(R.at(R.at(R.at($.p, "clbpara"), "laika_tl"), "watch"))))))) {
        return null;
      }
      R.alias(R.slot($, "w"), R.child(R.child(R.child(R.slot($, "p"), "clbpara"), "laika_tl"), "watch"));
      R.child(R.slot($, "w"), "turns").value = (R.num(R.int((R.lookup($.w, "turns", true) ?? 0))) - R.num(1));
      if (R.bool((R.cmp(R.at($.w, "turns"), 0) <= 0))) {
        $.nm = R.copy(c.f.htmlspecialchars(R.str((R.lookup($.w, "name", true) ?? "⟪002723⟫")), c.constant("ENT_QUOTES"), "UTF-8"));
        R.remove(R.at(R.at($.p, "clbpara"), "laika_tl"), "watch");
        R.modify(R.slot($, "log"), ".", (R.str((R.str("<span class=\"grey\">⟪022803⟫") + R.str($.nm))) + R.str("⟪022804⟫</span><br>")));
      }
      return null;
    } finally { R.release($); }
  });
  c.declare("laika_special_item_use", function rule_laika_special_item_use(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["itmn","data"], [1]);
    try {
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      R.alias(R.slot($, "mode"), R.slot(c.globals, "mode"));
      R.alias(R.slot($, "nosta"), R.slot(c.globals, "nosta"));
      R.alias(R.slot($, "dialogue_id"), R.slot(c.globals, "dialogue_id"));
      R.alias(R.slot($, "opendialog"), R.slot(c.globals, "opendialog"));
      if (R.bool((R.bool((R.cmp($.itmn, 1) < 0)) || R.bool((R.cmp($.itmn, 6) > 0))))) {
        return false;
      }
      $.para = R.copy(c.f.get_itmpara((R.lookup($.data, (R.str("itmpara") + R.str($.itmn)), true) ?? "")));
      $.is_watch = !R.bool(!R.bool(R.lookup($.para, "laika_watch")));
      $.is_brooch = !R.bool(!R.bool(R.lookup($.para, "laika_brooch")));
      if (R.bool((R.bool(!R.bool($.is_watch)) && R.bool(!R.bool($.is_brooch))))) {
        return false;
      }
      if (R.bool(!R.bool(c.f.is_array(R.at($.data, "clbpara"))))) {
        R.child(R.slot($, "data"), "clbpara").value = R.copy(c.f.get_clbpara(R.at($.data, "clbpara")));
      }
      if (R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.data, "clbpara", true), "flash"))))) {
        return false;
      }
      if (R.bool($.is_watch)) {
        c.f.laika_ensure_watch_dialogue();
        R.child(R.child(R.slot($, "data"), "clbpara"), "dialogue").value = "laika_watch_offer";
        R.child(R.child(R.slot($, "data"), "clbpara"), "noskip_dialogue").value = "dialogue";
        $.dialogue_id = "laika_watch_offer";
        $.opendialog = "dialogue";
        R.modify(R.slot($, "log"), ".", "<span class=\"clan\">⟪022805⟫</span><br>");
      } else {
        if (R.bool((R.cmp(R.int((R.lookup($.data, "sp", true) ?? 0)), 10) <= 0))) {
          R.modify(R.slot($, "log"), ".", "⟪022806⟫ > 10⟪026051⟫⟪025703⟫<br>");
          $.mode = "command";
          return true;
        }
        R.child(R.slot($, "data"), "sp").value = (R.num(R.int(R.at($.data, "sp"))) - R.num(10));
        $.lvl = R.int((R.lookup($.data, "lvl", true) ?? 1));
        $.money = R.int((R.lookup($.data, "money", true) ?? 0));
        $.wepe = R.int((R.lookup($.data, "wepe", true) ?? 0));
        $.killnum = R.int((R.lookup($.data, "killnum", true) ?? 0));
        $.lines = R.list([
          (R.str((R.str("⟪022807⟫ ") + R.str($.lvl))) + R.str("⟪022808⟫")),
          (R.str((R.str("⟪022809⟫ ") + R.str($.money))) + R.str("⟪022810⟫")),
          (R.str((R.str("⟪022811⟫ ") + R.str($.wepe))) + R.str("⟪022812⟫")),
          (R.str((R.str("⟪022813⟫ ") + R.str($.killnum))) + R.str("⟪022814⟫")),
          "⟪022815⟫",
          "⟪022816⟫"
        ]);
        $.pick = R.copy(R.at($.lines, c.f.mt_rand(0, (R.num(c.f.count($.lines)) - R.num(1)))));
        R.modify(R.slot($, "log"), ".", (R.str((R.str("<span class=\"clan\">") + R.str(c.f.htmlspecialchars($.pick, c.constant("ENT_QUOTES"), "UTF-8")))) + R.str("</span><br>")));
        if (R.bool(R.eq(c.f.mt_rand(0, 1), 0, true))) {
          $.rg = R.copy(c.f.mt_rand(15, 25));
          R.child(R.slot($, "data"), "rage").value = R.copy(c.f.min(255, R.add(R.int((R.lookup($.data, "rage", true) ?? 0)), $.rg)));
          R.modify(R.slot($, "log"), ".", (R.str((R.str("<span class=\"lime\">⟪022817⟫ ") + R.str($.rg))) + R.str(" ⟪010352⟫</span><br>")));
        } else {
          $.sg = R.copy(c.f.mt_rand(20, 35));
          R.child(R.slot($, "data"), "mss").value = R.add(R.int((R.lookup($.data, "mss", true) ?? 0)), $.sg);
          R.child(R.slot($, "data"), "ss").value = R.add(R.int((R.lookup($.data, "ss", true) ?? 0)), $.sg);
          R.modify(R.slot($, "log"), ".", (R.str((R.str("<span class=\"lime\">⟪022818⟫ ") + R.str($.sg))) + R.str(" ⟪010352⟫</span><br>")));
        }
      }
      if (R.bool(!R.eq(R.at($.data, (R.str("itms") + R.str($.itmn))), $.nosta))) {
        R.child(R.slot($, "data"), (R.str("itms") + R.str($.itmn))).value = (R.num(R.int(R.at($.data, (R.str("itms") + R.str($.itmn))))) - R.num(1));
        if (R.bool((R.cmp(R.at($.data, (R.str("itms") + R.str($.itmn))), 0) <= 0))) {
          $.nm = R.copy(c.f.htmlspecialchars(R.str(R.at($.data, (R.str("itm") + R.str($.itmn)))), c.constant("ENT_QUOTES"), "UTF-8"));
          R.modify(R.slot($, "log"), ".", (R.str((R.str("<span class=\"grey\">") + R.str($.nm))) + R.str("⟪022819⟫</span><br>")));
          R.child(R.slot($, "data"), (R.str("itm") + R.str($.itmn))).value = R.copy((R.child(R.slot($, "data"), (R.str("itmk") + R.str($.itmn))).value = R.copy((R.child(R.slot($, "data"), (R.str("itmsk") + R.str($.itmn))).value = R.copy((R.child(R.slot($, "data"), (R.str("itmpara") + R.str($.itmn))).value = ""))))));
          R.child(R.slot($, "data"), (R.str("itme") + R.str($.itmn))).value = R.copy((R.child(R.slot($, "data"), (R.str("itms") + R.str($.itmn))).value = 0));
        }
      }
      $.mode = "command";
      return true;
      return null;
    } finally { R.release($); }
  });
  c.declare("laika_orbit_ready", function rule_laika_orbit_ready(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["p"]);
    if (R.bool(!R.bool(c.f.laika_skill_has($.p, "orbit")))) {
      return false;
    }
    $.c = R.copy((R.bool(c.f.is_array(R.at($.p, "clbpara"))) ? R.at($.p, "clbpara") : c.f.json_decode(R.str((R.lookup($.p, "clbpara", true) ?? "")), true)));
    return !R.bool(!R.bool(R.lookup(R.lookup($.c, "laika_tl", true), "orbit_ready")));
    return null;
  });
  c.declare("laika_action_sp_cost", function rule_laika_action_sp_cost(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["p","costsp","act"], [0]);
    try {
      if (R.bool(!R.bool(c.f.is_array(R.at($.p, "clbpara"))))) {
        R.child(R.slot($, "p"), "clbpara").value = R.copy(c.f.get_clbpara(R.at($.p, "clbpara")));
      }
      $.wmode = R.copy(c.f.laika_watch_mode($.p));
      if (R.bool(R.eq($.act, "move", true))) {
        if (R.bool(R.eq($.wmode, 1, true))) {
          return 0;
        }
        if (R.bool(c.f.laika_orbit_ready($.p))) {
          R.child(R.child(R.child(R.slot($, "p"), "clbpara"), "laika_tl"), "orbit_ready").value = 0;
          R.child(R.child(R.child(R.slot($, "p"), "clbpara"), "laika_tl"), "orbit_steps").value = 0;
          R.child(R.slot($, "p"), "_lk_orbit_move_used").value = 1;
          c.f.laika_skill_log($.p, "⟪022820⟫");
          return 0;
        }
      } else if (R.bool(R.eq($.act, "search", true))) {
        if (R.bool(R.eq($.wmode, 1, true))) {
          return R.add(R.int($.costsp), 15);
        }
      }
      return $.costsp;
      return null;
    } finally { R.release($); }
  });
  c.declare("laika_on_move_search", function rule_laika_on_move_search(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["p","act"], [0]);
    try {
      if (R.bool(!R.bool(!R.bool(R.lookup($.p, "type"))))) {
        return null;
      }
      if (R.bool(!R.bool(c.f.is_array(R.at($.p, "clbpara"))))) {
        R.child(R.slot($, "p"), "clbpara").value = R.copy(c.f.get_clbpara(R.at($.p, "clbpara")));
      }
      c.f.laika_tick_watch(R.slot($, "p"));
      if (R.bool(!R.bool(!R.bool(R.lookup($.p, "_lk_orbit_move_used"))))) {
        R.remove($.p, "_lk_orbit_move_used");
        return null;
      }
      if (R.bool(!R.bool(c.f.laika_skill_has($.p, "orbit")))) {
        return null;
      }
      if (R.bool((R.bool(!R.bool((R.lookup(R.lookup($.p, "clbpara", true), "laika_tl") != null))) || R.bool(!R.bool(c.f.is_array(R.at(R.at($.p, "clbpara"), "laika_tl"))))))) {
        R.child(R.child(R.slot($, "p"), "clbpara"), "laika_tl").value = R.dict(["orbit_steps", 0, "orbit_ready", 0]);
      }
      R.alias(R.slot($, "tl"), R.child(R.child(R.slot($, "p"), "clbpara"), "laika_tl"));
      if (R.bool(!R.bool(!R.bool(R.lookup($.tl, "orbit_ready"))))) {
        return null;
      }
      R.child(R.slot($, "tl"), "orbit_steps").value = R.add(R.int((R.lookup($.tl, "orbit_steps", true) ?? 0)), 1);
      if (R.bool((R.cmp(R.at($.tl, "orbit_steps"), 10) >= 0))) {
        R.child(R.slot($, "tl"), "orbit_steps").value = 0;
        R.child(R.slot($, "tl"), "orbit_ready").value = 1;
        c.f.laika_skill_log($.p, "⟪022821⟫ +15% ⟪022822⟫");
      }
      return null;
    } finally { R.release($); }
  });
  c.declare("laika_active_rate_bonus", function rule_laika_active_rate_bonus(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["pa","pd"], [0,1]);
    try {
      if (R.bool((R.bool(!R.bool(!R.bool(R.lookup($.pa, "type")))) || R.bool(!R.bool(c.f.laika_orbit_ready($.pa)))))) {
        return 0;
      }
      R.child(R.slot($, "pa"), "_lk_orbit_combat").value = 1;
      return 15;
      return null;
    } finally { R.release($); }
  });
  c.declare("laika_watch_adjust_damage", function rule_laika_watch_adjust_damage(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["pa","pd","damage"], [0,1]);
    try {
      $.dmg = R.int($.damage);
      if (R.bool((R.cmp($.dmg, 0) <= 0))) {
        return $.dmg;
      }
      if (R.bool(R.eq(c.f.laika_watch_mode($.pa), 0, true))) {
        $.dmg = R.int(c.f.round((R.num($.dmg) * R.num(1.22))));
      }
      if (R.bool(R.eq(c.f.laika_watch_mode($.pd), 0, true))) {
        $.dmg = R.int(c.f.round((R.num($.dmg) * R.num(1.12))));
      }
      return $.dmg;
      return null;
    } finally { R.release($); }
  });
  c.declare("laika_skills_battle_end", function rule_laika_skills_battle_end(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["p","is_initiator"], [0]);
    if (_args.length <= 1) $.is_initiator = 0;
    try {
      if (R.bool(!R.bool(!R.bool(R.lookup($.p, "type"))))) {
        return null;
      }
      if (R.bool(!R.bool(c.f.is_array(R.at($.p, "clbpara"))))) {
        R.child(R.slot($, "p"), "clbpara").value = R.copy(c.f.get_clbpara(R.at($.p, "clbpara")));
      }
      c.f.laika_tick_watch(R.slot($, "p"));
      $.used_orbit = (R.bool(!R.bool(!R.bool(R.lookup($.p, "_lk_orbit_combat")))) || R.bool((R.bool($.is_initiator) && R.bool(c.f.laika_orbit_ready($.p)))));
      R.remove($.p, "_lk_orbit_combat");
      if (R.bool((R.bool((R.bool($.used_orbit) && R.bool(c.f.laika_orbit_ready($.p)))) && R.bool((R.cmp(R.int((R.lookup($.p, "hp", true) ?? 0)), 0) > 0))))) {
        R.child(R.child(R.child(R.slot($, "p"), "clbpara"), "laika_tl"), "orbit_ready").value = 0;
        R.child(R.child(R.child(R.slot($, "p"), "clbpara"), "laika_tl"), "orbit_steps").value = 0;
        $.rec = R.copy(c.f.max(1, R.int(c.f.round((R.num(c.f.max(1, R.int((R.lookup($.p, "msp", true) ?? 1)))) * R.num(0.12))))));
        R.child(R.slot($, "p"), "sp").value = R.copy(c.f.min(R.int(R.at($.p, "msp")), R.add(R.int(R.at($.p, "sp")), $.rec)));
        c.f.laika_skill_log($.p, (R.str((R.str("⟪022823⟫ ") + R.str($.rec))) + R.str(" ⟪019202⟫")));
      }
      return null;
    } finally { R.release($); }
  });
  c.declare("laika_watch_exp_bonus", function rule_laika_watch_exp_bonus(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["pa","pd","expup"]);
    if (R.bool((R.bool((R.bool((R.bool(!R.bool(R.lookup($.pa, "type"))) && R.bool(!R.bool(!R.bool(R.lookup($.pd, "type")))))) && R.bool((R.cmp($.expup, 0) > 0)))) && R.bool(R.eq(c.f.laika_watch_mode($.pa), 2, true))))) {
      return c.f.max(1, R.int(c.f.ceil((R.num($.expup) * R.num(1.5)))));
    }
    return $.expup;
    return null;
  });
  c.declare("laika_on_npc_kill", function rule_laika_on_npc_kill(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["pa","pd"], [0,1]);
    try {
      if (R.bool((R.bool(!R.bool(!R.bool(R.lookup($.pa, "type")))) || R.bool(!R.bool(R.lookup($.pd, "type")))))) {
        return null;
      }
      if (R.bool((R.bool(R.eq(c.f.laika_watch_mode($.pa), 2, true)) && R.bool((R.cmp(R.int((R.lookup($.pd, "money", true) ?? 0)), 0) > 0))))) {
        R.child(R.slot($, "pd"), "money").value = R.int(c.f.round((R.num(R.int(R.at($.pd, "money"))) * R.num(1.5))));
      }
      return null;
    } finally { R.release($); }
  });
  c.declare("laika_watch_heal_ratio", function rule_laika_watch_heal_ratio(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["p"]);
    return (R.bool(R.eq(c.f.laika_watch_mode($.p), 2, true)) ? 0.75 : 1.0);
    return null;
  });
  c.declare("laika_on_level_up", function rule_laika_on_level_up(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["p"], [0]);
    try {
      if (R.bool((R.bool((R.bool(!R.bool(!R.bool(R.lookup($.p, "type")))) || R.bool((R.cmp(R.int((R.lookup($.p, "hp", true) ?? 0)), 0) <= 0)))) || R.bool(!R.bool(c.f.laika_skill_has($.p, "axiom")))))) {
        return null;
      }
      if (R.bool(!R.bool(c.f.is_array(R.at($.p, "clbpara"))))) {
        R.child(R.slot($, "p"), "clbpara").value = R.copy(c.f.get_clbpara(R.at($.p, "clbpara")));
      }
      if (R.bool((R.bool(!R.bool((R.lookup(R.lookup($.p, "clbpara", true), "laika_tl") != null))) || R.bool(!R.bool(c.f.is_array(R.at(R.at($.p, "clbpara"), "laika_tl"))))))) {
        R.child(R.child(R.slot($, "p"), "clbpara"), "laika_tl").value = R.dict(["axiom_15", 0, "axiom_30", 0]);
      }
      R.alias(R.slot($, "tl"), R.child(R.child(R.slot($, "p"), "clbpara"), "laika_tl"));
      $.lvl = R.int((R.lookup($.p, "lvl", true) ?? 1));
      const _loop3Source = R.list([15, 30]);
      _loop3: for (const _loop3Key of R.keys(_loop3Source)) {
        c.tick();
        $.milestone = R.copy(_loop3Source[_loop3Key]);
        $.mkey = (R.str("axiom_") + R.str($.milestone));
        if (R.bool((R.bool((R.cmp($.lvl, $.milestone) >= 0)) && R.bool(!R.bool(R.lookup($.tl, $.mkey)))))) {
          R.child(R.slot($, "tl"), $.mkey).value = 1;
          $.hp_rec = R.copy(c.f.max(1, R.int(c.f.round((R.num(c.f.max(1, R.int(R.at($.p, "mhp")))) * R.num(0.40))))));
          $.sp_rec = R.copy(c.f.max(1, R.int(c.f.round((R.num(c.f.max(1, R.int(R.at($.p, "msp")))) * R.num(0.40))))));
          R.child(R.slot($, "p"), "hp").value = R.copy(c.f.min(R.int(R.at($.p, "mhp")), R.add(R.int(R.at($.p, "hp")), $.hp_rec)));
          R.child(R.slot($, "p"), "sp").value = R.copy(c.f.min(R.int(R.at($.p, "msp")), R.add(R.int(R.at($.p, "sp")), $.sp_rec)));
          R.child(R.slot($, "p"), "money").value = R.add(R.int((R.lookup($.p, "money", true) ?? 0)), 500);
          $.eq_notes = R.record();
          if (R.bool((R.bool(!R.eq((R.lookup($.p, "wepk", true) ?? "WN"), "WN", true)) && R.bool((R.cmp(R.int((R.lookup($.p, "wepe", true) ?? 0)), 0) > 0))))) {
            $.add_w = R.copy(c.f.min(100, c.f.max(15, R.int(c.f.round((R.num(R.int(R.at($.p, "wepe"))) * R.num(0.15)))))));
            R.child(R.slot($, "p"), "wepe").value = R.add(R.int(R.at($.p, "wepe")), $.add_w);
            R.child(R.slot($, "eq_notes")).value = (R.str("⟪022824⟫") + R.str($.add_w));
          }
          if (R.bool((R.bool(!R.eq((R.lookup($.p, "arbk", true) ?? "DN"), "DN", true)) && R.bool((R.cmp(R.int((R.lookup($.p, "arbe", true) ?? 0)), 0) > 0))))) {
            $.add_a = R.copy(c.f.min(100, c.f.max(15, R.int(c.f.round((R.num(R.int(R.at($.p, "arbe"))) * R.num(0.15)))))));
            R.child(R.slot($, "p"), "arbe").value = R.add(R.int(R.at($.p, "arbe")), $.add_a);
            R.child(R.slot($, "eq_notes")).value = (R.str("⟪022825⟫") + R.str($.add_a));
          }
          $.eq_str = R.copy((R.bool($.eq_notes) ? (R.str("、") + R.str(c.f.implode("、", $.eq_notes))) : ""));
          c.f.laika_skill_log($.p, (R.str((R.str((R.str((R.str("⟪022826⟫") + R.str($.milestone))) + R.str("⟪022827⟫ 40% ⟪022828⟫ 500 ⟪007727⟫"))) + R.str($.eq_str))) + R.str("！")));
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
