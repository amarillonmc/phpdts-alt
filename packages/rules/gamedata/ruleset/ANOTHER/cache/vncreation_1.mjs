// BUFFALO · gamedata/ruleset/ANOTHER/cache/vncreation_1.php · f9b507c
import * as R from "../../../../../engine/values.mjs"

export default function run(c, $) {
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  c.include((R.str(c.constant("GAME_ROOT")) + R.str("./gamedata/cache/vncreation_1.php")), $, false, true);
  R.child(R.slot($, "vncreation_cfg"), "enabled").value = false;
  return 1;
}
