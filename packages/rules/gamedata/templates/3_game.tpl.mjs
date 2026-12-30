import {locationStill} from "../../../engine/scenes.mjs"
// BUFFALO · gamedata/templates/3_game.tpl.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  c.include(c.f.template("header"), $, false, false);
  c.include(c.f.template("elevator"), $, false, false);
  c.include(c.f.template("flash_companion"), $, false, false);
  c.emit("<div id=\"dialogue-container\">\n    \n");
  if (R.bool(($.dialogue_id != null))) {
    c.emit("    \n");
    c.include(c.f.template("dialogue"), $, false, false);
    c.emit("    \n");
  }
  c.emit("</div>\n<div id=\"ingamebgm\" style=\"display:none\">\n    \n");
  $.bgm = R.copy(c.f.init_bgm(1));
  c.emit("    ");
  c.emit($.bgm);
  c.emit("</div>\n<div id=\"hidden-model\">\n    \n");
  if (R.bool((R.bool(!R.bool(!R.bool(R.lookup($.clbpara, "noskip_dialogue")))) && R.bool(R.eq(R.at($.clbpara, "noskip_dialogue"), "opening"))))) {
    c.emit("    \n");
    c.include(c.f.template("opening"), $, false, false);
    c.emit("    \n");
  }
  c.emit("</div>\n<script type=\"text/javascript\">\n    var CURSCRIPT = 'game';\n</script>\n");
  c.include((R.str(c.constant("GAME_ROOT")) + R.str("./templates/mobile/mobile_helpers.inc.php")), $, true, false);
  $.mb_init_map = R.copy(c.f.mobile_build_map_nodes(R.compact($, Object.keys($))));
  $.mb_hp_pct = R.copy((R.bool((R.cmp($.mhp, 0) > 0)) ? c.f.max(0, c.f.min(100, c.f.round((R.num(R.arithmetic($.hp, "/", $.mhp)) * R.num(100))))) : 0));
  $.mb_sp_pct = R.copy((R.bool((R.cmp($.msp, 0) > 0)) ? c.f.max(0, c.f.min(100, c.f.round((R.num(R.arithmetic($.sp, "/", $.msp)) * R.num(100))))) : 0));
  $.mb_ss_pct = R.copy((R.bool((R.cmp($.mss, 0) > 0)) ? c.f.max(0, c.f.min(100, c.f.round((R.num(R.arithmetic($.ss, "/", $.mss)) * R.num(100))))) : 0));
  $.mb_rage_pct = R.copy(c.f.max(0, c.f.min(100, R.int($.rage))));
  c.emit("<div class=\"mb-hud\" id=\"mb-hud\">\n    <div class=\"mb-hud__top\">\n        <button type=\"button\" class=\"mb-hud__loc\" id=\"mb-hud-loc-btn\" onclick=\"if(window.MobileUI)window.MobileUI.switchTab('map');\" title=\"⟪017628⟫\">\n            <span class=\"mb-hud__loc-pin\" aria-hidden=\"true\">📍</span>\n            \n");
  if (R.bool((R.bool(!R.bool((R.lookup($.plsinfo, $.pls) != null))) && R.bool((R.lookup($.hplsinfo, $.pgroup) != null))))) {
    c.emit("            <strong id=\"pls\">");
    c.emit(R.at(R.at($.hplsinfo, $.pgroup), $.pls));
    c.emit("</strong>\n            \n");
  } else {
    c.emit("            <strong id=\"pls\">");
    c.emit(R.at($.plsinfo, $.pls));
    c.emit("</strong>\n            \n");
  }
  c.emit("            <span class=\"mb-hud__zone-flag\" id=\"mb-hud-zone-flag\" hidden></span>\n            <span class=\"mb-hud__weather\" data-mb-weather>");
  c.emit(R.at($.wthinfo, $.weather));
  c.emit("</span>\n        </button>\n\n        <div class=\"mb-hud__quick\">\n            <span class=\"mb-hud__alive\">⟪017629⟫ <strong id=\"anum\">");
  c.emit($.alivenum);
  c.emit("</strong></span>\n            <button type=\"button\" class=\"mb-hud__qbtn\" onclick=\"if(window.MobileUI)window.MobileUI.openDialogSafe('skillpage');\">⟪001651⟫\n");
  if (R.bool((R.cmp($.skillpoint, 0) > 0))) {
    c.emit("<em class=\"mb-qbtn-dot\" id=\"mb-hud-sp-dot\">");
    c.emit($.skillpoint);
    c.emit("</em>\n");
  } else {
    c.emit("<em class=\"mb-qbtn-dot\" id=\"mb-hud-sp-dot\" hidden>0</em>\n");
  }
  c.emit("</button>\n            <button type=\"button\" class=\"mb-hud__qbtn\" onclick=\"if(typeof togglePanel === 'function')togglePanel();\">⟪010145⟫</button>\n            <button type=\"button\" class=\"mb-hud__qbtn\" onclick=\"if(window.MobileUI)window.MobileUI.openDialogSafe('terminal');\">⟪008942⟫</button>\n        </div>\n    </div>\n\n    <div class=\"mb-hud__bars\">\n        <div class=\"mb-vital\">\n            <div class=\"mb-vital__head\"><span>HP</span><strong data-mb-hp-text>");
  c.emit($.hp);
  c.emit("/");
  c.emit($.mhp);
  c.emit("</strong></div>\n            <div class=\"mb-vital__track\"><div class=\"mb-vital__fill is-hp\" data-mb-hp-fill style=\"width:");
  c.emit($.mb_hp_pct);
  c.emit("%\"></div></div>\n        </div>\n        <div class=\"mb-vital\">\n            <div class=\"mb-vital__head\"><span>SP</span><strong data-mb-sp-text>");
  c.emit($.sp);
  c.emit("/");
  c.emit($.msp);
  c.emit("</strong></div>\n            <div class=\"mb-vital__track\"><div class=\"mb-vital__fill is-sp\" data-mb-sp-fill style=\"width:");
  c.emit($.mb_sp_pct);
  c.emit("%\"></div></div>\n        </div>\n        <div class=\"mb-vital mb-vital--compact\">\n            <div class=\"mb-vital__head\"><span>⟪017630⟫</span><strong class=\"yellow\" data-mb-rage-text>\n");
  if (R.bool($.rage)) {
    c.emit($.rage);
  } else {
    c.emit("0\n");
  }
  c.emit("</strong></div>\n            <div class=\"mb-vital__track\"><div class=\"mb-vital__fill is-rage\" data-mb-rage-fill style=\"width:");
  c.emit($.mb_rage_pct);
  c.emit("%\"></div></div>\n        </div>\n        <div class=\"mb-vital mb-vital--compact\" id=\"mb-hud-ss-wrap\" \n");
  if (R.bool((R.bool(!R.bool($.mss)) && R.bool(!R.bool($.ss))))) {
    c.emit("hidden\n");
  }
  c.emit(">\n            <div class=\"mb-vital__head\"><span>⟪017631⟫</span><strong class=\"cyan\" data-mb-ss-text>");
  c.emit($.ss);
  c.emit("/");
  c.emit($.mss);
  c.emit("</strong></div>\n            <div class=\"mb-vital__track\"><div class=\"mb-vital__fill is-ss\" data-mb-ss-fill style=\"width:");
  c.emit($.mb_ss_pct);
  c.emit("%\"></div></div>\n        </div>\n    </div>\n\n    <div class=\"mb-hud__wounds\" id=\"mb-hud-wounds\" hidden></div>\n</div>\n\n<div id=\"notice\" class=\"mb-notice\"></div>\n\n<div class=\"mb-workspace\" id=\"mb-workspace\" data-mb-active-tab=\"action\" data-mb-tablet-left=\"profile\" data-mb-has-special-main=\"\n");
  if (R.bool(!R.bool(!R.bool($.main)))) {
    c.emit("1\n");
  } else {
    c.emit("0\n");
  }
  c.emit("\">\n    <div class=\"mb-tablet-switcher\" id=\"mb-tablet-switcher\" aria-label=\"⟪017633⟫\">\n        <button type=\"button\" class=\"mb-tablet-tab is-active\" data-mb-tablet-btn=\"profile\" onclick=\"if(window.MobileUI)window.MobileUI.switchTabletLeft('profile');\">⟪017632⟫</button>\n        <button type=\"button\" class=\"mb-tablet-tab\" data-mb-tablet-btn=\"map\" onclick=\"if(window.MobileUI)window.MobileUI.switchTabletLeft('map');\">⟪017555⟫</button>\n        <button type=\"button\" class=\"mb-tablet-tab\" data-mb-tablet-btn=\"chat\" onclick=\"if(window.MobileUI)window.MobileUI.switchTabletLeft('chat');\">⟪017563⟫</button>\n    </div>\n\n    <div id=\"main\" class=\"mb-main-host\">\n        \n");
  if (R.bool(R.eq($.main, "battle"))) {
    c.emit("            \n");
    c.include(c.f.template("battle"), $, false, false);
    c.emit("        \n");
  } else if (R.bool(R.eq($.main, "battle_rev"))) {
    c.emit("            \n");
    c.include(c.f.template("battle_rev"), $, false, false);
    c.emit("        \n");
  } else if (R.bool(R.eq($.main, "itemmix_tips"))) {
    c.emit("            \n");
    c.include(c.f.template("itemmix_tips"), $, false, false);
    c.emit("        \n");
  } else if (R.bool($.main)) {
    c.emit("            \n");
    c.include(c.f.template($.main), $, false, false);
    c.emit("        \n");
  } else {
    c.emit("            \n");
    c.include(c.f.template("profile"), $, false, false);
    c.emit("        \n");
  }
  c.emit("    </div>\n\n    <section class=\"mb-pane mb-pane--action\" id=\"mb-pane-action\" aria-label=\"⟪017634⟫\">\n        \n");
  if (R.bool((R.bool((R.bool(R.eq($.club, 0)) && R.bool(c.f.function_exists("valid_getclublist_t1")))) && R.bool(c.f.function_exists("valid_getclublist_t2"))))) {
    c.emit("        \n");
    $.mb_t1_list = R.copy(c.f.valid_getclublist_t1($.udata));
    $.mb_t2_list = R.copy(c.f.valid_getclublist_t2($.udata));
    c.emit("        <div class=\"mb-club-banner\" id=\"mb-club-quick\">\n            <label for=\"mb-clubsel-quick\" class=\"yellow\">⟪017635⟫</label>\n            <select id=\"mb-clubsel-quick\" onchange=\"if(this.value){postCmd('gamecmd','command.php',{data:{mode:'special',command:this.value}});}\">\n                <option value=\"\">⟪017636⟫</option>\n                <optgroup label=\"⟪010102⟫\">\n                    \n");
    if (R.bool(c.f.is_array($.mb_t2_list))) {
      const _loop1Source = $.mb_t2_list;
      _loop1: for (const _loop1Key of R.keys(_loop1Source)) {
        c.tick();
        $.key = R.copy(_loop1Source[_loop1Key]);
        c.emit("                    <option value=\"clubsel");
        c.emit($.key);
        c.emit("\">");
        c.emit(R.at($.clubinfo, $.key));
        c.emit("</option>\n                    \n");
      }
    }
    c.emit("                </optgroup>\n                <optgroup label=\"⟪010103⟫\">\n                    \n");
    if (R.bool(c.f.is_array($.mb_t1_list))) {
      const _loop2Source = $.mb_t1_list;
      _loop2: for (const _loop2Key of R.keys(_loop2Source)) {
        c.tick();
        $.key = R.copy(_loop2Source[_loop2Key]);
        c.emit("                    <option value=\"clubsel");
        c.emit($.key);
        c.emit("\">");
        c.emit(R.at($.clubinfo, $.key));
        c.emit("</option>\n                    \n");
      }
    }
    c.emit("                </optgroup>\n            </select>\n        </div>\n        \n");
  }
  c.emit("        <div class=\"mb-card mb-card--log\">\n            <div class=\"mb-card__head\">\n                <span class=\"mb-card__title\">⟪017561⟫</span>\n                <span class=\"mb-card__meta\" data-mb-pls-mirror>\n");
  if (R.bool((R.bool(!R.bool((R.lookup($.plsinfo, $.pls) != null))) && R.bool((R.lookup($.hplsinfo, $.pgroup) != null))))) {
    c.emit(R.at(R.at($.hplsinfo, $.pgroup), $.pls));
  } else {
    c.emit(R.at($.plsinfo, $.pls));
  }
  c.emit("</span>\n            </div>\n            <div class=\"mb-card__body mb-log-body\">\n                <div id=\"log\">");
  c.emit($.log);
  c.emit("</div>\n            </div>\n        </div>\n\n        <div class=\"mb-card mb-card--cmd\">\n            <div class=\"mb-card__head\">\n                <span class=\"mb-card__title\">⟪017559⟫</span>\n                <button type=\"button\" class=\"mb-chip-btn\" onclick=\"if(window.MobileUI)window.MobileUI.switchTab('profile');\">⟪007697⟫ / ⟪017637⟫</button>\n            </div>\n            <div class=\"mb-card__body\">\n                <form method=\"post\" id=\"gamecmd\" name=\"gamecmd\" style=\"margin: 0px\">\n                    <div id=\"cmd\">\n                        ");
  c.emit($.wheelchair_panel);
  c.emit("                        \n");
  if (R.bool((R.cmp($.hp, 0) <= 0))) {
    c.emit("                        \n");
    c.include(c.f.template("death"), $, false, false);
    c.emit("                        \n");
  } else if (R.bool(!R.bool(!R.bool(R.lookup($.clbpara, "flash"))))) {
    c.emit("                        ");
    c.emit($.cmd);
    c.emit("                        \n");
  } else if (R.bool((R.bool((R.cmp($.state, 1) >= 0)) && R.bool((R.cmp($.state, 3) <= 0))))) {
    c.emit("                        \n");
    c.include(c.f.template("rest"), $, false, false);
    c.emit("                        \n");
  } else if (R.bool($.itms0)) {
    c.emit("                        \n");
    c.include(c.f.template("itemfind"), $, false, false);
    c.emit("                        \n");
  } else if (R.bool($.cmd)) {
    c.emit("                        ");
    c.emit($.cmd);
    c.emit("                        \n");
  } else {
    c.emit("                        \n");
    c.include(c.f.template("command"), $, false, false);
    c.emit("                        \n");
  }
  c.emit("                    </div>\n                </form>\n            </div>\n        </div>\n    </section>\n\n    <section class=\"mb-pane mb-pane--map\" id=\"mb-pane-map\" aria-label=\"⟪017638⟫\">\n        <div class=\"mb-card\">\n            <div class=\"mb-card__head\">\n                <span class=\"mb-card__title\">⟪017554⟫ <strong data-mb-pls-mirror>\n");
  if (R.bool((R.bool(!R.bool((R.lookup($.plsinfo, $.pls) != null))) && R.bool((R.lookup($.hplsinfo, $.pgroup) != null))))) {
    c.emit(R.at(R.at($.hplsinfo, $.pgroup), $.pls));
  } else {
    c.emit(R.at($.plsinfo, $.pls));
  }
  c.emit("</strong></span>\n                <div class=\"mb-card__tools\">\n                    <button type=\"button\" class=\"mb-chip-btn\" onclick=\"if(window.MobileUI)window.MobileUI.openDialogSafe('terminal');\">⟪017639⟫ / BGM</button>\n                    <button type=\"button\" class=\"mb-chip-btn\" onclick=\"if(typeof togglePanel === 'function')togglePanel();\">⟪017640⟫</button>\n                </div>\n            </div>\n            <div class=\"mb-card__body\">\n                <div class=\"mb-loc-banner\">\n                    \n");
  $.location_image = locationStill($.pls, c.f.location_scene($.pdata));
  $.mb_location = R.copy(c.f.htmlspecialchars((R.lookup(R.lookup($.hplsinfo, $.pgroup, true), $.pls, true) ?? (R.lookup($.plsinfo, $.pls, true) ?? "")), c.constant("ENT_QUOTES"), "UTF-8"));
  c.emit("                    <img id=\"location-image\" src=\"img/location/");
  c.emit($.location_image);
  c.emit(".jpg\" alt=\"");
  c.emit($.mb_location);
  c.emit("\" data-mb-location-img data-fallback=\"location\">\n                    <div class=\"mb-loc-banner__meta\">\n                        <strong data-mb-pls-mirror>\n");
  if (R.bool((R.bool(!R.bool((R.lookup($.plsinfo, $.pls) != null))) && R.bool((R.lookup($.hplsinfo, $.pgroup) != null))))) {
    c.emit(R.at(R.at($.hplsinfo, $.pgroup), $.pls));
  } else {
    c.emit(R.at($.plsinfo, $.pls));
  }
  c.emit("</strong>\n                        <span>⟪007774⟫<em data-mb-weather>");
  c.emit(R.at($.wthinfo, $.weather));
  c.emit("</em></span>\n                    </div>\n                </div>\n                <div class=\"mb-map-legend\">\n                    <span class=\"mb-legend-item is-current\">⟪007770⟫</span>\n                    <span class=\"mb-legend-item is-warn\">⟪017558⟫</span>\n                    <span class=\"mb-legend-item is-danger\">⟪013419⟫</span>\n                    <span class=\"mb-legend-hint\">⟪017641⟫</span>\n                </div>\n                <div class=\"mb-map-grid\" id=\"mb-map-grid\">\n                    \n");
  if (R.bool(c.f.is_array(R.at($.mb_init_map, "nodes")))) {
    const _loop3Source = R.at($.mb_init_map, "nodes");
    _loop3: for (const _loop3Key of R.keys(_loop3Source)) {
      c.tick();
      $.mnode = R.copy(_loop3Source[_loop3Key]);
      c.emit("                    <button type=\"button\" class=\"mb-map-node\n");
      if (R.bool(R.at($.mnode, "current"))) {
        c.emit(" is-current\n");
      }
      if (R.bool(R.at($.mnode, "danger"))) {
        c.emit(" is-danger\n");
      } else if (R.bool(R.at($.mnode, "warn"))) {
        c.emit(" is-warn\n");
      }
      c.emit("\" data-pls-id=\"");
      c.emit(R.at($.mnode, "id"));
      c.emit("\" onclick=\"if(window.MobileUI)window.MobileUI.moveTo(");
      c.emit(R.at($.mnode, "id"));
      c.emit(");\">\n                        <span class=\"mb-map-node__coord\">");
      c.emit(R.at($.mnode, "coord"));
      c.emit("</span>\n                        <span class=\"mb-map-node__name\">");
      c.emit(R.at($.mnode, "name"));
      c.emit("</span>\n                    </button>\n                    \n");
    }
  }
  c.emit("                </div>\n            </div>\n        </div>\n    </section>\n\n    <section class=\"mb-pane mb-pane--chat\" id=\"mb-pane-chat\" aria-label=\"⟪017643⟫\">\n        <div class=\"mb-card\">\n            <div class=\"mb-card__head\">\n                <span class=\"mb-card__title\">⟪017562⟫</span>\n                <button type=\"button\" class=\"mb-chip-btn\" onclick=\"if(typeof togglePanel === 'function')togglePanel();\">⟪017642⟫</button>\n            </div>\n            <div class=\"mb-card__body\">\n                \n");
  c.include(c.f.template("chat"), $, false, false);
  c.emit("            </div>\n        </div>\n    </section>\n</div>\n\n<nav class=\"mb-bottom-dock\" id=\"mb-bottom-dock\" aria-label=\"⟪017646⟫\">\n    <button type=\"button\" class=\"mb-dock-btn is-active\" data-mb-dock-btn=\"action\" onclick=\"if(window.MobileUI)window.MobileUI.switchTab('action');\">\n        <span class=\"mb-dock-btn__icon\" aria-hidden=\"true\">⚔️</span>\n        <span class=\"mb-dock-btn__label\">⟪017644⟫</span>\n    </button>\n    <button type=\"button\" class=\"mb-dock-btn\" data-mb-dock-btn=\"profile\" onclick=\"if(window.MobileUI)window.MobileUI.switchTab('profile');\">\n        <span class=\"mb-dock-btn__icon\" aria-hidden=\"true\">🎒</span>\n        <span class=\"mb-dock-btn__label\">⟪017645⟫</span>\n        <span class=\"mb-dock-dot\" id=\"mb-dock-profile-dot\" \n");
  if (R.bool((R.bool(!R.bool($.skillpoint)) && R.bool(!R.eq($.club, 0))))) {
    c.emit("hidden\n");
  }
  c.emit("></span>\n    </button>\n    <button type=\"button\" class=\"mb-dock-btn\" data-mb-dock-btn=\"map\" onclick=\"if(window.MobileUI)window.MobileUI.switchTab('map');\">\n        <span class=\"mb-dock-btn__icon\" aria-hidden=\"true\">🗺️</span>\n        <span class=\"mb-dock-btn__label\">⟪013096⟫</span>\n        <span class=\"mb-dock-dot is-warn\" id=\"mb-dock-map-dot\" hidden></span>\n    </button>\n    <button type=\"button\" class=\"mb-dock-btn\" data-mb-dock-btn=\"chat\" onclick=\"if(window.MobileUI)window.MobileUI.switchTab('chat');\">\n        <span class=\"mb-dock-btn__icon\" aria-hidden=\"true\">💬</span>\n        <span class=\"mb-dock-btn__label\">⟪017647⟫</span>\n    </button>\n</nav>\n");
  c.include(c.f.template("slidingpanel"), $, false, false);
  c.include(c.f.template("footer"), $, false, false);
  return 1;
}
