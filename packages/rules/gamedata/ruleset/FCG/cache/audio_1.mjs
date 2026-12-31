// BUFFALO · gamedata/ruleset/FCG/cache/audio_1.php · f9b507c
import * as R from "../../../../../engine/values.mjs"

export default function run(c, $) {
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  $.bgm_Query = c.table("FCG/audio_1","bgm_Query");
  $.Force_Loop = c.table("FCG/audio_1","Force_Loop");
  $.event_bgm_list = c.table("FCG/audio_1","event_bgm_list");
  c.options.audio?.apply("FCG",$.bgm_Query,$.event_bgm_list);
  return 1;
}
