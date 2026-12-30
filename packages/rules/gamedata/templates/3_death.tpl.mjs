// BUFFALO · gamedata/templates/3_death.tpl.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  c.emit("<div class=\"mb-compat mb-state-panel\">\n    <div class=\"mb-subhead red\">⟪017621⟫</div>\n    \n");
  c.include(c.f.template("death", 1, "./templates/default"), $, false, false);
  c.emit("</div>\n");
  return 1;
}
