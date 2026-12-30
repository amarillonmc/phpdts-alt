// BUFFALO · gamedata/ruleset/ELEVATOR/cache/resources_1.php · f9b507c
import * as R from "../../../../../engine/values.mjs"

export default function run(c, $) {
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  c.include((R.str(c.constant("GAME_ROOT")) + R.str("gamedata/cache/resources_1.php")), $, false, true);
  R.child(R.slot($, "iteminfo"), "R").value = "⟪007814⟫";
  R.child(R.slot($, "iteminfo"), "ER").value = "⟪007815⟫";
  R.child(R.slot($, "typeinfo"), 96).value = "⟪007816⟫";
  R.child(R.slot($, "typeinfo"), 97).value = "⟪007817⟫";
  R.child(R.slot($, "typeinfo"), 98).value = "⟪007818⟫";
  R.child(R.slot($, "killmsginfo"), 96).value = R.copy((R.child(R.slot($, "killmsginfo"), 97).value = R.copy((R.child(R.slot($, "killmsginfo"), 98).value = "⟪007819⟫"))));
  R.child(R.slot($, "lwinfo"), 96).value = R.copy((R.child(R.slot($, "lwinfo"), 97).value = R.copy((R.child(R.slot($, "lwinfo"), 98).value = "⟪007820⟫"))));
  $.shops = R.copy(($.depots = R.copy(($.hospitals = R.record()))));
  $.plsinfo = c.table("ELEVATOR/resources_1","plsinfo");
  $.hplsinfo = c.table("ELEVATOR/resources_1","hplsinfo");
  $.areainfo = c.table("ELEVATOR/resources_1","areainfo");
  return 1;
}
