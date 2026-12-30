// BUFFALO · gamedata/ruleset/ACDTS_298SP4_AR/cache/npc_1.php · f9b507c
import * as R from "../../../../../engine/values.mjs"

export default function run(c, $) {
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  $.npcinit = c.table("ACDTS_298SP4_AR/npc_1","npcinit");
  $.npcinfo = c.table("ACDTS_298SP4_AR/npc_1","npcinfo");
  return 1;
}
