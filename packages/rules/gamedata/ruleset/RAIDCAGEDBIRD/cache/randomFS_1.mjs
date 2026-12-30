// BUFFALO · gamedata/ruleset/RAIDCAGEDBIRD/cache/randomFS_1.php · f9b507c
import * as R from "../../../../../engine/values.mjs"

export default function run(c, $) {
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  $.lesserdata = c.table("RAIDCAGEDBIRD/randomFS_1","lesserdata");
  $.item = c.table("RAIDCAGEDBIRD/randomFS_1","item");
  $.constructs = c.table("RAIDCAGEDBIRD/randomFS_1","constructs");
  $.material = c.table("RAIDCAGEDBIRD/randomFS_1","material");
  $.sundata = c.table("RAIDCAGEDBIRD/randomFS_1","sundata");
  return 1;
}
