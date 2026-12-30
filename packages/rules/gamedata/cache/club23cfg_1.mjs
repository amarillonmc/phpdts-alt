// BUFFALO · gamedata/cache/club23cfg_1.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  return R.dict([
    "ordinary_damage_percent", 10,
    "scrape_damage_percent", 50,
    "memory_hit_rate", 90,
    "subliminal_per_effect", 1,
    "decay", 10,
    "afterimage_seconds", 8,
    "afterimage_decay_percent", 50,
    "shroud_steps", 40,
    "initial_claims", 1,
    "memory_effect", 80,
    "memory_durability", 20,
    "patch_durability", 10,
    "patch_heal_percent", 25,
    "distortion_threshold", 200,
    "dialogue_threshold", 400,
    "dialogue_chance_max", 30
  ]);
  return 1;
}
