// BUFFALO · gamedata/ruleset/FCG/npc_decks.php · f9b507c
import * as R from "../../../../engine/values.mjs"

export default function run(c, $) {
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  return c.table("FCG/base/npc_decks","npc_decks");
  return 1;
}
