// BUFFALO · gamedata/ruleset/ELEVATOR/questcfg_1.php · f9b507c
import * as R from "../../../../engine/values.mjs"

export default function run(c, $) {
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  $.questcfg_global = c.table("ELEVATOR/base/questcfg_1","questcfg_global");
  $.questcfg = c.table("ELEVATOR/base/questcfg_1","questcfg");
  const _loop1Source = $.questcfg;
  _loop1: for (const _loop1Key of R.keys(_loop1Source)) {
    c.tick();
    R.alias(R.slot($, "elquest"), R.slot(_loop1Source, _loop1Key));
    R.child(R.slot($, "elquest"), "floor_board").value = true;
  }
  R.remove($, "elquest");
  return 1;
}
