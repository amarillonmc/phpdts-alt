// BUFFALO · gamedata/templates/2_usergdicon.tpl.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  $.u_templateid = c.options.skinIndex;
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  c.emit("<div class=\"nv-compat\">\n    \n");
  c.include(c.f.template("usergdicon", 1, "./templates/default"), $, false, false);
  c.emit("</div>\n");
  return 1;
}
