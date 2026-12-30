// BUFFALO · gamedata/templates/2_profile.tpl.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  c.include(c.f.template("paperdoll_state"), $, false, false);
  c.include(c.f.template("laika_status"), $, false, false);
  c.include(c.f.template("raid_status"), $, false, false);
  $.nickinfo = R.copy(c.f.titles_get_desc($.nick, 1));
  $.fcg_name_class = R.copy((R.bool(c.f.in_array(R.int($.nick), R.list([9111, 9112, 9113, 9344, 9384, 9385, 9403, 9407, 9408]))) ? (R.str("fcg-title fcg-title-") + R.str(R.int($.nick))) : ""));
  $.nv_hp_pct = R.copy((R.bool((R.cmp($.mhp, 0) > 0)) ? c.f.max(0, c.f.min(100, c.f.round((R.num(R.arithmetic($.hp, "/", $.mhp)) * R.num(100))))) : 0));
  $.nv_sp_pct = R.copy((R.bool((R.cmp($.msp, 0) > 0)) ? c.f.max(0, c.f.min(100, c.f.round((R.num(R.arithmetic($.sp, "/", $.msp)) * R.num(100))))) : 0));
  $.nv_ss_pct = R.copy((R.bool((R.cmp($.mss, 0) > 0)) ? c.f.max(0, c.f.min(100, c.f.round((R.num(R.arithmetic($.ss, "/", $.mss)) * R.num(100))))) : 0));
  $.nv_exp_pct = R.copy((R.bool((R.cmp($.upexp, 0) > 0)) ? c.f.max(0, c.f.min(100, c.f.round((R.num(R.arithmetic($.exp, "/", $.upexp)) * R.num(100))))) : 0));
  c.emit("<span id=\"pls\" style=\"display:none\">\n");
  c.emit((R.lookup(R.lookup($.hplsinfo, $.pgroup, true), $.pls, true) ?? (R.lookup($.plsinfo, $.pls, true) ?? "")));
  c.emit("</span>\n\n<section class=\"nv-window\" id=\"nv-status\" data-window-id=\"nv-status\" data-window-title=\"⟪017578⟫\" data-window-resizable=\"true\">\n    <div class=\"nv-window__bar\" data-window-drag-handle=\"true\">\n        <span class=\"nv-window__title\">⟪017577⟫</span>\n        <span class=\"nv-window__controls\">\n            <button type=\"button\" class=\"nv-window__btn\" data-window-minimize=\"nv-status\" title=\"⟪017556⟫\">-</button>\n        </span>\n    </div>\n    <div class=\"nv-window__body\">\n        \n");
  c.include(c.f.template("ending_routes_status"), $, false, false);
  c.emit("        <div class=\"nv-meters\">\n            <div class=\"nv-meter\">\n                <div class=\"nv-meter__label\"><span>⟪001280⟫</span><strong class=\"");
  c.emit($.hpgroup);
  c.emit("\">");
  c.emit($.hp);
  c.emit(" / ");
  c.emit($.mhp);
  c.emit("</strong></div>\n                <div class=\"nv-meter__track\"><div class=\"nv-meter__fill is-hp\" style=\"width: ");
  c.emit($.nv_hp_pct);
  c.emit("%\"></div></div>\n            </div>\n            <div class=\"nv-meter\">\n                <div class=\"nv-meter__label\"><span>⟪001913⟫</span><strong class=\"");
  c.emit($.spgroup);
  c.emit("\">");
  c.emit($.sp);
  c.emit(" / ");
  c.emit($.msp);
  c.emit("</strong></div>\n                <div class=\"nv-meter__track\"><div class=\"nv-meter__fill is-sp\" style=\"width: ");
  c.emit($.nv_sp_pct);
  c.emit("%\"></div></div>\n            </div>\n            <div class=\"nv-meter\">\n                <div class=\"nv-meter__label\"><span>⟪001313⟫</span><strong class=\"yellow\">\n");
  if (R.bool($.rage)) {
    c.emit($.rage);
  } else {
    c.emit("0\n");
  }
  c.emit("</strong></div>\n                <div class=\"nv-meter__track\"><div class=\"nv-meter__fill is-rage\" style=\"width: \n");
  c.emit(c.f.max(0, c.f.min(100, R.int($.rage))));
  c.emit("%\"></div></div>\n            </div>\n            \n");
  if (R.bool((R.bool((R.cmp($.mss, 0) > 0)) || R.bool((R.cmp($.ss, 0) > 0))))) {
    c.emit("            <div class=\"nv-meter\">\n                <div class=\"nv-meter__label\"><span>⟪011622⟫</span><strong>");
    c.emit($.ss);
    c.emit(" / ");
    c.emit($.mss);
    c.emit("</strong></div>\n                <div class=\"nv-meter__track\"><div class=\"nv-meter__fill is-ss\" style=\"width: ");
    c.emit($.nv_ss_pct);
    c.emit("%\"></div></div>\n            </div>\n            \n");
  }
  c.emit("        </div>\n\n        \n");
  c.include(c.f.template("club23_status"), $, false, false);
  c.emit("        \n");
  $.nv_can_set = (R.bool((R.bool(R.eq(c.constant("CURSCRIPT"), "game")) && R.bool(R.eq($.mode, "command")))) && R.bool((R.cmp($.hp, 0) > 0)));
  c.emit("        <div class=\"nv-stat-grid\" onkeyup=\"event.stopPropagation()\">\n            <div><span>⟪007681⟫</span><strong>Lv.");
  c.emit($.lvl);
  c.emit(" (");
  c.emit($.exp);
  c.emit("/");
  c.emit($.upexp);
  c.emit(")</strong></div>\n            <div>\n                <span>⟪013209⟫</span>\n                \n");
  if (R.bool((R.bool((R.bool((R.bool(!R.bool($.club)) && R.bool(R.eq(c.constant("CURSCRIPT"), "game")))) && R.bool(c.f.function_exists("valid_getclublist_t1")))) && R.bool(c.f.function_exists("valid_getclublist_t2"))))) {
    c.emit("                \n");
    $.t1_list = R.copy(c.f.valid_getclublist_t1($.udata));
    $.t2_list = R.copy(c.f.valid_getclublist_t2($.udata));
    c.emit("                <select id=\"clubsel\" name=\"clubsel\" aria-label=\"⟪017579⟫\" onchange=\"if(this.value)postCmd('gamecmd','command.php',{data:{mode:'special',command:this.value}});\" \n");
    if (R.bool(!R.bool($.nv_can_set))) {
      c.emit("disabled\n");
    }
    c.emit(">\n                    <option value=\"\">⟪017579⟫</option>\n                    <optgroup label=\"⟪010102⟫\">\n                        \n");
    if (R.bool(c.f.is_array($.t2_list))) {
      const _loop1Source = $.t2_list;
      _loop1: for (const _loop1Key of R.keys(_loop1Source)) {
        c.tick();
        $.key = R.copy(_loop1Source[_loop1Key]);
        if (R.bool((R.bool($.key) && R.bool((R.lookup($.clubinfo, $.key) != null))))) {
          c.emit("                        <option value=\"clubsel");
          c.emit($.key);
          c.emit("\">");
          c.emit(R.at($.clubinfo, $.key));
          c.emit("</option>\n                        \n");
        }
      }
    }
    c.emit("                    </optgroup>\n                    <optgroup label=\"⟪010103⟫\">\n                        \n");
    if (R.bool(c.f.is_array($.t1_list))) {
      const _loop2Source = $.t1_list;
      _loop2: for (const _loop2Key of R.keys(_loop2Source)) {
        c.tick();
        $.key = R.copy(_loop2Source[_loop2Key]);
        if (R.bool((R.lookup($.clubinfo, $.key) != null))) {
          c.emit("                        <option value=\"clubsel");
          c.emit($.key);
          c.emit("\">");
          c.emit(R.at($.clubinfo, $.key));
          c.emit("</option>\n                        \n");
        }
      }
    }
    c.emit("                    </optgroup>\n                </select>\n                \n");
  } else {
    c.emit("                <strong>\n");
    if (R.bool((R.bool(R.eq($.club, 24)) && R.bool(!R.bool(!R.bool($.Testingma)))))) {
      c.emit($.Testingma);
    } else {
      c.emit(R.at($.clubinfo, $.club));
    }
    c.emit("</strong>\n                \n");
  }
  c.emit("            </div>\n            <div><span>⟪007727⟫</span><strong class=\"yellow\">");
  c.emit($.money);
  c.emit(" ⟪000047⟫</strong></div>\n            <div><span>⟪016553⟫</span><strong>");
  c.emit($.killnum);
  if (R.bool($.skillpoint)) {
    c.emit(" · <em class=\"lime\">⟪016551⟫ ");
    c.emit($.skillpoint);
    c.emit("</em>\n");
  }
  c.emit("</strong></div>\n            <div><span>⟪002956⟫</span><strong>");
  c.emit($.att);
  c.emit("</strong></div>\n            <div><span>⟪013603⟫</span><strong>");
  c.emit($.def);
  c.emit("</strong></div>\n            \n");
  if (R.bool(R.eq(c.constant("CURSCRIPT"), "game"))) {
    c.emit("            <div>\n                <label for=\"pose\">⟪011590⟫</label>\n                <select id=\"pose\" name=\"pose\" title=\"");
    c.emit(R.at($.posetips, $.pose));
    c.emit("\" onchange=\"postCmd('gamecmd','command.php',{data:{mode:'special',command:this.value}});\" \n");
    if (R.bool(!R.bool($.nv_can_set))) {
      c.emit("disabled\n");
    }
    c.emit(">\n                    \n");
    if (R.bool(!R.bool(c.f.in_array($.pose, $.apose)))) {
      c.emit("<option selected disabled>");
      c.emit(R.at($.poseinfo, $.pose));
      c.emit("</option>\n");
    }
    c.emit("                    \n");
    if (R.bool(c.f.is_array($.apose))) {
      const _loop3Source = $.apose;
      _loop3: for (const _loop3Key of R.keys(_loop3Source)) {
        c.tick();
        $.key = R.copy(_loop3Source[_loop3Key]);
        c.emit("                    <option value=\"pose");
        c.emit($.key);
        c.emit("\" \n");
        if (R.bool(R.eq($.pose, $.key))) {
          c.emit("selected\n");
        }
        c.emit(">");
        c.emit(R.at($.poseinfo, $.key));
        c.emit("</option>\n                    \n");
      }
    }
    c.emit("                </select>\n            </div>\n            <div>\n                <label for=\"tactic\">⟪011591⟫</label>\n                <select id=\"tactic\" name=\"tactic\" title=\"");
    c.emit(R.at($.tactips, $.tactic));
    c.emit("\" onchange=\"postCmd('gamecmd','command.php',{data:{mode:'special',command:this.value}});\" \n");
    if (R.bool(!R.bool($.nv_can_set))) {
      c.emit("disabled\n");
    }
    c.emit(">\n                    \n");
    if (R.bool(!R.bool(c.f.in_array($.tactic, $.atac)))) {
      c.emit("<option selected disabled>");
      c.emit(R.at($.tacinfo, $.tactic));
      c.emit("</option>\n");
    }
    c.emit("                    \n");
    if (R.bool(c.f.is_array($.atac))) {
      const _loop4Source = $.atac;
      _loop4: for (const _loop4Key of R.keys(_loop4Source)) {
        c.tick();
        $.key = R.copy(_loop4Source[_loop4Key]);
        c.emit("                    <option value=\"tac");
        c.emit($.key);
        c.emit("\" \n");
        if (R.bool(R.eq($.tactic, $.key))) {
          c.emit("selected\n");
        }
        c.emit(">");
        c.emit(R.at($.tacinfo, $.key));
        c.emit("</option>\n                    \n");
      }
    }
    c.emit("                </select>\n            </div>\n            <div class=\"nv-horizon\">\n                <label for=\"horizon\">⟪017580⟫</label>\n                <select id=\"horizon\" name=\"horizon\" onchange=\"postCmd('gamecmd','command.php',{data:{mode:'special',command:this.value}});\" \n");
    if (R.bool((R.bool((R.bool(!R.bool($.nv_can_set)) || R.bool(!R.bool(!R.bool(R.lookup($.clbpara, "ex_lock")))))) || R.bool((R.bool(c.f.function_exists("severe_can_horizon")) && R.bool(!R.bool(c.f.severe_can_horizon($.pdata)))))))) {
      c.emit("disabled\n");
    }
    c.emit(">\n                    \n");
    if (R.bool(c.f.is_array($.horizoninfo))) {
      const _loop5Source = $.horizoninfo;
      _loop5: for (const _loop5Key of R.keys(_loop5Source)) {
        c.tick();
        $.key = _loop5Key;
        $.value = R.copy(_loop5Source[_loop5Key]);
        if (R.bool((R.bool(!R.eq($.key, 2)) || R.bool(R.eq($.horizon, 2))))) {
          c.emit("                    <option value=\"hor");
          c.emit($.key);
          c.emit("\" \n");
          if (R.bool(R.eq($.horizon, $.key))) {
            c.emit("selected\n");
          }
          c.emit(">");
          c.emit($.value);
          c.emit("</option>\n                    \n");
        }
      }
    }
    c.emit("                </select>\n            </div>\n            \n");
  } else {
    c.emit("            <div><span>⟪011590⟫</span><strong><span tooltip=\"");
    c.emit(R.at($.posetips, $.pose));
    c.emit("\">");
    c.emit(R.at($.poseinfo, $.pose));
    c.emit("</span></strong></div>\n            <div><span>⟪011591⟫</span><strong><span tooltip=\"");
    c.emit(R.at($.tactips, $.tactic));
    c.emit("\">");
    c.emit(R.at($.tacinfo, $.tactic));
    c.emit("</span></strong></div>\n            \n");
  }
  c.emit("        </div>\n\n        \n");
  $.nv_skills = R.list([R.int($.wp), R.int($.wk), R.int($.wg), R.int($.wc), R.int($.wd), R.int($.wf)]);
  $.nv_names = R.list(["⟪017581⟫", "⟪006219⟫", "⟪006220⟫", "⟪006222⟫", "⟪017582⟫", "⟪017583⟫"]);
  $.nv_axes = R.list([R.list([(-R.num(24)), (-R.num(42))]), R.list([24, (-R.num(42))]), R.list([48, 0]), R.list([24, 42]), R.list([(-R.num(24)), 42]), R.list([(-R.num(48)), 0])]);
  $.nv_peak = R.copy(c.f.max($.nv_skills));
  $.nv_points = R.copy(($.nv_summary = R.record()));
  const _loop6Source = $.nv_skills;
  _loop6: for (const _loop6Key of R.keys(_loop6Source)) {
    c.tick();
    $.nv_i = _loop6Key;
    $.nv_value = R.copy(_loop6Source[_loop6Key]);
    $.nv_ratio = R.arithmetic(c.f.max(0, $.nv_value), "/", c.f.max(1, $.nv_peak));
    R.child(R.slot($, "nv_points")).value = (R.str((R.str(c.f.round((R.num(R.at(R.at($.nv_axes, $.nv_i), "0")) * R.num($.nv_ratio)), 2)) + R.str(","))) + R.str(c.f.round((R.num(R.at(R.at($.nv_axes, $.nv_i), "1")) * R.num($.nv_ratio)), 2)));
    R.child(R.slot($, "nv_summary")).value = (R.str((R.str((R.str(R.at($.nv_names, $.nv_i)) + R.str(" "))) + R.str($.nv_value))) + R.str((R.bool((R.bool((R.cmp($.nv_peak, 0) > 0)) && R.bool(R.eq($.nv_value, $.nv_peak, true)))) ? "⟪017584⟫" : "")));
  }
  $.nv_polygon = R.copy(c.f.implode(" ", $.nv_points));
  $.nv_description = R.copy(c.f.implode("，", $.nv_summary));
  $.nv_rows = R.list([0, 1, 5, 2, 4, 3]);
  c.emit("        <div class=\"nv-proficiency\" role=\"img\" aria-label=\"⟪017585⟫");
  c.emit($.nv_description);
  c.emit("\" title=\"⟪013192⟫ · ⟪017586⟫\">\n            <svg class=\"nv-proficiency-radar\" viewBox=\"-70 -63 140 126\" aria-hidden=\"true\">\n                <g class=\"nv-radar-grid\">\n                    <path d=\"M-70 -42H-24L24 42H70 M-70 42H-24L24 -42H70 M-70 0H70\"/>\n                    <path d=\"M-6 -10.5H6L12 0 6 10.5H-6L-12 0Z M-12 -21H12L24 0 12 21H-12L-24 0Z M-18 -31.5H18L36 0 18 31.5H-18L-36 0Z\"/>\n                    <path class=\"nv-radar-rim\" d=\"M-24 -42H24L48 0 24 42H-24L-48 0Z\"/>\n                </g>\n                \n");
  if (R.bool((R.cmp($.nv_peak, 0) > 0))) {
    c.emit("                <polygon points=\"");
    c.emit($.nv_polygon);
    c.emit("\"/>\n                \n");
    if (R.bool(c.f.is_array($.nv_skills))) {
      const _loop7Source = $.nv_skills;
      _loop7: for (const _loop7Key of R.keys(_loop7Source)) {
        c.tick();
        $.nv_i = _loop7Key;
        $.nv_value = R.copy(_loop7Source[_loop7Key]);
        c.emit("                \n");
        if (R.bool(R.eq($.nv_value, $.nv_peak, true))) {
          c.emit("                <path class=\"is-peak\" transform=\"translate(");
          c.emit(R.at($.nv_points, $.nv_i));
          c.emit(")\" d=\"M0 -5 5 0 0 5 -5 0Z\"/>\n                \n");
        } else if (R.bool((R.cmp($.nv_value, 0) > 0))) {
          c.emit("                <circle transform=\"translate(");
          c.emit(R.at($.nv_points, $.nv_i));
          c.emit(")\" r=\"2.6\"/>\n                \n");
        }
        c.emit("                \n");
      }
    }
    c.emit("                \n");
  }
  c.emit("            </svg>\n            \n");
  if (R.bool(c.f.is_array($.nv_rows))) {
    const _loop8Source = $.nv_rows;
    _loop8: for (const _loop8Key of R.keys(_loop8Source)) {
      c.tick();
      $.nv_i = R.copy(_loop8Source[_loop8Key]);
      c.emit("            <span class=\"nv-proficiency-value\n");
      if (R.bool((R.bool((R.cmp($.nv_peak, 0) > 0)) && R.bool(R.eq(R.at($.nv_skills, $.nv_i), $.nv_peak, true))))) {
        c.emit(" is-peak\n");
      }
      c.emit("\">");
      c.emit(R.at($.nv_names, $.nv_i));
      c.emit("<strong>");
      c.emit(R.at($.nv_skills, $.nv_i));
      c.emit("</strong></span>\n            \n");
    }
  }
  c.emit("        </div>\n\n        <div class=\"nv-inf-section\">\n            <div class=\"nv-inf-group\">\n                <span class=\"nv-inf-label\">⟪017587⟫</span>\n                <div class=\"nv-inf-row\">\n                    \n");
  $.nv_has_wound = false;
  c.emit("                    \n");
  if (R.bool(c.f.is_array(R.dict(["h", "⟦i02207⟧", "b", "⟪013853⟫", "a", "⟦i02688⟧", "f", "⟦i02579⟧"])))) {
    const _loop9Source = R.dict(["h", "⟦i02207⟧", "b", "⟪013853⟫", "a", "⟦i02688⟧", "f", "⟦i02579⟧"]);
    _loop9: for (const _loop9Key of R.keys(_loop9Source)) {
      c.tick();
      $.nv_wk = _loop9Key;
      $.nv_wname = R.copy(_loop9Source[_loop9Key]);
      c.emit("                    \n");
      if (R.bool(!R.eq(c.f.strpos($.inf, $.nv_wk), false, true))) {
        c.emit("                    \n");
        $.nv_has_wound = true;
        c.emit("                    \n");
        if (R.bool((R.bool(R.eq(c.constant("CURSCRIPT"), "game")) && R.bool(R.eq($.mode, "command"))))) {
          c.emit("                    <button type=\"button\" class=\"nv-inf-tag is-wound is-clickable\" tooltip=\"⟪000600⟫");
          c.emit($.inf_sp);
          c.emit("⟪017588⟫");
          c.emit($.nv_wname);
          c.emit("⟪016542⟫\" onclick=\"$('mode').value='special';$('command').value='inf");
          c.emit($.nv_wk);
          c.emit("';postCmd('gamecmd','command.php');return false;\">");
          c.emit($.nv_wname);
          c.emit("⟪011589⟫ [⟪016543⟫]</button>\n                    \n");
        } else {
          c.emit("                    <span class=\"nv-inf-tag is-wound\">");
          c.emit($.nv_wname);
          c.emit("⟪011589⟫</span>\n                    \n");
        }
        c.emit("                    \n");
      }
      c.emit("                    \n");
    }
  }
  c.emit("                    \n");
  if (R.bool(!R.bool($.nv_has_wound))) {
    c.emit("                    <span class=\"nv-inf-tag is-ok\">⟪017589⟫</span>\n                    \n");
  }
  c.emit("                </div>\n            </div>\n            <div class=\"nv-inf-group\">\n                <span class=\"nv-inf-label\">⟪017590⟫</span>\n                <div class=\"nv-inf-row\">\n                    \n");
  $.nv_has_ailment = false;
  c.emit("                    \n");
  if (R.bool(c.f.is_array(R.list(["p", "u", "i", "e", "w"])))) {
    const _loop10Source = R.list(["p", "u", "i", "e", "w"]);
    _loop10: for (const _loop10Key of R.keys(_loop10Source)) {
      c.tick();
      $.nv_ak = R.copy(_loop10Source[_loop10Key]);
      c.emit("                    \n");
      if (R.bool(!R.eq(c.f.strpos($.inf, $.nv_ak), false, true))) {
        c.emit("                    \n");
        $.nv_has_ailment = true;
        c.emit("                    \n");
        if (R.bool((R.bool((R.bool(R.eq(c.constant("CURSCRIPT"), "game")) && R.bool(R.eq($.mode, "command")))) && R.bool(R.eq($.club, 16))))) {
          c.emit("                    <button type=\"button\" class=\"nv-inf-tag is-ailment is-clickable\" tooltip=\"⟪017591⟫\" onclick=\"$('mode').value='special';$('command').value='inf");
          c.emit($.nv_ak);
          c.emit("';postCmd('gamecmd','command.php');return false;\">");
          c.emit(R.at($.infinfo, $.nv_ak));
          c.emit("</button>\n                    \n");
        } else {
          c.emit("                    <span class=\"nv-inf-tag is-ailment\">");
          c.emit(R.at($.infinfo, $.nv_ak));
          c.emit("</span>\n                    \n");
        }
        c.emit("                    \n");
      }
      c.emit("                    \n");
    }
  }
  c.emit("                    \n");
  if (R.bool(!R.bool($.nv_has_ailment))) {
    c.emit("                    <span class=\"nv-inf-tag is-ok\">⟪017592⟫</span>\n                    \n");
  }
  c.emit("                </div>\n            </div>\n        </div>\n    </div>\n</section>\n\n<section class=\"nv-window\" id=\"nv-avatar\" data-window-id=\"nv-avatar\" data-window-title=\"⟪017594⟫\" data-window-resizable=\"true\">\n    <div class=\"nv-window__bar\" data-window-drag-handle=\"true\">\n        <span class=\"nv-window__title\">⟪017593⟫</span>\n        <span class=\"nv-window__controls\">\n            <button type=\"button\" class=\"nv-window__btn\" data-window-minimize=\"nv-avatar\" title=\"⟪017556⟫\">-</button>\n        </span>\n    </div>\n    <div class=\"nv-window__body\">\n        <div class=\"nv-agent-card\">\n            <div class=\"nv-agent-card__portrait\">\n                <img src=\"");
  c.emit($.playerAvatar);
  c.emit("\" alt=\"");
  c.emit($.name);
  c.emit("\" data-fallback-label=\"");
  c.emit($.name);
  c.emit("\">\n                \n");
  if (R.bool((R.cmp($.hp, 0) <= 0))) {
    c.emit("<div class=\"nv-agent-card__dead\">⟪017595⟫</div>\n");
  }
  c.emit("            </div>\n            <div class=\"nv-agent-card__info\">\n                <div class=\"nv-agent-card__name\">");
  c.emit($.name);
  c.emit("</div>\n                <div class=\"nv-agent-card__sub\">");
  c.emit(R.at($.sexinfo, $.gd));
  c.emit(" · ");
  c.emit($.sNo);
  c.emit("⟪000055⟫\n");
  if (R.bool(!R.bool(!R.bool($.nickinfo)))) {
    c.emit(" · ");
    c.emit($.nickinfo);
  }
  c.emit("</div>\n                <div class=\"nv-agent-card__meta\">");
  c.emit($.month);
  c.emit("⟪000368⟫");
  c.emit($.day);
  c.emit("⟪003246⟫ ⟪014491⟫");
  c.emit(R.at($.week, (R.str($.wday))));
  c.emit(" ");
  c.emit($.hour);
  c.emit(":");
  c.emit($.min);
  c.emit(" · No.");
  c.emit($.gamenum);
  if (R.bool(R.eq($.gamestate, 40))) {
    c.emit(" · <span class=\"yellow\">⟪016545⟫</span>\n");
  }
  if (R.bool(R.eq($.gamestate, 50))) {
    c.emit(" · <span class=\"red\">⟪016546⟫</span>\n");
  }
  c.emit("</div>\n            </div>\n        </div>\n        <div class=\"nv-paperdoll-wrap\">\n            \n");
  if (R.bool(R.eq(c.constant("CURSCRIPT"), "game"))) {
    c.emit("            \n");
    $.pd_mode = "normal";
    $.pd_width = 150;
    $.pd_height = 210;
    $.pd_draw_height = 200;
    $.pd_fill = 0;
    c.emit("            \n");
    c.include(c.f.template("paperdoll_profile"), $, false, false);
    c.emit("            \n");
  } else {
    c.emit("            <img src=\"");
    c.emit($.playerAvatar);
    c.emit("\" data-fallback=\"avatar\" alt=\"");
    c.emit($.name);
    c.emit("\">\n            \n");
  }
  c.emit("        </div>\n    </div>\n</section>\n\n<section class=\"nv-window\" id=\"nv-inventory\" data-window-id=\"nv-inventory\" data-window-title=\"⟪007689⟫\" data-window-resizable=\"true\">\n    <div class=\"nv-window__bar\" data-window-drag-handle=\"true\">\n        <span class=\"nv-window__title\">⟪017596⟫</span>\n        <span class=\"nv-window__controls\">\n            <button type=\"button\" class=\"nv-window__btn\" data-window-minimize=\"nv-inventory\" title=\"⟪017556⟫\">-</button>\n        </span>\n    </div>\n    <div class=\"nv-window__body\">\n        <div class=\"nv-item-section\">\n            <div class=\"nv-item-section__title\">⟪017597⟫</div>\n            <div class=\"nv-item-grid\">\n                <div class=\"nv-item-slot\">\n                    <span class=\"nv-item-slot__type\">\n");
  if (R.bool(!R.bool(!R.bool($.wep2c)))) {
    c.emit("<span class=\"lime\" tooltip=\"⟪016555⟫");
    c.emit($.wep2);
    c.emit("  ⟪017598⟫");
    c.emit($.wep2e);
    c.emit(" ⟪017599⟫");
    c.emit($.wep2s);
    if (R.bool($.wep2sk_words)) {
      c.emit(" ⟪017600⟫");
      c.emit($.wep2sk_words);
    }
    c.emit("\">");
    c.emit($.wepk_words);
    c.emit("</span>\n");
  } else {
    c.emit($.wepk_words);
  }
  c.emit("</span>\n                    <strong class=\"nv-item-slot__name\">");
  c.emit($.wep_words);
  c.emit("</strong>\n                    <small class=\"nv-item-slot__meta\">\n");
  if (R.bool((R.bool($.wepsk) && R.bool(!R.bool(c.f.is_numeric($.wepsk)))))) {
    c.emit("<em class=\"nv-item-slot__sk\">");
    c.emit($.wepsk_words);
    c.emit("</em> · \n");
  }
  c.emit("⟪005841⟫ ");
  c.emit($.wepe);
  c.emit(" / ⟪013076⟫ ");
  c.emit($.weps);
  c.emit("</small>\n                </div>\n                <div class=\"nv-item-slot\">\n                    <span class=\"nv-item-slot__type\">\n");
  if (R.bool($.arbs)) {
    c.emit($.arbk_words);
  } else {
    c.emit("⟪017601⟫\n");
  }
  c.emit("</span>\n                    <strong class=\"nv-item-slot__name\">\n");
  if (R.bool($.arbs)) {
    c.emit($.arb_words);
  } else {
    c.emit("⟪011768⟫\n");
  }
  c.emit("</strong>\n                    <small class=\"nv-item-slot__meta\">\n");
  if (R.bool((R.bool((R.bool($.arbs) && R.bool($.arbsk))) && R.bool(!R.bool(c.f.is_numeric($.arbsk)))))) {
    c.emit("<em class=\"nv-item-slot__sk\">");
    c.emit($.arbsk_words);
    c.emit("</em> · \n");
  }
  c.emit("⟪005841⟫ ");
  c.emit($.arbe);
  c.emit(" / ⟪013076⟫ ");
  c.emit($.arbs);
  c.emit("</small>\n                </div>\n                <div class=\"nv-item-slot\">\n                    <span class=\"nv-item-slot__type\">\n");
  if (R.bool($.arhs)) {
    c.emit($.arhk_words);
  } else {
    c.emit("⟪017602⟫\n");
  }
  c.emit("</span>\n                    <strong class=\"nv-item-slot__name\">\n");
  if (R.bool($.arhs)) {
    c.emit($.arh_words);
  } else {
    c.emit("⟪011768⟫\n");
  }
  c.emit("</strong>\n                    <small class=\"nv-item-slot__meta\">\n");
  if (R.bool((R.bool((R.bool($.arhs) && R.bool($.arhsk))) && R.bool(!R.bool(c.f.is_numeric($.arhsk)))))) {
    c.emit("<em class=\"nv-item-slot__sk\">");
    c.emit($.arhsk_words);
    c.emit("</em> · \n");
  }
  c.emit("⟪005841⟫ ");
  c.emit($.arhe);
  c.emit(" / ⟪013076⟫ ");
  c.emit($.arhs);
  c.emit("</small>\n                </div>\n                <div class=\"nv-item-slot\">\n                    <span class=\"nv-item-slot__type\">\n");
  if (R.bool($.aras)) {
    c.emit($.arak_words);
  } else {
    c.emit("⟪017603⟫\n");
  }
  c.emit("</span>\n                    <strong class=\"nv-item-slot__name\">\n");
  if (R.bool($.aras)) {
    c.emit($.ara_words);
  } else {
    c.emit("⟪011768⟫\n");
  }
  c.emit("</strong>\n                    <small class=\"nv-item-slot__meta\">\n");
  if (R.bool((R.bool((R.bool($.aras) && R.bool($.arask))) && R.bool(!R.bool(c.f.is_numeric($.arask)))))) {
    c.emit("<em class=\"nv-item-slot__sk\">");
    c.emit($.arask_words);
    c.emit("</em> · \n");
  }
  c.emit("⟪005841⟫ ");
  c.emit($.arae);
  c.emit(" / ⟪013076⟫ ");
  c.emit($.aras);
  c.emit("</small>\n                </div>\n                <div class=\"nv-item-slot\">\n                    <span class=\"nv-item-slot__type\">\n");
  if (R.bool($.arfs)) {
    c.emit($.arfk_words);
  } else {
    c.emit("⟪017604⟫\n");
  }
  c.emit("</span>\n                    <strong class=\"nv-item-slot__name\">\n");
  if (R.bool($.arfs)) {
    c.emit($.arf_words);
  } else {
    c.emit("⟪011768⟫\n");
  }
  c.emit("</strong>\n                    <small class=\"nv-item-slot__meta\">\n");
  if (R.bool((R.bool((R.bool($.arfs) && R.bool($.arfsk))) && R.bool(!R.bool(c.f.is_numeric($.arfsk)))))) {
    c.emit("<em class=\"nv-item-slot__sk\">");
    c.emit($.arfsk_words);
    c.emit("</em> · \n");
  }
  c.emit("⟪005841⟫ ");
  c.emit($.arfe);
  c.emit(" / ⟪013076⟫ ");
  c.emit($.arfs);
  c.emit("</small>\n                </div>\n                <div class=\"nv-item-slot\">\n                    <span class=\"nv-item-slot__type\">\n");
  if (R.bool($.arts)) {
    c.emit($.artk_words);
  } else {
    c.emit("⟪011595⟫\n");
  }
  c.emit("</span>\n                    <strong class=\"nv-item-slot__name\">\n");
  if (R.bool($.arts)) {
    c.emit($.art_words);
  } else {
    c.emit("⟪011768⟫\n");
  }
  c.emit("</strong>\n                    <small class=\"nv-item-slot__meta\">\n");
  if (R.bool((R.bool((R.bool($.arts) && R.bool($.artsk))) && R.bool(!R.bool(c.f.is_numeric($.artsk)))))) {
    c.emit("<em class=\"nv-item-slot__sk\">");
    c.emit($.artsk_words);
    c.emit("</em> · \n");
  }
  c.emit("⟪005841⟫ ");
  c.emit($.arte);
  c.emit(" / ⟪013076⟫ ");
  c.emit($.arts);
  c.emit("</small>\n                </div>\n            </div>\n        </div>\n\n        <div class=\"nv-item-section\">\n            <div class=\"nv-item-section__title\">⟪017605⟫ · BAG [1-6] (⟪017606⟫)</div>\n            <div class=\"nv-item-grid\">\n                <div class=\"nv-item-slot\n");
  if (R.bool(!R.bool($.itms1))) {
    c.emit(" is-empty\n");
  } else if (R.bool((R.bool(R.eq(c.constant("CURSCRIPT"), "game")) && R.bool(R.eq($.mode, "command"))))) {
    c.emit(" is-usable\n");
  }
  c.emit("\" \n");
  if (R.bool((R.bool((R.bool($.itms1) && R.bool(R.eq(c.constant("CURSCRIPT"), "game")))) && R.bool(R.eq($.mode, "command"))))) {
    c.emit("onclick=\"\n");
    if (R.bool((R.bool(R.eq($.itmk1, "ZB")) && R.bool(R.eq($.itme1, 24))))) {
      c.emit("useClub24Card(1);return false;\n");
    } else {
      c.emit("$('mode').value='command';$('command').value='itm1';postCmd('gamecmd','command.php');return false;\n");
    }
    c.emit("\"\n");
  }
  c.emit(">\n                    <span class=\"nv-item-slot__type\">[1] \n");
  if (R.bool($.itms1)) {
    c.emit($.itmk1_words);
  } else {
    c.emit("⟪017607⟫\n");
  }
  c.emit("</span>\n                    <strong class=\"nv-item-slot__name\">\n");
  if (R.bool($.itms1)) {
    c.emit($.itm1_words);
  } else {
    c.emit("⟪011768⟫\n");
  }
  c.emit("</strong>\n                    <small class=\"nv-item-slot__meta\">\n");
  if (R.bool($.itms1)) {
    if (R.bool((R.bool($.itmsk1) && R.bool(!R.bool(c.f.is_numeric($.itmsk1)))))) {
      c.emit("<em class=\"nv-item-slot__sk\">");
      c.emit($.itmsk1_words);
      c.emit("</em> · \n");
    }
    c.emit("⟪005841⟫ ");
    c.emit($.itme1);
    c.emit(" / ⟪013076⟫ ");
    c.emit($.itms1);
  } else {
    c.emit("-\n");
  }
  c.emit("</small>\n                </div>\n                <div class=\"nv-item-slot\n");
  if (R.bool(!R.bool($.itms2))) {
    c.emit(" is-empty\n");
  } else if (R.bool((R.bool(R.eq(c.constant("CURSCRIPT"), "game")) && R.bool(R.eq($.mode, "command"))))) {
    c.emit(" is-usable\n");
  }
  c.emit("\" \n");
  if (R.bool((R.bool((R.bool($.itms2) && R.bool(R.eq(c.constant("CURSCRIPT"), "game")))) && R.bool(R.eq($.mode, "command"))))) {
    c.emit("onclick=\"\n");
    if (R.bool((R.bool(R.eq($.itmk2, "ZB")) && R.bool(R.eq($.itme2, 24))))) {
      c.emit("useClub24Card(2);return false;\n");
    } else {
      c.emit("$('mode').value='command';$('command').value='itm2';postCmd('gamecmd','command.php');return false;\n");
    }
    c.emit("\"\n");
  }
  c.emit(">\n                    <span class=\"nv-item-slot__type\">[2] \n");
  if (R.bool($.itms2)) {
    c.emit($.itmk2_words);
  } else {
    c.emit("⟪017607⟫\n");
  }
  c.emit("</span>\n                    <strong class=\"nv-item-slot__name\">\n");
  if (R.bool($.itms2)) {
    c.emit($.itm2_words);
  } else {
    c.emit("⟪011768⟫\n");
  }
  c.emit("</strong>\n                    <small class=\"nv-item-slot__meta\">\n");
  if (R.bool($.itms2)) {
    if (R.bool((R.bool($.itmsk2) && R.bool(!R.bool(c.f.is_numeric($.itmsk2)))))) {
      c.emit("<em class=\"nv-item-slot__sk\">");
      c.emit($.itmsk2_words);
      c.emit("</em> · \n");
    }
    c.emit("⟪005841⟫ ");
    c.emit($.itme2);
    c.emit(" / ⟪013076⟫ ");
    c.emit($.itms2);
  } else {
    c.emit("-\n");
  }
  c.emit("</small>\n                </div>\n                <div class=\"nv-item-slot\n");
  if (R.bool(!R.bool($.itms3))) {
    c.emit(" is-empty\n");
  } else if (R.bool((R.bool(R.eq(c.constant("CURSCRIPT"), "game")) && R.bool(R.eq($.mode, "command"))))) {
    c.emit(" is-usable\n");
  }
  c.emit("\" \n");
  if (R.bool((R.bool((R.bool($.itms3) && R.bool(R.eq(c.constant("CURSCRIPT"), "game")))) && R.bool(R.eq($.mode, "command"))))) {
    c.emit("onclick=\"\n");
    if (R.bool((R.bool(R.eq($.itmk3, "ZB")) && R.bool(R.eq($.itme3, 24))))) {
      c.emit("useClub24Card(3);return false;\n");
    } else {
      c.emit("$('mode').value='command';$('command').value='itm3';postCmd('gamecmd','command.php');return false;\n");
    }
    c.emit("\"\n");
  }
  c.emit(">\n                    <span class=\"nv-item-slot__type\">[3] \n");
  if (R.bool($.itms3)) {
    c.emit($.itmk3_words);
  } else {
    c.emit("⟪017607⟫\n");
  }
  c.emit("</span>\n                    <strong class=\"nv-item-slot__name\">\n");
  if (R.bool($.itms3)) {
    c.emit($.itm3_words);
  } else {
    c.emit("⟪011768⟫\n");
  }
  c.emit("</strong>\n                    <small class=\"nv-item-slot__meta\">\n");
  if (R.bool($.itms3)) {
    if (R.bool((R.bool($.itmsk3) && R.bool(!R.bool(c.f.is_numeric($.itmsk3)))))) {
      c.emit("<em class=\"nv-item-slot__sk\">");
      c.emit($.itmsk3_words);
      c.emit("</em> · \n");
    }
    c.emit("⟪005841⟫ ");
    c.emit($.itme3);
    c.emit(" / ⟪013076⟫ ");
    c.emit($.itms3);
  } else {
    c.emit("-\n");
  }
  c.emit("</small>\n                </div>\n                <div class=\"nv-item-slot\n");
  if (R.bool(!R.bool($.itms4))) {
    c.emit(" is-empty\n");
  } else if (R.bool((R.bool(R.eq(c.constant("CURSCRIPT"), "game")) && R.bool(R.eq($.mode, "command"))))) {
    c.emit(" is-usable\n");
  }
  c.emit("\" \n");
  if (R.bool((R.bool((R.bool($.itms4) && R.bool(R.eq(c.constant("CURSCRIPT"), "game")))) && R.bool(R.eq($.mode, "command"))))) {
    c.emit("onclick=\"\n");
    if (R.bool((R.bool(R.eq($.itmk4, "ZB")) && R.bool(R.eq($.itme4, 24))))) {
      c.emit("useClub24Card(4);return false;\n");
    } else {
      c.emit("$('mode').value='command';$('command').value='itm4';postCmd('gamecmd','command.php');return false;\n");
    }
    c.emit("\"\n");
  }
  c.emit(">\n                    <span class=\"nv-item-slot__type\">[4] \n");
  if (R.bool($.itms4)) {
    c.emit($.itmk4_words);
  } else {
    c.emit("⟪017607⟫\n");
  }
  c.emit("</span>\n                    <strong class=\"nv-item-slot__name\">\n");
  if (R.bool($.itms4)) {
    c.emit($.itm4_words);
  } else {
    c.emit("⟪011768⟫\n");
  }
  c.emit("</strong>\n                    <small class=\"nv-item-slot__meta\">\n");
  if (R.bool($.itms4)) {
    if (R.bool((R.bool($.itmsk4) && R.bool(!R.bool(c.f.is_numeric($.itmsk4)))))) {
      c.emit("<em class=\"nv-item-slot__sk\">");
      c.emit($.itmsk4_words);
      c.emit("</em> · \n");
    }
    c.emit("⟪005841⟫ ");
    c.emit($.itme4);
    c.emit(" / ⟪013076⟫ ");
    c.emit($.itms4);
  } else {
    c.emit("-\n");
  }
  c.emit("</small>\n                </div>\n                <div class=\"nv-item-slot\n");
  if (R.bool(!R.bool($.itms5))) {
    c.emit(" is-empty\n");
  } else if (R.bool((R.bool(R.eq(c.constant("CURSCRIPT"), "game")) && R.bool(R.eq($.mode, "command"))))) {
    c.emit(" is-usable\n");
  }
  c.emit("\" \n");
  if (R.bool((R.bool((R.bool($.itms5) && R.bool(R.eq(c.constant("CURSCRIPT"), "game")))) && R.bool(R.eq($.mode, "command"))))) {
    c.emit("onclick=\"\n");
    if (R.bool((R.bool(R.eq($.itmk5, "ZB")) && R.bool(R.eq($.itme5, 24))))) {
      c.emit("useClub24Card(5);return false;\n");
    } else {
      c.emit("$('mode').value='command';$('command').value='itm5';postCmd('gamecmd','command.php');return false;\n");
    }
    c.emit("\"\n");
  }
  c.emit(">\n                    <span class=\"nv-item-slot__type\">[5] \n");
  if (R.bool($.itms5)) {
    c.emit($.itmk5_words);
  } else {
    c.emit("⟪017607⟫\n");
  }
  c.emit("</span>\n                    <strong class=\"nv-item-slot__name\">\n");
  if (R.bool($.itms5)) {
    c.emit($.itm5_words);
  } else {
    c.emit("⟪011768⟫\n");
  }
  c.emit("</strong>\n                    <small class=\"nv-item-slot__meta\">\n");
  if (R.bool($.itms5)) {
    if (R.bool((R.bool($.itmsk5) && R.bool(!R.bool(c.f.is_numeric($.itmsk5)))))) {
      c.emit("<em class=\"nv-item-slot__sk\">");
      c.emit($.itmsk5_words);
      c.emit("</em> · \n");
    }
    c.emit("⟪005841⟫ ");
    c.emit($.itme5);
    c.emit(" / ⟪013076⟫ ");
    c.emit($.itms5);
  } else {
    c.emit("-\n");
  }
  c.emit("</small>\n                </div>\n                <div class=\"nv-item-slot\n");
  if (R.bool(!R.bool($.itms6))) {
    c.emit(" is-empty\n");
  } else if (R.bool((R.bool(R.eq(c.constant("CURSCRIPT"), "game")) && R.bool(R.eq($.mode, "command"))))) {
    c.emit(" is-usable\n");
  }
  c.emit("\" \n");
  if (R.bool((R.bool((R.bool($.itms6) && R.bool(R.eq(c.constant("CURSCRIPT"), "game")))) && R.bool(R.eq($.mode, "command"))))) {
    c.emit("onclick=\"\n");
    if (R.bool((R.bool(R.eq($.itmk6, "ZB")) && R.bool(R.eq($.itme6, 24))))) {
      c.emit("useClub24Card(6);return false;\n");
    } else {
      c.emit("$('mode').value='command';$('command').value='itm6';postCmd('gamecmd','command.php');return false;\n");
    }
    c.emit("\"\n");
  }
  c.emit(">\n                    <span class=\"nv-item-slot__type\">[6] \n");
  if (R.bool($.itms6)) {
    c.emit($.itmk6_words);
  } else {
    c.emit("⟪017607⟫\n");
  }
  c.emit("</span>\n                    <strong class=\"nv-item-slot__name\">\n");
  if (R.bool($.itms6)) {
    c.emit($.itm6_words);
  } else {
    c.emit("⟪011768⟫\n");
  }
  c.emit("</strong>\n                    <small class=\"nv-item-slot__meta\">\n");
  if (R.bool($.itms6)) {
    if (R.bool((R.bool($.itmsk6) && R.bool(!R.bool(c.f.is_numeric($.itmsk6)))))) {
      c.emit("<em class=\"nv-item-slot__sk\">");
      c.emit($.itmsk6_words);
      c.emit("</em> · \n");
    }
    c.emit("⟪005841⟫ ");
    c.emit($.itme6);
    c.emit(" / ⟪013076⟫ ");
    c.emit($.itms6);
  } else {
    c.emit("-\n");
  }
  c.emit("</small>\n                </div>\n            </div>\n        </div>\n    </div>\n</section>\n");
  return 1;
}
