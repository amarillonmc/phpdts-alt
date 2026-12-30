// BUFFALO · gamedata/templates/2_battle.tpl.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  c.emit("<section class=\"nv-window nv-window--battle\" id=\"nv-battle\" data-window-title=\"Battle Result\">\n    <div class=\"nv-window__titlebar\">\n        <span class=\"nv-window__title\">Battle Result / ⟪017530⟫</span>\n        <span class=\"nv-window__actions\"><button type=\"button\" class=\"nv-window__action\" data-window-minimize title=\"Minimize\">_</button></span>\n    </div>\n    <div class=\"nv-window__body\">\n        <div class=\"nv-battle-result\">\n            <div class=\"nv-section-title\">");
  c.emit($.battle_title);
  c.emit("</div>\n            <div class=\"nv-compat\">\n                ");
  c.emit($.cmd);
  c.emit("            </div>\n        </div>\n    </div>\n</section>\n");
  return 1;
}
