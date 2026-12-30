// BUFFALO · gamedata/ruleset/ANOTHER/cache/gamecfg_1.php · f9b507c
import * as R from "../../../../../engine/values.mjs"

export default function run(c, $) {
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  c.include((R.str(c.constant("GAME_ROOT")) + R.str("./gamedata/cache/gamecfg_1.php")), $, false, true);
  $.baseexp = c.table("ANOTHER/gamecfg_1","baseexp");
  $.hplimit = R.copy(($.splimit = 400));
  $.areahour = c.table("ANOTHER/gamecfg_1","areahour");
  $.areaadd = c.table("ANOTHER/gamecfg_1","areaadd");
  $.areawarntime = c.table("ANOTHER/gamecfg_1","areawarntime");
  $.arealimit = c.table("ANOTHER/gamecfg_1","arealimit");
  $.areaesc = c.table("ANOTHER/gamecfg_1","areaesc");
  $.isduel = c.table("ANOTHER/gamecfg_1","isduel");
  $.antiAFKertime = c.table("ANOTHER/gamecfg_1","antiAFKertime");
  $.validlimit = c.table("ANOTHER/gamecfg_1","validlimit");
  $.combolimit = c.table("ANOTHER/gamecfg_1","combolimit");
  $.deathlimit = c.table("ANOTHER/gamecfg_1","deathlimit");
  $.coldtimeon = c.table("ANOTHER/gamecfg_1","coldtimeon");
  $.event_obbs = c.table("ANOTHER/gamecfg_1","event_obbs");
  $.chase_obbs = R.copy(($.dfight_obbs = 0));
  $.rsgame_bots = c.table("ANOTHER/gamecfg_1","rsgame_bots");
  $.gamblingon = c.table("ANOTHER/gamecfg_1","gamblingon");
  $.gshoplist = c.table("ANOTHER/gamecfg_1","gshoplist");
  $.allow_destory_corpse = c.table("ANOTHER/gamecfg_1","allow_destory_corpse");
  $.npcchaton = c.table("ANOTHER/gamecfg_1","npcchaton");
  $.team_sp = R.copy(($.teamj_sp = 0));
  return 1;
}
