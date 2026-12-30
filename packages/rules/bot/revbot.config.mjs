// BUFFALO · bot/revbot.config.php · f9b507c
import * as R from "../../engine/values.mjs"

export default function run(c, $) {
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  $.bot_action_phase = c.table("BUFFALO/bots","bot_action_phase");
  $.bot_moveto_phase = c.table("BUFFALO/bots","bot_moveto_phase");
  $.bot_can_get_itemlist = c.table("BUFFALO/bots","bot_can_get_itemlist");
  $.bot_stfid = c.table("BUFFALO/bots","bot_stfid");
  $.bot_mixid = c.table("BUFFALO/bots","bot_mixid");
  $.bot_player_list = c.table("BUFFALO/bots","bot_player_list");
  return 1;
}
