// BUFFALO · gamedata/templates/1_user.tpl.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  $.u_templateid = c.options.skinIndex;
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  c.include(c.f.template("header"), $, false, false);
  $.us_user = R.copy((R.bool(($.username_html != null)) ? $.username_html : c.f.htmlspecialchars(R.str(($.username ?? "")), c.constant("ENT_QUOTES"), "UTF-8", false)));
  $.us_nick = R.copy(($.nickinfo ?? ""));
  $.us_vgames = R.copy(($.validgames ?? 0));
  $.us_wgames = R.copy(($.wingames ?? 0));
  $.us_wrate = R.copy(($.winning_rate ?? "0%"));
  $.us_c1 = R.copy(($.credits ?? 0));
  $.us_c2 = R.copy(($.credits2 ?? 0));
  $.us_pd_state = R.copy(($.paperdoll_live_state ?? ""));
  $.us_avatar = R.copy(($.avatar_preview ?? "img/question.gif"));
  $.us_sel_icon = R.copy(($.select_icon ?? 0));
  $.us_gender = R.copy(($.gender ?? "m"));
  $.us_sex_m = R.copy((R.bool((R.lookup($.sexinfo, "m") != null)) ? R.at($.sexinfo, "m") : "⟪003294⟫"));
  $.us_sex_f = R.copy((R.bool((R.lookup($.sexinfo, "f") != null)) ? R.at($.sexinfo, "f") : "⟪003295⟫"));
  $.us_icons = R.copy((R.bool((R.bool(($.iconarray != null)) && R.bool(c.f.is_array($.iconarray)))) ? $.iconarray : R.record()));
  $.us_tplid = R.copy((R.bool(($.u_templateid != null)) ? R.int($.u_templateid) : 0));
  $.us_gid = R.copy((R.bool((R.lookup($.udata, "groupid") != null)) ? R.int(R.at($.udata, "groupid")) : 1));
  $.us_nicks = R.copy((R.bool((R.bool(($.nick_options != null)) && R.bool(c.f.is_array($.nick_options)))) ? $.nick_options : R.record()));
  $.us_nick_def = R.copy(($.default_nick_comment ?? "⟪017227⟫"));
  $.us_nick_cmt = R.copy(($.cur_nick_comment ?? $.us_nick_def));
  $.us_motto = R.copy(($.motto_html ?? ""));
  $.us_killmsg = R.copy(($.killmsg_html ?? ""));
  $.us_lastword = R.copy(($.lastword_html ?? ""));
  $.us_vol = R.copy(($.bgm_volume ?? 20));
  $.us_boons = R.copy((R.bool((R.bool(($.boon_cards != null)) && R.bool(c.f.is_array($.boon_cards)))) ? $.boon_cards : R.record()));
  $.us_queue = R.copy((R.bool((R.bool(($.activation_queue != null)) && R.bool(c.f.is_array($.activation_queue)))) ? $.activation_queue : R.record()));
  $.us_boon_cnt = R.copy((R.bool(($.boon_count != null)) ? R.int($.boon_count) : c.f.count($.us_queue)));
  $.us_first_boon = R.copy((R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.us_boons, "0", true), "name")))) ? R.at(R.at($.us_boons, "0"), "name") : ""));
  $.us_tl_avail = !R.bool(!R.bool($.talent_available));
  $.us_tl_free = R.copy((R.bool(($.talent_free != null)) ? R.int($.talent_free) : 0));
  $.us_def_tab = R.copy((R.bool(!R.bool(!R.bool($.talent_notice))) ? "talent" : "identity"));
  $.us_has_sync = (R.bool((R.bool(!R.bool(!R.bool($.show_sync_button))) && R.bool(!R.bool($.show_reverse_migrate_button)))) || R.bool(!R.bool(!R.bool($.show_reverse_migrate_button))));
  c.emit("<link rel=\"stylesheet\" href=\"templates/default/assets/user-studio.css?v=20261215\">\n<div class=\"user-studio\" id=\"user-studio\" data-default-tab=\"");
  c.emit($.us_def_tab);
  c.emit("\">\n<header class=\"us-cover\">\n<div class=\"us-nav-switch\">\n<div class=\"us-book-pills\">\n<a class=\"us-book-pill\" href=\"user_profile.php\">⟪017228⟫</a>\n<a class=\"us-book-pill\" href=\"user_profile.php#arrange\">⟪017229⟫</a>\n<span class=\"us-book-pill is-current\" aria-current=\"page\">⟪017230⟫</span>\n</div>\n<div class=\"us-cover-note\">⟪017231⟫</div>\n</div>\n<div class=\"us-brand\">\n<svg viewBox=\"0 0 94 44\" aria-hidden=\"true\"><path d=\"M47 39C35 30 25 30 14 29V9L8 7V33Q29 33 47 40Q65 33 86 33V7L80 9V29Q62 29 47 39V20M14 9Q29 9 40 17M80 9Q65 9 54 17M47 0L50 9L58 12L50 15L47 24L44 15L36 12L44 9Z\"/><path d=\"M19 15L35 19M19 21L39 26M75 15L59 19M75 21L55 26\"/></svg>\n<h1>⟪017232⟫</h1>\n<div>⟪017233⟫</div>\n</div>\n<div class=\"us-stats\">\n<span>⟪017234⟫<b>");
  c.emit($.us_vgames);
  c.emit("</b></span>\n<span>⟪017235⟫<b>");
  c.emit($.us_wgames);
  c.emit("</b></span>\n<span>⟪011765⟫<b>");
  c.emit($.us_wrate);
  c.emit("</b></span>\n<div class=\"us-stats-wallet\">\n<span>⟪011294⟫ <b id=\"credits\">");
  c.emit($.us_c1);
  c.emit("</b></span>\n<span>⟪008732⟫ <b id=\"credits2\">");
  c.emit($.us_c2);
  c.emit("</b></span>\n</div>\n</div>\n</header>\n\n<div class=\"us-main\">\n<aside class=\"us-card-col\" aria-label=\"⟪017237⟫\">\n<div class=\"us-card-head\">\n<span class=\"us-card-title\">⟪017236⟫</span>\n");
  if (R.bool(!R.eq($.us_pd_state, "", true))) {
    c.emit("<div class=\"us-preview-toggle\" role=\"group\" aria-label=\"⟪017240⟫\">\n<button type=\"button\" class=\"us-preview-btn\" data-us-preview=\"paperdoll\" aria-pressed=\"true\">⟪017238⟫</button>\n<button type=\"button\" class=\"us-preview-btn\" data-us-preview=\"avatar\" aria-pressed=\"false\">⟪017239⟫</button>\n</div>\n");
  }
  c.emit("</div>\n\n<div class=\"us-stage\">\n<div class=\"us-stage-figure\">\n");
  if (R.bool(!R.eq($.us_pd_state, "", true))) {
    c.emit("<div id=\"us-live-pd-wrap\">\n<canvas width=\"150\" height=\"210\" id=\"us-live-pd\" data-pd-state=\"");
    c.emit($.us_pd_state);
    c.emit("\" data-pd-height=\"200\" role=\"img\" aria-label=\"⟪017241⟫\"></canvas>\n</div>\n");
  }
  c.emit("<div id=\"us-live-avatar-wrap\"\n");
  if (R.bool(!R.eq($.us_pd_state, "", true))) {
    c.emit(" hidden\n");
  }
  c.emit(">\n<img id=\"us-live-avatar\" src=\"");
  c.emit($.us_avatar);
  c.emit("\" alt=\"");
  c.emit($.us_sel_icon);
  c.emit("\">\n</div>\n</div>\n<div class=\"us-owner-name\">");
  c.emit($.us_user);
  c.emit("</div>\n<div class=\"us-live-nick\" id=\"us-live-nick\">");
  c.emit($.us_nick);
  c.emit("</div>\n</div>\n\n<div class=\"us-quotes\" aria-label=\"⟪017242⟫\">\n<div class=\"us-quote-item\">\n<span class=\"us-quote-label\">⟪011702⟫</span>\n<div class=\"us-quote-text\" id=\"us-live-motto\">\n");
  if (R.bool(!R.eq($.us_motto, "", true))) {
    c.emit("「");
    c.emit($.us_motto);
    c.emit("」\n");
  } else {
    c.emit("⟪017243⟫\n");
  }
  c.emit("</div>\n</div>\n<div class=\"us-quote-item\">\n<span class=\"us-quote-label\">⟪017244⟫</span>\n<div class=\"us-quote-text\" id=\"us-live-killmsg\">\n");
  if (R.bool(!R.eq($.us_killmsg, "", true))) {
    c.emit("「");
    c.emit($.us_killmsg);
    c.emit("」\n");
  } else {
    c.emit("⟪017245⟫\n");
  }
  c.emit("</div>\n</div>\n<div class=\"us-quote-item\">\n<span class=\"us-quote-label\">⟪003513⟫</span>\n<div class=\"us-quote-text\" id=\"us-live-lastword\">\n");
  if (R.bool(!R.eq($.us_lastword, "", true))) {
    c.emit("「");
    c.emit($.us_lastword);
    c.emit("」\n");
  } else {
    c.emit("⟪017246⟫\n");
  }
  c.emit("</div>\n</div>\n</div>\n\n<div class=\"us-card-foot\">\n<div class=\"us-next-boon\">\n");
  if (R.bool(!R.eq($.us_first_boon, "", true))) {
    c.emit("<span>⟪017247⟫<b>");
    c.emit($.us_first_boon);
    c.emit("</b></span>\n");
  } else if (R.bool((R.cmp($.us_boon_cnt, 0) > 0))) {
    c.emit("<span>⟪017248⟫<b>");
    c.emit($.us_boon_cnt);
    c.emit(" ⟪000026⟫</b></span>\n");
  } else {
    c.emit("<span>⟪017249⟫</span>\n");
  }
  c.emit("<button type=\"button\" class=\"us-btn\" style=\"padding:2px 8px;font-size:11px\" data-us-jump=\"boons\">⟪011616⟫</button>\n</div>\n</div>\n</aside>\n\n<div class=\"us-bench-col\">\n<nav class=\"us-tabs\" role=\"tablist\" aria-label=\"⟪017253⟫\">\n<button type=\"button\" class=\"us-tab\" role=\"tab\" data-us-tab=\"identity\" aria-selected=\"true\">⟪017250⟫</button>\n<button type=\"button\" class=\"us-tab\" role=\"tab\" data-us-tab=\"paperdoll\" aria-selected=\"false\">⟪017251⟫</button>\n<button type=\"button\" class=\"us-tab\" role=\"tab\" data-us-tab=\"talent\" aria-selected=\"false\">\n<span>⟪017252⟫</span>\n");
  if (R.bool((R.bool($.us_tl_avail) && R.bool((R.cmp($.us_tl_free, 0) > 0))))) {
    c.emit("<span class=\"us-tab-badge\">⟪017254⟫ ");
    c.emit($.us_tl_free);
    c.emit("</span>\n");
  }
  c.emit("</button>\n<button type=\"button\" class=\"us-tab\" role=\"tab\" data-us-tab=\"boons\" aria-selected=\"false\">\n<span>⟪017255⟫</span>\n");
  if (R.bool((R.cmp($.us_boon_cnt, 0) > 0))) {
    c.emit("<span class=\"us-tab-badge\">");
    c.emit($.us_boon_cnt);
    c.emit("</span>\n");
  }
  c.emit("</button>\n<button type=\"button\" class=\"us-tab\" role=\"tab\" data-us-tab=\"prefs\" aria-selected=\"false\">⟪017256⟫</button>\n");
  if (R.bool($.us_has_sync)) {
    c.emit("<button type=\"button\" class=\"us-tab\" role=\"tab\" data-us-tab=\"sync\" aria-selected=\"false\">⟪017257⟫</button>\n");
  }
  c.emit("</nav>\n\n<div class=\"us-workbench\">\n<div class=\"us-feedback-wrap\">\n<div id=\"notice\" class=\"us-feedback\" role=\"status\" aria-live=\"polite\"></div>\n<div id=\"info\" class=\"us-feedback\" role=\"status\" aria-live=\"polite\"></div>\n<div id=\"error\" class=\"us-feedback us-feedback--error\" role=\"alert\"></div>\n</div>\n\n<form method=\"post\" action=\"user.php\" name=\"userdata\" id=\"userdata\" onsubmit=\"postCmd('userdata','user.php');return false;\">\n<input type=\"hidden\" name=\"mode\" value=\"edit\">\n\n<section class=\"us-pane\" data-us-pane=\"identity\">\n<div class=\"us-pane-head\">\n<h2>⟪017258⟫</h2>\n<span class=\"us-pane-sub\">⟪017259⟫</span>\n</div>\n\n<div class=\"us-form-grid\">\n<div class=\"us-row\">\n<div class=\"us-label\">⟪017260⟫</div>\n<div class=\"us-field\">\n<div class=\"us-avatar-picker\">\n<div class=\"us-gender-group\">\n<label class=\"us-gender-opt\">\n<input type=\"radio\" id=\"male\" name=\"gender\" onclick=\"userIconMover()\" value=\"m\" \n");
  if (R.bool(!R.eq($.us_gender, "f"))) {
    c.emit("checked\n");
  }
  c.emit(">\n<span>");
  c.emit($.us_sex_m);
  c.emit("</span>\n</label>\n<label class=\"us-gender-opt\">\n<input type=\"radio\" name=\"gender\" onclick=\"userIconMover()\" value=\"f\" \n");
  if (R.bool(R.eq($.us_gender, "f"))) {
    c.emit("checked\n");
  }
  c.emit(">\n<span>");
  c.emit($.us_sex_f);
  c.emit("</span>\n</label>\n</div>\n<div class=\"us-icon-selector\">\n<div id=\"userIconImg\" class=\"iconImg us-icon-thumb\">\n<img src=\"");
  c.emit($.us_avatar);
  c.emit("\" alt=\"");
  c.emit($.us_sel_icon);
  c.emit("\">\n</div>\n<div>\n<select id=\"icon\" name=\"icon\" onchange=\"userIconMover()\">\n");
  if (R.bool(c.f.is_array($.us_icons))) {
    const _loop1Source = $.us_icons;
    _loop1: for (const _loop1Key of R.keys(_loop1Source)) {
      c.tick();
      $.icon_opt = R.copy(_loop1Source[_loop1Key]);
      c.emit($.icon_opt);
    }
  }
  c.emit("</select>\n<div class=\"us-icon-hint\">⟪017261⟫</div>\n</div>\n</div>\n</div>\n</div>\n</div>\n\n<div class=\"us-row\">\n<label class=\"us-label\" for=\"nick\">⟪011670⟫</label>\n<div class=\"us-field\">\n<select id=\"nick\" name=\"nick\">\n");
  if (R.bool(c.f.is_array($.us_nicks))) {
    const _loop2Source = $.us_nicks;
    _loop2: for (const _loop2Key of R.keys(_loop2Source)) {
      c.tick();
      $.nopt = R.copy(_loop2Source[_loop2Key]);
      c.emit("<option value=\"");
      c.emit(R.at($.nopt, "val"));
      c.emit("\"\n");
      if (R.bool(R.at($.nopt, "selected"))) {
        c.emit(" selected\n");
      }
      c.emit(" comments=\"");
      c.emit(R.at($.nopt, "comment_attr"));
      c.emit("\" data-nick-html=\"");
      c.emit(R.at($.nopt, "badge_attr"));
      c.emit("\">");
      c.emit(R.at($.nopt, "label"));
      c.emit("</option>\n");
    }
  }
  c.emit("</select>\n<div id=\"nickcmt\" class=\"us-nick-desc\" data-default-cmt=\"");
  c.emit($.us_nick_def);
  c.emit("\">");
  c.emit($.us_nick_cmt);
  c.emit("</div>\n</div>\n</div>\n");
  if (R.bool((R.bool(!R.bool(!R.bool($.t1_list))) && R.bool(!R.bool(!R.bool($.t2_list)))))) {
    c.emit("<div class=\"us-row\">\n<label class=\"us-label\" for=\"us-club\">⟪013209⟫</label>\n<div class=\"us-field\">\n<select id=\"us-club\" name=\"club\">\n<optgroup label=\"⟪010102⟫\">\n");
    if (R.bool(c.f.is_array($.t2_list))) {
      const _loop3Source = $.t2_list;
      _loop3: for (const _loop3Key of R.keys(_loop3Source)) {
        c.tick();
        $.key = R.copy(_loop3Source[_loop3Key]);
        c.emit("<option value=\"");
        c.emit($.key);
        c.emit("\">");
        c.emit(R.at($.clubinfo, $.key));
        c.emit("</option>\n");
      }
    }
    c.emit("</optgroup>\n<optgroup label=\"⟪010103⟫\">\n");
    if (R.bool(c.f.is_array($.t1_list))) {
      const _loop4Source = $.t1_list;
      _loop4: for (const _loop4Key of R.keys(_loop4Source)) {
        c.tick();
        $.key = R.copy(_loop4Source[_loop4Key]);
        c.emit("<option value=\"");
        c.emit($.key);
        c.emit("\">");
        c.emit(R.at($.clubinfo, $.key));
        c.emit("</option>\n");
      }
    }
    c.emit("</optgroup>\n</select>\n<div class=\"us-icon-hint\">⟪017262⟫</div>\n</div>\n</div>\n");
  }
  c.emit("<div class=\"us-row\">\n<label class=\"us-label\" for=\"us-motto\">⟪011702⟫</label>\n<div class=\"us-field\">\n<input id=\"us-motto\" type=\"text\" name=\"motto\" maxlength=\"30\" value=\"");
  c.emit($.us_motto);
  c.emit("\" placeholder=\"⟪017263⟫30⟪017191⟫\">\n</div>\n</div>\n\n<div class=\"us-row\">\n<label class=\"us-label\" for=\"us-killmsg\">⟪017244⟫</label>\n<div class=\"us-field\">\n<input id=\"us-killmsg\" type=\"text\" name=\"killmsg\" maxlength=\"30\" value=\"");
  c.emit($.us_killmsg);
  c.emit("\" placeholder=\"⟪017193⟫30⟪017264⟫\">\n</div>\n</div>\n\n<div class=\"us-row\">\n<label class=\"us-label\" for=\"us-lastword\">⟪003513⟫</label>\n<div class=\"us-field\">\n<input id=\"us-lastword\" type=\"text\" name=\"lastword\" maxlength=\"30\" value=\"");
  c.emit($.us_lastword);
  c.emit("\" placeholder=\"⟪017194⟫30⟪017264⟫\">\n</div>\n</div>\n</div>\n\n<div class=\"us-actions\">\n<span class=\"us-actions-hint\">⟪017265⟫</span>\n<div class=\"us-btn-group\">\n<input type=\"reset\" class=\"us-btn\" id=\"reset\" name=\"reset\" value=\"⟪016631⟫\">\n<input type=\"submit\" class=\"us-btn us-btn--primary\" id=\"post\" onclick=\"postCmd('userdata','user.php');return false;\" value=\"⟪017267⟫\">\n</div>\n</div>\n</section>\n\n<section class=\"us-pane\" data-us-pane=\"prefs\" hidden>\n<div class=\"us-pane-head\">\n<h2>⟪017266⟫</h2>\n<span class=\"us-pane-sub\">⟪017268⟫");
  c.emit($.us_user);
  c.emit(" · ⟪017270⟫</span>\n</div>\n\n<div class=\"us-form-grid\">\n<div class=\"us-row\">\n<div class=\"us-label\">⟪017269⟫</div>\n<div class=\"us-field\">\n<div class=\"us-theme-grid\">\n<label class=\"us-theme-card\" for=\"template_1\">\n<input type=\"radio\" id=\"template_1\" name=\"templateid\" value=\"0\" \n");
  if (R.bool(!R.bool($.us_tplid))) {
    c.emit("checked\n");
  }
  c.emit(">\n<span>\n<span class=\"us-theme-name\">⟪017271⟫</span>\n<span class=\"us-theme-desc\">⟪017272⟫</span>\n</span>\n</label>\n<label class=\"us-theme-card\" for=\"template_3\">\n<input type=\"radio\" id=\"template_3\" name=\"templateid\" value=\"2\" \n");
  if (R.bool(R.eq($.us_tplid, 2))) {
    c.emit("checked\n");
  }
  c.emit(">\n<span>\n<span class=\"us-theme-name\">⟪017273⟫</span>\n<span class=\"us-theme-desc\">⟪017274⟫</span>\n</span>\n</label>\n<label class=\"us-theme-card\" for=\"template_4\">\n<input type=\"radio\" id=\"template_4\" name=\"templateid\" value=\"3\" \n");
  if (R.bool(R.eq($.us_tplid, 3))) {
    c.emit("checked\n");
  }
  c.emit(">\n<span>\n<span class=\"us-theme-name\">⟪017275⟫</span>\n<span class=\"us-theme-desc\">⟪017276⟫</span>\n</span>\n</label>\n<label class=\"us-theme-card\n");
  c.emit("\" for=\"template_2\">\n<input type=\"radio\" id=\"template_2\" name=\"templateid\" value=\"1\" \n");
  if (R.bool(R.eq($.us_tplid, 1))) {
    c.emit("checked\n");
  }
  c.emit(">\n<span>\n<span class=\"us-theme-name\">⟪017277⟫</span>\n<span class=\"us-theme-desc\">⟪017278⟫</span>\n</span>\n</label>\n</div>\n</div>\n</div>\n\n<div class=\"us-row\">\n<label class=\"us-label\" for=\"us-volume-num\">⟪017279⟫</label>\n<div class=\"us-field\">\n<div class=\"us-volume-box\">\n<input type=\"range\" id=\"us-volume-range\" class=\"us-volume-range\" min=\"0\" max=\"100\" value=\"");
  c.emit($.us_vol);
  c.emit("\" aria-label=\"⟪017280⟫\">\n<input type=\"number\" id=\"us-volume-num\" name=\"volume\" min=\"0\" max=\"100\" value=\"");
  c.emit($.us_vol);
  c.emit("\">\n<span>%</span>\n</div>\n<div class=\"us-icon-hint\">⟪017281⟫</div>\n</div>\n</div>\n\n<div class=\"us-row\">\n<div class=\"us-label\">⟪016629⟫</div>\n<div class=\"us-field\">\n<details class=\"us-pass-drawer\">\n<summary>\n<span>⟪017282⟫</span>\n<span class=\"us-pass-arrow\" aria-hidden=\"true\">▸</span>\n</summary>\n<div class=\"us-pass-body\">\n<div class=\"us-pass-row\">\n<label for=\"opass\">⟪017283⟫</label>\n<input type=\"password\" id=\"opass\" name=\"opass\" maxlength=\"24\" value=\"\" autocomplete=\"current-password\" placeholder=\"⟪017287⟫\">\n</div>\n<div class=\"us-pass-row\">\n<label for=\"npass\">⟪017284⟫</label>\n<input type=\"password\" id=\"npass\" name=\"npass\" maxlength=\"24\" value=\"\" autocomplete=\"new-password\" placeholder=\"⟪017288⟫256⟪017289⟫\">\n</div>\n<div class=\"us-pass-row\">\n<label for=\"rnpass\">⟪017285⟫</label>\n<input type=\"password\" id=\"rnpass\" name=\"rnpass\" maxlength=\"24\" value=\"\" autocomplete=\"new-password\" placeholder=\"⟪017290⟫\">\n</div>\n</div>\n</details>\n</div>\n</div>\n</div>\n\n<div class=\"us-actions\">\n<span class=\"us-actions-hint\">⟪017286⟫</span>\n<div class=\"us-btn-group\">\n<input type=\"reset\" class=\"us-btn\" value=\"⟪016631⟫\">\n<input type=\"submit\" class=\"us-btn us-btn--primary\" onclick=\"postCmd('userdata','user.php');return false;\" value=\"⟪017291⟫\">\n</div>\n</div>\n</section>\n</form>\n\n<section class=\"us-pane\" data-us-pane=\"paperdoll\" hidden>\n");
  c.include(c.f.template("user_paperdoll"), $, false, false);
  c.emit("</section>\n\n<section class=\"us-pane\" data-us-pane=\"talent\" hidden>\n");
  c.include(c.f.template("user_talent"), $, false, false);
  c.emit("</section>\n\n<section class=\"us-pane\" data-us-pane=\"boons\" hidden>\n<div class=\"us-pane-head\">\n<h2>⟪017292⟫</h2>\n<span class=\"us-pane-sub\">⟪017293⟫</span>\n</div>\n\n<div class=\"us-redeem-box\">\n<form method=\"post\" action=\"user.php\" name=\"activation_form\" id=\"activation_form\" class=\"us-redeem-form\" onsubmit=\"postCmd('activation_form','user.php');return false;\">\n<input type=\"hidden\" name=\"mode\" value=\"redeem\">\n<input type=\"hidden\" name=\"reward_csrf\" value=\"");
  c.emit($.activation_csrf);
  c.emit("\">\n<input type=\"hidden\" name=\"activation_request\" id=\"activation_request\" value=\"");
  c.emit($.activation_request);
  c.emit("\">\n<label for=\"activation_code\" style=\"font-weight:600\">⟪017294⟫</label>\n<input type=\"text\" name=\"activation_code\" id=\"activation_code\" maxlength=\"80\" size=\"40\" autocomplete=\"off\" placeholder=\"⟪017295⟫\" required>\n<input type=\"submit\" class=\"us-btn us-btn--primary\" value=\"⟪017296⟫\">\n</form>\n<div id=\"activation_info\">");
  c.emit($.activation_info);
  c.emit("</div>\n<div class=\"us-redeem-note\">⟪017297⟫ <a href=\"messages.php\">⟪017298⟫</a>⟪017299⟫</div>\n</div>\n\n<div class=\"us-boon-head\">\n<h3>⟪017300⟫ ");
  c.emit($.us_boon_cnt);
  c.emit(" ⟪017303⟫</h3>\n</div>\n<p class=\"us-boon-rule\">⟪017301⟫AN:OTHER⟪017302⟫</p>\n");
  if (R.bool($.us_boons)) {
    c.emit("<ol class=\"us-boon-grid\">\n");
    if (R.bool(c.f.is_array($.us_boons))) {
      const _loop5Source = $.us_boons;
      _loop5: for (const _loop5Key of R.keys(_loop5Source)) {
        c.tick();
        $.bidx = _loop5Key;
        $.bcard = R.copy(_loop5Source[_loop5Key]);
        c.emit("<li class=\"us-boon-card\n");
        if (R.bool(R.eq($.bidx, 0))) {
          c.emit(" is-first\n");
        }
        c.emit("\">\n<span class=\"us-boon-idx\">#\n");
        c.emit(R.add($.bidx, 1));
        c.emit("</span>\n");
        if (R.bool(!R.eq(R.at($.bcard, "rarity"), "", true))) {
          c.emit("<span class=\"us-boon-tier\" data-tier=\"");
          c.emit(R.at($.bcard, "rarity"));
          c.emit("\">");
          c.emit(R.at($.bcard, "rarity"));
          c.emit("</span>\n");
        }
        c.emit("<div class=\"us-boon-body\">\n<div class=\"us-boon-name\">\n<span>");
        c.emit(R.at($.bcard, "name"));
        c.emit("</span>\n");
        if (R.bool(R.eq($.bidx, 0))) {
          c.emit("<span class=\"us-boon-next-tag\">⟪017304⟫</span>\n");
        }
        c.emit("</div>\n<div class=\"us-boon-detail\">");
        c.emit(R.at($.bcard, "detail"));
        c.emit("</div>\n</div>\n</li>\n");
      }
    }
    c.emit("</ol>\n");
  } else if (R.bool($.us_queue)) {
    c.emit("<ol class=\"us-boon-grid\">\n");
    if (R.bool(c.f.is_array($.us_queue))) {
      const _loop6Source = $.us_queue;
      _loop6: for (const _loop6Key of R.keys(_loop6Source)) {
        c.tick();
        $.qidx = _loop6Key;
        $.boon_text = R.copy(_loop6Source[_loop6Key]);
        c.emit("<li class=\"us-boon-card\n");
        if (R.bool(R.eq($.qidx, 0))) {
          c.emit(" is-first\n");
        }
        c.emit("\">\n<span class=\"us-boon-idx\">#\n");
        c.emit(R.add($.qidx, 1));
        c.emit("</span>\n<div class=\"us-boon-body\"><div class=\"us-boon-detail\">");
        c.emit($.boon_text);
        c.emit("</div></div>\n</li>\n");
      }
    }
    c.emit("</ol>\n");
  } else {
    c.emit("<div class=\"us-boon-empty\">⟪017305⟫</div>\n");
  }
  c.emit("</section>\n");
  if (R.bool($.us_has_sync)) {
    c.emit("<section class=\"us-pane\" data-us-pane=\"sync\" hidden>\n<div class=\"us-pane-head\">\n<h2>⟪017306⟫</h2>\n<span class=\"us-pane-sub\">⟪017307⟫");
    c.emit($.master_server_name);
    c.emit("</span>\n</div>\n");
    if (R.bool((R.bool($.show_sync_button) && R.bool(!R.bool($.show_reverse_migrate_button))))) {
      c.emit("<div class=\"us-sync-card\">\n<h3>⟪017308⟫</h3>\n<form method=\"post\" action=\"user.php\" name=\"syncdata\" id=\"syncform\" class=\"us-form-grid\">\n<input type=\"hidden\" name=\"mode\" value=\"sync_master\">\n<div class=\"us-pass-row\">\n<label for=\"master_username\">⟪017309⟫</label>\n<input type=\"text\" name=\"master_username\" id=\"master_username\" size=\"20\" placeholder=\"⟪000323⟫");
      c.emit($.master_server_name);
      c.emit("⟪017311⟫\">\n</div>\n<div class=\"us-pass-row\">\n<label for=\"master_password\">⟪017310⟫</label>\n<input type=\"password\" name=\"master_password\" id=\"master_password\" size=\"20\" placeholder=\"⟪000323⟫");
      c.emit($.master_server_name);
      c.emit("⟪017312⟫\">\n</div>\n<div>\n<input type=\"button\" class=\"us-btn us-btn--primary\" value=\"");
      c.emit($.sync_button_text);
      c.emit("\" onclick=\"syncMasterData();\">\n</div>\n</form>\n");
      if (R.bool($.user_sync_status)) {
        c.emit("<div class=\"us-sync-status\">\n⟪017313⟫");
        c.emit(R.at($.user_sync_status, "master_username"));
        c.emit("⟪017314⟫");
        c.emit(R.at($.user_sync_status, "sync_time_formatted"));
        c.emit("）\n</div>\n");
      }
      c.emit("<p class=\"us-sync-note\">⟪017315⟫</p>\n</div>\n");
    }
    if (R.bool($.show_reverse_migrate_button)) {
      c.emit("<div class=\"us-sync-card us-sync-card--reverse\">\n<h3>⟪017316⟫</h3>\n<form method=\"post\" action=\"user.php\" name=\"reversemigratedata\" id=\"reversemigrateform\" class=\"us-form-grid\">\n<input type=\"hidden\" name=\"mode\" value=\"reverse_migrate\">\n<div class=\"us-pass-row\">\n<label for=\"reverse_remote_username\">⟪017317⟫</label>\n<input type=\"text\" name=\"remote_username\" id=\"reverse_remote_username\" size=\"20\" placeholder=\"⟪000323⟫");
      c.emit($.master_server_name);
      c.emit("⟪017311⟫\">\n</div>\n<div class=\"us-pass-row\">\n<label for=\"reverse_remote_password\">⟪017318⟫</label>\n<input type=\"password\" name=\"remote_password\" id=\"reverse_remote_password\" size=\"20\" placeholder=\"⟪000323⟫");
      c.emit($.master_server_name);
      c.emit("⟪017312⟫\">\n</div>\n<div>\n<input type=\"button\" class=\"us-btn us-btn--primary\" value=\"");
      c.emit($.reverse_migrate_button_text);
      c.emit("\" onclick=\"reverseMigrateData();\">\n</div>\n</form>\n");
      if (R.bool($.user_reverse_migrate_status)) {
        c.emit("<div class=\"us-sync-status\">\n⟪017319⟫");
        c.emit(R.at($.user_reverse_migrate_status, "master_username"));
        c.emit("⟪017320⟫");
        c.emit(R.at($.user_reverse_migrate_status, "sync_time_formatted"));
        c.emit("）\n</div>\n");
      }
      c.emit("<p class=\"us-sync-note\">⟪017321⟫ ");
      c.emit($.master_server_name);
      c.emit("⟪017322⟫</p>\n</div>\n");
    }
    c.emit("</section>\n");
  }
  c.emit("</div>\n</div>\n</div>\n</div>\n<script src=\"templates/default/assets/user-studio.js?v=20261215\"></script>\n");
  c.include(c.f.template("footer"), $, false, false);
  return 1;
}
