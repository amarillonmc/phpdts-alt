import {supportPanel} from "../../../engine/survivors.mjs"
// BUFFALO · gamedata/templates/1_gambling.tpl.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  c.emit(supportPanel(c,$));
  return 1;
}
