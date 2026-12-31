// BUFFALO · gamedata/templates/1_opening.tpl.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  c.emit("<dialog id=\"opening\" class=\"storyboard\" style=\"width: 70%;height: 76%;\">\n<p><center>\n    <div id=\"op_sht_markpage\" style=\"display: none;\">0</div>\n    <div id=\"shootings_container\" tabindex=\"0\" class=\"dialog-box\" style=\"width:90%;height:86%;\">\n");
  c.include(c.f.template("opening_story"), $, false, false);
  c.emit("</div>\n    <div id=\"storyboard_control\">\n<button type=\"button\" class=\"glow_buttons h25 w125\" id=\"shooting_previous\" style=\"margin: 5px;\" onclick=\"changePages('op_sht_',-1);\">⟪011612⟫</button>\n<button type=\"button\" class=\"glow_buttons h25 w125\" id=\"shooting_next\" style=\"margin: 5px;\" onclick=\"changePages('op_sht_',1);\">⟪011615⟫</button>\n        <button type=\"button\" class=\"glow_buttons h25 w125\" id=\"shooting_ending\" style=\"margin: 5px;\" onclick=\"closeDialog($('opening'));$('command').value='end_dialogue';postCmd('gamecmd','command.php');this.disabled=true;\">⟪016430⟫</button>\n</div>\n</center></p>\n    <img class=\"dialog-background\" src=\"img/profile.gif\" onclick=\"closeDialog($('opening'));$('command').value='end_dialogue';postCmd('gamecmd','command.php');this.disabled=true;\">\n</dialog>\n\n<script>\nif($('op_sht_endpage').innerHTML == 0)\n{\n$('shooting_ending').style.display = 'inline-block';\n$('shooting_next').style.display = 'none';\n    \t$('shooting_previous').style.display = 'none';\n}\nelse\n{\n$('shooting_ending').style.display = 'none';\n    \t$('shooting_previous').style.display = 'none';\n$('shooting_next').style.display = 'inline-block';\n}\n    $('op_sht_0').style.display = 'inline-block';\n</script>");
  return 1;
}
