// BUFFALO · gamedata/ruleset/FLASH/cache/gamecfg_1.php · f9b507c
import * as R from "../../../../../engine/values.mjs"

export default function run(c, $) {
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  c.include((R.str(c.constant("GAME_ROOT")) + R.str("gamedata/cache/gamecfg_1.php")), $, false, true);
  $.validlimit = c.table("FLASH/gamecfg_1","validlimit");
  $.rsgame_bots = R.copy(($.gamblingon = R.copy(($.npcchaton = R.copy(($.coldtimeon = 0))))));
  $.combolimit = R.copy(($.deathlimit = R.copy(($.chase_obbs = R.copy(($.dfight_obbs = 0))))));
  $.corpseprotect = c.table("FLASH/gamecfg_1","corpseprotect");
  $.flash_config = c.table("FLASH/gamecfg_1","flash_config");
  return 1;
}
