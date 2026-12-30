// BUFFALO · gamedata/ruleset/RAIDCAGEDBIRD/cache/npc_1.php · f9b507c
import * as R from "../../../../../engine/values.mjs"

export default function run(c, $) {
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  $.npcinit = c.table("RAIDCAGEDBIRD/npc_1","npcinit");
  $.npcinfo = c.table("RAIDCAGEDBIRD/npc_1","npcinfo");
  $.npcdescription = c.table("RAIDCAGEDBIRD/npc_1","npcdescription");
  $.raid_container_cfg = R.copy((R.bool(c.f.function_exists("raid_get_config")) ? c.f.raid_get_config("containers") : R.record()));
  R.child(R.child(R.slot($, "npcinfo"), 93), "num").value = R.copy(c.f.max(0, c.f.intval((R.bool((R.lookup($.raid_container_cfg, "count") != null)) ? R.at($.raid_container_cfg, "count") : 48))));
  R.remove($, "raid_container_cfg");
  R.child(R.slot($, "npcdescription"), 93).value = R.dict([
    "sub", R.dict([
      0, R.dict(["count", 12, "description", "⟪010657⟫"]),
      1, R.dict(["count", 12, "description", "⟪010658⟫"]),
      2, R.dict(["count", 12, "description", "⟪010659⟫"]),
      3, R.dict(["count", 12, "description", "⟪010660⟫"])
    ])
  ]);
  return 1;
}
