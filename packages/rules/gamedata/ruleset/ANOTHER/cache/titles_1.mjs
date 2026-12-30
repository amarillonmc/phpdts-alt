// BUFFALO · gamedata/ruleset/ANOTHER/cache/titles_1.php · f9b507c
import * as R from "../../../../../engine/values.mjs"

export default function run(c, $) {
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  $.titles_list = c.table("ANOTHER/titles_1","titles_list");
  $.title_desc = c.table("ANOTHER/titles_1","title_desc");
  $.title_valid = R.record();
  return 1;
}
