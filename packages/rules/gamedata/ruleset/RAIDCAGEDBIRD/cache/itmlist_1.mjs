// BUFFALO · gamedata/ruleset/RAIDCAGEDBIRD/cache/itmlist_1.php · f9b507c
import * as R from "../../../../../engine/values.mjs"

export default function run(c, $) {
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  $.item_namelist = c.table("RAIDCAGEDBIRD/itmlist_1","item_namelist");
  return 1;
}
