// BUFFALO · gamedata/ruleset/ACDTS_298SP4_AR/cache/mixitem_1.php · f9b507c
import * as R from "../../../../../engine/values.mjs"

export default function run(c, $) {
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  $.mixinfo = c.table("ACDTS_298SP4_AR/mixitem_1","mixinfo");
  return 1;
}
