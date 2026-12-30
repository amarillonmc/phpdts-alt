// BUFFALO · gamedata/templates/2_rest.tpl.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  c.emit("<div class=\"nv-compat\">\n    <div class=\"nv-section-title\">Recovery Mode / ⟪017608⟫</div>\n    \n");
  c.include(c.f.template("rest", 1, "./templates/default"), $, false, false);
  c.emit("</div>\n");
  return 1;
}
