// BUFFALO · gamedata/ruleset/LAIKAADVENT/cache/dialogue_1.php · f9b507c
import * as R from "../../../../../engine/values.mjs"

export default function run(c, $) {
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  $.dialogues = c.table("LAIKAADVENT/dialogue_1","dialogues");
  $.dialogue_icon = c.table("LAIKAADVENT/dialogue_1","dialogue_icon");
  $.dialogue_log = c.table("LAIKAADVENT/dialogue_1","dialogue_log");
  $.dialogue_branch = c.table("LAIKAADVENT/dialogue_1","dialogue_branch");
  $.dialogue_ending = R.record();
  return 1;
}
