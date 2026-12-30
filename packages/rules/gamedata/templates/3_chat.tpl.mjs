// BUFFALO · gamedata/templates/3_chat.tpl.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  c.emit("<div class=\"mb-chat-wrap\">\n    \n");
  c.include(c.f.template("chat", 1, "./templates/default"), $, false, false);
  c.emit("</div>\n");
  return 1;
}
