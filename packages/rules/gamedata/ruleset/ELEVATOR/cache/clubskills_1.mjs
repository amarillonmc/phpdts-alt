// BUFFALO · gamedata/ruleset/ELEVATOR/cache/clubskills_1.php · f9b507c
import * as R from "../../../../../engine/values.mjs"

export default function run(c, $) {
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  c.include((R.str(c.constant("GAME_ROOT")) + R.str("gamedata/cache/clubskills_1.php")), $, false, true);
  c.include((R.str("/gamedata/ruleset/ELEVATOR/cache") + R.str("/../include/elevator.skills.config.php")), $, true, true);
  const _loop1Source = c.f.elevator_skill_definitions();
  _loop1: for (const _loop1Key of R.keys(_loop1Source)) {
    c.tick();
    $.elid = _loop1Key;
    $.eldef = R.copy(_loop1Source[_loop1Key]);
    R.child(R.slot($, "cskills"), (R.str("el_") + R.str($.elid))).value = R.dict(["name", R.copy(R.at($.eldef, 0)), "tags", R.list(["passive"]), "desc", R.copy(R.at($.eldef, 1))]);
  }
  R.remove($, "elid");
  R.remove($, "eldef");
  return 1;
}
