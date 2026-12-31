import {mercenaryPanel} from "../../../engine/mercenaries.mjs"
// BUFFALO · gamedata/templates/1_skill_mercpage.tpl.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  c.emit(mercenaryPanel(c,$));
  return 1;
}
