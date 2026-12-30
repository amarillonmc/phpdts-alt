// BUFFALO · gamedata/ruleset/ELEVATOR/cache/gamecfg_1.php · f9b507c
import * as R from "../../../../../engine/values.mjs"

export default function run(c, $) {
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  c.include((R.str(c.constant("GAME_ROOT")) + R.str("gamedata/cache/gamecfg_1.php")), $, false, true);
  $.hplimit = R.copy(($.splimit = 400));
  $.validlimit = c.table("ELEVATOR/gamecfg_1","validlimit");
  $.rsgame_bots = c.table("ELEVATOR/gamecfg_1","rsgame_bots");
  $.combolimit = R.copy(($.deathlimit = 0));
  $.event_obbs = R.copy(($.chase_obbs = R.copy(($.dfight_obbs = 0))));
  $.gamblingon = R.copy(($.npcchaton = 0));
  $.gshoplist = c.table("ELEVATOR/gamecfg_1","gshoplist");
  $.coldtimeon = c.table("ELEVATOR/gamecfg_1","coldtimeon");
  $.corpseprotect = c.table("ELEVATOR/gamecfg_1","corpseprotect");
  $.elevator_budget_base = c.table("ELEVATOR/gamecfg_1","elevator_budget_base");
  $.elevator_budget_min = c.table("ELEVATOR/gamecfg_1","elevator_budget_min");
  $.elevator_door_open = c.table("ELEVATOR/gamecfg_1","elevator_door_open");
  $.elevator_door_close = c.table("ELEVATOR/gamecfg_1","elevator_door_close");
  $.elevator_travel_unit = c.table("ELEVATOR/gamecfg_1","elevator_travel_unit");
  $.elevator_vote_window = c.table("ELEVATOR/gamecfg_1","elevator_vote_window");
  $.elevator_limit_finite = c.table("ELEVATOR/gamecfg_1","elevator_limit_finite");
  $.elevator_limit_endless = c.table("ELEVATOR/gamecfg_1","elevator_limit_endless");
  $.elevator_join_window = c.table("ELEVATOR/gamecfg_1","elevator_join_window");
  return 1;
}
