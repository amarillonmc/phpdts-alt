// BUFFALO · gamedata/ruleset/YELLOWKNIFE/addnpc_quest_1.php · f9b507c
import * as R from "../../../../engine/values.mjs"

export default function run(c, $) {
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  $.quest_anpcinfo = c.table("YELLOWKNIFE/base/addnpc_quest_1","quest_anpcinfo");
  return 1;
}
