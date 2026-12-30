// BUFFALO · gamedata/cache/build_titles.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  $.build_title_defs = c.table("BUFFALO/build_titles","build_title_defs");
  const _loop1Source = $.build_title_defs;
  _loop1: for (const _loop1Key of R.keys(_loop1Source)) {
    c.tick();
    $.bd_id = _loop1Key;
    $.bd_def = R.copy(_loop1Source[_loop1Key]);
    R.child(R.slot($, "titles_list"), $.bd_id).value = R.copy(R.at($.bd_def, 0));
    R.child(R.slot($, "title_desc"), $.bd_id).value = R.dict(["class", (R.str("fcg-title fcg-title-") + R.str($.bd_id)), "title", R.copy(R.at($.bd_def, 2))]);
    R.child(R.slot($, "title_valid"), $.bd_id).value = R.dict(["clbpara", R.dict(["skill", R.list([(R.str("tl_build_") + R.str(R.at($.bd_def, 1)))])])]);
  }
  $.build_skill_defs = c.table("BUFFALO/build_titles","build_skill_defs");
  const _loop2Source = $.build_skill_defs;
  _loop2: for (const _loop2Key of R.keys(_loop2Source)) {
    c.tick();
    $.bd_sk = _loop2Key;
    $.bd_sdef = R.copy(_loop2Source[_loop2Key]);
    R.child(R.slot($, "cskills"), (R.str("tl_build_") + R.str($.bd_sk))).value = R.dict(["name", R.copy(R.at($.bd_sdef, 0)), "tags", R.list(["passive"]), "desc", R.copy(R.at($.bd_sdef, 1))]);
  }
  R.remove($, "build_title_defs");
  R.remove($, "build_skill_defs");
  R.remove($, "bd_id");
  R.remove($, "bd_def");
  R.remove($, "bd_sk");
  R.remove($, "bd_sdef");
  return 1;
}
