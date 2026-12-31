import {event} from "../../../engine/events.mjs"
// BUFFALO · gamedata/templates/1_raid_status.tpl.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  $.rd_ev = R.copy((R.bool((R.bool(!R.bool(!R.bool(R.lookup($.gamevars, "raid")))) && R.bool(c.f.is_array(R.at($.gamevars, "raid"))))) ? R.at($.gamevars, "raid") : null));
  $.rd_boss_on = (R.bool(c.f.is_array($.rd_ev)) && R.bool((R.bool(!R.bool(!R.bool(R.lookup($.rd_ev, "boss_spawned")))) || R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.rd_ev, "boss", true), "spawned")))))));
  $.rd_boss_pls = R.copy((R.bool($.rd_boss_on) ? R.int((R.lookup($.rd_ev, "boss_pls", true) ?? (R.lookup(R.lookup($.rd_ev, "boss", true), "pls", true) ?? (-R.num(1))))) : (-R.num(1))));
  $.rd_same_map = (R.bool((R.bool((R.bool((R.bool((R.bool((R.cmp($.hp, 0) > 0)) && R.bool(R.eq(R.int(($.pgroup ?? 0)), 0, true)))) && R.bool(c.f.function_exists("raid_is_boss")))) && R.bool($.rd_boss_on))) && R.bool((R.cmp($.rd_boss_pls, 0) >= 0)))) && R.bool(R.eq(R.int($.pls), $.rd_boss_pls, true)));
  if (R.bool($.rd_same_map)) {
    $.rd_charging = (R.bool(!R.bool(!R.bool(R.lookup($.rd_ev, "boss_charging")))) || R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.rd_ev, "boss", true), "charging")))));
    $.rd_rem = R.int((R.lookup($.rd_ev, "boss_charge_remaining", true) ?? (R.lookup(R.lookup($.rd_ev, "boss", true), "charge_remaining", true) ?? 0)));
    $.rd_loc = R.copy(c.f.htmlspecialchars(R.str((R.lookup($.plsinfo, R.int($.pls), true) ?? (R.str("#") + R.str(R.int($.pls))))), c.constant("ENT_QUOTES"), "UTF-8"));
    if (R.bool($.rd_charging)) {
      c.emit("<div class=\"red\" style=\"padding:5px 8px;margin-bottom:4px;border:1px solid #d94b4b;background:rgba(58,12,16,0.86);font-size:12px;line-height:1.5\" role=\"alert\">\n<strong class=\"yellow\">⟪016610⟫</strong>\n<span>");
      c.emit(event($.rd_rem===1?"raidAlarmLast":"raidAlarm",{place:$.rd_loc,remaining:'<strong class="yellow">'+$.rd_rem+"</strong>"}));
      c.emit("</span>\n</div>\n");
    } else {
      c.emit("<div class=\"ltcrimson\" style=\"padding:5px 8px;margin-bottom:4px;border:1px solid #8c343a;background:rgba(36,12,16,0.78);font-size:12px;line-height:1.5\" role=\"status\">\n<strong class=\"yellow\">⟪016614⟫</strong>\n<span>");
      c.emit(event("raidNear",{place:$.rd_loc}));
      c.emit("</span>\n</div>\n");
    }
  }
  return 1;
}
