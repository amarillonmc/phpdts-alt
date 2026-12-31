import {dropGuide} from "../../../engine/drop-list.mjs"
// BUFFALO · gamedata/templates/1_itemhelpmain.tpl.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  c.include(c.f.template("header"), $, false, false);
  dropGuide(c,$);
  c.include(c.f.template("footer"), $, false, false);
  return 1;
}
