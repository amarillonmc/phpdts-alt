// BUFFALO · gamedata/templates/1_ending.tpl.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  c.include(c.f.template("header"), $, false, false);
  c.emit("<p><center>\n");
  if (R.bool((R.cmp($.hp, 0) <= 0))) {
    c.emit("<div class=\"subtitle\">");
    c.emit(R.at($.stateinfo, $.state));
    c.emit("</div>\n");
  } else {
    c.emit("<div class=\"subtitle\">");
    c.emit(R.at($.gwin, $.winmode));
    c.emit("</div>\n");
  }
  c.emit("<div id=\"op_sht_markpage\" style=\"display: none;\">0</div>\n<div id=\"shootings_container\" tabindex=\"0\" class=\"dialog-box\" style=\"width:60%;height:70%;\">\n");
  c.include(c.f.template("ending_story"), $, false, false);
  c.emit("</div>\n<div id=\"storyboard_control\">\n<button type=\"button\" class=\"glow_buttons h25 w125\" id=\"shooting_previous\" style=\"margin: 5px;\" onclick=\"changePages('op_sht_',-1);\">⟪011612⟫</button>\n<button type=\"button\" class=\"glow_buttons h25 w125\" id=\"shooting_next\" style=\"margin: 5px;\" onclick=\"changePages('op_sht_',1);\">⟪011615⟫</button>\n<button type=\"button\" class=\"glow_buttons h25 w125\" id=\"shooting_ending\" style=\"margin: 5px;\" onclick=\"window.location.href='index.php'\">⟪008695⟫</button>\n</div>\n</center></p>\n\n<script>\nif($('op_sht_endpage').innerHTML == 0)\n{\n$('shooting_ending').style.display = 'inline-block';\n$('shooting_next').style.display = 'none';\n    \t$('shooting_previous').style.display = 'none';\n}\nelse\n{\n$('shooting_ending').style.display = 'none';\n    \t$('shooting_previous').style.display = 'none';\n$('shooting_next').style.display = 'inline-block';\n}\n    $('op_sht_0').style.display = 'inline-block';\n</script>\n");
  c.include(c.f.template("footer"), $, false, false);
  return 1;
}
