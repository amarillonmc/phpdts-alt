// BUFFALO · gamedata/ruleset/ANOTHER/include/another.items.config.php · f9b507c
import * as R from "../../../../../engine/values.mjs"

export default function run(c, $) {
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  return c.table("ANOTHER/extra/another.items.config","items");
  return 1;
}
