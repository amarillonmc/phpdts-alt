// BUFFALO · gamedata/templates/1_battleresult.tpl.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  c.emit("<input type=\"hidden\" name=\"mode\" value=\"command\">\n<input type=\"hidden\" name=\"command\" value=\"back\">\n<input type=\"button\" class=\"cmdbutton\" id=\"zz\" name=\"submit\" value=\"[Z]⟪011851⟫\" onclick=\"postCmd('gamecmd','command.php');this.disabled=true;\">");
  return 1;
}
