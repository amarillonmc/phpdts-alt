// BUFFALO · gamedata/templates/1_oneonone.tpl.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  c.emit("<input type=\"hidden\" name=\"mode\" value=\"oneonone\">\n⟪016428⟫<br><br>\n⟪012015⟫(⟪016429⟫)<br><input size=\"15\" type=\"text\" name=\"dnname\" maxlength=\"15\"><br>\n<br />\n<br />\n<input type=\"button\" name=\"submit\" value=\"⟪011508⟫\" onclick=\"postCmd('gamecmd','command.php');this.disabled=true;\">");
  return 1;
}
