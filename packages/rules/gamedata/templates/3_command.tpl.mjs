// BUFFALO · gamedata/templates/3_command.tpl.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  c.emit("<div class=\"mb-command-bus\">\n    \n");
  c.include(c.f.template("command", 1, "./templates/default"), $, false, false);
  c.emit("</div>\n");
  return 1;
}
