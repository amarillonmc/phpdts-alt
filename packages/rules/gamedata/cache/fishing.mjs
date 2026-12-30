// BUFFALO · gamedata/cache/fishing.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  $.fishing_check_interval = c.table("BUFFALO/fishing","fishing_check_interval");
  $.fishing_max_checks = c.table("BUFFALO/fishing","fishing_max_checks");
  $.fishing_base_catch_rate = c.table("BUFFALO/fishing","fishing_base_catch_rate");
  $.fishing_first_catch_bonus = c.table("BUFFALO/fishing","fishing_first_catch_bonus");
  $.fishing_spot_tier1 = c.table("BUFFALO/fishing","fishing_spot_tier1");
  $.fishing_spot_tier2 = c.table("BUFFALO/fishing","fishing_spot_tier2");
  $.fishing_spot_tier2_mult = c.table("BUFFALO/fishing","fishing_spot_tier2_mult");
  $.fishing_spot_depleted_mult = c.table("BUFFALO/fishing","fishing_spot_depleted_mult");
  $.fishing_rest3_severe_bonus = c.table("BUFFALO/fishing","fishing_rest3_severe_bonus");
  $.fishing_stat_chance = c.table("BUFFALO/fishing","fishing_stat_chance");
  $.fishing_chaos_chance = c.table("BUFFALO/fishing","fishing_chaos_chance");
  $.fishing_anywhere_items = c.table("BUFFALO/fishing","fishing_anywhere_items");
  $.fishing_straight_hook_empty_rate = c.table("BUFFALO/fishing","fishing_straight_hook_empty_rate");
  $.fishing_dryland_mode = c.table("BUFFALO/fishing","fishing_dryland_mode");
  $.fishing_dryland_empty_rate = c.table("BUFFALO/fishing","fishing_dryland_empty_rate");
  $.fishing_fishfolk_eat_bonus = c.table("BUFFALO/fishing","fishing_fishfolk_eat_bonus");
  $.fishing_rods = c.table("BUFFALO/fishing","fishing_rods");
  $.fishing_cookable_fish = c.table("BUFFALO/fishing","fishing_cookable_fish");
  $.fishing_edible_fish_foods = c.table("BUFFALO/fishing","fishing_edible_fish_foods");
  $.fishing_items = c.table("BUFFALO/fishing","fishing_items");
  $.fishing_spirit_items = c.table("BUFFALO/fishing","fishing_spirit_items");
  $.fishing_song_cards = c.table("BUFFALO/fishing","fishing_song_cards");
  $.fishing_ex_items = c.table("BUFFALO/fishing","fishing_ex_items");
  $.fishing_places = c.table("BUFFALO/fishing","fishing_places");
  $.fishing_bay_places = c.table("BUFFALO/fishing","fishing_bay_places");
  $.fishing_time_bonus = c.table("BUFFALO/fishing","fishing_time_bonus");
  $.fishing_weather_bonus = c.table("BUFFALO/fishing","fishing_weather_bonus");
  $.fishing_place_intro = c.table("BUFFALO/fishing","fishing_place_intro");
  $.fishing_fireseed_lines = c.table("BUFFALO/fishing","fishing_fireseed_lines");
  $.fishing_stall_lines = c.table("BUFFALO/fishing","fishing_stall_lines");
  return 1;
}
