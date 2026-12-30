// BUFFALO · gamedata/templates/2_battle_rev.tpl.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  c.emit("<section class=\"nv-window nv-window--battle\" id=\"nv-battle-rev\" data-window-title=\"Battle\">\n    <div class=\"nv-window__titlebar\">\n        <span class=\"nv-window__title\">Battle Window / ⟪017531⟫</span>\n        <span class=\"nv-window__actions\"><button type=\"button\" class=\"nv-window__action\" data-window-minimize title=\"Minimize\">_</button></span>\n    </div>\n    <div class=\"nv-window__body nv-compat\">\n        \n");
  c.include(c.f.template("battle_rev", 1, "./templates/default"), $, false, false);
  c.emit("    </div>\n</section>\n");
  return 1;
}
