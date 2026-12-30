// BUFFALO · gamedata/cache/addnpc_1.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  $.anpcinfo = c.table("BUFFALO/addnpc_1","anpcinfo");
  if (R.bool((R.bool(c.f.function_exists("ending_routes_enabled")) && R.bool(c.f.ending_routes_enabled())))) {
    c.include(c.f.config("ending_npc", 1), $, false, true);
    R.child(R.child(R.child(R.child(R.slot($, "anpcinfo"), 19), "sub"), 0), "mhp").value = 100000;
  }
  return 1;
}
