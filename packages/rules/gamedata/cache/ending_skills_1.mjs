// BUFFALO · gamedata/cache/ending_skills_1.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  $.er_skills = c.table("BUFFALO/ending_skills_1","er_skills");
  const _loop1Source = $.er_skills;
  _loop1: for (const _loop1Key of R.keys(_loop1Source)) {
    c.tick();
    $.er_key = _loop1Key;
    $.er_value = R.copy(_loop1Source[_loop1Key]);
    R.child(R.slot($, "cskills"), $.er_key).value = R.dict(["name", R.copy(R.at($.er_value, 0)), "tags", R.list(["passive"]), "desc", R.copy(R.at($.er_value, 1))]);
    if (R.bool((R.lookup($.er_value, 2) != null))) {
      R.child(R.child(R.slot($, "cskills"), $.er_key), "ndesc").value = R.copy(R.at($.er_value, 2));
    }
  }
  R.child(R.child(R.slot($, "cskills"), "npc_rook_lock"), "tags").value = R.list(["battle"]);
  R.child(R.child(R.slot($, "cskills"), "npc_weak_analysis"), "tags").value = R.list(["switch"]);
  R.child(R.child(R.slot($, "cskills"), "npc_weak_analysis"), "input").value = "⟪001415⟫";
  R.child(R.child(R.slot($, "cskills"), "npc_weak_analysis"), "events").value = R.list(["active|npc_weak_analysis"]);
  R.child(R.child(R.slot($, "cskills"), "npc_weak_analysis"), "svars").value = R.dict(["active", 1]);
  R.child(R.child(R.slot($, "cskills"), "npc_weak_analysis"), "pvars").value = R.list(["skill-active"]);
  R.modify(R.child(R.child(R.slot($, "cskills"), "npc_weak_analysis"), "desc"), ".", "⟪002478⟫[^skill-active^]");
  R.child(R.child(R.slot($, "cskills"), "npc_headshot"), "tags").value = R.list(["battle"]);
  R.child(R.child(R.slot($, "cskills"), "npc_talisman"), "tags").value = R.list(["active"]);
  R.child(R.child(R.slot($, "cskills"), "npc_talisman"), "input").value = "⟪002479⟫";
  R.child(R.child(R.slot($, "cskills"), "npc_talisman"), "events").value = R.list(["ending_talisman"]);
  R.remove($, "er_skills");
  R.remove($, "er_key");
  R.remove($, "er_value");
  return 1;
}
