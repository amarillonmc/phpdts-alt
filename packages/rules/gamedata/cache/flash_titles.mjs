// BUFFALO · gamedata/cache/flash_titles.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  $.flash_title_defs = c.table("BUFFALO/flash_titles","flash_title_defs");
  const _loop1Source = $.flash_title_defs;
  _loop1: for (const _loop1Key of R.keys(_loop1Source)) {
    c.tick();
    $.fl_id = _loop1Key;
    $.fl_def = R.copy(_loop1Source[_loop1Key]);
    R.child(R.slot($, "titles_list"), $.fl_id).value = R.copy(R.at($.fl_def, 0));
    R.child(R.slot($, "title_desc"), $.fl_id).value = R.dict(["class", (R.str("fcg-title fcg-title-") + R.str($.fl_id)), "title", R.copy(R.at($.fl_def, 2))]);
    R.child(R.slot($, "title_valid"), $.fl_id).value = R.dict(["clbpara", R.dict(["skill", R.list([(R.str("tl_flash_") + R.str(R.at($.fl_def, 1)))])])]);
  }
  $.flash_skill_defs = c.table("BUFFALO/flash_titles","flash_skill_defs");
  const _loop2Source = $.flash_skill_defs;
  _loop2: for (const _loop2Key of R.keys(_loop2Source)) {
    c.tick();
    $.fl_sk = _loop2Key;
    $.fl_sdef = R.copy(_loop2Source[_loop2Key]);
    R.child(R.slot($, "cskills"), (R.str("tl_flash_") + R.str($.fl_sk))).value = R.dict(["name", R.copy(R.at($.fl_sdef, 0)), "tags", R.list(["passive"]), "desc", R.copy(R.at($.fl_sdef, 1))]);
  }
  R.remove($, "flash_title_defs");
  R.remove($, "flash_skill_defs");
  R.remove($, "fl_id");
  R.remove($, "fl_def");
  R.remove($, "fl_sk");
  R.remove($, "fl_sdef");
  return 1;
}
