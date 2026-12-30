// BUFFALO · gamedata/cache/vncreation_1.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  $.vncreation_npc_count = c.table("BUFFALO/vncreation_1","vncreation_npc_count");
  $.vncreation_cfg = c.table("BUFFALO/vncreation_1","vncreation_cfg");
  return 1;
}
