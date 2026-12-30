// BUFFALO · gamedata/ruleset/RAIDCAGEDBIRD/cache/raid_1.php · f9b507c
import * as R from "../../../../../engine/values.mjs"

export default function run(c, $) {
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  $.raid_mode_config = c.table("RAIDCAGEDBIRD/raid_1","raid_mode_config");
  $.raidcfg = R.copy($.raid_mode_config);
  return 1;
}
