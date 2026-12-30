// BUFFALO · gamedata/ruleset/FLASH/include/flash.ui.php · f9b507c
import * as R from "../../../../../engine/values.mjs"

export default function run(c, $) {
  c.declare("flash_button", function rule_flash_button(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["label","action","arg","extra","disabled"]);
    if (_args.length <= 2) $.arg = "";
    if (_args.length <= 3) $.extra = "";
    if (_args.length <= 4) $.disabled = false;
    return (R.str((R.str((R.str((R.str((R.str((R.str((R.str((R.str((R.str((R.str("<button type=\"button\" class=\"cmdbutton\" data-action=\"") + R.str(c.f.flash_html($.action)))) + R.str("\" data-arg=\""))) + R.str(c.f.flash_html($.arg)))) + R.str("\" data-extra=\""))) + R.str(c.f.flash_html($.extra)))) + R.str("\""))) + R.str((R.bool($.disabled) ? " disabled" : "")))) + R.str(">"))) + R.str($.label))) + R.str("</button> "));
    return null;
  });
  c.declare("flash_native_template", function rule_flash_native_template(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["p","template_name","vars"]);
    if (_args.length <= 2) $.vars = R.record();
    try {
      R.extract($, c.globals, c.constant("EXTR_SKIP"));
      R.extract($, $.p, c.constant("EXTR_OVERWRITE"));
      R.extract($, $.vars, c.constant("EXTR_OVERWRITE"));
      $.pdata = R.copy($.p);
      c.f.ob_start();
      c.include(c.f.template($.template_name), $, false, false);
      return c.f.ob_get_clean();
      return null;
    } finally { R.release($); }
  });
  c.declare("flash_join_panel", function rule_flash_join_panel(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["user","error"]);
    if (_args.length <= 1) $.error = "";
    try {
      R.alias(R.slot($, "clubinfo"), R.slot(c.globals, "clubinfo"));
      c.include((R.str(c.constant("GAME_ROOT")) + R.str("include/game/clubslct.func.php")), $, true, true);
      $.t1 = R.copy((R.bool($.user) ? c.f.valid_getclublist_t1($.user) : R.record()));
      $.t2 = R.copy((R.bool($.user) ? c.f.valid_getclublist_t2($.user) : R.record()));
      $.html = "<p>⟪010091⟫</p><p>⟪010092⟫</p>";
      if (R.bool(!R.eq($.error, "", true))) {
        R.modify(R.slot($, "html"), ".", (R.str((R.str("<p class=\"yellow\">") + R.str(c.f.flash_html($.error)))) + R.str("</p>")));
      }
      if (R.bool((R.bool((R.bool($.user) && R.bool(!R.bool($.error)))) && R.bool((R.cmp(R.at(c.globals, "gamestate"), 20) >= 0))))) {
        R.modify(R.slot($, "html"), ".", (R.str((R.str("<form method=\"post\" action=\"valid.php\"><input type=\"hidden\" name=\"flash_csrf\" value=\"") + R.str(c.f.flash_html(c.f.flash_join_token($.user))))) + R.str("\">")));
        R.modify(R.slot($, "html"), ".", "<p><label>⟪010093⟫ <select name=\"weapon\">");
        const _loop1Source = R.dict(["WK", "⟪010094⟫", "WP", "⟪010095⟫", "WG", "⟪010096⟫", "WC", "⟪010097⟫", "WD", "⟪010098⟫", "WF", "⟪010099⟫"]);
        _loop1: for (const _loop1Key of R.keys(_loop1Source)) {
          c.tick();
          $.k = _loop1Key;
          $.label = R.copy(_loop1Source[_loop1Key]);
          R.modify(R.slot($, "html"), ".", (R.str((R.str((R.str((R.str("<option value=\"") + R.str($.k))) + R.str("\">"))) + R.str($.label))) + R.str("</option>")));
        }
        R.modify(R.slot($, "html"), ".", "</select></label></p>");
        R.modify(R.slot($, "html"), ".", "<p><label>⟪010100⟫ <select name=\"club\"><option value=\"0\">⟪010101⟫</option>");
        if (R.bool($.t2)) {
          R.modify(R.slot($, "html"), ".", "<optgroup label=\"⟪010102⟫\">");
          const _loop2Source = $.t2;
          _loop2: for (const _loop2Key of R.keys(_loop2Source)) {
            c.tick();
            $.cid = R.copy(_loop2Source[_loop2Key]);
            if (R.bool(!R.bool(!R.bool(R.lookup($.clubinfo, $.cid))))) {
              R.modify(R.slot($, "html"), ".", (R.str((R.str((R.str((R.str("<option value=\"") + R.str(R.int($.cid)))) + R.str("\">"))) + R.str(c.f.flash_html(R.at($.clubinfo, $.cid))))) + R.str("</option>")));
            }
          }
          R.modify(R.slot($, "html"), ".", "</optgroup>");
        }
        if (R.bool($.t1)) {
          R.modify(R.slot($, "html"), ".", "<optgroup label=\"⟪010103⟫\">");
          const _loop3Source = $.t1;
          _loop3: for (const _loop3Key of R.keys(_loop3Source)) {
            c.tick();
            $.cid = R.copy(_loop3Source[_loop3Key]);
            if (R.bool(!R.bool(!R.bool(R.lookup($.clubinfo, $.cid))))) {
              R.modify(R.slot($, "html"), ".", (R.str((R.str((R.str((R.str("<option value=\"") + R.str(R.int($.cid)))) + R.str("\">"))) + R.str(c.f.flash_html(R.at($.clubinfo, $.cid))))) + R.str("</option>")));
            }
          }
          R.modify(R.slot($, "html"), ".", "</optgroup>");
        }
        R.modify(R.slot($, "html"), ".", "</select></label></p> <button class=\"cmdbutton\" type=\"submit\">⟪010104⟫</button></form>");
      }
      return (R.str($.html) + R.str("<p><a href=\"index.php\">⟪010105⟫</a></p>"));
      return null;
    } finally { R.release($); }
  });
  c.declare("flash_inventory", function rule_flash_inventory(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["p"]);
    $.html = "<div id=\"flash-bag\" style=\"margin:6px 0\">";
    _loop4: for (($.i = 1); R.bool(((R.cmp($.i, 6) <= 0))); R.increment(R.slot($, "i"), 1, true)) {
      c.tick();
      $.item = R.copy(c.f.flash_item_at($.p, $.i));
      if (R.bool(!R.bool(R.at($.item, "itms")))) {
        continue _loop4;
      }
      $.is_equip = R.copy(c.f.preg_match("/^(W|D|A)/", R.at($.item, "itmk")));
      R.modify(R.slot($, "html"), ".", (R.str((R.str("<div style=\"margin:3px 0\">") + R.str(c.f.flash_button((R.str((R.str((R.str("[") + R.str($.i))) + R.str("]"))) + R.str((R.bool($.is_equip) ? "⟪007697⟫" : "⟪000486⟫"))), "use", $.i)))) + R.str(c.f.flash_button("⟪010106⟫", "drop", $.i))));
      R.modify(R.slot($, "html"), ".", (R.str((R.str((R.str((R.str((R.str((R.str("<span class=\"yellow\">") + R.str(c.f.flash_html(R.at($.item, "itm"))))) + R.str("</span> / "))) + R.str(R.int(R.at($.item, "itme"))))) + R.str(" / "))) + R.str(c.f.flash_html(R.at($.item, "itms"))))) + R.str("</div>")));
    }
    return (R.str($.html) + R.str("</div>"));
    return null;
  });
  c.declare("flash_quests_panel", function rule_flash_quests_panel(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["p"]);
    $.s = R.copy(R.at(R.at($.p, "clbpara"), "flash"));
    $.disabled = !R.bool(c.f.flash_ready($.p));
    $.route = R.copy((R.lookup(R.lookup(R.lookup(c.globals, "gamevars", true), "flash", true), "route", true) ?? ""));
    $.route_label = R.copy((R.bool(R.eq($.route, "hard", true)) ? "⟪010107⟫" : (R.bool(R.eq($.route, "normal", true)) ? "⟪010108⟫" : "⟪010109⟫")));
    $.html = (R.str((R.str((R.str((R.str("<p>⟪010110⟫<span class=\"yellow\">") + R.str(c.f.flash_html($.route_label)))) + R.str("</span><br>⟪010111⟫"))) + R.str(c.f.flash_tier($.p)))) + R.str(" ⟪010112⟫ 3 ⟪010113⟫</p>"));
    if (R.bool(!R.bool(!R.bool(R.lookup($.s, "parcel"))))) {
      R.modify(R.slot($, "html"), ".", "<div class=\"progress-item\"><div class=\"progress-label\">⟪010114⟫</div>");
      const _loop5Source = R.at($.s, "parcel");
      _loop5: for (const _loop5Key of R.keys(_loop5Source)) {
        c.tick();
        $.idx = _loop5Key;
        $.item = R.copy(_loop5Source[_loop5Key]);
        R.modify(R.slot($, "html"), ".", (R.str((R.str((R.str((R.str((R.str((R.str((R.str((R.str("<p>") + R.str(c.f.flash_html(R.at($.item, "itm"))))) + R.str(" / "))) + R.str(R.int(R.at($.item, "itme"))))) + R.str(" / "))) + R.str(c.f.flash_html(R.at($.item, "itms"))))) + R.str(" "))) + R.str(c.f.flash_button("⟪010115⟫", "parcel", $.idx, "", $.disabled)))) + R.str("</p>")));
      }
      R.modify(R.slot($, "html"), ".", "</div>");
    }
    $.has_recover = false;
    const _loop6Source = (R.lookup(R.lookup(R.lookup($.p, "clbpara", true), "quest", true), "active", true) ?? R.record());
    _loop6: for (const _loop6Key of R.keys(_loop6Source)) {
      c.tick();
      $.qid = _loop6Key;
      $.q = R.copy(_loop6Source[_loop6Key]);
      if (R.bool(!R.eq(c.f.strpos($.qid, "FL_recover_"), 0, true))) {
        continue _loop6;
      }
      $.has_recover = true;
      R.modify(R.slot($, "html"), ".", (R.str((R.str("<div class=\"progress-item\"><div class=\"progress-label\">⟪010116⟫ · ⟪007132⟫ ") + R.str(R.int(R.at($.q, "death"))))) + R.str(" ⟪010117⟫</div>")));
      R.modify(R.slot($, "html"), ".", (R.str((R.str((R.str((R.str("<div class=\"quest-item\">⟪002734⟫ / ⟪010118⟫ ") + R.str(R.int(R.at($.q, "progress"))))) + R.str(" / "))) + R.str(R.int((R.lookup($.q, "need", true) ?? 1))))) + R.str("⟪010119⟫ 100% ⟪010120⟫</div>")));
      R.modify(R.slot($, "html"), ".", (R.str(c.f.flash_button("⟪010121⟫", "claim", $.qid, "", (R.bool($.disabled) || R.bool((R.cmp((R.lookup($.q, "progress", true) ?? 0), (R.lookup($.q, "need", true) ?? 1)) < 0))))) + R.str("</div>")));
    }
    if (R.bool(!R.bool($.has_recover))) {
      R.modify(R.slot($, "html"), ".", "<p class=\"grey\">⟪010122⟫</p>");
    }
    if (R.bool((R.lookup(R.lookup(R.lookup(R.lookup($.p, "clbpara", true), "quest", true), "active", true), "FL_disarm") != null))) {
      $.q = R.copy(R.at(R.at(R.at(R.at($.p, "clbpara"), "quest"), "active"), "FL_disarm"));
      R.modify(R.slot($, "html"), ".", "<div class=\"progress-item\"><div class=\"progress-label\">⟪010123⟫</div>");
      R.modify(R.slot($, "html"), ".", (R.str((R.str((R.str((R.str("<p>⟪010124⟫ ") + R.str(R.int(R.at($.q, "progress"))))) + R.str(" / "))) + R.str(R.int(R.at($.q, "need"))))) + R.str("⟪010125⟫ 1500 ⟪010126⟫</p>")));
      $.places = R.copy(c.f.array_unique(c.f.array_column(c.f.flash_mines(), "pls")));
      const _loop7Source = $.places;
      _loop7: for (const _loop7Key of R.keys(_loop7Source)) {
        c.tick();
        $.place = R.copy(_loop7Source[_loop7Key]);
        R.modify(R.slot($, "html"), ".", (R.str((R.str((R.str("<span>") + R.str(c.f.flash_html(R.at(R.at(c.globals, "plsinfo"), $.place))))) + R.str((R.bool(c.f.in_array(R.int($.place), c.f.flash_closed(), true)) ? "⟪010127⟫" : "")))) + R.str(" </span>")));
      }
      R.modify(R.slot($, "html"), ".", "</div>");
    } else if (R.bool((R.lookup(R.lookup(R.lookup(R.lookup($.p, "clbpara", true), "quest", true), "completed", true), "FL_disarm") != null))) {
      R.modify(R.slot($, "html"), ".", "<p class=\"lime\">⟪010128⟫</p>");
    }
    return $.html;
    return null;
  });
  c.declare("flash_journal_panel", function rule_flash_journal_panel(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["p"]);
    $.html = "<span class=\"yellow\">⟪010129⟫</span><br>";
    const _loop8Source = (R.lookup(R.lookup(R.lookup($.p, "clbpara", true), "quest", true), "completed", true) ?? R.record());
    _loop8: for (const _loop8Key of R.keys(_loop8Source)) {
      c.tick();
      $.qid = _loop8Key;
      $.entry = R.copy(_loop8Source[_loop8Key]);
      if (R.bool(R.eq(c.f.strpos($.qid, "FL_report_"), 0, true))) {
        R.modify(R.slot($, "html"), ".", (R.str((R.str("<p>") + R.str(c.f.flash_html(R.at($.entry, "reason"))))) + R.str("</p>")));
      }
    }
    const _loop9Source = (R.lookup(R.lookup(R.lookup($.p, "clbpara", true), "flash", true), "deaths_log", true) ?? R.record());
    _loop9: for (const _loop9Key of R.keys(_loop9Source)) {
      c.tick();
      $.n = _loop9Key;
      $.entry = R.copy(_loop9Source[_loop9Key]);
      R.modify(R.slot($, "html"), ".", (R.str((R.str((R.str((R.str((R.str((R.str((R.str((R.str("<details><summary>⟪007132⟫ ") + R.str($.n))) + R.str(" ⟪010130⟫ "))) + R.str(c.f.flash_html((R.lookup(R.lookup(c.globals, "plsinfo", true), R.at($.entry, "place"), true) ?? ""))))) + R.str(" · "))) + R.str(c.f.flash_html(R.at($.entry, "reason"))))) + R.str("</summary><p>"))) + R.str(c.f.flash_html(R.at($.entry, "text"))))) + R.str("</p></details>")));
    }
    const _loop10Source = (R.lookup(R.lookup(R.lookup($.p, "clbpara", true), "quest", true), "completed", true) ?? R.record());
    _loop10: for (const _loop10Key of R.keys(_loop10Source)) {
      c.tick();
      $.qid = _loop10Key;
      $.entry = R.copy(_loop10Source[_loop10Key]);
      if (R.bool(R.eq(c.f.strpos($.qid, "FL_clue_"), 0, true))) {
        R.modify(R.slot($, "html"), ".", (R.str((R.str((R.str((R.str("<details><summary>") + R.str(c.f.flash_html((R.lookup(R.lookup(c.globals, "plsinfo", true), R.int(c.f.substr($.qid, 8)), true) ?? ""))))) + R.str(" · ⟪010089⟫</summary><p>"))) + R.str(c.f.flash_html(R.at($.entry, "reason"))))) + R.str("</p></details>")));
      }
    }
    $.closed = R.copy(c.f.flash_closed());
    if (R.bool($.closed)) {
      R.modify(R.slot($, "html"), ".", "<p>⟪010131⟫");
      const _loop11Source = $.closed;
      _loop11: for (const _loop11Key of R.keys(_loop11Source)) {
        c.tick();
        $.id = R.copy(_loop11Source[_loop11Key]);
        R.modify(R.slot($, "html"), ".", (R.str(c.f.flash_html((R.lookup(R.lookup(c.globals, "plsinfo", true), $.id, true) ?? ""))) + R.str(" ")));
      }
      R.modify(R.slot($, "html"), ".", "</p>");
    }
    return $.html;
    return null;
  });
  c.declare("flash_panel", function rule_flash_panel(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["p"]);
    $.s = R.copy(R.at(R.at($.p, "clbpara"), "flash"));
    $.tier = R.copy(c.f.flash_tier($.p));
    $.html = (R.str((R.str("<div id=\"flash-state\" data-revision=\"") + R.str(R.int(R.at($.s, "revision"))))) + R.str("\">"));
    R.modify(R.slot($, "html"), ".", (R.str((R.str("<input type=\"hidden\" name=\"flash_csrf\" value=\"") + R.str(c.f.flash_html(R.at($.s, "csrf"))))) + R.str("\">")));
    R.modify(R.slot($, "html"), ".", (R.str((R.str("<input type=\"hidden\" name=\"flash_rev\" value=\"") + R.str(R.int(R.at($.s, "revision"))))) + R.str("\">")));
    R.modify(R.slot($, "html"), ".", (R.str((R.str("<input type=\"hidden\" id=\"moveto\" name=\"moveto\" value=\"") + R.str(R.int(R.at($.p, "pls"))))) + R.str("\">")));
    R.modify(R.slot($, "html"), ".", (R.str((R.str((R.str((R.str("<p>FLASH · ⟪001845⟫ ") + R.str(c.f.min(11, R.int(R.at($.s, "deaths")))))) + R.str(" / 11 · ⟪010132⟫ "))) + R.str($.tier))) + R.str(" ⟪010133⟫")));
    if (R.bool(!R.bool(R.at($.s, "result")))) {
      $.rem = R.copy(c.f.max(0, (R.num(R.add(R.at(R.at(R.at(c.globals, "gamevars"), "flash"), "start"), c.f.flash_cfg("seconds"))) - R.num(R.at(c.globals, "now")))));
      R.modify(R.slot($, "html"), ".", (R.str((R.str(" · ⟪008660⟫ <span id=\"flash-clock\" data-remaining=\"") + R.str($.rem))) + R.str("\"></span>")));
    }
    R.modify(R.slot($, "html"), ".", (R.str((R.str("</p><template id=\"flash-quest-source\">") + R.str(c.f.flash_quests_panel($.p)))) + R.str("</template>")));
    if (R.bool(R.at($.s, "result"))) {
      return (R.str($.html) + R.str("<input type=\"hidden\" id=\"mode\" name=\"mode\" value=\"command\"><input type=\"hidden\" id=\"command\" name=\"command\" value=\"menu\"><p><a href=\"end.php\">⟪010134⟫</a> · <a href=\"index.php\">⟪010135⟫</a></p></div>"));
    }
    if (R.bool(R.at($.s, "pending"))) {
      R.modify(R.slot($, "html"), ".", "<input type=\"hidden\" id=\"mode\" name=\"mode\" value=\"command\"><input type=\"hidden\" id=\"command\" name=\"command\" value=\"menu\">");
      if (R.bool((R.cmp(R.at($.p, "hp"), 0) <= 0))) {
        return (R.str((R.str($.html) + R.str(c.f.flash_button("⟪010136⟫", "revive")))) + R.str("</div>"));
      }
      R.modify(R.slot($, "html"), ".", "<p>⟪010137⟫</p>");
      const _loop12Source = R.dict(["weapon", "⟪010138⟫", "armor", "⟪010139⟫", "stats", "⟪010140⟫"]);
      _loop12: for (const _loop12Key of R.keys(_loop12Source)) {
        c.tick();
        $.key = _loop12Key;
        $.label = R.copy(_loop12Source[_loop12Key]);
        R.modify(R.slot($, "html"), ".", c.f.flash_button($.label, "keep", $.key));
      }
      return (R.str($.html) + R.str("<p class=\"grey\">⟪010141⟫</p></div>"));
    }
    if (R.bool((R.bool(!R.bool(!R.bool(R.lookup(c.globals, "flash_cmd_template")))) || R.bool(!R.bool(!R.bool(R.lookup(c.globals, "cmd"))))))) {
      $.body = R.copy((R.bool(!R.bool(!R.bool(R.lookup(c.globals, "cmd")))) ? R.at(c.globals, "cmd") : c.f.flash_native_template($.p, R.at(c.globals, "flash_cmd_template"), (R.lookup(c.globals, "flash_cmd_vars", true) ?? R.record()))));
      if (R.bool((R.bool(c.f.in_array((R.lookup($.p, "action", true) ?? ""), R.list(["enemy", "focus", "chase", "pchase", "dfight"]), true)) && R.bool(!R.bool(!R.bool(R.lookup($.p, "bid"))))))) {
        R.modify(R.slot($, "body"), ".", (R.str((R.str((R.str("<hr><div style=\"margin-top:6px\">") + R.str(c.f.flash_button("⟪010142⟫", "burst")))) + R.str(c.f.flash_button("⟪010143⟫", "jojo")))) + R.str("</div>")));
      }
      return (R.str((R.str($.html) + R.str($.body))) + R.str("</div>"));
    }
    if (R.bool(!R.bool(!R.bool(R.lookup($.p, "itms0"))))) {
      $.body = R.copy(c.f.flash_native_template($.p, "itemfind"));
      if (R.bool((R.bool(c.f.preg_match("/^(W|D|A|H[HSB])/", R.str(R.at($.p, "itmk0")))) && R.bool(!R.bool(R.lookup($.s, "jojo_missing")))))) {
        R.modify(R.slot($, "body"), ".", (R.str((R.str("<div style=\"margin-top:6px\">") + R.str(c.f.flash_button("⟪010144⟫", "feed", "0")))) + R.str("</div>")));
      }
      return (R.str((R.str($.html) + R.str($.body))) + R.str("</div>"));
    }
    R.modify(R.slot($, "html"), ".", "<input type=\"hidden\" id=\"mode\" name=\"mode\" value=\"command\"><input type=\"hidden\" id=\"command\" name=\"command\" value=\"menu\">");
    $.parcel_badge = R.copy((R.bool(!R.bool(!R.bool(R.lookup($.s, "parcel")))) ? (R.str((R.str("（") + R.str(c.f.count(R.at($.s, "parcel"))))) + R.str("）")) : ""));
    R.modify(R.slot($, "html"), ".", (R.str((R.str("<button type=\"button\" class=\"cmdbutton\" data-flash-quest-open>⟪010145⟫ / ⟪010146⟫") + R.str($.parcel_badge))) + R.str("</button> ")));
    R.modify(R.slot($, "html"), ".", (R.str((R.str(c.f.flash_button("⟪010147⟫", "journal")) + R.str(c.f.flash_button("⟪010148⟫", "recall")))) + R.str("<hr>")));
    R.modify(R.slot($, "html"), ".", c.f.flash_button("[Z]⟪002734⟫ · 15 SP", "explore", "1"));
    R.modify(R.slot($, "html"), ".", c.f.flash_button("⟪010149⟫", "explore", "5"));
    R.modify(R.slot($, "html"), ".", (R.str(c.f.flash_button("⟪010150⟫", "explore", "10")) + R.str("<br>")));
    R.modify(R.slot($, "html"), ".", c.f.flash_button("⟪010151⟫ · 30 SP/⟪008716⟫", "sweep"));
    R.modify(R.slot($, "html"), ".", c.f.flash_button((R.str((R.str("⟪010152⟫ ") + R.str(c.f.flash_cfg("scout_sp")))) + R.str(" SP")), "scout"));
    if (R.bool((R.cmp(R.at($.s, "deaths"), 0) > 0))) {
      R.modify(R.slot($, "html"), ".", c.f.flash_button((R.str((R.str("⟪010153⟫ ") + R.str(c.f.flash_cfg("return_sp")))) + R.str(" SP")), "return"));
    }
    if (R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.p, "clbpara", true), "smeo"))))) {
      R.modify(R.slot($, "html"), ".", "<div style=\"margin:6px 0\">");
      const _loop13Source = R.at(R.at($.p, "clbpara"), "smeo");
      _loop13: for (const _loop13Key of R.keys(_loop13Source)) {
        c.tick();
        $.smkey = _loop13Key;
        $.sm = R.copy(_loop13Source[_loop13Key]);
        $.label = (R.str((R.bool(R.eq(R.at($.sm, 1), "itm", true)) ? "⟪005560⟫ " : (R.bool(R.eq(R.at($.sm, 1), "corpse", true)) ? "⟪010154⟫ " : "⟪010155⟫ "))) + R.str(c.f.flash_html(R.at($.sm, 2))));
        R.modify(R.slot($, "html"), ".", (R.str((R.str((R.str((R.str("<button type=\"button\" class=\"cmdbutton\" onclick=\"$('mode').value='command';$('command').value='memory") + R.str(R.int($.smkey)))) + R.str("';postCmd('gamecmd','command.php');\">"))) + R.str($.label))) + R.str("</button> ")));
      }
      R.modify(R.slot($, "html"), ".", "</div>");
    }
    R.modify(R.slot($, "html"), ".", "<p style=\"margin:6px 0\">⟪010156⟫<br>");
    if (R.bool(!R.eq(R.int(R.at($.p, "pls")), 0, true))) {
      R.modify(R.slot($, "html"), ".", c.f.flash_button("⟪004407⟫", "move", 0));
    }
    const _loop14Source = c.f.flash_neighbours(R.int(R.at($.p, "pls")));
    _loop14: for (const _loop14Key of R.keys(_loop14Source)) {
      c.tick();
      $.id = R.copy(_loop14Source[_loop14Key]);
      if (R.bool(R.eq($.id, 0, true))) {
        continue _loop14;
      }
      $.closed = R.copy(c.f.in_array($.id, c.f.flash_closed(), true));
      R.modify(R.slot($, "html"), ".", c.f.flash_button((R.str(c.f.flash_html(R.at(R.at(c.globals, "plsinfo"), $.id))) + R.str((R.bool($.closed) ? "⟪009877⟫" : ""))), "move", $.id, "", (R.bool($.closed) && R.bool(!R.bool(R.lookup($.s, "path"))))));
    }
    if (R.bool((R.bool(R.eq((R.lookup($.p, "art", true) ?? ""), "⟦i00402⟧", true)) && R.bool(!R.eq(R.int(R.at($.p, "pls")), 34, true))))) {
      R.modify(R.slot($, "html"), ".", c.f.flash_button("⟪004441⟫", "move", 34));
    }
    R.modify(R.slot($, "html"), ".", "</p>");
    if (R.bool(!R.bool(!R.bool(R.lookup($.s, "scouted"))))) {
      R.modify(R.slot($, "html"), ".", (R.str((R.str("<p style=\"margin:6px 0\"><span class=\"yellow\">⟪010157⟫ · ") + R.str(c.f.flash_cfg("rush_sp")))) + R.str(" SP</span><br>")));
      const _loop15Source = R.at($.s, "scouted");
      _loop15: for (const _loop15Key of R.keys(_loop15Source)) {
        c.tick();
        $.sid = R.copy(_loop15Source[_loop15Key]);
        $.sid = R.int($.sid);
        if (R.bool(R.eq($.sid, R.int(R.at($.p, "pls")), true))) {
          continue _loop15;
        }
        $.closed = R.copy(c.f.in_array($.sid, c.f.flash_closed(), true));
        if (R.bool((R.bool($.closed) && R.bool(!R.bool(R.lookup($.s, "path")))))) {
          continue _loop15;
        }
        R.modify(R.slot($, "html"), ".", c.f.flash_button((R.str("⟪010158⟫ ") + R.str(c.f.flash_html((R.lookup(R.lookup(c.globals, "plsinfo", true), $.sid, true) ?? "")))), "rush", $.sid));
      }
      R.modify(R.slot($, "html"), ".", "</p>");
    }
    if (R.bool(R.eq(R.int(R.at($.p, "pls")), 0, true))) {
      $.local_btns = "";
      if (R.bool(!R.bool(!R.bool(R.lookup($.s, "jojo_missing"))))) {
        R.modify(R.slot($, "local_btns"), ".", c.f.flash_button((R.str((R.str("⟪010159⟫ ") + R.str(c.f.flash_cfg("return_sp")))) + R.str(" SP")), "recover_jojo"));
      }
      $.crimson = R.copy(c.f.flash_npc("crimson"));
      if (R.bool((R.bool($.crimson) && R.bool((R.cmp(R.at($.crimson, "hp"), 0) > 0))))) {
        R.modify(R.slot($, "local_btns"), ".", c.f.flash_button("⟪010160⟫", "attack_crimson"));
      }
      const _loop16Source = R.dict(["porter", "⟪010161⟫", "nurse", "⟪010162⟫", "cook", "⟪010163⟫"]);
      _loop16: for (const _loop16Key of R.keys(_loop16Source)) {
        c.tick();
        $.fkey = _loop16Key;
        $.flabel = R.copy(_loop16Source[_loop16Key]);
        $.fn = R.copy(c.f.flash_npc((R.str("friend_") + R.str($.fkey))));
        if (R.bool((R.bool((R.bool($.fn) && R.bool((R.cmp(R.at($.fn, "hp"), 0) > 0)))) && R.bool(R.eq(R.int(R.at($.fn, "pls")), 0, true))))) {
          R.modify(R.slot($, "local_btns"), ".", c.f.flash_button((R.str((R.str("⟪001951⟫") + R.str($.flabel))) + R.str("⟪010164⟫")), "talk", $.fkey));
        }
      }
      if (R.bool(!R.eq($.local_btns, "", true))) {
        R.modify(R.slot($, "html"), ".", (R.str((R.str("<p style=\"margin:6px 0\">⟪010165⟫") + R.str($.local_btns))) + R.str("</p>")));
      }
    }
    if (R.bool(!R.bool(!R.bool(R.lookup($.s, "snare"))))) {
      R.modify(R.slot($, "html"), ".", (R.str((R.str("<p class=\"yellow\">⟪010166⟫ ") + R.str(R.int(R.at($.s, "snare"))))) + R.str(" ⟪010167⟫</p>")));
    }
    R.modify(R.slot($, "html"), ".", (R.str((R.str(c.f.flash_inventory($.p)) + R.str("<hr>"))) + R.str(c.f.flash_native_template($.p, "flash_controls"))));
    R.modify(R.slot($, "html"), ".", (R.str((R.str("<details id=\"flash-rewind\" style=\"margin-top:6px\"><summary>⟪010168⟫</summary><p class=\"grey\">⟪010169⟫</p>") + R.str(c.f.flash_button("⟪010170⟫", "rewind")))) + R.str("</details></div>")));
    return $.html;
    return null;
  });
  c.declare("ruleset_death_page_copy_hook", function rule_ruleset_death_page_copy_hook(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["state"]);
    $.p = R.copy(R.at(c.globals, "pdata"));
    $.s = R.copy(R.at(R.at($.p, "clbpara"), "flash"));
    return R.dict(["status", R.copy((R.bool(R.at($.s, "result")) ? "⟪010171⟫" : "⟪010172⟫")), "controls", R.copy(c.f.flash_panel($.p))]);
    return null;
  });
  c.declare("flash_companion", function rule_flash_companion(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["p"]);
    $.s = R.copy((R.lookup(R.lookup($.p, "clbpara", true), "flash", true) ?? null));
    if (R.bool(!R.bool($.s))) {
      return "";
    }
    $.j = R.copy(c.f.flash_npc("jojo"));
    if (R.bool((R.bool((R.bool((R.bool((R.bool((R.bool(!R.bool(c.f.flash_ready($.p))) || R.bool((R.cmp(R.at($.p, "hp"), 0) <= 0)))) || R.bool(!R.bool(!R.bool(R.lookup($.s, "jojo_missing")))))) || R.bool(!R.bool($.j)))) || R.bool((R.cmp(R.at($.j, "hp"), 0) <= 0)))) || R.bool(!R.eq(R.int(R.at($.j, "pls")), R.int(R.at($.p, "pls")), true))))) {
      return "";
    }
    $.img = R.copy((R.bool(R.eq(R.int((R.lookup($.p, "nick", true) ?? 0)), 9343, true)) ? "gamedata/ruleset/FLASH/img/jojo-chibi-swim.png" : "gamedata/ruleset/FLASH/img/jojo-chibi.png"));
    $.html = (R.str((R.str("<div id=\"flash-jojo\" class=\"flash-jojo\"><button type=\"button\" id=\"flash-jojo-toggle\" class=\"flash-jojo__avatar\" aria-label=\"⟪010173⟫\" aria-expanded=\"false\" aria-controls=\"flash-jojo-bubble\"><img src=\"") + R.str($.img))) + R.str("\" alt=\"⟪009752⟫\" draggable=\"false\"></button>"));
    R.modify(R.slot($, "html"), ".", "<div id=\"flash-jojo-bubble\" class=\"flash-jojo__bubble\" role=\"region\" aria-label=\"⟪010174⟫\" hidden><button type=\"button\" class=\"flash-jojo__close\" aria-label=\"⟪010175⟫\">×</button>");
    R.modify(R.slot($, "html"), ".", (R.str((R.str((R.str((R.str((R.str((R.str((R.str((R.str((R.str((R.str((R.str((R.str("<strong>⟪010176⟫</strong><p>HP ") + R.str(R.int(R.at($.j, "hp"))))) + R.str(" / "))) + R.str(R.int(R.at($.j, "mhp"))))) + R.str(" ⟪010177⟫ "))) + R.str(R.int(R.at($.j, "rage"))))) + R.str("<br>⟪001978⟫ "))) + R.str(R.int(R.at($.j, "att"))))) + R.str(" ⟪010178⟫ "))) + R.str(R.int(R.at($.j, "def"))))) + R.str(" ⟪010179⟫ "))) + R.str(R.int(R.at($.j, "wk"))))) + R.str("</p>")));
    R.modify(R.slot($, "html"), ".", c.f.flash_button("⟪010180⟫", "jojo"));
    R.modify(R.slot($, "html"), ".", c.f.flash_button("⟪010181⟫", "scout"));
    R.modify(R.slot($, "html"), ".", c.f.flash_button("⟪009965⟫", "stance", "attack", "", R.eq((R.lookup($.s, "stance", true) ?? "attack"), "attack", true)));
    R.modify(R.slot($, "html"), ".", c.f.flash_button("⟪009966⟫", "stance", "suppress", "", R.eq((R.lookup($.s, "stance", true) ?? "attack"), "suppress", true)));
    R.modify(R.slot($, "html"), ".", "<hr><strong>⟪010182⟫</strong><div class=\"flash-jojo__food\">");
    $.has_food = false;
    _loop17: for (($.i = 0); R.bool(((R.cmp($.i, 6) <= 0))); R.increment(R.slot($, "i"), 1, true)) {
      c.tick();
      if (R.bool((R.bool((R.bool(!R.bool(!R.bool(R.lookup($.p, (R.str("itms") + R.str($.i)))))) && R.bool(c.f.preg_match("/^(W|D|A|H[HSB])/", R.str(R.at($.p, (R.str("itmk") + R.str($.i)))))))) && R.bool(!R.bool(c.f.in_array(R.at($.p, (R.str("itm") + R.str($.i))), R.list(["⟦i01733⟧", "⟦i02602⟧", "⟦i00099⟧", "⟦i00405⟧"]), true)))))) {
        $.has_food = true;
        $.prefix = R.copy((R.bool(R.eq($.i, 0, true)) ? "⟪010183⟫ " : ""));
        R.modify(R.slot($, "html"), ".", c.f.flash_button((R.str((R.str((R.str((R.str($.prefix) + R.str(c.f.flash_html(R.at($.p, (R.str("itm") + R.str($.i))))))) + R.str("（"))) + R.str(R.at($.p, (R.str("itms") + R.str($.i)))))) + R.str("）")), "feed", $.i));
      }
    }
    if (R.bool(!R.bool($.has_food))) {
      R.modify(R.slot($, "html"), ".", "<p>⟪010184⟫</p>");
    }
    return (R.str($.html) + R.str("</div></div></div>"));
    return null;
  });
  c.declare("flash_game_view", function rule_flash_game_view(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["p","ajax"]);
    if (_args.length <= 1) $.ajax = false;
    try {
      R.alias(R.slot($, "cmd"), R.slot(c.globals, "cmd"));
      R.alias(R.slot($, "main"), R.slot(c.globals, "main"));
      R.alias(R.slot($, "battle_title"), R.slot(c.globals, "battle_title"));
      R.alias(R.child(R.temp(c.globals), "pdata"), R.slot($, "p"));
      if (R.bool(!R.bool(R.lookup(R.lookup($.p, "clbpara", true), "valid_bgmbook")))) {
        R.child(R.child(R.slot($, "p"), "clbpara"), "valid_bgmbook").value = R.copy((R.lookup(c.globals, "regular_bgm", true) ?? R.record()));
      }
      c.f.init_playerdata();
      c.f.init_profile();
      $.view_main = R.copy((R.bool(!R.bool(!R.bool($.main))) ? $.main : "profile"));
      if (R.bool((R.bool((R.bool((R.bool((R.bool((R.bool((R.cmp(R.at($.p, "hp"), 0) > 0)) && R.bool(c.f.flash_ready($.p)))) && R.bool(!R.bool($.cmd)))) && R.bool(!R.bool(R.lookup(c.globals, "flash_cmd_template"))))) && R.bool(!R.bool(!R.bool(R.lookup($.p, "action")))))) && R.bool(!R.bool(!R.bool(R.lookup($.p, "bid"))))))) {
        $.enemy = R.copy(c.f.fetch_playerdata_by_pid(R.int(R.at($.p, "bid"))));
        if (R.bool((R.bool($.enemy) && R.bool(R.eq(R.int(R.at($.enemy, "pls")), R.int(R.at($.p, "pls")), true))))) {
          if (R.bool((R.bool(R.eq(R.at($.p, "action"), "corpse", true)) && R.bool((R.cmp(R.at($.enemy, "hp"), 0) <= 0))))) {
            c.include((R.str(c.constant("GAME_ROOT")) + R.str("include/game/battle.func.php")), $, true, true);
            c.f.findcorpse(R.slot($, "enemy"), true);
            $.view_main = "battle_rev";
          } else if (R.bool((R.cmp(R.at($.enemy, "hp"), 0) > 0))) {
            c.include((R.str(c.constant("GAME_ROOT")) + R.str("include/game/revbattle.func.php")), $, true, true);
            c.f["revbattle\\findenemy_rev"]($.enemy);
            $.view_main = "battle_rev";
          } else {
            R.child(R.slot($, "p"), "action").value = "";
            R.child(R.slot($, "p"), "bid").value = 0;
          }
        } else {
          R.child(R.slot($, "p"), "action").value = "";
          R.child(R.slot($, "p"), "bid").value = 0;
        }
      } else if (R.bool((R.bool((R.bool((R.cmp(R.at($.p, "hp"), 0) <= 0)) && R.bool(!R.bool(!R.bool(R.lookup($.p, "bid")))))) && R.bool(($.enemy = R.copy(c.f.fetch_playerdata_by_pid(R.int(R.at($.p, "bid"))))))))) {
        if (R.bool(!R.bool((R.lookup(R.lookup(c.globals, "sexinfo", true), R.at($.enemy, "gd")) != null)))) {
          R.child(R.slot($, "enemy"), "gd").value = "n";
        }
        c.f.init_battle_rev($.p, $.enemy, 1);
        $.view_main = "battle_rev";
      }
      if (R.bool((R.bool(c.f.flash_ready($.p)) && R.bool(c.f.in_array((R.lookup(c.globals, "flash_cmd_template", true) ?? ""), R.list(["itemmix", "elementmix"]), true))))) {
        $.view_main = "itemmix_tips";
      }
      R.extract($, c.globals, c.constant("EXTR_SKIP"));
      R.extract($, $.p, c.constant("EXTR_OVERWRITE"));
      $.pdata = R.copy($.p);
      $.main = R.copy($.view_main);
      $.mode = "command";
      $.command = "enter";
      $.flash_companion_active = true;
      if (R.bool(R.eq($.main, "itemmix_tips", true))) {
        $.itemcmd = R.copy(R.at(c.globals, "flash_cmd_template"));
      }
      $.alivenum = R.copy((R.bool((R.cmp($.hp, 0) > 0)) ? 1 : 0));
      if (R.bool(!R.bool($.battle_title))) {
        $.battle_title = R.copy((R.bool((R.cmp($.hp, 0) <= 0)) ? "⟪010185⟫" : "⟪010186⟫"));
      }
      $.dtime = R.copy(c.f.date("⟪000154⟫", ((_v) => R.bool(_v) ? _v : $.endtime)($.deathtime)));
      $.death_entry = R.copy((R.lookup(R.lookup(R.lookup($.clbpara, "flash", true), "deaths_log", true), R.at(R.at($.clbpara, "flash"), "deaths"), true) ?? R.record()));
      $.kname = R.copy(c.f.flash_html((R.lookup($.death_entry, "reason", true) ?? "")));
      if (R.bool((R.cmp($.hp, 0) <= 0))) {
        R.child(R.slot($, "stateinfo"), $.state).value = "⟪010187⟫";
        R.child(R.slot($, "dinfo"), $.state).value = R.copy((R.bool(R.eq($.state, 27, true)) ? "⟪010188⟫" : (R.bool($.bid) ? (R.str((R.str("⟪010189⟫") + R.str($.kname))) + R.str("⟪010190⟫")) : "⟪010191⟫")));
        if (R.bool((R.bool(!R.bool($.bid)) && R.bool(!R.eq($.kname, "", true))))) {
          R.modify(R.child(R.slot($, "dinfo"), $.state), ".", (R.str("<br>⟪010192⟫") + R.str($.kname)));
        }
        c.f.ob_start();
        c.include(c.f.template("death"), $, false, false);
        $.cmd_html = R.copy(c.f.ob_get_clean());
      } else {
        $.cmd_html = R.copy(c.f.flash_panel($.p));
      }
      $.cmd = R.copy($.cmd_html);
      $.dialogs = "";
      if (R.bool((R.bool(c.f.flash_ready($.p)) && R.bool((R.cmp($.hp, 0) > 0))))) {
        $.dialogs = R.copy(c.f.flash_native_template($.p, "skillpage"));
        $.old_map = R.list([R.copy(R.at(c.globals, "plsinfo")), R.copy(R.at(c.globals, "xyinfo")), R.copy(R.at(c.globals, "arealist")), R.copy(R.at(c.globals, "areaadd"))]);
        R.child(R.temp(c.globals), "plsinfo").value = R.copy(c.f.array_intersect_key(R.at(c.globals, "plsinfo"), c.f.array_flip(c.f.range(0, 34))));
        R.child(R.temp(c.globals), "xyinfo").value = R.copy(c.f.array_intersect_key(R.at(c.globals, "xyinfo"), R.at(c.globals, "plsinfo")));
        c.f.flash_sync_arealist();
        R.child(R.temp(c.globals), "areaadd").value = 0;
        try {
          R.modify(R.slot($, "dialogs"), ".", c.f.flash_native_template($.p, "sp_terminal"));
        } finally {
          ((_items18) => {
            R.child(R.temp(c.globals), "plsinfo").value = R.copy(R.at(_items18, 0));
            R.child(R.temp(c.globals), "xyinfo").value = R.copy(R.at(_items18, 1));
            R.child(R.temp(c.globals), "arealist").value = R.copy(R.at(_items18, 2));
            R.child(R.temp(c.globals), "areaadd").value = R.copy(R.at(_items18, 3));
            return _items18;
          })(R.copy($.old_map));
        }
      }
      $.flash_native_dialogs = R.copy($.dialogs);
      if (R.bool($.ajax)) {
        if (R.bool(!R.bool(!R.bool(R.lookup(c.globals, "flash_cmd_template"))))) {
          $.mode = "itemmain";
        }
        c.f.ob_start();
        c.include(c.f.template($.main), $, false, false);
        $.profile = R.copy(c.f.ob_get_clean());
        return R.dict([
          "innerHTML", R.dict([
            "main", R.copy($.profile),
            "cmd", R.copy($.cmd),
            "log", R.copy($.log),
            "pls", R.copy(c.f.flash_html((R.lookup($.plsinfo, $.pls, true) ?? ""))),
            "anum", R.copy($.alivenum),
            "notice", "",
            "dialogue-container", "",
            "flash-companion", R.copy(c.f.flash_companion($.p)),
            "flash-native-dialogs", R.copy($.dialogs)
          ]),
          "clbpara", R.copy($.clbpara),
          "locationId", R.int($.pls),
          "opendialog", R.copy(($.opendialog ?? ""))
        ]);
      }
      $.chatdata = R.copy(c.f.getchat(0, $.teamID));
      $.emdata = R.copy(c.f.get_emdata());
      c.f.ob_start();
      c.include(c.f.template("game"), $, false, false);
      return c.f.ob_get_clean();
      return null;
    } finally { R.release($); }
  });
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  return 1;
}
