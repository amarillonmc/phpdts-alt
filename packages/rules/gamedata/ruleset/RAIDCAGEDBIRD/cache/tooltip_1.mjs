// BUFFALO · gamedata/ruleset/RAIDCAGEDBIRD/cache/tooltip_1.php · f9b507c
import * as R from "../../../../../engine/values.mjs"

export default function run(c, $) {
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  $.posetips = c.table("RAIDCAGEDBIRD/tooltip_1","posetips");
  $.tactips = c.table("RAIDCAGEDBIRD/tooltip_1","tactips");
  $.tps_names = c.table("RAIDCAGEDBIRD/tooltip_1","tps_names");
  $.tps_name = c.table("RAIDCAGEDBIRD/tooltip_1","tps_name");
  $.tps_name_lore = c.table("RAIDCAGEDBIRD/tooltip_1","tps_name_lore");
  $.tps_ik = c.table("RAIDCAGEDBIRD/tooltip_1","tps_ik");
  $.tps_isk = c.table("RAIDCAGEDBIRD/tooltip_1","tps_isk");
  R.child(R.slot($, "tps_name"), "⟦i02061⟧").value = R.dict(["class", "purple", "title", "⟪006194⟫\r⟪006195⟫"]);
  R.child(R.slot($, "tps_name"), "⟦i02631⟧").value = R.dict(["class", "purple", "title", "⟪006199⟫\r⟪025945⟫"]);
  R.child(R.slot($, "tps_ik"), "WFq").value = R.dict(["class", "purple", "title", "⟪006202⟫"]);
  return 1;
}
