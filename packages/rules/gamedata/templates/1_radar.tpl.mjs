// BUFFALO · gamedata/templates/1_radar.tpl.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  c.emit("<section class=\"field-radar\"><div class=\"mb-table-scroll radar-grid\" role=\"region\" aria-label=\"⟪017182⟫\" tabindex=\"0\">");
  c.emit($.radarscreen);
  c.emit("</div></section>");
  return 1;
}
