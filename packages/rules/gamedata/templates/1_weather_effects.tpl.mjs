// BUFFALO · gamedata/templates/1_weather_effects.tpl.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  c.emit("<canvas id=\"weather-effects\" data-weather=\"\n");
  c.emit(R.int($.weather));
  c.emit("\" hidden aria-hidden=\"true\" style=\"position:fixed;top:0;left:0;width:100%;height:100%;z-index:-1;pointer-events:none\"></canvas>\n<script type=\"text/javascript\" src=\"include/weather.js?v=20261214\" defer></script>\n");
  return 1;
}
