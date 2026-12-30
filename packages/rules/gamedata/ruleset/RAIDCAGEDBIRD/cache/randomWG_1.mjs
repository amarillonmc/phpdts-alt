// BUFFALO · gamedata/ruleset/RAIDCAGEDBIRD/cache/randomWG_1.php · f9b507c
import * as R from "../../../../../engine/values.mjs"

export default function run(c, $) {
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  $.itmlow = c.table("RAIDCAGEDBIRD/randomWG_1","itmlow");
  $.itmmedium = c.table("RAIDCAGEDBIRD/randomWG_1","itmmedium");
  $.itmhigh = c.table("RAIDCAGEDBIRD/randomWG_1","itmhigh");
  $.antimeta = c.table("RAIDCAGEDBIRD/randomWG_1","antimeta");
  return 1;
}
