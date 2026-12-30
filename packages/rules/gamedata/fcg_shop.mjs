// BUFFALO · gamedata/fcg_shop.php · f9b507c
import * as R from "../../engine/values.mjs"

export default function run(c, $) {
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  $.fcg_shop_seed = c.table("BUFFALO/base/fcg_shop","fcg_shop_seed");
  return $.fcg_shop_seed;
  return 1;
}
