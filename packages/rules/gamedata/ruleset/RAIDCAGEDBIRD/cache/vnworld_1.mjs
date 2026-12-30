// BUFFALO · gamedata/ruleset/RAIDCAGEDBIRD/cache/vnworld_1.php · f9b507c
import * as R from "../../../../../engine/values.mjs"

export default function run(c, $) {
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  $.vnworld_img = "img/Crimzonnews.gif";
  $.vnworld_notice = "⟪006384⟫<br>\n⟪006385⟫<br>\n⟪006386⟫<br>";
  $.vnmix_name_assoc = 1;
  $.vnmix_editor_group = 5;
  $.vnmix_c2_cost = 200;
  $.vnmix_max_sk = 7;
  $.vn_iteminfo = c.table("RAIDCAGEDBIRD/vnworld_1","vn_iteminfo");
  $.vn_gm_iteminfo = c.table("RAIDCAGEDBIRD/vnworld_1","vn_gm_iteminfo");
  $.vn_itemspkinfo = c.table("RAIDCAGEDBIRD/vnworld_1","vn_itemspkinfo");
  $.vn_gm_itemspkinfo = c.table("RAIDCAGEDBIRD/vnworld_1","vn_gm_itemspkinfo");
  $.vrclassinfo = c.table("RAIDCAGEDBIRD/vnworld_1","vrclassinfo");
  $.vnmix_top_tips = "⟪006472⟫30⟪006473⟫<br>⟪006474⟫0⟪006475⟫∞”。";
  if (R.bool($.vnmix_c2_cost)) {
    R.modify(R.slot($, "vnmix_top_tips"), ".", (R.str((R.str("⟪006476⟫") + R.str($.vnmix_c2_cost))) + R.str("⟪006477⟫")));
  }
  $.check_tips = c.table("RAIDCAGEDBIRD/vnworld_1","check_tips");
  $.check_infos = c.table("RAIDCAGEDBIRD/vnworld_1","check_infos");
  return 1;
}
