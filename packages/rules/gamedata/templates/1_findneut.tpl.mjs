// BUFFALO · gamedata/templates/1_findneut.tpl.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  c.emit("<input type=\"button\" class=\"cmdbutton\" id=\"zz\" name=\"back\" value=\"[Z]⟪000046⟫\" onclick=\"postCmd('gamecmd','command.php');\"><br><br>");
  return 1;
}
