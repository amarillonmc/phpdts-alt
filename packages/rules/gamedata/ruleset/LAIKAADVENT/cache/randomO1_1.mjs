// BUFFALO · gamedata/ruleset/LAIKAADVENT/cache/randomO1_1.php · f9b507c
import * as R from "../../../../../engine/values.mjs"

export default function run(c, $) {
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  $.itmlow = c.table("LAIKAADVENT/randomO1_1","itmlow");
  $.itmmedium = c.table("LAIKAADVENT/randomO1_1","itmmedium");
  $.itmhigh = c.table("LAIKAADVENT/randomO1_1","itmhigh");
  $.antimeta = c.table("LAIKAADVENT/randomO1_1","antimeta");
  return 1;
}
