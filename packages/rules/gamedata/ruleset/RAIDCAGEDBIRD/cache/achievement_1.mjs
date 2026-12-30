// BUFFALO · gamedata/ruleset/RAIDCAGEDBIRD/cache/achievement_1.php · f9b507c
import * as R from "../../../../../engine/values.mjs"

export default function run(c, $) {
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  $.ach_type = c.table("RAIDCAGEDBIRD/achievement_1","ach_type");
  $.diary_type = c.table("RAIDCAGEDBIRD/achievement_1","diary_type");
  $.hidden_ach_type = c.table("RAIDCAGEDBIRD/achievement_1","hidden_ach_type");
  $.ach_list = c.table("RAIDCAGEDBIRD/achievement_1","ach_list");
  return 1;
}
