// BUFFALO · gamedata/ruleset/RAIDCAGEDBIRD/cache/vnmixitem_1.php · f9b507c
import * as R from "../../../../../engine/values.mjs"

export default function run(c, $) {
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  $.vn_mixinfo = R.record();
  return 1;
}
