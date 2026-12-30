// BUFFALO · gamedata/ruleset/ACBRA_2009/cache/npc_1.php · f9b507c
import * as R from "../../../../../engine/values.mjs"

export default function run(c, $) {
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  $.npcinit = c.table("ACBRA_2009/npc_1","npcinit");
  $.npcinfo = c.table("ACBRA_2009/npc_1","npcinfo");
  return 1;
}
