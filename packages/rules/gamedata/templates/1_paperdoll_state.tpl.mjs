// BUFFALO · gamedata/templates/1_paperdoll_state.tpl.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  $.pd_state = R.dict(["classic", false]);
  if (R.bool(R.eq(c.constant("CURSCRIPT"), "game"))) {
    c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/paperdoll.func.php")), $, true, false);
    $.pd_state = R.copy(c.f.paperdoll_display_state((R.lookup($.udata, "paperdoll", true) ?? "")));
    $.pd_state_json = R.copy(c.f.htmlspecialchars(c.f.paperdoll_json($.pd_state), c.constant("ENT_QUOTES"), "UTF-8"));
    $.pd_hp = R.copy((R.bool((R.cmp($.mhp, 0) > 0)) ? c.f.max(0, c.f.min(100, R.arithmetic((R.num($.hp) * R.num(100)), "/", $.mhp))) : 0));
    $.pd_sp = R.copy((R.bool((R.cmp($.msp, 0) > 0)) ? c.f.max(0, c.f.min(100, R.arithmetic((R.num($.sp) * R.num(100)), "/", $.msp))) : 0));
  }
  return 1;
}
