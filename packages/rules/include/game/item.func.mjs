// BUFFALO · include/game/item.func.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/clubslct.func.php")), $, true, false);
  c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/item.main.php")), $, true, false);
  return 1;
}
