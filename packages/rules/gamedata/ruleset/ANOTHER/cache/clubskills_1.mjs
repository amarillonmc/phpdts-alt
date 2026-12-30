// BUFFALO · gamedata/ruleset/ANOTHER/cache/clubskills_1.php · f9b507c
import * as R from "../../../../../engine/values.mjs"

export default function run(c, $) {
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  $.club_skillslist = R.copy(($.cskills_blist = R.copy(($.cskills_wlist = R.copy(($.cskills_tags = R.copy(($.cskills = R.record()))))))));
  return 1;
}
