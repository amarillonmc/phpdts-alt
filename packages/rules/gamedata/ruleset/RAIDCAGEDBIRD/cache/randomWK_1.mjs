// BUFFALO · gamedata/ruleset/RAIDCAGEDBIRD/cache/randomWK_1.php · f9b507c
import * as R from "../../../../../engine/values.mjs"

export default function run(c, $) {
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  $.itmlow = c.table("RAIDCAGEDBIRD/randomWK_1","itmlow");
  $.itmmedium = c.table("RAIDCAGEDBIRD/randomWK_1","itmmedium");
  $.itmhigh = c.table("RAIDCAGEDBIRD/randomWK_1","itmhigh");
  $.antimeta = c.table("RAIDCAGEDBIRD/randomWK_1","antimeta");
  return 1;
}
