// BUFFALO · gamedata/questitem_1.php · f9b507c
import * as R from "../../engine/values.mjs"

export default function run(c, $) {
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  $.questiteminfo = c.table("BUFFALO/base/questitem_1","questiteminfo");
  if (R.bool((R.bool(c.f.function_exists("ending_routes_enabled")) && R.bool(c.f.ending_routes_enabled())))) {
    R.child(R.slot($, "questiteminfo"), "sendo_ticket").value = R.dict(["itm", "⟦i01329⟧", "itmk", "ticket", "itme", 1, "itms", 1, "itmsk", "", "itmpara", R.dict(["QuestID", "QD"])]);
    R.child(R.slot($, "questiteminfo"), "sendo_pass").value = R.dict(["itm", "⟦i02254⟧", "itmk", "ticket", "itme", 1, "itms", 1, "itmsk", "", "itmpara", R.dict(["QuestID", "QD"])]);
  }
  return 1;
}
