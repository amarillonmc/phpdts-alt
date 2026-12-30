// BUFFALO · gamedata/templates/1_sp_pswd.tpl.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  c.emit("⟪017074⟫20⟪017075⟫<br>\n\n<input type=\"hidden\" name=\"mode\" value=\"chgpassword\">\n<div>⟪017071⟫<input size=\"20\" type=\"password\" name=\"oldpswd\" maxlength=\"20\" value=\"\"></div>\n<br />\n<div>⟪017072⟫<input size=\"20\" type=\"password\" name=\"newpswd\" maxlength=\"20\" value=\"\"></div>\n<br />\n<div>⟪017073⟫<input size=\"20\" type=\"password\" name=\"newpswd2\" maxlength=\"20\" value=\"\"></div>\n<br />\n\n<br />\n<input type=\"button\" class=\"cmdbutton\" name=\"submit\" value=\"⟪011508⟫\" onclick=\"postCmd('gamecmd','command.php');this.disabled=true;\">");
  return 1;
}
