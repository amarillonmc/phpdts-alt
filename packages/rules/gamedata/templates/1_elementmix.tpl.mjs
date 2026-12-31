import {selection,settings} from "../../../engine/elements.mjs"
// BUFFALO · gamedata/templates/1_elementmix.tpl.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  c.emit(selection($.pdata,$.elements_info));
  c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/elementmix.func.php")), $, true, false);
  $.quickmix = R.copy(c.f.quick_add_mix_elements($.pdata));
  c.emit(settings($.emax,$.quickmix));
  return 1;
}
