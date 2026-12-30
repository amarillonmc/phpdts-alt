// BUFFALO · include/vnworld/vncreation.func.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  c.declare("vncreation_ensure_table", function rule_vncreation_ensure_table(..._args) {
    const $ = R.bindArgs(R.scope(), _args, []);
    try {
      R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
      R.alias(R.slot($, "gtablepre"), R.slot(c.globals, "gtablepre"));
      R.alias(R.slot($, "ready"), c.localStatic("vncreation_ensure_table", "ready", () => false));
      if (R.bool($.ready)) {
        return null;
      }
      $.sql = R.copy(c.f.file_get_contents((R.str(c.constant("GAME_ROOT")) + R.str("./gamedata/sql/vncreation.sql"))));
      $.db.query(c.f.str_replace(" bra_", (R.str(" ") + R.str($.gtablepre)), c.f.substr($.sql, c.f.strpos($.sql, "CREATE TABLE"))));
      $.ready = true;
      return null;
    } finally { R.release($); }
  });
  c.declare("vncreation_config", function rule_vncreation_config(..._args) {
    const $ = R.bindArgs(R.scope(), _args, []);
    try {
      R.alias(R.slot($, "groomid"), R.slot(c.globals, "groomid"));
      R.alias(R.slot($, "gamecfg"), R.slot(c.globals, "gamecfg"));
      $.previous_room = R.copy($.groomid);
      $.groomid = 0;
      try {
        $.file = R.copy(c.f.config("vncreation", $.gamecfg));
        c.include($.file, $, false, false);
        c.include(c.f.config("vnworld", $.gamecfg), $, false, false);
        c.include(c.f.config("resources", $.gamecfg), $, false, false);
        R.child(R.slot($, "vncreation_cfg"), "file").value = R.copy($.file);
        R.child(R.slot($, "vncreation_cfg"), "npc_count").value = R.copy($.vncreation_npc_count);
        R.child(R.slot($, "vncreation_cfg"), "kinds").value = R.copy($.vn_iteminfo);
        R.remove($.vn_itemspkinfo, "none");
        R.child(R.slot($, "vncreation_cfg"), "attributes").value = R.copy($.vn_itemspkinfo);
        R.child(R.slot($, "vncreation_cfg"), "max_sk").value = R.copy(c.f.min(7, $.vnmix_max_sk));
        R.child(R.slot($, "vncreation_cfg"), "place_count").value = R.copy(c.f.count($.plsinfo));
        R.remove($.plsinfo, 0);
        R.remove($.plsinfo, 34);
        R.child(R.slot($, "vncreation_cfg"), "places").value = R.copy($.plsinfo);
        R.child(R.slot($, "vncreation_cfg"), "img").value = R.copy(($.vnworld_img ?? "img/Crimzonnews.gif"));
        R.child(R.slot($, "vncreation_cfg"), "npc_notice").value = R.copy(($.vncreation_npc_notice ?? ($.vnworld_notice ?? "")));
        R.child(R.slot($, "vncreation_cfg"), "item_notice").value = R.copy(($.vncreation_item_notice ?? ($.vnworld_notice ?? "")));
        R.child(R.slot($, "vncreation_cfg"), "npc_tips").value = R.copy(($.vncreation_npc_tips ?? ""));
        R.child(R.slot($, "vncreation_cfg"), "item_tips").value = R.copy(($.vncreation_item_tips ?? ""));
        R.child(R.slot($, "vncreation_cfg"), "check_tips").value = R.copy(($.check_tips ?? R.list(["<span class=\"yellow\">⟪006485⟫</span>", "<span class=\"lime\">⟪006486⟫</span>", "<span class=\"red\">⟪006487⟫</span>"])));
        R.child(R.slot($, "vncreation_cfg"), "name_assoc").value = !R.bool(!R.bool($.vnmix_name_assoc));
        R.child(R.slot($, "vncreation_cfg"), "iteminfo").value = R.copy(($.iteminfo ?? R.record()));
        R.child(R.slot($, "vncreation_cfg"), "itemspkinfo").value = R.copy(($.itemspkinfo ?? R.record()));
        return $.vncreation_cfg;
      } finally {
        $.groomid = R.copy($.previous_room);
      }
      return null;
    } finally { R.release($); }
  });
  c.declare("vncreation_html", function rule_vncreation_html(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["value"]);
    return c.f.htmlspecialchars((R.bool(c.f.is_scalar($.value)) ? R.str($.value) : ""), c.constant("ENT_QUOTES"), "UTF-8");
    return null;
  });
  c.declare("vncreation_sk_display", function rule_vncreation_sk_display(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["sk","cfg"]);
    $.labels = R.record();
    if (R.bool((R.bool(!R.bool(!R.bool($.sk))) && R.bool(c.f.is_array($.sk))))) {
      const _loop1Source = $.sk;
      _loop1: for (const _loop1Key of R.keys(_loop1Source)) {
        c.tick();
        $.code = R.copy(_loop1Source[_loop1Key]);
        if (R.bool((R.lookup(R.lookup($.cfg, "attributes", true), $.code) != null))) {
          R.child(R.slot($, "labels")).value = R.copy(c.f.vncreation_html(R.at(R.at($.cfg, "attributes"), $.code)));
        }
      }
    }
    return (R.bool($.labels) ? c.f.implode("+", $.labels) : "<span class=\"grey\">-</span>");
    return null;
  });
  c.declare("vncreation_format_item_view", function rule_vncreation_format_item_view(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["part","cfg"]);
    try {
      R.alias(R.slot($, "iteminfo"), R.slot(c.globals, "iteminfo"));
      R.alias(R.slot($, "itemspkinfo"), R.slot(c.globals, "itemspkinfo"));
      $.prev_iteminfo = R.copy(($.iteminfo ?? null));
      $.prev_itemspkinfo = R.copy(($.itemspkinfo ?? null));
      if (R.bool(!R.bool(!R.bool(R.lookup($.cfg, "iteminfo"))))) {
        $.iteminfo = R.copy(R.at($.cfg, "iteminfo"));
      }
      if (R.bool(!R.bool(!R.bool(R.lookup($.cfg, "itemspkinfo"))))) {
        $.itemspkinfo = R.copy(R.at($.cfg, "itemspkinfo"));
      }
      try {
        $.safe_name = R.copy(c.f.vncreation_html((R.lookup($.part, "name", true) ?? "")));
        $.k = R.copy((R.lookup($.part, "k", true) ?? "HH"));
        $.sk = R.copy((R.bool((R.bool((R.lookup($.part, "sk") != null)) && R.bool(c.f.is_array(R.at($.part, "sk"))))) ? R.at($.part, "sk") : R.record()));
        $.name_desc = R.copy((R.bool(c.f.function_exists("parse_nameinfo_desc")) ? c.f.parse_nameinfo_desc($.safe_name, "", "", "", "", $.k) : $.safe_name));
        if (R.bool((R.bool(c.f.function_exists("parse_kinfo_desc")) && R.bool(!R.bool(!R.bool($.iteminfo)))))) {
          $.k_desc = R.copy(c.f.parse_kinfo_desc($.k, $.sk));
        } else {
          $.k_desc = R.copy(c.f.vncreation_html((R.lookup(R.lookup($.cfg, "kinds", true), $.k, true) ?? $.k)));
        }
        $.e_val = R.int((R.lookup($.part, "e", true) ?? 1));
        $.s_desc = R.copy((R.bool(!R.bool(!R.bool(R.lookup($.part, "s")))) ? R.str(R.int(R.at($.part, "s"))) : "∞"));
        $.sk_desc = "";
        if (R.bool(!R.bool(!R.bool($.sk)))) {
          if (R.bool((R.bool(c.f.function_exists("parse_skinfo_desc")) && R.bool(!R.bool(!R.bool($.itemspkinfo)))))) {
            $.sk_desc = R.copy(c.f.parse_skinfo_desc($.sk, $.k));
          } else {
            $.labels = R.record();
            const _loop2Source = $.sk;
            _loop2: for (const _loop2Key of R.keys(_loop2Source)) {
              c.tick();
              $.code = R.copy(_loop2Source[_loop2Key]);
              R.child(R.slot($, "labels")).value = R.copy(c.f.vncreation_html((R.lookup(R.lookup($.cfg, "attributes", true), $.code, true) ?? $.code)));
            }
            $.sk_desc = R.copy(c.f.implode("+", $.labels));
          }
        }
        $.result_desc = (R.str((R.str((R.str((R.str((R.str($.k_desc) + R.str("/"))) + R.str($.e_val))) + R.str("/"))) + R.str($.s_desc))) + R.str((R.bool(!R.eq($.sk_desc, "", true)) ? (R.str("/") + R.str($.sk_desc)) : "")));
        return R.dict([
          "name_desc", R.copy($.name_desc),
          "k_desc", R.copy($.k_desc),
          "e", R.copy($.e_val),
          "s_desc", R.copy($.s_desc),
          "sk_desc", R.copy((R.bool(!R.eq($.sk_desc, "", true)) ? $.sk_desc : "<span class=\"grey\">-</span>")),
          "result_desc", R.copy($.result_desc)
        ]);
      } finally {
        $.iteminfo = R.copy($.prev_iteminfo);
        $.itemspkinfo = R.copy($.prev_itemspkinfo);
      }
      return null;
    } finally { R.release($); }
  });
  c.declare("vncreation_format_record", function rule_vncreation_format_record(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["row","cfg"]);
    $.data = R.copy((R.bool((R.bool((R.lookup($.row, "data") != null)) && R.bool(c.f.is_array(R.at($.row, "data"))))) ? R.at($.row, "data") : c.f.json_decode(R.at($.row, "content"), true)));
    R.child(R.slot($, "row"), "data").value = R.copy($.data);
    R.child(R.slot($, "row"), "creator_html").value = R.copy(c.f.vncreation_html((R.lookup($.row, "creator", true) ?? "")));
    $.status_badge = R.copy((R.lookup(R.lookup($.cfg, "check_tips", true), R.at($.row, "status"), true) ?? ""));
    R.child(R.slot($, "row"), "note_html").value = R.copy((R.bool((R.bool((R.lookup($.row, "note") != null)) && R.bool(!R.eq(R.at($.row, "note"), "", true)))) ? c.f.vncreation_html(R.at($.row, "note")) : ""));
    R.child(R.slot($, "row"), "status_html").value = R.copy((R.bool(!R.eq(R.at($.row, "note_html"), "", true)) ? (R.str((R.str((R.str((R.str("<span tooltip=\"⟪024727⟫") + R.str(R.at($.row, "note_html")))) + R.str("\">"))) + R.str($.status_badge))) + R.str("</span>")) : $.status_badge));
    if (R.bool(R.eq(R.at($.row, "kind"), "item", true))) {
      $.iview = R.copy(c.f.vncreation_format_item_view($.data, $.cfg));
      R.child(R.slot($, "row"), "itm_desc").value = R.copy(R.at($.iview, "name_desc"));
      R.child(R.slot($, "row"), "result_desc").value = R.copy(R.at($.iview, "result_desc"));
      R.child(R.slot($, "row"), "place_desc").value = R.copy((R.bool(R.eq(R.at($.data, "place"), (-R.num(1)), true)) ? "⟪014713⟫" : (R.bool((R.lookup(R.lookup($.cfg, "places", true), R.at($.data, "place")) != null)) ? c.f.vncreation_html(R.at(R.at($.cfg, "places"), R.at($.data, "place"))) : "<span class=\"grey\">⟪024728⟫</span>")));
      return $.row;
    }
    R.child(R.slot($, "row"), "npc_name_html").value = R.copy(c.f.vncreation_html((R.lookup($.data, "name", true) ?? "")));
    $.lvl = R.copy((R.lookup(R.lookup($.cfg, "npc_levels", true), R.at($.data, "level"), true) ?? c.f.reset(R.at($.cfg, "npc_levels"))));
    $.tier_colors = R.dict([1, "linen", 2, "lime", 3, "clan", 4, "purple", 5, "gold"]);
    $.lvl_cls = R.copy((R.lookup($.tier_colors, R.at($.data, "level"), true) ?? "yellow"));
    $.lvl_tip = (R.str((R.str((R.str((R.str((R.str((R.str((R.str((R.str((R.str((R.str((R.str((R.str((R.str("Lv.") + R.str(R.at($.lvl, "lvl")))) + R.str(" | ⟪001280⟫ "))) + R.str(R.at($.lvl, "mhp")))) + R.str(" / ⟪001913⟫ "))) + R.str(R.at($.lvl, "msp")))) + R.str("\r"))) + R.str("⟪001285⟫ "))) + R.str(R.at($.lvl, "att")))) + R.str(" / ⟪011614⟫ "))) + R.str(R.at($.lvl, "skill")))) + R.str(" | ⟪007727⟫ "))) + R.str(R.at($.lvl, "money")))) + R.str(" ⟪000047⟫"));
    R.child(R.slot($, "row"), "level_desc").value = (R.str((R.str((R.str((R.str((R.str((R.str((R.str((R.str("<span class=\"") + R.str($.lvl_cls))) + R.str("\" tooltip=\""))) + R.str(c.f.vncreation_html($.lvl_tip)))) + R.str("\">"))) + R.str(R.at($.lvl, "name")))) + R.str(" (Lv."))) + R.str(R.at($.lvl, "lvl")))) + R.str(")</span>"));
    R.child(R.slot($, "row"), "level_detail").value = (R.str((R.str((R.str((R.str((R.str((R.str((R.str((R.str((R.str((R.str((R.str((R.str("Lv.") + R.str(R.at($.lvl, "lvl")))) + R.str(" / ⟪001280⟫ "))) + R.str(R.at($.lvl, "mhp")))) + R.str(" / ⟪001913⟫ "))) + R.str(R.at($.lvl, "msp")))) + R.str(" / ⟪001285⟫ "))) + R.str(R.at($.lvl, "att")))) + R.str(" / ⟪011614⟫ "))) + R.str(R.at($.lvl, "skill")))) + R.str(" / ⟪007727⟫ "))) + R.str(R.at($.lvl, "money")))) + R.str(" ⟪000047⟫"));
    $.equip_rows = R.copy(($.equip_parts = R.record()));
    if (R.bool((R.bool(!R.bool(!R.bool(R.lookup($.data, "equip")))) && R.bool(c.f.is_array(R.at($.data, "equip")))))) {
      const _loop3Source = R.at($.data, "equip");
      _loop3: for (const _loop3Key of R.keys(_loop3Source)) {
        c.tick();
        $.slot = _loop3Key;
        $.part = R.copy(_loop3Source[_loop3Key]);
        $.item = R.copy((R.bool((R.bool((R.lookup($.part, "roll") != null)) && R.bool(c.f.is_array(R.at($.part, "roll"))))) ? c.f.array_merge($.part, R.at($.part, "roll")) : $.part));
        $.iview = R.copy(c.f.vncreation_format_item_view($.item, $.cfg));
        $.tier_name = R.copy((R.lookup(R.lookup(R.lookup($.cfg, "equip_levels", true), R.at($.part, "tier"), true), "name", true) ?? ""));
        $.tier_cls = R.copy((R.lookup($.tier_colors, R.at($.part, "tier"), true) ?? "linen"));
        $.slot_label = R.copy((R.lookup(R.lookup($.cfg, "equip_slots", true), $.slot, true) ?? $.slot));
        R.child(R.slot($, "equip_rows"), $.slot).value = R.dict([
          "slot", R.copy($.slot),
          "slot_label", R.copy($.slot_label),
          "tier", R.copy(R.at($.part, "tier")),
          "tier_name", R.copy($.tier_name),
          "tier_cls", R.copy($.tier_cls),
          "name_desc", R.copy(R.at($.iview, "name_desc")),
          "result_desc", R.copy(R.at($.iview, "result_desc"))
        ]);
        R.child(R.slot($, "equip_parts")).value = (R.str((R.str((R.str((R.str((R.str((R.str((R.str((R.str((R.str((R.str("<span class=\"grey\">[") + R.str($.slot_label))) + R.str("·</span><span class=\""))) + R.str($.tier_cls))) + R.str("\">"))) + R.str($.tier_name))) + R.str("</span><span class=\"grey\">]</span> "))) + R.str(R.at($.iview, "name_desc")))) + R.str(" <span class=\"grey\">(</span>"))) + R.str(R.at($.iview, "result_desc")))) + R.str("<span class=\"grey\">)</span>"));
      }
    }
    R.child(R.slot($, "row"), "equip_rows").value = R.copy($.equip_rows);
    R.child(R.slot($, "row"), "equip_desc").value = R.copy((R.bool($.equip_parts) ? c.f.implode("<br>", $.equip_parts) : "<span class=\"grey\">-</span>"));
    $.bag_rows = R.copy(($.bag_parts = R.record()));
    if (R.bool((R.bool(!R.bool(!R.bool(R.lookup($.data, "bag")))) && R.bool(c.f.is_array(R.at($.data, "bag")))))) {
      const _loop4Source = R.at($.data, "bag");
      _loop4: for (const _loop4Key of R.keys(_loop4Source)) {
        c.tick();
        $.slot = _loop4Key;
        $.part = R.copy(_loop4Source[_loop4Key]);
        $.iview = R.copy(c.f.vncreation_format_item_view($.part, $.cfg));
        R.child(R.slot($, "bag_rows"), $.slot).value = R.dict(["slot", R.copy($.slot), "name_desc", R.copy(R.at($.iview, "name_desc")), "result_desc", R.copy(R.at($.iview, "result_desc"))]);
        R.child(R.slot($, "bag_parts")).value = (R.str((R.str((R.str((R.str((R.str((R.str("<span class=\"grey\">[⟪004398⟫") + R.str($.slot))) + R.str("]</span> "))) + R.str(R.at($.iview, "name_desc")))) + R.str(" <span class=\"grey\">(</span>"))) + R.str(R.at($.iview, "result_desc")))) + R.str("<span class=\"grey\">)</span>"));
      }
    }
    R.child(R.slot($, "row"), "bag_rows").value = R.copy($.bag_rows);
    R.child(R.slot($, "row"), "bag_desc").value = R.copy((R.bool($.bag_parts) ? c.f.implode("<br>", $.bag_parts) : "<span class=\"grey\">-</span>"));
    return $.row;
    return null;
  });
  c.declare("vncreation_describe_item", function rule_vncreation_describe_item(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["part","cfg"]);
    $.attrs = R.record();
    const _loop5Source = R.at($.part, "sk");
    _loop5: for (const _loop5Key of R.keys(_loop5Source)) {
      c.tick();
      $.sk = R.copy(_loop5Source[_loop5Key]);
      R.child(R.slot($, "attrs")).value = R.copy((R.lookup(R.lookup($.cfg, "attributes", true), $.sk, true) ?? $.sk));
    }
    return (R.str((R.str((R.str((R.str((R.str((R.str((R.str((R.str(R.at($.part, "name")) + R.str(" / "))) + R.str((R.lookup(R.lookup($.cfg, "kinds", true), R.at($.part, "k"), true) ?? R.at($.part, "k"))))) + R.str(" / ⟪007408⟫ "))) + R.str(R.at($.part, "e")))) + R.str(" / ⟪007659⟫ "))) + R.str((R.bool(R.at($.part, "s")) ? R.at($.part, "s") : "∞")))) + R.str(" / "))) + R.str((R.bool($.attrs) ? c.f.implode("、", $.attrs) : "⟪024729⟫")));
    return null;
  });
  c.declare("vncreation_describe", function rule_vncreation_describe(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["kind","data","cfg"]);
    if (R.bool(R.eq($.kind, "item", true))) {
      return R.list([
        R.copy(c.f.vncreation_describe_item($.data, $.cfg)),
        (R.str((R.str((R.str("⟪024730⟫ ") + R.str(R.at($.data, "count")))) + R.str(" ⟪024731⟫"))) + R.str((R.bool(R.eq(R.at($.data, "place"), (-R.num(1)), true)) ? "⟪014713⟫" : (R.lookup(R.lookup($.cfg, "places", true), R.at($.data, "place"), true) ?? "⟪024728⟫"))))
      ]);
    }
    $.level = R.copy(R.at(R.at($.cfg, "npc_levels"), R.at($.data, "level")));
    $.lines = R.list([
      (R.str((R.str((R.str((R.str((R.str((R.str((R.str((R.str((R.str((R.str((R.str((R.str((R.str((R.str(R.at($.data, "name")) + R.str(" / "))) + R.str(R.at($.level, "name")))) + R.str(" / Lv."))) + R.str(R.at($.level, "lvl")))) + R.str(" / ⟪001280⟫ "))) + R.str(R.at($.level, "mhp")))) + R.str(" / ⟪001913⟫ "))) + R.str(R.at($.level, "msp")))) + R.str(" / ⟪001285⟫ "))) + R.str(R.at($.level, "att")))) + R.str(" / ⟪011614⟫ "))) + R.str(R.at($.level, "skill")))) + R.str(" / ⟪007727⟫ "))) + R.str(R.at($.level, "money")))
    ]);
    const _loop6Source = R.at($.data, "equip");
    _loop6: for (const _loop6Key of R.keys(_loop6Source)) {
      c.tick();
      $.slot = _loop6Key;
      $.part = R.copy(_loop6Source[_loop6Key]);
      $.item = R.copy(c.f.array_merge($.part, R.at($.part, "roll")));
      R.child(R.slot($, "lines")).value = (R.str((R.str((R.str((R.str(R.at(R.at($.cfg, "equip_slots"), $.slot)) + R.str("（"))) + R.str(R.at(R.at(R.at($.cfg, "equip_levels"), R.at($.part, "tier")), "name")))) + R.str("）："))) + R.str(c.f.vncreation_describe_item($.item, $.cfg)));
    }
    const _loop7Source = R.at($.data, "bag");
    _loop7: for (const _loop7Key of R.keys(_loop7Source)) {
      c.tick();
      $.slot = _loop7Key;
      $.part = R.copy(_loop7Source[_loop7Key]);
      R.child(R.slot($, "lines")).value = (R.str((R.str((R.str("⟪004398⟫ ") + R.str($.slot))) + R.str("："))) + R.str(c.f.vncreation_describe_item($.part, $.cfg)));
    }
    return $.lines;
    return null;
  });
  c.declare("vncreation_form_data", function rule_vncreation_form_data(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["kind","input","cfg"]);
    $.blank = R.dict(["name", "", "k", "HH", "e", 1, "s", 1, "sk", R.record()]);
    if (R.bool(!R.bool(c.f.is_array($.input)))) {
      $.input = R.record();
    }
    if (R.bool(R.eq($.kind, "item", true))) {
      return c.f.array_replace($.blank, R.dict(["count", 1, "place", (-R.num(1))]), $.input);
    }
    $.data = R.dict(["name", R.copy((R.lookup($.input, "name", true) ?? "")), "level", R.copy((R.lookup($.input, "level", true) ?? 1)), "equip", R.record(), "bag", R.record()]);
    const _loop8Source = R.at($.cfg, "equip_slots");
    _loop8: for (const _loop8Key of R.keys(_loop8Source)) {
      c.tick();
      $.slot = _loop8Key;
      $.label = R.copy(_loop8Source[_loop8Key]);
      $.part = R.copy((R.lookup(R.lookup($.input, "equip", true), $.slot, true) ?? R.record()));
      R.child(R.child(R.slot($, "data"), "equip"), $.slot).value = R.copy(c.f.array_replace(R.dict(["name", "", "tier", 0, "k", R.copy(R.at(R.at(R.at($.cfg, "equip_kinds"), $.slot), 0))]), (R.bool(c.f.is_array($.part)) ? $.part : R.record())));
    }
    _loop9: for (($.i = 1); R.bool(((R.cmp($.i, 6) <= 0))); R.increment(R.slot($, "i"), 1, true)) {
      c.tick();
      $.part = R.copy((R.lookup(R.lookup($.input, "bag", true), $.i, true) ?? R.record()));
      R.child(R.child(R.slot($, "data"), "bag"), $.i).value = R.copy(c.f.array_replace($.blank, (R.bool(c.f.is_array($.part)) ? $.part : R.record())));
    }
    return $.data;
    return null;
  });
  c.declare("vncreation_int", function rule_vncreation_int(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["value","min","max"]);
    if (R.bool((R.bool((R.bool((R.bool((R.bool(!R.bool(c.f.is_string($.value))) && R.bool(!R.bool(c.f.is_int($.value))))) || R.bool(!R.bool(c.f.preg_match("/^-?[0-9]+$/D", R.str($.value)))))) || R.bool((R.cmp($.value, $.min) < 0)))) || R.bool((R.cmp($.value, $.max) > 0))))) {
      throw c.create("InvalidArgumentException", [(R.str((R.str((R.str((R.str("⟪017697⟫ ") + R.str($.min))) + R.str("～"))) + R.str($.max))) + R.str(" ⟪017698⟫"))]);
    }
    return R.int($.value);
    return null;
  });
  c.declare("vncreation_name", function rule_vncreation_name(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["value","max"]);
    if (_args.length <= 1) $.max = 30;
    if (R.bool((R.bool(!R.bool(c.f.is_string($.value))) || R.bool(!R.bool(c.f.preg_match("//u", $.value)))))) {
      throw c.create("InvalidArgumentException", ["⟪024732⟫"]);
    }
    $.value = R.copy(c.f.trim($.value));
    if (R.bool((R.bool((R.bool((R.bool(R.eq($.value, "", true)) || R.bool(R.eq($.value, "0", true)))) || R.bool((R.cmp(c.f.mb_strlen($.value, "UTF-8"), $.max) > 0)))) || R.bool(c.f.preg_match("/[<>\\x22\\x27\\\\&,;#|\\p{C}]/u", $.value))))) {
      throw c.create("InvalidArgumentException", [(R.str((R.str("⟪024733⟫") + R.str($.max))) + R.str(" ⟪024734⟫"))]);
    }
    return $.value;
    return null;
  });
  c.declare("vncreation_item", function rule_vncreation_item(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["input","cfg"]);
    if (R.bool(!R.bool(c.f.is_array($.input)))) {
      throw c.create("InvalidArgumentException", ["⟪024735⟫"]);
    }
    $.item = R.dict(["name", R.copy(c.f.vncreation_name((R.lookup($.input, "name", true) ?? ""))), "k", R.copy((R.lookup($.input, "k", true) ?? ""))]);
    if (R.bool((R.bool(!R.bool(c.f.is_string(R.at($.item, "k")))) || R.bool(!R.bool((R.lookup(R.lookup($.cfg, "kinds", true), R.at($.item, "k")) != null)))))) {
      throw c.create("InvalidArgumentException", ["⟪024736⟫"]);
    }
    R.child(R.slot($, "item"), "e").value = R.copy(c.f.vncreation_int((R.lookup($.input, "e", true) ?? ""), 1, 16777214));
    R.child(R.slot($, "item"), "s").value = R.copy(c.f.vncreation_int((R.lookup($.input, "s", true) ?? ""), 0, 65535));
    $.sk = R.copy((R.lookup($.input, "sk", true) ?? R.record()));
    if (R.bool((R.bool(!R.bool(c.f.is_array($.sk))) || R.bool((R.cmp(c.f.count($.sk), R.at($.cfg, "max_sk")) > 0))))) {
      throw c.create("InvalidArgumentException", [(R.str((R.str("⟪024737⟫ ") + R.str(R.at($.cfg, "max_sk")))) + R.str(" ⟪024738⟫"))]);
    }
    const _loop10Source = $.sk;
    _loop10: for (const _loop10Key of R.keys(_loop10Source)) {
      c.tick();
      $.key = R.copy(_loop10Source[_loop10Key]);
      if (R.bool((R.bool(!R.bool(c.f.is_string($.key))) || R.bool(!R.bool((R.lookup(R.lookup($.cfg, "attributes", true), $.key) != null)))))) {
        throw c.create("InvalidArgumentException", ["⟪024739⟫"]);
      }
    }
    R.child(R.slot($, "item"), "sk").value = R.copy(c.f.array_values(c.f.array_unique($.sk)));
    c.f.sort(R.child(R.slot($, "item"), "sk"));
    return $.item;
    return null;
  });
  c.declare("vncreation_normalize", function rule_vncreation_normalize(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["kind","input","cfg"]);
    if (R.bool(!R.bool(c.f.is_array($.input)))) {
      throw c.create("InvalidArgumentException", ["⟪024740⟫"]);
    }
    if (R.bool(R.eq($.kind, "item", true))) {
      $.data = R.copy(c.f.vncreation_item($.input, $.cfg));
      R.child(R.slot($, "data"), "count").value = R.copy(c.f.vncreation_int((R.lookup($.input, "count", true) ?? ""), 1, R.at($.cfg, "max_count")));
      R.child(R.slot($, "data"), "place").value = R.copy(c.f.vncreation_int((R.lookup($.input, "place", true) ?? ""), (-R.num(1)), 255));
      if (R.bool((R.bool(!R.eq(R.at($.data, "place"), (-R.num(1)), true)) && R.bool(!R.bool((R.lookup(R.lookup($.cfg, "places", true), R.at($.data, "place")) != null)))))) {
        throw c.create("InvalidArgumentException", ["⟪024741⟫"]);
      }
      return $.data;
    }
    if (R.bool(!R.eq($.kind, "npc", true))) {
      throw c.create("InvalidArgumentException", ["⟪024742⟫"]);
    }
    $.data = R.dict(["name", R.copy(c.f.vncreation_name((R.lookup($.input, "name", true) ?? ""), 40))]);
    R.child(R.slot($, "data"), "level").value = R.copy(c.f.vncreation_int((R.lookup($.input, "level", true) ?? ""), 1, c.f.count(R.at($.cfg, "npc_levels"))));
    R.child(R.slot($, "data"), "equip").value = R.copy((R.child(R.slot($, "data"), "bag").value = R.record()));
    const _loop11Source = R.at($.cfg, "equip_slots");
    _loop11: for (const _loop11Key of R.keys(_loop11Source)) {
      c.tick();
      $.slot = _loop11Key;
      $.label = R.copy(_loop11Source[_loop11Key]);
      $.part = R.copy((R.lookup(R.lookup($.input, "equip", true), $.slot, true) ?? R.record()));
      if (R.bool(!R.bool(c.f.is_array($.part)))) {
        throw c.create("InvalidArgumentException", ["⟪024743⟫"]);
      }
      $.tier = R.copy(c.f.vncreation_int((R.lookup($.part, "tier", true) ?? 0), 0, c.f.count(R.at($.cfg, "equip_levels"))));
      if (R.bool(!R.bool($.tier))) {
        continue _loop11;
      }
      $.k = R.copy((R.lookup($.part, "k", true) ?? ""));
      if (R.bool((R.bool(!R.bool(c.f.is_string($.k))) || R.bool(!R.bool(c.f.in_array($.k, R.at(R.at($.cfg, "equip_kinds"), $.slot), true)))))) {
        throw c.create("InvalidArgumentException", [(R.str($.label) + R.str("⟪024744⟫"))]);
      }
      R.child(R.child(R.slot($, "data"), "equip"), $.slot).value = R.dict(["name", R.copy(c.f.vncreation_name((R.lookup($.part, "name", true) ?? ""))), "k", R.copy($.k), "tier", R.copy($.tier)]);
    }
    _loop12: for (($.i = 1); R.bool(((R.cmp($.i, 6) <= 0))); R.increment(R.slot($, "i"), 1, true)) {
      c.tick();
      $.part = R.copy((R.lookup(R.lookup($.input, "bag", true), $.i, true) ?? R.record()));
      if (R.bool(!R.bool(c.f.is_array($.part)))) {
        throw c.create("InvalidArgumentException", ["⟪024745⟫"]);
      }
      if (R.bool((R.bool((R.lookup($.part, "name") != null)) && R.bool(!R.eq(R.at($.part, "name"), "", true))))) {
        R.child(R.child(R.slot($, "data"), "bag"), $.i).value = R.copy(c.f.vncreation_item($.part, $.cfg));
      }
    }
    return $.data;
    return null;
  });
  c.declare("vncreation_item_cost", function rule_vncreation_item_cost(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["item","cfg","base"]);
    $.durability = R.copy((R.bool(R.at($.item, "s")) ? (R.num((R.num(R.at($.item, "s")) - R.num(1))) * R.num(R.at($.cfg, "durability_cost"))) : R.add((R.num(65535) * R.num(R.at($.cfg, "durability_cost"))), R.at($.cfg, "infinite_cost"))));
    return R.add(R.add(R.add($.base, (R.num((R.num(R.at($.item, "e")) - R.num(1))) * R.num(R.at($.cfg, "effect_cost")))), $.durability), (R.num(c.f.count(R.at($.item, "sk"))) * R.num(R.at($.cfg, "attribute_cost"))));
    return null;
  });
  c.declare("vncreation_price", function rule_vncreation_price(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["kind","data","cfg"]);
    if (R.bool(R.eq($.kind, "item", true))) {
      return (R.num(c.f.vncreation_item_cost($.data, $.cfg, R.at($.cfg, "item_base"))) * R.num(R.at($.data, "count")));
    }
    $.cost = R.copy(R.at(R.at(R.at($.cfg, "npc_levels"), R.at($.data, "level")), "cost"));
    const _loop13Source = R.at($.data, "equip");
    _loop13: for (const _loop13Key of R.keys(_loop13Source)) {
      c.tick();
      $.part = R.copy(_loop13Source[_loop13Key]);
      R.modify(R.slot($, "cost"), "+", R.at(R.at(R.at($.cfg, "equip_levels"), R.at($.part, "tier")), "cost"));
    }
    const _loop14Source = R.at($.data, "bag");
    _loop14: for (const _loop14Key of R.keys(_loop14Source)) {
      c.tick();
      $.part = R.copy(_loop14Source[_loop14Key]);
      R.modify(R.slot($, "cost"), "+", c.f.vncreation_item_cost($.part, $.cfg, R.at($.cfg, "bag_base")));
    }
    return $.cost;
    return null;
  });
  c.declare("vncreation_edit_cost", function rule_vncreation_edit_cost(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["kind","data","old","cfg"]);
    if (R.bool(R.eq($.old, null, true))) {
      return c.f.vncreation_price($.kind, $.data, $.cfg);
    }
    if (R.bool(R.eq($.kind, "item", true))) {
      return R.add((R.num(c.f.max(0, (R.num(R.at($.data, "count")) - R.num(R.at($.old, "count"))))) * R.num(c.f.vncreation_item_cost($.data, $.cfg, R.at($.cfg, "item_base")))), (R.num(c.f.min(R.at($.data, "count"), R.at($.old, "count"))) * R.num(c.f.vncreation_item_upgrade_cost($.data, $.old, $.cfg))));
    }
    $.cost = R.copy(c.f.max(0, (R.num(R.at(R.at(R.at($.cfg, "npc_levels"), R.at($.data, "level")), "cost")) - R.num(R.at(R.at(R.at($.cfg, "npc_levels"), R.at($.old, "level")), "cost")))));
    const _loop15Source = R.at($.data, "equip");
    _loop15: for (const _loop15Key of R.keys(_loop15Source)) {
      c.tick();
      $.slot = _loop15Key;
      $.part = R.copy(_loop15Source[_loop15Key]);
      $.previous = R.copy((R.lookup(R.lookup($.old, "equip", true), $.slot, true) ?? null));
      R.modify(R.slot($, "cost"), "+", c.f.max(0, (R.num(R.at(R.at(R.at($.cfg, "equip_levels"), R.at($.part, "tier")), "cost")) - R.num((R.bool($.previous) ? R.at(R.at(R.at($.cfg, "equip_levels"), R.at($.previous, "tier")), "cost") : 0)))));
      if (R.bool((R.bool($.previous) && R.bool((R.bool(!R.eq(R.at($.previous, "tier"), R.at($.part, "tier"), true)) || R.bool(!R.eq(R.at($.previous, "k"), R.at($.part, "k"), true))))))) {
        R.modify(R.slot($, "cost"), "+", (R.num(R.at($.part, "tier")) * R.num(R.at($.cfg, "reroll_cost"))));
      }
    }
    const _loop16Source = R.at($.data, "bag");
    _loop16: for (const _loop16Key of R.keys(_loop16Source)) {
      c.tick();
      $.slot = _loop16Key;
      $.part = R.copy(_loop16Source[_loop16Key]);
      R.modify(R.slot($, "cost"), "+", (R.bool((R.lookup(R.lookup($.old, "bag", true), $.slot) != null)) ? c.f.vncreation_item_upgrade_cost($.part, R.at(R.at($.old, "bag"), $.slot), $.cfg) : c.f.vncreation_item_cost($.part, $.cfg, R.at($.cfg, "bag_base"))));
    }
    return $.cost;
    return null;
  });
  c.declare("vncreation_item_upgrade_cost", function rule_vncreation_item_upgrade_cost(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["item","old","cfg"]);
    $.cost = (R.num(c.f.max(0, (R.num(R.at($.item, "e")) - R.num(R.at($.old, "e"))))) * R.num(R.at($.cfg, "effect_cost")));
    $.new_s = R.copy((R.bool(R.at($.item, "s")) ? (R.num((R.num(R.at($.item, "s")) - R.num(1))) * R.num(R.at($.cfg, "durability_cost"))) : R.add((R.num(65535) * R.num(R.at($.cfg, "durability_cost"))), R.at($.cfg, "infinite_cost"))));
    $.old_s = R.copy((R.bool(R.at($.old, "s")) ? (R.num((R.num(R.at($.old, "s")) - R.num(1))) * R.num(R.at($.cfg, "durability_cost"))) : R.add((R.num(65535) * R.num(R.at($.cfg, "durability_cost"))), R.at($.cfg, "infinite_cost"))));
    return R.add(R.add($.cost, c.f.max(0, (R.num($.new_s) - R.num($.old_s)))), (R.num(c.f.max(0, (R.num(c.f.count(R.at($.item, "sk"))) - R.num(c.f.count(R.at($.old, "sk")))))) * R.num(R.at($.cfg, "attribute_cost"))));
    return null;
  });
  c.declare("vncreation_roll", function rule_vncreation_roll(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["slot","tier","cfg"]);
    $.level = R.copy(R.at(R.at($.cfg, "equip_levels"), $.tier));
    $.pools = R.copy(R.at(R.at($.cfg, "rolls"), (R.bool(R.eq($.slot, "wep", true)) ? "weapon" : "armor")));
    $.sk = R.record();
    const _loop17Source = $.pools;
    _loop17: for (const _loop17Key of R.keys(_loop17Source)) {
      c.tick();
      $.rarity = _loop17Key;
      $.pool = R.copy(_loop17Source[_loop17Key]);
      c.f.shuffle(R.slot($, "pool"));
      $.sk = R.copy(c.f.array_merge($.sk, c.f.array_slice($.pool, 0, R.at($.level, $.rarity))));
    }
    c.f.sort(R.slot($, "sk"));
    return R.dict(["e", R.copy(R.at($.level, "e")), "s", R.copy(R.at($.level, "s")), "sk", R.copy($.sk)]);
    return null;
  });
  c.declare("vncreation_get", function rule_vncreation_get(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["id"]);
    try {
      R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
      R.alias(R.slot($, "gtablepre"), R.slot(c.globals, "gtablepre"));
      $.id = R.int($.id);
      $.result = R.copy($.db.query(("SELECT * FROM " + R.str($.gtablepre) + "vncreation WHERE id=" + R.str($.id))));
      return $.db.fetch_array($.result);
      return null;
    } finally { R.release($); }
  });
  c.declare("vncreation_stamp", function rule_vncreation_stamp(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["row"]);
    return (R.bool($.row) ? c.f.hash("sha256", (R.str((R.str((R.str((R.str((R.str((R.str((R.str((R.str(R.at($.row, "content")) + R.str("|"))) + R.str(R.at($.row, "status")))) + R.str("|"))) + R.str(R.at($.row, "spent")))) + R.str("|"))) + R.str(R.at($.row, "note")))) + R.str("|"))) + R.str(R.at($.row, "updated")))) : "");
    return null;
  });
  c.declare("vncreation_start_session", function rule_vncreation_start_session(..._args) {
    const $ = R.bindArgs(R.scope(), _args, []);
    if (R.bool(R.eq(c.f.session_status(), c.constant("PHP_SESSION_ACTIVE"), true))) {
      return null;
    }
    if (R.bool(!R.bool(c.f.session_start(R.dict(["use_strict_mode", 1, "cookie_httponly", true, "cookie_samesite", "Lax"]))))) {
      c.f.gexit("⟪024746⟫", "/include/vnworld/vncreation.func.php", 344);
    }
    return null;
  });
  c.declare("vncreation_form_token", function rule_vncreation_form_token(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["context","row"]);
    if (_args.length <= 1) $.row = null;
    if (R.bool(!R.bool((R.lookup(c.globals._SESSION, "vncreation_forms") != null)))) {
      R.child(R.slot(c.globals, "_SESSION"), "vncreation_forms").value = R.record();
    }
    $.token = R.copy(c.f.bin2hex(c.f.random_bytes(24)));
    R.child(R.child(R.slot(c.globals, "_SESSION"), "vncreation_forms"), $.token).value = R.list([R.copy($.context), R.copy(c.f.vncreation_stamp($.row))]);
    if (R.bool((R.cmp(c.f.count(R.at(c.globals._SESSION, "vncreation_forms")), 80) > 0))) {
      c.f.array_shift(R.child(R.slot(c.globals, "_SESSION"), "vncreation_forms"));
    }
    return $.token;
    return null;
  });
  c.declare("vncreation_check_token", function rule_vncreation_check_token(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["token","context"]);
    if (R.bool((R.bool((R.bool(!R.bool(c.f.is_string($.token))) || R.bool(!R.bool((R.lookup(R.lookup(c.globals._SESSION, "vncreation_forms", true), $.token) != null))))) || R.bool(!R.eq(R.at(R.at(R.at(c.globals._SESSION, "vncreation_forms"), $.token), 0), $.context, true))))) {
      throw c.create("InvalidArgumentException", ["⟪024747⟫"]);
    }
    return R.at(R.at(R.at(c.globals._SESSION, "vncreation_forms"), $.token), 1);
    return null;
  });
  c.declare("vncreation_save", function rule_vncreation_save(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["user","kind","id","action","input","stamp","cfg"]);
    try {
      R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
      R.alias(R.slot($, "gtablepre"), R.slot(c.globals, "gtablepre"));
      R.alias(R.slot($, "now"), R.slot(c.globals, "now"));
      if (R.bool(!R.bool(R.at($.cfg, "enabled")))) {
        throw c.create("InvalidArgumentException", ["⟪024748⟫"]);
      }
      $.id = R.copy(c.f.vncreation_int($.id, 0, 2147483647));
      $.uid = R.int(R.at($.user, "uid"));
      if (R.bool(!R.bool(c.f.in_array($.action, R.list(["save", "reroll"]), true)))) {
        throw c.create("InvalidArgumentException", ["⟪018248⟫"]);
      }
      $.db.query(("LOCK TABLES " + R.str($.gtablepre) + "users WRITE, " + R.str($.gtablepre) + "vncreation WRITE"));
      try {
        $.result = R.copy($.db.query(("SELECT * FROM " + R.str($.gtablepre) + "users WHERE uid=" + R.str($.uid))));
        $.current = R.copy($.db.fetch_array($.result));
        if (R.bool((R.bool((R.bool(!R.bool($.current)) || R.bool(!R.eq(R.at($.current, "password"), R.at($.user, "password"), true)))) || R.bool((R.cmp(R.at($.current, "groupid"), 0) <= 0))))) {
          throw c.create("InvalidArgumentException", ["⟪024749⟫"]);
        }
        $.row = R.copy((R.bool($.id) ? c.f.vncreation_get($.id) : null));
        if (R.bool((R.bool($.id) && R.bool((R.bool((R.bool(!R.bool($.row)) || R.bool(!R.eq(R.int(R.at($.row, "uid")), $.uid, true)))) || R.bool(!R.eq(R.at($.row, "kind"), $.kind, true))))))) {
          throw c.create("InvalidArgumentException", ["⟪024750⟫"]);
        }
        if (R.bool(!R.eq(c.f.vncreation_stamp($.row), $.stamp, true))) {
          throw c.create("InvalidArgumentException", ["⟪024751⟫"]);
        }
        $.old = R.copy((R.bool($.row) ? c.f.json_decode(R.at($.row, "content"), true) : null));
        if (R.bool(R.eq($.action, "reroll", true))) {
          $.slot = R.copy((R.lookup($.input, "slot", true) ?? ""));
          if (R.bool((R.bool((R.bool((R.bool(!R.eq($.kind, "npc", true)) || R.bool(!R.bool($.old)))) || R.bool(!R.bool(c.f.is_string($.slot))))) || R.bool(!R.bool((R.lookup(R.lookup($.old, "equip", true), $.slot) != null)))))) {
            throw c.create("InvalidArgumentException", ["⟪024752⟫"]);
          }
          $.data = R.copy($.old);
          $.tier = R.copy(R.at(R.at(R.at($.data, "equip"), $.slot), "tier"));
          if (R.bool((R.cmp($.tier, 2) < 0))) {
            throw c.create("InvalidArgumentException", ["⟪024753⟫"]);
          }
          R.child(R.child(R.child(R.slot($, "data"), "equip"), $.slot), "roll").value = R.copy(c.f.vncreation_roll($.slot, $.tier, $.cfg));
          $.cost = (R.num($.tier) * R.num(R.at($.cfg, "reroll_cost")));
        } else {
          $.data = R.copy(c.f.vncreation_normalize($.kind, $.input, $.cfg));
          $.cost = R.copy(c.f.vncreation_edit_cost($.kind, $.data, $.old, $.cfg));
          if (R.bool(R.eq($.kind, "npc", true))) {
            const _loop18Source = R.at($.data, "equip");
            _loop18: for (const _loop18Key of R.keys(_loop18Source)) {
              c.tick();
              $.slot = _loop18Key;
              R.alias(R.slot($, "part"), R.slot(_loop18Source, _loop18Key));
              $.previous = R.copy((R.lookup(R.lookup($.old, "equip", true), $.slot, true) ?? null));
              R.child(R.slot($, "part"), "roll").value = R.copy((R.bool((R.bool((R.bool($.previous) && R.bool(R.eq(R.at($.previous, "tier"), R.at($.part, "tier"), true)))) && R.bool(R.eq(R.at($.previous, "k"), R.at($.part, "k"), true)))) ? R.at($.previous, "roll") : c.f.vncreation_roll($.slot, R.at($.part, "tier"), $.cfg)));
            }
            R.remove($, "part");
          }
        }
        $.content = R.copy(c.f.json_encode($.data, c.constant("JSON_UNESCAPED_UNICODE")));
        if (R.bool(R.eq($.content, false, true))) {
          throw c.create("InvalidArgumentException", ["⟪024754⟫"]);
        }
        if (R.bool((R.cmp($.cost, R.int(R.at($.current, "credits2"))) > 0))) {
          throw c.create("InvalidArgumentException", [(R.str((R.str("⟪024755⟫ ") + R.str($.cost))) + R.str(" ⟪017386⟫"))]);
        }
        if (R.bool((R.bool($.cost) && R.bool((R.bool(!R.bool($.db.query(("UPDATE " + R.str($.gtablepre) + "users SET credits2=credits2-" + R.str($.cost) + " WHERE uid=" + R.str($.uid) + " AND credits2>=" + R.str($.cost)), "SILENT"))) || R.bool(!R.eq($.db.affected_rows(), 1, true))))))) {
          throw c.create("RuntimeException", ["⟪024756⟫"]);
        }
        $.content_sql = (R.str((R.str("X'") + R.str(c.f.bin2hex($.content)))) + R.str("'"));
        $.spent = R.add((R.bool($.row) ? R.int(R.at($.row, "spent")) : 0), $.cost);
        if (R.bool($.row)) {
          $.sql = ("UPDATE " + R.str($.gtablepre) + "vncreation SET content=" + R.str($.content_sql) + ",status=0,note='',spent=" + R.str($.spent) + ",updated=" + R.str($.now) + " WHERE id=" + R.str($.id));
        } else {
          $.creator_sql = (R.str((R.str("X'") + R.str(c.f.bin2hex(R.at($.current, "username"))))) + R.str("'"));
          $.sql = ("INSERT INTO " + R.str($.gtablepre) + "vncreation (uid,creator,kind,status,content,spent,note,updated) VALUES (" + R.str($.uid) + "," + R.str($.creator_sql) + ",'" + R.str($.kind) + "',0," + R.str($.content_sql) + "," + R.str($.spent) + ",''," + R.str($.now) + ")");
        }
        try {
          $.saved = R.copy($.db.query($.sql, "SILENT"));
        } catch (_error) {
          if (c.catches(_error, "Exception")) {
            $.e = _error;
            $.saved = false;
          } else throw _error;
        }
        if (R.bool(!R.bool($.saved))) {
          if (R.bool($.cost)) {
            $.db.query(("UPDATE " + R.str($.gtablepre) + "users SET credits2=credits2+" + R.str($.cost) + " WHERE uid=" + R.str($.uid)));
          }
          throw c.create("RuntimeException", ["⟪024757⟫"]);
        }
        if (R.bool(!R.bool($.id))) {
          $.id = R.copy($.db.insert_id());
        }
        return R.dict(["id", R.copy($.id), "cost", R.copy($.cost), "balance", (R.num(R.int(R.at($.current, "credits2"))) - R.num($.cost))]);
      } finally {
        $.db.query("UNLOCK TABLES");
      }
      return null;
    } finally { R.release($); }
  });
  c.declare("vncreation_review", function rule_vncreation_review(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["user","id","status","note","stamp"]);
    try {
      R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
      R.alias(R.slot($, "gtablepre"), R.slot(c.globals, "gtablepre"));
      R.alias(R.slot($, "now"), R.slot(c.globals, "now"));
      R.alias(R.slot($, "gamefounder"), R.slot(c.globals, "gamefounder"));
      $.id = R.copy(c.f.vncreation_int($.id, 1, 2147483647));
      $.status = R.copy(c.f.vncreation_int($.status, 0, 2));
      if (R.bool((R.bool((R.bool(!R.bool(c.f.is_string($.note))) || R.bool(!R.bool(c.f.preg_match("//u", $.note))))) || R.bool((R.cmp(c.f.mb_strlen($.note, "UTF-8"), 255) > 0))))) {
        throw c.create("InvalidArgumentException", ["⟪024758⟫"]);
      }
      $.uid = R.int(R.at($.user, "uid"));
      $.db.query(("LOCK TABLES " + R.str($.gtablepre) + "users READ, " + R.str($.gtablepre) + "vncreation WRITE"));
      try {
        $.result = R.copy($.db.query(("SELECT * FROM " + R.str($.gtablepre) + "users WHERE uid=" + R.str($.uid))));
        $.current = R.copy($.db.fetch_array($.result));
        if (R.bool((R.bool((R.bool(!R.bool($.current)) || R.bool(!R.eq(R.at($.current, "password"), R.at($.user, "password"), true)))) || R.bool((R.bool((R.cmp(R.at($.current, "groupid"), 5) < 0)) && R.bool(!R.eq(R.at($.current, "username"), $.gamefounder, true))))))) {
          throw c.create("InvalidArgumentException", ["⟪024759⟫"]);
        }
        $.row = R.copy(c.f.vncreation_get($.id));
        if (R.bool((R.bool(!R.bool($.row)) || R.bool(!R.eq(c.f.vncreation_stamp($.row), $.stamp, true))))) {
          throw c.create("InvalidArgumentException", ["⟪024760⟫"]);
        }
        $.note_sql = (R.str((R.str("X'") + R.str(c.f.bin2hex($.note)))) + R.str("'"));
        $.db.query(("UPDATE " + R.str($.gtablepre) + "vncreation SET status=" + R.str($.status) + ",note=" + R.str($.note_sql) + ",updated=" + R.str($.now) + " WHERE id=" + R.str($.id)));
      } finally {
        $.db.query("UNLOCK TABLES");
      }
      return null;
    } finally { R.release($); }
  });
  c.declare("vncreation_set_count", function rule_vncreation_set_count(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["value","cfg"]);
    if (R.bool(!R.bool(R.at($.cfg, "enabled")))) {
      throw c.create("InvalidArgumentException", ["⟪024761⟫"]);
    }
    $.value = R.copy(c.f.vncreation_int($.value, 0, 100));
    $.lock = R.copy(c.f.fopen((R.str(c.constant("GAME_ROOT")) + R.str("./gamedata/process.lock")), "ab"));
    if (R.bool((R.bool(!R.bool($.lock)) || R.bool(!R.bool(c.f.flock($.lock, c.constant("LOCK_EX"))))))) {
      throw c.create("RuntimeException", ["⟪024762⟫"]);
    }
    try {
      $.text = R.copy(c.f.file_get_contents(R.at($.cfg, "file")));
      $.text = R.copy(c.f.preg_replace("/\\$vncreation_npc_count\\s*=\\s*\\d+;/", (R.str((R.str("\\$vncreation_npc_count = ") + R.str($.value))) + R.str(";")), $.text, 1, R.slot($, "changed")));
      if (R.bool((R.bool(!R.bool($.changed)) || R.bool(!R.eq(c.f.file_put_contents(R.at($.cfg, "file"), $.text, c.constant("LOCK_EX")), c.f.strlen($.text), true))))) {
        throw c.create("RuntimeException", ["⟪024763⟫"]);
      }
      if (R.bool(c.f.function_exists("opcache_invalidate"))) {
        c.f.opcache_invalidate(R.at($.cfg, "file"), true);
      }
    } finally {
      c.f.flock($.lock, c.constant("LOCK_UN"));
      c.f.fclose($.lock);
    }
    return null;
  });
  c.declare("vncreation_npc_data", function rule_vncreation_npc_data(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data","cfg","number"]);
    try {
      R.alias(R.slot($, "now"), R.slot(c.globals, "now"));
      R.alias(R.slot($, "baseexp"), R.slot(c.globals, "baseexp"));
      R.alias(R.slot($, "nosta"), R.slot(c.globals, "nosta"));
      $.npc = R.copy(c.f.get_npcinit());
      $.stats = R.copy(R.at(R.at($.cfg, "npc_levels"), R.at($.data, "level")));
      const _loop19Source = R.list(["lvl", "mhp", "msp", "att", "def", "money"]);
      _loop19: for (const _loop19Key of R.keys(_loop19Source)) {
        c.tick();
        $.key = R.copy(_loop19Source[_loop19Key]);
        R.child(R.slot($, "npc"), $.key).value = R.copy(R.at($.stats, $.key));
      }
      R.child(R.slot($, "npc"), "name").value = R.copy(R.at($.data, "name"));
      R.child(R.slot($, "npc"), "type").value = 95;
      R.child(R.slot($, "npc"), "sNo").value = R.copy($.number);
      R.child(R.slot($, "npc"), "endtime").value = R.copy($.now);
      R.child(R.slot($, "npc"), "hp").value = R.copy(R.at($.npc, "mhp"));
      R.child(R.slot($, "npc"), "sp").value = R.copy(R.at($.npc, "msp"));
      R.child(R.slot($, "npc"), "state").value = 0;
      R.child(R.slot($, "npc"), "exp").value = R.copy(c.f.min(65535, c.f.round((R.num((R.num(2) * R.num(R.at($.npc, "lvl")))) * R.num($.baseexp)))));
      R.child(R.slot($, "npc"), "pls").value = R.copy(c.f.array_rand(R.at($.cfg, "places")));
      const _loop20Source = R.list(["p", "k", "g", "c", "d", "f"]);
      _loop20: for (const _loop20Key of R.keys(_loop20Source)) {
        c.tick();
        $.key = R.copy(_loop20Source[_loop20Key]);
        R.child(R.slot($, "npc"), (R.str("w") + R.str($.key))).value = R.copy(R.at($.stats, "skill"));
      }
      const _loop21Source = R.at($.data, "equip");
      _loop21: for (const _loop21Key of R.keys(_loop21Source)) {
        c.tick();
        $.slot = _loop21Key;
        $.part = R.copy(_loop21Source[_loop21Key]);
        R.child(R.slot($, "npc"), $.slot).value = R.copy(R.at($.part, "name"));
        R.child(R.slot($, "npc"), (R.str($.slot) + R.str("k"))).value = R.copy(R.at($.part, "k"));
        R.child(R.slot($, "npc"), (R.str($.slot) + R.str("e"))).value = R.copy(R.at(R.at($.part, "roll"), "e"));
        R.child(R.slot($, "npc"), (R.str($.slot) + R.str("s"))).value = R.copy(R.at(R.at($.part, "roll"), "s"));
        R.child(R.slot($, "npc"), (R.str($.slot) + R.str("sk"))).value = R.copy(c.f.implode("", R.at(R.at($.part, "roll"), "sk")));
        R.child(R.slot($, "npc"), (R.str($.slot) + R.str("para"))).value = "";
      }
      const _loop22Source = R.at($.data, "bag");
      _loop22: for (const _loop22Key of R.keys(_loop22Source)) {
        c.tick();
        $.slot = _loop22Key;
        $.part = R.copy(_loop22Source[_loop22Key]);
        R.child(R.slot($, "npc"), (R.str("itm") + R.str($.slot))).value = R.copy(R.at($.part, "name"));
        R.child(R.slot($, "npc"), (R.str("itmk") + R.str($.slot))).value = R.copy(R.at($.part, "k"));
        R.child(R.slot($, "npc"), (R.str("itme") + R.str($.slot))).value = R.copy(R.at($.part, "e"));
        R.child(R.slot($, "npc"), (R.str("itms") + R.str($.slot))).value = R.copy((R.bool(R.at($.part, "s")) ? R.at($.part, "s") : $.nosta));
        R.child(R.slot($, "npc"), (R.str("itmsk") + R.str($.slot))).value = R.copy(c.f.implode("", R.at($.part, "sk")));
        R.child(R.slot($, "npc"), (R.str("itmpara") + R.str($.slot))).value = "";
      }
      return $.npc;
      return null;
    } finally { R.release($); }
  });
  c.declare("vncreation_spawn", function rule_vncreation_spawn(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["kind"]);
    try {
      R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
      R.alias(R.slot($, "gtablepre"), R.slot(c.globals, "gtablepre"));
      R.alias(R.slot($, "tablepre"), R.slot(c.globals, "tablepre"));
      R.alias(R.slot($, "groomid"), R.slot(c.globals, "groomid"));
      R.alias(R.slot($, "nosta"), R.slot(c.globals, "nosta"));
      R.alias(R.slot($, "gamevars"), R.slot(c.globals, "gamevars"));
      R.alias(R.slot($, "gamecfg"), R.slot(c.globals, "gamecfg"));
      if (R.bool(!R.eq(R.int($.groomid), 0, true))) {
        return null;
      }
      if (R.bool((R.bool(R.eq($.kind, "item", true)) && R.bool(!R.bool(!R.bool(R.lookup($.gamevars, "vncreation_items"))))))) {
        return null;
      }
      c.include(c.f.config("vncreation", $.gamecfg), $, false, false);
      if (R.bool(!R.bool(R.at($.vncreation_cfg, "enabled")))) {
        return null;
      }
      $.cfg = R.copy(c.f.vncreation_config());
      if (R.bool((R.bool(!R.bool(R.at($.cfg, "places"))) || R.bool((R.bool(R.eq($.kind, "npc", true)) && R.bool(!R.bool(R.at($.cfg, "npc_count")))))))) {
        return null;
      }
      c.f.vncreation_ensure_table();
      $.limit = R.copy((R.bool(R.eq($.kind, "npc", true)) ? (R.str(" ORDER BY RAND() LIMIT ") + R.str(c.f.max(0, c.f.min(100, R.int(R.at($.cfg, "npc_count")))))) : ""));
      $.result = R.copy($.db.query((R.str(("SELECT * FROM " + R.str($.gtablepre) + "vncreation WHERE kind='" + R.str($.kind) + "' AND status=1")) + R.str($.limit))));
      $.number = 0;
      _loop23: while (R.bool(($.row = R.copy($.db.fetch_array($.result))))) {
        c.tick();
        $.data = R.copy(c.f.json_decode(R.at($.row, "content"), true));
        if (R.bool(R.eq($.kind, "npc", true))) {
          $.npc = R.copy(c.f.vncreation_npc_data($.data, $.cfg, R.increment(R.slot($, "number"), 1, false)));
          if (R.bool(c.f.function_exists("ruleset_randomize_npc_stats"))) {
            c.f.ruleset_randomize_npc_stats(R.slot($, "npc"));
          }
          if (R.bool((R.bool((R.bool(c.f.function_exists("ruleset_should_randomize_npc")) && R.bool(c.f.ruleset_should_randomize_npc(99)))) && R.bool(c.f.function_exists("ruleset_get_random_npc_location"))))) {
            R.child(R.slot($, "npc"), "pls").value = R.copy(c.f.ruleset_get_random_npc_location(R.at($.cfg, "place_count")));
          }
          $.db.array_insert((R.str($.tablepre) + "players"), c.f.player_format_with_db_structure($.npc));
        } else {
          if (R.bool((R.bool(!R.eq(R.at($.data, "place"), (-R.num(1)), true)) && R.bool(!R.bool((R.lookup(R.lookup($.cfg, "places", true), R.at($.data, "place")) != null)))))) {
            continue _loop23;
          }
          $.random_place = (R.bool(R.eq(R.at($.data, "place"), (-R.num(1)), true)) || R.bool((R.bool(c.f.function_exists("ruleset_should_randomize_item")) && R.bool(c.f.ruleset_should_randomize_item(R.at($.data, "place"), 0, 0)))));
          _loop24: for (($.i = 0); R.bool(((R.cmp($.i, R.at($.data, "count")) < 0))); R.increment(R.slot($, "i"), 1, true)) {
            c.tick();
            $.place = R.copy((R.bool($.random_place) ? c.f.array_rand(R.at($.cfg, "places")) : R.at($.data, "place")));
            $.db.array_insert((R.str($.tablepre) + "mapitem"), R.dict([
              "itm", R.copy(R.at($.data, "name")),
              "itmk", R.copy(R.at($.data, "k")),
              "itme", R.copy(R.at($.data, "e")),
              "itms", R.copy((R.bool(R.at($.data, "s")) ? R.at($.data, "s") : $.nosta)),
              "itmsk", R.copy(c.f.implode("", R.at($.data, "sk"))),
              "pls", R.copy($.place),
              "itmpara", ""
            ]));
          }
        }
      }
      if (R.bool(R.eq($.kind, "item", true))) {
        R.child(R.slot($, "gamevars"), "vncreation_items").value = 1;
        c.f.save_gameinfo();
      }
      return null;
    } finally { R.release($); }
  });
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  return 1;
}
