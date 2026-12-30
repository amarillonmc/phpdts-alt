// BUFFALO · gamedata/templates/1_sp_word.tpl.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  c.emit("⟪017187⟫<br>\n\n<input type=\"hidden\" name=\"mode\" value=\"chgword\">\n<div>⟪017186⟫ : <input size=\"30\" type=\"text\" name=\"newmotto\" maxlength=\"60\" value=\"");
  c.emit($.motto);
  c.emit("\"></div>\n<br />⟪017190⟫30⟪017191⟫\n<div>⟪017188⟫  ⟪017189⟫ : <input size=\"30\" type=\"text\" name=\"newkillmsg\" maxlength=\"60\" value=\"");
  c.emit($.killmsg);
  c.emit("\"></div>\n<br />⟪017193⟫30⟪017191⟫\n<div>⟪017192⟫  ⟪017189⟫ : <input size=\"30\" type=\"text\" name=\"newlastword\" maxlength=\"60\" value=\"");
  c.emit($.lastword);
  c.emit("\"></div>\n<br />⟪017194⟫30⟪017191⟫\n<br />\n<br />\n<input type=\"button\" class=\"cmdbutton\" name=\"submit\" value=\"⟪011508⟫\" onclick=\"postCmd('gamecmd','command.php');this.disabled=true;\">");
  return 1;
}
