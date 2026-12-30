// BUFFALO · gamedata/cache/club22cfg.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  $.fireseed_recruit_rate = 100;
  $.fireseed_follow_bonus_rate = 1;
  $.fireseed_search_rate = 60;
  $.fireseed_drain_rate = 50;
  $.fireseed_enhance_multipliers = c.table("BUFFALO/club22cfg","fireseed_enhance_multipliers");
  $.fireseed_deploy_modes = c.table("BUFFALO/club22cfg","fireseed_deploy_modes");
  $.fireseed_ember_slots = c.table("BUFFALO/club22cfg","fireseed_ember_slots");
  $.fireseed_ember_types = c.table("BUFFALO/club22cfg","fireseed_ember_types");
  return 1;
}
