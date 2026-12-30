// BUFFALO · gamedata/cache/talent_titles.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  c.include((R.str(c.constant("GAME_ROOT")) + R.str("./gamedata/cache/talent_1.php")), $, false, false);
  $.talent_quotes = c.table("BUFFALO/talent_titles","talent_quotes");
  const _loop1Source = $.talent_trees;
  _loop1: for (const _loop1Key of R.keys(_loop1Source)) {
    c.tick();
    $.talent_key = _loop1Key;
    $.talent_tree = R.copy(_loop1Source[_loop1Key]);
    $.talent_title_id = R.copy(R.at($.talent_tree, "title_id"));
    R.child(R.slot($, "titles_list"), $.talent_title_id).value = R.copy(R.at($.talent_tree, "title"));
    $.talent_q = R.copy((R.bool((R.lookup($.talent_quotes, $.talent_key) != null)) ? (R.str((R.str("“") + R.str(R.at($.talent_quotes, $.talent_key)))) + R.str("”\n      - ")) : ""));
    R.child(R.slot($, "title_desc"), $.talent_title_id).value = R.dict(["class", "tclan", "title", (R.str((R.str((R.str($.talent_q) + R.str("⟪005583⟫"))) + R.str(R.at($.talent_tree, "name")))) + R.str("⟪005584⟫"))]);
    R.child(R.slot($, "title_valid"), $.talent_title_id).value = R.record();
  }
  R.remove($, "talent_trees");
  R.remove($, "talent_key");
  R.remove($, "talent_tree");
  R.remove($, "talent_title_id");
  R.remove($, "talent_quotes");
  R.remove($, "talent_q");
  R.remove($, "talent_race_rules");
  return 1;
}
