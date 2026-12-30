// BUFFALO · gamedata/templates/3_battle.tpl.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  c.emit("<div class=\"mb-battle-view\" data-mb-main-kind=\"battle\">\n    \n");
  c.include((R.str(c.constant("GAME_ROOT")) + R.str("./templates/mobile/mobile_helpers.inc.php")), $, true, false);
  $.mb_state_json = R.copy(c.f.mobile_build_live_state(R.compact($, Object.keys($))));
  c.emit("    <script type=\"application/json\" id=\"mb-live-state\">");
  c.emit($.mb_state_json);
  c.emit("</script>\n    <section class=\"mb-card mb-card--battle\">\n        <div class=\"mb-card__head mb-card__head--battle\">\n            <span class=\"mb-battle-banner\">");
  c.emit($.battle_title);
  c.emit("</span>\n        </div>\n        <div class=\"mb-card__body mb-compat\">\n            ");
  c.emit($.cmd);
  c.emit("        </div>\n    </section>\n</div>\n");
  return 1;
}
