// BUFFALO · gamedata/templates/1_elevator.tpl.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  if (R.bool((R.bool(c.f.function_exists("elevator_panel")) && R.bool(!R.bool(!R.bool(R.lookup($.clbpara, "elevator"))))))) {
    c.emit("<link rel=\"stylesheet\" href=\"gamedata/ruleset/ELEVATOR/elevator.css\">\n<div id=\"elevator-panel\">\n");
    c.emit(c.f.elevator_panel($.pdata, R.at($.gamevars, "elevator"), $.now));
    c.emit("</div>\n<script src=\"gamedata/ruleset/ELEVATOR/elevator.js\" defer></script>\n");
  }
  return 1;
}
