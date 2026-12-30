// BUFFALO · gamedata/cache/club25cfg_1.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  return R.dict([
    "weapon_percent", 30,
    "hazard_percent", 50,
    "hide_att_rate", 0.4,
    "hide_wd_rate", 0.6,
    "trip_damage_rate", 0.5,
    "hide_sp", 20,
    "trip_sp", 20,
    "feed_rage", 25,
    "feed_effect", 70,
    "feed_count", 3,
    "feed_names", R.list(["⟦i01174⟧", "⟦i01175⟧", "⟦i01176⟧", "⟦i01177⟧", "⟦i01178⟧", "⟦i01179⟧", "⟦i01180⟧", "⟦i01181⟧"]),
    "modify_durability", 3,
    "weapon_rates", R.dict(["P", 1, "K", 1, "C", 1, "G", 0.6, "D", 1.5, "F", 1, "J", 0.6, "N", 1]),
    "copy_count", 2,
    "copy_rate", 0.5,
    "trap_floor", 15,
    "trap_wd_rate", 0.5,
    "reward_wd", 2
  ]);
  return 1;
}
