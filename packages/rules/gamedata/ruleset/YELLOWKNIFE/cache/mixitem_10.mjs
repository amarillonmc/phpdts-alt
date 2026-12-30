// BUFFALO · gamedata/ruleset/YELLOWKNIFE/cache/mixitem_10.php · f9b507c
import * as R from "../../../../../engine/values.mjs"

export default function run(c, $) {
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  $.mixinfo = c.table("YELLOWKNIFE/mixitem_10","mixinfo");
  return 1;
}
