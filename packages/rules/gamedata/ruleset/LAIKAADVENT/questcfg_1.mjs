// BUFFALO · gamedata/ruleset/LAIKAADVENT/questcfg_1.php · f9b507c
import * as R from "../../../../engine/values.mjs"

export default function run(c, $) {
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  $.questcfg_global = c.table("LAIKAADVENT/base/questcfg_1","questcfg_global");
  $.questcfg = c.table("LAIKAADVENT/base/questcfg_1","questcfg");
  return 1;
}
