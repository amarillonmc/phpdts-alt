// BUFFALO · gamedata/cache/laika_titles.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  $.laika_title_defs = c.table("BUFFALO/laika_titles","laika_title_defs");
  const _loop1Source = $.laika_title_defs;
  _loop1: for (const _loop1Key of R.keys(_loop1Source)) {
    c.tick();
    $.lk_id = _loop1Key;
    $.lk_def = R.copy(_loop1Source[_loop1Key]);
    R.child(R.slot($, "titles_list"), $.lk_id).value = R.copy(R.at($.lk_def, 0));
    R.child(R.slot($, "title_desc"), $.lk_id).value = R.dict(["class", (R.str("fcg-title fcg-title-") + R.str($.lk_id)), "title", R.copy(R.at($.lk_def, 2))]);
    R.child(R.slot($, "title_valid"), $.lk_id).value = R.dict(["clbpara", R.dict(["skill", R.list([(R.str("tl_laika_") + R.str(R.at($.lk_def, 1)))])])]);
  }
  $.laika_skill_defs = c.table("BUFFALO/laika_titles","laika_skill_defs");
  const _loop2Source = $.laika_skill_defs;
  _loop2: for (const _loop2Key of R.keys(_loop2Source)) {
    c.tick();
    $.lk_sk = _loop2Key;
    $.lk_sdef = R.copy(_loop2Source[_loop2Key]);
    R.child(R.slot($, "cskills"), (R.str("tl_laika_") + R.str($.lk_sk))).value = R.dict(["name", R.copy(R.at($.lk_sdef, 0)), "tags", R.list(["passive"]), "desc", R.copy(R.at($.lk_sdef, 1))]);
  }
  if (R.bool((R.bool(($.dialogues != null)) && R.bool(c.f.is_array($.dialogues))))) {
    R.child(R.slot($, "dialogues"), "laika_watch_offer").value = R.list(["<span class=\"clan b\">⟪002751⟫</span><br><br>⟪002752⟫<br>⟪002753⟫"]);
    R.child(R.slot($, "dialogue_branch"), "laika_watch_offer").value = R.dict([0, "⟪025898⟫", 1, "⟪002757⟫", 2, "⟪025899⟫"]);
  }
  R.remove($, "laika_title_defs");
  R.remove($, "laika_skill_defs");
  R.remove($, "lk_id");
  R.remove($, "lk_def");
  R.remove($, "lk_sk");
  R.remove($, "lk_sdef");
  return 1;
}
