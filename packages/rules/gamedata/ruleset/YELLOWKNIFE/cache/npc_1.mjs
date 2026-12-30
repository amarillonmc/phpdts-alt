// BUFFALO · gamedata/ruleset/YELLOWKNIFE/cache/npc_1.php · f9b507c
import * as R from "../../../../../engine/values.mjs"

export default function run(c, $) {
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  $.npcinit = c.table("YELLOWKNIFE/npc_1","npcinit");
  $.npcinfo = c.table("YELLOWKNIFE/npc_1","npcinfo");
  $.npcdescription = c.table("YELLOWKNIFE/npc_1","npcdescription");
  return 1;
}
