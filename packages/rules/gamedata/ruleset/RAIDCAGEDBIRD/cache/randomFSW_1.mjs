// BUFFALO · gamedata/ruleset/RAIDCAGEDBIRD/cache/randomFSW_1.php · f9b507c
import * as R from "../../../../../engine/values.mjs"

export default function run(c, $) {
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  $.selfjoke = c.table("RAIDCAGEDBIRD/randomFSW_1","selfjoke");
  $.jokeonothers = c.table("RAIDCAGEDBIRD/randomFSW_1","jokeonothers");
  $.superjoke = c.table("RAIDCAGEDBIRD/randomFSW_1","superjoke");
  return 1;
}
