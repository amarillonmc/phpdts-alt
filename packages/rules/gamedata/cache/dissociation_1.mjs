// BUFFALO · gamedata/cache/dissociation_1.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  $.dissociation = c.table("BUFFALO/dissociation_1","dissociation");
  return 1;
}
