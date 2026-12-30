// BUFFALO · gamedata/ruleset/RAIDCAGEDBIRD/cache/fishing.php · f9b507c
import * as R from "../../../../../engine/values.mjs"

export default function run(c, $) {
  $.fishing_items = c.table("RAIDCAGEDBIRD/fishing","fishing_items");
  $.fishing_places = c.table("RAIDCAGEDBIRD/fishing","fishing_places");
  $.fishing_time_bonus = c.table("RAIDCAGEDBIRD/fishing","fishing_time_bonus");
  $.fishing_weather_bonus = c.table("RAIDCAGEDBIRD/fishing","fishing_weather_bonus");
  return 1;
}
