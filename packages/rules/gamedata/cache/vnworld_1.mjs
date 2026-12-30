import {event} from "../../../engine/events.mjs"
// BUFFALO · gamedata/cache/vnworld_1.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  $.vnworld_img = "img/Crimzonnews.gif";
  $.vnworld_notice = "⟪006384⟫<br>\n⟪006385⟫<br>\n⟪006386⟫<br>";
  $.vncreation_npc_notice = "⟪006387⟫<br>\n⟪006388⟫<br>\n⟪006389⟫<br>";
  $.vncreation_item_notice = "⟪006390⟫<br>\n⟪006391⟫<br>\n⟪006392⟫<br>";
  $.vnmix_name_assoc = 1;
  $.vnmix_editor_group = 5;
  $.vnmix_c2_cost = 200;
  $.vnmix_max_sk = 7;
  $.vn_iteminfo = c.table("BUFFALO/vnworld_1","vn_iteminfo");
  $.vn_gm_iteminfo = c.table("BUFFALO/vnworld_1","vn_gm_iteminfo");
  $.vn_itemspkinfo = c.table("BUFFALO/vnworld_1","vn_itemspkinfo");
  $.vn_gm_itemspkinfo = c.table("BUFFALO/vnworld_1","vn_gm_itemspkinfo");
  $.vrclassinfo = c.table("BUFFALO/vnworld_1","vrclassinfo");
  $.vnmix_top_tips = event("recipeGuide",{limit:30})+"<br>"+event("unlimitedGuide");
  if (R.bool($.vnmix_c2_cost)) {
    $.vnmix_top_tips += " "+event("recipeCost",{cost:$.vnmix_c2_cost});
  }
  $.vncreation_npc_tips = event("npcGuide",{name:40,item:30})+"<br>"+event("npcGearGuide");
  $.vncreation_item_tips = event("projectionGuide",{name:30,count:$.vnmix_max_sk})+"<br>"+event("unlimitedGuide")+" "+event("projectionSpawn");
  $.check_tips = c.table("BUFFALO/vnworld_1","check_tips");
  $.check_infos = c.table("BUFFALO/vnworld_1","check_infos");
  return 1;
}
