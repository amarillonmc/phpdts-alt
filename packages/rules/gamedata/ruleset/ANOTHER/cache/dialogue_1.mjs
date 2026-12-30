// BUFFALO · gamedata/ruleset/ANOTHER/cache/dialogue_1.php · f9b507c
import * as R from "../../../../../engine/values.mjs"

export default function run(c, $) {
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  $.dialogues = R.copy(($.dialogue_icon = R.copy(($.dialogue_log = R.copy(($.dialogue_branch = R.copy(($.dialogue_ending = R.record()))))))));
  return 1;
}
