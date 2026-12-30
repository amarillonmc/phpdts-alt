// BUFFALO · gamedata/ruleset/ACBRA_2009/cache/combatcfg_1.php · f9b507c
import * as R from "../../../../../engine/values.mjs"

export default function run(c, $) {
  $.counter_obbs = c.table("ACBRA_2009/combatcfg_1","counter_obbs");
  $.hitrate_obbs = c.table("ACBRA_2009/combatcfg_1","hitrate_obbs");
  $.hitrate_r = c.table("ACBRA_2009/combatcfg_1","hitrate_r");
  $.skill_dmg = c.table("ACBRA_2009/combatcfg_1","skill_dmg");
  $.infatt = c.table("ACBRA_2009/combatcfg_1","infatt");
  $.infobbs = c.table("ACBRA_2009/combatcfg_1","infobbs");
  return 1;
}
