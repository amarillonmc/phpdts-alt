// BUFFALO · gamedata/cache/mixitem_1.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  $.mixinfo = c.table("BUFFALO/mixitem_1","mixinfo");
  if (R.bool((R.bool(c.f.function_exists("ending_routes_enabled")) && R.bool(c.f.ending_routes_enabled())))) {
    const _loop1Source = $.mixinfo;
    _loop1: for (const _loop1Key of R.keys(_loop1Source)) {
      c.tick();
      $.key = _loop1Key;
      $.recipe = R.copy(_loop1Source[_loop1Key]);
      if (R.bool((R.bool(R.eq((R.lookup(R.lookup($.recipe, "result", true), 0, true) ?? ""), "⟦i00402⟧", true)) && R.bool(c.f.in_array("⟦i01930⟧", R.at($.recipe, "stuff")))))) {
        R.remove($.mixinfo, $.key);
      } else if (R.bool(R.eq((R.lookup(R.lookup($.recipe, "result", true), 0, true) ?? ""), "⟦i00405⟧", true))) {
        R.child(R.child(R.slot($, "mixinfo"), $.key), "class").value = "hidden";
      }
    }
    R.child(R.slot($, "mixinfo")).value = R.dict(["class", "hidden", "stuff", R.list(["⟦i00429⟧", "⟦i00431⟧"]), "result", R.list(["⟦i00409⟧", "Y", 1, 1, "v"])]);
    R.child(R.slot($, "mixinfo")).value = R.dict(["class", "hidden", "stuff", R.list(["⟦i00458⟧", "⟦i00460⟧"]), "result", R.list(["⟦i00410⟧", "Y", 1, 1, "Zv"])]);
    $.mixinfo = R.copy(c.f.array_values($.mixinfo));
  }
  return 1;
}
