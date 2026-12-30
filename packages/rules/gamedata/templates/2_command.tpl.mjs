// BUFFALO · gamedata/templates/2_command.tpl.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  c.emit("<div class=\"nv-action-cluster\">\n    <div class=\"nv-section-title\">Command Bus / ⟪017532⟫</div>\n    <div class=\"nv-note\">⟪017533⟫</div>\n    <div class=\"nv-compat\">\n        \n");
  c.include(c.f.template("command", 1, "./templates/default"), $, false, false);
  c.emit("    </div>\n</div>\n");
  return 1;
}
