// BUFFALO · gamedata/ruleset/RAIDCAGEDBIRD/cache/clubskills_1.php · f9b507c
import * as R from "../../../../../engine/values.mjs"

export default function run(c, $) {
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  $.club_skillslist = c.table("RAIDCAGEDBIRD/clubskills_1","club_skillslist");
  $.cskills_blist = c.table("RAIDCAGEDBIRD/clubskills_1","cskills_blist");
  $.cskills_wlist = R.record();
  $.cskills_tags = c.table("RAIDCAGEDBIRD/clubskills_1","cskills_tags");
  $.sktrapidatk = "<span class=\"gold\" tooltip2=\"⟪001183⟫\">⟪001182⟫</span>";
  $.sktpshield = "<span class=\"gold\" tooltip2=\"⟪001185⟫\">⟪001184⟫</span>";
  $.sktprp = "<span class=\"yellow\">⟪001186⟫</span>";
  $.sktpwhitedmg = "<span class=\"gold\" tooltip2=\"⟪001188⟫\">⟪001187⟫</span>";
  $.sktpzombie = "<span class=\"gold\" tooltip2=\"⟪001190⟫50%⟪001191⟫25%⟪001192⟫\">⟪001189⟫</span>";
  $.sktpemsdmg = "<span class=\"gold\" tooltip2=\"⟪001195⟫\r⟪001196⟫\r⟪001197⟫\r⟪001198⟫\r⟪001199⟫\r⟪001200⟫\">⟪025973⟫/⟪001187⟫</span>";
  $.cskills = c.table("RAIDCAGEDBIRD/clubskills_1","cskills");
  c.include(c.f.config("club23skills", 1), $, false, true);
  return 1;
}
