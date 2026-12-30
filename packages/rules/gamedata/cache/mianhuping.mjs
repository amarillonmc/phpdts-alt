import {event} from "../../../engine/events.mjs"
// BUFFALO · gamedata/cache/mianhuping.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  R.child(R.slot($, "cskills"), "tl_binglai").value = R.dict([
    "name", "⟪002761⟫",
    "tags", R.list(["battle", "player"]),
    "desc", event("cakeStart",{pan:"⟦i00691⟧",rage:10,bread:"⟦i00947⟧",water:"⟦i01930⟧",jam:"⟦i01461⟧"})+"<br>⟪002762⟫<br>"+event("cakeShield",{limit:200}),
    "vars", R.dict(["ragecost", 10]),
    "unlock", R.dict(["type", "[:type:] == 0", "binglai_pot", "binglai_pot", "binglai_food", "binglai_food"]),
    "lockdesc", R.dict(["type","⟪002772⟫","binglai_pot",event("cakePan",{pan:'<span class="yellow">⟦i00691⟧</span>'}),"binglai_food",event("cakeFood",{bread:"⟦i00947⟧",water:"⟦i01930⟧",jam:"⟦i01461⟧"})])
  ]);
  R.child(R.slot($, "titles_list"), 9302).value = "⟦t00168⟧";
  R.child(R.slot($, "title_desc"), 9302).value = R.dict(["class", "tlime", "title", event("cakeTitle",{pan:"⟦i00691⟧",power:40,skill:"⟪002761⟫",rage:10})]);
  R.child(R.slot($, "title_valid"), 9302).value = R.dict(["itm6", "⟦i00691⟧", "itmk6", "WP", "itme6", 40, "itms6", "∞", "itmsk6", "", "itmpara6", "", "clbpara", R.dict(["skill", R.list(["tl_binglai"])])]);
  $.binglai_recipes = c.table("BUFFALO/mianhuping","binglai_recipes");
  return 1;
}
