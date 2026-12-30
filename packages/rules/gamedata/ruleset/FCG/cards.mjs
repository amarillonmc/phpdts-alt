// BUFFALO · gamedata/ruleset/FCG/cards.php · f9b507c
import * as R from "../../../../engine/values.mjs"

export default function run(c, $) {
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  return c.table("FCG/base/cards","cards");
  return 1;
}
