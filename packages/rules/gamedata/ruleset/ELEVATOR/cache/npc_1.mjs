// BUFFALO · gamedata/ruleset/ELEVATOR/cache/npc_1.php · f9b507c
import * as R from "../../../../../engine/values.mjs"

export default function run(c, $) {
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  c.include((R.str(c.constant("GAME_ROOT")) + R.str("gamedata/cache/npc_1.php")), $, false, true);
  $.npcinfo = R.record();
  return 1;
}
