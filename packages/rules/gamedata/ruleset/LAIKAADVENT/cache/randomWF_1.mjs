// BUFFALO · gamedata/ruleset/LAIKAADVENT/cache/randomWF_1.php · f9b507c
import * as R from "../../../../../engine/values.mjs"

export default function run(c, $) {
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  $.itmlow = c.table("LAIKAADVENT/randomWF_1","itmlow");
  $.itmmedium = c.table("LAIKAADVENT/randomWF_1","itmmedium");
  $.itmhigh = c.table("LAIKAADVENT/randomWF_1","itmhigh");
  $.antimeta = c.table("LAIKAADVENT/randomWF_1","antimeta");
  return 1;
}
