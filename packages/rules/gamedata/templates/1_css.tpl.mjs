// BUFFALO · gamedata/templates/1_css.tpl.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  c.emit("@import url(\"gamedata/cache/style_20240120.css\");\n");
  return 1;
}
