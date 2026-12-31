import {npcCaption} from "../../../engine/combat-text.mjs"
import {event} from "../../../engine/events.mjs"
// BUFFALO · gamedata/templates/3_battle_rev.tpl.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  c.emit("<div class=\"mb-battle-view\" data-mb-main-kind=\"battle_rev\">\n    \n");
  c.include((R.str(c.constant("GAME_ROOT")) + R.str("./templates/mobile/mobile_helpers.inc.php")), $, true, false);
  $.mb_state_json = R.copy(c.f.mobile_build_live_state(R.compact($, Object.keys($))));
  c.emit("    <script type=\"application/json\" id=\"mb-live-state\">");
  c.emit($.mb_state_json);
  c.emit("</script>\n\n    <section class=\"mb-card mb-card--battle\">\n        <div class=\"mb-card__head mb-card__head--battle\">\n            <span class=\"mb-battle-banner\">");
  c.emit($.battle_title);
  c.emit("</span>\n            <div class=\"mb-card__tools\">\n                \n");
  if (R.bool((R.lookup(R.lookup($.sdata, "clbpara", true), "battle_turns") != null))) {
    c.emit("                <span class=\"mb-turn-pill\">⟪002682⟫ ");
    c.emit(R.at(R.at($.sdata, "clbpara"), "battle_turns"));
    c.emit("</span>\n                \n");
  }
  c.emit("                \n");
  if (R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.tdata, "clbpara", true), "skill"))))) {
    c.emit("                <button type=\"button\" class=\"mb-chip-btn\" onclick=\"showModalDialog($('enemy_skillpage'));\">⟪017609⟫</button>\n                \n");
  }
  c.emit("            </div>\n        </div>\n        <div class=\"mb-card__body\">\n            <div class=\"mb-combatant mb-combatant--enemy\">\n                <div class=\"mb-combatant__avatar\">\n                    <img src=\"");
  c.emit(R.at($.tdata, "iconImg"));
  c.emit("\" alt=\"enemy\" data-fallback=\"avatar\" \n");
  if (R.bool(R.eq(R.at($.tdata, "hp"), 0))) {
    c.emit("style=\"filter:grayscale(100%)\"\n");
  }
  c.emit(">\n                </div>\n                <div class=\"mb-combatant__info\">\n                    <div class=\"mb-combatant__title\">\n                        <strong>");
  c.emit(R.at($.tdata, "nameinfo"));
  if (R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.tdata, "clbpara", true), "PlatformName"))))) {
    c.emit(" （");
    c.emit(R.at(R.at($.tdata, "clbpara"), "PlatformName"));
    c.emit("）\n");
  }
  c.emit("</strong>\n                        <span class=\"mb-combatant__tag\">");
  c.emit(R.at($.tdata, "typeinfo"));
  c.emit(R.at($.tdata, "sNoinfo"));
  c.emit(" · ");
  c.emit(R.at($.tdata, "lvlinfo"));
  c.emit("</span>\n                        \n");
  if (R.bool(R.eq(R.at($.sdata, "club"), 19))) {
    c.emit("<span class=\"lime\">⟪017610⟫");
    c.emit(R.at($.tdata, "rp"));
    c.emit("</span>\n");
  }
  c.emit("                    </div>\n                    <div class=\"mb-combatant__stats\">\n                        <span>⟪017611⟫<strong>");
  c.emit(R.at($.tdata, "hpstate"));
  c.emit("</strong></span>\n                        <span>⟪017612⟫<strong>");
  c.emit(R.at($.tdata, "spstate"));
  c.emit("</strong></span>\n                        <span>⟪017613⟫<strong>");
  c.emit(R.at($.tdata, "ragestate"));
  c.emit("</strong></span>\n                    </div>\n                    <div class=\"mb-combatant__stats\">\n                        <span>⟪017614⟫<strong>");
  c.emit(R.at($.tdata, "wep_words"));
  c.emit("</strong> (\n");
  if (R.bool(!R.eq(R.at($.tdata, "wepk"), ""))) {
    c.emit(R.at($.tdata, "wepk_words"));
  } else {
    c.emit("？？？\n");
  }
  c.emit(" / ");
  c.emit(R.at($.tdata, "wepestate"));
  c.emit(")</span>\n                    </div>\n                    <div class=\"mb-combatant__stats mb-combatant__stats--sub\">\n                        <span>⟪017615⟫");
  c.emit(R.at($.tdata, "poseinfo"));
  c.emit("</span>\n                        <span>⟪017616⟫");
  c.emit(R.at($.tdata, "tacinfo"));
  c.emit("</span>\n                        <span>⟪017587⟫");
  c.emit(R.at($.tdata, "infdata"));
  c.emit("</span>\n                    </div>\n                </div>\n            </div>\n\n            <div class=\"mb-vs-divider\"><span>⟪017617⟫</span></div>\n\n            <div class=\"mb-combatant mb-combatant--self\">\n                <div class=\"mb-combatant__avatar\">\n                    <img src=\"");
  c.emit(R.at($.sdata, "iconImg"));
  c.emit("\" alt=\"self\" data-fallback=\"avatar\" \n");
  if (R.bool(R.eq(R.at($.sdata, "hp"), 0))) {
    c.emit("style=\"filter:grayscale(100%)\"\n");
  }
  c.emit(">\n                </div>\n                <div class=\"mb-combatant__info\">\n                    <div class=\"mb-combatant__title\">\n                        <strong>");
  c.emit(R.at($.sdata, "nameinfo"));
  if (R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.sdata, "clbpara", true), "PlatformName"))))) {
    c.emit(" （");
    c.emit(R.at(R.at($.sdata, "clbpara"), "PlatformName"));
    c.emit("）\n");
  }
  c.emit("</strong>\n                        <span class=\"mb-combatant__tag\">Lv.");
  c.emit(R.at($.sdata, "lvl"));
  c.emit(" · ");
  c.emit(event("arenaNumber",{sex:R.str(R.at($.sexinfo,$.sdata.gd)),n:R.str($.sdata.sNo)}));
  c.emit("</span>\n                    </div>\n                    <div class=\"mb-combatant__stats\">\n                        <span>⟪017611⟫<strong class=\"");
  c.emit($.hpcolor);
  c.emit("\">\n");
  if (R.bool((R.lookup($.sdata, "shield_info") != null))) {
    c.emit(R.at($.sdata, "shield_info"));
  }
  c.emit(R.at($.sdata, "hp"));
  c.emit("/");
  c.emit(R.at($.sdata, "mhp"));
  c.emit("</strong></span>\n                        <span>⟪017612⟫<strong>");
  c.emit(R.at($.sdata, "sp"));
  c.emit("/");
  c.emit(R.at($.sdata, "msp"));
  c.emit("</strong></span>\n                        <span>⟪017613⟫<strong class=\"\n");
  if (R.bool((R.cmp(R.at($.sdata, "rage"), 30) >= 0))) {
    c.emit("yellow\n");
  }
  c.emit("\">");
  c.emit(R.at($.sdata, "rage"));
  c.emit("</strong></span>\n                    </div>\n                    <div class=\"mb-combatant__stats mb-combatant__stats--sub\">\n                        <span>⟪017614⟫<strong>");
  c.emit(R.at($.sdata, "wep_words"));
  c.emit("</strong> (");
  c.emit(R.at($.sdata, "wepk_words"));
  c.emit(" / ");
  c.emit(R.at($.sdata, "wepe"));
  c.emit(")</span>\n                        <span>⟪017587⟫");
  c.emit(R.at($.sdata, "infdata"));
  c.emit("</span>\n                    </div>\n                </div>\n            </div>\n        </div>\n    </section>\n\n    \n");
  if (R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.tdata, "clbpara", true), "skill"))))) {
    c.emit("    <dialog id=\"enemy_skillpage\">\n        <div class=\"mb-dialog-head\">\n            <span class=\"yellow\">");
    c.emit(R.at($.typeinfo, R.at($.tdata, "type")));
    c.emit(" ");
    c.emit(npcCaption($.tdata));
    c.emit(" ⟪017620⟫</span>\n            <button type=\"button\" class=\"mb-icon-close\" onclick=\"closeDialog($('enemy_skillpage'));\" aria-label=\"⟪011868⟫\">×</button>\n        </div>\n        <div class=\"mb-dialog-sub\">⟪017618⟫ <span class=\"yellow\">⟪011825⟫</span> ⟪017619⟫</div>\n        <table class=\"skilltable\">\n            <tr>\n                <td class=\"b1\" width=\"64\"><span>⟪011680⟫</span></td>\n                <td class=\"b1\"><span>⟪011826⟫</span></td>\n            </tr>\n            \n");
    $.uidata = R.copy($.tdata);
    $.no_skill_input = 1;
    c.emit("            \n");
    if (R.bool(c.f.is_array(R.at(R.at($.uidata, "clbpara"), "skill")))) {
      const _loop1Source = R.at(R.at($.uidata, "clbpara"), "skill");
      _loop1: for (const _loop1Key of R.keys(_loop1Source)) {
        c.tick();
        $.sknm = R.copy(_loop1Source[_loop1Key]);
        c.emit("                \n");
        if (R.bool(!R.bool(c.f.get_skilltags($.sknm, "player")))) {
          c.emit("                \n");
          $.skdata = R.copy(c.f.init_clubskillsdata($.sknm, $.uidata));
          c.emit("                    \n");
          if (R.bool(c.f.is_array($.skdata))) {
            c.emit("                        \n");
            c.include(c.f.template(R.at($.skdata, "0")), $, false, false);
            c.emit("                    \n");
          } else if (R.bool(!R.bool(!R.bool($.skdata)))) {
            c.emit("                        \n");
            $.skid = R.copy($.skdata);
            c.include(c.f.template("skill_temp"), $, false, false);
            c.emit("                    \n");
          }
          c.emit("                \n");
        }
        c.emit("            \n");
      }
    }
    c.emit("        </table>\n    </dialog>\n    \n");
  }
  c.emit("</div>\n");
  return 1;
}
