// BUFFALO · gamedata/cache/fcgskills_1.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  $.fcg_skill_defs = c.table("BUFFALO/fcgskills_1","fcg_skill_defs");
  const _loop1Source = $.fcg_skill_defs;
  _loop1: for (const _loop1Key of R.keys(_loop1Source)) {
    c.tick();
    $.fcg_key = _loop1Key;
    $.fcg_def = R.copy(_loop1Source[_loop1Key]);
    R.child(R.slot($, "cskills"), (R.str("tl_fcg_") + R.str($.fcg_key))).value = R.dict(["name", R.copy(R.at($.fcg_def, 0)), "tags", R.list(["passive"]), "desc", R.copy(R.at($.fcg_def, 1))]);
  }
  R.remove($, "fcg_skill_defs");
  R.remove($, "fcg_key");
  R.remove($, "fcg_def");
  return 1;
}
