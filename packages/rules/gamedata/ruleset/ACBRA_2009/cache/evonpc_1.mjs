// BUFFALO · gamedata/ruleset/ACBRA_2009/cache/evonpc_1.php · f9b507c
import * as R from "../../../../../engine/values.mjs"

export default function run(c, $) {
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  $.enpcinfo = c.table("ACBRA_2009/evonpc_1","enpcinfo");
  return 1;
}
