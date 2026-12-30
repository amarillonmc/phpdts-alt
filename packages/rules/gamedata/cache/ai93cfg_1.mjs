// BUFFALO · gamedata/cache/ai93cfg_1.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  return R.dict([
    "event_rate", 20,
    "drip_chance", 8,
    "drip_delay", 300,
    "drip_max", 8,
    "tick_act_min", 1,
    "tick_act_max", 2,
    "injury_threshold", 60,
    "injury_chance", 50,
    "weather_chance", 5,
    "weather_cap_recent", 3,
    "weather_cap_normal", 2,
    "idol_trash_chance", 80,
    "caller_chance", 25,
    "act_chance_five", 40,
    "act_chance_idol", 30,
    "act_chance_maid", 50,
    "sing_max", 4,
    "sing_cooldown", 900,
    "chicken_chance", 25,
    "chicken_cooldown", 3600,
    "chicken_max", 2,
    "react_cooldown", 45,
    "migrate_max", 2,
    "trash_max", 30
  ]);
  return 1;
}
