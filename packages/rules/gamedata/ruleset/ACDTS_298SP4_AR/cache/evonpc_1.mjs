// BUFFALO · gamedata/ruleset/ACDTS_298SP4_AR/cache/evonpc_1.php · f9b507c
import * as R from "../../../../../engine/values.mjs"

export default function run(c, $) {
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  $.enpcinfo = c.table("ACDTS_298SP4_AR/evonpc_1","enpcinfo");
  return 1;
}
