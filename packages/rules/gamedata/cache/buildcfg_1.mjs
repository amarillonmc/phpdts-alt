// BUFFALO · gamedata/cache/buildcfg_1.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  $.buildcfg = c.table("BUFFALO/buildcfg_1","buildcfg");
  return $.buildcfg;
  return 1;
}
