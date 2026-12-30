// BUFFALO · gamedata/ruleset/RAIDCAGEDBIRD/cache/setitems_1.php · f9b507c
import * as R from "../../../../../engine/values.mjs"

export default function run(c, $) {
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  $.set_items = c.table("RAIDCAGEDBIRD/setitems_1","set_items");
  $.set_items_info = c.table("RAIDCAGEDBIRD/setitems_1","set_items_info");
  return 1;
}
