// BUFFALO · gamedata/ruleset/RAIDCAGEDBIRD/questcfg_1.php · f9b507c
import * as R from "../../../../engine/values.mjs"

export default function run(c, $) {
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  $.questcfg_global = R.dict(["max_active", 0, "assign_obbs", 0, "offer_threshold", c.constant("PHP_INT_MAX"), "assign_cooldown", 0, "reject_cooldown_steps", 0]);
  $.questcfg = R.record();
  return 1;
}
