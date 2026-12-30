// BUFFALO · gamedata/ruleset/YELLOWKNIFE/cache/fishing.php · f9b507c
import * as R from "../../../../../engine/values.mjs"

export default function run(c, $) {
  $.fishing_items = c.table("YELLOWKNIFE/fishing","fishing_items");
  $.fishing_places = c.table("YELLOWKNIFE/fishing","fishing_places");
  $.fishing_time_bonus = c.table("YELLOWKNIFE/fishing","fishing_time_bonus");
  $.fishing_weather_bonus = c.table("YELLOWKNIFE/fishing","fishing_weather_bonus");
  return 1;
}
