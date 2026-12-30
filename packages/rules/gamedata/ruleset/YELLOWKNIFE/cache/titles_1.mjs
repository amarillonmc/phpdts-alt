// BUFFALO · gamedata/ruleset/YELLOWKNIFE/cache/titles_1.php · f9b507c
import * as R from "../../../../../engine/values.mjs"

export default function run(c, $) {
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  $.titles_list = c.table("YELLOWKNIFE/titles_1","titles_list");
  $.title_desc = c.table("YELLOWKNIFE/titles_1","title_desc");
  $.title_valid = c.table("YELLOWKNIFE/titles_1","title_valid");
  return 1;
}
