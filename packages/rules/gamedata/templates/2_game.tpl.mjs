import {locationStill} from "../../../engine/scenes.mjs"
// BUFFALO · gamedata/templates/2_game.tpl.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  c.include(c.f.template("header"), $, false, false);
  c.include(c.f.template("elevator"), $, false, false);
  c.include(c.f.template("weather_effects"), $, false, false);
  c.emit("<div id=\"ingamebgm\" style=\"display:none\">\n    \n");
  $.bgm = R.copy(c.f.init_bgm(1));
  c.emit("    ");
  c.emit($.bgm);
  c.emit("</div>\n<script type=\"text/javascript\">\n    var CURSCRIPT = 'game';\n</script>\n");
  $.nv_group = R.copy((R.bool((R.bool(!R.bool((R.lookup($.plsinfo, $.pls) != null))) && R.bool((R.lookup($.hplsinfo, $.pgroup) != null)))) ? R.int($.pgroup) : 0));
  $.nv_places = R.copy((R.bool($.nv_group) ? R.at($.hplsinfo, $.nv_group) : $.plsinfo));
  c.emit("<script>\nwindow.nouveauMapCoords = \n");
  c.emit(c.f.json_encode(($.xyinfo ?? R.record()), c.constant("JSON_HEX_TAG")));
  c.emit(";\nwindow.shwData = \n");
  c.emit(c.f.json_encode(R.dict([
    "locationId", R.int($.pls),
    "mapGroup", R.copy($.nv_group),
    "mapPlaces", R.copy($.nv_places),
    "dangerAreas", R.copy((R.bool($.nv_group) ? R.record() : c.f.array_slice($.arealist, 0, R.add($.areanum, 1)))),
    "warnAreas", R.copy((R.bool($.nv_group) ? R.record() : c.f.array_slice($.arealist, R.add($.areanum, 1), $.areaadd)))
  ]), R.arithmetic(c.constant("JSON_UNESCAPED_UNICODE"), "|", c.constant("JSON_HEX_TAG"))));
  c.emit(";\n</script>\n<div id=\"dialogue-container\">\n    \n");
  if (R.bool(($.dialogue_id != null))) {
    c.emit("        \n");
    c.include(c.f.template("dialogue"), $, false, false);
    c.emit("    \n");
  }
  c.emit("</div>\n");
  if (R.bool((R.bool(!R.bool(!R.bool(R.lookup($.clbpara, "noskip_dialogue")))) && R.bool(R.eq(R.at($.clbpara, "noskip_dialogue"), "opening"))))) {
    c.emit("    \n");
    c.include(c.f.template("opening"), $, false, false);
  }
  c.emit("<div class=\"nv-game-workspace\" id=\"nv-game-workspace\">\n    <div id=\"notice\"></div>\n\n    <div id=\"main\">\n        \n");
  if (R.bool($.R5A_full_interface)) {
    c.emit("        \n");
    c.include(c.f.template("r5a_panel"), $, false, false);
    c.emit("        \n");
  } else {
    c.emit("        \n");
    if (R.bool(R.eq($.main, "battle_rev"))) {
      c.include(c.f.template("battle_rev"), $, false, false);
    } else if (R.bool(R.eq($.main, "battle"))) {
      c.include(c.f.template("battle"), $, false, false);
    } else if (R.bool(R.eq($.main, "itemmix_tips"))) {
      c.include(c.f.template("itemmix_tips"), $, false, false);
    } else {
      c.include(c.f.template("profile"), $, false, false);
    }
    c.emit("        \n");
  }
  c.emit("    </div>\n\n    \n");
  $.location_image = locationStill($.pls, c.f.location_scene($.pdata));
  $.nouveau_location = R.copy(c.f.htmlspecialchars((R.lookup($.nv_places, $.pls, true) ?? ""), c.constant("ENT_QUOTES"), "UTF-8"));
  c.emit("    <section class=\"nv-window\" id=\"nv-map\" data-window-id=\"nv-map\" data-window-title=\"⟪017555⟫\" data-window-resizable=\"true\">\n        <div class=\"nv-window__bar\" data-window-drag-handle=\"true\">\n            <span class=\"nv-window__title\">⟪017554⟫ <strong data-nv-pls>");
  c.emit($.nouveau_location);
  c.emit("</strong></span>\n            <span class=\"nv-window__controls\">\n                <button type=\"button\" class=\"nv-window__btn\" data-window-minimize=\"nv-map\" title=\"⟪017556⟫\">-</button>\n            </span>\n        </div>\n        <div class=\"nv-window__body\">\n            <div class=\"nv-location-banner\">\n                <div style=\"position:relative\">\n                    <img id=\"location-image\" src=\"img/location/");
  c.emit($.location_image);
  c.emit(".jpg\" alt=\"");
  c.emit($.nouveau_location);
  c.emit("\" data-nv-location-img data-fallback-label=\"");
  c.emit($.nouveau_location);
  c.emit("\" style=\"display:block\">\n                    <canvas id=\"weather-thumbnail\" width=\"92\" height=\"60\" hidden aria-hidden=\"true\" style=\"position:absolute;inset:0;border-radius:4px;pointer-events:none\"></canvas>\n                </div>\n                <div class=\"nv-location-banner__meta\">\n                    <strong data-nv-pls>");
  c.emit($.nouveau_location);
  c.emit("</strong>\n                    <span>⟪007774⟫<em id=\"weather-name\">");
  c.emit(R.at($.wthinfo, $.weather));
  c.emit("</em></span>\n                    <span>⟪017557⟫<em id=\"anum\">");
  c.emit($.alivenum);
  c.emit("</em></span>\n                </div>\n                <div id=\"nv-map-overview\" aria-hidden=\"true\" hidden></div>\n            </div>\n            <div class=\"nv-map-legend\">\n                <strong id=\"nv-map-group\"></strong>\n                <span class=\"nv-map-legend__item is-current\">⟪007770⟫</span>\n                <span class=\"nv-map-legend__item is-warn\">⟪017558⟫</span>\n                <span class=\"nv-map-legend__item is-danger\">⟪013419⟫</span>\n            </div>\n            <div class=\"nv-map-grid\" id=\"nv-map-grid\" role=\"group\" aria-labelledby=\"nv-map-group\"></div>\n            <div class=\"nv-map-legend__hint\" id=\"nv-map-hint\"></div>\n        </div>\n    </section>\n\n    <section class=\"nv-window\" id=\"nv-action\" data-window-id=\"nv-action\" data-window-title=\"⟪017560⟫\" data-window-resizable=\"true\">\n        <div class=\"nv-window__bar\" data-window-drag-handle=\"true\">\n            <span class=\"nv-window__title\">⟪017559⟫</span>\n            <span class=\"nv-window__controls\">\n                <button type=\"button\" class=\"nv-window__btn\" data-window-minimize=\"nv-action\" title=\"⟪017556⟫\">-</button>\n            </span>\n        </div>\n        <div class=\"nv-window__body\">\n            <form method=\"post\" id=\"gamecmd\" name=\"gamecmd\" style=\"margin: 0px\" >\n                <div id=\"cmd\">\n                    \n");
  c.emit($.wheelchair_panel);
  if (R.bool((R.cmp($.hp, 0) <= 0))) {
    c.emit("                    \n");
    c.include(c.f.template("death"), $, false, false);
    c.emit("                    \n");
  } else if (R.bool((R.bool((R.cmp($.state, 1) >= 0)) && R.bool((R.cmp($.state, 3) <= 0))))) {
    c.emit("                    \n");
    c.include(c.f.template("rest"), $, false, false);
    c.emit("                    \n");
  } else if (R.bool($.itms0)) {
    c.emit("                    \n");
    c.include(c.f.template("itemfind"), $, false, false);
    c.emit("                    \n");
  } else if (R.bool($.cmd)) {
    c.emit("                    ");
    c.emit($.cmd);
    c.emit("                    \n");
  } else {
    c.emit("                    \n");
    c.include(c.f.template("command"), $, false, false);
    c.emit("                    \n");
  }
  c.emit("                </div>\n            </form>\n        </div>\n    </section>\n\n    <section class=\"nv-window\" id=\"nv-log-window\" data-window-id=\"nv-log-window\" data-window-title=\"⟪007801⟫\" data-window-resizable=\"true\">\n        <div class=\"nv-window__bar\" data-window-drag-handle=\"true\">\n            <span class=\"nv-window__title\">⟪017561⟫</span>\n            <span class=\"nv-window__controls\">\n                <button type=\"button\" class=\"nv-window__btn\" data-window-minimize=\"nv-log-window\" title=\"⟪017556⟫\">-</button>\n            </span>\n        </div>\n        <div class=\"nv-window__body\">\n            <div id=\"log\">");
  c.emit($.log);
  c.emit("</div>\n        </div>\n    </section>\n\n    <section class=\"nv-window\" id=\"nv-chat-window\" data-window-id=\"nv-chat-window\" data-window-title=\"⟪017563⟫\" data-window-resizable=\"true\">\n        <div class=\"nv-window__bar\" data-window-drag-handle=\"true\">\n            <span class=\"nv-window__title\">⟪017562⟫</span>\n            <span class=\"nv-window__controls\">\n                <button type=\"button\" class=\"nv-window__btn\" data-window-minimize=\"nv-chat-window\" title=\"⟪017556⟫\">-</button>\n            </span>\n        </div>\n        <div class=\"nv-window__body\">\n            \n");
  c.include(c.f.template("chat"), $, false, false);
  c.emit("        </div>\n    </section>\n</div>\n");
  c.include(c.f.template("flash_companion"), $, false, false);
  if (R.bool(!R.bool(!R.bool($.flash_companion_active)))) {
    c.include(c.f.template("flash_controls"), $, false, false);
  }
  
  c.include(c.f.template("slidingpanel"), $, false, false);
  c.include(c.f.template("footer"), $, false, false);
  return 1;
}
