import {showMixChoice} from "../../../engine/mix-choice.mjs"
// BUFFALO · gamedata/templates/1_itemmix_result.tpl.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  c.emit(showMixChoice(c,$));
  return 1;
}
