// BUFFALO · gamedata/ruleset/ANOTHER/cache/npc_1.php · f9b507c
import * as R from "../../../../../engine/values.mjs"

export default function run(c, $) {
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  $.npcinit = R.record();
  $.npcinfo = R.record();
  $.npc_depot = R.record();
  return 1;
}
