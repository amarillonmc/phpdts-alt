// BUFFALO · gamedata/ruleset/FLASH/questcfg_1.php · f9b507c
import * as R from "../../../../engine/values.mjs"

export default function run(c, $) {
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  $.questcfg_global = c.table("FLASH/base/questcfg_1","questcfg_global");
  $.questcfg = c.table("FLASH/base/questcfg_1","questcfg");
  const _loop1Source = R.dict(["first", "⟪010218⟫", "horou", "⟪010219⟫", "orihime", "⟪010220⟫", "saya", "⟪010221⟫", "final", "⟪010222⟫", "button", "⟪010223⟫"]);
  _loop1: for (const _loop1Key of R.keys(_loop1Source)) {
    c.tick();
    $.key = _loop1Key;
    $.title = R.copy(_loop1Source[_loop1Key]);
    R.child(R.slot($, "questcfg"), (R.str("FL_report_") + R.str($.key))).value = R.dict(["title", (R.str("⟪010224⟫ ") + R.str($.title)), "floor_board", true]);
  }
  return 1;
}
