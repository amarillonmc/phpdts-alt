// BUFFALO · gamedata/cache/raid_titles.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  $.raid_title_defs = c.table("BUFFALO/raid_titles","raid_title_defs");
  const _loop1Source = $.raid_title_defs;
  _loop1: for (const _loop1Key of R.keys(_loop1Source)) {
    c.tick();
    $.rd_id = _loop1Key;
    $.rd_def = R.copy(_loop1Source[_loop1Key]);
    R.child(R.slot($, "titles_list"), $.rd_id).value = R.copy(R.at($.rd_def, 0));
    R.child(R.slot($, "title_desc"), $.rd_id).value = R.dict(["class", (R.str("fcg-title fcg-title-") + R.str($.rd_id)), "title", R.copy(R.at($.rd_def, 2))]);
    R.child(R.slot($, "title_valid"), $.rd_id).value = R.dict(["clbpara", R.dict(["skill", R.list([(R.str("tl_raid_") + R.str(R.at($.rd_def, 1)))])])]);
  }
  $.raid_skill_defs = c.table("BUFFALO/raid_titles","raid_skill_defs");
  const _loop2Source = $.raid_skill_defs;
  _loop2: for (const _loop2Key of R.keys(_loop2Source)) {
    c.tick();
    $.rd_sk = _loop2Key;
    $.rd_sdef = R.copy(_loop2Source[_loop2Key]);
    R.child(R.slot($, "cskills"), (R.str("tl_raid_") + R.str($.rd_sk))).value = R.dict(["name", R.copy(R.at($.rd_sdef, 0)), "tags", R.list(["passive"]), "desc", R.copy(R.at($.rd_sdef, 1))]);
  }
  if (R.bool((R.bool(($.dialogues != null)) && R.bool(c.f.is_array($.dialogues))))) {
    R.child(R.slot($, "dialogues"), "raid_shackle_pendant").value = R.list(["<span class=\"clan b\">⟪002960⟫</span><br><br>⟪002961⟫"]);
    R.child(R.slot($, "dialogue_branch"), "raid_shackle_pendant").value = R.dict([0, "⟪002962⟫", 1, "⟪002963⟫"]);
  }
  R.remove($, "raid_title_defs");
  R.remove($, "raid_skill_defs");
  R.remove($, "rd_id");
  R.remove($, "rd_def");
  R.remove($, "rd_sk");
  R.remove($, "rd_sdef");
  return 1;
}
