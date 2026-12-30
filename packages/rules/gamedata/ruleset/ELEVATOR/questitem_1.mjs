// BUFFALO · gamedata/ruleset/ELEVATOR/questitem_1.php · f9b507c
import * as R from "../../../../engine/values.mjs"

export default function run(c, $) {
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  $.questiteminfo = c.table("ELEVATOR/base/questitem_1","questiteminfo");
  return 1;
}
