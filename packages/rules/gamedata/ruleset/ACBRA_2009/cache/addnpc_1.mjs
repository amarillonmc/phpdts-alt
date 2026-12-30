// BUFFALO · gamedata/ruleset/ACBRA_2009/cache/addnpc_1.php · f9b507c
import * as R from "../../../../../engine/values.mjs"

export default function run(c, $) {
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  $.npcinit = c.table("ACBRA_2009/addnpc_1","npcinit");
  $.anpcinfo = c.table("ACBRA_2009/addnpc_1","anpcinfo");
  return 1;
}
