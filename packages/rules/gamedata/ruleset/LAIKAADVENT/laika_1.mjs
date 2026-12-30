// BUFFALO · gamedata/ruleset/LAIKAADVENT/laika_1.php · f9b507c
import * as R from "../../../../engine/values.mjs"

export default function run(c, $) {
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  R.alias(R.slot($, "laika_mode_config"), R.slot(c.globals, "laika_mode_config"));
  $.laika_mode_config = c.table("LAIKAADVENT/base/laika_1","laika_mode_config");
  return 1;
}
