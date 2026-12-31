import {event} from "../../../engine/events.mjs"
// BUFFALO · gamedata/templates/3_profile.tpl.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  c.emit("<div class=\"mb-profile\" data-mb-main-kind=\"profile\">\n    \n");
  c.include(c.f.template("club23_status"), $, false, false);
  c.emit("    \n");
  c.include(c.f.template("paperdoll_state"), $, false, false);
  c.emit("    \n");
  c.include(c.f.template("ending_routes_status"), $, false, false);
  c.emit("    \n");
  c.include(c.f.template("laika_status"), $, false, false);
  c.emit("    \n");
  c.include(c.f.template("raid_status"), $, false, false);
  c.emit("    \n");
  c.include((R.str(c.constant("GAME_ROOT")) + R.str("./templates/mobile/mobile_helpers.inc.php")), $, true, false);
  $.mb_state_json = R.copy(c.f.mobile_build_live_state(R.compact($, Object.keys($))));
  $.nickinfo = R.copy(c.f.titles_get_desc($.nick, 1));
  $.fcg_name_class = R.copy((R.bool(c.f.in_array(R.int($.nick), R.list([9111, 9112, 9113, 9344, 9384, 9385, 9403, 9407, 9408]))) ? (R.str("fcg-title fcg-title-") + R.str(R.int($.nick))) : ""));
  $.mb_hp_pct = R.copy((R.bool((R.cmp($.mhp, 0) > 0)) ? c.f.max(0, c.f.min(100, c.f.round((R.num(R.arithmetic($.hp, "/", $.mhp)) * R.num(100))))) : 0));
  $.mb_sp_pct = R.copy((R.bool((R.cmp($.msp, 0) > 0)) ? c.f.max(0, c.f.min(100, c.f.round((R.num(R.arithmetic($.sp, "/", $.msp)) * R.num(100))))) : 0));
  $.mb_ss_pct = R.copy((R.bool((R.cmp($.mss, 0) > 0)) ? c.f.max(0, c.f.min(100, c.f.round((R.num(R.arithmetic($.ss, "/", $.mss)) * R.num(100))))) : 0));
  c.emit("    <script type=\"application/json\" id=\"mb-live-state\">");
  c.emit($.mb_state_json);
  c.emit("</script>\n    <span id=\"weather\" style=\"display:none\">");
  c.emit(R.at($.wthinfo, $.weather));
  c.emit("</span>\n\n    <section class=\"mb-card mb-card--stances\">\n        <div class=\"mb-card__head\">\n            <span class=\"mb-card__title\">⟪017675⟫</span>\n            \n");
  if (R.bool(R.eq(c.constant("CURSCRIPT"), "game"))) {
    c.emit("            <button type=\"button\" class=\"mb-chip-btn\" onclick=\"if(window.MobileUI)window.MobileUI.openDialogSafe('skillpage');\">⟪011996⟫\n");
    if (R.bool((R.cmp($.skillpoint, 0) > 0))) {
      c.emit(" (");
      c.emit($.skillpoint);
      c.emit(")\n");
    }
    c.emit("</button>\n            \n");
  }
  c.emit("        </div>\n        <div class=\"mb-card__body\">\n            <div class=\"mb-stance-grid\">\n                <div class=\"mb-stance-field\">\n                    <label for=\"clubsel\">⟪013209⟫</label>\n                    \n");
  if (R.bool(!R.eq($.club, 0))) {
    c.emit("                    <div class=\"mb-stance-static\">\n");
    if (R.bool((R.bool(R.eq($.club, 24)) && R.bool(!R.bool(!R.bool($.Testingma)))))) {
      c.emit($.Testingma);
    } else if (R.bool((R.lookup($.clubinfo, $.club) != null))) {
      c.emit(R.at($.clubinfo, $.club));
    } else {
      c.emit("#");
      c.emit($.club);
    }
    c.emit("</div>\n                    \n");
  } else if (R.bool((R.bool(c.f.function_exists("valid_getclublist_t1")) && R.bool(c.f.function_exists("valid_getclublist_t2"))))) {
    c.emit("                    \n");
    $.t1_list = R.copy(c.f.valid_getclublist_t1($.udata));
    $.t2_list = R.copy(c.f.valid_getclublist_t2($.udata));
    c.emit("                    <select id=\"clubsel\" name=\"clubsel\" onchange=\"if(this.value)postCmd('gamecmd','command.php',{data:{mode:'special',command:this.value}});return false;\" \n");
    if (R.bool((R.bool(!R.eq(c.constant("CURSCRIPT"), "game")) || R.bool(!R.eq($.mode, "command"))))) {
      c.emit("disabled\n");
    }
    c.emit(">\n                        <option value=\"\">⟪017676⟫</option>\n                        <optgroup label=\"⟪010102⟫\">\n                            \n");
    if (R.bool(c.f.is_array($.t2_list))) {
      const _loop1Source = $.t2_list;
      _loop1: for (const _loop1Key of R.keys(_loop1Source)) {
        c.tick();
        $.key = R.copy(_loop1Source[_loop1Key]);
        c.emit("                            <option value=\"clubsel");
        c.emit($.key);
        c.emit("\">");
        c.emit(R.at($.clubinfo, $.key));
        c.emit("</option>\n                            \n");
      }
    }
    c.emit("                        </optgroup>\n                        <optgroup label=\"⟪010103⟫\">\n                            \n");
    if (R.bool(c.f.is_array($.t1_list))) {
      const _loop2Source = $.t1_list;
      _loop2: for (const _loop2Key of R.keys(_loop2Source)) {
        c.tick();
        $.key = R.copy(_loop2Source[_loop2Key]);
        c.emit("                            <option value=\"clubsel");
        c.emit($.key);
        c.emit("\">");
        c.emit(R.at($.clubinfo, $.key));
        c.emit("</option>\n                            \n");
      }
    }
    c.emit("                        </optgroup>\n                    </select>\n                    \n");
  } else {
    c.emit("                    <div class=\"mb-stance-static\">");
    c.emit(R.at($.clubinfo, $.club));
    c.emit("</div>\n                    \n");
  }
  c.emit("                </div>\n\n                <div class=\"mb-stance-field\">\n                    <label for=\"horizon\">⟪013194⟫ / ⟪017677⟫</label>\n                    <select id=\"horizon\" name=\"horizon\" onchange=\"postCmd('gamecmd','command.php',{data:{mode:'special',command:this.value}});return false;\" \n");
  if (R.bool((R.bool((R.bool((R.bool(!R.bool(!R.bool(R.lookup($.clbpara, "ex_lock")))) || R.bool((R.bool(c.f.function_exists("severe_can_horizon")) && R.bool(!R.bool(c.f.severe_can_horizon($.pdata))))))) || R.bool(!R.eq(c.constant("CURSCRIPT"), "game")))) || R.bool(!R.eq($.mode, "command"))))) {
    c.emit("disabled\n");
  }
  c.emit(">\n                        \n");
  if (R.bool(c.f.is_array($.horizoninfo))) {
    const _loop3Source = $.horizoninfo;
    _loop3: for (const _loop3Key of R.keys(_loop3Source)) {
      c.tick();
      $.key = _loop3Key;
      $.value = R.copy(_loop3Source[_loop3Key]);
      c.emit("                        \n");
      if (R.bool((R.bool(!R.eq($.key, 2)) || R.bool(R.eq($.horizon, 2))))) {
        c.emit("                        <option value=\"hor");
        c.emit($.key);
        c.emit("\" \n");
        if (R.bool(R.eq($.horizon, $.key))) {
          c.emit("selected\n");
        }
        c.emit(">");
        c.emit($.value);
        c.emit("</option>\n                        \n");
      }
      c.emit("                        \n");
    }
  }
  c.emit("                    </select>\n                </div>\n\n                <div class=\"mb-stance-field\">\n                    <label for=\"pose\">⟪011590⟫</label>\n                    <select id=\"pose\" name=\"pose\" onchange=\"postCmd('gamecmd','command.php',{data:{mode:'special',command:this.value}});return false;\" \n");
  if (R.bool((R.bool(!R.eq(c.constant("CURSCRIPT"), "game")) || R.bool(!R.eq($.mode, "command"))))) {
    c.emit("disabled\n");
  }
  c.emit(">\n                        \n");
  if (R.bool(c.f.is_array($.apose))) {
    const _loop4Source = $.apose;
    _loop4: for (const _loop4Key of R.keys(_loop4Source)) {
      c.tick();
      $.key = R.copy(_loop4Source[_loop4Key]);
      c.emit("                        <option value=\"pose");
      c.emit($.key);
      c.emit("\" \n");
      if (R.bool(R.eq($.pose, $.key))) {
        c.emit("selected\n");
      }
      c.emit(">");
      c.emit(R.at($.poseinfo, $.key));
      c.emit("</option>\n                        \n");
    }
  }
  c.emit("                    </select>\n                    \n");
  if (R.bool(!R.bool(!R.bool(R.lookup($.posetips, $.pose))))) {
    c.emit("<small class=\"mb-stance-tip\">");
    c.emit(R.at($.posetips, $.pose));
    c.emit("</small>\n");
  }
  c.emit("                </div>\n\n                <div class=\"mb-stance-field\">\n                    <label for=\"tactic\">⟪011591⟫</label>\n                    <select id=\"tactic\" name=\"tactic\" onchange=\"postCmd('gamecmd','command.php',{data:{mode:'special',command:this.value}});return false;\" \n");
  if (R.bool((R.bool(!R.eq(c.constant("CURSCRIPT"), "game")) || R.bool(!R.eq($.mode, "command"))))) {
    c.emit("disabled\n");
  }
  c.emit(">\n                        \n");
  if (R.bool(c.f.is_array($.atac))) {
    const _loop5Source = $.atac;
    _loop5: for (const _loop5Key of R.keys(_loop5Source)) {
      c.tick();
      $.key = R.copy(_loop5Source[_loop5Key]);
      c.emit("                        <option value=\"tac");
      c.emit($.key);
      c.emit("\" \n");
      if (R.bool(R.eq($.tactic, $.key))) {
        c.emit("selected\n");
      }
      c.emit(">");
      c.emit(R.at($.tacinfo, $.key));
      c.emit("</option>\n                        \n");
    }
  }
  c.emit("                    </select>\n                    \n");
  if (R.bool(!R.bool(!R.bool(R.lookup($.tactips, $.tactic))))) {
    c.emit("<small class=\"mb-stance-tip\">");
    c.emit(R.at($.tactips, $.tactic));
    c.emit("</small>\n");
  }
  c.emit("                </div>\n            </div>\n        </div>\n    </section>\n\n    <section class=\"mb-card mb-card--gear\">\n        <div class=\"mb-card__head\">\n            <span class=\"mb-card__title\">⟪007689⟫ · GEAR &amp; BAG</span>\n            \n");
  if (R.bool((R.bool(R.eq(c.constant("CURSCRIPT"), "game")) && R.bool(R.eq($.mode, "command"))))) {
    c.emit("            <div class=\"mb-card__tools\">\n                \n");
    if (R.bool(R.eq($.club, 20))) {
      c.emit("                <button type=\"button\" class=\"mb-chip-btn\" onclick=\"if(window.MobileUI)window.MobileUI.runSubcmd('itemmain','itemcmd','elementmix');\">⟪011938⟫</button>\n                \n");
    } else {
      c.emit("                <button type=\"button\" class=\"mb-chip-btn\" onclick=\"if(window.MobileUI)window.MobileUI.runSubcmd('itemmain','itemcmd','itemmix');\">⟪000614⟫</button>\n                \n");
    }
    c.emit("                <button type=\"button\" class=\"mb-chip-btn\" onclick=\"if(window.MobileUI)window.MobileUI.runSubcmd('itemmain','itemcmd','itemmerge');\">⟪017678⟫</button>\n                <button type=\"button\" class=\"mb-chip-btn\" onclick=\"if(window.MobileUI)window.MobileUI.runSubcmd('itemmain','itemcmd','itemdrop');\">⟪014532⟫</button>\n            </div>\n            \n");
  }
  c.emit("        </div>\n        <div class=\"mb-card__body\">\n            <div class=\"mb-subhead\">⟪017597⟫</div>\n            <div class=\"mb-slot-grid\">\n                <div class=\"mb-slot\">\n                    <div class=\"mb-slot__top\">\n                        <span class=\"mb-slot__kind\">\n");
  if (R.bool($.wepk_words)) {
    c.emit($.wepk_words);
  } else {
    c.emit("⟪011575⟫\n");
  }
  c.emit("</span>\n                        \n");
  if (R.bool((R.bool(R.eq(c.constant("CURSCRIPT"), "game")) && R.bool(R.eq($.mode, "command"))))) {
    c.emit("                        <span class=\"mb-slot__btns\">\n                            \n");
    if (R.bool((R.bool((R.bool(!R.bool(!R.bool($.wep2c))) || R.bool(!R.bool(!R.bool($.wep2s))))) || R.bool($.wepe)))) {
      c.emit("                            <button type=\"button\" class=\"mb-mini-btn\" onclick=\"if(window.MobileUI)window.MobileUI.actAndShow('itemmain','changewep');\">⟪017679⟫</button>\n                            \n");
    }
    c.emit("                            \n");
    if (R.bool($.wepe)) {
      c.emit("                            <button type=\"button\" class=\"mb-mini-btn\" onclick=\"if(window.MobileUI)window.MobileUI.actAndShow('itemmain','offwep');\">⟪007700⟫</button>\n                            \n");
    }
    c.emit("                        </span>\n                        \n");
  }
  c.emit("                    </div>\n                    <strong class=\"mb-slot__name\">\n");
  if (R.bool($.weps)) {
    c.emit($.wep_words);
  } else {
    c.emit($.nowep);
  }
  c.emit("</strong>\n                    <small class=\"mb-slot__meta\">\n");
  if (R.bool($.wepsk_words)) {
    c.emit("<em class=\"cyan\">");
    c.emit($.wepsk_words);
    c.emit("</em> · \n");
  }
  c.emit("⟪005841⟫ ");
  c.emit($.wepe);
  c.emit(" / ⟪013076⟫ ");
  c.emit($.weps);
  c.emit("</small>\n                    \n");
  if (R.bool((R.bool(!R.bool(!R.bool($.wep2c))) || R.bool(!R.bool(!R.bool($.wep2e)))))) {
    c.emit("                    <small class=\"mb-slot__sub lime\">⟪017680⟫");
    c.emit($.wep2);
    c.emit(" (");
    c.emit($.wep2e);
    c.emit("/");
    c.emit($.wep2s);
    c.emit(")</small>\n                    \n");
  }
  c.emit("                </div>\n\n                <div class=\"mb-slot\">\n                    <div class=\"mb-slot__top\">\n                        <span class=\"mb-slot__kind\">\n");
  if (R.bool($.arbs)) {
    c.emit($.arbk_words);
  } else {
    c.emit("⟪017601⟫\n");
  }
  c.emit("</span>\n                        \n");
  if (R.bool((R.bool((R.bool(R.eq(c.constant("CURSCRIPT"), "game")) && R.bool(R.eq($.mode, "command")))) && R.bool($.arbe)))) {
    c.emit("                        <button type=\"button\" class=\"mb-mini-btn\" onclick=\"if(window.MobileUI)window.MobileUI.actAndShow('itemmain','offarb');\">⟪007700⟫</button>\n                        \n");
  }
  c.emit("                    </div>\n                    <strong class=\"mb-slot__name\">\n");
  if (R.bool($.arbs)) {
    c.emit($.arb_words);
  } else {
    c.emit($.noarb);
  }
  c.emit("</strong>\n                    <small class=\"mb-slot__meta\">\n");
  if (R.bool((R.bool($.arbs) && R.bool($.arbsk_words)))) {
    c.emit("<em class=\"cyan\">");
    c.emit($.arbsk_words);
    c.emit("</em> · \n");
  }
  c.emit("⟪005841⟫ ");
  c.emit($.arbe);
  c.emit(" / ⟪013076⟫ ");
  c.emit($.arbs);
  c.emit("</small>\n                </div>\n\n                <div class=\"mb-slot\">\n                    <div class=\"mb-slot__top\">\n                        <span class=\"mb-slot__kind\">\n");
  if (R.bool($.arhs)) {
    c.emit($.arhk_words);
  } else {
    c.emit("⟪017602⟫\n");
  }
  c.emit("</span>\n                        \n");
  if (R.bool((R.bool((R.bool(R.eq(c.constant("CURSCRIPT"), "game")) && R.bool(R.eq($.mode, "command")))) && R.bool($.arhs)))) {
    c.emit("                        <button type=\"button\" class=\"mb-mini-btn\" onclick=\"if(window.MobileUI)window.MobileUI.actAndShow('itemmain','offarh');\">⟪007700⟫</button>\n                        \n");
  }
  c.emit("                    </div>\n                    <strong class=\"mb-slot__name\">\n");
  if (R.bool($.arhs)) {
    c.emit($.arh_words);
  } else {
    c.emit("⟪011768⟫\n");
  }
  c.emit("</strong>\n                    <small class=\"mb-slot__meta\">\n");
  if (R.bool((R.bool($.arhs) && R.bool($.arhsk_words)))) {
    c.emit("<em class=\"cyan\">");
    c.emit($.arhsk_words);
    c.emit("</em> · \n");
  }
  c.emit("⟪005841⟫ ");
  c.emit($.arhe);
  c.emit(" / ⟪013076⟫ ");
  c.emit($.arhs);
  c.emit("</small>\n                </div>\n\n                <div class=\"mb-slot\">\n                    <div class=\"mb-slot__top\">\n                        <span class=\"mb-slot__kind\">\n");
  if (R.bool($.aras)) {
    c.emit($.arak_words);
  } else {
    c.emit("⟪017603⟫\n");
  }
  c.emit("</span>\n                        \n");
  if (R.bool((R.bool((R.bool(R.eq(c.constant("CURSCRIPT"), "game")) && R.bool(R.eq($.mode, "command")))) && R.bool($.aras)))) {
    c.emit("                        <button type=\"button\" class=\"mb-mini-btn\" onclick=\"if(window.MobileUI)window.MobileUI.actAndShow('itemmain','offara');\">⟪007700⟫</button>\n                        \n");
  }
  c.emit("                    </div>\n                    <strong class=\"mb-slot__name\">\n");
  if (R.bool($.aras)) {
    c.emit($.ara_words);
  } else {
    c.emit("⟪011768⟫\n");
  }
  c.emit("</strong>\n                    <small class=\"mb-slot__meta\">\n");
  if (R.bool((R.bool($.aras) && R.bool($.arask_words)))) {
    c.emit("<em class=\"cyan\">");
    c.emit($.arask_words);
    c.emit("</em> · \n");
  }
  c.emit("⟪005841⟫ ");
  c.emit($.arae);
  c.emit(" / ⟪013076⟫ ");
  c.emit($.aras);
  c.emit("</small>\n                </div>\n\n                <div class=\"mb-slot\">\n                    <div class=\"mb-slot__top\">\n                        <span class=\"mb-slot__kind\">\n");
  if (R.bool($.arfs)) {
    c.emit($.arfk_words);
  } else {
    c.emit("⟪017604⟫\n");
  }
  c.emit("</span>\n                        \n");
  if (R.bool((R.bool((R.bool(R.eq(c.constant("CURSCRIPT"), "game")) && R.bool(R.eq($.mode, "command")))) && R.bool($.arfs)))) {
    c.emit("                        <button type=\"button\" class=\"mb-mini-btn\" onclick=\"if(window.MobileUI)window.MobileUI.actAndShow('itemmain','offarf');\">⟪007700⟫</button>\n                        \n");
  }
  c.emit("                    </div>\n                    <strong class=\"mb-slot__name\">\n");
  if (R.bool($.arfs)) {
    c.emit($.arf_words);
  } else {
    c.emit("⟪011768⟫\n");
  }
  c.emit("</strong>\n                    <small class=\"mb-slot__meta\">\n");
  if (R.bool((R.bool($.arfs) && R.bool($.arfsk_words)))) {
    c.emit("<em class=\"cyan\">");
    c.emit($.arfsk_words);
    c.emit("</em> · \n");
  }
  c.emit("⟪005841⟫ ");
  c.emit($.arfe);
  c.emit(" / ⟪013076⟫ ");
  c.emit($.arfs);
  c.emit("</small>\n                </div>\n\n                <div class=\"mb-slot\">\n                    <div class=\"mb-slot__top\">\n                        <span class=\"mb-slot__kind\">\n");
  if (R.bool($.arts)) {
    c.emit($.artk_words);
  } else {
    c.emit("⟪011595⟫\n");
  }
  c.emit("</span>\n                        \n");
  if (R.bool((R.bool((R.bool(R.eq(c.constant("CURSCRIPT"), "game")) && R.bool(R.eq($.mode, "command")))) && R.bool($.arts)))) {
    c.emit("                        <button type=\"button\" class=\"mb-mini-btn\" onclick=\"if(window.MobileUI)window.MobileUI.actAndShow('itemmain','offart');\">⟪007700⟫</button>\n                        \n");
  }
  c.emit("                    </div>\n                    <strong class=\"mb-slot__name\">\n");
  if (R.bool($.arts)) {
    c.emit($.art_words);
  } else {
    c.emit("⟪011768⟫\n");
  }
  c.emit("</strong>\n                    <small class=\"mb-slot__meta\">\n");
  if (R.bool((R.bool($.arts) && R.bool($.artsk_words)))) {
    c.emit("<em class=\"cyan\">");
    c.emit($.artsk_words);
    c.emit("</em> · \n");
  }
  c.emit("⟪005841⟫ ");
  c.emit($.arte);
  c.emit(" / ⟪013076⟫ ");
  c.emit($.arts);
  c.emit("</small>\n                </div>\n            </div>\n\n            <div class=\"mb-subhead mb-subhead--bag\">⟪017605⟫ · BAG [1-6] <span class=\"grey\">⟪017681⟫/⟪017682⟫</span></div>\n            <div class=\"mb-slot-grid\">\n                <div class=\"mb-slot\n");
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
      c.emit("if(window.MobileUI)window.MobileUI.useBagItem(1);return false;\n");
    }
    c.emit("\"\n");
  }
  c.emit(">\n                    <div class=\"mb-slot__top\"><span class=\"mb-slot__kind\">[1] \n");
  if (R.bool($.itms1)) {
    c.emit($.itmk1_words);
  } else {
    c.emit("⟪017607⟫\n");
  }
  c.emit("</span></div>\n                    <strong class=\"mb-slot__name\">\n");
  if (R.bool($.itms1)) {
    c.emit($.itm1_words);
  } else {
    c.emit("⟪011768⟫\n");
  }
  c.emit("</strong>\n                    <small class=\"mb-slot__meta\">\n");
  if (R.bool($.itms1)) {
    if (R.bool($.itmsk1_words)) {
      c.emit("<em class=\"cyan\">");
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
  c.emit("</small>\n                </div>\n\n                <div class=\"mb-slot\n");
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
      c.emit("if(window.MobileUI)window.MobileUI.useBagItem(2);return false;\n");
    }
    c.emit("\"\n");
  }
  c.emit(">\n                    <div class=\"mb-slot__top\"><span class=\"mb-slot__kind\">[2] \n");
  if (R.bool($.itms2)) {
    c.emit($.itmk2_words);
  } else {
    c.emit("⟪017607⟫\n");
  }
  c.emit("</span></div>\n                    <strong class=\"mb-slot__name\">\n");
  if (R.bool($.itms2)) {
    c.emit($.itm2_words);
  } else {
    c.emit("⟪011768⟫\n");
  }
  c.emit("</strong>\n                    <small class=\"mb-slot__meta\">\n");
  if (R.bool($.itms2)) {
    if (R.bool($.itmsk2_words)) {
      c.emit("<em class=\"cyan\">");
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
  c.emit("</small>\n                </div>\n\n                <div class=\"mb-slot\n");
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
      c.emit("if(window.MobileUI)window.MobileUI.useBagItem(3);return false;\n");
    }
    c.emit("\"\n");
  }
  c.emit(">\n                    <div class=\"mb-slot__top\"><span class=\"mb-slot__kind\">[3] \n");
  if (R.bool($.itms3)) {
    c.emit($.itmk3_words);
  } else {
    c.emit("⟪017607⟫\n");
  }
  c.emit("</span></div>\n                    <strong class=\"mb-slot__name\">\n");
  if (R.bool($.itms3)) {
    c.emit($.itm3_words);
  } else {
    c.emit("⟪011768⟫\n");
  }
  c.emit("</strong>\n                    <small class=\"mb-slot__meta\">\n");
  if (R.bool($.itms3)) {
    if (R.bool($.itmsk3_words)) {
      c.emit("<em class=\"cyan\">");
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
  c.emit("</small>\n                </div>\n\n                <div class=\"mb-slot\n");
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
      c.emit("if(window.MobileUI)window.MobileUI.useBagItem(4);return false;\n");
    }
    c.emit("\"\n");
  }
  c.emit(">\n                    <div class=\"mb-slot__top\"><span class=\"mb-slot__kind\">[4] \n");
  if (R.bool($.itms4)) {
    c.emit($.itmk4_words);
  } else {
    c.emit("⟪017607⟫\n");
  }
  c.emit("</span></div>\n                    <strong class=\"mb-slot__name\">\n");
  if (R.bool($.itms4)) {
    c.emit($.itm4_words);
  } else {
    c.emit("⟪011768⟫\n");
  }
  c.emit("</strong>\n                    <small class=\"mb-slot__meta\">\n");
  if (R.bool($.itms4)) {
    if (R.bool($.itmsk4_words)) {
      c.emit("<em class=\"cyan\">");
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
  c.emit("</small>\n                </div>\n\n                <div class=\"mb-slot\n");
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
      c.emit("if(window.MobileUI)window.MobileUI.useBagItem(5);return false;\n");
    }
    c.emit("\"\n");
  }
  c.emit(">\n                    <div class=\"mb-slot__top\"><span class=\"mb-slot__kind\">[5] \n");
  if (R.bool($.itms5)) {
    c.emit($.itmk5_words);
  } else {
    c.emit("⟪017607⟫\n");
  }
  c.emit("</span></div>\n                    <strong class=\"mb-slot__name\">\n");
  if (R.bool($.itms5)) {
    c.emit($.itm5_words);
  } else {
    c.emit("⟪011768⟫\n");
  }
  c.emit("</strong>\n                    <small class=\"mb-slot__meta\">\n");
  if (R.bool($.itms5)) {
    if (R.bool($.itmsk5_words)) {
      c.emit("<em class=\"cyan\">");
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
  c.emit("</small>\n                </div>\n\n                <div class=\"mb-slot\n");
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
      c.emit("if(window.MobileUI)window.MobileUI.useBagItem(6);return false;\n");
    }
    c.emit("\"\n");
  }
  c.emit(">\n                    <div class=\"mb-slot__top\"><span class=\"mb-slot__kind\">[6] \n");
  if (R.bool($.itms6)) {
    c.emit($.itmk6_words);
  } else {
    c.emit("⟪017607⟫\n");
  }
  c.emit("</span></div>\n                    <strong class=\"mb-slot__name\">\n");
  if (R.bool($.itms6)) {
    c.emit($.itm6_words);
  } else {
    c.emit("⟪011768⟫\n");
  }
  c.emit("</strong>\n                    <small class=\"mb-slot__meta\">\n");
  if (R.bool($.itms6)) {
    if (R.bool($.itmsk6_words)) {
      c.emit("<em class=\"cyan\">");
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
  c.emit("</small>\n                </div>\n            </div>\n        </div>\n    </section>\n\n    <section class=\"mb-card mb-card--vitals\">\n        <div class=\"mb-card__head\">\n            <span class=\"mb-card__title\">⟪017683⟫</span>\n            <span class=\"mb-card__meta\">Lv.");
  c.emit($.lvl);
  c.emit(" (");
  c.emit($.exp);
  c.emit("/");
  c.emit($.upexp);
  c.emit(")</span>\n        </div>\n        <div class=\"mb-card__body\">\n            <div class=\"mb-stat-grid\">\n                <div><span>⟪001280⟫</span><strong class=\"");
  c.emit($.hpgroup);
  c.emit("\">\n");
  if (R.bool(($.shield_info != null))) {
    c.emit($.shield_info);
    c.emit(" \n");
  }
  if (R.bool(!R.bool(!R.bool(R.lookup($.clbpara, "kimi_no_hp"))))) {
    c.emit("<em class=\"grey\">⟪016550⟫");
    c.emit(R.at($.clbpara, "kimi_charge"));
    c.emit("/");
    c.emit(R.at($.clbpara, "kimi_recorded_mss"));
    c.emit("）</em>\n");
  } else {
    c.emit($.hp);
    c.emit(" / ");
    c.emit($.mhp);
  }
  c.emit("</strong></div>\n                <div><span>⟪001913⟫</span><strong class=\"");
  c.emit($.spgroup);
  c.emit("\">");
  c.emit($.sp);
  c.emit(" / ");
  c.emit($.msp);
  c.emit("</strong></div>\n                <div><span>⟪002956⟫</span><strong>");
  c.emit($.atkinfo);
  c.emit("</strong></div>\n                <div><span>⟪013603⟫</span><strong>");
  c.emit($.definfo);
  c.emit("</strong></div>\n                <div><span>⟪007727⟫</span><strong class=\"yellow\">");
  c.emit($.money);
  c.emit(" ⟪000047⟫</strong></div>\n                <div><span>⟪001313⟫ / ⟪000508⟫</span><strong><em class=\"yellow\">\n");
  if (R.bool($.rage)) {
    c.emit($.rage);
  } else {
    c.emit("0\n");
  }
  c.emit("</em> / ");
  c.emit($.killnum);
  c.emit("</strong></div>\n                <div><span>⟪000647⟫</span><strong>\n");
  if (R.bool((R.bool($.teamID) && R.bool((R.cmp($.gamestate, 40) < 0))))) {
    c.emit($.teamID);
  } else {
    c.emit("⟪011768⟫\n");
  }
  c.emit("</strong></div>\n                <div><span>⟪016551⟫ / ⟪011622⟫</span><strong>\n");
  if (R.bool((R.cmp($.skillpoint, 0) > 0))) {
    c.emit("<em class=\"lime\">");
    c.emit($.skillpoint);
    c.emit("</em>\n");
  } else {
    c.emit("0\n");
  }
  c.emit(" / \n");
  if (R.bool(!R.bool(!R.bool(R.lookup($.clbpara, "kimi_no_ss"))))) {
    c.emit("<em class=\"grey\">⟪017684⟫</em>\n");
  } else {
    c.emit($.ss);
    c.emit("/");
    c.emit($.mss);
  }
  c.emit("</strong></div>\n            </div>\n\n            <div class=\"mb-prof-row\" aria-label=\"⟪017685⟫\">\n                <span class=\"\n");
  if (R.bool((R.cmp($.wp, 100) >= 0))) {
    c.emit("is-high\n");
  }
  c.emit("\">⟪017581⟫ <strong>");
  c.emit($.wp);
  c.emit("</strong></span>\n                <span class=\"\n");
  if (R.bool((R.cmp($.wk, 100) >= 0))) {
    c.emit("is-high\n");
  }
  c.emit("\">⟪006219⟫ <strong>");
  c.emit($.wk);
  c.emit("</strong></span>\n                <span class=\"\n");
  if (R.bool((R.cmp($.wg, 100) >= 0))) {
    c.emit("is-high\n");
  }
  c.emit("\">⟪006220⟫ <strong>");
  c.emit($.wg);
  c.emit("</strong></span>\n                <span class=\"\n");
  if (R.bool((R.cmp($.wc, 100) >= 0))) {
    c.emit("is-high\n");
  }
  c.emit("\">⟪006222⟫ <strong>");
  c.emit($.wc);
  c.emit("</strong></span>\n                <span class=\"\n");
  if (R.bool((R.cmp($.wd, 100) >= 0))) {
    c.emit("is-high\n");
  }
  c.emit("\">⟪017582⟫ <strong>");
  c.emit($.wd);
  c.emit("</strong></span>\n                <span class=\"\n");
  if (R.bool((R.cmp($.wf, 100) >= 0))) {
    c.emit("is-high\n");
  }
  c.emit("\">⟪017583⟫ <strong>");
  c.emit($.wf);
  c.emit("</strong></span>\n            </div>\n\n            <div class=\"mb-inf-block\">\n                <div class=\"mb-inf-line\">\n                    <span class=\"mb-inf-label\">⟪017587⟫</span>\n                    \n");
  $.mb_has_wound = false;
  c.emit("                    \n");
  if (R.bool(c.f.is_array(R.dict(["h", "⟦i02207⟧", "b", "⟪013853⟫", "a", "⟦i02688⟧", "f", "⟦i02579⟧"])))) {
    const _loop6Source = R.dict(["h", "⟦i02207⟧", "b", "⟪013853⟫", "a", "⟦i02688⟧", "f", "⟦i02579⟧"]);
    _loop6: for (const _loop6Key of R.keys(_loop6Source)) {
      c.tick();
      $.mb_wk = _loop6Key;
      $.mb_wname = R.copy(_loop6Source[_loop6Key]);
      c.emit("                    \n");
      if (R.bool(!R.eq(c.f.strpos($.inf, $.mb_wk), false, true))) {
        c.emit("                    \n");
        $.mb_has_wound = true;
        c.emit("                    \n");
        if (R.bool((R.bool(R.eq(c.constant("CURSCRIPT"), "game")) && R.bool(R.eq($.mode, "command"))))) {
          c.emit("                    <button type=\"button\" class=\"mb-inf-pill is-wound\" onclick=\"postCmd('gamecmd','command.php',{data:{mode:'special',command:'inf");
          c.emit($.mb_wk);
          c.emit("'}});return false;\">");
          c.emit($.mb_wname);
          c.emit("⟪011589⟫ [⟪016543⟫]</button>\n                    \n");
        } else {
          c.emit("                    <span class=\"mb-inf-pill is-wound\">");
          c.emit($.mb_wname);
          c.emit("⟪011589⟫</span>\n                    \n");
        }
        c.emit("                    \n");
      }
      c.emit("                    \n");
    }
  }
  c.emit("                    \n");
  if (R.bool(!R.bool($.mb_has_wound))) {
    c.emit("<span class=\"mb-inf-pill is-ok\">⟪017686⟫</span>\n");
  }
  c.emit("                </div>\n                <div class=\"mb-inf-line\">\n                    <span class=\"mb-inf-label\">⟪017687⟫</span>\n                    \n");
  $.mb_has_ail = false;
  c.emit("                    \n");
  if (R.bool(c.f.is_array(R.list(["p", "u", "i", "e", "w"])))) {
    const _loop7Source = R.list(["p", "u", "i", "e", "w"]);
    _loop7: for (const _loop7Key of R.keys(_loop7Source)) {
      c.tick();
      $.mb_ak = R.copy(_loop7Source[_loop7Key]);
      c.emit("                    \n");
      if (R.bool(!R.eq(c.f.strpos($.inf, $.mb_ak), false, true))) {
        c.emit("                    \n");
        $.mb_has_ail = true;
        c.emit("                    \n");
        if (R.bool((R.bool((R.bool(R.eq(c.constant("CURSCRIPT"), "game")) && R.bool(R.eq($.mode, "command")))) && R.bool(R.eq($.club, 16))))) {
          c.emit("                    <button type=\"button\" class=\"mb-inf-pill is-ailment\" onclick=\"postCmd('gamecmd','command.php',{data:{mode:'special',command:'inf");
          c.emit($.mb_ak);
          c.emit("'}});return false;\">");
          c.emit(R.at($.infinfo, $.mb_ak));
          c.emit(" [⟪017688⟫]</button>\n                    \n");
        } else {
          c.emit("                    <span class=\"mb-inf-pill is-ailment\">");
          c.emit(R.at($.infinfo, $.mb_ak));
          c.emit("</span>\n                    \n");
        }
        c.emit("                    \n");
      }
      c.emit("                    \n");
    }
  }
  c.emit("                    \n");
  if (R.bool(!R.bool($.mb_has_ail))) {
    c.emit("<span class=\"mb-inf-pill is-ok\">⟪017592⟫</span>\n");
  }
  c.emit("                </div>\n            </div>\n\n            <div class=\"mb-agent-footer\">\n                <div class=\"mb-agent-id\">\n                    <img src=\"");
  c.emit($.playerAvatar);
  c.emit("\" alt=\"");
  c.emit($.name);
  c.emit("\" class=\"mb-agent-avatar\" data-fallback=\"avatar\">\n                    <div>\n                        <div class=\"mb-agent-name\"><span class=\"");
  c.emit($.fcg_name_class);
  c.emit("\">\n");
  if (R.bool(!R.bool(!R.bool($.nickinfo)))) {
    c.emit($.nickinfo);
    c.emit(" \n");
  }
  c.emit($.name);
  if (R.bool(!R.bool(!R.bool(R.lookup($.clbpara, "PlatformName"))))) {
    c.emit(" （");
    c.emit(R.at($.clbpara, "PlatformName"));
    c.emit("）\n");
  }
  c.emit("</span></div>\n                        <div class=\"mb-agent-sub\">");
  c.emit(event("arenaNumber",{sex:R.str(R.at($.sexinfo,$.gd)),n:R.str($.sNo)}));
  c.emit(" · ",event("hallRound",{round:R.str($.gamenum)}));
  c.emit("\n");
  if (R.bool(R.eq($.gamestate, 40))) {
    c.emit(" · <span class=\"yellow\">⟪016545⟫</span>\n");
  }
  if (R.bool(R.eq($.gamestate, 50))) {
    c.emit(" · <span class=\"red\">⟪016546⟫</span>\n");
  }
  c.emit("</div>\n                    </div>\n                </div>\n                \n");
  if (R.bool(R.eq(c.constant("CURSCRIPT"), "game"))) {
    c.emit("                <div class=\"mb-paperdoll-box\">\n                    \n");
    $.pd_mode = "normal";
    $.pd_width = 120;
    $.pd_height = 168;
    $.pd_draw_height = 160;
    $.pd_fill = 0;
    c.emit("                    \n");
    c.include(c.f.template("paperdoll_profile"), $, false, false);
    c.emit("                </div>\n                \n");
  }
  c.emit("            </div>\n        </div>\n    </section>\n</div>\n");
  return 1;
}
