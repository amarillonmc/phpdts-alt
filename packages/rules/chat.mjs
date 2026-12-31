import {chat} from "../engine/chat.mjs"
// BUFFALO · chat.php · f9b507c
import * as R from "../engine/values.mjs"

export default function run(c, $) {
  c.f.define("CURSCRIPT", "chat");
  c.include("./include/common.inc.php", $, false, true);
  $.chatdata = chat(c,$);
  c.f.ob_clean();
  $.jgamedata = R.copy(c.f.compatible_json_encode($.chatdata));
  c.emit($.jgamedata);
  c.f.ob_end_flush();
  return 1;
}
