import {event} from "../../../engine/events.mjs"
// BUFFALO · gamedata/cache/wheelchair.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  $.wheelchair_skills = c.table("BUFFALO/wheelchair","wheelchair_skills");
  $.wheelchair_penalty_desc = "⟪006504⟫";
  const _loop1Source = $.wheelchair_skills;
  _loop1: for (const _loop1Key of R.keys(_loop1Source)) {
    c.tick();
    $.wc_key = _loop1Key;
    $.wc_info = R.copy(_loop1Source[_loop1Key]);
    $.wc_desc = (R.str(R.at($.wc_info, 1)) + R.str((R.bool(R.eq($.wc_key, "wc_review", true)) ? "" : $.wheelchair_penalty_desc)));
    R.child(R.slot($, "cskills"), $.wc_key).value = R.dict(["name", R.copy(R.at($.wc_info, 0)), "tags", R.list(["passive", "player"]), "desc", R.copy($.wc_desc)]);
    R.child(R.slot($, "tps_name"), (R.str((R.str("《") + R.str(R.at($.wc_info, 0)))) + R.str("》"))).value = R.dict(["class", "lime", "title",event("manualUse",{skill:R.at($.wc_info,0)})+" "+R.str($.wc_desc)+" ⟪006506⟫"]);
  }
  R.child(R.slot($, "titles_list"), 9301).value = "⟦t00169⟧";
  R.child(R.slot($, "title_desc"), 9301).value = R.dict(["class", "lime", "title", "⟪006507⟫"]);
  R.child(R.slot($, "title_valid"), 9301).value = R.record();
  R.remove($, "wc_key");
  R.remove($, "wc_info");
  R.remove($, "wc_desc");
  return 1;
}
