// BUFFALO · gamedata/addnpc_quest_1.php · f9b507c
import * as R from "../../engine/values.mjs"

export default function run(c, $) {
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  $.quest_anpcinfo = c.table("BUFFALO/base/addnpc_quest_1","quest_anpcinfo");
  if (R.bool((R.bool(c.f.function_exists("ending_routes_enabled")) && R.bool(c.f.ending_routes_enabled())))) {
    R.child(R.slot($, "quest_anpcinfo"), 38).value = R.dict([
      "num", 0,
      "mhp", 5000,
      "msp", 5000,
      "att", 650,
      "def", 400,
      "lvl", 50,
      "skill", 500,
      "club", 0,
      "money", 200,
      "pls", 99,
      "sub", R.dict([
        0, R.dict(["name", "⟦n00240⟧", "gd", "m", "icon", "ending_routes/type38_0.jpg", "wep", "⟦i00024⟧", "wepk", "WP", "wepe", 500, "weps", 999, "clbpara", R.dict(["er_sub", 0])]),
        1, R.dict(["name", "⟪000170⟫", "gd", "m", "icon", "ending_routes/type38_1.jpg", "wep", "⟦i00025⟧", "wepk", "WK", "wepe", 500, "weps", 999, "clbpara", R.dict(["er_sub", 1])]),
        2, R.dict(["name", "⟪000171⟫", "gd", "m", "icon", "ending_routes/type38_2.jpg", "wep", "⟦i00026⟧", "wepk", "WP", "wepe", 500, "weps", 999, "clbpara", R.dict(["er_sub", 2])]),
        3, R.dict(["name", "⟪000172⟫", "gd", "m", "icon", "ending_routes/type38_3.jpg", "wep", "⟦i00027⟧", "wepk", "WG", "wepe", 500, "weps", 999, "clbpara", R.dict(["er_sub", 3])]),
        4, R.dict(["name", "⟪000173⟫", "gd", "m", "icon", "ending_routes/type38_4.jpg", "wep", "⟦i00028⟧", "wepk", "WF", "wepe", 500, "weps", 999, "clbpara", R.dict(["er_sub", 4])])
      ])
    ]);
  }
  return 1;
}
