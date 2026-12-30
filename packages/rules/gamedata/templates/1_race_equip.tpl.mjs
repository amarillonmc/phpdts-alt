// BUFFALO · gamedata/templates/1_race_equip.tpl.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  if (R.bool(c.f.race_is($.pdata, 1))) {
    c.emit("<label>⟪016606⟫<select name=\"equip_slot\"><option value=\"\">⟪016607⟫</option><option value=\"ara\">⟪016608⟫</option><option value=\"arf\">⟪016609⟫</option></select></label><br>\n");
  }
  return 1;
}
