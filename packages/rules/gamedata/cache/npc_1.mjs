// BUFFALO · gamedata/cache/npc_1.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  $.npcinit = c.table("BUFFALO/npc_1","npcinit");
  $.npcinfo = c.table("BUFFALO/npc_1","npcinfo");
  $.npcdescription = c.table("BUFFALO/npc_1","npcdescription");
  if (R.bool((R.bool(c.f.function_exists("ending_routes_enabled")) && R.bool(c.f.ending_routes_enabled())))) {
    R.child(R.child(R.child(R.child(R.slot($, "npcinfo"), 1), "sub"), 0), "itm3").value = "⟦i01893⟧";
    R.child(R.slot($, "npcinfo"), 36).value = R.copy(R.at(c.f.get_addnpcinfo(), 36));
    R.child(R.child(R.slot($, "npcinfo"), 36), "num").value = 7;
  }
  return 1;
}
