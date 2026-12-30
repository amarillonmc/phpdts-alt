// BUFFALO · gamedata/cache/fcg_titles.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  $.fcg_title_defs = c.table("BUFFALO/fcg_titles","fcg_title_defs");
  const _loop1Source = $.fcg_title_defs;
  _loop1: for (const _loop1Key of R.keys(_loop1Source)) {
    c.tick();
    $.fcg_id = _loop1Key;
    $.fcg_def = R.copy(_loop1Source[_loop1Key]);
    R.child(R.slot($, "titles_list"), $.fcg_id).value = R.copy(R.at($.fcg_def, 0));
    R.child(R.slot($, "title_desc"), $.fcg_id).value = R.dict(["class", (R.str("fcg-title fcg-title-") + R.str($.fcg_id)), "title", R.copy(R.at($.fcg_def, 2))]);
    if (R.bool(R.at($.fcg_def, 1))) {
      R.child(R.slot($, "title_valid"), $.fcg_id).value = R.dict(["clbpara", R.dict(["skill", R.list([(R.str("tl_fcg_") + R.str(R.at($.fcg_def, 1)))])])]);
    }
  }
  R.remove($, "fcg_title_defs");
  R.remove($, "fcg_id");
  R.remove($, "fcg_def");
  return 1;
}
